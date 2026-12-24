import useLang from "../hooks/useLang";

export default function Legal() {
  const lang = useLang();

  return (
    <article className="legal-page">
      {lang === "en" ? (
        <>
          <h2>Legal notice</h2>

          <h3>Website publisher</h3>
          <p>
            Yann Saint-Marc<br />
            Visual artist<br />
            Saint-Martin-des-Champs, France
          </p>

          <p>
            Contact: <a href="yann.saintmarc@gmail.com">yann.saintmarc@gmail.com</a>
          </p>

          <h3>Intellectual property</h3>
          <p>
            All content on this website (texts, photographs, images, artworks,
            graphics) is protected by copyright and remains the exclusive
            property of Yann Saint-Marc, unless otherwise stated.
          </p>
          <p>
            Any reproduction, distribution, modification, or use without prior
            written permission is strictly prohibited.
          </p>
          <p>
            <strong>
              Any use of the works presented on this website for the purpose of
              training or feeding artificial intelligence systems is strictly
              prohibited.
            </strong>
          </p>

          <h3>Personal data</h3>
          <p>
            This website does not collect personal data for commercial or
            advertising purposes.
          </p>

          <h3>Cookies</h3>
          <p>This website does not use tracking or analytics cookies.</p>
        </>
      ) : (
        <>
          <h2>Mentions légales</h2>

          <h3>Éditeur du site</h3>
          <p>
            Yann Saint-Marc<br />
            Artiste plasticien<br />
            Saint-Martin-des-Champs,France
          </p>

          <p>
            Contact : <a href="mailto:yann.saintmarc@gmail.com">yann.saintmarc@gmail.com</a>
          </p>

          <h3>Propriété intellectuelle</h3>
          <p>
            L’ensemble des contenus présents sur ce site est protégé par le
            droit d’auteur et demeure la propriété exclusive de Yann Saint-Marc.
          </p>
          <p>
            Toute reproduction ou utilisation sans autorisation écrite préalable
            est strictement interdite.
          </p>
          <p>
            <strong>
              Toute utilisation des œuvres à des fins d’entraînement de systèmes
              d’intelligence artificielle est formellement interdite.
            </strong>
          </p>

          <h3>Données personnelles</h3>
          <p>
            Ce site ne collecte aucune donnée personnelle à des fins
            commerciales.
          </p>

          <h3>Cookies</h3>
          <p>Ce site n’utilise aucun cookie de suivi ou de mesure d’audience.</p>
        </>
      )}
    </article>
  );
}
