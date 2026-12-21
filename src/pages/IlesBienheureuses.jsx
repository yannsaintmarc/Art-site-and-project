import useLang from "../hooks/useLang";

export default function IlesBienheureuses() {
  const lang = useLang();

  return (
    <article>
      <h2>Iles Bienheureuses</h2>
      <p>
        {lang === "en"
          ? "Project page coming soon."
          : "Page du projet à venir."}
      </p>
    </article>
  );
}