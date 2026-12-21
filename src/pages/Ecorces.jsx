import { Navigate } from "react-router-dom";
import useLang from "../hooks/useLang";
import ImageSequence from "../components/ImageSequence";
import TextBlock from "../components/TextBlock";
import { ecorcesContent } from "../data/ecorces";

export default function Ecorces() {
  const lang = useLang();

  // optionnel mais propre : si l'URL n'est ni fr ni en, on renvoie vers fr
  if (lang !== "fr" && lang !== "en") {
    return <Navigate to="/fr/Ecorces" replace />;
  }
  const content = ecorcesContent[lang] ?? ecorcesContent.fr;

    return (
    <article className="project-page ecorces-page">
      <header className="project-header">
        <p className="project-kicker">{content.kicker}</p>
        <h2>{content.title}</h2>
      </header>
      <TextBlock text={content.intro} className="project-intro" />
      <ImageSequence sequence={content.sequence} lang={lang} />
      <TextBlock text={content.residence} className="project-conclusion" />
    </article>
  );
}