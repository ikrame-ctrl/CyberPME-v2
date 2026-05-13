# CyberPME Backend API

API REST pour la plateforme de formation à la cybersécurité des PME.

## 🚀 Installation

```bash
npm install
```

## ⚙️ Configuration

Créez un fichier `.env` à la racine du projet :

```env
PORT=4000
MONGODB_URI=mongodb+srv://USER:PASS@cluster0.xxx.mongodb.net/cyberpme?retryWrites=true&w=majority
JWT_SECRET=votre_secret_jwt_tres_securise
```

## 📊 Initialisation de la base de données

Pour injecter les données de démonstration (modules et fiches SOS) :

```bash
npm run seed
```

Cette commande va créer :
- 3 modules de formation (Mots de passe, RGPD, Phishing)
- 3 fiches SOS (Ransomware, Phishing, Fuite de données)
- Chaque module contient 5 questions de quiz

## 🏃 Démarrage

### Mode développement (avec rechargement automatique)
```bash
npm run dev
```

### Mode production
```bash
npm start
```

Le serveur démarre sur `http://localhost:4000`

## 📚 Endpoints API

### Authentification

#### Inscription
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "motdepasse123",
  "firstName": "Jean",
  "lastName": "Dupont",
  "company": "Ma PME"
}
```

#### Connexion
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "motdepasse123"
}
```

#### Déconnexion
```http
POST /api/auth/logout
Authorization: Bearer <token>
```

#### Profil utilisateur
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Sécurité

#### Score de sécurité
```http
GET /api/security/score
Authorization: Bearer <token>
```

### Formation

#### Liste des modules
```http
GET /api/training/modules
Authorization: Bearer <token>
```

#### Détails d'un module
```http
GET /api/training/modules/:id
Authorization: Bearer <token>
```

#### Soumettre un quiz
```http
POST /api/training/quiz/submit
Authorization: Bearer <token>
Content-Type: application/json

{
  "moduleId": "module_id",
  "answers": [
    {
      "questionIndex": 0,
      "selectedAnswer": 2
    },
    {
      "questionIndex": 1,
      "selectedAnswer": 1
    }
  ]
}
```

### Fiches SOS

#### Liste des fiches SOS
```http
GET /api/sos/cards
Authorization: Bearer <token>

# Filtres optionnels
GET /api/sos/cards?category=incident
GET /api/sos/cards?priority=critique
```

#### Détails d'une fiche SOS
```http
GET /api/sos/cards/:id
Authorization: Bearer <token>
```

## 🗄️ Structure de la base de données

### Collections MongoDB

- **users** : Utilisateurs de la plateforme
- **modules** : Modules de formation avec quiz
- **soscards** : Fiches SOS d'urgence
- **quizattempts** : Historique des tentatives de quiz

## 🔐 Sécurité

- Mots de passe hashés avec bcrypt
- Authentification JWT avec expiration de 7 jours
- Validation des données avec Zod
- Middleware d'authentification sur les routes protégées

## 📝 Système de points

- Chaque module rapporte des points (100-150 points)
- Les points sont gagnés uniquement si le quiz est réussi (≥70%)
- Le score total est affiché dans le profil utilisateur
- Les modules déjà complétés ne rapportent plus de points

## 🛠️ Technologies

- **Node.js** + **Express** : Framework backend
- **MongoDB** + **Mongoose** : Base de données NoSQL
- **JWT** : Authentification
- **bcryptjs** : Hashage des mots de passe
- **Zod** : Validation des données
- **CORS** : Gestion des requêtes cross-origin

## 📂 Structure du projet

```
server/
├── src/
│   ├── config/
│   │   └── database.js          # Configuration MongoDB
│   ├── middleware/
│   │   └── auth.js               # Middleware d'authentification
│   ├── models/
│   │   ├── User.js               # Modèle utilisateur
│   │   ├── Module.js             # Modèle module de formation
│   │   ├── SOSCard.js            # Modèle fiche SOS
│   │   └── QuizAttempt.js        # Modèle tentative de quiz
│   ├── routes/
│   │   ├── auth.js               # Routes d'authentification
│   │   ├── security.js           # Routes de sécurité/score
│   │   ├── training.js           # Routes de formation
│   │   └── sos.js                # Routes fiches SOS
│   ├── scripts/
│   │   └── seed.js               # Script d'initialisation
│   └── app.js                    # Configuration Express
├── server.js                     # Point d'entrée
├── package.json
├── .env
└── README.md
```

## 🧪 Test rapide

1. Démarrer le serveur : `npm run dev`
2. Initialiser les données : `npm run seed`
3. Créer un compte : `POST /api/auth/register`
4. Se connecter : `POST /api/auth/login`
5. Récupérer les modules : `GET /api/training/modules`

## 📞 Support

Pour toute question ou problème, consultez la documentation ou contactez l'équipe de développement.
