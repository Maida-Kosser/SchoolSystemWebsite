import PageIntro from "../components/common/PageIntro";
import Section from "../components/common/Section";
import SchoolCard from "../components/common/SchoolCard";
import SchoolButton from "../components/common/SchoolButton";
import ApplicationForm from "../components/admissions/ApplicationForm";

export default function AdmissionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Admissions"
        title="Begin your journey"
        description="Explore admissions and send an enquiry."
      />
      <Section>
        <div className="portal-layout">
          <div>
            <p className="eyebrow">Getting started</p>
            <h2 className="feature-title">Learn, grow and belong.</h2>
            <p className="lead">
              Contact the school to ask about available places, required
              documents and the admission process.
            </p>
            <SchoolButton as="a" href="?page=contact" variant="bordered">
              Contact the School
            </SchoolButton>
          </div>
          <SchoolCard
            className="portal-form-card"
            bodyClassName="portal-form-body"
          >
            <h2>Admission Enquiry</h2>
            <p>
              Your enquiry will be sent to the website owner by email through
              Web3Forms. Please confirm campus availability with the school.
            </p>
            <ApplicationForm />
          </SchoolCard>
        </div>
      </Section>
    </>
  );
}
