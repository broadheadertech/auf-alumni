/**
 * Public-site link groups. The footer renders all four; each text page
 * renders its own group as a side nav. Kept in a plain module (not the
 * client chrome) so server components can import it.
 */

export type LinkGroupTitle = "Platform" | "University" | "Support" | "Legal";

export const LINK_GROUPS: Array<{
  title: LinkGroupTitle;
  items: Array<{ label: string; href: string }>;
}> = [
  {
    title: "Platform",
    items: [
      { label: "For alumni", href: "/for-alumni" },
      { label: "For employers", href: "/for-employers" },
      { label: "Hiring partners", href: "/companies" },
      { label: "Jobs board", href: "/careers" },
      { label: "Mentorship", href: "/mentorship" },
      { label: "Events", href: "/events" },
    ],
  },
  {
    title: "University",
    items: [
      { label: "About AUF", href: "/about" },
      { label: "Colleges", href: "/colleges" },
      { label: "Admissions", href: "/admissions" },
      { label: "News", href: "/news" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "Help center", href: "/help" },
      { label: "Verification", href: "/verification" },
      { label: "Trust & safety", href: "/trust" },
      { label: "Guidelines", href: "/guidelines" },
      { label: "Report", href: "/report" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy policy", href: "/legal/privacy" },
      { label: "Terms of service", href: "/legal/terms" },
      { label: "Cookie policy", href: "/legal/cookies" },
      { label: "Accessibility", href: "/legal/accessibility" },
      { label: "Data requests", href: "/legal/data-requests" },
    ],
  },
];
