'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import { api } from '@/lib/api';
import { ArrowLeft, Clock, CheckCircle, AlertCircle, Trophy, BookOpen } from 'lucide-react';

export default function ModuleDetail() {
  const router = useRouter();
  const params = useParams();
  const [module, setModule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [quizResult, setQuizResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (params.id) {
      loadModule();
    }
  }, [params.id]);

  const loadModule = async () => {
    try {
      const data = await api.getModule(params.id);
      setModule(data.module);
    } catch (error) {
      console.error('Error loading module:', error);
    } finally {
      setLoading(false);
    }
  };

  const startQuiz = () => {
    setShowQuiz(true);
    setCurrentQuestion(0);
    setAnswers([]);
    setQuizResult(null);
  };

  const handleAnswerSelect = (questionIndex, answerIndex) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < module.quiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitQuiz = async () => {
    setSubmitting(true);
    try {
      const formattedAnswers = answers.map((selectedAnswer, index) => ({
        questionIndex: index,
        selectedAnswer
      }));

      const result = await api.submitQuiz(module.id, formattedAnswers);
      setQuizResult(result);
    } catch (error) {
      console.error('Error submitting quiz:', error);
      alert('Erreur lors de la soumission du quiz');
    } finally {
      setSubmitting(false);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'débutant':
        return 'bg-green-100 text-green-700';
      case 'intermédiaire':
        return 'bg-yellow-100 text-yellow-700';
      case 'avancé':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </ProtectedRoute>
    );
  }

  if (!module) {
    return (
      <ProtectedRoute>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <AlertCircle className="w-16 h-16 mx-auto mb-4 text-red-500" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Module non trouvé</h2>
            <button
              onClick={() => router.push('/training')}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Retour aux modules
            </button>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (quizResult) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          
          <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className={`w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center ${
                quizResult.passed ? 'bg-green-100' : 'bg-red-100'
              }`}>
                {quizResult.passed ? (
                  <Trophy className="w-10 h-10 text-green-600" />
                ) : (
                  <AlertCircle className="w-10 h-10 text-red-600" />
                )}
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {quizResult.passed ? 'Félicitations !' : 'Continuez vos efforts'}
              </h2>
              <p className="text-gray-600 mb-8">
                {quizResult.passed 
                  ? 'Vous avez réussi ce module avec succès !'
                  : 'Vous devez obtenir au moins 70% pour valider ce module.'}
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Score</p>
                  <p className="text-3xl font-bold text-gray-900">{quizResult.score}%</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Bonnes réponses</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {quizResult.correctAnswers}/{quizResult.totalQuestions}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Points gagnés</p>
                  <p className="text-3xl font-bold text-blue-600">{quizResult.pointsEarned}</p>
                </div>
              </div>

              <div className="space-y-4 mb-8 text-left">
                <h3 className="text-lg font-bold text-gray-900">Détails des réponses</h3>
                {quizResult.answers.map((answer, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border-2 ${
                      answer.isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                    }`}
                  >
                    <div className="flex items-start gap-3 mb-2">
                      {answer.isCorrect ? (
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 mb-1">Question {index + 1}</p>
                        {!answer.isCorrect && (
                          <p className="text-sm text-gray-600 mb-2">
                            Bonne réponse : Option {answer.correctAnswer + 1}
                          </p>
                        )}
                        {answer.explanation && (
                          <p className="text-sm text-gray-700 italic">{answer.explanation}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => router.push('/training')}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold transition-colors"
                >
                  Retour aux modules
                </button>
                {!quizResult.passed && (
                  <button
                    onClick={() => {
                      setQuizResult(null);
                      startQuiz();
                    }}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
                  >
                    Réessayer
                  </button>
                )}
                {quizResult.passed && (
                  <button
                    onClick={() => router.push('/dashboard')}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
                  >
                    Voir mon tableau de bord
                  </button>
                )}
              </div>
            </div>
          </main>
        </div>
      </ProtectedRoute>
    );
  }

  if (showQuiz) {
    const question = module.quiz[currentQuestion];
    const isLastQuestion = currentQuestion === module.quiz.length - 1;
    const allAnswered = answers.filter(a => a !== undefined).length === module.quiz.length;

    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          
          <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-6">
              <button
                onClick={() => setShowQuiz(false)}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium"
              >
                <ArrowLeft className="w-4 h-4" />
                Retour au contenu
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">
                    Question {currentQuestion + 1} sur {module.quiz.length}
                  </span>
                  <span className="text-sm font-medium text-blue-600">
                    {answers.filter(a => a !== undefined).length} / {module.quiz.length} répondues
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 rounded-full h-2 transition-all duration-300"
                    style={{ width: `${((currentQuestion + 1) / module.quiz.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">{question.question}</h3>

              <div className="space-y-3 mb-8">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(currentQuestion, index)}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                      answers[currentQuestion] === index
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        answers[currentQuestion] === index
                          ? 'border-blue-600 bg-blue-600'
                          : 'border-gray-300'
                      }`}>
                        {answers[currentQuestion] === index && (
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        )}
                      </div>
                      <span className="font-medium text-gray-900">{option}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={handlePreviousQuestion}
                  disabled={currentQuestion === 0}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Précédent
                </button>

                {isLastQuestion ? (
                  <button
                    onClick={handleSubmitQuiz}
                    disabled={!allAnswered || submitting}
                    className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Envoi...' : 'Soumettre le quiz'}
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
                  >
                    Suivant
                  </button>
                )}
              </div>
            </div>
          </main>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <button
              onClick={() => router.push('/training')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux modules
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-3">{module.title}</h1>
                <p className="text-gray-600 mb-4">{module.description}</p>
                
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{module.duration} minutes</span>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getDifficultyColor(module.difficulty)}`}>
                    {module.difficulty}
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-semibold text-blue-600">{module.points}</span> points
                  </div>
                  {module.completed && (
                    <div className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                      <CheckCircle className="w-4 h-4" />
                      Complété
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="prose max-w-none mb-8">
              <div className="text-gray-700 whitespace-pre-wrap">{module.content}</div>
            </div>

            <div className="pt-6 border-t border-gray-200">
              <button
                onClick={startQuiz}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold text-lg transition-colors flex items-center justify-center gap-2"
              >
                <BookOpen className="w-5 h-5" />
                Lancer le quiz ({module.quiz.length} questions)
              </button>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
