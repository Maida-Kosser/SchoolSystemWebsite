import { image } from '../data/school';

export default function ActivityCard({ activity, detailed = false }) {
  return <article id={detailed ? activity.id : undefined} className={`activity-card ${detailed ? 'activity-card-detailed' : ''}`}>
    <div className="activity-image"><img src={image(activity.image)} alt="" loading="lazy" /><span className="activity-number">{activity.number}</span></div>
    <div className="activity-copy"><p className="news-category">{activity.category}</p><h3>{activity.title}</h3><p>{activity.summary}</p>
      {detailed ? <ul className="activity-list">{activity.items.map(([title, description]) => <li key={title}><strong>{title}</strong><span>{description}</span></li>)}</ul> : <a className="activity-link" href={`?page=activities#${activity.id}`}>Explore activity <span aria-hidden="true">→</span></a>}
    </div>
  </article>;
}
