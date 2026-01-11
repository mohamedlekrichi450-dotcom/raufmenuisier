import { Award, Target, Users, CheckCircle } from 'lucide-react';
import './About.css';

const About = () => {
  const values = [
    {
      icon: <Award size={32} />,
      title: 'Excellence artisanale',
      description: 'Un savoir-faire transmis et perfectionné depuis plus de 15 ans dans la menuiserie traditionnelle et moderne.'
    },
    {
      icon: <Target size={32} />,
      title: 'Précision et qualité',
      description: 'Chaque projet est réalisé avec la plus grande précision, des finitions soignées et des matériaux de qualité.'
    },
    {
      icon: <Users size={32} />,
      title: 'Écoute et conseil',
      description: 'Un accompagnement personnalisé de A à Z pour transformer vos idées en réalité avec des conseils d\'expert.'
    }
  ];

  const commitments = [
    'Respect des délais convenus',
    'Travail soigné et finitions parfaites',
    'Transparence tarifaire',
    'Matériaux de qualité',
    'Garantie sur tous les travaux',
    'Conseils personnalisés'
  ];

  return (
    <main className="about-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1>À propos de RAUF Menuiserie</h1>
          <p className="hero-subtitle">
            Artisan menuisier passionné au service de vos projets en Île-de-France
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
                <strong>Monsieur Mubasher Rauf</strong> est un artisan menuisier
                passionné avec plus de 15 ans d'expérience dans le domaine de
                la menuiserie traditionnelle et moderne.
              </p>
              <p>
                Basé à Goussainville dans le Val-d'Oise, notre atelier se
                spécialise dans la création de meubles sur mesure, l'agencement
                intérieur et la rénovation de boiseries.
              </p>
              <p>
                Chaque projet est unique et fait l'objet d'une attention
                particulière. De la conception à la réalisation, nous
                accompagnons nos clients pour transformer leurs idées en
                créations durables et esthétiques.
              </p>
            </div>

            <div className="about-highlight">
              <div className="highlight-box">
                <h3>Notre Mission</h3>
                <p>
                  Créer des pièces uniques et sur mesure qui allient
                  fonctionnalité, esthétique et durabilité, tout en respectant
                  le savoir-faire artisanal traditionnel.
                </p>
              </div>
              <div className="highlight-box">
                <h3>Notre Vision</h3>
                <p>
                  Être reconnu comme l'artisan menuisier de référence dans la
                  région pour la qualité de nos réalisations et notre approche
                  personnalisée.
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
                qualité et de finition dans tous nos projets de menuiserie.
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
            <h2>Informations Entreprise</h2>
            <div className="info-grid">
              <div className="info-item">
                <strong>Artisan</strong>
                <span>Monsieur Mubasher Rauf</span>
              </div>
              <div className="info-item">
                <strong>Spécialité</strong>
                <span>Menuiserie sur mesure</span>
              </div>
              <div className="info-item">
                <strong>Expérience</strong>
                <span>Plus de 15 ans</span>
              </div>
              <div className="info-item">
                <strong>Localisation</strong>
                <span>Goussainville (95190)</span>
              </div>
              <div className="info-item">
                <strong>Zone d'intervention</strong>
                <span>Val-d'Oise et Île-de-France</span>
              </div>
              <div className="info-item">
                <strong>Services</strong>
                <span>Cuisine, agencement, portes, parquets, rénovation</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;