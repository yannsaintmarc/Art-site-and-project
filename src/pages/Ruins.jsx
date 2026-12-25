import useLang from "../hooks/useLang";
import { ruinsContent } from "../data/ruins/";

import ImageSequence from "../components/ImageSequence";
import TextBlock from "../components/TextBlock";

export default function Ruins() {
  const lang = useLang();
  const content = ruinsContent[lang] ?? ruinsContent.fr;

  return (
    <article className="ruins-page">
      <header className="project-header">
        <h2>{content.title}</h2>
      </header>
      <TextBlock text={content.intro} className="ruins-text" />

      <ImageSequence sequence={content.sequence} lang={lang} />

      <TextBlock text={content.residence} className="ruins-residence" />
    </article>
  );
}
