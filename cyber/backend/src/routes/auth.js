const express = require('express');
const jwt = require('jsonwebtoken');
const { z } = require('zod'); // On utilise Zod pour la validation
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// --- 🔒 MODIFICATION ICI : Sécurité renforcée (ANSSI) ---
const registerSchema = z.object({
  email: z.string().email({ message: "Email invalide" }),
  password: z.string()
    .min(12, { message: "Le mot de passe doit contenir au moins 12 caractères" })
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/, { 
      message: "Le mot de passe doit contenir : Majuscule, Minuscule, Chiffre et Caractère Spécial" 
    }),
  firstName: z.string().min(1, { message: "Le prénom est requis" }),
  lastName: z.string().min(1, { message: "Le nom est requis" }),
  company: z.string().optional()
});
// -------------------------------------------------------

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

router.post('/register', async (req, res) => {
  try {
    // 1. Validation automatique via Zod (rejette si < 12 chars ou trop simple)
    const validatedData = registerSchema.parse(req.body);

    const existingUser = await User.findOne({ email: validatedData.email });
    if (existingUser) {
      return res.status(400).json({ error: 'Cet email est déjà utilisé' });
    }

    const user = new User(validatedData);
    await user.save();

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Utilisateur créé avec succès',
      token,
      user: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        company: user.company,
        score: user.score
      }
    });
  } catch (error) {
    console.error('Erreur lors de l\'inscription:', error);
    // Gestion des erreurs de validation Zod
    if (error instanceof z.ZodError) {
      // On renvoie le premier message d'erreur clair pour l'afficher au front
      return res.status(400).json({ 
        error: error.errors[0].message, 
        details: error.errors 
      });
    }
    res.status(500).json({ error: 'Erreur lors de la création du compte', details: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const validatedData = loginSchema.parse(req.body);

    const user = await User.findOne({ email: validatedData.email });
    if (!user) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
    }

    const isPasswordValid = await user.comparePassword(validatedData.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Connexion réussie',
      token,
      user: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        company: user.company,
        score: user.score
      }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Données invalides', details: error.errors });
    }
    res.status(500).json({ error: 'Erreur lors de la connexion' });
  }
});

router.post('/logout', auth, async (req, res) => {
  res.json({ message: 'Déconnexion réussie' });
});

router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .select('-password')
      .populate('completedModules', 'title slug');

    res.json({
      user: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        company: user.company,
        score: user.score,
        completedModules: user.completedModules,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération des données utilisateur' });
  }
});

module.exports = router;