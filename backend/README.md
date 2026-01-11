# Backend API - Site Menuiserie RAUF

## 📋 Description

API REST pour le site de menuiserie RAUF Mubasher, développée avec FastAPI et MongoDB.

## 🚀 Endpoints Disponibles

### Demandes de Devis

#### Créer une demande
```bash
POST /api/contact-requests
Content-Type: application/json

{
  "name": "Jean Dupont",
  "email": "jean.dupont@example.com",
  "phone": "0612345678",
  "subject": "cuisine",
  "message": "Je souhaite une cuisine sur mesure"
}
```

#### Récupérer toutes les demandes
```bash
GET /api/contact-requests
```

#### Récupérer une demande spécifique
```bash
GET /api/contact-requests/{id}
```

### Témoignages

#### Récupérer les témoignages approuvés
```bash
GET /api/testimonials
```

#### Créer un témoignage
```bash
POST /api/testimonials
Content-Type: application/json

{
  "name": "Marie Durand",
  "company": "Particulier - Paris",
  "text": "Excellent travail !",
  "rating": 5
}
```

## 📊 Collections MongoDB

### `contact_requests`
```javascript
{
  id: String (UUID),
  name: String,
  email: String,
  phone: String,
  subject: String,
  message: String,
  status: String (pending|contacted|completed),
  created_at: DateTime
}
```

### `testimonials`
```javascript
{
  id: String (UUID),
  name: String,
  company: String,
  text: String,
  rating: Integer (1-5),
  approved: Boolean,
  created_at: DateTime
}
```

## 🛠️ Initialisation

Pour ajouter les témoignages de test :
```bash
cd /app/backend
python seed_data.py
```

## 📝 Logs

Backend logs : `/var/log/supervisor/backend.err.log`

## 🔄 Redémarrage

```bash
sudo supervisorctl restart backend
```
