import { motion, useReducedMotion } from "framer-motion";

export default function Section({
  id,
  title,
  description,
  tone = "",
  children,
}) {
  const reduceMotion = useReducedMotion();
  return (
    <section id={id} className={`school-section ${tone}`}>
      <motion.div
        className="container"
        initial={false}
        whileInView={
          reduceMotion
            ? undefined
            : {
                x: [id && id.length % 2 ? -18 : 18, 0],
                y: [16, 0],
                opacity: [0.6, 1],
              }
        }
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.65 }}
      >
        {title && <h2 className="section-title">{title}</h2>}
        {description && <p className="section-description">{description}</p>}
        {children}
      </motion.div>
    </section>
  );
}
