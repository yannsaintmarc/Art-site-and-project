import useLang from "../hooks/useLang";
import { ilesContent } from "../data/ilesbienheureuses";

import ImageSequence from "../components/ImageSequence";
import TextBlock from "../components/TextBlock";

export default function IlesBienheureuses() {
  const lang = useLang();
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