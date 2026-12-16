/**
 * Mirrors PLAN_TIERS in convex/billing.ts (starter / growth / scale) so the
 * pitch page and the employer billing screen can't quote different numbers.
 * The cards used to be inert and described the plans as per-post, which is not
 * how billing actually works — they are monthly with a post allowance.
 *
 * Shared by /for-employers (full pricing) and the home page's employer card.
 */
export const PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: "₱2,000",
    period: "/ month",
    quota: "1 job post a month",
    blurb: "For a one-off hire or a first look at the network.",
    features: [
      "Reviewed and published by AUF",
      "Applications in one pipeline",
      "Company profile page",
    ],
    cta: "Get started",
    featured: false,
  },
  {
    id: "growth",
    name: "Growth",
    price: "₱5,000",
    period: "/ month",
    quota: "5 job posts a month",
    blurb: "For teams hiring across several roles at once.",
    features: [
      "Everything in Starter",
      "Featured placement on the board",
      "Alumni-match emails to fitting graduates",
    ],
    cta: "Choose Growth",
    featured: true,
  },
  {
    id: "scale",
    name: "Scale",
    price: "Custom",
    period: "",
    quota: "Unlimited posts",
    blurb: "Annual partnership for Partner-tier organisations.",
    features: [
      "Everything in Growth",
      "Named AUF Career Services contact",
      "Campus and career-fair invitations",
    ],
    cta: "Talk to AUF",
    featured: false,
  },
];
