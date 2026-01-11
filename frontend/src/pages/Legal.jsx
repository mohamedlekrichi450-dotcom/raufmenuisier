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
              <h2>1. Informations légales</h2>
              <div className="legal-info-grid">
                <div className="legal-info-item">
                  <strong>Raison sociale :</strong>
                  <span>RAUF MUBASHER</span>
                </div>
                <div className="legal-info-item">
                  <strong>Forme juridique :</strong>
                  <span>Entrepreneur Individuel</span>
                </div>
                <div className="legal-info-item">
                  <strong>SIRET :</strong>
                  <span>947 535 373 00015</span>
                </div>
                <div className="legal-info-item">
                  <strong>SIREN :</strong>
                  <span>947 535 373</span>
                </div>
                <div className="legal-info-item">
                  <strong>Numéro de TVA intracommunautaire :</strong>
                  <span>FR82947535373</span>
                </div>
                <div className="legal-info-item">
                  <strong>Code NAF/APE :</strong>
                  <span>5224B - Manutention non portuaire</span>
                </div>
                <div className="legal-info-item">
                  <strong>Greffe :</strong>
                  <span>RCS Pontoise</span>
                </div>
                <div className="legal-info-item">
                  <strong>Date d'immatriculation :</strong>
                  <span>01 octobre 2022</span>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="legal-section">
              <h2>2. Coordonnées</h2>
              <div className="legal-info-grid">
                <div className="legal-info-item">
                  <strong>Siège social :</strong>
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
                <strong>Monsieur Mubasher Rauf</strong>, entrepreneur individuel.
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
                graphismes) est la propriété exclusive de RAUF MUBASHER ou fait
                l'objet d'une autorisation d'utilisation.
              </p>
              <p>
                Toute reproduction, distribution, modification, adaptation,
                retransmission ou publication de ces différents éléments est
                strictement interdite sans l'accord exprès par écrit de RAUF
                MUBASHER.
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
                destinées à RAUF MUBASHER pour le traitement de votre demande.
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