import { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import './Contact.css';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch(`${API}/contact-requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Erreur lors de l\'envoi de la demande');
      }

      const data = await response.json();
      console.log('Demande créée:', data);
      
      toast.success('Message envoyé avec succès ! Nous vous recontacterons rapidement.');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      console.error('Erreur:', error);
      toast.error('Erreur lors de l\'envoi du message. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="contact-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1>Contactez-nous</h1>
          <p className="hero-subtitle">
            Un projet de menuiserie ? N'hésitez pas à nous contacter.
            Nous vous répondons rapidement.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <h2>Demander un devis</h2>
              <p className="form-description">
                Remplissez le formulaire ci-dessous et nous vous répondrons dans
                les plus brefs délais avec un devis personnalisé.
              </p>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Nom complet *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Votre nom"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="votre@email.com"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Téléphone *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="06 12 34 56 78"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Type de projet *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Sélectionnez un type de projet</option>
                    <option value="cuisine">Cuisine sur mesure</option>
                    <option value="agencement">Agencement intérieur</option>
                    <option value="portes">Portes et fenêtres</option>
                    <option value="parquet">Parquets et escaliers</option>
                    <option value="renovation">Rénovation</option>
                    <option value="autre">Autre projet</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Description du projet *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Décrivez votre projet en détail..."
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary" disabled={isSubmitting}>
                  <Send size={20} />
                  {isSubmitting ? 'Envoi en cours...' : 'Envoyer la demande'}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="contact-info-wrapper">
              <div className="contact-info-card card">
                <h3>Informations de contact</h3>
                <div className="contact-info-list">
                  <div className="contact-info-item">
                    <div className="info-icon">
                      <Phone size={24} />
                    </div>
                    <div className="info-content">
                      <strong>Téléphone</strong>
                      <a href="tel:0768683402">07 68 68 34 02</a>
                    </div>
                  </div>

                  <div className="contact-info-item">
                    <div className="info-icon">
                      <Mail size={24} />
                    </div>
                    <div className="info-content">
                      <strong>Email</strong>
                      <a href="mailto:rauf.mubasher@gmail.com">
                        rauf.mubasher@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="contact-info-item">
                    <div className="info-icon">
                      <MapPin size={24} />
                    </div>
                    <div className="info-content">
                      <strong>Atelier</strong>
                      <span>
                        46 Avenue de la Renaissance
                        <br />
                        95190 Goussainville
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hours-card card">
                <h3>Zone d'intervention</h3>
                <p>
                  Nous intervenons dans tout le Val-d'Oise et l'Île-de-France
                  pour tous vos projets de menuiserie sur mesure.
                </p>
                <ul className="zone-list">
                  <li>Val-d'Oise (95)</li>
                  <li>Seine-Saint-Denis (93)</li>
                  <li>Paris et petite couronne</li>
                  <li>Île-de-France complète</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;