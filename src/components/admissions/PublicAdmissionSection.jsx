import Section from "../common/Section";
import SchoolButton from "../common/SchoolButton";

export default function PublicAdmission() {
  return (
    <Section id="admission" tone="admission-section">
      <div className="admission-banner">
        <div>
          <p className="eyebrow eyebrow-light">Admissions</p>
          <h2>
            Every new beginning
            <br />
            starts with a question.
          </h2>
          <p>
            Looking for admission information? Our school can guide you through
            the next steps and the documents you may need.
          </p>
        </div>
        <SchoolButton
          as="a"
          href="?page=admissions"
          className="admission-cta"
          size="lg"
        >
          Explore Admissions
        </SchoolButton>
      </div>
    </Section>
  );
}
