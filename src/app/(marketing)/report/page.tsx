import type { Metadata } from "next";
import { TextPage } from "@/components/auf/PublicShell";

export const metadata: Metadata = {
  title: "Report an issue | AUF Alumni Network",
  description:
    "Report content, harassment, security vulnerabilities, or bugs on the AUF Alumni Network. Every report is reviewed by a human.",
};

const CARDS: Array<{
  title: string;
  email: string;
  sla: string;
  detail: string;
}> = [
  {
    title: "Content or harassment",
    email: "trust@auf.edu.ph",
    sla: "First response within 24 hours.",
    detail:
      "Use this channel for harassment, impersonation, scraping, spam, hate speech, or any profile or post that breaks the community guidelines. Include a link to the content, screenshots if possible, and a one-line description of what is wrong.",
  },
  {
    title: "Security vulnerability",
    email: "security@auf.edu.ph",
    sla: "First response within 48 hours.",
    detail:
      "Use this channel for security issues: broken access controls, data exposure, authentication bugs, or suspected misuse of admin tools. Please do not exploit the issue beyond what is needed to demonstrate it. We disclose responsibly and credit reporters.",
  },
  {
    title: "Bug or technical issue",
    email: "support@auf.edu.ph",
    sla: "Best-effort, usually within one business day.",
    detail:
      "Use this channel for everything else: broken pages, sign-in trouble, layout glitches, or features behaving oddly. Include your browser, device, and steps to reproduce. Screenshots help a lot.",
  },
];

export default function ReportPage() {
  return (
    <TextPage
      group="Support"
      href="/report"
      crumb="Report"
      eyebrow="Report an issue"
      title="See something off? Let us know."
      lead={
        <>
          Pick the channel that matches what you are reporting. Every report
          is reviewed by a human on the Alumni Relations team; there are no
          automated rejections.
        </>
      }
    >
      {CARDS.map((c) => (
        <section key={c.email}>
          <h2>{c.title}</h2>
          <p className="text-[13px] leading-[19px] ink-3 !mt-0">{c.sla}</p>
          <p>{c.detail}</p>
          <p>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
        </section>
      ))}

      <p className="text-[13px] leading-[19px] ink-3 mt-6">
        Signed-in alumni can also report content inline: every profile,
        message, post, and job listing has a Report button that routes
        straight to the Trust &amp; Safety queue.
      </p>
    </TextPage>
  );
}
