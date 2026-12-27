
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import useLang from "../hooks/useLang";

export default function Header() {
  const lang = useLang("fr");
  const { pathname, search, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const [worksOpen, setWorksOpen] = useState(false);

  const switchTo = (targetLang) => {
    const nextPath = pathname.match(/^\/(fr|en)(?=\/|$)/)
      ? pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${targetLang}`)
      : `/${targetLang}${pathname.startsWith("/") ? "" : "/"}${pathname}`;

    return `${nextPath}${search}${hash}`;
  };

  const closeMenu = () => {
    setOpen(false);
    setWorksOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <h1 className="site-title"><Link to={`/${lang}`}>Yann Saint-Marc</Link></h1>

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
          <Link to={`/${lang}/Bio`} onClick={closeMenu}>
            BIO
          </Link>

          <div className="nav-dropdown">
            <button
              type="button"
              className="nav-dropdown-toggle"
              aria-expanded={worksOpen}
              onClick={() => setWorksOpen((v) => !v)}
            >
              TRAVAUX
            </button>

            <div className={`nav-dropdown-menu ${worksOpen ? "is-open" : ""}`}>
              <Link to={`/${lang}/Angels`} onClick={closeMenu}>
                Angels
              </Link>
              <Link to={`/${lang}/Ruines`} onClick={closeMenu}>
                Ruines
              </Link>
              <Link to={`/${lang}/Pythie`} onClick={closeMenu}>
                Pythie
              </Link>
              <Link to={`/${lang}/Ecorces`} onClick={closeMenu}>
                Ecorces
              </Link>
              {/*<Link to={`/${lang}/IlesBienheureuses`} onClick={closeMenu}>
                Iles Bienheureuses
              </Link>*/}
            </div>
          </div>

          <Link to={`/${lang}/Archives`} onClick={closeMenu}>
            ARCHIVES
          </Link>

          <Link to={`/${lang}/CV`} onClick={closeMenu}>
            CV
          </Link>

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
