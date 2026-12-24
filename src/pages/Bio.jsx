import useLang from "../hooks/useLang";
import { bioContent } from "../data/bio";

export default function Bio() {
  const lang = useLang();
  const data = bioContent[lang] ?? bioContent.fr;

  return (
    <article className="bio-page">
      <h2>{data.title}</h2>

      <section>
        <h3>{data.labels.biography}</h3>
        <p>{data.biography}</p>
      </section>

      <section>
        <h3>{data.labels.approach}</h3>
        <p>{data.approach}</p>
      </section>

      <section>
        <h3>{data.labels.axes}</h3>
        <p className="axes">{data.axes}</p>
      </section>

      <section className="positioning">
        <p>
          <em>{data.positioning}</em>
        </p>
      </section>
    </article>
  );
}
