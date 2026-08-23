import { bioFR } from "../data/bio.fr";

export default function Bio() {
  return (
    <article className="bio-page">
      <h2>{bioFR.title}</h2>

      <section>
        <h3>Biographie</h3>
        <p>{bioFR.biography}</p>
      </section>

      <section>
        <h3>Démarche artistique</h3>
        <p>{bioFR.approach}</p>
      </section>

      <section>
        <h3>Axes de recherche</h3>
        <p className="axes">{bioFR.axes}</p>
      </section>

      <section className="positioning">
        <p><em>{bioFR.positioning}</em></p>
      </section>
    </article>
  );
}
