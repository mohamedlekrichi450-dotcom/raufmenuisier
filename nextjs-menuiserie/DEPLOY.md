# Guide de Déploiement Vercel - Site Menuiserie RAUF

## 🚀 Méthode 1 : Déploiement via GitHub (Recommandé)

### Étapes :

1. **Créer un repository GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Site Menuiserie RAUF"
   git branch -M main
   git remote add origin https://github.com/VOTRE-USERNAME/menuiserie-rauf.git
   git push -u origin main
   ```

2. **Connecter à Vercel**
   - Aller sur [vercel.com](https://vercel.com)
   - Cliquer sur "New Project"
   - Importer votre repository GitHub
   - Vercel détectera automatiquement Next.js

3. **Configurer les variables d'environnement**
   Dans Vercel Dashboard → Settings → Environment Variables :
   ```
   NEXT_PUBLIC_API_URL = https://votre-backend.com/api
   ```

4. **Déployer**
   - Cliquer sur "Deploy"
   - Vercel build et déploie automatiquement
   - Vous recevrez une URL : `https://menuiserie-rauf.vercel.app`

## 🖥️ Méthode 2 : Déploiement via CLI Vercel

### Installation :
```bash
npm i -g vercel
```

### Déploiement :
```bash
cd /chemin/vers/nextjs-menuiserie
vercel
```

Suivez les prompts :
- Setup and deploy? `Y`
- Which scope? `Votre compte`
- Link to existing project? `N`
- Project name? `menuiserie-rauf`
- Directory? `./`
- Override settings? `N`

### Configuration des variables :
```bash
vercel env add NEXT_PUBLIC_API_URL
# Entrez : https://votre-backend.com/api
```

### Déploiement production :
```bash
vercel --prod
```

## 🔧 Configuration Backend

Votre backend FastAPI doit être déployé séparément. Options :

### Option 1 : Railway
```bash
# Installer Railway CLI
npm i -g @railway/cli

# Se connecter
railway login

# Déployer
cd /app/backend
railway up
```

### Option 2 : Render.com
1. Créer un compte sur [render.com](https://render.com)
2. New → Web Service
3. Connecter votre repo backend
4. Configuration :
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn server:app --host 0.0.0.0 --port $PORT`
   - Variables d'environnement : `MONGO_URL`, `DB_NAME`

### Option 3 : DigitalOcean App Platform
1. Créer un compte DigitalOcean
2. Create → Apps
3. Sélectionner votre repo
4. Configurer les variables d'environnement

## 🗄️ Base de Données MongoDB

### Option 1 : MongoDB Atlas (Gratuit)
1. Créer un compte sur [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Créer un cluster gratuit
3. Database Access → Add Database User
4. Network Access → Add IP Address → Allow Access from Anywhere (0.0.0.0/0)
5. Copier la connection string
6. Ajouter dans variables d'environnement backend :
   ```
   MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/
   DB_NAME=menuiserie_rauf
   ```

## ✅ Vérification Post-Déploiement

### Frontend Vercel :
- ✅ Page d'accueil charge correctement
- ✅ Navigation fonctionne
- ✅ Images s'affichent
- ✅ Formulaire contact accessible

### Backend :
- ✅ API répond : `curl https://votre-backend.com/api/`
- ✅ Témoignages accessibles : `curl https://votre-backend.com/api/testimonials`
- ✅ CORS configuré pour permettre domaine Vercel

### Intégration :
- ✅ Témoignages se chargent sur page d'accueil
- ✅ Formulaire contact envoie données à backend
- ✅ Toast notifications fonctionnent

## 🔗 URLs Finales

- **Frontend** : `https://menuiserie-rauf.vercel.app`
- **Backend** : `https://votre-backend.railway.app` ou autre
- **Database** : MongoDB Atlas

## 📞 Support

En cas de problème :
1. Vérifier les logs Vercel : Dashboard → Deployments → View Logs
2. Vérifier les logs backend : Railway/Render dashboard
3. Tester l'API backend directement : `curl https://backend-url/api/`

## 🎉 Site en Production !

Votre site est maintenant accessible 24/7 avec :
- ✅ SSL automatique (HTTPS)
- ✅ CDN global
- ✅ Déploiements automatiques à chaque push
- ✅ Domaine personnalisé possible

Pour ajouter un domaine personnalisé :
1. Vercel Dashboard → Settings → Domains
2. Ajouter votre domaine (ex: menuiserie-rauf.fr)
3. Configurer les DNS selon instructions Vercel
