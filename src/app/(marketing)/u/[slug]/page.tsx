/**
 * Public profile route (Epic 15).
 *
 * Server-rendered, privacy-enforced. Only public-tier fields reach the HTML
 * response. Unauthenticated viewers see the "stranger" perspective.
 *
 * Respects `excludeFromSearchEngines` (sets noindex meta).
 * Embeds schema.org/Person structured data for public-tier fields only.
 *
 * The deterministic header / bio / open-to banners are rendered on the
 * server so search engines + first paint stay snappy. Interactive social
 * graph features (follow, endorsements, recommendations) mount in a
 * `"use client"` `<ProfileSocial />` below the header.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchQuery } from "convex/nextjs";
import { convexAuthNextjsToken } from "@convex-dev/auth/nextjs/server";
import { api } from "@/lib/convex-api";
import { jsonLd } from "@/lib/json-ld";
import { Crumbs } from "@/components/auf/PublicShell";
import {
  FollowControl,
  ProfileSocial,
} from "@/components/auf/ProfileSocial";
import { Briefcase, GraduationCap, MapPin, ShieldCheck, Sparkles } from "@/components/icons";

type Params = Promise<{ slug: string }>;

type PublicProfile = {
  _id: string;
  userId: string;
  slug: string;
  displayName: string;
  batch?: number;
  program?: string;
  currentRole?: string;
  company?: string;
  city?: string;
  country?: string;
  bio?: string;
  skills?: string[];
  excludeFromSearchEngines?: boolean;
  verifiedAt?: number;
  openToWork?: boolean;
  openToWorkNote?: string;
  openToHire?: boolean;
  openToHireNote?: string;
};

async function loadProfile(slug: string): Promise<PublicProfile | null> {
  try {
    const result = await fetchQuery(api.profiles.getBySlug, {
      slug,
    });
    if (!result) return null;
    return result as PublicProfile;
  } catch {
    return null;
  }
}

async function loadMeId(): Promise<string | null> {
  try {
    const token = await convexAuthNextjsToken();
    if (!token) return null;
    const me = await fetchQuery(api.users.getMe, {}, { token });
    return (me as { _id?: string } | null)?._id ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const profile = await loadProfile(slug);
  if (!profile) return { title: "Profile not found" };

  const title = `${profile.displayName} | AUF Alumni`;
  const description = profile.bio
    ? profile.bio.slice(0, 160)
    : `${profile.displayName}, verified AUF graduate.`;
  return {
    title,
    description,
    robots: profile.excludeFromSearchEngines ? "noindex" : undefined,
    openGraph: { title, description, type: "profile" },
  };
}

export default async function PublicProfilePage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const [profile, meId] = await Promise.all([loadProfile(slug), loadMeId()]);
  if (!profile) notFound();

  // `meId` is the viewer's `users` ID; profile._id is a `profiles` ID, so
  // compare against profile.userId (the foreign key to users) instead.
  const isMe = meId != null && meId === profile.userId;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.displayName,
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Angeles University Foundation",
    },
    ...(profile.currentRole && { jobTitle: profile.currentRole }),
    ...(profile.company && {
      worksFor: { "@type": "Organization", name: profile.company },
    }),
    ...(profile.city && {
      address: { "@type": "PostalAddress", addressLocality: profile.city },
    }),
  };

  const initials = profile.displayName
    .split(" ")
    .slice(0, 2)
    .map((s) => s.charAt(0).toUpperCase())
    .join("");
  const roleLine = [profile.currentRole, profile.company].filter(Boolean).join(" · ");
  const place = [profile.city, profile.country].filter(Boolean).join(", ");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
      />

      <header className="pub-ph pub-prof-h">
        <div className="pub-wrap">
          <Crumbs items={[{ label: profile.displayName }]} />
          <div className="pub-prof-top">
            <span className="pub-prof-av" aria-hidden>
              {initials}
            </span>
            <div className="min-w-0">
              <h1>{profile.displayName}</h1>
              {roleLine && <p className="pub-lead">{roleLine}</p>}
              <ul className="pub-prof-meta">
                {profile.verifiedAt && (
                  <li className="is-ok" aria-label="Verified AUF Alumna">
                    <ShieldCheck aria-hidden />
                    Verified AUF
                  </li>
                )}
                {profile.batch && profile.program && (
                  <li>
                    <GraduationCap aria-hidden />
                    {profile.program} &apos;{String(profile.batch).slice(-2)}
                  </li>
                )}
                {place && (
                  <li>
                    <MapPin aria-hidden />
                    {place}
                  </li>
                )}
              </ul>
              <div className="pub-prof-f">
                <FollowControl profileUserId={profile.userId} isMe={isMe} />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="pub-wrap pub-body">
        <div className="pub-prof-b">
          {/* Open-to banners: read-only, toggled from /settings */}
          {profile.openToWork && (
            <div className="pub-prof-open">
              <Sparkles aria-hidden />
              <div>
                <b>Open to work</b>
                {profile.openToWorkNote && <p>{profile.openToWorkNote}</p>}
              </div>
            </div>
          )}
          {profile.openToHire && (
            <div className="pub-prof-open">
              <Briefcase aria-hidden />
              <div>
                <b>Open to hire</b>
                {profile.openToHireNote && <p>{profile.openToHireNote}</p>}
              </div>
            </div>
          )}

          {profile.bio && (
            <section className="pub-psec">
              <h2>About</h2>
              <p className="whitespace-pre-wrap">{profile.bio}</p>
            </section>
          )}

          <ProfileSocial
            profileUserId={profile.userId}
            skills={profile.skills ?? []}
            isMe={isMe}
          />

          <p className="pub-prof-note">
            This page shows only fields {profile.displayName} has set to public.{" "}
            <Link href="/login" className="pub-lk">
              Sign in
            </Link>{" "}
            as an alumna to see the full profile.
          </p>
        </div>
      </div>
    </>
  );
}
