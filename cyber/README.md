# CyberPME - Plateforme de Formation en Cybersécurité

Une plateforme complète de formation à la cybersécurité pour les PME avec modules interactifs, quiz et fiches SOS d'urgence.

## 🚀 Démarrage rapide

### Prérequis

- Node.js (v18 ou supérieur)
- MongoDB (local ou Atlas)
- npm ou yarn

### Installation

#### 1. Backend

```bash
cd backend
npm install
```

Configurez les variables d'environnement dans `backend/.env` :
```
PORT=4000
MONGODB_URI=mongodb+srv://USER:PASS@cluster0.xxx.mongodb.net/cyberpme?retryWrites=true&w=majority
JWT_SECRET=votre_secret_jwt_securise
```

#### 2. Frontend

```bash
cd frontend
npm install
```

Créez le fichier `frontend/.env.local` :
```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### Lancement de l'application

#### Démarrer le backend

```bash
cd backend
npm run dev
```

Le backend sera accessible sur `http://localhost:4000`

#### Démarrer le frontend

Dans un nouveau terminal :

```bash
cd frontend
npm run dev
```

Le frontend sera accessible sur `http://localhost:3000`

### Initialiser les données (optionnel)

Pour ajouter des modules de formation et des fiches SOS de démonstration :

```bash
cd backend
npm run seed
```

## 📋 Fonctionnalités

### A. Accès (Landing + Auth)

- ✅ **Landing Page** : Pitch clair du produit avec CTAs
- ✅ **Inscription** : Email + mot de passe + nom de l'entreprise avec validation
- ✅ **Connexion** : Email + mot de passe avec gestion d'erreurs
- ✅ **Session sécurisée** : Accès protégé aux pages app avec JWT
- ✅ **Déconnexion** : Bouton de déconnexion

### B. Dashboard

- ✅ **Vue d'ensemble** : Score de sécurité (0-1000)
- ✅ **État global** : Bon / Moyen / À risque
- ✅ **Dernière activité** : Historique des quiz
- ✅ **Accès aux modules** : Boutons Formation et SOS Urgence
- ✅ **Suggestions rapides** : Prochaine action recommandée

### C. Formation (Modules + Quiz)

- ✅ **Liste de modules** : Mots de passe, RGPD, Phishing
- ✅ **Page détail module** : Contenu pédagogique structuré
- ✅ **Quiz** : QCM (3-10 questions) avec résultats
- ✅ **Sauvegarde** : Historique et score en base
- ✅ **Impact sur score** : Mise à jour automatique du score de sécurité

### D. SOS Urgence

- ✅ **Liste de fiches** : Ransomware, compte compromis, fuite de données
- ✅ **Détail fiche** : Étapes courtes et actionnables (5-8 steps)
- ✅ **Tags/catégorie** : Filtrage par catégorie
- ✅ **Navigation** : Bouton retour

## 🛠️ Technologies utilisées

### Backend
- **Express.js** : Framework web
- **MongoDB + Mongoose** : Base de données
- **JWT** : Authentification
- **Bcrypt** : Hashing des mots de passe
- **Zod** : Validation des données

### Frontend
- **Next.js 16** : Framework React
- **TailwindCSS 4** : Styling
- **Lucide React** : Icônes
- **Context API** : Gestion d'état

## 📁 Structure du projet

```
cyber/
├── backend/
│   ├── src/
│   │   ├── models/          # Modèles MongoDB
│   │   ├── routes/          # Routes API
│   │   ├── middleware/      # Middleware auth
│   │   ├── config/          # Configuration DB
│   │   └── scripts/         # Scripts de seed
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── app/             # Pages Next.js
    │   │   ├── page.js      # Landing page
    │   │   ├── login/       # Page connexion
    │   │   ├── register/    # Page inscription
    │   │   ├── dashboard/   # Dashboard
    │   │   ├── training/    # Modules de formation
    │   │   └── sos/         # Fiches SOS
    │   ├── components/      # Composants réutilisables
    │   ├── contexts/        # Contextes React
    │   └── lib/             # API client
    └── package.json
```

## 🔐 Sécurité

- Authentification JWT avec tokens sécurisés
- Hashing des mots de passe avec bcrypt
- Validation des données avec Zod
- Routes protégées côté frontend et backend
- CORS configuré

## 📝 API Endpoints

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `POST /api/auth/logout` - Déconnexion
- `GET /api/auth/me` - Profil utilisateur

### Sécurité
- `GET /api/security/score` - Score de sécurité

### Formation
- `GET /api/training/modules` - Liste des modules
- `GET /api/training/modules/:id` - Détail d'un module
- `POST /api/training/quiz/submit` - Soumettre un quiz

### SOS
- `GET /api/sos/cards` - Liste des fiches SOS
- `GET /api/sos/cards/:id` - Détail d'une fiche

## 🎯 Prochaines étapes

1. Ajouter plus de modules de formation
2. Implémenter des statistiques avancées
3. Ajouter des notifications
4. Créer un système de badges/récompenses
5. Exporter les rapports de progression

## 📄 Licence

Propriétaire - CyberPME © 2026



mhQzK6uyE6smSNKl