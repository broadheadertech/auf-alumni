import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

/**
 * Foundational schema (Stories 1.2 + 1.8 + Epic 2).
 *
 * Includes auth tables from @convex-dev/auth + our domain tables. The auth
 * library manages `users`, `authAccounts`, `authSessions`, `authVerifiers`,
 * `authRefreshTokens`, `authVerificationCodes`, `authRateLimits`. We extend
 * the auth `users` table with our domain fields (roles, planTier, DPA
 * consent, lifecycle timestamps).
 *
 * Schema is incremental — new tables land with their respective epic stories.
 */
export default defineSchema({
  ...authTables,

  // ---------- users (extended from authTables.users) ----------
  // Convex Auth manages email, emailVerificationTime, etc.
  // We extend with domain-specific fields.
  users: defineTable({
    // From authTables.users
    email: v.optional(v.string()),
    emailVerificationTime: v.optional(v.number()),
    image: v.optional(v.string()),
    name: v.optional(v.string()),
    phone: v.optional(v.string()),
    phoneVerificationTime: v.optional(v.number()),
    isAnonymous: v.optional(v.boolean()),
    // Our additions — all optional because Convex Auth INSERTs the row before
    // bootstrapAfterSignup fills domain fields in. The bootstrap mutation
    // enforces presence at the application level.
    roles: v.optional(v.array(v.string())),
    createdAt: v.optional(v.number()),
    lastLoginAt: v.optional(v.number()),
    deletedAt: v.optional(v.number()),
    deletedAtHardDeleteScheduledFor: v.optional(v.number()),
    suspendedAt: v.optional(v.number()),
    suspendedReason: v.optional(v.string()),
    // Why the account is off: "suspended" | "deactivated" | "rejected".
    suspendedKind: v.optional(v.string()),
    consentAcknowledgedAt: v.optional(v.number()),
    consentVersion: v.optional(v.string()),
    planTier: v.optional(v.string()),
    subscriptionId: v.optional(v.string()),
    usageLimits: v.optional(
      v.object({
        connectionsPerDay: v.optional(v.number()),
        messagesPerDay: v.optional(v.number()),
      }),
    ),
  })
    .index("email", ["email"])
    // Every directory read has to know which accounts are hidden. Without
    // these it collected the whole users table to find the handful that are
    // switched off. Both fields are optional, and Convex orders `undefined`
    // below every number, so a `.gt(field, 0)` range reads only the rows
    // where the field is actually set — i.e. exactly the hidden accounts.
    .index("by_suspended", ["suspendedAt"])
    .index("by_deleted", ["deletedAt"]),

  // ---------- profiles ----------
  profiles: defineTable({
    userId: v.id("users"),
    slug: v.string(),
    displayName: v.string(),
    registryName: v.optional(v.string()),
    initials: v.string(),
    batch: v.number(),
    program: v.string(),
    degree: v.string(),
    currentRole: v.optional(v.string()),
    company: v.optional(v.string()),
    city: v.optional(v.string()),
    country: v.optional(v.string()),
    // Contact details. All three are privacy-tiered like any other profile
    // field (see convex/helpers/privacy.ts); `addressLine` defaults to
    // "private" in the editor because a home address should never become
    // alumni-visible by omission.
    phone: v.optional(v.string()),
    addressLine: v.optional(v.string()),
    // Social / web presence. Sanitised to http(s) on write — these render
    // into href attributes. See convex/helpers/links.ts.
    links: v.optional(
      v.object({
        linkedin: v.optional(v.string()),
        facebook: v.optional(v.string()),
        instagram: v.optional(v.string()),
        github: v.optional(v.string()),
        website: v.optional(v.string()),
      }),
    ),
    // Name of an admin-managed "status" reference item (e.g. "Employed").
    employmentStatus: v.optional(v.string()),
    bio: v.optional(v.string()),
    skills: v.array(v.string()),
    openTo: v.array(v.string()),
    // Employment history. `years` is the DERIVED display label (recomputed
    // server-side from the structured fields on every write) so existing
    // render sites keep working; the start/end fields are what reporting and
    // the work-anniversary cron actually read. Structured fields are optional
    // because rows predating the migration may not have parsed.
    // See convex/helpers/experience.ts.
    experience: v.array(
      v.object({
        role: v.string(),
        company: v.string(),
        years: v.string(),
        startYear: v.optional(v.number()),
        startMonth: v.optional(v.number()), // 1-12
        endYear: v.optional(v.number()),
        endMonth: v.optional(v.number()),
        current: v.optional(v.boolean()),
      }),
    ),
    education: v.array(
      v.object({
        degree: v.string(),
        program: v.string(),
        school: v.string(),
        year: v.number(),
      }),
    ),
    photoStorageId: v.optional(v.id("_storage")),
    // Default resume — uploaded once on the profile and reusable across job
    // applications. The apply flow can either reuse this or accept a
    // per-application upload.
    resumeStorageId: v.optional(v.id("_storage")),
    resumeFilename: v.optional(v.string()),
    resumeUploadedAt: v.optional(v.number()),
    // Discovery banners — opt-in flags surfaced to viewers + recruiters.
    openToWork: v.optional(v.boolean()),
    openToWorkNote: v.optional(v.string()),
    openToWorkUpdatedAt: v.optional(v.number()),
    openToHire: v.optional(v.boolean()),
    openToHireNote: v.optional(v.string()),
    privacyTiers: v.record(v.string(), v.string()),
    verifiedAt: v.optional(v.number()),
    // Stable, opaque virtual Alumni-ID — minted once on the first ID-card
    // request for a verified profile. Format: `AUF-{batch}-{6-digit-seq}`.
    // The QR on the digital ID encodes this so anyone can hit
    // `/verify/{alumniId}` to confirm authenticity.
    alumniId: v.optional(v.string()),
    alumniIdIssuedAt: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
    excludeFromSearchEngines: v.boolean(),
    // Denormalised haystack for the search_all index below. Optional so rows
    // written before it existed stay valid; every profile write refreshes it
    // and seedActivity:backfillSearchText fills in the rest.
    searchText: v.optional(v.string()),
  })
    .index("by_slug", ["slug"])
    .index("by_userId", ["userId"])
    .index("by_batch_program", ["batch", "program"])
    // Text search over the roster.
    //
    // `searchText` is a denormalised blob of everything the directory matches
    // on — display name, role, company, bio and skills — maintained on write
    // by buildSearchText() in convex/helpers/searchText.ts. One index over it
    // beats three per-field indexes because the directory treats those fields
    // as a single haystack, and because `skills` is an array, which cannot be
    // a searchField by itself. `searchField` is tokenised by Convex and
    // matched prefix-wise; filterFields are equality-only narrowing applied
    // inside the index, which is what keeps a filtered search from degrading
    // into a scan.
    .searchIndex("search_all", {
      searchField: "searchText",
      filterFields: ["batch", "program", "city", "country", "employmentStatus"],
    })
    .searchIndex("search_name", {
      searchField: "displayName",
      filterFields: ["batch", "program", "city", "country"],
    })
    .index("by_alumni_id", ["alumniId"])
    // `verifiedAt == null` is the gate on almost every profiles read: the
    // directory, facets, suggestions, digests and the public slices all drop
    // unverified rows. Indexing it turns "collect everything, then filter"
    // into a range read over just the verified rows. Same `undefined`-sorts-
    // first trick as the users indexes above; see verifiedProfiles() in
    // convex/helpers/indexedReads.ts.
    .index("by_verified", ["verifiedAt"]),

  // ---------- academic taxonomy (admin-managed reference data) ----------
  // Colleges and their courses/programs, managed from the admin settings page
  // so the lists alumni pick from stay current without a code change. Programs
  // are stored on profiles as free strings (by name); these tables are the
  // canonical source that powers every picker/filter and the program→college
  // classification.
  colleges: defineTable({
    name: v.string(),
    shortName: v.optional(v.string()),
    sortOrder: v.number(),
    archivedAt: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_sort", ["sortOrder"]),

  programs: defineTable({
    name: v.string(),
    collegeId: v.id("colleges"),
    degree: v.optional(v.string()), // "Undergraduate" | "Graduate"
    sortOrder: v.number(),
    archivedAt: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_college", ["collegeId"])
    .index("by_sort", ["sortOrder"]),

  // ---------- CMS: reference lists (admin-managed) ----------
  // One table for the simple admin-editable pick lists: areas (locations),
  // employment statuses, and skill sets. `kind` partitions them; `group` is an
  // optional grouping label (region for areas, category for skills). Like
  // programs, values are stored on profiles by name — these rows are the
  // canonical source for pickers and filters.
  referenceItems: defineTable({
    kind: v.string(), // "area" | "status" | "skill"
    name: v.string(),
    group: v.optional(v.string()),
    description: v.optional(v.string()),
    sortOrder: v.number(),
    archivedAt: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_kind_sort", ["kind", "sortOrder"]),

  // ---------- CMS: editable page copy ----------
  // One row per page (`key`, e.g. "home"). `fields` is a flat map of
  // field-key → text; the server whitelists keys per page and merges with
  // built-in defaults, so an empty table still renders the original copy.
  siteContent: defineTable({
    key: v.string(),
    fields: v.record(v.string(), v.string()),
    updatedAt: v.number(),
    updatedBy: v.optional(v.id("users")),
  }).index("by_key", ["key"]),

  // ---------- contact enquiries (public forms) ----------
  // Every "contact us" path writes here so nothing depends on the visitor
  // having a mail client and the Office of Alumni Relations can triage from
  // the admin console. See convex/enquiries.ts.
  enquiries: defineTable({
    topic: v.string(), // "employer" | "support" | "general" | "privacy" | "security"
    name: v.string(),
    email: v.string(),
    organisation: v.optional(v.string()),
    message: v.string(),
    sourcePath: v.optional(v.string()),
    // Set when the sender was signed in.
    submittedBy: v.optional(v.id("users")),
    status: v.string(), // "new" | "in-progress" | "closed"
    adminNotes: v.optional(v.string()),
    handledBy: v.optional(v.id("users")),
    handledAt: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_status_time", ["status", "createdAt"])
    .index("by_email_time", ["email", "createdAt"])
    // The admin list is every enquiry, newest first, with no status filter --
    // so the leading `status` field of by_status_time is in the way.
    .index("by_created", ["createdAt"])
    .searchIndex("search_message", {
      searchField: "message",
      filterFields: ["status", "topic"],
    }),

  // ---------- CMS: articles (newsroom) ----------
  articles: defineTable({
    title: v.string(),
    slug: v.string(),
    excerpt: v.optional(v.string()),
    body: v.string(), // plain text; blank lines separate paragraphs
    category: v.optional(v.string()),
    coverStorageId: v.optional(v.id("_storage")),
    status: v.string(), // "draft" | "published" | "archived"
    publishedAt: v.optional(v.number()),
    authorId: v.optional(v.id("users")),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_slug", ["slug"])
    .index("by_status_published", ["status", "publishedAt"])
    // The admin list is ordered most-recently-edited first, which was being
    // done by collecting every article and sorting in memory.
    .index("by_updated", ["updatedAt"])
    .searchIndex("search_title", {
      searchField: "title",
      filterFields: ["status", "category"],
    })
    .searchIndex("search_body", {
      searchField: "body",
      filterFields: ["status"],
    }),

  // ---------- verificationSubmissions (Epic 2 Stories 2.3, 2.4) ----------
  verificationSubmissions: defineTable({
    userId: v.id("users"),
    // User-claimed identity
    claimedName: v.string(),
    claimedBatch: v.number(),
    claimedProgram: v.string(),
    // Upload artifacts (Sensitive Personal Information — segregated storage)
    idStorageId: v.optional(v.id("_storage")),
    diplomaStorageId: v.optional(v.id("_storage")),
    // Registry hook result (snapshotted at submission time for audit)
    registryMatched: v.boolean(),
    registryConfidence: v.optional(v.number()),
    registryRecordSnapshot: v.optional(v.any()),
    // Status machine
    status: v.string(),
    // "pending-review" | "approved-fast-path" | "approved" | "rejected" |
    // "info-requested" | "escalated"
    statusReason: v.optional(v.string()),
    flags: v.array(v.string()),
    // ("name-mismatch" | "no-registry-match" | "id-quality-low")[]
    // Decision metadata
    decidedAt: v.optional(v.number()),
    decidedBy: v.optional(v.id("users")),
    artifactsPurgedAt: v.optional(v.number()),
    // Lifecycle
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_status_time", ["status", "updatedAt"])
    // by_status_time is keyed on updatedAt, but the admin throughput panel
    // asks "approved, decided since X" — a different field, so it was
    // scanning the table.
    .index("by_status_decided", ["status", "decidedAt"]),

  // ---------- connections (Epic 5) ----------
  // One row per directed request. When status becomes "connected", that single
  // row represents the bidirectional connection (we don't duplicate).
  // Status: "pending" | "connected" | "declined"
  // Lookup pair is normalised so the (userA, userB) index is order-independent:
  // userA always < userB (string compare) regardless of who sent the request.
  connections: defineTable({
    requesterId: v.id("users"),
    recipientId: v.id("users"),
    userA: v.id("users"), // lower-id of the pair (canonical ordering)
    userB: v.id("users"), // higher-id of the pair
    status: v.string(),
    note: v.optional(v.string()),
    createdAt: v.number(),
    decidedAt: v.optional(v.number()),
  })
    .index("by_requester_status", ["requesterId", "status"])
    .index("by_recipient_status", ["recipientId", "status"])
    .index("by_pair", ["userA", "userB"])
    // A connection is stored once, with the lower id as userA, so finding
    // everyone connected to a user means walking both sides. by_pair handles
    // the userA side, but userB is not a usable prefix of it, so that half was
    // a full table scan on every connections read.
    .index("by_userB", ["userB"])
    // The other three all need a specific user to narrow on. The analytics
    // dashboard wants every connected pair in the system, which none of them
    // can answer, so it was reading the whole table.
    .index("by_status", ["status"]),

  // ---------- blocks (Epic 5 Story 5.4) ----------
  blocks: defineTable({
    blockerId: v.id("users"),
    blockedId: v.id("users"),
    createdAt: v.number(),
  })
    .index("by_blocker_blocked", ["blockerId", "blockedId"])
    .index("by_blocked_blocker", ["blockedId", "blockerId"]),

  // ---------- jobs (Epic 13) ----------
  jobs: defineTable({
    employerOrgId: v.id("employerOrgs"),
    title: v.string(),
    description: v.string(), // overview / "about the role"
    // Structured posting sections (each a list of bullet points). Optional so
    // legacy/seeded jobs without them still render (the UI falls back to
    // parsing the description).
    responsibilities: v.optional(v.array(v.string())),
    requirements: v.optional(v.array(v.string())),
    benefits: v.optional(v.array(v.string())),
    location: v.string(),
    workMode: v.optional(v.string()), // "remote" | "hybrid" | "onsite"
    employmentType: v.string(), // "full-time" | "part-time" | "contract" | "internship"
    experienceLevel: v.optional(v.string()), // "entry" | "mid" | "senior" | "lead"
    salaryMin: v.optional(v.number()),
    salaryMax: v.optional(v.number()),
    salaryCurrency: v.optional(v.string()),
    // Required skill sets for the role, picked by the employer. Stores skill
    // NAMES (canonical casing from referenceItems kind "skill" when matched;
    // free-text allowed). Optional so legacy jobs stay valid.
    skills: v.optional(v.array(v.string())),
    targetingBatches: v.optional(v.array(v.number())),
    targetingPrograms: v.optional(v.array(v.string())),
    targetingSkills: v.optional(v.array(v.string())),
    targetingCity: v.optional(v.string()),
    aufOnly: v.boolean(),
    status: v.string(), // "pending-moderation" | "published" | "suspended" | "closed"
    statusReason: v.optional(v.string()),
    createdBy: v.id("users"),
    createdAt: v.number(),
    publishedAt: v.optional(v.number()),
    closingAt: v.optional(v.number()),
    suspendedAt: v.optional(v.number()),
    decidedBy: v.optional(v.id("users")),
  })
    .index("by_status_time", ["status", "createdAt"])
    .index("by_employer_time", ["employerOrgId", "createdAt"])
    .searchIndex("search_title", {
      searchField: "title",
      filterFields: ["status", "employmentType", "workMode", "employerOrgId"],
    })
    .searchIndex("search_description", {
      searchField: "description",
      filterFields: ["status"],
    })
    .index("by_published", ["publishedAt"]),

  applications: defineTable({
    jobId: v.id("jobs"),
    applicantId: v.id("users"),
    coverNote: v.optional(v.string()),
    profileSnapshot: v.any(), // privacy-filtered snapshot at submission time
    stage: v.string(), // "new" | "screening" | "interview" | "offered" | "hired" | "not-selected"
    referredBy: v.optional(v.id("users")),
    // Screening appointment. The pipeline had an "interview" stage but no
    // interview: no date, no place, and nothing the applicant could see or
    // respond to, so scheduling happened off-platform or not at all.
    //
    // `respondedAt`/`response` are the applicant's side — an appointment
    // nobody confirmed is not a booking, and an employer needs to know the
    // difference between "not seen it yet" and "can't make it".
    interview: v.optional(
      v.object({
        startsAt: v.number(),
        durationMinutes: v.optional(v.number()),
        mode: v.string(), // "onsite" | "online" | "phone"
        // Address for onsite, joining link for online, number for phone.
        location: v.optional(v.string()),
        note: v.optional(v.string()),
        scheduledBy: v.id("users"),
        scheduledAt: v.number(),
        cancelledAt: v.optional(v.number()),
        response: v.optional(v.string()), // "accepted" | "declined"
        responseNote: v.optional(v.string()),
        respondedAt: v.optional(v.number()),
      }),
    ),
    // Explicit, employer-triggered "CV reviewed" marker. Independent of stage —
    // an employer marks the CV reviewed by a deliberate action, and analytics
    // count reviews from this field rather than inferring from stage movement.
    reviewedAt: v.optional(v.number()),
    reviewedBy: v.optional(v.id("users")),
    // Optional applicant-disclosed salary expectation. Captured at apply
    // time; visible to the posting employer + moderators only.
    salaryExpectation: v.optional(
      v.object({
        min: v.number(),
        max: v.number(),
        currency: v.string(), // ISO 4217 — "PHP" by default
        period: v.string(), // "monthly" | "annual"
      }),
    ),
    // Optional resume / CV uploaded via Convex storage at apply time.
    // The PDF/DOC binary lives in storage; we keep only the pointer.
    resumeStorageId: v.optional(v.id("_storage")),
    resumeFilename: v.optional(v.string()),
    // Stage timing for analytics: when the stage last changed, and when the
    // application reached "hired" (time-to-hire = hiredAt − createdAt).
    stageChangedAt: v.optional(v.number()),
    hiredAt: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_job_stage", ["jobId", "stage"])
    .index("by_applicant_time", ["applicantId", "createdAt"])
    // by_applicant_time needs an applicant to narrow on. The analytics
    // dashboard wants every application in a time window regardless of who
    // filed it, which that index cannot answer.
    .index("by_created", ["createdAt"]),

  // ---------- mentorshipRequests (Epic 14) ----------
  mentorshipRequests: defineTable({
    requesterId: v.id("users"),
    mentorId: v.id("users"),
    topic: v.string(),
    proposedTimes: v.array(v.string()),
    status: v.string(), // "requested" | "scheduled" | "completed" | "cancelled" | "declined"
    scheduledFor: v.optional(v.number()),
    completedAt: v.optional(v.number()),
    feedback: v.optional(v.string()),
    rating: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_mentor_status", ["mentorId", "status"])
    .index("by_requester_status", ["requesterId", "status"]),

  referrals: defineTable({
    referrerId: v.id("users"),
    refereeId: v.id("users"),
    jobId: v.id("jobs"),
    note: v.optional(v.string()),
    appliedAt: v.optional(v.number()),
    hiredAt: v.optional(v.number()),
    createdAt: v.number(),
  })
    .index("by_job", ["jobId"])
    .index("by_referrer_time", ["referrerId", "createdAt"]),

  // ---------- billing (Epic 16) ----------
  subscriptions: defineTable({
    employerOrgId: v.id("employerOrgs"),
    processor: v.string(), // "stripe" | "paymongo" | "maya" | "manual-comp"
    processorSubscriptionId: v.optional(v.string()),
    planTier: v.string(),
    status: v.string(), // "active" | "past_due" | "canceled" | "comp"
    quotaPerMonth: v.optional(v.number()),
    activatedAt: v.number(),
    cancelledAt: v.optional(v.number()),
  })
    .index("by_employer_status", ["employerOrgId", "status"]),

  billingEvents: defineTable({
    employerOrgId: v.id("employerOrgs"),
    processor: v.string(),
    eventId: v.string(), // deduplication key from processor webhook
    eventType: v.string(),
    amountMinor: v.optional(v.number()), // amount in minor units (centavos)
    currency: v.optional(v.string()),
    raw: v.any(),
    receivedAt: v.number(),
  })
    .index("by_event_id", ["eventId"])
    .index("by_employer_time", ["employerOrgId", "receivedAt"]),

  // ---------- posts (Epic 8) ----------
  posts: defineTable({
    authorId: v.id("users"),
    kind: v.string(), // "text" | "image" | "work-anniversary" | "milestone"
    content: v.string(),
    imageStorageId: v.optional(v.id("_storage")),
    visibilityTier: v.string(), // "connections" | "alumni"
    autoGenerated: v.boolean(),
    relatedMetadata: v.optional(v.any()),
    createdAt: v.number(),
    deletedAt: v.optional(v.number()),
  })
    .index("by_author_time", ["authorId", "createdAt"])
    .index("by_time", ["createdAt"]),

  // ---------- events (Epic 9) ----------
  events: defineTable({
    title: v.string(),
    description: v.string(),
    startsAt: v.number(),
    endsAt: v.optional(v.number()),
    locationLabel: v.optional(v.string()),
    onlineUrl: v.optional(v.string()),
    capacity: v.optional(v.number()),
    audienceFilter: v.optional(
      v.object({
        batches: v.optional(v.array(v.number())),
        programs: v.optional(v.array(v.string())),
      }),
    ),
    publishedBy: v.id("users"),
    publishedAt: v.number(),
    cancelledAt: v.optional(v.number()),
    // Visible to logged-out visitors on the marketing site. Opt-in, and
    // absent means private: events can carry an audienceFilter restricting
    // them to particular batches or programmes, so defaulting the roster to
    // public would leak alumni-only gatherings the day this shipped.
    isPublic: v.optional(v.boolean()),
    coverImageStorageId: v.optional(v.id("_storage")),
    category: v.optional(
      v.union(
        v.literal("reunion"),
        v.literal("webinar"),
        v.literal("meetup"),
        v.literal("by-program"),
        v.literal("online-meeting"),
        v.literal("other"),
      ),
    ),
    agenda: v.optional(
      v.array(
        v.object({
          time: v.string(),
          title: v.string(),
          description: v.optional(v.string()),
        }),
      ),
    ),
  })
    .index("by_starts_at", ["startsAt"])
    .index("by_published_at", ["publishedAt"])
    .searchIndex("search_title", {
      searchField: "title",
      filterFields: ["category"],
    }),

  // ---------- emailed event invitations ----------
  // An invitation is sent to a typed-in address, which may belong to nobody on
  // the platform, so the response cannot be keyed on a user. One row per
  // invitation carries an unguessable token; the token IS the identity in the
  // emailed link, exactly as cardActivations works, and it is what lets an
  // RSVP be recorded without asking the recipient to sign in.
  //
  // Anyone holding the link can answer it. That is inherent to one-tap email
  // RSVP and is why the token is random rather than derived from the event or
  // the address: knowing either tells you nothing about the other.
  eventInvites: defineTable({
    token: v.string(),
    eventId: v.id("events"),
    email: v.string(),
    invitedName: v.optional(v.string()),
    invitedBy: v.optional(v.id("users")),
    createdAt: v.number(),
    // Set when the recipient answers. They may answer again to change it.
    response: v.optional(v.string()), // "yes" | "maybe" | "no"
    respondedAt: v.optional(v.number()),
  })
    .index("by_token", ["token"])
    .index("by_event", ["eventId"])
    .index("by_event_email", ["eventId", "email"]),

  rsvps: defineTable({
    eventId: v.id("events"),
    userId: v.id("users"),
    status: v.string(), // "yes" | "maybe" | "waitlist" | "cancelled"
    rsvpedAt: v.number(),
    remindedAt24h: v.optional(v.number()),
    remindedAt1h: v.optional(v.number()),
  })
    .index("by_event_status", ["eventId", "status"])
    .index("by_user_status", ["userId", "status"]),

  // ---------- messages (Epic 10) ----------
  messageThreads: defineTable({
    userA: v.id("users"),
    userB: v.id("users"),
    lastMessageAt: v.number(),
    lastMessagePreview: v.string(),
    unreadForUserA: v.number(),
    unreadForUserB: v.number(),
  })
    .index("by_pair", ["userA", "userB"])
    .index("by_lastA", ["userA", "lastMessageAt"])
    .index("by_lastB", ["userB", "lastMessageAt"]),

  messages: defineTable({
    threadId: v.id("messageThreads"),
    senderId: v.id("users"),
    recipientId: v.id("users"),
    content: v.string(),
    sentAt: v.number(),
    readAt: v.optional(v.number()),
  })
    .index("by_thread_time", ["threadId", "sentAt"])
    .index("by_recipient_sent", ["recipientId", "sentAt"]),

  reports: defineTable({
    reporterId: v.id("users"),
    reportedUserId: v.id("users"),
    category: v.string(), // "spam" | "harassment" | "impersonation" | "other"
    details: v.string(),
    createdAt: v.number(),
    resolvedAt: v.optional(v.number()),
    resolvedBy: v.optional(v.id("users")),
    resolution: v.optional(v.string()),
  })
    .index("by_status_time", ["resolvedAt", "createdAt"])
    .index("by_reporter", ["reporterId"]),

  // ---------- notifications + preferences (Epic 11) ----------
  notifications: defineTable({
    userId: v.id("users"),
    kind: v.string(), // "connection-request" | "connection-accepted" | "dm" | "rsvp-reminder" | …
    title: v.string(),
    body: v.string(),
    href: v.optional(v.string()),
    readAt: v.optional(v.number()),
    createdAt: v.number(),
  })
    .index("by_user_time", ["userId", "createdAt"])
    .index("by_user_unread", ["userId", "readAt"]),

  notificationPrefs: defineTable({
    userId: v.id("users"),
    // Map of channel-name → boolean. Channels: connectionRequestEmail,
    // connectionRequestInApp, dmEmail, dmInApp, mentorshipEmail, etc.
    prefs: v.record(v.string(), v.boolean()),
    digestFrequency: v.optional(v.string()), // "weekly" | "off"
    updatedAt: v.number(),
  }).index("by_user", ["userId"]),

  // ---------- dataSubjectRequests (Epic 7 Story 7.2) ----------
  // Tracks DPA rights requests for NFR33 SLA evidence.
  dataSubjectRequests: defineTable({
    userId: v.id("users"),
    type: v.string(),
    // "access" | "correction" | "erasure" | "portability" | "objection" | "complaint"
    requestedAt: v.number(),
    acknowledgedAt: v.optional(v.number()),
    fulfilledAt: v.optional(v.number()),
    outcome: v.optional(v.string()),
    notes: v.optional(v.string()),
  })
    .index("by_user", ["userId"])
    .index("by_type_time", ["type", "requestedAt"]),

  // ---------- incidents (Epic 7 Story 7.3) ----------
  // Tracks privacy / security incidents and the NFR34 72-hour notification clock.
  incidents: defineTable({
    title: v.string(),
    severity: v.string(), // "low" | "medium" | "high" | "critical"
    description: v.string(),
    startedAt: v.number(),
    startedBy: v.id("users"),
    affectedScope: v.optional(v.string()),
    npcNotifiedAt: v.optional(v.number()),
    subjectsNotifiedAt: v.optional(v.number()),
    closedAt: v.optional(v.number()),
    closedBy: v.optional(v.id("users")),
    closureNotes: v.optional(v.string()),
  })
    .index("by_started_at", ["startedAt"])
    .index("by_severity", ["severity"]),

  // ---------- auditEntries (NFR11 invariant) ----------
  auditEntries: defineTable({
    actorId: v.optional(v.id("users")),
    actorType: v.string(),
    actionType: v.string(),
    targetType: v.string(),
    targetId: v.string(),
    reason: v.optional(v.string()),
    metadata: v.optional(v.any()),
    timestamp: v.number(),
  })
    .index("by_actor_time", ["actorId", "timestamp"])
    .index("by_action_time", ["actionType", "timestamp"])
    .index("by_target", ["targetType", "targetId"]),

  // ---------- employerOrgs (Story 1.8 — Phase 3 schema) ----------
  employerOrgs: defineTable({
    name: v.string(),
    slug: v.string(),
    tier: v.string(),
    logoStorageId: v.optional(v.id("_storage")),
    websiteUrl: v.optional(v.string()),
    hqCity: v.optional(v.string()),
    // Company profile — edited by the org's own employer admins from
    // /employer/company and shown on the public /companies/[slug] page.
    tagline: v.optional(v.string()),
    about: v.optional(v.string()),
    industry: v.optional(v.string()),
    companySize: v.optional(v.string()),
    foundedYear: v.optional(v.number()),
    contactEmail: v.optional(v.string()),
    // Partnership contract (admin-managed): ISO dates + signed MOA / NDA.
    contractStart: v.optional(v.string()),
    contractEnd: v.optional(v.string()),
    moaDoc: v.optional(
      v.object({
        filename: v.string(),
        sizeKb: v.number(),
        uploadedAt: v.string(),
        storageId: v.optional(v.id("_storage")),
      }),
    ),
    ndaDoc: v.optional(
      v.object({
        filename: v.string(),
        sizeKb: v.number(),
        uploadedAt: v.string(),
        storageId: v.optional(v.id("_storage")),
      }),
    ),
    mouAcknowledgedAt: v.optional(v.number()),
    planTier: v.string(),
    subscriptionId: v.optional(v.string()),
    jobPostQuota: v.optional(v.number()),
    jobPostsUsed: v.number(),
    // Users with employer-admin authority over this org. Only these users
    // (plus super-admin / moderator) can list, post jobs to, or view the
    // pipeline of this employer org. v1 stores admins inline; if many-to-many
    // grows beyond a handful of admins per org, migrate to a join table.
    adminUserIds: v.optional(v.array(v.id("users"))),
    createdAt: v.number(),
    updatedAt: v.number(),
    suspendedAt: v.optional(v.number()),
    suspendedReason: v.optional(v.string()),
    suspendedKind: v.optional(v.string()), // "deactivated" | "rejected"
  })
    .index("by_slug", ["slug"])
    .index("by_tier", ["tier"])
    .searchIndex("search_name", {
      searchField: "name",
      filterFields: ["tier", "industry", "hqCity"],
    }),

  // ---------- AUF Academy (Epic 17) ----------
  // On-demand "how to" courses taught by verified alumni instructors.
  // Pairs with mentorship: every course exposes a 1-click DM-to-instructor.
  academyCourses: defineTable({
    instructorId: v.id("users"),
    slug: v.string(),
    title: v.string(),
    summary: v.string(), // 1-2 sentence elevator pitch
    description: v.string(), // longer markdown body
    category: v.string(), // "career" | "tech" | "healthcare" | "design" | "leadership" | "soft-skills" | …
    level: v.string(), // "beginner" | "intermediate" | "advanced"
    durationMinutes: v.optional(v.number()), // sum across lessons
    coverImageStorageId: v.optional(v.id("_storage")),
    status: v.string(), // "draft" | "published" | "archived"
    publishedAt: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_slug", ["slug"])
    .index("by_instructor", ["instructorId"])
    .index("by_status_published", ["status", "publishedAt"])
    .index("by_category_status", ["category", "status"])
    .searchIndex("search_title", {
      searchField: "title",
      filterFields: ["status", "category", "level"],
    }),

  academyLessons: defineTable({
    courseId: v.id("academyCourses"),
    order: v.number(),
    title: v.string(),
    kind: v.string(), // "video" | "article"
    videoUrl: v.optional(v.string()), // YouTube / Vimeo embed URL
    articleMarkdown: v.optional(v.string()),
    durationMinutes: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_course_order", ["courseId", "order"]),

  academyEnrollments: defineTable({
    userId: v.id("users"),
    courseId: v.id("academyCourses"),
    completedLessonIds: v.array(v.id("academyLessons")),
    enrolledAt: v.number(),
    lastViewedLessonId: v.optional(v.id("academyLessons")),
    completedAt: v.optional(v.number()),
  })
    .index("by_user", ["userId"])
    .index("by_user_course", ["userId", "courseId"])
    .index("by_course", ["courseId"]),

  // ---------- LinkedIn-parity social primitives ----------

  // Asymmetric follow (one-way). Distinct from connections (two-way).
  // Lets thought-leader alumni broadcast without needing reciprocation.
  follows: defineTable({
    followerId: v.id("users"),
    followeeId: v.id("users"),
    createdAt: v.number(),
  })
    .index("by_follower", ["followerId"])
    .index("by_followee", ["followeeId"])
    .index("by_pair", ["followerId", "followeeId"]),

  // Skill endorsements — peers endorse a named skill on someone's profile.
  // One row per (endorser, profile, skill); endorser can only endorse once
  // per skill on a given profile.
  endorsements: defineTable({
    profileUserId: v.id("users"), // owner of the profile being endorsed
    endorserId: v.id("users"),
    skill: v.string(),
    createdAt: v.number(),
  })
    .index("by_profile_skill", ["profileUserId", "skill"])
    .index("by_endorser", ["endorserId"]),

  // Peer recommendations — long-form testimonials shown on profile.
  // status flow: "pending" (author wrote, awaiting subject approval) →
  // "published" (subject approved) or "rejected" (subject declined).
  recommendations: defineTable({
    subjectUserId: v.id("users"), // recommendation is about this person
    authorId: v.id("users"),
    relationship: v.string(), // "manager" | "report" | "peer" | "client" | "classmate" | "mentor" | …
    body: v.string(),
    status: v.string(), // "pending" | "published" | "rejected"
    createdAt: v.number(),
    decidedAt: v.optional(v.number()),
  })
    .index("by_subject_status", ["subjectUserId", "status"])
    .index("by_author", ["authorId"]),

  // Single-use password-reset tokens (30-min TTL). `usedAt` set when consumed
  // so the token can't be replayed.
  passwordResetTokens: defineTable({
    userId: v.id("users"),
    token: v.string(),
    expiresAt: v.number(),
    usedAt: v.optional(v.number()),
    createdAt: v.number(),
  })
    .index("by_token", ["token"])
    .index("by_user", ["userId"]),

  // ---------- RFID alumni ID cards ----------
  // Physical, non-programmable cards: only a salted HASH of the fixed UID is
  // stored (never the raw number), plus a salted PIN hash the alumna sets
  // herself. `alumnaId` is the roster key (opaque string).
  idCards: defineTable({
    alumnaId: v.string(),
    uidHash: v.optional(v.string()),
    uidSalt: v.optional(v.string()),
    pinHash: v.optional(v.string()),
    pinSalt: v.optional(v.string()),
    status: v.string(), // "issued" | "active" | "lost"
    boundAt: v.optional(v.number()),
    updatedAt: v.number(),
    // Which KDF produced the hashes above. Absent means the original djb2
    // prototype hash, which is no longer accepted — those cards must be
    // re-activated. See convex/idCards.ts.
    hashAlg: v.optional(v.string()), // "pbkdf2-sha256-v1"
    // Brute-force protection on verify(): a 4-digit PIN is only 10,000
    // guesses, and alumnaId is printed on the card's own QR code.
    failedAttempts: v.optional(v.number()),
    lockedUntil: v.optional(v.number()),
  }).index("by_alumna", ["alumnaId"]),

  // Single-use "set your PIN" tokens (30-min TTL). Emailed to the alumna.
  cardActivations: defineTable({
    token: v.string(),
    alumnaId: v.string(),
    alumnaName: v.string(),
    email: v.string(),
    createdAt: v.number(),
    expiresAt: v.number(),
    usedAt: v.optional(v.number()),
  }).index("by_token", ["token"]),
});
