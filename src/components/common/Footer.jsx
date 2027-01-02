import { Link } from "@heroui/react";
import { contacts, image } from "../../data/school";
import Icon from "./Icon";
const groups = [
  {
    title: "Explore",
    links: [
      ["About the School", "?page=about"],
      ["Classes & Subjects", "?page=classes"],
      ["Our Faculty", "?page=faculty"],
      ["School Life", "?page=life"],
      ["Activities", "?page=activities"],
    ],
  },
  {
    title: "Information",
    links: [
      ["Admissions", "?page=admissions"],
      ["School Updates", "?page=updates"],
      ["Punjab Initiatives", "?page=opportunities"],
      ["Contact Us", "?page=contact"],
      ["Privacy", "?page=privacy"],
      ["Rules & Regulations", "?page=rules"],
    ],
  },
];
export default function Footer() {
  return (
    <footer className="school-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="./" className="footer-brand">
              <img src={image("light-logo.png")} alt="" />
              <h3>Government School for Girls</h3>
            </Link>
            <p>Supporting girls as they learn, grow and build their futures.</p>
          </div>
          {groups.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3>Contact</h3>
            <ul>
              {contacts.map(({ title, icon, value, href }) => (
                <li className="footer-contact" key={title}>
                  <Icon name={icon} />
                  {href ? <Link href={href}>{value}</Link> : value}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="copyright">
          Government School for Girls. {"\u00a9"} {new Date().getFullYear()} All
          rights reserved.
        </div>
      </div>
      <button
        className="back-to-top"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "auto"
              : "smooth",
          })
        }
        aria-label="Back to top"
      >
        <Icon name="arrowUp" /> <span>Back to top</span>
      </button>
      <a
        className="floating-whatsapp"
        href="https://wa.me/923003030300?text=Assalamualaikum%2C%20I%20would%20like%20to%20ask%20about%20the%20school."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <svg
          viewBox="0 0 24 24"
          width="26"
          height="26"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.04 2a9.92 9.92 0 0 0-8.49 15.08L2.1 22l5.06-1.33A9.94 9.94 0 1 0 12.04 2Zm0 18.1a8.13 8.13 0 0 1-4.15-1.13l-.3-.18-3 .79.8-2.92-.2-.3a8.14 8.14 0 1 1 6.85 3.74Zm4.47-6.1c-.24-.12-1.44-.71-1.66-.8-.22-.07-.38-.11-.54.13-.16.24-.62.8-.76.96-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.21-1.43-1.35-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.47-.39-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.31.98 2.47c.12.16 1.7 2.6 4.13 3.65 1.54.66 2.14.72 2.9.6.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
        </svg>
      </a>
    </footer>
  );
}
