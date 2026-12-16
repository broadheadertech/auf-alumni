import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/auf/PublicShell";

export const metadata: Metadata = {
  title: "Trust & safety | AUF Alumni Network",
  description:
    "How the AUF Alumni Network protects its members: verified-only membership, per-field privacy, audit-logged admin actions, and a clear moderation process.",
};

export default function TrustPage() {
  return (
    <TextPage
      group="Support"
      href="/trust"
      crumb="Trust & safety"
      eyebrow="Trust & safety"
      title="Verified people. Verified conversations."
      lead="Trust is the network's only real moat. The five practices below are how we keep it intact for every Aufían who signs up."
    >
      <section>
        <h2>1. Verified alumni only</h2>
        <p>
          Every account is matched against the AUF registrar before it
          appears in the directory. Unverified accounts cannot message
          alumni, browse the directory, or be searched. This applies to
          recruiters and partners too. Verification is not optional for
          anyone.
        </p>
      </section>

      <section>
        <h2>2. Per-field privacy tiers</h2>
        <p>
          Each field on your profile (email, phone, employer, location, and
          so on) has its own visibility setting: public, alumni-only,
          connections-only, or private. You decide, field by field, who
          gets what. Nothing is shared by default beyond your name, batch,
          and program.
        </p>
      </section>

      <section>
        <h2>3. Audit-logged admin actions</h2>
        <p>
          Every action an Alumni Relations admin takes on the platform
          (verifying an account, removing content, suspending a user) is
          logged with timestamp, actor, and reason. Logs are reviewed
          quarterly by the Office of Alumni Relations and the DPO.
        </p>
      </section>

      <section>
        <h2>4. Content moderation</h2>
        <p>
          Members can report any profile, message, post, or job listing
          they think violates the{" "}
          <Link href="/guidelines">community guidelines</Link>
          . Reports route to the Trust &amp; Safety queue and are usually
          actioned within one business day. Removed-content authors are
          notified and may appeal within 14 days.
        </p>
      </section>

      <section>
        <h2>5. Suspension for violations</h2>
        <p>
          Repeated or severe violations (harassment, impersonation,
          scraping, off-platform recruiting) result in suspension or
          permanent removal. Decisions are made by Alumni Relations, not by
          an algorithm, and every suspension comes with a written reason
          and an appeal path.
        </p>
      </section>

      <section>
        <h2>See something wrong?</h2>
        <p>
          Use the in-product Report button on any profile or post, or
          contact the Trust &amp; Safety team directly through the{" "}
          <Link href="/report">report page</Link>
          .
        </p>
      </section>
    </TextPage>
  );
}
