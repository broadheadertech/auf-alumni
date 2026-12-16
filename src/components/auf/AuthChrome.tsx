"use client";

/**
 * Auth layout: the public masthead and footer around a split screen. Left:
 * the form. Right: a navy rail with a testimonial (or the page's own rail,
 * e.g. sign-up's "What you unlock"). ≤1020px the rail is hidden and the form
 * takes the full width.
 */

import Link from "next/link";
import { MarketingFooter, MarketingNav } from "./MarketingChrome";
import { Portrait } from "./PublicShell";
import { LinkArrow } from "@/components/auf/LinkArrow";

type AuthShellProps = {
  title: string;
  sub: string;
  children: React.ReactNode;
  rail?: React.ReactNode;
};

export function AuthShell({ title, sub, children, rail }: AuthShellProps) {
  return (
    <div className="pub flex min-h-screen flex-col">
      <MarketingNav />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <div className="pub-auth">
          <div className="pub-auth-l">
            <div>
              <h1>{title}</h1>
              <p className="pub-auth-sub">{sub}</p>
              {children}
              <div className="pub-auth-f">
                <Link href="/" className="lk-arrow">
                  <LinkArrow back /> Back to home
                </Link>
                <nav aria-label="Legal">
                  <Link href="/legal/privacy">Privacy</Link>
                  <Link href="/legal/terms">Terms</Link>
                  <Link href="/help">Help</Link>
                </nav>
              </div>
            </div>
          </div>
          <aside className="pub-auth-r">{rail ?? <DefaultAuthRail />}</aside>
        </div>
      </main>
      <MarketingFooter />
    </div>
  );
}

function DefaultAuthRail() {
  return (
    <figure>
      <Portrait name="Mark Lim" />
      <blockquote>
        &ldquo;Three batchmates reached out the first day. I had a referral at
        GCash within the week.&rdquo;
      </blockquote>
      <figcaption>
        <p>
          <b>Mark Lim</b>
        </p>
        <p className="is-dim">BS Multimedia Arts &apos;19 · Designer at GCash</p>
      </figcaption>
      <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-[var(--pub-rule-dark)] pt-6">
        <RailStat v="38K+" l="Verified alumni" />
        <RailStat v="1,200+" l="Open jobs" />
        <RailStat v="71" l="Countries" />
      </dl>
    </figure>
  );
}

function RailStat({ v, l }: { v: string; l: string }) {
  return (
    <div className="flex flex-col-reverse">
      <dt className="is-dim mt-1 text-[14px]">{l}</dt>
      <dd className="font-serif text-[40px] leading-none text-[var(--pub-gold)]">{v}</dd>
    </div>
  );
}

/**
 * Re-usable form field row matching the design's `<Field/>`.
 */
export function Field({
  label,
  hint,
  htmlFor,
  children,
}: {
  label: string;
  hint?: React.ReactNode;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="pub-sp">
        <label htmlFor={htmlFor} className="pub-fl">
          {label}
        </label>
        {hint}
      </div>
      {children}
    </div>
  );
}
