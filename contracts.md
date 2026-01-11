# Contrats API - Site Menuiserie RAUF

## Backend à implémenter

### 1. Collection MongoDB: `contact_requests`
**Données mockées actuellement dans** : Formulaire contact (affiche seulement toast)

**Modèle** :
```python
{
  "id": "uuid",
  "name": "string",
  "email": "string", 
  "phone": "string",
  "subject": "string",  # Type de projet
  "message": "string",
  "created_at": "datetime",
  "status": "string"  # pending, contacted, completed
}
```

**Endpoint à créer** :
- `POST /api/contact-requests` - Créer une demande de devis
- `GET /api/contact-requests` - Récupérer toutes les demandes (admin)
- `GET /api/contact-requests/{id}` - Récupérer une demande spécifique

---

### 2. Collection MongoDB: `testimonials`
**Données mockées actuellement dans** : `/app/frontend/src/utils/mock.js`

**Modèle** :
```python
{
  "id": "uuid",
  "name": "string",
  "company": "string",
  "text": "string",
  "rating": "int",  # 1-5
  "created_at": "datetime",
  "approved": "boolean"  # Pour modération
}
```

**Endpoint à créer** :
- `GET /api/testimonials` - Récupérer témoignages approuvés
- `POST /api/testimonials` - Créer un nouveau témoignage

---

## Intégration Frontend-Backend

### Fichiers à modifier :

1. **`/app/frontend/src/pages/Contact.jsx`**
   - Remplacer `console.log()` et toast par appel API `POST /api/contact-requests`
   - Gérer les erreurs réseau

2. **`/app/frontend/src/pages/Home.jsx`**
   - Remplacer import de `MOCK_TESTIMONIALS` 
   - Fetch depuis `GET /api/testimonials` au chargement
   - Gérer état de chargement

3. **`/app/frontend/src/utils/mock.js`**
   - Supprimer `MOCK_TESTIMONIALS` après intégration réussie
   - Garder `MOCK_SERVICES` (données statiques)

---

## Étapes d'intégration

1. ✅ Créer modèles MongoDB
2. ✅ Créer endpoints API backend
3. ✅ Tester endpoints avec curl
4. ✅ Intégrer formulaire contact
5. ✅ Intégrer témoignages
6. ✅ Supprimer données mockées
7. ✅ Tests finaux
