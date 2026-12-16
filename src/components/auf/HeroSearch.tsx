"use client";

/**
 * Hero job search with predictive suggestions.
 *
 * Still a plain GET form to /careers?q=… (works without JavaScript, and Enter
 * with nothing highlighted searches exactly as before). As the visitor types,
 * a listbox suggests matching roles, employers and locations from the public
 * openings feed, the same data the /careers board shows. The feed is only
 * subscribed once the box is first focused, so the home page doesn't pay
 * for it up front.
 *
 * ARIA combobox pattern: ↑/↓ move, Enter picks, Esc closes.
 */

import { useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "convex/react";
import { Briefcase, Building2, MapPin, Search } from "@/components/icons";
import { api } from "@/lib/convex-api";

type Opening = {
  _id: string;
  title: string;
  employerName: string;
  employerSlug: string;
  location: string;
  skills: string[];
};

type Kind = "role" | "employer" | "place";
type Suggestion = { key: string; kind: Kind; label: string; meta?: string; href: string };

const GROUPS: Array<{ kind: Kind; title: string }> = [
  { kind: "role", title: "Roles" },
  { kind: "employer", title: "Employers" },
  { kind: "place", title: "Locations" },
];
const ICON = { role: Briefcase, employer: Building2, place: MapPin } as const;
const PER_GROUP = { role: 4, employer: 3, place: 3 } as const;

const careers = (q: string) => `/careers?q=${encodeURIComponent(q)}`;

/** Every typed word must appear; earlier / word-start hits rank higher. */
function score(text: string, terms: string[]): number {
  const t = text.toLowerCase();
  let s = 0;
  for (const term of terms) {
    const i = t.indexOf(term);
    if (i < 0) return -1;
    s += i === 0 ? 0 : /\s/.test(t[i - 1]) ? 1 : 3;
  }
  return s;
}

function build(openings: Opening[], query: string): Suggestion[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  const ranked = <T,>(items: T[], text: (x: T) => string) =>
    items
      .map((x) => ({ x, s: score(text(x), terms) }))
      .filter((r) => r.s >= 0)
      .sort((a, b) => a.s - b.s)
      .map((r) => r.x);

  const byTitle = new Map<string, Opening[]>();
  for (const o of openings) byTitle.set(o.title, [...(byTitle.get(o.title) ?? []), o]);
  const roles = ranked([...byTitle.entries()], ([title]) => title)
    .slice(0, PER_GROUP.role)
    .map(([title, list]): Suggestion => ({
      key: `r:${title}`,
      kind: "role",
      label: title,
      meta:
        list.length === 1
          ? `${list[0].employerName} · ${list[0].location}`
          : `${list.length} openings`,
      href: careers(title),
    }));

  const employers = new Map<string, { name: string; slug: string; n: number }>();
  for (const o of openings) {
    const e = employers.get(o.employerSlug);
    employers.set(o.employerSlug, { name: o.employerName, slug: o.employerSlug, n: (e?.n ?? 0) + 1 });
  }
  const emps = ranked([...employers.values()], (e) => e.name)
    .slice(0, PER_GROUP.employer)
    .map((e): Suggestion => ({
      key: `e:${e.slug}`,
      kind: "employer",
      label: e.name,
      meta: `${e.n} open ${e.n === 1 ? "role" : "roles"}`,
      href: `/companies/${e.slug}`,
    }));

  const places = new Map<string, number>();
  for (const o of openings) places.set(o.location, (places.get(o.location) ?? 0) + 1);
  const locs = ranked([...places.entries()], ([p]) => p)
    .slice(0, PER_GROUP.place)
    .map(([p, n]): Suggestion => ({
      key: `p:${p}`,
      kind: "place",
      label: p,
      meta: `${n} open ${n === 1 ? "role" : "roles"}`,
      href: careers(p),
    }));

  return [...roles, ...emps, ...locs];
}

/** Bold the parts of `text` that match the typed words. */
function Highlight({ text, query }: { text: string; query: string }) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return <>{text}</>;
  const re = new RegExp(
    `(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "ig",
  );
  return (
    <>
      {text.split(re).map((part, i) =>
        i % 2 === 1 ? <mark key={i}>{part}</mark> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

export function HeroSearch() {
  const router = useRouter();
  const id = useId();
  const listId = `${id}-list`;
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  // Subscribe to the openings feed only after the first focus.
  const [wanted, setWanted] = useState(false);
  const openings = useQuery(api.jobs.publicOpenings, wanted ? {} : "skip") as
    | Opening[]
    | undefined;

  const query = value.trim();
  const items = useMemo(() => (openings ? build(openings, query) : []), [openings, query]);
  const show = open && query.length > 0;

  const go = (s: Suggestion) => {
    setOpen(false);
    router.push(s.href);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      if (items.length) setActive((a) => (a + 1) % items.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (items.length) setActive((a) => (a <= 0 ? items.length - 1 : a - 1));
    } else if (e.key === "Enter" && show && active >= 0 && items[active]) {
      e.preventDefault();
      go(items[active]);
    } else if (e.key === "Escape" && show) {
      e.preventDefault();
      setOpen(false);
      setActive(-1);
    }
  };

  return (
    <form
      action="/careers"
      role="search"
      className="pub-hs"
      onSubmit={() => setOpen(false)}
    >
      <input
        name="q"
        type="search"
        autoComplete="off"
        aria-label="Job title, employer or city"
        placeholder="Job title, employer or city"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={show}
        aria-controls={listId}
        aria-activedescendant={show && active >= 0 ? `${id}-o${active}` : undefined}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onFocus={() => {
          setWanted(true);
          setOpen(true);
        }}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
      />
      <button type="submit">Find jobs</button>

      <div className="pub-hs-pop" hidden={!show}>
        {openings === undefined ? (
          <p className="pub-hs-msg">Searching…</p>
        ) : items.length === 0 ? (
          <p className="pub-hs-msg">
            No matching roles. Press Enter to search all jobs for &ldquo;{query}&rdquo;.
          </p>
        ) : null}
        <ul id={listId} role="listbox" aria-label="Suggestions">
          {GROUPS.map(({ kind, title }) => {
            const group = items.filter((s) => s.kind === kind);
            if (group.length === 0) return null;
            const Icon = ICON[kind];
            return (
              <li key={kind} role="presentation">
                <span className="pub-hs-g" aria-hidden>
                  {title}
                </span>
                <ul role="group" aria-label={title}>
                  {group.map((s) => {
                    const idx = items.indexOf(s);
                    return (
                      <li
                        key={s.key}
                        id={`${id}-o${idx}`}
                        role="option"
                        aria-selected={idx === active}
                        className="pub-hs-o"
                        // Keep focus in the input so blur doesn't close the list first.
                        onMouseDown={(e) => e.preventDefault()}
                        onMouseEnter={() => setActive(idx)}
                        onClick={() => go(s)}
                      >
                        <Icon aria-hidden />
                        <span className="min-w-0">
                          <b>
                            <Highlight text={s.label} query={query} />
                          </b>
                          {s.meta && <small>{s.meta}</small>}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
        {items.length > 0 && (
          <a
            className="pub-hs-all"
            href={careers(query)}
            onMouseDown={(e) => e.preventDefault()}
          >
            <Search aria-hidden /> See all jobs matching &ldquo;{query}&rdquo;
          </a>
        )}
      </div>
    </form>
  );
}
