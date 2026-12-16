import type { Metadata } from "next";
import { Plus } from "@/components/icons";
import { TextPage } from "@/components/auf/PublicShell";

export const metadata: Metadata = {
  title: "Help center | AUF Alumni Network",
  description:
    "Answers to common questions about verification, privacy, account management, and reporting on the AUF Alumni Network.",
};

const FAQS: Array<{ q: string; a: string }> = [
  {
    q: "How does alumni verification work?",
    a: "When you sign up, we match the name, batch year, and program you provide against the AUF registrar. If a clean match is found you are auto-approved. If anything is ambiguous, the AUF Alumni Relations team reviews your account manually. You may be asked to upload a photo of your student ID, diploma, or transcript.",
  },
  {
    q: "How long does verification take?",
    a: "Most accounts are verified within two business days. Manual reviews that need additional documents can take up to five business days. You will receive an email at every status change, and you can check progress on your dashboard.",
  },
  {
    q: "What if my degree or batch isn't matched?",
    a: "Older records and some specialized programs may not be in the digitized registrar yet. Upload a clear photo of your diploma or transcript through the verification screen and our team will reconcile the record by hand. If you graduated before 1990, please email alumni@auf.edu.ph so we can prioritize your file.",
  },
  {
    q: "How do I change my privacy settings?",
    a: "Go to Settings → Privacy. Every field on your profile has its own visibility: public, alumni-only, connections-only, or private. You can also toggle off search-engine indexing of your public profile and decide which employer tiers can contact you.",
  },
  {
    q: "How do I delete my account?",
    a: "Settings → Account → Delete account. Your profile is removed from the directory immediately and permanently deleted after a 30-day grace period, during which you can reactivate by signing in. Verification artifacts (ID photos and registrar match logs) are purged 30 days after the deletion is finalized.",
  },
  {
    q: "How do I report someone?",
    a: "On any profile, message thread, or job post, use the Report button to flag harassment, impersonation, scraping, or off-platform recruiting. Reports go to the AUF Trust & Safety queue and are typically reviewed within one business day. For urgent or safety-related concerns, email trust@auf.edu.ph.",
  },
];

export default function HelpPage() {
  return (
    <TextPage
      group="Support"
      href="/help"
      crumb="Help center"
      eyebrow="Help center"
      title="How can we help?"
      lead="Quick answers to the questions alumni and employers ask us most. If you're stuck on something not listed here, our support team is one email away."
    >
      <section>
        <h2>Frequently asked</h2>
        {FAQS.map((f) => (
          <details key={f.q} className="group">
            <summary>
              <span>{f.q}</span>
              <Plus
                size={20}
                strokeWidth={1.7}
                className="shrink-0 text-[var(--ink-2)] transition-transform group-open:rotate-45"
                aria-hidden
              />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <section>
        <h2>Still need a hand?</h2>
        <p>
          Email <a href="mailto:support@auf.edu.ph">support@auf.edu.ph</a>{" "}
          and we&apos;ll get back to you within one business day. For urgent
          admissions or registrar questions, you can also reach AUF directly
          at +63 (45) 625-2999 (extension 8 for Alumni Relations).
        </p>
      </section>
    </TextPage>
  );
}
