import LearningValues from "../components/common/LearningValues";
import PageIntro from "../components/common/PageIntro";
import Section from "../components/common/Section";
import InfoCard from "../components/common/InfoCard";
import SchoolCard from "../components/common/SchoolCard";
import LearningLevels from "../components/classes/LearningLevels";
import SubjectCard from "../components/classes/SubjectCard";
import SchoolButton from "../components/common/SchoolButton";
import SchoolLife from "../components/life/SchoolLifeSection";
import Activities from "../components/activities/ActivitiesSection";
import PunjabInitiatives from "../components/opportunities/PunjabInitiativesSection";
import Contact from "../components/contact/ContactSection";
import AdmissionsPage from "./AdmissionsPage";
import UpdatesPage from "./UpdatesPage";
import PortalPage from "./PortalPage";
import { faculty, subjects, image } from "../data/school";

const subjectIcons = {
  Mathematics: "math",
  Science: "science",
  English: "book",
  "Social Studies": "globe",
  "Computer Science": "computer",
  "Arts & Crafts": "art",
};

export default function SchoolPage({ page }) {
  switch (page) {
    case "privacy":
      return (
        <>
          <PageIntro
            title="Privacy"
            description="How this website handles information."
          />
          <Section>
            <div className="policy-copy">
              <h2>Website privacy</h2>
              <p>
                This website is a portfolio demonstration. Admission and contact
                enquiries are sent to the website owner through Web3Forms.
                Web3Forms may store submitted information according to its
                retention settings and privacy policy. The local demo stores
                entered records in your browser. Please use fictional
                information when testing it.
              </p>
              <p>
                You can remove locally stored information through your browser
                settings. Contact the school directly for its official privacy
                policy.
              </p>
            </div>
          </Section>
        </>
      );
    case "rules":
      return (
        <>
          <PageIntro
            title="Rules & Regulations"
            description="Building a respectful school community."
          />
          <Section>
            <div className="policy-copy">
              <p>
                These are general guidelines. Please contact the school for its
                official rules and current requirements.
              </p>
              <ul>
                <li>Attend regularly and arrive on time.</li>
                <li>
                  Treat students, teachers and school property with respect.
                </li>
                <li>Follow classroom instructions and maintain cleanliness.</li>
                <li>
                  Wear the required uniform and bring materials needed for
                  class.
                </li>
                <li>Share concerns with a teacher or the school office.</li>
              </ul>
            </div>
          </Section>
        </>
      );
    case "portal":
      return <PortalPage />;
    case "admissions":
      return <AdmissionsPage />;
    case "updates":
      return <UpdatesPage />;
    case "opportunities":
      return (
        <>
          <PageIntro
            eyebrow="Punjab education"
            title="Learning and opportunities"
            description="Explore selected education initiatives and their official announcements."
          />
          <PunjabInitiatives />
        </>
      );
    case "activities":
      return (
        <>
          <PageIntro
            eyebrow="School life"
            title="Learning in every moment"
            description="Discover activities that bring learning, creativity and community together."
          />
          <Activities detailed />
        </>
      );
    case "contact":
      return (
        <>
          <PageIntro
            title="Contact Us"
            description="Get in touch with the school."
          />
          <Contact detailed />
        </>
      );
    case "faculty":
      return (
        <>
          <PageIntro
            title="Our Faculty"
            description="The people behind every lesson."
          />
          <Section description="Sample faculty profiles and qualifications shown for this portfolio project.">
            <div className="card-grid">
              {faculty.map((item) => (
                <InfoCard key={item.title} {...item} />
              ))}
            </div>
          </Section>
        </>
      );
    case "life":
      return (
        <>
          <PageIntro
            title="Life at School"
            description="Learning, creativity and community."
          />
          <SchoolLife />
          <Activities />
          <LearningValues />
        </>
      );
    case "classes":
      return (
        <>
          <PageIntro
            title="Classes & Learning"
            description="From foundations to the next step."
          />
          <Section>
            <div className="classes-heading">
              <p className="eyebrow">Every stage of learning</p>
              <h2>Classes for every step</h2>
              <p>From early discovery to the next stage of education.</p>
            </div>
            <LearningLevels />
            <div className="subjects-heading">
              <p className="eyebrow">Learning across subjects</p>
              <h2 className="subsection-title">Subjects Offered</h2>
              <p>Discover the subjects that support curiosity, creativity and learning.</p>
            </div>
            <div className="subject-list">
              {subjects.map((item) => (
                <SubjectCard key={item.title} subject={item} icon={subjectIcons[item.title]} />
              ))}
            </div>
          </Section>
        </>
      );
    case "about":
      return (
        <>
          <PageIntro
            title="About Our School"
            description="A brighter future begins with education."
          />
          <Section tone="about-section">
            <div className="about-grid">
              <div className="about-copy">
                <p className="eyebrow">Our school</p>
                <h2 className="feature-title">
                  Learning with purpose and care.
                </h2>
                <p className="lead">
                  Government School for Girls is a place for learning, growth
                  and opportunity. We believe every student deserves
                  encouragement and a strong foundation for her future.
                </p>
                <SchoolButton as="a" href="?page=admissions" variant="bordered">
                  Admissions
                </SchoolButton>
              </div>
              <div className="about-image">
                <img
                  src={image("schoolgirls-learning.png")}
                  alt="Illustration of schoolgirls learning together"
                />
                <span className="photo-caption">Illustrative image</span>
              </div>
            </div>
          </Section>
          <Section tone="vision-section">
            <div className="vision-layout">
              <p className="eyebrow eyebrow-light">Our vision</p>
              <h2>Knowledge, confidence and opportunity for every girl.</h2>
              <p>Helping students grow academically and personally.</p>
            </div>
          </Section>
        </>
      );
    default:
      return (
        <>
          <PageIntro
            title="Page not found"
            description="The page you are looking for is unavailable."
          />
          <Section>
            <SchoolButton as="a" href="./">
              Back to Home
            </SchoolButton>
          </Section>
        </>
      );
  }
}
