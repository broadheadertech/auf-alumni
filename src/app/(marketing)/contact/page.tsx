import type { Metadata } from "next";
import { EnquiryForm } from "@/components/auf/EnquiryForm";
import { PageHeader } from "@/components/auf/PublicShell";

export const metadata: Metadata = {
  title: "Contact | AUF Alumni Network",
  description:
    "Reach the AUF Alumni Network team: general inquiries, support, employer partnerships, data privacy, and security contacts.",
};

const CHANNELS: Array<{ label: string; email: string; note: string }> = [
  {
    label: "General inquiries",
    email: "alumni@auf.edu.ph",
    note: "Anything that doesn't fit the other boxes.",
  },
  {
    label: "Account support",
    email: "support@auf.edu.ph",
    note: "Sign-in, verification, profile, billing questions.",
  },
  {
    label: "Employer partnerships",
    email: "careers@auf.edu.ph",
    note: "Job posting, recruiter access, and partner tier.",
  },
  {
    label: "Data Protection Officer",
    email: "dpo@auf.edu.ph",
    note: "Privacy questions and Data Privacy Act requests.",
  },
  {
    label: "Security",
    email: "security@auf.edu.ph",
    note: "Vulnerability disclosure and security incidents.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Contact" }]}
        eyebrow="Contact"
        title={<>We&apos;re here to help.</>}
        lead={
          <>
            The AUF Alumni Network is operated by the Office of Alumni Relations
            at Angeles University Foundation. Pick the channel that matches your
            question and we will get back to you within one business day. Use the
            form below and it reaches the right desk, no mail app needed.
          </>
        }
      />

      <div className="pub-wrap pub-body pub-cgrid">
        <EnquiryForm />

        <div>
          <section aria-labelledby="contact-email">
            <h2 id="contact-email">Prefer email?</h2>
            <ul className="mt-2">
              {CHANNELS.map((c) => (
                <li key={c.email} className="pub-ct">
                  <p>
                    <b>{c.label}</b>
                  </p>
                  <p>
                    <a href={`mailto:${c.email}`}>{c.email}</a>
                  </p>
                  <p className="pub-m">{c.note}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-11" aria-labelledby="contact-office">
            <h2 id="contact-office">Office of Alumni Relations</h2>
            <address className="mt-4 not-italic">
              Angeles University Foundation
              <br />
              McArthur Highway
              <br />
              Angeles City 2009
              <br />
              Pampanga, Philippines
            </address>
            <p className="mt-4 font-semibold">Phone</p>
            <p>
              <a href="tel:+63456252999" className="pub-lk">
                +63 (45) 625-2999
              </a>
            </p>
            <p className="pub-m">Extension 8 for Alumni Relations.</p>
            <p className="mt-4 font-semibold">Office hours</p>
            <p>Monday to Friday, 8:00 AM to 5:00 PM (PHT).</p>
            <p className="pub-m">Closed on Philippine public holidays.</p>
          </section>
        </div>
      </div>
    </>
  );
}
