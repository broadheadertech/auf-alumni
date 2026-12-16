"use client";

/**
 * Filters for the public board: free text (q), role type and place (mode).
 * They are plain GET fields, so the form also works before hydration; once
 * hydrated, changes update the URL in place (the page re-filters on the
 * server from the URL, exactly as before).
 */

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

const TYPES = [
  { value: "", label: "All roles" },
  { value: "full-time", label: "Full-time" },
  { value: "part-time", label: "Part-time" },
  { value: "contract", label: "Contract" },
  { value: "internship", label: "Internship" },
];

const MODES = [
  { value: "", label: "Anywhere" },
  { value: "remote", label: "Remote" },
  { value: "hybrid", label: "Hybrid" },
  { value: "onsite", label: "Onsite" },
];

export function CareersFilters({ q, type, mode }: { q: string; type: string; mode: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const formRef = useRef<HTMLFormElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const apply = () => {
    const form = formRef.current;
    if (!form) return;
    const params = new URLSearchParams();
    for (const [k, v] of new FormData(form)) {
      const s = String(v).trim();
      if (s) params.set(k, s);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <form
      ref={formRef}
      className="pub-filters"
      action={pathname}
      role="search"
      aria-label="Filter roles"
      onSubmit={(e) => {
        e.preventDefault();
        clearTimeout(timer.current);
        apply();
      }}
    >
      <div>
        <label className="pub-fl" htmlFor="jobs-q">
          Search
        </label>
        <input
          id="jobs-q"
          name="q"
          type="search"
          className="pub-t"
          defaultValue={q}
          placeholder="Job title, employer or city"
          onChange={() => {
            clearTimeout(timer.current);
            timer.current = setTimeout(apply, 350);
          }}
        />
      </div>
      <div>
        <label className="pub-fl" htmlFor="jobs-type">
          Type
        </label>
        <select id="jobs-type" name="type" className="pub-t" defaultValue={type} onChange={apply}>
          {TYPES.map((t) => (
            <option key={t.value || "all"} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="pub-fl" htmlFor="jobs-mode">
          Place
        </label>
        <select id="jobs-mode" name="mode" className="pub-t" defaultValue={mode} onChange={apply}>
          {MODES.map((m) => (
            <option key={m.value || "any"} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>
      {/* Lets Enter submit, and makes the form usable before hydration. */}
      <button type="submit" className="sr-only">
        Search
      </button>
    </form>
  );
}
