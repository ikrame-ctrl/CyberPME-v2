'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import { api } from '@/lib/api';
import { ArrowLeft, AlertTriangle, CheckCircle, Phone, Mail, User } from 'lucide-react';

const priorityColors = {
  'critique': 'bg-red-100 text-red-700 border-red-300',
  'haute': 'bg-orange-100 text-orange-700 border-orange-300',
  'moyenne': 'bg-yellow-100 text-yellow-700 border-yellow-300',
  'basse': 'bg-green-100 text-green-700 border-green-300'
};

export default function SOSCardDetail() {
  const router = useRouter();
  const params = useParams();
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completedSteps, setCompletedSteps] = useState([]);

  useEffect(() => {
    if (params.id) {
      loadCard();
    }
  }, [params.id]);

  const loadCard = async () => {
    try {
      const data = await api.getSOSCard(params.id);
      setCard(data.card);
    } catch (error) {
      console.error('Error loading SOS card:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleStepCompletion = (stepIndex) => {
    setCompletedSteps(prev => {
      if (prev.includes(stepIndex)) {
        return prev.filter(i => i !== stepIndex);
      } else {
        return [...prev, stepIndex];
      }
    });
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

  if (!card) {
    return (
      <ProtectedRoute>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <AlertTriangle className="w-16 h-16 mx-auto mb-4 text-red-500" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Fiche non trouvée</h2>
            <button
              onClick={() => router.push('/sos')}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Retour aux fiches SOS
            </button>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  const priorityClass = priorityColors[card.priority] || priorityColors.moyenne;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <button
              onClick={() => router.push('/sos')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux fiches SOS
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-red-600" />
                  </div>
                  <div className={`px-4 py-2 rounded-lg text-sm font-semibold border ${priorityClass}`}>
                    Priorité {card.priority}
                  </div>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-3">{card.title}</h1>
                <p className="text-gray-600 mb-4">{card.description}</p>
                
                <div className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                  {card.category}
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Étapes à suivre
              </h2>
              <div className="space-y-3">
                {card.steps.map((step, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                      completedSteps.includes(index)
                        ? 'border-green-300 bg-green-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                    onClick={() => toggleStepCompletion(index)}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold ${
                        completedSteps.includes(index)
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-200 text-gray-700'
                      }`}>
                        {completedSteps.includes(index) ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {step.title || `Étape ${index + 1}`}
                        </h3>
                        <p className="text-gray-700">{step.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-3 italic">
                💡 Cliquez sur une étape pour la marquer comme complétée
              </p>
            </div>

            {card.contacts && card.contacts.length > 0 && (
              <div className="pt-6 border-t border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-blue-600" />
                  Contacts d'urgence
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {card.contacts.map((contact, index) => (
                    <div key={index} className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                          <User className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">{contact.name}</h3>
                          {contact.role && (
                            <p className="text-sm text-gray-600 mb-2">{contact.role}</p>
                          )}
                          {contact.phone && (
                            <a
                              href={`tel:${contact.phone}`}
                              className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 mb-1"
                            >
                              <Phone className="w-4 h-4" />
                              {contact.phone}
                            </a>
                          )}
                          {contact.email && (
                            <a
                              href={`mailto:${contact.email}`}
                              className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700"
                            >
                              <Mail className="w-4 h-4" />
                              {contact.email}
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Important</h3>
                <p className="text-gray-700 text-sm">
                  En cas d'incident grave, contactez immédiatement votre responsable informatique
                  et les autorités compétentes si nécessaire. Ne tentez pas de résoudre seul un
                  problème complexe qui pourrait aggraver la situation.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
