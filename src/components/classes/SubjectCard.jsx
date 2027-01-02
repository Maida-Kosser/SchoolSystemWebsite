import { useState } from "react";
import SchoolCard from "../common/SchoolCard";
import Icon from "../common/Icon";

export default function SubjectCard({ subject, icon }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <SchoolCard className="subject-card" bodyClassName="subject-content">
      <div className="subject-card-heading">
        <span className="subject-icon"><Icon name={icon} /></span>
        <h3>{subject.title}</h3>
      </div>
      <div className="subject-detail" id={`subject-${icon}`} hidden={!expanded}>
        <p>{subject.description}</p>
      </div>
      {!expanded && <p className="subject-prompt">Discover what students can learn.</p>}
      <button
        type="button"
        className="subject-toggle"
        aria-expanded={expanded}
        aria-controls={`subject-${icon}`}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "Show less" : "Explore subject"}
        <Icon name={expanded ? "arrowLeft" : "arrowRight"} />
      </button>
    </SchoolCard>
  );
}
