import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

// Charger les variables d'environnement
dotenv.config();

// Configuration
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Initialiser Express
const app = express();

// ========== MIDDLEWARE ==========
// Sécurité
app.use(helmet());

// CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true
}));

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ========== FICHIERS STATIQUES ==========
app.use(express.static(join(__dirname, 'public')));

// ========== ROUTES ==========

// Route racine
app.get('/', (req, res) => {
  res.sendFile(join(__dirname, 'public', 'index.html'));
});

// Route health check (utile pour monitoring)
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    environment: NODE_ENV,
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Route API info (optionnel)
app.get('/api/info', (req, res) => {
  res.json({
    name: 'EMPAUMA',
    version: '1.0.0',
    description: 'Conciergerie de locations saisonnières à La Crau, Provence',
    contact: {
      email: 'contact@empauma-conciergerie.fr',
      phone: '06 66 73 85 07',
      website: 'empauma-conciergerie.fr'
    }
  });
});

// Route contact (API - formulaire)
// Pour l'instant, c'est un endpoint de test
app.post('/api/contact', (req, res) => {
  const { name, email, phone, type, dispo, message } = req.body;

  // Validation basique
  if (!name || !email || !message) {
    return res.status(400).json({
      error: 'Veuillez remplir tous les champs obligatoires'
    });
  }

  // Log du message (à remplacer par une vraie implémentation)
  console.log(`[CONTACT] ${new Date().toISOString()}`);
  console.log(`  Nom: ${name}`);
  console.log(`  Email: ${email}`);
  console.log(`  Téléphone: ${phone || 'N/A'}`);
  console.log(`  Type: ${type || 'N/A'}`);
  console.log(`  Disponibilité: ${dispo || 'N/A'}`);
  console.log(`  Message: ${message}`);
  console.log('---');

  // Répondre au client
  res.json({
    success: true,
    message: 'Votre demande a été reçue. Nous vous recontacterons bientôt.',
    timestamp: new Date().toISOString()
  });
});

// Route 404
app.use((req, res) => {
  res.status(404).sendFile(join(__dirname, 'public', 'index.html'));
});

// ========== GESTION DES ERREURS ==========
app.use((err, req, res, next) => {
  console.error('Erreur:', err);
  res.status(500).json({
    error: 'Une erreur serveur s\'est produite',
    message: NODE_ENV === 'development' ? err.message : undefined
  });
});

// ========== DÉMARRAGE DU SERVEUR ==========
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║                                        ║
║   ✦ EMPAUMA WEBSITE — Serveur lancé   ║
║                                        ║
╚════════════════════════════════════════╝

🌐 URL: http://localhost:${PORT}
📊 Environnement: ${NODE_ENV}
🔌 Port: ${PORT}

📚 Routes disponibles:
   GET  /               → Page d'accueil
   GET  /health         → Vérification santé
   GET  /api/info       → Infos API
   POST /api/contact    → Soumettre un formulaire

🛑 Pour arrêter: Ctrl+C
  `);
});

// Gestion graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM reçu, arrêt graceful...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT reçu, arrêt graceful...');
  process.exit(0);
});
