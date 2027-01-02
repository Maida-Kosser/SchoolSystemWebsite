import SchoolCard from "../common/SchoolCard";
import { learningLevels } from "../../data/learningLevels";

export default function LearningLevels() {
  return (
    <div className="class-levels academic-levels">
      {learningLevels.map((level, index) => (
        <SchoolCard
          key={level.category}
          className="level-card"
          bodyClassName="level-content"
        >
          <div className="level-card-top">
            <p className="eyebrow">{level.category}</p>
            <span className="level-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          </div>
          <h3>{level.title}</h3>
          <p>{level.description}</p>
        </SchoolCard>
      ))}
    </div>
  );
}
