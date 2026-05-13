const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const QuizAttempt = require('../models/QuizAttempt');
const Module = require('../models/Module');

// @route   GET api/security/score
// @desc    Récupérer le score et l'historique
// @access  Privé
router.get('/score', auth, async (req, res) => {
  try {
    // 1. Récupérer l'utilisateur avec ses modules complétés
    const user = await User.findById(req.user.id)
      .select('score completedModules')
      .populate('completedModules');

    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }

    // 2. Nettoyage des données : On ne garde que les modules qui existent encore vraiment
    // (Cela élimine les modules supprimés par le "Seed")
    const validCompletedModules = (user.completedModules || []).filter(m => m !== null && m._id);

    // 3. Recalcul du score réel basé uniquement sur les modules existants
    const realScore = validCompletedModules.reduce((acc, module) => acc + (module.points || 0), 0);

    // 4. Récupérer l'historique des tentatives
    const attempts = await QuizAttempt.find({ user: req.user.id })
      .populate('module', 'title')
      .sort({ completedAt: -1 })
      .limit(10);

    // 5. Nettoyage de l'historique (Si un quiz pointe vers un module supprimé)
    const cleanAttempts = attempts.map(attempt => ({
      moduleTitle: attempt.module ? attempt.module.title : 'Ancien module (Supprimé)',
      score: attempt.score,
      passed: attempt.passed,
      pointsEarned: attempt.pointsEarned,
      completedAt: attempt.completedAt
    }));

    // 6. Calcul des stats globales
    const totalModules = await Module.countDocuments();
    const completionRate = totalModules > 0 
      ? Math.round((validCompletedModules.length / totalModules) * 100) 
      : 0;

    // 7. Envoi de la réponse sécurisée
    res.json({
      score: realScore, // On renvoie le score recalculé proprement
      completedModules: validCompletedModules.length,
      totalModules,
      completionRate,
      recentAttempts: cleanAttempts
    });

  } catch (error) {
    console.error('❌ Erreur Route Score:', error.message);
    res.status(500).json({ error: 'Erreur serveur lors du calcul du score' });
  }
});

module.exports = router;