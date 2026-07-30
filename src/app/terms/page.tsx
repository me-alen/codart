import type { Metadata } from "next";
import { LegalPage } from "@/components/chrome/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms",
  description: `Terms governing use of ${site.domain}.`,
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage title="Terms" updated="July 2026">
      <h2>Scope</h2>
      <p>
        These terms cover your use of {site.domain}. They do not govern any
        project we carry out for you — that is covered by a separate written
        agreement signed by both parties, and where the two disagree, that
        agreement wins.
      </p>

      <h2>The content on this site</h2>
      <p>
        We describe our services as accurately as we can, but nothing on this
        site is a quotation or an offer capable of acceptance. Scope, timelines,
        and prices are only binding once they are in a signed agreement.
      </p>

      <h2>Enquiries</h2>
      <p>
        Please send only information you are entitled to share. Do not submit
        confidential material through the enquiry form — if a project needs it,
        we will put a non-disclosure agreement in place first.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The design, code, and copy of this site belong to {site.name}. Third-party
        names and trademarks mentioned on the site remain the property of their
        respective owners, and naming a technology does not imply any
        endorsement or affiliation.
      </p>

      <h2>Ownership of project work</h2>
      <p>
        For work we are engaged to carry out, you own the source code and
        infrastructure we produce for you, on the terms set out in the project
        agreement.
      </p>

      <h2>Liability</h2>
      <p>
        This site is provided as it is. We are not liable for any loss arising
        from reliance on the information published here. Nothing in these terms
        limits liability that cannot lawfully be limited.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms go to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
