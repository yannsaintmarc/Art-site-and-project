export default function ImageBlock({ src, legend, alt, orientation }) {
  return (
    <figure className={`image-block ${orientation}`}>
      <img src={src} alt={alt} loading="lazy" draggable="false" />
      {legend && (
        <figcaption>
          {legend.fr} — {legend.en}
        </figcaption>
      )}
    </figure>
  );
}
