"use client";

/**
 * Public-site chrome: navy masthead, the mobile drawer behind the menu
 * button, the navy footer and the cookie notice. Used by the marketing
 * layout, the auth shell and the 404 page; the alumni, employer and admin
 * apps have their own shells.
 *
 * Desktop (>1020px): logo + "AUF Alumni" lockup, main nav, Sign in and the
 * gold primary action. ≤1020px: the nav collapses into a drawer of the four
 * footer link groups, opened by the menu button.
 */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQuery } from "convex/react";
import { LayoutDashboard, Menu, X } from "@/components/icons";
import { api } from "@/lib/convex-api";
import { LINK_GROUPS } from "./public-links";
import { CookieNotice, openCookieSettings } from "./CookieNotice";

const LINKS: Array<[string, string]> = [
  ["/", "Home"],
  // The public openings board, not the auth-walled alumni one — signed-out
  // visitors used to land on a board that reported "0 jobs".
  ["/careers", "Jobs"],
  ["/for-employers", "For employers"],
  ["/about", "About"],
];

type Me = { roles?: string[] } | null;

/** Where a signed-in visitor's own app lives. */
function appHomeFor(me: Me): string {
  const roles = me?.roles ?? [];
  if (roles.includes("super-admin") || roles.includes("moderator") || roles.includes("verifier")) {
    return "/admin/dashboard";
  }
  if (roles.some((r) => r.includes("employer"))) return "/employer/dashboard";
  return "/feed";
}

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

function current(pathname: string, href: string) {
  return isActive(pathname, href) ? ("page" as const) : undefined;
}

function useViewer() {
  // Legal, help and news pages are public routes that signed-in members reach
  // from inside the app (the feed footer links to /legal/terms). Offering them
  // "Sign in" and "Get started" with no route back was the reported display
  // error, so the chrome adapts to whoever is actually reading it.
  const me = useQuery(api.users.getMe) as Me | undefined;
  return { signedIn: me != null, appHome: appHomeFor(me ?? null) };
}

/** The white-on-navy AUF lockup. Source image is 435×150. */
function Lockup({ width, height }: { width: number; height: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/auf-lockup-white.png" width={width} height={height} alt="Angeles University Foundation" />;
}

export function MarketingNav() {
  const pathname = usePathname();
  const { signedIn, appHome } = useViewer();
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  // Close the drawer on navigation, derived during render rather than in an
  // effect so it is never painted over the page you just opened.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      burgerRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a href="#main" className="pub-skip">
        Skip to content
      </a>
      <header className="pub-mast">
        <div className="pub-wrap pub-mast-in">
          <Link href="/" className="pub-brand" aria-label="AUF Alumni home">
            <Lockup width={148} height={51} />
            <span>
              <b>AUF Alumni</b>
              <small>Network &amp; Careers</small>
            </span>
          </Link>

          <nav className="pub-nav" aria-label="Main">
            {LINKS.map(([href, label]) => (
              <Link key={href} href={href} aria-current={current(pathname, href)}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="pub-act">
            {signedIn ? (
              <Link href={appHome} className="pub-btn is-s">
                <LayoutDashboard size={16} aria-hidden /> Back to the app
              </Link>
            ) : (
              <>
                <Link href="/login">Sign in</Link>
                <Link href="/signup" className="pub-btn is-s">
                  Get started
                </Link>
              </>
            )}
            <button
              ref={burgerRef}
              type="button"
              className="pub-burger"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="pub-drawer"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
            </button>
          </div>
        </div>

        <nav
          id="pub-drawer"
          className={`pub-drawer${open ? " is-on" : ""}`}
          aria-label="Mobile"
          // Hidden content must not be reachable by keyboard or AT when closed.
          inert={!open}
        >
          {LINK_GROUPS.map((g, i) => (
            <details key={g.title} open={i === 0 || g.items.some((l) => isActive(pathname, l.href))}>
              <summary>
                {g.title}
                <PlusIcon />
              </summary>
              <ul>
                {g.items.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} aria-current={current(pathname, l.href)}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <div className="pub-btns">
            {signedIn ? (
              <Link href={appHome} className="pub-btn">
                Back to the app
              </Link>
            ) : (
              <>
                <Link href="/signup" className="pub-btn">
                  Get started
                </Link>
                <Link href="/login" className="pub-btn is-ow">
                  Sign in
                </Link>
              </>
            )}
          </div>
        </nav>
      </header>
    </>
  );
}

function PlusIcon() {
  return (
    <svg className="pub-ic" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4v16M4 12h16" />
    </svg>
  );
}

export function MarketingFooter() {
  return (
    <>
      <footer className="pub-foot">
        <div className="pub-wrap">
          <div className="pub-foot-in">
            <div className="pub-brandf">
              <Lockup width={174} height={60} />
              <p>
                The official network &amp; careers platform of Angeles University Foundation
                alumni. Est. 1971.
              </p>
              <p>McArthur Highway, Angeles City 2009, Pampanga, PH</p>
            </div>
            {LINK_GROUPS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3>{col.title}</h3>
                <ul>
                  {col.items.map(({ label, href }) => (
                    <li key={href}>
                      <Link href={href}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="pub-end">
            <span>© 2026 Angeles University Foundation. All rights reserved.</span>
            <div>
              <span>EN</span>
              <span>Filipino</span>
              <button type="button" onClick={openCookieSettings}>
                Cookie settings
              </button>
              <span>
                <i className="pub-dot" aria-hidden />
                Status · all systems operational
              </span>
            </div>
          </div>
        </div>
      </footer>
      <CookieNotice />
    </>
  );
}
