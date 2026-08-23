import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import useLang from "../hooks/useLang";

export default function Header() {
  const lang = useLang("fr");
  const { pathname, search, hash } = useLocation();
  const [open, setOpen] = useState(false);

  const switchTo = (targetLang) => {
    const nextPath = pathname.match(/^\/(fr|en)(?=\/|$)/)
      ? pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${targetLang}`)
      : `/${targetLang}${pathname.startsWith("/") ? "" : "/"}${pathname}`;

    return `${nextPath}${search}${hash}`;
  };

  // ferme le menu quand on change de page
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <h1 className="site-title">Yann Saint-Marc</h1>

        <button
          className="burger"
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="burger-lines" aria-hidden="true" />
        </button>

        <nav className={`site-nav ${open ? "is-open" : ""}`}>
          <Link to={`/${lang}/Bio`}>Bio</Link>
          <Link to={`/${lang}/Angels`}>Angels</Link>
          <Link to={`/${lang}/Works`}>Travaux &amp; CV</Link>
          <Link to={`/${lang}/Legal`}>{lang === "en" ? "Legal" : "Mentions"}</Link>

          <span className="lang-switch">
            <Link to={switchTo("fr")} aria-current={lang === "fr" ? "page" : undefined}>
              FR
            </Link>
            {" / "}
            <Link to={switchTo("en")} aria-current={lang === "en" ? "page" : undefined}>
              EN
            </Link>
          </span>
        </nav>
      </div>
    </header>
  );
}
