import PageIntro from "../components/common/PageIntro";
import Section from "../components/common/Section";
import NewsCard from "../components/updates/NewsCard";
import { sampleNews } from "../data/news";

export default function UpdatesPage() {
  return <><PageIntro eyebrow="Learning and school life" title="Ideas & inspiration" description="Explore ideas about learning and community." /><Section><div className="news-grid">{sampleNews.map((item) => <NewsCard key={item.id} item={item} />)}</div></Section></>;
}
