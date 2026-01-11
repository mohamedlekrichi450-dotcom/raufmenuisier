import { Link } from 'react-router-dom';
import { ArrowRight, Hammer, HomeIcon, DoorOpen, Ruler, Users, Star } from 'lucide-react';
import './Home.css';
import { useState, useEffect } from 'react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loadingTestimonials, setLoadingTestimonials] = useState(true);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const response = await fetch(`${API}/testimonials`);
      if (response.ok) {
        const data = await response.json();
        setTestimonials(data);
      } else {
        console.error('Erreur lors du chargement des témoignages');
      }
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoadingTestimonials(false);
    }
  };
  const services = [
    {
      icon: <HomeIcon size={32} />,
      title: 'Cuisine sur mesure',
      description: 'Conception et réalisation de cuisines entièrement personnalisées adaptées à vos besoins.'
    },
    {
      icon: <DoorOpen size={32} />,
      title: 'Agencement intérieur',
      description: 'Dressing, bibliothèque, rangements optimisés pour chaque pièce de votre habitation.'
    },
    {
      icon: <Hammer size={32} />,
      title: 'Rénovation',
      description: 'Restauration de meubles anciens et rénovation complète de vos boiseries.'
    }
  ];

  const stats = [
    { number: '30+', label: 'Années d\'expérience' },
    { number: '100%', label: 'Satisfaction client' },
    { number: '200+', label: 'Clients satisfaits' },
    { number: '500+', label: 'Projets réalisés' }
  ];

  const galleryImages = [
    {
      url: 'https://images.pexels.com/photos/447592/pexels-photo-447592.jpeg',
      title: 'Mobilier sur mesure'
    },
    {
      url: 'https://images.unsplash.com/photo-1626081063434-79a2169791b1',
      title: 'Artisan au travail'
    },
    {
      url: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a',
      title: 'Cuisine en bois'
    },
    {
      url: 'https://images.pexels.com/photos/129733/pexels-photo-129733.jpeg',
      title: 'Texture bois naturel'
    }
  ];

  return (
    <main className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <img
            src="https://images.unsplash.com/photo-1619759247378-6a73e3ad45f1"
            alt="Atelier de menuiserie professionnel"
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Artisan Menuisier
              <span className="hero-highlight"> en Île-de-France</span>
            </h1>
            <p className="hero-description">
              RAUF Mubasher, artisan menuisier passionné, réalise tous vos projets
              de menuiserie avec savoir-faire, précision et sur mesure.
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
            <p>Des créations sur mesure adaptées à vos besoins</p>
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

      {/* Gallery Section - NEW */}
      <section className="section gallery-section">
        <div className="container">
          <div className="section-title">
            <h2>Nos Réalisations</h2>
            <p>Découvrez quelques exemples de notre travail artisanal</p>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <div key={index} className="gallery-item">
                <img src={image.url} alt={image.title} />
                <div className="gallery-overlay">{image.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-us">
        <div className="container">
          <div className="section-title">
            <h2>Pourquoi nous choisir ?</h2>
            <p>L'excellence artisanale au service de vos projets</p>
          </div>
          <div className="why-grid">
            <div className="why-card">
              <Hammer size={40} />
              <h3>Savoir-faire artisanal</h3>
              <p>
                30 ans d'expérience dans la menuiserie traditionnelle
                et moderne. Techniques éprouvées et finitions soignées.
              </p>
            </div>
            <div className="why-card">
              <Ruler size={40} />
              <h3>Sur mesure uniquement</h3>
              <p>
                Chaque projet est unique. Conception personnalisée selon vos
                besoins, votre espace et votre budget.
              </p>
            </div>
            <div className="why-card">
              <Users size={40} />
              <h3>Écoute et conseil</h3>
              <p>
                Accompagnement de A à Z : de la conception à la réalisation.
                Conseils d'expert pour optimiser votre projet.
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
          {loadingTestimonials ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <p>Chargement des témoignages...</p>
            </div>
          ) : testimonials.length > 0 ? (
            <div className="testimonials-grid">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="testimonial-card card">
                  <div className="testimonial-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={20} fill="#d4a574" color="#d4a574" />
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
          ) : (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <p>Aucun témoignage disponible pour le moment.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Un projet de menuiserie en tête ?</h2>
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