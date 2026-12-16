import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/auf/PublicShell";

export const metadata: Metadata = {
  title: "Verification | AUF Alumni Network",
  description:
    "How the AUF Alumni Network keeps membership alumni-only: a three-step verification flow that checks every account against the AUF registrar.",
};

export default function VerificationPage() {
  return (
    <TextPage
      group="Support"
      href="/verification"
      crumb="Verification"
      eyebrow="Verification"
      title="How we keep the network alumni-only."
      lead="Every account on the AUF Alumni Network is matched against the Angeles University Foundation registrar before it appears in the directory. Here is exactly how that works."
    >
      <section>
        <h2>Step 1: Sign up</h2>
        <p>
          Create an account with your AUF student ID and either your AUF
          school email or a personal email. We capture the minimum we need
          to find your record: full name, batch year, and program. You can
          finish your profile afterwards.
        </p>
      </section>

      <section>
        <h2>Step 2: Registrar lookup</h2>
        <p>
          We match your details against the AUF registrar. School-email
          addresses are fast-pathed because the address itself is a strong
          signal; most school-email signups are verified within a few
          minutes. Personal-email signups still match, just with one extra
          check.
        </p>
      </section>

      <section>
        <h2>Step 3: Manual review</h2>
        <p>
          When the registrar lookup is ambiguous (older batches, name
          changes, transferred programs), your file goes to the Alumni
          Relations team. You may be asked to upload a photo of your
          student ID, diploma, or transcript. Manual reviews are typically
          completed within two business days.
        </p>
      </section>

      <section>
        <h2>Privacy of verification artifacts</h2>
        <p>
          Any document you upload during verification (student ID, diploma,
          or transcript) is encrypted, access-logged, and visible only to
          vetted Alumni Relations reviewers. Verification artifacts are
          automatically purged 30 days after the decision is recorded,
          whether you were approved or declined.
        </p>
      </section>

      <section>
        <h2>Ready to join?</h2>
        <p>
          Most verified alumni are in the directory within 48 hours of
          signing up. There is no fee, and your account stays free for life.
        </p>
        <div className="pub-btns">
          <Link href="/signup" className="auf-btn auf-btn-primary">
            Start signup
          </Link>
          <Link href="/help" className="auf-btn auf-btn-outline">
            Verification FAQ
          </Link>
        </div>
      </section>
    </TextPage>
  );
}
