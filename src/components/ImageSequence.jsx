
import ImageBlock from "./ImageBlock";
import useRandomImage from "../hooks/useRandomImage";
import { useCallback, useEffect, useMemo, useState } from "react";

export default function ImageSequence({
  sequence = [],
  lang = "fr",
  mode = "gallery",
}) {
  const [activeItemId, setActiveItemId] = useState(null);
  const randomImage = useRandomImage(sequence);

  const activeItem =
    activeItemId === null
      ? null
      : sequence.find((item) => item.id === activeItemId) ?? null;

  const galleryItems = sequence.filter((item) => item.isCover !== false);

  const activeSequence = useMemo(() => {
    if (!activeItem) return [];

    if (activeItem.series === null) {
      return [activeItem];
    }

    if (activeItem.series === undefined) {
      return sequence;
    }

    return sequence.filter(
      (item) => item.series === activeItem.series
    );
  }, [activeItem, sequence]);

  const activeIndex = activeSequence.findIndex(
    (item) => item.id === activeItemId
  );

  const navigate = useCallback(
  (direction) => {
    if (activeSequence.length < 2 || activeIndex < 0) return;

    const nextIndex =
      (activeIndex + direction + activeSequence.length) %
      activeSequence.length;

    setActiveItemId(activeSequence[nextIndex].id);
  },
  [activeSequence, activeIndex]
);

  useEffect(() => {
    if (activeItemId === null || mode !== "gallery") return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveItemId(null);
      }

      if (event.key === "ArrowLeft") {
        navigate(-1);
      }

      if (event.key === "ArrowRight") {
        navigate(1);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeItemId, activeIndex, activeSequence, mode, navigate]);

  if (mode === "random") {
    if (!randomImage) return null;

    const altText =
      typeof randomImage.alt === "string"
        ? randomImage.alt
        : randomImage.alt?.[lang] ?? randomImage.alt?.fr ?? "";

    return (
      <section className="image-sequence image-random">
        <img src={randomImage.src} alt={altText} draggable="false" />
      </section>
    );
  }

  const activeLegend =
    typeof activeItem?.legend === "string"
      ? activeItem.legend
      : activeItem?.legend?.[lang] ?? activeItem?.legend?.fr;

  const activeAlt =
    typeof activeItem?.alt === "string"
      ? activeItem.alt
      : activeItem?.alt?.[lang] ?? activeItem?.alt?.fr ?? "";

  const labels =
    lang === "en"
      ? {
          gallery: "Image gallery",
          dialog: "Enlarged image",
          close: "Close",
          previous: "Previous",
          next: "Next",
        }
      : {
          gallery: "Galerie d’images",
          dialog: "Image agrandie",
          close: "Fermer",
          previous: "Précédente",
          next: "Suivante",
        };

  return (
    <>
      <section
        className="image-sequence image-grid"
        aria-label={labels.gallery}
      >
        {galleryItems.map((item) => (
          <ImageBlock
            key={item.id}
            src={item.src}
            legend={item.legend}
            alt={item.alt}
            orientation={item.orientation}
            lang={lang}
            onOpen={() => setActiveItemId(item.id)}
          />
        ))}
      </section>

      {activeItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={labels.dialog}
        >
          <button
            className="lightbox-backdrop"
            type="button"
            onClick={() => setActiveItemId(null)}
            aria-label={labels.close}
          />

          <div className="lightbox-content">
            <img src={activeItem.src} alt={activeAlt} draggable="false" />

            {activeLegend && <p>{activeLegend}</p>}

            <div className="lightbox-controls">
              {activeSequence.length > 1 && (
                <button type="button" onClick={() => navigate(-1)}>
                  {labels.previous}
                </button>
              )}

              <button
                type="button"
                onClick={() => setActiveItemId(null)}
              >
                {labels.close}
              </button>

              {activeSequence.length > 1 && (
                <button type="button" onClick={() => navigate(1)}>
                  {labels.next}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
