import type { Metadata } from "next";
import { LegalPage } from "@/components/chrome/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${site.name} handles information collected through ${site.domain}.`,
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy" updated="July 2026">
      <h2>What we collect</h2>
      <p>
        If you submit the enquiry form on this site we receive the details you
        enter: your name, email address, and — where you provide them — your
        company, project type, budget range, timeline, and your description of
        the project. Nothing else is collected through the form.
      </p>

      <h2>Why we hold it</h2>
      <p>
        We use those details for one purpose: to reply to your enquiry and, if it
        becomes a project, to carry out the work. We do not sell them, and we do
        not add you to a marketing list without you asking.
      </p>

      <h2>Analytics</h2>
      <p>
        This site uses Vercel Speed Insights to measure page performance. It
        records timing data about page loads and does not use cookies or build a
        profile of you.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Enquiries that do not become projects are deleted once the conversation
        has clearly ended. Records relating to work we carried out are kept for
        as long as we are required to keep them for contractual and tax purposes.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask us what we hold about you, ask for it to be corrected, or ask
        for it to be deleted. Write to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> and we will action it.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy go to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
