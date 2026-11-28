
import ImageSequence from "../components/ImageSequence";
import { homeImages } from "../data/dataImages";
import useLang from "../hooks/useLang";

export default function Home() {
  const lang = useLang("fr");

  return (
    <div className="landing">
      <ImageSequence
        sequence={homeImages}
        mode="random"
        lang={lang}
      />
    </div>
  );
}
