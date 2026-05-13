'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import { api } from '@/lib/api';
// J'ai ajouté l'icône 'Award' dans les imports
import { Shield, TrendingUp, BookOpen, AlertTriangle, CheckCircle, Clock, ArrowRight, Award } from 'lucide-react';

export default function Dashboard() {
  const router = useRouter();
  const [scoreData, setScoreData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const data = await api.getSecurityScore();
      setScoreData(data);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

const getScoreStatus = (score) => {
    if (score >= 1000) return { label: 'Excellent', color: 'text-green-600', bg: 'bg-green-100' };
    if (score >= 700) return { label: 'Bon', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (score >= 400) return { label: 'Moyen', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { label: 'À risque', color: 'text-red-600', bg: 'bg-red-100' };
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </ProtectedRoute>
    );
  }

  const status = getScoreStatus(scoreData?.score || 0);
  
  // Vérification si l'utilisateur a fini la formation (100%)
  const isCertified = scoreData?.completionRate === 100;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Tableau de bord</h1>
            <p className="text-gray-600">Vue d'ensemble de votre progression en cybersécurité</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Carte Score (Gauche) */}
            <div className="md:col-span-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-lg p-8 text-white">
              <div className="flex items-start justify-between mb-6">
                <div>
            <div className="flex items-baseline gap-3">
  <h2 className="text-5xl font-bold">{scoreData?.score || 0}</h2>
  {/* Modifiez juste ce chiffre ici 👇 */}
  <span className="text-2xl text-blue-100">/ 1210</span>
</div>
                </div>
                <div className={`px-4 py-2 ${status.bg} ${status.color} rounded-lg font-semibold`}>
                  {status.label}
                </div>
              </div>
              
              <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-blue-100">Progression</span>
                  <span className="text-sm font-semibold">{scoreData?.completionRate || 0}%</span>
                </div>
                <div className="w-full bg-white/30 rounded-full h-2">
                  <div
                    className="bg-white rounded-full h-2 transition-all duration-500"
                    style={{ width: `${scoreData?.completionRate || 0}%` }}
                  ></div>
                </div>
                <p className="text-sm text-blue-100 mt-2">
                  {scoreData?.completedModules || 0} / {scoreData?.totalModules || 0} modules complétés
                </p>
              </div>
            </div>

            {/* Carte Modules Complétés (Droite) */}
            <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Modules complétés</p>
                  <p className="text-2xl font-bold text-gray-900">{scoreData?.completedModules || 0}</p>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-200">
                {isCertified ? (
                  <p className="text-sm text-green-600 font-bold">
                    🎉 Félicitations, vous avez tout terminé !
                  </p>
                ) : (
                  <p className="text-sm text-gray-600">
                    Il vous reste { (scoreData?.totalModules || 0) - (scoreData?.completedModules || 0) } modules.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Historique Activité */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">Dernière activité</h3>
                <Clock className="w-5 h-5 text-gray-400" />
              </div>
              
              {scoreData?.recentAttempts && scoreData.recentAttempts.length > 0 ? (
                <div className="space-y-3">
                  {scoreData.recentAttempts.slice(0, 5).map((attempt, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{attempt.moduleTitle}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(attempt.completedAt).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          attempt.passed ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {attempt.score}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <BookOpen className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p>Aucune activité récente</p>
                  <p className="text-sm">Commencez un module pour voir votre progression</p>
                </div>
              )}
            </div>

            {/* Actions Recommandées */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Actions recommandées</h3>
              
              <div className="space-y-4">
                
                {/* --- LOGIQUE DU CERTIFICAT ICI --- */}
                {isCertified ? (
                  // SI 100% : Affiche la Carte Or Certificat
                  <div className="p-4 bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-yellow-800 mb-1">Certificat Disponible !</h4>
                        <p className="text-sm text-yellow-700 mb-3">
                          Bravo ! Vous avez validé tous les modules. Téléchargez votre preuve de réussite.
                        </p>
                        <button
                          onClick={() => router.push('/certificate')}
                          className="flex items-center gap-2 bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors shadow-sm"
                        >
                          Récupérer mon Certificat
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  // SI < 100% : Affiche la carte Bleue Formation
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <BookOpen className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-1">Continuer la formation</h4>
                        <p className="text-sm text-gray-600 mb-3">
                          Complétez les modules pour améliorer votre score de sécurité
                        </p>
                        <button
                          onClick={() => router.push('/training')}
                          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm"
                        >
                          Voir les modules
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Carte Rouge SOS (Toujours visible) */}
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">Fiches SOS Urgence</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Consultez les procédures en cas d'incident de sécurité
                      </p>
                      <button
                        onClick={() => router.push('/sos')}
                        className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium text-sm"
                      >
                        Voir les fiches
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}