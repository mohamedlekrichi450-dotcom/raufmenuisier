import './Legal.css';

const Legal = () => {
  return (
    <main className="legal-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1>Mentions Légales</h1>
        </div>
      </section>

      {/* Legal Content */}
      <section className="section">
        <div className="container">
          <div className="legal-content">
            {/* Company Info */}
            <div className="legal-section">
              <h2>1. Informations sur l'artisan</h2>
              <div className="legal-info-grid">
                <div className="legal-info-item">
                  <strong>Artisan :</strong>
                  <span>Monsieur Mubasher Rauf</span>
                </div>
                <div className="legal-info-item">
                  <strong>Activité :</strong>
                  <span>Menuiserie artisanale sur mesure</span>
                </div>
                <div className="legal-info-item">
                  <strong>Statut :</strong>
                  <span>Artisan menuisier indépendant</span>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="legal-section">
              <h2>2. Coordonnées</h2>
              <div className="legal-info-grid">
                <div className="legal-info-item">
                  <strong>Atelier :</strong>
                  <span>
                    46 Avenue de la Renaissance
                    <br />
                    95190 Goussainville
                    <br />
                    France
                  </span>
                </div>
                <div className="legal-info-item">
                  <strong>Téléphone :</strong>
                  <span>07 68 68 34 02</span>
                </div>
                <div className="legal-info-item">
                  <strong>Email :</strong>
                  <span>rauf.mubasher@gmail.com</span>
                </div>
              </div>
            </div>

            {/* Director */}
            <div className="legal-section">
              <h2>3. Responsable de la publication</h2>
              <p>
                Le responsable de la publication du site est{' '}
                <strong>Monsieur Mubasher Rauf</strong>, artisan menuisier.
              </p>
            </div>

            {/* Hosting */}
            <div className="legal-section">
              <h2>4. Hébergement</h2>
              <p>
                Ce site est hébergé par un prestataire d'hébergement professionnel.
              </p>
              <p className="legal-note">
                Pour toute question concernant l'hébergement, veuillez nous
                contacter aux coordonnées indiquées ci-dessus.
              </p>
            </div>

            {/* Intellectual Property */}
            <div className="legal-section">
              <h2>5. Propriété intellectuelle</h2>
              <p>
                L'ensemble du contenu de ce site (textes, images, logos,
                graphismes) est la propriété exclusive de RAUF Menuiserie ou fait
                l'objet d'une autorisation d'utilisation.
              </p>
              <p>
                Toute reproduction, distribution, modification, adaptation,
                retransmission ou publication de ces différents éléments est
                strictement interdite sans l'accord exprès par écrit de RAUF
                Menuiserie.
              </p>
            </div>

            {/* Personal Data */}
            <div className="legal-section">
              <h2>6. Protection des données personnelles</h2>
              <p>
                Conformément au Règlement Général sur la Protection des Données
                (RGPD), vous disposez d'un droit d'accès, de rectification, de
                suppression et d'opposition aux données vous concernant.
              </p>
              <p>
                Les informations recueillies via le formulaire de contact sont
                destinées à RAUF Menuiserie pour le traitement de votre demande
                de devis.
              </p>
              <p>
                Pour exercer vos droits, vous pouvez nous contacter :
              </p>
              <ul>
                <li>Par email : rauf.mubasher@gmail.com</li>
                <li>Par téléphone : 07 68 68 34 02</li>
                <li>
                  Par courrier : 46 Avenue de la Renaissance, 95190
                  Goussainville
                </li>
              </ul>
            </div>

            {/* Cookies */}
            <div className="legal-section">
              <h2>7. Cookies</h2>
              <p>
                Ce site n'utilise pas de cookies de suivi ou de cookies
                publicitaires. Seuls des cookies techniques nécessaires au bon
                fonctionnement du site peuvent être utilisés.
              </p>
            </div>

            {/* Applicable Law */}
            <div className="legal-section">
              <h2>8. Droit applicable</h2>
              <p>
                Les présentes mentions légales sont soumises au droit français.
                En cas de litige, les tribunaux français seront seuls compétents.
              </p>
            </div>

            {/* Last Update */}
            <div className="legal-section">
              <p className="legal-update">
                Dernière mise à jour : Janvier 2025
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Legal;