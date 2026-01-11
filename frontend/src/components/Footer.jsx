import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-column">
              <div className="footer-logo">
                <span className="logo-primary">RAUF</span>
                <span className="logo-secondary">Manutention</span>
              </div>
              <p className="footer-description">
                Expert en manutention depuis 2022, Monsieur Mubasher Rauf vous
                accompagne dans tous vos besoins de manutention en Île-de-France.
              </p>
            </div>

            <div className="footer-column">
              <h4>Navigation</h4>
              <ul className="footer-links">
                <li><Link to="/">Accueil</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/about">À propos</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/legal">Mentions légales</Link></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Contact</h4>
              <ul className="footer-contact">
                <li>
                  <Phone size={18} />
                  <a href="tel:0768683402">07 68 68 34 02</a>
                </li>
                <li>
                  <Mail size={18} />
                  <a href="mailto:rauf.mubasher@gmail.com">rauf.mubasher@gmail.com</a>
                </li>
                <li>
                  <MapPin size={18} />
                  <span>46 Avenue de la Renaissance<br />95190 Goussainville</span>
                </li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Informations</h4>
              <ul className="footer-info">
                <li>SIRET: 947 535 373 00015</li>
                <li>APE: 5224B</li>
                <li>RCS Pontoise</li>
                <li>TVA: FR82947535373</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© 2025 RAUF Mubasher - Tous droits réservés</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;