import useLang from "../hooks/useLang";

export default function Ecorces() {
  const lang = useLang();

  return (
    <article>
      <h2>Ecorces</h2>
      <p>
        {lang === "en"
          ? "Ecorces"
          : "Barks"}
      </p>
    </article>
  );
}