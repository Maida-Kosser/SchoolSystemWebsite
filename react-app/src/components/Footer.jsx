import { Link } from '@heroui/react';
import { contacts, image } from '../data/school';
const groups = [
  { title: 'Explore', links: [['About the School', '?page=about'], ['Classes & Subjects', '?page=classes'], ['Our Faculty', '?page=faculty'], ['School Life', '?page=life'], ['Activities', '?page=activities']] },
  { title: 'Information', links: [['Admissions', '?page=admissions'], ['School Updates', '?page=updates'], ['Punjab Initiatives', '?page=opportunities'], ['Contact Us', '?page=contact'], ['Privacy', '?page=privacy'], ['Rules & Regulations', '?page=rules']] },
];
export default function Footer() {
  return <footer className="school-footer"><div className="container"><div className="footer-grid">
    <div><Link href="./" className="footer-brand"><img src={image('light-logo.png')} alt="" /><h3>Government School for Girls</h3></Link><p>Supporting girls as they learn, grow and build their futures.</p></div>
    {groups.map((group) => <div key={group.title}><h3>{group.title}</h3><ul>{group.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>)}
    <div><h3>Contact</h3><ul>{contacts.map(({ title, value, href }) => <li key={title}>{href ? <Link href={href}>{value}</Link> : value}</li>)}</ul></div>
  </div><div className="copyright">{'\u00a9'} {new Date().getFullYear()} Government School for Girls. All rights reserved.</div></div><button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} aria-label="Back to top">↑ <span>Back to top</span></button></footer>;
}
