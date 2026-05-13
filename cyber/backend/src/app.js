const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const securityRoutes = require('./routes/security');
const trainingRoutes = require('./routes/training');
const sosRoutes = require('./routes/sos');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

app.get('/', (req, res) => {
  res.json({
    message: 'API CyberPME - Backend de formation à la cybersécurité',
    version: '1.0.0',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        logout: 'POST /api/auth/logout',
        me: 'GET /api/auth/me'
      },
      security: {
        score: 'GET /api/security/score'
      },
      training: {
        modules: 'GET /api/training/modules',
        module: 'GET /api/training/modules/:id',
        submitQuiz: 'POST /api/training/quiz/submit'
      },
      sos: {
        cards: 'GET /api/sos/cards',
        card: 'GET /api/sos/cards/:id'
      }
    }
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/security', securityRoutes);
app.use('/api/training', trainingRoutes);
app.use('/api/sos', sosRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route non trouvée' });
});

app.use((err, req, res, next) => {
  console.error('Erreur:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Erreur serveur interne'
  });
});

module.exports = app;
