import { Navigate } from "react-router-dom";
import useLang from "../hooks/useLang";
import { worksContent } from "../data/works";

export default function Works() {
  const lang = useLang();

  // optionnel : garde-fou si quelqu’un tape /xx/Works
  if (lang !== "fr" && lang !== "en") {
    return <Navigate to="/fr/Works" replace />;
  }

  const data = worksContent[lang] ?? worksContent.fr;

  return (
    <article className="works-page">
      <h2>{data.title}</h2>

      {/* Travaux antérieurs */}
      <section>
        <h3>{data.labels.works}</h3>

        {data.works.map((work, index) => (
          <div key={index} className="work-item">
            <h4>{work.title}</h4>
            <p>{work.description}</p>
          </div>
        ))}
      </section>

      {/* CV */}
      <section>
        <h3>{data.labels.cv}</h3>

        <h4>{data.labels.formation}</h4>
        <p>{data.cv.formation}</p>

        <h4>{data.labels.projects}</h4>
        <p>{data.cv.projects}</p>

        <h4>{data.labels.residences}</h4>
        <p>{data.cv.residences}</p>

        <h4>{data.labels.languages}</h4>
        <p className="languages">{data.cv.languages}</p>
      </section>

      {/* Ressources */}
      <section>
        <h3>{data.labels.resources}</h3>
        <ul>
          <li>{data.resources.pdf}</li>
          <li>{data.resources.wordpress}</li>
        </ul>
      </section>
    </article>
  );
}
