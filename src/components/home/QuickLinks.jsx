import Icon from "../common/Icon";
import { Link } from "@heroui/react";
import { motion, useReducedMotion } from "framer-motion";

const links = [
  {
    title: "Admissions",
    text: "Find out how to join our school",
    href: "?page=admissions",
  },
  {
    title: "Classes & Subjects",
    text: "Explore early years to class 10",
    href: "?page=classes",
  },
  {
    title: "Contact the School",
    text: "Get in touch with our team",
    href: "?page=contact",
  },
];

export default function QuickLinks() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="quick-links" aria-label="School information">
      <div className="container quick-links-grid">
        {links.map((item, index) => (
          <motion.div
            key={item.href}
            initial={false}
            whileInView={reduceMotion ? undefined : { y: [14, 0] }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            viewport={{ once: true }}
          >
            <Link className="quick-link" href={item.href}>
              <span>
                <strong>{item.title}</strong>
                <small>{item.text}</small>
              </span>
              <span className="quick-arrow" aria-hidden="true">
                <Icon name="arrowRight" />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
