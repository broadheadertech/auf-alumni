import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Share2, ShieldCheck } from "@/components/icons";
import { PageHeader } from "@/components/auf/PublicShell";
import { PLANS } from "@/lib/employer-plans";

export const metadata: Metadata = {
  title: "For employers | AUF Alumni Network",
  description:
    "Reach 38,000+ verified AUF alumni without the noise. Apply for a Verified or Partner employer account and post jobs reviewed by AUF Career Services.",
};

const STEPS = [
  {
    Icon: Briefcase,
    t: "Apply",
    d: "Submit your company profile, SEC/DTI registration, and the hiring contact. Takes about five minutes.",
  },
  {
    Icon: ShieldCheck,
    t: "Get verified",
    d: "AUF Career Services reviews your application within three business days and assigns your employer tier.",
  },
  {
    Icon: Share2,
    t: "Post jobs",
    d: "Publish openings that show alumni who already work at your company. Every post is moderated before going live.",
  },
];

const TIERS = [
  {
    name: "Verified",
    sub: "For most companies",
    items: [
      "Up to 10 active job posts",
      "Verified-employer badge on every listing",
      "Standard moderation queue (24-hour SLA)",
      "Self-serve applicant inbox",
    ],
  },
  {
    name: "Partner",
    sub: "For strategic hiring",
    items: [
      "Unlimited active job posts",
      "Co-branded AUF x Employer landing page",
      "Priority moderation (4-hour SLA)",
      "Dedicated Customer Success Manager",
      "Quarterly campus and career-fair invites",
    ],
  },
];

export default function ForEmployersPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "For employers" }]}
        eyebrow="For hiring teams"
        title="Hire AUF-verified alumni, without the noise."
        lead="Reach 38,000+ alumni of Angeles University Foundation, each verified against the school registrar. No bot applicants, no recycled resumes from unrelated schools, no cold-DM recruiter spam."
        actions={
          <>
            <Link href="/signup" className="pub-btn">
              Apply for Verified access
            </Link>
            <Link href="/contact?topic=employer" className="pub-btn is-o">
              Talk to AUF Career Services
            </Link>
          </>
        }
      />

      <div className="pub-wrap pub-body">
        <h2 className="pub-h2 is-sub is-first">How it works</h2>
        <ul className="pub-three">
          {STEPS.map(({ Icon, t, d }) => (
            <li key={t}>
              <div>
                <Icon strokeWidth={1.5} aria-hidden />
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </li>
          ))}
        </ul>

        <section id="pricing" className="scroll-mt-28" aria-labelledby="pricing-title">
          <h2 id="pricing-title" className="pub-h2 is-sub">
            Pricing
          </h2>
          <p className="max-w-[720px]">
            Employers pay; alumni never do. A plan covers a monthly allowance of
            posts. Every one is reviewed by AUF Career Services before it reaches
            alumni, and unused posts don&apos;t roll over.
          </p>
          <div className="pub-plans">
            {PLANS.map((plan) => (
              <div key={plan.id} className={`pub-plan${plan.featured ? " is-on" : ""}`}>
                <h3>{plan.name}</h3>
                {plan.featured && <p className="pub-pick">Most chosen</p>}
                <p className="pub-pr">
                  {plan.price} {plan.period && <span>{plan.period}</span>}
                </p>
                <p>
                  <b>{plan.quota}</b>
                </p>
                <p className="pub-m">{plan.blurb}</p>
                <ul>
                  {plan.features.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <Link
                  href={`/contact?topic=employer&plan=${plan.id}`}
                  className={`pub-btn${plan.featured ? "" : " is-o"}`}
                >
                  {plan.cta} <ArrowRight size={16} aria-hidden />
                </Link>
              </div>
            ))}
          </div>
          <p className="pub-m">
            Prices are illustrative for the v1 launch and are finalised with AUF
            Career Services. Already have an employer account?{" "}
            <Link href="/employer/billing" className="pub-lk">
              Manage your plan in billing
            </Link>
            .
          </p>
        </section>

        <h2 className="pub-h2 is-sub">Employer tiers</h2>
        <div className="pub-tiers">
          {TIERS.map((t) => (
            <div key={t.name}>
              <h3>{t.name}</h3>
              <p className="pub-m">{t.sub}</p>
              <ul className="mt-3">
                {t.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
