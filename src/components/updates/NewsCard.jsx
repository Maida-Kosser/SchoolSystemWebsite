import Icon from "../common/Icon";
import { useState } from "react";
import { image } from "../../data/school";

export default function NewsCard({ item }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <article className="news-card">
      <div className="news-image">
        <img src={image(item.image)} alt="" loading="lazy" />
      </div>
      <div className="news-body">
        <p className="news-category">{item.category} · Sample story</p>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        {expanded && <p className="news-detail">{item.detail}</p>}
        <button
          type="button"
          className="news-read-more"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show less" : "Read more"}{" "}
          <Icon name="arrowRight" />
        </button>
      </div>
    </article>
  );
}
