import { useState } from 'react';
import PageIntro from '../components/PageIntro';
import Section from '../components/Section';
import SchoolCard from '../components/SchoolCard';
import SchoolButton from '../components/SchoolButton';
import ApplicationForm from '../components/ApplicationForm';
import { saveApplication } from '../api/applicationStorage';

export default function AdmissionsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  function submit(values) {
    try { saveApplication(values); setSubmitted(true); setError(''); }
    catch { setError('Unable to save the test form in this browser. Please try again.'); }
  }
  return <><PageIntro eyebrow="Admissions" title="Begin your journey" description="Explore admissions and try the application form." />
    <Section><div className="portal-layout"><div><p className="eyebrow">Getting started</p><h2 className="feature-title">Learn, grow and belong.</h2><p className="lead">Contact the school to ask about available places, required documents and the admission process.</p><SchoolButton as="a" href="?page=contact" variant="bordered">Contact the School</SchoolButton></div>
      <SchoolCard className="portal-form-card" bodyClassName="portal-form-body"><h2>Admission Form</h2>
        <p className="demo-note">Testing only: use fictional details. This form saves in this browser and does not send an application to the school. Campus options are examples.</p>
        {error && <p className="form-error" role="alert">{error}</p>}
        {submitted ? <div className="status-message" role="status"><strong>Test form saved.</strong><p>The school has not received an application.</p><SchoolButton size="sm" variant="bordered" onPress={() => setSubmitted(false)}>Fill another test form</SchoolButton></div> : <ApplicationForm onSubmit={submit} />}
      </SchoolCard>
    </div></Section>
  </>;
}
