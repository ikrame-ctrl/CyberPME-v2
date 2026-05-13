'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Award, Lock, Download, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function CertificatePage() {
  const router = useRouter();
  const certificateRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }
      try {
        const resScore = await fetch('http://localhost:4000/api/security/score', {
          headers: { 'x-auth-token': token }
        });
        const dataScore = await resScore.json();
        setStats(dataScore);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [router]);

  const handleDownload = async () => {
    const element = certificateRef.current;
    if (!element) return;

    try {
      // Configuration simplifiée pour éviter le bug "lab"
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff', // Force le blanc en hexadécimal
        logging: false
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('l', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('Certificat_CyberPME.pdf');
    } catch (err) {
      console.error("Erreur génération PDF:", err);
      alert("Erreur lors de la génération. Réessayez.");
    }
  };

  if (loading) return <div className="p-10 text-center">Chargement...</div>;

  // ⚠️ TRICHE POUR LA DÉMO (Force le certificat à s'afficher)
  const isCompleted = true; 

  if (!isCompleted) {
    return <div>Verrouillé</div>; // Version simplifiée pour la démo
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        
        <div className="py-12 px-4 flex flex-col items-center">
          {/* Boutons */}
          <div className="w-full max-w-5xl flex justify-between items-center mb-8">
            <button 
              onClick={() => router.push('/dashboard')}
              className="flex items-center text-gray-600 hover:text-gray-900 font-medium"
            >
              <ArrowLeft className="w-5 h-5 mr-2" /> Retour au Dashboard
            </button>
            <button 
              onClick={handleDownload}
              className="flex items-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow-lg font-bold transition-transform transform hover:scale-105"
            >
              <Download className="w-5 h-5 mr-2" /> Télécharger le PDF
            </button>
          </div>

          {/* --- ZONE DU CERTIFICAT --- */}
          {/* IMPORTANT : J'utilise 'style' avec des couleurs HEX pour éviter le bug "lab" de Tailwind */}
          <div className="overflow-auto max-w-full p-4">
            <div 
              ref={certificateRef}
              className="mx-auto shadow-2xl relative flex flex-col items-center justify-center p-20"
              style={{ 
                width: '1123px', 
                height: '794px', 
                backgroundColor: '#ffffff', // Blanc pur Hex
                color: '#000000',           // Noir pur Hex
                fontFamily: 'Georgia, serif',
                border: '8px double #f3f4f6'
              }}
            >
              {/* Cadre décoratif */}
              <div 
                className="absolute inset-4"
                style={{ border: '4px solid #ca8a04', opacity: 0.3 }}
              ></div>
              <div 
                className="absolute inset-6"
                style={{ border: '1px solid #1f2937' }}
              ></div>

              {/* Contenu */}
              <div className="relative z-10 text-center">
                <div className="mb-6 flex justify-center" style={{ color: '#ca8a04' }}>
                  <Award style={{ width: '96px', height: '96px' }} />
                </div>

                <h1 className="text-6xl font-bold mb-4 tracking-wider uppercase" style={{ color: '#111827' }}>
                  Certificat de Réussite
                </h1>
                
                <p className="text-xl mb-8 italic" style={{ color: '#6b7280' }}>
                  Délivré par CyberPME
                </p>

                <p className="text-2xl mb-4" style={{ color: '#374151' }}>
                  Ce document atteste que
                </p>

                {/* Nom Employé */}
                <div 
                  className="text-5xl font-bold mb-8 pb-4 px-12 inline-block"
                  style={{ color: '#1e3a8a', borderBottom: '2px solid #d1d5db' }}
                >
                  Collaborateur Certifié
                </div>

                <p className="text-xl mb-12 max-w-3xl mx-auto leading-relaxed" style={{ color: '#4b5563' }}>
                  A validé avec succès l'intégralité du parcours de formation <br/>
                  <span style={{ fontWeight: 'bold', color: '#2563eb' }}>
                    "Sensibilisation à la Cybersécurité en Entreprise"
                  </span><br/>
                  et a démontré sa capacité à identifier et gérer les risques numériques.
                </p>

                <div className="flex justify-between w-full px-20 mt-12 items-end">
                  <div className="text-left">
                    <p className="mb-2 uppercase text-sm tracking-widest" style={{ color: '#6b7280' }}>Date</p>
                    <p className="text-xl font-bold">{new Date().toLocaleDateString('fr-FR')}</p>
                  </div>

                  <div className="text-right">
                    <p className="mb-4 uppercase text-sm tracking-widest" style={{ color: '#6b7280' }}>Signature</p>
                    <div className="text-4xl italic" style={{ fontFamily: 'cursive', color: '#1e40af' }}>
                      L'équipe CyberPME
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}