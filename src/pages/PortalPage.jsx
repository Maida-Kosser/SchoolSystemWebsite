import PageIntro from "../components/common/PageIntro";
import Section from "../components/common/Section";
import SchoolCard from "../components/common/SchoolCard";
import SchoolButton from "../components/common/SchoolButton";

export default function PortalPage() {
  return (
    <>
      <PageIntro
        eyebrow="Student portal"
        title="School information"
        description="Find admissions and school updates in one place."
      />
      <Section>
        <div className="class-levels">
          <SchoolCard className="level-card" bodyClassName="level-content">
            <h2>Admissions</h2>
            <p>
              Learn about the admission process and view the test application
              form.
            </p>
            <SchoolButton as="a" href="?page=admissions" variant="bordered">
              View Admissions
            </SchoolButton>
          </SchoolCard>
          <SchoolCard className="level-card" bodyClassName="level-content">
            <h2>School Updates</h2>
            <p>View available information and announcements.</p>
            <SchoolButton as="a" href="?page=updates" variant="bordered">
              View Updates
            </SchoolButton>
          </SchoolCard>
        </div>
        <p className="demo-note portal-notice">
          Online accounts, shared records and real submissions are not connected
          yet.
        </p>
      </Section>
    </>
  );
}
