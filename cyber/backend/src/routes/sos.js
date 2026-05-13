const express = require('express');
const auth = require('../middleware/auth');
const SOSCard = require('../models/SOSCard');

const router = express.Router();

router.get('/cards', auth, async (req, res) => {
  try {
    const { category, priority } = req.query;
    
    const filter = {};
    if (category) filter.category = category;
    if (priority) filter.priority = priority;

    const cards = await SOSCard.find(filter).sort({ order: 1, priority: -1 });

    res.json({
      cards: cards.map(card => ({
        id: card._id,
        title: card.title,
        slug: card.slug,
        category: card.category,
        description: card.description,
        priority: card.priority,
        icon: card.icon,
        stepsCount: card.steps.length,
        contactsCount: card.contacts.length
      }))
    });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération des fiches SOS' });
  }
});

router.get('/cards/:id', auth, async (req, res) => {
  try {
    const card = await SOSCard.findById(req.params.id);

    if (!card) {
      return res.status(404).json({ error: 'Fiche SOS non trouvée' });
    }

    res.json({
      card: {
        id: card._id,
        title: card.title,
        slug: card.slug,
        category: card.category,
        description: card.description,
        steps: card.steps.sort((a, b) => a.order - b.order),
        contacts: card.contacts,
        priority: card.priority,
        icon: card.icon,
        createdAt: card.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération de la fiche SOS' });
  }
});

module.exports = router;
