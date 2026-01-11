import { Link } from 'react-router-dom';
import { ArrowRight, Package, TruckIcon, Clock, Shield, Users, Star } from 'lucide-react';
import './Home.css';
import { MOCK_TESTIMONIALS } from '../utils/mock';

const Home = () => {
  const services = [
    {
      icon: <Package size={32} />,
      title: 'Manutention manuelle',
      description: 'Chargement et déchargement de marchandises avec soin et professionnalisme.'
    },
    {
      icon: <TruckIcon size={32} />,
      title: 'Logistique',
      description: 'Préparation et organisation optimale de vos flux logistiques.'
    },
    {
      icon: <Clock size={32} />,
      title: 'Intervention rapide',
      description: 'Disponibilité et réactivité pour répondre à vos urgences.'
    }
  ];

  const stats = [
    { number: '3+', label: 'Années d\'expérience' },
    { number: '100%', label: 'Satisfaction client' },
    { number: '24/7', label: 'Disponibilité' },
    { number: '100+', label: 'Projets réalisés' }
  ];

  return (
    <main className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <img
            src="https://images.unsplash.com/photo-1740914994657-f1cdffdc418e"
            alt="Entrepôt professionnel"
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Expert en Manutention
              <span className="hero-highlight"> en Île-de-France</span>
            </h1>
            <p className="hero-description">
              RAUF Mubasher vous accompagne dans tous vos besoins de manutention
              avec professionnalisme, fiabilité et rapidité d'intervention.
            </p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn-primary">
                Demander un devis
                <ArrowRight size={20} />
              </Link>
              <Link to="/services" className="btn-secondary">
                Nos services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services-home">
        <div className="container">
          <div className="section-title">
            <h2>Nos Services</h2>
            <p>Des solutions de manutention adaptées à vos besoins</p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
          <div className="services-cta">
            <Link to="/services" className="btn-primary">
              Voir tous les services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-us">
        <div className="container">
          <div className="section-title">
            <h2>Pourquoi nous choisir ?</h2>
            <p>L'excellence au service de vos besoins</p>
          </div>
          <div className="why-grid">
            <div className="why-card">
              <Shield size={40} />
              <h3>Fiabilité</h3>
              <p>
                Respect des délais et des engagements. Votre satisfaction est
                notre priorité absolue.
              </p>
            </div>
            <div className="why-card">
              <Users size={40} />
              <h3>Professionnalisme</h3>
              <p>
                Équipe qualifiée et expérimentée dans tous les types de
                manutention.
              </p>
            </div>
            <div className="why-card">
              <Clock size={40} />
              <h3>Réactivité</h3>
              <p>
                Disponibilité et rapidité d'intervention pour répondre à vos
                urgences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section testimonials">
        <div className="container">
          <div className="section-title">
            <h2>Témoignages Clients</h2>
            <p>Ce que nos clients disent de nous</p>
          </div>
          <div className="testimonials-grid">
            {MOCK_TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card card">
                <div className="testimonial-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill="#FFB800" color="#FFB800" />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.company}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Prêt à démarrer votre projet ?</h2>
            <p>
              Contactez-nous dès aujourd'hui pour un devis gratuit et personnalisé
            </p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn-primary">
                Demander un devis gratuit
                <ArrowRight size={20} />
              </Link>
              <a href="tel:0768683402" className="btn-secondary">
                Appelez-nous : 07 68 68 34 02
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;