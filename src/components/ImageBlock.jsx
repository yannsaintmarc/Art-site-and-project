export default function ImageBlock({ src, legend, alt, orientation, lang, onOpen }) {
  const legendText =
    typeof legend === "string" ? legend : legend?.[lang] ?? legend?.fr;

  return (
    <figure className={`image-block ${orientation}`}>
      <button
        className="image-trigger"
        type="button"
        onClick={onOpen}
        aria-label={`Agrandir l’image${legendText ? ` : ${legendText}` : ""}`}
      >
        <img src={src} alt={alt} loading="lazy" draggable="false" />
      </button>
      {legendText && (
        <figcaption>{legendText}</figcaption>
      )}
    </figure>
  );
}
