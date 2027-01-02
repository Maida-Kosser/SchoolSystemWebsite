export default function PageIntro({
  eyebrow = "Government School for Girls",
  title,
  description,
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <p className="eyebrow eyebrow-light">{eyebrow}</p>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  );
}
