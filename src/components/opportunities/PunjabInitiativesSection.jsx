import Icon from "../common/Icon";
import { motion, useReducedMotion } from "framer-motion";
import { punjabInitiatives } from "../../data/punjabInitiatives";

export default function PunjabInitiatives() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="punjab-initiatives" id="punjab-initiatives">
      <div className="container">
        <div className="punjab-heading">
          <div>
            <p className="eyebrow">Beyond the classroom</p>
            <h2>Education opportunities across Punjab</h2>
          </div>
          <p>
            Explore selected government announcements for school students.
            Programmes may be limited to certain schools, districts or phases;
            check the official source for current details.
          </p>
        </div>
        <div className="punjab-grid">
          {punjabInitiatives.map((item, index) => (
            <motion.article
              className="punjab-card"
              key={item.title}
              initial={false}
              whileInView={reduceMotion ? undefined : { y: [16, 0] }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
            >
              <p className="punjab-label">{item.label}</p>
              <h3>{item.title}</h3>
              <p className="punjab-date">{item.date}</p>
              <p>{item.description}</p>
              <a href={item.url} target="_blank" rel="noreferrer">
                Read official announcement <Icon name="external" />
              </a>
            </motion.article>
          ))}
        </div>
        <p className="punjab-note">
          These are provincial initiatives, not a statement that they are
          offered at this school. Please confirm eligibility and availability
          with the relevant department.
        </p>
      </div>
    </section>
  );
}
