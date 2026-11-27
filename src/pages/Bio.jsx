import { Navigate } from "react-router-dom";
import useLang from "../hooks/useLang";
import { bioFR } from "../data/bio.fr";
import { bioEN } from "../data/bio.en";

export default function Bio() {
  const lang = useLang();

  // optionnel : garde-fou
  if (lang !== "fr" && lang !== "en") {
    return <Navigate to="/fr/Bio" replace />;
  }

  const data = lang === "en" ? bioEN : bioFR;

  return (
    <article className="bio-page">
      <h2>{data.title}</h2>

      <section>
        <h3>{lang === "en" ? "Biography" : "Biographie"}</h3>
        <p>{data.biography}</p>
      </section>

      <section>
        <h3>{lang === "en" ? "Artistic approach" : "Démarche artistique"}</h3>
        <p>{data.approach}</p>
      </section>

      <section>
        <h3>{lang === "en" ? "Research axes" : "Axes de recherche"}</h3>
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
