import ImageBlock from "./ImageBlock";
import { useEffect, useState } from "react";

export default function ImageSequence({ sequence, lang = "fr" }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const activeItem = activeIndex === null ? null : sequence[activeIndex];

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowLeft") setActiveIndex((index) => (index - 1 + sequence.length) % sequence.length);
      if (event.key === "ArrowRight") setActiveIndex((index) => (index + 1) % sequence.length);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, sequence.length]);

  const activeLegend =
    typeof activeItem?.legend === "string"
      ? activeItem.legend
      : activeItem?.legend?.[lang] ?? activeItem?.legend?.fr;
  const activeAlt =
    typeof activeItem?.alt === "string"
      ? activeItem.alt
      : activeItem?.alt?.[lang] ?? activeItem?.alt?.fr ?? "";
  const labels = lang === "en"
    ? { gallery: "Image gallery", dialog: "Enlarged image", close: "Close", previous: "Previous", next: "Next" }
    : { gallery: "Galerie d’images", dialog: "Image agrandie", close: "Fermer", previous: "Précédente", next: "Suivante" };

  return (
    <>
      <section className="image-sequence image-grid" aria-label={labels.gallery}>
        {sequence.map((item, index) => (
          <ImageBlock key={item.id} src={item.src} legend={item.legend} alt={item.alt} orientation={item.orientation} lang={lang} onOpen={() => setActiveIndex(index)} />
        ))}
      </section>

      {activeItem && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={labels.dialog}>
          <button className="lightbox-backdrop" type="button" onClick={() => setActiveIndex(null)} aria-label={labels.close} />
          <div className="lightbox-content">
            <img src={activeItem.src} alt={activeAlt} draggable="false" />
            {activeLegend && <p>{activeLegend}</p>}
            <div className="lightbox-controls">
              <button type="button" onClick={() => setActiveIndex((activeIndex - 1 + sequence.length) % sequence.length)}>{labels.previous}</button>
              <button type="button" onClick={() => setActiveIndex(null)}>{labels.close}</button>
              <button type="button" onClick={() => setActiveIndex((activeIndex + 1) % sequence.length)}>{labels.next}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
