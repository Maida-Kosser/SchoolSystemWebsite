import SchoolCard from './SchoolCard';
import { learningLevels } from '../data/learningLevels';

export default function LearningLevels() {
  return <div className="class-levels academic-levels">{learningLevels.map((level) => <SchoolCard key={level.category} className="level-card" bodyClassName="level-content"><p className="eyebrow">{level.category}</p><h3>{level.title}</h3><p>{level.description}</p></SchoolCard>)}</div>;
}
