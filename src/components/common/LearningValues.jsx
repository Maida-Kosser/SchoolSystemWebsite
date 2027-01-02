import Section from "./Section";

const values = [
  {
    title: "Thoughtful learning",
    description:
      "A strong foundation in reading, writing, science and mathematics.",
  },
  {
    title: "Creative thinking",
    description:
      "Opportunities to explore ideas, ask questions and express creativity.",
  },
  {
    title: "Growing together",
    description:
      "A school community guided by respect, responsibility and kindness.",
  },
];

export default function LearningValues() {
  return (
    <Section
      id="facilities"
      title="A foundation for the future"
      description="Learning, creativity and community all have a place in a student's day."
      tone="cream"
    >
      <div className="values-list">
        {values.map((item, index) => (
          <article className="value-item" key={item.title}>
            <span className="value-number">0{index + 1}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
