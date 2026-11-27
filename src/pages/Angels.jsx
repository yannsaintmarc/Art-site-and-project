import { Navigate } from "react-router-dom";
import useLang from "../hooks/useLang";
import {
  angelsIntro,
  angelsSequence,
  angelsResidence,
} from "../data/angels";

import { angelsIntroEN, angelsResidenceEN } from "../data/angels.en";

import ImageSequence from "../components/ImageSequence";

export default function Angels() {
  const lang = useLang();


  // optionnel mais propre : si l'URL n'est ni fr ni en, on renvoie vers fr
  if (lang !== "fr" && lang !== "en") {
    return <Navigate to="/fr/Angels" replace />;
  }

  const introText = lang === "en" ? (angelsIntroEN ?? "") : (angelsIntro ?? "");
  const residenceText =
    lang === "en" ? (angelsResidenceEN ?? "") : (angelsResidence ?? "");

  return (
    <article className="angels-page">
      <blockquote className="opening-quote">
        Le monde est un texte en devenir.
        <br />
        <small>Kenneth White</small>
      </blockquote>

      <section className="angels-text">
        <p>{introText}</p>
      </section>

      <ImageSequence sequence={angelsSequence} lang={lang} />

      <section className="angels-residence">
        <p>{residenceText}</p>
      </section>
    </article>
  );
}
