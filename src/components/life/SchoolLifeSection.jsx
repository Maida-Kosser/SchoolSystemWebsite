import { image } from "../../data/school";
import Section from "../common/Section";
import SchoolButton from "../common/SchoolButton";

export default function SchoolLife() {
  return (
    <Section id="life" tone="life-section">
      <div className="life-layout">
        <div className="life-image">
          <img
            src={image("school-library-garden.png")}
            alt="Illustration of schoolgirls reading in a garden library"
            loading="lazy"
          />
          <span className="photo-caption">Illustrative image</span>
        </div>
        <div className="life-copy">
          <p className="eyebrow">Life at school</p>
          <h2 className="feature-title">Learning is better together</h2>
          <p className="lead">
            School is about more than lessons. It is where friendships grow,
            ideas are shared and every student can find the confidence to take
            her next step.
          </p>
          <div className="life-values">
            <div>
              <strong>Curiosity</strong>
              <span>Encouraging questions and discovery</span>
            </div>
            <div>
              <strong>Creativity</strong>
              <span>Making space for new ideas</span>
            </div>
            <div>
              <strong>Community</strong>
              <span>Learning with care and respect</span>
            </div>
          </div>
          <SchoolButton as="a" href="?page=life" variant="bordered">
            Discover school life
          </SchoolButton>
        </div>
      </div>
    </Section>
  );
}
