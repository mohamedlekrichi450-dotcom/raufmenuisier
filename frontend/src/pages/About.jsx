import { Award, Target, Users, CheckCircle } from 'lucide-react';
import './About.css';

const About = () => {
  const values = [
    {
      icon: <Award size={32} />,
      title: 'Excellence',
      description: 'Nous visons l\'excellence dans chaque intervention pour garantir votre satisfaction.'
    },
    {
      icon: <Target size={32} />,
      title: 'Précision',
      description: 'Chaque projet est exécuté avec précision et attention aux détails.'
    },
    {
      icon: <Users size={32} />,
      title: 'Écoute client',
      description: 'Votre satisfaction est notre priorité. Nous adaptons nos services à vos besoins.'
    }
  ];

  const commitments = [
    'Respect des délais convenus',
    'Sécurité des marchandises',
    'Transparence tarifaire',
    'Disponibilité et réactivité',
    'Professionnalisme constant',
    'Conformité aux normes'
  ];

  return (
    <main className="about-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1>À propos de RAUF Manutention</h1>
          <p className="hero-subtitle">
            Votre partenaire de confiance pour tous vos besoins de manutention
            en Île-de-France
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Notre Histoire</h2>
              <p>
                Fondée en octobre 2022, <strong>RAUF Mubasher</strong> est une
                entreprise spécialisée dans la manutention non portuaire,
                enregistrée au RCS de Pontoise sous le numéro SIRET 947 535 373
                00015.
              </p>
              <p>
                Basée à Goussainville dans le Val-d'Oise, notre entreprise s'est
                rapidement imposée comme un acteur fiable et professionnel dans
                le secteur de la manutention en Île-de-France.
              </p>
              <p>
                Sous la direction de <strong>Monsieur Mubasher Rauf</strong>,
                entrepreneur individuel expérimenté, nous mettons notre
                expertise au service des entreprises et particuliers qui ont
                besoin de services de manutention de qualité.
              </p>
            </div>

            <div className="about-highlight">
              <div className="highlight-box">
                <h3>Notre Mission</h3>
                <p>
                  Fournir des services de manutention professionnels, fiables et
                  adaptés aux besoins spécifiques de chaque client, tout en
                  garantissant la sécurité et l'efficacité.
                </p>
              </div>
              <div className="highlight-box">
                <h3>Notre Vision</h3>
                <p>
                  Devenir le partenaire de référence en manutention dans la
                  région, reconnu pour notre professionnalisme, notre réactivité
                  et la qualité de nos services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section values-section">
        <div className="container">
          <div className="section-title">
            <h2>Nos Valeurs</h2>
            <p>Les principes qui guident notre travail au quotidien</p>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments Section */}
      <section className="section commitments-section">
        <div className="container">
          <div className="commitments-content">
            <div className="commitments-text">
              <h2>Nos Engagements</h2>
              <p>
                Nous nous engageons à respecter les plus hauts standards de
                qualité et de sécurité dans tous nos services de manutention.
              </p>
            </div>
            <div className="commitments-grid">
              {commitments.map((commitment, index) => (
                <div key={index} className="commitment-item">
                  <CheckCircle size={24} />
                  <span>{commitment}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Company Info Section */}
      <section className="section company-info-section">
        <div className="container">
          <div className="company-info-card card">
            <h2>Informations Légales</h2>
            <div className="info-grid">
              <div className="info-item">
                <strong>Raison sociale</strong>
                <span>RAUF MUBASHER</span>
              </div>
              <div className="info-item">
                <strong>Forme juridique</strong>
                <span>Entrepreneur Individuel</span>
              </div>
              <div className="info-item">
                <strong>SIRET</strong>
                <span>947 535 373 00015</span>
              </div>
              <div className="info-item">
                <strong>SIREN</strong>
                <span>947 535 373</span>
              </div>
              <div className="info-item">
                <strong>Code APE</strong>
                <span>5224B - Manutention non portuaire</span>
              </div>
              <div className="info-item">
                <strong>TVA intracommunautaire</strong>
                <span>FR82947535373</span>
              </div>
              <div className="info-item">
                <strong>Greffe</strong>
                <span>RCS Pontoise</span>
              </div>
              <div className="info-item">
                <strong>Date d'immatriculation</strong>
                <span>01/10/2022</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;