'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import { api } from '@/lib/api';
import { AlertTriangle, Shield, Phone, FileText, ArrowRight } from 'lucide-react';

const categoryIcons = {
  'incident': AlertTriangle,
  'prévention': Shield,
  'contact': Phone,
  'procédure': FileText
};

const priorityColors = {
  'critique': 'bg-red-100 text-red-700 border-red-300',
  'haute': 'bg-orange-100 text-orange-700 border-orange-300',
  'moyenne': 'bg-yellow-100 text-yellow-700 border-yellow-300',
  'basse': 'bg-green-100 text-green-700 border-green-300'
};

export default function SOS() {
  const router = useRouter();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    loadCards();
  }, [selectedCategory]);

  const loadCards = async () => {
    try {
      const filters = selectedCategory !== 'all' ? { category: selectedCategory } : {};
      const data = await api.getSOSCards(filters);
      setCards(data.cards);
    } catch (error) {
      console.error('Error loading SOS cards:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryIcon = (category) => {
    const Icon = categoryIcons[category] || AlertTriangle;
    return Icon;
  };

  const categories = [
    { value: 'all', label: 'Toutes' },
    { value: 'incident', label: 'Incidents' },
    { value: 'prévention', label: 'Prévention' },
    { value: 'contact', label: 'Contacts' },
    { value: 'procédure', label: 'Procédures' }
  ];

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

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900">SOS Urgence</h1>
            </div>
            <p className="text-gray-600">Fiches réflexes en cas d'incident de sécurité</p>
          </div>

          <div className="mb-6">
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category.value
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {cards.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <AlertTriangle className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucune fiche disponible</h3>
              <p className="text-gray-600">Les fiches SOS seront bientôt disponibles.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cards.map((card) => {
                const Icon = getCategoryIcon(card.category);
                const priorityClass = priorityColors[card.priority] || priorityColors.moyenne;
                
                return (
                  <div
                    key={card.id}
                    className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer group"
                    onClick={() => router.push(`/sos/${card.id}`)}
                  >
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-600 transition-colors">
                          <Icon className="w-6 h-6 text-red-600 group-hover:text-white transition-colors" />
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${priorityClass}`}>
                          {card.priority}
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {card.description}
                      </p>

                      <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <FileText className="w-4 h-4" />
                          <span>{card.stepsCount} étapes</span>
                        </div>
                        {card.contactsCount > 0 && (
                          <div className="flex items-center gap-1">
                            <Phone className="w-4 h-4" />
                            <span>{card.contactsCount} contacts</span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <div className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                          {card.category}
                        </div>
                        <div className="flex items-center gap-2 text-red-600 font-medium text-sm group-hover:gap-3 transition-all">
                          Consulter
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}
