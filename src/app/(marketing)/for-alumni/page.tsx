import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/auf/PublicShell";

export const metadata: Metadata = {
  title: "For alumni | AUF Alumni Network",
  description:
    "Free for life. A verified network of fellow AUF graduates, one-click referrals, mentorship matching, and a weekly digest of jobs and events.",
};

export default function ForAlumniPage() {
  return (
    <TextPage
      group="Platform"
      href="/for-alumni"
      crumb="For alumni"
      eyebrow="For alumni"
      title="Built for you, free for life."
      lead="The AUF Alumni Network is the official career and community platform of Angeles University Foundation. Every member is school-verified, so every conversation you have here starts with shared ground."
    >
      <section>
        <h2>A verified network</h2>
        <p>
          Every account is matched against the AUF registrar before it
          appears in the directory. No recruiters cold-spamming you, no
          impersonators, no LinkedIn-style noise. Just fellow Auf&iacute;ans
          who actually share your batch, program, or college.
        </p>
      </section>

      <section>
        <h2>One-click referrals</h2>
        <p>
          See a job from a verified employer and want it surfaced to a
          classmate? Refer them with a single click: they get a note from
          you with the post attached, and the employer sees the referral
          chain. Referrals from alumni get top-of-queue review.
        </p>
      </section>

      <section>
        <h2>Mentorship matching</h2>
        <p>
          Tell us what you want to learn or who you want to help, and we will
          match you with alumni one or two career steps ahead (or behind).
          You set the cadence and the topic; we just handle introductions
          and gentle nudges.
        </p>
      </section>

      <section>
        <h2>The weekly digest</h2>
        <p>
          One short email every Sunday: new jobs from verified employers,
          upcoming AUF events, three alumni worth meeting this week, and a
          short note from the Office of Alumni Relations. Opt out any time.
        </p>
      </section>

      <div className="pub-btns">
        <Link href="/signup" className="auf-btn auf-btn-primary">
          Join free
        </Link>
        <Link href="/verification" className="auf-btn auf-btn-outline">
          How verification works
        </Link>
      </div>
    </TextPage>
  );
}
