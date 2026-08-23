import { Link } from "react-router-dom";
import useLang from "../hooks/useLang";

export default function Footer() {
  const lang = useLang();

  return (
    <footer className="site-footer">
      <p>© Yann Saint-Marc</p>

      <p>
        {lang === "en"
          ? "All images © Yann Saint-Marc — No AI training allowed"
          : "Toutes les images © Yann Saint-Marc — Entraînement IA interdit"}
      </p>

      <p>
        <Link to={`/${lang}/Legal`}>
          {lang === "en"
            ? "Legal notice"
            : "Mentions légales"}
        </Link>
      </p>
    </footer>
  );
}
