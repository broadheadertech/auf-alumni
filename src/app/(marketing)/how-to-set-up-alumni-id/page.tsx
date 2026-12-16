import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/auf/PublicShell";

export const metadata: Metadata = {
  title: "How to set up your Alumni ID | AUF Alumni Network",
  description:
    "Step-by-step guide for AUF alumni: how your Alumni ID is issued, how to set your security PIN, and how to view, save, and share your verifiable digital credential.",
};

type Step = { n: number; title: string; body: string };

const PIN_STEPS: Step[] = [
  {
    n: 1,
    title: "Open the “Set your ID PIN” email from AUF",
    body: "Tap the activation link inside it. The link works on any device (phone or laptop), but it can only be used once and expires 30 minutes after it is sent.",
  },
  {
    n: 2,
    title: "Check that your name is shown",
    body: "The activation page displays your name at the top. This confirms the link is really yours before you set anything.",
  },
  {
    n: 3,
    title: "Enter a 4–6 digit PIN",
    body: "Choose a code you will remember but others can’t guess: avoid obvious ones like 1234 or your birth year.",
  },
  {
    n: 4,
    title: "Re-enter the same PIN to confirm",
    body: "Type it again in the “Confirm PIN” box so there are no typos.",
  },
  {
    n: 5,
    title: "Tap “Activate my ID”",
    body: "You’ll see “Your ID is active.” Your card is now ready to use, and you can open your digital ID right away.",
  },
];

const VIEW_STEPS: Step[] = [
  {
    n: 1,
    title: "Sign in and open My Alumni ID",
    body: "Your ID is issued automatically the moment your verification is approved, usually within 2 business days. If verification is still pending, your card appears here once you’re approved.",
  },
  {
    n: 2,
    title: "Review your credential",
    body: "Your card shows your name, batch, program, your Alumni ID number, and a QR code.",
  },
  {
    n: 3,
    title: "Save or print it",
    body: "Tap Save / Print to keep a copy on your phone or print a physical version.",
  },
  {
    n: 4,
    title: "Let anyone verify it",
    body: "Anyone can scan the QR code (or visit auf.edu.ph/i/your-id) to instantly confirm your credential is genuine.",
  },
];

function StepList({ steps }: { steps: Step[] }) {
  return (
    <ol className="!gap-0 rounded-[var(--r-tile)] border border-[var(--card-border)] !mt-3">
      {steps.map((s) => (
        <li
          key={s.n}
          className="px-4 py-3 border-t border-[var(--line)] first:border-t-0"
        >
          <h3 className="!mt-0">{s.title}</h3>
          <p className="!mt-1">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-3 max-w-[720px] rounded-[var(--r-tile)] border border-[var(--line)] bg-[var(--surface-2)] px-4 py-3 text-[14px] leading-[21px] ink-2">
      {children}
    </div>
  );
}

export default function HowToSetUpAlumniIdPage() {
  return (
    <TextPage
      group="Support"
      href="/how-to-set-up-alumni-id"
      crumb="Setting up your Alumni ID"
      eyebrow="Alumni guide"
      title="Setting up your Alumni ID"
      lead={
        <>
          Your Alumni ID is your official, verifiable AUF credential (for
          example <span className="font-mono text-[14px]">AUF-2015-000123</span>
          ). It is issued to you automatically (you don’t request it), and
          it’s safe to share: anyone can scan its QR code to confirm you’re a
          real, verified AUF graduate. There are two parts: your ID is{" "}
          <strong>issued</strong>, and you set a <strong>PIN</strong> to
          activate your card.
        </>
      }
    >
      <section>
        <h2>
          How to set your ID PIN{" "}
          <span className="ink-3 text-[14px] font-normal">
            (your second security factor)
          </span>
        </h2>
        <p>
          Your PIN is a <strong>4–6 digit</strong> code that acts as the second
          security factor when you tap your alumni card at AUF checkpoints.{" "}
          <strong>Only you know it</strong>: AUF staff can never see it.
        </p>
        <StepList steps={PIN_STEPS} />
        <Callout>
          <strong>If the link says it’s expired or already used:</strong> for
          your security each link only works once. Contact AUF Alumni Relations
          and ask them to reissue your activation link.
        </Callout>
      </section>

      <section>
        <h2 className="!mt-8">How to view and save your digital Alumni ID</h2>
        <StepList steps={VIEW_STEPS} />
        <Callout>
          <strong>Keep private:</strong> your PIN.{" "}
          <strong>Safe to share:</strong> your Alumni ID number and QR code:
          that’s the public part.
        </Callout>
      </section>

      <section>
        <h2 className="!mt-8">Need a hand?</h2>
        <p>
          Email <a href="mailto:support@auf.edu.ph">support@auf.edu.ph</a> and
          we’ll get back to you within one business day, or browse the{" "}
          <Link href="/help">Help center</Link>. For urgent registrar
          questions, reach AUF Alumni Relations at +63 (45) 625-2999
          (extension 8).
        </p>
      </section>
    </TextPage>
  );
}
