/**
 * LinkedIn-parity social primitives — follows, endorsements, recommendations.
 *
 * Distinct from Convex `connections` (two-way, requires accept). Follows are
 * one-way and frictionless. Endorsements are peer signals on profile skills.
 * Recommendations are long-form testimonials gated by subject approval.
 *
 * All mutations are user self-service; no `withAuditLog` needed.
 */

import { v } from "convex/values";
import { ConvexError } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import { applyPrivacy, getViewerContext } from "./helpers/privacy";
import { mutation, query } from "./_generated/server";

// ─────────────────────────────────────────────────────────────
// Follows (one-way)
// ─────────────────────────────────────────────────────────────

// @no-audit-required: user self-service follow.
export const follow = mutation({
  args: { followeeId: v.id("users") },
  handler: async (ctx, { followeeId }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError({
        code: "unauthenticated",
        message: "Sign in required",
      });
    }
    if (userId === followeeId) {
      throw new ConvexError({
        code: "self-follow",
        message: "You cannot follow yourself",
      });
    }
    const existing = await ctx.db
      .query("follows")
      .withIndex("by_pair", (q) =>
        q.eq("followerId", userId).eq("followeeId", followeeId),
      )
      .unique();
    if (existing) return { ok: true, alreadyFollowing: true };
    await ctx.db.insert("follows", {
      followerId: userId,
      followeeId,
      createdAt: Date.now(),
    });
    return { ok: true, alreadyFollowing: false };
  },
});

// @no-audit-required: user self-service unfollow.
export const unfollow = mutation({
  args: { followeeId: v.id("users") },
  handler: async (ctx, { followeeId }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError({
        code: "unauthenticated",
        message: "Sign in required",
      });
    }
    const row = await ctx.db
      .query("follows")
      .withIndex("by_pair", (q) =>
        q.eq("followerId", userId).eq("followeeId", followeeId),
      )
      .unique();
    if (row) await ctx.db.delete(row._id);
    return { ok: true };
  },
});

export const followCounts = query({
  args: { userId: v.id("users") },
  handler: async (ctx, { userId }) => {
    const followers = await ctx.db
      .query("follows")
      .withIndex("by_followee", (q) => q.eq("followeeId", userId))
      .collect();
    const following = await ctx.db
      .query("follows")
      .withIndex("by_follower", (q) => q.eq("followerId", userId))
      .collect();
    const me = await getAuthUserId(ctx);
    let amFollowing = false;
    if (me && me !== userId) {
      const row = await ctx.db
        .query("follows")
        .withIndex("by_pair", (q) =>
          q.eq("followerId", me).eq("followeeId", userId),
        )
        .unique();
      amFollowing = !!row;
    }
    return {
      followers: followers.length,
      following: following.length,
      amFollowing,
    };
  },
});

export const listMyFollowing = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    const rows = await ctx.db
      .query("follows")
      .withIndex("by_follower", (q) => q.eq("followerId", userId))
      .collect();
    const out = [];
    for (const r of rows) {
      const profile = await ctx.db
        .query("profiles")
        .withIndex("by_userId", (q) => q.eq("userId", r.followeeId))
        .unique();
      if (!profile) continue;
      // program and batch default to the alumni tier and can be narrowed
      // further, so they cannot be read straight off the row.
      const safe = applyPrivacy(profile, await getViewerContext(ctx, profile.userId));
      out.push({
        userId: r.followeeId,
        slug: profile.slug,
        displayName: profile.displayName,
        program: safe.program ?? null,
        batch: safe.batch ?? null,
        followedAt: r.createdAt,
      });
    }
    return out;
  },
});

// ─────────────────────────────────────────────────────────────
// Endorsements
// ─────────────────────────────────────────────────────────────

// @no-audit-required: peer signal on a profile skill; user self-service.
export const endorse = mutation({
  args: {
    profileUserId: v.id("users"),
    skill: v.string(),
  },
  handler: async (ctx, { profileUserId, skill }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError({
        code: "unauthenticated",
        message: "Sign in required",
      });
    }
    if (userId === profileUserId) {
      throw new ConvexError({
        code: "self-endorsement",
        message: "You cannot endorse yourself",
      });
    }
    const trimmed = skill.trim();
    if (!trimmed) {
      throw new ConvexError({
        code: "empty-skill",
        message: "Skill is required",
      });
    }
    // Verify the skill exists on the target profile.
    // @no-privacy-required: gate check only -- confirms the skill is on the target profile; no field is returned.
    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_userId", (q) => q.eq("userId", profileUserId))
      .unique();
    if (!profile) {
      throw new ConvexError({
        code: "no-profile",
        message: "Profile not found",
      });
    }
    if (!profile.skills.includes(trimmed)) {
      throw new ConvexError({
        code: "unknown-skill",
        message: `'${trimmed}' is not listed on this profile`,
      });
    }
    // Dedup: one endorsement per (endorser, profile, skill).
    const existing = await ctx.db
      .query("endorsements")
      .withIndex("by_profile_skill", (q) =>
        q.eq("profileUserId", profileUserId).eq("skill", trimmed),
      )
      .filter((q) => q.eq(q.field("endorserId"), userId))
      .unique();
    if (existing) return { ok: true, alreadyEndorsed: true };
    await ctx.db.insert("endorsements", {
      profileUserId,
      endorserId: userId,
      skill: trimmed,
      createdAt: Date.now(),
    });
    return { ok: true, alreadyEndorsed: false };
  },
});

// @no-audit-required: user self-service withdraw.
export const removeEndorsement = mutation({
  args: {
    profileUserId: v.id("users"),
    skill: v.string(),
  },
  handler: async (ctx, { profileUserId, skill }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError({
        code: "unauthenticated",
        message: "Sign in required",
      });
    }
    const row = await ctx.db
      .query("endorsements")
      .withIndex("by_profile_skill", (q) =>
        q.eq("profileUserId", profileUserId).eq("skill", skill),
      )
      .filter((q) => q.eq(q.field("endorserId"), userId))
      .unique();
    if (row) await ctx.db.delete(row._id);
    return { ok: true };
  },
});

export const listEndorsements = query({
  args: { profileUserId: v.id("users") },
  handler: async (ctx, { profileUserId }) => {
    // by_profile_skill is (profileUserId, skill); an eq on just the first
    // field is a valid prefix, so this reads only the subject's endorsements
    // instead of scanning every endorsement in the system.
    const rows = await ctx.db
      .query("endorsements")
      .withIndex("by_profile_skill", (q) => q.eq("profileUserId", profileUserId))
      .collect();
    const me = await getAuthUserId(ctx);
    // Aggregate by skill with count + 3 recent endorser names.
    const bySkill = new Map<
      string,
      {
        count: number;
        recent: Array<{ name: string; slug: string | null }>;
        iEndorsed: boolean;
      }
    >();
    rows.sort((a, b) => b.createdAt - a.createdAt);
    for (const r of rows) {
      const bucket = bySkill.get(r.skill) ?? {
        count: 0,
        recent: [],
        iEndorsed: false,
      };
      bucket.count += 1;
      if (me && r.endorserId === me) bucket.iEndorsed = true;
      if (bucket.recent.length < 3) {
        // @no-privacy-required: returns only identity fields (displayName, slug) that applyPrivacy always includes.
        const profile = await ctx.db
          .query("profiles")
          .withIndex("by_userId", (q) => q.eq("userId", r.endorserId))
          .unique();
        bucket.recent.push({
          name: profile?.displayName ?? "Alumna",
          slug: profile?.slug ?? null,
        });
      }
      bySkill.set(r.skill, bucket);
    }
    return Array.from(bySkill.entries()).map(([skill, info]) => ({
      skill,
      ...info,
    }));
  },
});

// ─────────────────────────────────────────────────────────────
// Recommendations
// ─────────────────────────────────────────────────────────────

const VALID_RELATIONSHIPS = [
  "manager",
  "report",
  "peer",
  "client",
  "classmate",
  "mentor",
] as const;

// @no-audit-required: peer-authored, subject must approve before public.
export const writeRecommendation = mutation({
  args: {
    subjectUserId: v.id("users"),
    relationship: v.string(),
    body: v.string(),
  },
  handler: async (ctx, { subjectUserId, relationship, body }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError({
        code: "unauthenticated",
        message: "Sign in required",
      });
    }
    if (userId === subjectUserId) {
      throw new ConvexError({
        code: "self-rec",
        message: "You cannot recommend yourself",
      });
    }
    if (
      !VALID_RELATIONSHIPS.includes(
        relationship as (typeof VALID_RELATIONSHIPS)[number],
      )
    ) {
      throw new ConvexError({
        code: "invalid-relationship",
        message: `Relationship must be: ${VALID_RELATIONSHIPS.join(", ")}`,
      });
    }
    const trimmed = body.trim();
    if (trimmed.length < 80 || trimmed.length > 3000) {
      throw new ConvexError({
        code: "invalid-body",
        message: "Recommendations must be 80–3000 characters",
      });
    }
    const id = await ctx.db.insert("recommendations", {
      subjectUserId,
      authorId: userId,
      relationship,
      body: trimmed,
      status: "pending",
      createdAt: Date.now(),
    });
    return { recommendationId: id };
  },
});

// @no-audit-required: subject approves their own recommendation.
export const decideRecommendation = mutation({
  args: {
    recommendationId: v.id("recommendations"),
    decision: v.union(v.literal("published"), v.literal("rejected")),
  },
  handler: async (ctx, { recommendationId, decision }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError({
        code: "unauthenticated",
        message: "Sign in required",
      });
    }
    const row = await ctx.db.get(recommendationId);
    if (!row) {
      throw new ConvexError({
        code: "not-found",
        message: "Recommendation not found",
      });
    }
    if (row.subjectUserId !== userId) {
      throw new ConvexError({
        code: "forbidden",
        message: "Only the subject can approve this",
      });
    }
    await ctx.db.patch(recommendationId, {
      status: decision,
      decidedAt: Date.now(),
    });
    return { ok: true };
  },
});

export const listPublishedRecommendations = query({
  args: { subjectUserId: v.id("users") },
  handler: async (ctx, { subjectUserId }) => {
    const rows = await ctx.db
      .query("recommendations")
      .withIndex("by_subject_status", (q) =>
        q.eq("subjectUserId", subjectUserId).eq("status", "published"),
      )
      .collect();
    rows.sort((a, b) => (b.decidedAt ?? 0) - (a.decidedAt ?? 0));
    const out = [];
    for (const r of rows) {
      const profile = await ctx.db
        .query("profiles")
        .withIndex("by_userId", (q) => q.eq("userId", r.authorId))
        .unique();
      // currentRole and company are tiered, so they come from the
      // privacy-filtered copy rather than the raw row.
      const safe = profile
        ? applyPrivacy(profile, await getViewerContext(ctx, profile.userId))
        : null;
      out.push({
        _id: r._id,
        authorName: profile?.displayName ?? "Alumna",
        authorSlug: profile?.slug ?? null,
        authorRole: safe?.currentRole ?? null,
        authorCompany: safe?.company ?? null,
        relationship: r.relationship,
        body: r.body,
        decidedAt: r.decidedAt ?? r.createdAt,
      });
    }
    return out;
  },
});

export const myPendingRecommendations = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    const rows = await ctx.db
      .query("recommendations")
      .withIndex("by_subject_status", (q) =>
        q.eq("subjectUserId", userId).eq("status", "pending"),
      )
      .collect();
    rows.sort((a, b) => b.createdAt - a.createdAt);
    const out = [];
    for (const r of rows) {
      // @no-privacy-required: returns only identity fields (displayName, slug) that applyPrivacy always includes.
      const profile = await ctx.db
        .query("profiles")
        .withIndex("by_userId", (q) => q.eq("userId", r.authorId))
        .unique();
      out.push({
        _id: r._id,
        authorName: profile?.displayName ?? "Alumna",
        authorSlug: profile?.slug ?? null,
        relationship: r.relationship,
        body: r.body,
        createdAt: r.createdAt,
      });
    }
    return out;
  },
});

// ─────────────────────────────────────────────────────────────
// Open-to-work / Open-to-hire banners (profile-level toggles)
// ─────────────────────────────────────────────────────────────

// @no-audit-required: user self-service.
export const setOpenToWork = mutation({
  args: {
    on: v.boolean(),
    note: v.optional(v.string()),
  },
  handler: async (ctx, { on, note }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError({
        code: "unauthenticated",
        message: "Sign in required",
      });
    }
    // @no-privacy-required: self-read: the authenticated user's own row.
    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .unique();
    if (!profile) {
      throw new ConvexError({
        code: "no-profile",
        message: "Create your profile first",
      });
    }
    const trimmed = note?.trim();
    if (trimmed && trimmed.length > 280) {
      throw new ConvexError({
        code: "note-too-long",
        message: "Note must be 280 characters or fewer",
      });
    }
    await ctx.db.patch(profile._id, {
      openToWork: on,
      openToWorkNote: on ? trimmed || undefined : undefined,
      openToWorkUpdatedAt: Date.now(),
      updatedAt: Date.now(),
    });
    return { ok: true };
  },
});

// @no-audit-required: user self-service (employer-admin sets on company).
export const setOpenToHire = mutation({
  args: {
    on: v.boolean(),
    note: v.optional(v.string()),
  },
  handler: async (ctx, { on, note }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError({
        code: "unauthenticated",
        message: "Sign in required",
      });
    }
    // @no-privacy-required: self-read: the authenticated user's own row.
    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .unique();
    if (!profile) {
      throw new ConvexError({
        code: "no-profile",
        message: "Create your profile first",
      });
    }
    const trimmed = note?.trim();
    if (trimmed && trimmed.length > 280) {
      throw new ConvexError({
        code: "note-too-long",
        message: "Note must be 280 characters or fewer",
      });
    }
    await ctx.db.patch(profile._id, {
      openToHire: on,
      openToHireNote: on ? trimmed || undefined : undefined,
      updatedAt: Date.now(),
    });
    return { ok: true };
  },
});

// ─────────────────────────────────────────────────────────────
// Global search palette source
// ─────────────────────────────────────────────────────────────

