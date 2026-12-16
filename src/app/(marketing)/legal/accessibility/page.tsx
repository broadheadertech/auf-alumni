import type { Metadata } from "next";
import { TextPage } from "@/components/auf/PublicShell";

export const metadata: Metadata = {
  title: "Accessibility | AUF Alumni Network",
  description:
    "The AUF Alumni Network is committed to WCAG 2.2 AA. What we have shipped, known gaps, and how to report accessibility issues.",
};

export default function AccessibilityPage() {
  return (
    <TextPage
      group="Legal"
      href="/legal/accessibility"
      crumb="Accessibility"
      eyebrow="Accessibility"
      title="Accessibility statement."
      lead={
        <>
          Angeles University Foundation is committed to making the alumni
        network usable by every Auf&iacute;an, including those who rely on
        assistive technology. This statement explains the standard we hold
        ourselves to and where we still fall short.
        </>
      }
    >
      <p className="text-[13px] leading-[19px] ink-3">Last updated 2026-05-25</p>

      <section>
        <h2>
          Our standard
        </h2>
        <p>
          The platform targets <strong>WCAG 2.2 Level AA</strong>. New
          features are reviewed against AA success criteria before they
          ship, and the existing surface is audited every quarter by the
          Office of Alumni Relations and the product team.
        </p>
      </section>

      <section>
        <h2>
          Known limitations
        </h2>
        <ul>
          <li>
            <span>Mobile layout is still being refined; some tables on the
            directory and admin queue scroll horizontally on small screens.</span>
          </li>
          <li>
            <span>Dark mode is incomplete: a small number of components fall
            back to the light palette and may not yet meet contrast targets
            in dark mode.</span>
          </li>
          <li>
            <span>Avatar uploads and a few legacy modals lack a full keyboard
            focus trap. Fixes are scheduled for the next release.</span>
          </li>
          <li>
            <span>Auto-generated charts in the admin dashboard do not yet expose
            data tables for screen readers.</span>
          </li>
        </ul>
      </section>

      <section>
        <h2>
          Tools and choices
        </h2>
        <ul>
          <li>
            <span><strong>Geist Sans</strong> for body and UI text, chosen for
            legibility at small sizes.</span>
          </li>
          <li>
            <span><strong>OKLCH-based palette</strong> so brand colours hold
            consistent contrast across light, dark, and printed surfaces.</span>
          </li>
          <li>
            <span><strong>Keyboard navigation</strong> across the admin
            verification queue, including row selection, approve, and
            decline actions.</span>
          </li>
          <li>
            <span><strong>Semantic HTML</strong>: landmarks, headings, lists,
            and form labels are used as intended; ARIA only where native
            HTML cannot express the intent.</span>
          </li>
        </ul>
      </section>

      <section>
        <h2>
          Report an accessibility issue
        </h2>
        <p>
          If something on the platform is not usable for you, please email{" "}
          <a
            href="mailto:accessibility@auf.edu.ph">
            accessibility@auf.edu.ph
          </a>
          . Describe the page, the assistive technology you use, and what
          you expected to happen. We aim to acknowledge within two
          business days and to fix or mitigate within the next release
          cycle.
        </p>
      </section>
    </TextPage>
  );
}
