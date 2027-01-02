import { lazy, Suspense } from "react";
import PageLoader from "./components/common/PageLoader";
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import Section from "./components/common/Section";
import InfoCard from "./components/common/InfoCard";
import SchoolButton from "./components/common/SchoolButton";
import QuickLinks from "./components/home/QuickLinks";
import Hero from "./components/home/HeroSection";
import PublicAdmission from "./components/admissions/PublicAdmissionSection";
import SchoolLife from "./components/life/SchoolLifeSection";
import Activities from "./components/activities/ActivitiesSection";
import WordsOfEncouragement from "./components/home/WordsOfEncouragementSection";
import Admission from "./components/student-demo/AdmissionSection";
import Contact from "./components/contact/ContactSection";
import Students from "./pages/Students";
import ManageUpdates from "./components/student-demo/ManageUpdatesSection";
import TestApplications from "./components/student-demo/TestApplicationsSection";
import NewsCard from "./components/updates/NewsCard";
import { sampleNews } from "./data/news";
import { faculty, image } from "./data/school";
import LearningValues from "./components/common/LearningValues";

const AdminPreview = lazy(() => import("./pages/AdminPreview"));
const SchoolPage = lazy(() => import("./pages/SchoolPage"));

function PublicWebsite() {
  return (
    <>
      <PageLoader />
      <Header activePage="home" />
      <main>
        <Hero />
        <QuickLinks />
        <Section id="about" tone="about-section">
          <div className="about-grid">
            <div className="about-copy">
              <p className="eyebrow">Welcome to our school</p>
              <h2 className="feature-title">
                A brighter future begins with education.
              </h2>
              <p className="lead">
                Government School for Girls is a place for learning, growth and
                opportunity. We believe every student deserves encouragement,
                care and a strong foundation for her future.
              </p>
              <SchoolButton as="a" href="?page=about" variant="bordered">
                Discover Our School
              </SchoolButton>
            </div>
            <div className="about-image">
              <img
                src={image("schoolgirls-learning.png")}
                alt="Illustration of schoolgirls working together in a classroom"
                loading="lazy"
              />
              <span className="photo-caption">Illustrative image</span>
            </div>
          </div>
        </Section>
        <Section id="vision" tone="vision-section">
          <div className="vision-layout">
            <p className="eyebrow eyebrow-light">Our vision</p>
            <h2>
              Knowledge, confidence
              <br />
              and opportunity for every girl.
            </h2>
            <p>
              We aim to help students develop the knowledge, skills and values
              that support their academic and personal growth.
            </p>
          </div>
        </Section>
        <Section
          id="classes"
          title="A journey of learning"
          description="From early learning to secondary school, each stage helps students build confidence and skills."
        >
          <div className="home-section-action">
            <SchoolButton as="a" href="?page=classes" variant="bordered">
              Explore classes and subjects
            </SchoolButton>
          </div>
        </Section>
        <SchoolLife />
        <Activities />
        <Section
          title="Opportunities beyond the classroom"
          description="Explore education initiatives and announcements from across Punjab."
          tone="cream"
        >
          <div className="home-section-action">
            <SchoolButton as="a" href="?page=opportunities" variant="bordered">
              Explore opportunities
            </SchoolButton>
          </div>
        </Section>
        <WordsOfEncouragement />
        <LearningValues />
        <PublicAdmission />
        <Section
          id="faculty"
          title="The people behind every lesson"
          description="Sample faculty profiles and qualifications shown for this portfolio project."
        >
          <div className="card-grid faculty-grid">
            {faculty.slice(0, 3).map((item) => (
              <InfoCard key={item.title} {...item} />
            ))}
          </div>
          <div className="home-section-action">
            <SchoolButton as="a" href="?page=faculty" variant="bordered">
              Meet our faculty
            </SchoolButton>
          </div>
        </Section>
        <Section
          id="announcements"
          title="News & announcements"
          description="Sample stories created for this portfolio project."
          tone="notice-section"
        >
          <div className="news-grid">
            {sampleNews.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
          <div className="news-more">
            <SchoolButton as="a" href="?page=updates" variant="bordered">
              View all stories
            </SchoolButton>
          </div>
        </Section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}

// This local-only demo stays separate from the public school website.
function StudentDemo() {
  return (
    <main className="demo-page">
      <div className="demo-header container">
        <a href="./">Back to school website</a>
        <h1>Student Records</h1>
        <p>Local demo for testing with fictional data only.</p>
      </div>
      <Admission />
      <Students />
      <TestApplications />
      <ManageUpdates />
    </main>
  );
}

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const isStudentDemo = params.get("view") === "student-demo";
  const page = params.get("page");
  if (params.get("view") === "admin-preview") return <Suspense fallback={<PageLoader />}><AdminPreview /></Suspense>;
  if (isStudentDemo) return <StudentDemo />;
  if (!page || page === "home") return <PublicWebsite />;
  return (
    <>
      <PageLoader />
      <Header activePage={page} />
      <main>
        <Suspense fallback={<PageLoader />}><SchoolPage page={page} /></Suspense>
      </main>
      <Footer />
    </>
  );
}
