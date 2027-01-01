import { Link } from '@heroui/react';
import Section from '../components/Section';
import SchoolCard from '../components/SchoolCard';
import SchoolButton from '../components/SchoolButton';
import { FormInput, FormTextarea, FormSelect } from '../components/FormFields';
import { contacts } from '../data/school';

const questions = [
  ['How can I ask about admissions?', 'Please contact the school for current admission dates, available places and the application process.'],
  ['Which documents are required?', 'The school can confirm the documents required for the class you are interested in.'],
  ['Which classes are available?', 'This portfolio design shows early years and classes 1 to 10. Please confirm the current classes with the school.'],
  ['How can I receive school updates?', 'Please contact the school directly for current notices and announcements.'],
];
export default function Contact({ detailed = false }) {
  return <>
    <Section id="contact" title="Contact Us" description="For admission information and school enquiries, please get in touch.">
      <div className="contact-cards">{contacts.map(({ title, icon, value, href }) => <SchoolCard key={title} className="contact-card" bodyClassName="contact-card-body">
        <span className="contact-icon" aria-hidden="true">{icon}</span><h3>{title}</h3>{href ? <Link href={href} color="foreground">{value}</Link> : <p>{value}</p>}
      </SchoolCard>)}</div>
    </Section>
    {detailed && <Section title="Find the school" description="Example location: Government APWA Girls Elementary School, D Block, Model Town, Lahore." tone="cream"><div className="map-frame"><iframe title="Example school location in Model Town Lahore" src="https://maps.google.com/maps?q=Government%20APWA%20Girls%20Elementary%20School%20D%20Block%20Model%20Town%20Lahore&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div><p className="map-note">Example location for this portfolio website. Please verify the school details before visiting.</p></Section>}
    {detailed && <>
      <Section title="Frequently asked questions" description="Helpful starting points for parents and students." tone="cream"><div className="faq-list">{questions.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></Section>
      <Section title="Send us your query" description="Choose a topic and tell us how we can help."><div className="query-layout">
        <div><p className="eyebrow">Get in touch</p><h2 className="feature-title">We are here to help.</h2><p className="lead">For questions about admissions, classes or school life, reach out using the contact details above.</p><p>We look forward to hearing from you.</p></div>
        <SchoolCard bodyClassName="portal-form-body"><form className="form-grid" action="https://formsubmit.co/maidakosser01@gmail.com" method="POST"><input type="hidden" name="_subject" value="New school website enquiry" /><input type="hidden" name="_template" value="table" />
          <FormSelect name="queryType" className="full-width" label="Type of Query" placeholder="Select a topic" options={['Admissions', 'Classes', 'School life', 'Other'].map((item) => ({ key: item, label: item }))} />
          <FormInput name="firstName" label="First Name" placeholder="First Name" maxLength={100} />
          <FormInput name="lastName" label="Last Name" placeholder="Last Name" maxLength={100} />
          <FormInput name="email" label="Email" type="email" placeholder="email@example.com" maxLength={254} />
          <FormInput name="phone" label="Mobile Number" type="tel" placeholder="03XXXXXXXXX" minLength={10} maxLength={20} />
          <FormInput className="full-width" name="city" label="City" placeholder="Enter city" maxLength={100} />
          <FormTextarea className="full-width" name="message" label="Message" placeholder="How can we help?" maxLength={1000} />
          <div className="full-width form-actions"><SchoolButton type="submit" size="lg">Send Query</SchoolButton></div>
        </form></SchoolCard>
      </div></Section>
    </>}
  </>;
}
