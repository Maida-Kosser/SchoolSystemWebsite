import { useEffect, useRef, useState } from "react";
import Icon from "../common/Icon";
import { image } from "../../data/school";

export default function ActivityCard({ activity, detailed = false }) {
  const [flipped, setFlipped] = useState(false);
  const frontButton = useRef(null);
  const backButton = useRef(null);
  const interacted = useRef(false);
  useEffect(() => {
    if (interacted.current)
      (flipped ? backButton : frontButton).current?.focus();
  }, [flipped]);
  function showSide(next) {
    interacted.current = true;
    setFlipped(next);
  }
  return (
    <article
      id={detailed ? activity.id : undefined}
      className={`activity-card activity-flip-card ${flipped ? "is-flipped" : ""}`}
    >
      <div className="activity-flip-inner">
        <div className="activity-face activity-front" aria-hidden={flipped}>
          <div className="activity-image">
            <img src={image(activity.image)} alt="" loading="lazy" />
            <span className="activity-number">{activity.number}</span>
          </div>
          <div className="activity-copy">
            <p className="news-category">{activity.category}</p>
            <h3>{activity.title}</h3>
            <p>{activity.summary}</p>
            <div className="activity-highlights">
              {activity.items.slice(0, 3).map(([title]) => (
                <span key={title}>{title}</span>
              ))}
            </div>
            <button
              type="button"
              className="activity-flip-button"
              ref={frontButton}
              tabIndex={flipped ? -1 : 0}
              onClick={() => showSide(true)}
              aria-label={`Explore ${activity.title}`}
            >
              Explore activity <Icon name="arrowRight" />
            </button>
          </div>
        </div>
        <div className="activity-face activity-back" aria-hidden={!flipped}>
          <p className="news-category">{activity.category}</p>
          <h3>{activity.title}</h3>
          <ul className="activity-list">
            {activity.items.map(([title, description]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{description}</span>
              </li>
            ))}
          </ul>
          <div className="activity-back-actions">
            <button
              type="button"
              className="activity-flip-button"
              ref={backButton}
              tabIndex={flipped ? 0 : -1}
              onClick={() => showSide(false)}
            >
              <Icon name="arrowLeft" /> Go back
            </button>
            {!detailed && (
              <a
                className="activity-link"
                tabIndex={flipped ? 0 : -1}
                href={`?page=activities#${activity.id}`}
              >
                View all activities <Icon name="arrowRight" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
