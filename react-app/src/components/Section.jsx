import { motion, useReducedMotion } from 'framer-motion';

export default function Section({ id, title, description, tone = '', children }) {
  const reduceMotion = useReducedMotion();
  return (
    <section id={id} className={`school-section ${tone}`}>
      <motion.div className="container" initial={false} whileInView={reduceMotion ? undefined : { y: [12, 0] }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.45 }}>
        {title && <h2 className="section-title">{title}</h2>}
        {description && <p className="section-description">{description}</p>}
        {children}
      </motion.div>
    </section>
  );
}
