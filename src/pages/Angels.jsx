import useLang from "../hooks/useLang";
import { angelsContent } from "../data/angels";

import ImageSequence from "../components/ImageSequence";
import TextBlock from "../components/TextBlock";

export default function Angels() {
  const lang = useLang();
  const content = angelsContent[lang] ?? angelsContent.fr;

  return (
    <article className="angels-page">
      <blockquote className="opening-quote">
        {content.quote}
        <br />
        <small>{content.quoteAuthor}</small>
      </blockquote>
      <header className="project-header">
        <h2>{content.title}</h2>
      </header>
      <TextBlock text={content.intro} className="angels-text" />

      <ImageSequence sequence={content.sequence} lang={lang} />

      <TextBlock text={content.residence} className="angels-residence" />
    </article>
  );
}
