import useLang from "../hooks/useLang";
import { cvContent } from "../data/cv";

export default function CV() {
  const lang = useLang();
  const data = cvContent[lang] ?? cvContent.fr;

  return (
    <article className="works-page">
      <h2>{data.title}</h2>

      <section>
        <h3>{data.labels.birthplace}</h3>
        <p className="cv-text">{data.birthplace}</p>
      </section>

      <section>
        <h3>{data.labels.formation}</h3>
        <p className="cv-text">{data.formation}</p>
      </section>

      <section>
        <h3>{data.labels.projects}</h3>
        <p className="cv-text">{data.projects}</p>
      </section>

      <section>
        <h3>{data.labels.residences}</h3>
        <p className="cv-text">{data.residences}</p>
      </section>

      <section>
        <h3>{data.labels.languages}</h3>
        <p className="cv-text">{data.languages}</p>
      </section>
    </article>
  );
}