import { motion, useReducedMotion } from "framer-motion";

const thoughts = [
  {
    number: "01",
    text: "Every question is the beginning of a new discovery.",
    theme: "Curiosity",
  },
  {
    number: "02",
    text: "Small steps today can lead to meaningful possibilities tomorrow.",
    theme: "Growth",
  },
  {
    number: "03",
    text: "When we learn together, everyone has room to shine.",
    theme: "Community",
  },
];

export default function WordsOfEncouragement() {
  const reduceMotion = useReducedMotion();
  return (
    <section
      className="encouragement-section"
      aria-labelledby="encouragement-title"
    >
      <div className="container encouragement-layout">
        <div className="encouragement-heading">
          <p className="eyebrow">A little inspiration</p>
          <h2 id="encouragement-title">Words to grow by.</h2>
          <p>
            Thoughts to encourage curiosity, confidence and kindness throughout
            the school day.
          </p>
        </div>
        <div className="encouragement-grid">
          {thoughts.map((thought, index) => (
            <motion.blockquote
              className="thought-card"
              key={thought.number}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <span className="thought-number">
                {thought.number} / {thought.theme}
              </span>
              <span className="thought-mark" aria-hidden="true">
                “
              </span>
              <p>{thought.text}</p>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
