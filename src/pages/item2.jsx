import useLang from "../hooks/useLang";

export default function Item2() {
  const lang = useLang();

  return (
    <article>
      <h2>Item 2</h2>
      <p>
        {lang === "en"
          ? "Project page coming soon."
          : "Page du projet à venir."}
      </p>
    </article>
  );
}