import { CheckCircle, HomeIcon, DoorOpen, Hammer, Ruler, Wrench } from 'lucide-react';
import './Services.css';
import { MOCK_SERVICES } from '../utils/mock';

const Services = () => {
  const serviceIcons = {
    1: <HomeIcon size={40} />,
    2: <DoorOpen size={40} />,
    3: <Ruler size={40} />,
    4: <Hammer size={40} />,
    5: <Wrench size={40} />
  };

  return (
    <main className="services-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1>Nos Services de Menuiserie</h1>
          <p className="hero-subtitle">
            Des créations sur mesure pour tous vos projets en Île-de-France
          </p>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="section">
        <div className="container">
          <div className="services-detail-grid">
            {MOCK_SERVICES.map((service) => (
              <div key={service.id} className="service-detail-card card">
                <div className="service-detail-icon">
                  {serviceIcons[service.id]}
                </div>
                <h3>{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.details.map((detail, index) => (
                    <li key={index}>
                      <CheckCircle size={20} />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Section */}
      <section className="section coverage-section">
        <div className="container">
          <div className="coverage-content">
            <div className="coverage-text">
              <h2>Zone d'intervention</h2>
              <p>
                Basé à Goussainville (95190), nous intervenons dans tout le
                Val-d'Oise et l'Île-de-France pour vos projets de menuiserie.
              </p>
              <ul className="coverage-list">
                <li><CheckCircle size={20} /> Val-d'Oise (95)</li>
                <li><CheckCircle size={20} /> Seine-Saint-Denis (93)</li>
                <li><CheckCircle size={20} /> Paris et petite couronne</li>
                <li><CheckCircle size={20} /> Île-de-France complète</li>
              </ul>
            </div>
            <div className="coverage-cta">
              <div className="cta-box">
                <h3>Besoin d'un devis ?</h3>
                <p>
                  Contactez-nous pour obtenir une estimation gratuite et
                  personnalisée pour votre projet de menuiserie.
                </p>
                <a href="/contact" className="btn-primary">
                  Demander un devis
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;