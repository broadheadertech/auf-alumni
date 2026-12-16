import type { Metadata } from "next";
import { TextPage } from "@/components/auf/PublicShell";

export const metadata: Metadata = {
  title: "Admissions | AUF Alumni Network",
  description:
    "Future and current AUF students: what the alumni network offers you, and where to start your application to Angeles University Foundation.",
};

export default function AdmissionsPage() {
  return (
    <TextPage
      group="University"
      href="/admissions"
      crumb="Admissions"
      eyebrow="Admissions"
      title="Future AUF student? Start here."
      lead="The AUF Alumni Network is the official career community for Angeles University Foundation graduates. If you are still considering AUF or just starting your application, this page is a quick guide to what comes next, and what the network unlocks once you are in."
    >
      <section>
        <h2>Applying to AUF</h2>
        <p>
          This network does not handle admissions directly. To apply for an
          undergraduate, graduate, or law program, start at the main AUF
          website, where you can review course offerings, entrance test
          schedules, scholarships, and tuition.
        </p>
        <p>
          Visit{" "}
          <a href="https://www.auf.edu.ph/home/index.php" rel="noopener">
            auf.edu.ph
          </a>{" "}
          for the latest admissions information, or contact the AUF
          Admissions Office for tours and inquiries.
        </p>
      </section>

      <section>
        <h2>Already a current student?</h2>
        <p>
          Enrolled Auf&iacute;ans with an active student ID can join the
          alumni network early. Sign up with your AUF student email and we
          will verify you against the registrar within a couple of business
          days. Once you are in, you get the same access to mentorship,
          events, and the directory as graduating alumni.
        </p>
      </section>

      <section>
        <h2>What current students get</h2>
        <ul>
          <li>
            <span>
              <strong>Early mentorship.</strong> Find alumni one or two career
              steps ahead in the path you are eyeing and ask the questions
              faculty cannot always answer.
            </span>
          </li>
          <li>
            <span>
              <strong>Internship leads.</strong> Verified employers can post
              internships visible to current students, often through alumni
              referrals.
            </span>
          </li>
          <li>
            <span>
              <strong>Alumni-led events.</strong> Tech mixers, career talks,
              and homecoming weekends. RSVP through the platform and skip
              the line at the door.
            </span>
          </li>
          <li>
            <span>
              <strong>A network that compounds.</strong> The connections you
              make as a student are the same ones you carry into your first
              job, your first promotion, and your first hire.
            </span>
          </li>
        </ul>
      </section>
    </TextPage>
  );
}
