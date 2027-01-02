import Section from "../common/Section";
import SchoolButton from "../common/SchoolButton";
import ActivityCard from "./ActivityCard";
import { activities } from "../../data/activities";

export default function Activities({ detailed = false }) {
  return (
    <Section
      id="activities"
      title={
        detailed ? "Explore our activities" : "Learning beyond the classroom"
      }
      description="Explore ideas for creativity, discovery and learning together. Please contact the school for its current activities."
      tone="cream"
    >
      <div className={`activity-grid ${detailed ? "activities-detailed" : ""}`}>
        {(detailed ? activities : activities.slice(0, 3)).map((activity) => (
          <ActivityCard
            key={activity.id}
            activity={activity}
            detailed={detailed}
          />
        ))}
      </div>
      {!detailed && (
        <div className="activities-more">
          <SchoolButton as="a" href="?page=activities" variant="bordered">
            Discover all activities
          </SchoolButton>
        </div>
      )}
    </Section>
  );
}
