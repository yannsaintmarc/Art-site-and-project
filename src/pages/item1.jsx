import useLang from "../hooks/useLang";

export default function Item1() {
  const lang = useLang();

  return (
    <article>
      <h2>Item 1</h2>
      <p>
        {lang === "en"
          ? "Project page coming soon."
          : "Page du projet à venir."}
      </p>
    </article>
  );
}