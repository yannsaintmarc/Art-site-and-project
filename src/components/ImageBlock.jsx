export default function ImageBlock({ src, legend, alt, orientation, lang, onOpen }) {
  const legendText =
    typeof legend === "string" ? legend : legend?.[lang] ?? legend?.fr;
  const altText = typeof alt === "string" ? alt : alt?.[lang] ?? alt?.fr ?? "";
  const openLabel = lang === "en" ? "Enlarge image" : "Agrandir l’image";

  return (
    <figure className={`image-block ${orientation}`}>
      <button
        className="image-trigger"
        type="button"
        onClick={onOpen}
        aria-label={`${openLabel}${legendText ? ` : ${legendText}` : ""}`}
      >
        <img src={src} alt={altText} loading="lazy" draggable="false" />
      </button>
      {legendText && (
        <figcaption>{legendText}</figcaption>
      )}
    </figure>
  );
}
