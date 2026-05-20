# ✦ EMPAUMA WEBSITE — Node.js Version

Site web professionnel pour EMPAUMA, conciergerie de locations saisonnières à La Crau, Provence.

**Version : Node.js + Express | Déploiement : VPS (OVH, etc.) | Hébergement : Nginx + PM2**

---

## 🎯 Ce que vous avez

Un **site web complet + serveur Node.js** prêt pour :
- ✅ Développement local
- ✅ Déploiement sur VPS
- ✅ Gestion en production (PM2)
- ✅ Proxy web (Nginx)
- ✅ HTTPS (Certbot)

---

## 🚀 DÉMARRAGE RAPIDE

### Développement local (3 min)
```bash
npm install
npm run dev
# Accédez à http://localhost:3000
```

### Déploiement VPS (30 min)
Consultez `DEPLOIEMENT_VPS.md`

---

## 📁 STRUCTURE DU PROJET

```
empauma-website/
├── server.js                # Serveur Express
├── package.json             # Dépendances npm
├── .env                     # Variables d'environnement
├── .env.example             # Template (pour GitHub)
├── .gitignore               # Fichiers à ignorer
│
├── public/                  # Fichiers statiques
│   ├── index.html
│   ├── css/styles.css
│   └── js/main.js
│
├── node_modules/            # Dépendances installées
│
└── docs/
    ├── QUICKSTART_NODEJS.md
    ├── STRUCTURE_NODEJS.md
    ├── DEPLOIEMENT_VPS.md
    └── README.md (ce fichier)
```

---

## 📚 GUIDES DISPONIBLES

| Guide | Contenu |
|-------|---------|
| **QUICKSTART_NODEJS.md** | Démarrer en 10 minutes |
| **STRUCTURE_NODEJS.md** | Comprendre la structure |
| **DEPLOIEMENT_VPS.md** | Déployer sur VPS (OVH, etc.) |

---

## 🔧 DÉPENDANCES

- **Express.js** - Framework web
- **CORS** - Gestion cross-origin
- **Helmet** - Sécurité HTTP
- **dotenv** - Variables d'environnement
- **nodemon** (dev) - Auto-reload

---

## 🌐 ENDPOINTS

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/` | Site complet |
| GET | `/health` | État du serveur |
| GET | `/api/info` | Infos EMPAUMA |
| POST | `/api/contact` | Soumettre formulaire |

---

## 🛠️ SCRIPTS NPM

```bash
npm start          # Serveur production
npm run dev        # Serveur développement (auto-reload)
npm run prod       # Serveur avec NODE_ENV=production
```

---

## 🌍 DÉPLOIEMENT

### Options supportées
- ✅ VPS OVH
- ✅ Autre VPS (DigitalOcean, Linode, AWS, etc.)
- ✅ Serveur dédié

### Stack de production
```
Nginx (proxy + serveur web)
  ↓
Node.js/Express (port 3000)
  ↓
PM2 (gestion du processus)
```

### Avec Certbot SSL
- Certificat gratuit Let's Encrypt
- Auto-renouvellement
- HTTPS automatique

---

## 📋 PRÉREQUIS

### Local
- Node.js 16+
- npm 8+
- Git

### VPS
- Node.js 16+
- npm 8+
- Git
- Nginx
- PM2
- Certbot (optionnel, pour HTTPS)

---

## 🔒 SÉCURITÉ

- ✅ Helmet.js (en-têtes de sécurité)
- ✅ CORS configuré
- ✅ Variables sensibles dans .env (jamais sur GitHub)
- ✅ Gestion des erreurs
- ✅ Validation basique des entrées

---

## 📊 INFOS EMPAUMA

| Clé | Valeur |
|-----|--------|
| **Nom** | EMPAUMA |
| **Slogan** | "Votre bien entre de bonnes mains" |
| **Secteur** | Conciergerie |
| **Zone** | La Crau, Provence (Var) |
| **Email** | contact@empauma-conciergerie.fr |
| **Téléphone** | 06 66 73 85 07 |
| **Commission** | 20% TTC |

---

## 🔄 METTRE À JOUR

### Code local
```bash
# Modifier les fichiers
git add .
git commit -m "Message"
git push origin main
```

### Sur le VPS
```bash
cd /chemin/du/projet
git pull origin main
npm install          # Si nouvelles dépendances
pm2 restart empauma  # Redémarrer
```

---

## 🆘 SUPPORT

### Logs locaux
```bash
# Visible directement en console
npm run dev
```

### Logs production (VPS)
```bash
pm2 logs empauma
```

### Vérifier la santé
```bash
curl http://localhost:3000/health
```

---

## 📈 FUTUR (optionnel)

Possibilités d'ajout :
- [ ] Base de données (MongoDB, PostgreSQL)
- [ ] Envoi d'emails réel (nodemailer)
- [ ] Admin panel pour modifier le contenu
- [ ] Système de réservation
- [ ] Analytics avancées
- [ ] Système de cache Redis

---

## 📄 LICENCE

MIT - Libre d'utilisation

---

## ✅ CHECKLIST DÉPLOIEMENT

- [ ] Dépendances npm installées
- [ ] `.env` configuré
- [ ] Serveur fonctionne localement
- [ ] Code pushé sur GitHub
- [ ] VPS prêt (Node.js, Nginx, PM2)
- [ ] Repository cloné sur VPS
- [ ] Serveur lancé avec PM2
- [ ] Nginx configuré
- [ ] SSL activé
- [ ] Site accessible en HTTPS ✓

---

## 🎉 PRÊT ?

**Commencez ici :**
1. Lisez `QUICKSTART_NODEJS.md`
2. Lancez `npm install && npm run dev`
3. Allez sur `http://localhost:3000`

**Pour déployer sur VPS :**
1. Lisez `DEPLOIEMENT_VPS.md`
2. Suivez les étapes (30 min)
3. Votre site est en production ! 🚀

---

**Questions ?** Consultez les guides ou contactez support ! 📚

---

**Créé avec ❤️ pour EMPAUMA** ✦
