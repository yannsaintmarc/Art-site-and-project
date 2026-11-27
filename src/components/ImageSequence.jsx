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

  return (
    <>
      <section className="image-sequence image-grid" aria-label="Galerie d’images">
        {sequence.map((item, index) => (
          <ImageBlock key={item.id} src={item.src} legend={item.legend} alt={item.alt} orientation={item.orientation} lang={lang} onOpen={() => setActiveIndex(index)} />
        ))}
      </section>

      {activeItem && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image agrandie">
          <button className="lightbox-backdrop" type="button" onClick={() => setActiveIndex(null)} aria-label="Fermer la galerie" />
          <div className="lightbox-content">
            <img src={activeItem.src} alt={activeItem.alt} draggable="false" />
            {activeLegend && <p>{activeLegend}</p>}
            <div className="lightbox-controls">
              <button type="button" onClick={() => setActiveIndex((activeIndex - 1 + sequence.length) % sequence.length)}>Précédente</button>
              <button type="button" onClick={() => setActiveIndex(null)}>Fermer</button>
              <button type="button" onClick={() => setActiveIndex((activeIndex + 1) % sequence.length)}>Suivante</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
