import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-column">
              <div className="footer-logo">
                <span className="logo-primary">RAUF</span>
                <span className="logo-secondary">Menuiserie</span>
              </div>
              <p className="footer-description">
                Artisan menuisier passionné depuis 30 ans, Monsieur
                Mubasher Rauf vous accompagne dans tous vos projets de
                menuiserie en Île-de-France.
              </p>
            </div>

            <div className="footer-column">
              <h4>Navigation</h4>
              <ul className="footer-links">
                <li><Link href="/">Accueil</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/about">À propos</Link></li>
                <li><Link href="/contact">Contact</Link></li>
                <li><Link href="/legal">Mentions légales</Link></li>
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
              <h4>Services</h4>
              <ul className="footer-info">
                <li>Cuisine sur mesure</li>
                <li>Agencement intérieur</li>
                <li>Portes et fenêtres</li>
                <li>Parquets et escaliers</li>
                <li>Rénovation</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© 2025 RAUF Menuiserie - Tous droits réservés</p>
        </div>
      </div>
    </footer>
  )
}