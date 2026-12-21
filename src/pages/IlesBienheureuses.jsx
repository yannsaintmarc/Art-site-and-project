import { Navigate } from "react-router-dom";
import useLang from "../hooks/useLang";
import ImageSequence from "../components/ImageSequence";
import TextBlock from "../components/TextBlock";
import { ilesContent } from "../data/IlesBienheureuses";

export default function IlesBienheureuses() {
  const lang = useLang();

  // optionnel mais propre : si l'URL n'est ni fr ni en, on renvoie vers fr
  if (lang !== "fr" && lang !== "en") {
    return <Navigate to="/fr/IlesBienheureuses" replace />;
  }
  const content = ilesContent[lang] ?? ilesContent.fr;

    return (
    <article className="project-page iles-page">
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