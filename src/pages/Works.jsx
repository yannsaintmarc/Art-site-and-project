import { Navigate } from "react-router-dom";
import useLang from "../hooks/useLang";
import { worksFR } from "../data/works.fr";
import { worksEN } from "../data/works.en";

export default function Works() {
  const lang = useLang();

  // optionnel : garde-fou si quelqu’un tape /xx/Works
  if (lang !== "fr" && lang !== "en") {
    return <Navigate to="/fr/Works" replace />;
  }

  const data = lang === "en" ? worksEN : worksFR;

  return (
    <article className="works-page">
      <h2>{data.title}</h2>

      {/* Travaux antérieurs */}
      <section>
        <h3>{lang === "en" ? "Previous works" : "Travaux antérieurs"}</h3>

        {data.works.map((work, index) => (
          <div key={index} className="work-item">
            <h4>{work.title}</h4>
            <p>{work.description}</p>
          </div>
        ))}
      </section>

      {/* CV */}
      <section>
        <h3>Curriculum Vitae</h3>

        <h4>{lang === "en" ? "Education" : "Formation"}</h4>
        <p>{data.cv.formation}</p>

        <h4>{lang === "en" ? "Projects" : "Projets"}</h4>
        <p>{data.cv.projects}</p>

        <h4>{lang === "en" ? "Residencies & research" : "Résidences & recherches"}</h4>
        <p>{data.cv.residences}</p>

        <h4>{lang === "en" ? "Languages" : "Langues"}</h4>
        <p className="languages">{data.cv.languages}</p>
      </section>

      {/* Ressources */}
      <section>
        <h3>{lang === "en" ? "Resources" : "Ressources"}</h3>
        <ul>
          <li>{data.resources.pdf}</li>
          <li>{data.resources.wordpress}</li>
        </ul>
      </section>
    </article>
  );
}
