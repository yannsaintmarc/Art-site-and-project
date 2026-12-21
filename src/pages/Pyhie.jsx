import { Navigate } from "react-router-dom";
import useLang from "../hooks/useLang";
import ImageSequence from "../components/ImageSequence";
import TextBlock from "../components/TextBlock";
import { pythieContent } from "../data/pythie";

export default function Pythie() {
  const lang = useLang();
  const content = pythieContent[lang] ?? pythieContent.fr;

  return (
    <article className="project-page pythie-page">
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
