const express = require('express');
const { z } = require('zod');
const auth = require('../middleware/auth');
const Module = require('../models/Module');
const User = require('../models/User');
const QuizAttempt = require('../models/QuizAttempt');

const router = express.Router();

router.get('/modules', auth, async (req, res) => {
  try {
    const modules = await Module.find()
      .select('-quiz.correctAnswer -quiz.explanation')
      .sort({ order: 1 });

    const user = await User.findById(req.userId).select('completedModules');

    const modulesWithProgress = modules.map(module => ({
      id: module._id,
      title: module.title,
      slug: module.slug,
      description: module.description,
      icon: module.icon,
      duration: module.duration,
      difficulty: module.difficulty,
      points: module.points,
      completed: user.completedModules.some(
        completedId => completedId.toString() === module._id.toString()
      ),
      questionsCount: module.quiz.length
    }));

    res.json({ modules: modulesWithProgress });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération des modules' });
  }
});

router.get('/modules/:id', auth, async (req, res) => {
  try {
    const module = await Module.findById(req.params.id)
      .select('-quiz.correctAnswer -quiz.explanation');

    if (!module) {
      return res.status(404).json({ error: 'Module non trouvé' });
    }

    const user = await User.findById(req.userId).select('completedModules');
    const completed = user.completedModules.some(
      completedId => completedId.toString() === module._id.toString()
    );

    const attempts = await QuizAttempt.find({
      user: req.userId,
      module: module._id
    }).sort({ completedAt: -1 }).limit(5);

    res.json({
      module: {
        id: module._id,
        title: module.title,
        slug: module.slug,
        description: module.description,
        content: module.content,
        icon: module.icon,
        duration: module.duration,
        difficulty: module.difficulty,
        points: module.points,
        completed,
        quiz: module.quiz.map((q, index) => ({
          id: index,
          question: q.question,
          options: q.options
        }))
      },
      previousAttempts: attempts.map(a => ({
        score: a.score,
        passed: a.passed,
        pointsEarned: a.pointsEarned,
        completedAt: a.completedAt
      }))
    });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération du module' });
  }
});

const quizSubmitSchema = z.object({
  moduleId: z.string(),
  answers: z.array(z.object({
    questionIndex: z.number(),
    selectedAnswer: z.number()
  }))
});

router.post('/quiz/submit', auth, async (req, res) => {
  try {
    const validatedData = quizSubmitSchema.parse(req.body);

    const module = await Module.findById(validatedData.moduleId);
    if (!module) {
      return res.status(404).json({ error: 'Module non trouvé' });
    }

    let correctAnswers = 0;
    const answersDetails = validatedData.answers.map(answer => {
      const question = module.quiz[answer.questionIndex];
      const isCorrect = question.correctAnswer === answer.selectedAnswer;
      if (isCorrect) correctAnswers++;

      return {
        questionIndex: answer.questionIndex,
        selectedAnswer: answer.selectedAnswer,
        isCorrect,
        correctAnswer: question.correctAnswer,
        explanation: question.explanation
      };
    });

    const totalQuestions = module.quiz.length;
    const score = Math.round((correctAnswers / totalQuestions) * 100);
    const passed = score >= 70;

    const pointsEarned = passed ? module.points : 0;

    const quizAttempt = new QuizAttempt({
      user: req.userId,
      module: module._id,
      answers: answersDetails,
      score,
      totalQuestions,
      correctAnswers,
      passed,
      pointsEarned
    });
    await quizAttempt.save();

    const user = await User.findById(req.userId);
    
    if (passed) {
      const alreadyCompleted = user.completedModules.some(
        completedId => completedId.toString() === module._id.toString()
      );

      if (!alreadyCompleted) {
        user.completedModules.push(module._id);
        user.score += pointsEarned;
        await user.save();
      }
    }

    res.json({
      success: true,
      score,
      passed,
      correctAnswers,
      totalQuestions,
      pointsEarned,
      newTotalScore: user.score,
      answers: answersDetails
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Données invalides', details: error.errors });
    }
    res.status(500).json({ error: 'Erreur lors de la soumission du quiz' });
  }
});

module.exports = router;
