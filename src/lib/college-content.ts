/**
 * Static copy for the AUF colleges: the marketing blurb and a decorative icon
 * per college, keyed by the college name used in the taxonomy tables. Shared
 * by /colleges and the college row in the home hero.
 */

import {
  BookOpen,
  Building,
  Code2,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  Landmark,
  Palette,
  Scale,
  type LucideIcon,
} from "@/components/icons";

export const BLURBS: Record<string, string> = {
  "College of Computer Studies":
    "Home of AUF's software engineers, data analysts, cybersecurity specialists, and IT operators. CCS alumni anchor the platform's strongest hiring pipeline into the Clark and Manila tech corridors.",
  "College of Engineering & Architecture":
    "Civil, electrical, electronics, industrial, and computer engineers, plus a long-running architecture program. CEA alumni dominate the region's infrastructure, manufacturing, and BPO build-outs.",
  "College of Business & Accountancy":
    "Accounting, management, marketing, and entrepreneurship. CBA alumni lead finance teams across the Philippines and run a disproportionate share of Pampanga's family-owned enterprises.",
  "College of Nursing":
    "One of the largest nursing programs in Central Luzon, with alumni practicing across the Philippines, the Gulf states, the UK, and the US healthcare system.",
  "College of Allied Medical Professions":
    "Medical technology, pharmacy, physical therapy, and radiologic technology. CAMP graduates fill the diagnostic and rehabilitation roles every hospital depends on.",
  "College of Education":
    "Producing the teachers and school leaders who shape the next generation of Aufíans, from K-12 classrooms to graduate-school faculties.",
  "College of Arts & Sciences":
    "Communication, psychology, political science, and the natural sciences. CAS alumni are the platform's writers, researchers, public servants, and clinicians-in-training.",
  "School of Law":
    "Juris Doctor graduates practicing across litigation, corporate counsel, government service, and the judiciary. The smallest college by headcount, the largest by reach.",
};

/** Decorative icon per college; anything new falls back to a mortarboard. */
const ICONS: Array<[RegExp, LucideIcon]> = [
  [/computer/i, Code2],
  [/engineer|architect/i, Building],
  [/business|account/i, Landmark],
  [/nursing/i, HeartPulse],
  [/allied|medical/i, FlaskConical],
  [/education/i, BookOpen],
  [/arts|science/i, Palette],
  [/law/i, Scale],
];

export function iconFor(name: string): LucideIcon {
  return ICONS.find(([re]) => re.test(name))?.[1] ?? GraduationCap;
}

/**
 * Every AUF college and school, in the order the hero row shows them, with
 * its mascot logo (served from /public/colleges). The logos carry their own
 * wordmark, so the tile label stays the plain department name.
 */
export const DEPARTMENTS: Array<{ name: string; mascot: string; logo: string }> = [
  { name: "College of Allied Medical Professions", mascot: "CAMP Falcons", logo: "/colleges/camp.webp" },
  { name: "College of Arts & Sciences", mascot: "CAS Dolphins", logo: "/colleges/cas.webp" },
  { name: "College of Business & Accountancy", mascot: "CBA Tigers", logo: "/colleges/cba.webp" },
  { name: "College of Criminal Justice Education", mascot: "CCJE Eagles", logo: "/colleges/ccje.webp" },
  { name: "College of Computer Studies", mascot: "CCS Dragons", logo: "/colleges/ccs.webp" },
  { name: "College of Engineering & Architecture", mascot: "CEA Bobcats", logo: "/colleges/cea.webp" },
  { name: "College of Education", mascot: "CED Marlins", logo: "/colleges/ced.webp" },
  { name: "College of Nursing", mascot: "CON Serpents", logo: "/colleges/nursing.webp" },
  { name: "School of Law", mascot: "SOL Lady Justice", logo: "/colleges/sol.webp" },
  { name: "School of Medicine", mascot: "SOM Serpents", logo: "/colleges/som.webp" },
  { name: "Graduate School", mascot: "GS Owls", logo: "/colleges/gs.webp" },
  { name: "Integrated School", mascot: "IS Aces", logo: "/colleges/is.webp" },
];

/**
 * Mascot logo for a college name from the taxonomy tables, matched by keyword
 * so "&" vs "and" and similar spellings still resolve. Order matters: the
 * more specific patterns ("Criminal Justice Education", "Allied Medical")
 * come before the general ones ("Education", "Medicine").
 */
const LOGOS: Array<[RegExp, string]> = [
  [/criminal|criminology/i, "ccje"],
  [/allied|medical prof/i, "camp"],
  [/medicine/i, "som"],
  [/computer/i, "ccs"],
  [/engineer|architect/i, "cea"],
  [/business|account/i, "cba"],
  [/nursing/i, "nursing"], // not "con": a reserved file name on Windows
  [/arts|science/i, "cas"],
  [/education/i, "ced"],
  [/law/i, "sol"],
  [/graduate/i, "gs"],
  [/integrated/i, "is"],
];

export function logoFor(name: string): { src: string; mascot: string } | null {
  const code = LOGOS.find(([re]) => re.test(name))?.[1];
  const dept = code && DEPARTMENTS.find((d) => d.logo === `/colleges/${code}.webp`);
  return dept ? { src: dept.logo, mascot: dept.mascot } : null;
}
