import PageIntro from "../components/common/PageIntro";
import Section from "../components/common/Section";
import SchoolCard from "../components/common/SchoolCard";
import NewsCard from "../components/updates/NewsCard";
import { sampleNews } from "../data/news";
import useUpdates from "../hooks/useUpdates";

export default function UpdatesPage() {
  const { updates, error } = useUpdates();
  return (
    <>
      <PageIntro
        eyebrow="School updates"
        title="News & announcements"
        description="A look at learning and school life."
      />
      <Section>
        <p className="content-disclosure">
          The stories below are fictional examples for this portfolio project,
          not official school announcements.
        </p>
        <div className="news-grid">
          {sampleNews.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
        <div className="local-updates">
          <h2>Local test updates</h2>
          <p className="demo-note">
            These entries are saved only in this browser and are not published
            online.
          </p>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          {updates.length ? (
            <div className="update-list">
              {updates.map((item) => (
                <SchoolCard key={item.id} bodyClassName="update-body">
                  <time dateTime={item.createdAt}>
                    {new Date(item.createdAt).toLocaleDateString("en-PK", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <h3>{item.title}</h3>
                  <p>{item.message}</p>
                </SchoolCard>
              ))}
            </div>
          ) : (
            <p className="no-local-updates">No local test updates yet.</p>
          )}
        </div>
      </Section>
    </>
  );
}
