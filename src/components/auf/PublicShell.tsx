/**
 * Shared building blocks for the public pages (server-safe, no client JS):
 *
 * - <PageHeader/> mint band with breadcrumb, title, lead and actions
 * - <TextPage/>   PageHeader + section nav | prose | "On this page"
 * - <Crumbs/>     breadcrumb trail
 * - <Portrait/>   portrait frame (photo, or initials on the placeholder)
 *
 * Copy always comes from the page; these only arrange it.
 */

import {
  Children,
  Fragment,
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";
import Link from "next/link";
import { LINK_GROUPS, type LinkGroupTitle } from "./public-links";

export type Crumb = { label: string; href?: string };

export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="pub-crumb" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {items.map((c, i) => (
        <Fragment key={i}>
          <span aria-hidden>/</span>
          {c.href ? (
            <Link href={c.href}>{c.label}</Link>
          ) : (
            <span aria-current="page">{c.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}

export function PageHeader({
  crumbs,
  eyebrow,
  title,
  lead,
  actions,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: ReactNode;
  title?: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="pub-ph">
      <div className="pub-wrap">
        <Crumbs items={crumbs} />
        {eyebrow && <p className="pub-eyebrow">{eyebrow}</p>}
        {title && <h1>{title}</h1>}
        {lead && <p className="pub-lead">{lead}</p>}
        {actions && <div className="pub-btns">{actions}</div>}
        {children}
      </div>
    </header>
  );
}

/* ── "On this page" ─────────────────────────────────────────────────────
 * Built on the server from the page's own <h2>s: each gets an id (unless it
 * already has one) and the right rail links to it. Nothing to keep in sync. */

type Heading = { id: string; text: string };

function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

function withHeadingIds(children: ReactNode, out: Heading[]): ReactNode {
  return Children.map(children, (child) => {
    if (!isValidElement<{ id?: string; children?: ReactNode }>(child)) return child;
    if (child.type === "h2") {
      const id = child.props.id ?? `s${out.length}`;
      out.push({ id, text: textOf(child.props.children) });
      return cloneElement(child as ReactElement<{ id?: string; tabIndex?: number }>, {
        id,
        tabIndex: -1,
      });
    }
    // Look inside plain wrappers (fragments, sections, divs) only — never
    // into components, whose children aren't necessarily rendered as-is.
    if (child.type === Fragment || typeof child.type === "string") {
      if (child.props.children == null) return child;
      return cloneElement(child, undefined, withHeadingIds(child.props.children, out));
    }
    return child;
  });
}

/**
 * Text page: header band, then the section's links on the left, the body in
 * the middle and an "On this page" index on the right. ≤1020px it becomes a
 * single column with the section links after the body.
 */
export function TextPage({
  group,
  href,
  crumb,
  eyebrow,
  title,
  lead,
  actions,
  children,
}: {
  group: LinkGroupTitle;
  /** This page's own path, so its link is marked current. */
  href: string;
  crumb: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const links = LINK_GROUPS.find((g) => g.title === group)?.items ?? [];
  const headings: Heading[] = [];
  const body = withHeadingIds(children, headings);
  const toc = headings.length > 1;
  return (
    <>
      <PageHeader
        crumbs={[{ label: crumb }]}
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        actions={actions}
      />
      <div className={`pub-wrap pub-page${toc ? "" : " no-toc"}`}>
        <aside className="pub-side pub-grp">
          <nav className="pub-side-st" aria-label={group}>
            <h2>{group}</h2>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={l.href === href ? "page" : undefined}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </aside>
        <article className="pub-prose">{body}</article>
        {toc && (
          <aside className="pub-side pub-otp">
            <nav className="pub-side-st" aria-label="On this page">
              <h2>On this page</h2>
              {headings.map((h) => (
                <a key={h.id} href={`#${h.id}`}>
                  {h.text}
                </a>
              ))}
            </nav>
          </aside>
        )}
      </div>
    </>
  );
}

/** Portrait frame: the photo if there is one, otherwise the silhouette placeholder. */
export function Portrait({
  name,
  src,
  className,
}: {
  name: string;
  src?: string | null;
  className?: string;
}) {
  return (
    <span className={`pub-por${className ? ` ${className}` : ""}`} role="img" aria-label={name}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" />
      ) : (
        <svg viewBox="0 0 160 200" aria-hidden="true">
            <path
              fill="#9cc5ba"
              d="M80 48a35 35 0 1 1 0 70a35 35 0 1 1 0-70zM14 200C14 152 42 132 80 132C118 132 146 152 146 200Z"
            />
        </svg>
      )}
    </span>
  );
}

/** Round initials avatar, navy. */
export function Initials({ name }: { name: string }) {
  const initials =
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s.charAt(0).toUpperCase())
      .join("") || "?";
  return (
    <span className="pub-av" aria-hidden>
      <b>{initials}</b>
    </span>
  );
}
