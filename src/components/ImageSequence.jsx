import ImageBlock from "./ImageBlock";

export default function ImageSequence({ sequence }) {
  return (
    <section className="image-sequence">
      {sequence.map((item) => (
        <ImageBlock
          key={item.id}
          src={item.src}
          legend={item.legend}
          alt={item.alt}
          orientation={item.orientation}
        />
      ))}
    </section>
  );
}
