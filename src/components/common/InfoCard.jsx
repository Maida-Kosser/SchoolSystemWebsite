import SchoolCard from "./SchoolCard";
import { Divider } from "@heroui/react";
import { image } from "../../data/school";

export default function InfoCard({
  title,
  subtitle,
  qualification,
  description,
  image: photo,
  portraitPosition,
}) {
  return (
    <SchoolCard bodyClassName="card-content">
      {photo &&
        (portraitPosition ? (
          <div
            className="faculty-photo faculty-portrait"
            role="img"
            aria-label={`Illustrative portrait for ${title}`}
            style={{
              backgroundImage: `url(${image(photo)})`,
              backgroundPosition: portraitPosition,
            }}
          />
        ) : (
          <img
            className="faculty-photo"
            src={image(photo)}
            alt={`Illustrative portrait for ${title}`}
            loading="lazy"
          />
        ))}
      <h3>{title}</h3>
      {subtitle ? (
        <p className="subtitle">{subtitle}</p>
      ) : (
        <Divider className="my-3" />
      )}
      {qualification && (
        <p className="faculty-qualification">{qualification}</p>
      )}
      <p>{description}</p>
    </SchoolCard>
  );
}
