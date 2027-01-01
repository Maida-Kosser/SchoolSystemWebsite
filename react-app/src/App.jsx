import AdminPreview from './pages/AdminPreview';
import Header from './components/Header';
import Footer from './components/Footer';
import Section from './components/Section';
import InfoCard from './components/InfoCard';
import SchoolCard from './components/SchoolCard';
import SchoolButton from './components/SchoolButton';
import QuickLinks from './components/QuickLinks';
import LearningLevels from './components/LearningLevels';
import Hero from './sections/Hero';
import PublicAdmission from './sections/PublicAdmission';
import SchoolLife from './sections/SchoolLife';
import Activities from './sections/Activities';
import WordsOfEncouragement from './sections/WordsOfEncouragement';
import PunjabInitiatives from './sections/PunjabInitiatives';
import Admission from './sections/Admission';
import Contact from './sections/Contact';
import Students from './pages/Students';
import SchoolPage from './pages/SchoolPage';
import ManageUpdates from './sections/ManageUpdates';
import TestApplications from './sections/TestApplications';
import NewsCard from './components/NewsCard';
import { sampleNews } from './data/news';
import { faculty, subjects, image } from './data/school';

const learningValues = [
  { title: 'Thoughtful learning', description: 'A strong foundation in reading, writing, science and mathematics.' },
  { title: 'Creative thinking', description: 'Opportunities to explore ideas, ask questions and express creativity.' },
  { title: 'Growing together', description: 'A school community guided by respect, responsibility and kindness.' },
];

function PublicWebsite() {
  return <><Header activePage="home" /><main>
    <Hero />
    <QuickLinks />
    <Section id="about" tone="about-section"><div className="about-grid">
      <div className="about-copy"><p className="eyebrow">Welcome to our school</p><h2 className="feature-title">A brighter future begins with education.</h2><p className="lead">Government School for Girls is a place for learning, growth and opportunity. We believe every student deserves encouragement, care and a strong foundation for her future.</p><SchoolButton as="a" href="#vision" variant="bordered">Discover Our Vision</SchoolButton></div>
      <div className="about-image"><img src={image('schoolgirls-learning.png')} alt="Illustration of schoolgirls working together in a classroom" loading="lazy" /><span className="photo-caption">Illustrative image</span></div>
    </div></Section>
    <Section id="vision" tone="vision-section"><div className="vision-layout"><p className="eyebrow eyebrow-light">Our vision</p><h2>Knowledge, confidence<br />and opportunity for every girl.</h2><p>We aim to help students develop the knowledge, skills and values that support their academic and personal growth.</p></div></Section>
    <Section id="classes" title="A journey of learning" description="From building strong foundations to preparing for the next chapter, every year matters.">
      <LearningLevels />
      <div id="subjects" className="subject-area"><h3 className="subsection-title">Subjects Offered</h3><div className="subject-list">{subjects.map((item) => <SchoolCard key={item.title} className="subject-card" bodyClassName="subject-content"><h4>{item.title}</h4><p>{item.description}</p></SchoolCard>)}</div></div>
    </Section>
    <SchoolLife />
    <Activities />
    <PunjabInitiatives />
    <WordsOfEncouragement />
    <Section id="facilities" title="A foundation for the future" description="Learning, creativity and community all have a place in a student's day." tone="cream"><div className="card-grid">{learningValues.map((item) => <InfoCard key={item.title} {...item} />)}</div></Section>
    <PublicAdmission />
    <Section id="faculty" title="The people behind every lesson" description="Sample faculty profiles and qualifications shown for this portfolio project."><div className="card-grid faculty-grid">{faculty.map((item) => <InfoCard key={item.title} {...item} />)}</div></Section>
    <Section id="announcements" title="News & announcements" description="Sample stories created for this portfolio project." tone="notice-section"><div className="news-grid">{sampleNews.map((item) => <NewsCard key={item.id} item={item} />)}</div><div className="news-more"><SchoolButton as="a" href="?page=updates" variant="bordered">View all stories</SchoolButton></div></Section>
    <Contact />
  </main><Footer /></>;
}

// This local-only demo stays separate from the public school website.
function StudentDemo() {
  return <main className="demo-page"><div className="demo-header container"><a href="./">Back to school website</a><h1>Student Records</h1><p>Local demo for testing with fictional data only.</p></div><Admission /><Students /><TestApplications /><ManageUpdates /></main>;
}

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const isStudentDemo = params.get('view') === 'student-demo';
  const page = params.get('page');
  if (params.get('view') === 'admin-preview') return <AdminPreview />;
  if (isStudentDemo) return <StudentDemo />;
  if (!page || page === 'home') return <PublicWebsite />;
  return <><Header activePage={page} /><main><SchoolPage page={page} /></main><Footer /></>;
}






