# Site Menuiserie RAUF - Next.js

## 🪵 Description

Site web professionnel pour l'artisan menuisier Mubasher Rauf, spécialisé dans la menuiserie sur mesure en Île-de-France.

## ✨ Fonctionnalités

- Design boisé chaleureux avec textures naturelles
- 5 pages complètes : Accueil, Services, À propos, Contact, Mentions légales
- Formulaire de contact connecté à API backend
- Témoignages clients dynamiques
- Galerie de réalisations
- Responsive design mobile-first
- Optimisé SEO avec Next.js

## 🚀 Démarrage rapide

### Installation

```bash
npm install
# ou
yarn install
```

### Développement

```bash
npm run dev
# ou
yarn dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

### Build production

```bash
npm run build
npm start
```

## 🌐 Déploiement Vercel

### Méthode 1 : Via GitHub

1. Pusher le code sur GitHub
2. Connecter le repo à Vercel
3. Configurer les variables d'environnement :
   - `NEXT_PUBLIC_API_URL` = URL de votre backend API
4. Déployer automatiquement

### Méthode 2 : Via CLI Vercel

```bash
npm i -g vercel
vercel
```

## 📁 Structure du projet

```
/app                 # App Router Next.js
  /page.js          # Page d'accueil
  /services/page.js # Page services
  /about/page.js    # Page à propos
  /contact/page.js  # Page contact
  /legal/page.js    # Mentions légales
  /layout.js        # Layout principal
/components         # Composants réutilisables
/lib               # Utilitaires
/public            # Assets statiques
/styles            # Styles globaux
```

## 🔧 Configuration

### Variables d'environnement

Créer un fichier `.env.local` :

```env
NEXT_PUBLIC_API_URL=http://localhost:8001/api
```

### Backend API

Le site nécessite une API backend pour :
- Enregistrer les demandes de devis
- Gérer les témoignages clients

Endpoints requis :
- `POST /api/contact-requests`
- `GET /api/testimonials`

## 📱 Contact

**RAUF Menuiserie**
- Téléphone : 07 68 68 34 02
- Email : rauf.mubasher@gmail.com
- Adresse : 46 Avenue de la Renaissance, 95190 Goussainville

## 📄 Licence

© 2025 RAUF Menuiserie - Tous droits réservés
