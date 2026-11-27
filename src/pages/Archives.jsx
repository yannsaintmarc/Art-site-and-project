import useLang from "../hooks/useLang";
import { archivesContent } from "../data/archives";

export default function Archives() {
  const lang = useLang();
  const data = archivesContent[lang] ?? archivesContent.fr;

  return (
    <article className="works-page">
      <h2>{data.title}</h2>

      <section>
        <h3>{data.labels.works}</h3>

        {data.works.map((work) => (
          <div key={work.title} className="work-item">
            <h4>{work.title}</h4>
            <p>{work.description}</p>
          </div>
        ))}
      </section>

      <section>
        <h3>{data.labels.resources}</h3>
        <ul>
          {data.resources.map((resource) => (
            <li key={resource}>{resource}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}