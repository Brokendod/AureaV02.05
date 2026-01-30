'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getUserProfile, UserProfile } from '@/lib/user-profile';
import { calculateNatalChart, SIGN_DESCRIPTIONS, ZODIAC_SYMBOLS, ZodiacSign } from '@/lib/astro';
import { generateSynastryReport, SynastryReport } from '@/lib/synastry-premium';
import { incrementCounter, unlockBadge } from '@/lib/gamification';

// ============================================
// COMPOSANTS
// ============================================

function BottomNav({ active }: { active: string }) {
  const items = [
    { id: 'home', label: 'Accueil', icon: '◯', href: '/home' },
    { id: 'chart', label: 'Thème', icon: '◐', href: '/chart' },
    { id: 'calendar', label: 'Calendrier', icon: '▦', href: '/calendar' },
    { id: 'synastry', label: 'Synastrie', icon: '♡', href: '/synastry' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-[88px] bg-[var(--aurea-cream)] border-t border-[var(--aurea-cream-dark)] flex justify-around items-start pt-4 z-50">
      {items.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          className={`flex flex-col items-center gap-1.5 ${
            active === item.id ? 'opacity-100' : 'opacity-35'
          } transition-opacity`}
        >
          <span className="text-xl h-6 flex items-center">{item.icon}</span>
          <span className="text-[9px] uppercase tracking-wide">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

function PartnerForm({ onSubmit }: { onSubmit: (data: PartnerData) => void }) {
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('12:00');
  const [birthPlace, setBirthPlace] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && birthDate) {
      onSubmit({ name, birthDate, birthTime, birthPlace: birthPlace || 'Paris' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="px-8 space-y-5">
      <div>
        <label className="block text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-2">
          Prénom
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Prénom du partenaire"
          className="w-full p-4 bg-transparent border border-[var(--aurea-cream-dark)] text-sm focus:border-[var(--aurea-black)] outline-none transition-colors"
          required
        />
      </div>
      
      <div>
        <label className="block text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-2">
          Date de naissance
        </label>
        <input
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          className="w-full p-4 bg-transparent border border-[var(--aurea-cream-dark)] text-sm focus:border-[var(--aurea-black)] outline-none transition-colors"
          required
        />
      </div>
      
      <div>
        <label className="block text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-2">
          Heure de naissance
        </label>
        <input
          type="time"
          value={birthTime}
          onChange={(e) => setBirthTime(e.target.value)}
          className="w-full p-4 bg-transparent border border-[var(--aurea-cream-dark)] text-sm focus:border-[var(--aurea-black)] outline-none transition-colors"
        />
        <p className="text-xs text-[var(--aurea-gray)] mt-1">Optionnel - améliore la précision</p>
      </div>
      
      <div>
        <label className="block text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-2">
          Lieu de naissance
        </label>
        <input
          type="text"
          value={birthPlace}
          onChange={(e) => setBirthPlace(e.target.value)}
          placeholder="Ville, Pays"
          className="w-full p-4 bg-transparent border border-[var(--aurea-cream-dark)] text-sm focus:border-[var(--aurea-black)] outline-none transition-colors"
        />
        <p className="text-xs text-[var(--aurea-gray)] mt-1">Optionnel - pour calculer l&apos;ascendant</p>
      </div>
      
      <button
        type="submit"
        className="w-full p-4 bg-[var(--aurea-black)] text-[var(--aurea-cream)] text-xs uppercase tracking-widest hover:bg-[var(--aurea-black-soft)] transition-colors"
      >
        Calculer la compatibilité
      </button>
    </form>
  );
}

function CoupleDisplay({ 
  user, 
  partner 
}: { 
  user: { name: string; sign: ZodiacSign };
  partner: { name: string; sign: ZodiacSign };
}) {
  return (
    <div className="flex justify-center items-center gap-8 py-8">
      <div className="text-center">
        <div className="w-[72px] h-[72px] rounded-full bg-[var(--aurea-black)] text-[var(--aurea-cream)] flex items-center justify-center mx-auto mb-3">
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem' }}>
            {user.name.charAt(0)}
          </span>
        </div>
        <p className="text-sm mb-1">{user.name}</p>
        <p className="text-xs text-[var(--aurea-gray)]">
          {ZODIAC_SYMBOLS[user.sign]} {SIGN_DESCRIPTIONS[user.sign].nameFr}
        </p>
      </div>
      
      <div className="flex flex-col items-center gap-1">
        <div className="w-10 h-px bg-[var(--aurea-cream-darker)]" />
        <div className="w-2 h-2 rounded-full bg-[var(--aurea-terracotta)]" />
        <div className="w-10 h-px bg-[var(--aurea-cream-darker)]" />
      </div>
      
      <div className="text-center">
        <div className="w-[72px] h-[72px] rounded-full border border-[var(--aurea-black)] flex items-center justify-center mx-auto mb-3">
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem' }}>
            {partner.name.charAt(0)}
          </span>
        </div>
        <p className="text-sm mb-1">{partner.name}</p>
        <p className="text-xs text-[var(--aurea-gray)]">
          {ZODIAC_SYMBOLS[partner.sign]} {SIGN_DESCRIPTIONS[partner.sign].nameFr}
        </p>
      </div>
    </div>
  );
}

function ScoreDisplay({ score, category }: { score: number; category: SynastryReport['category'] }) {
  const categoryConfig = {
    soulmate: { label: 'Âmes Sœurs', description: 'Compatibilité exceptionnelle' },
    complementary: { label: 'Complémentaires', description: 'Équilibre naturel' },
    growth: { label: 'Croissance', description: 'Apprentissage mutuel' },
    challenging: { label: 'Défi', description: 'Travail nécessaire' },
    karmic: { label: 'Karmique', description: 'Leçons de vie' }
  };

  const config = categoryConfig[category];

  return (
    <div className="mx-8 p-6 bg-[var(--aurea-cream-dark)] text-center">
      <p style={{ fontFamily: 'var(--font-serif)', fontSize: '4.5rem', fontWeight: 300, lineHeight: 1 }}>
        {score}
      </p>
      <p className="text-xs text-[var(--aurea-gray)] uppercase tracking-widest mb-4">
        Compatibilité globale
      </p>
      <span className="inline-block px-5 py-2 bg-[var(--aurea-black)] text-[var(--aurea-cream)] text-[10px] uppercase tracking-widest">
        {config.label}
      </span>
    </div>
  );
}

function ScoreBars({ scores }: { scores: SynastryReport['scores'] }) {
  const labels: Record<string, string> = {
    romantic: 'Chimie romantique',
    emotional: 'Connexion émotionnelle',
    intellectual: 'Communication',
    physical: 'Attraction physique',
    longTerm: 'Durabilité',
    friendship: 'Amitié'
  };

  const displayScores = ['romantic', 'emotional', 'intellectual', 'physical', 'longTerm', 'friendship'];

  return (
    <div className="px-8 py-6">
      <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-4">
        Détails
      </p>
      {displayScores.map((key) => {
        const score = scores[key as keyof typeof scores];
        const isHighlight = score > 80;
        
        return (
          <div key={key} className="mb-5">
            <div className="flex justify-between mb-2">
              <span className="text-xs">{labels[key]}</span>
              <span className="text-xs text-[var(--aurea-gray)]">{score}%</span>
            </div>
            <div className="h-0.5 bg-[var(--aurea-cream-dark)]">
              <div 
                className={`h-full transition-all duration-700 ${
                  isHighlight ? 'bg-[var(--aurea-terracotta)]' : 'bg-[var(--aurea-black)]'
                }`}
                style={{ width: `${score}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ReportSummary({ report }: { report: SynastryReport }) {
  return (
    <div className="px-8 py-6">
      <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-4">
        Résumé
      </p>
      <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', lineHeight: 1.7 }}>
        {report.summary}
      </p>
      
      {report.strengthsToNurture.length > 0 && (
        <div className="mt-6">
          <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-3">
            Points forts
          </p>
          <div className="space-y-2">
            {report.strengthsToNurture.slice(0, 3).map((strength, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-[var(--aurea-sage)]">●</span>
                <p className="text-sm">{strength}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {report.areasToWorkOn.length > 0 && (
        <div className="mt-6">
          <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-3">
            Défis à surmonter
          </p>
          <div className="space-y-2">
            {report.areasToWorkOn.slice(0, 3).map((area, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-[var(--aurea-terracotta)]">●</span>
                <p className="text-sm">{area}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================
// TYPES
// ============================================

interface PartnerData {
  name: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
}

// ============================================
// PAGE PRINCIPALE
// ============================================

export default function SynastryPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [report, setReport] = useState<SynastryReport | null>(null);
  const [partnerData, setPartnerData] = useState<PartnerData | null>(null);
  const [partnerSign, setPartnerSign] = useState<ZodiacSign | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  useEffect(() => {
    const userProfile = getUserProfile();
    
    if (!userProfile) {
      router.push('/onboarding');
      return;
    }
    
    setProfile(userProfile);
    setIsLoading(false);
  }, [router]);

  const handlePartnerSubmit = async (data: PartnerData) => {
    if (!profile) return;
    
    setIsCalculating(true);
    setPartnerData(data);
    
    // Calculer le thème du partenaire
    const partnerBirthDate = new Date(data.birthDate);
    // Coordonnées par défaut (Paris) si non spécifié
    const partnerChart = calculateNatalChart(
      partnerBirthDate,
      data.birthTime,
      48.8566, // Paris lat
      2.3522   // Paris lon
    );
    
    // Sauvegarder le signe solaire du partenaire
    setPartnerSign(partnerChart.sun.sign);
    
    // Générer le rapport
    const synastryReport = generateSynastryReport(
      profile.natalChart,
      partnerChart,
      profile.name,
      data.name
    );
    
    setReport(synastryReport);
    setIsCalculating(false);
    
    // Track
    incrementCounter('synastryCalculations');
    
    // Check for perfect match badge
    if (synastryReport.scores.overall >= 90) {
      unlockBadge('perfect_match');
    }
  };

  const resetReport = () => {
    setReport(null);
    setPartnerData(null);
    setPartnerSign(null);
  };

  if (isLoading || !profile) {
    return (
      <div className="min-h-screen bg-[var(--aurea-cream)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border border-[var(--aurea-black)] rounded-full mx-auto mb-4 animate-pulse" />
          <p className="text-sm text-[var(--aurea-gray)]">Chargement...</p>
        </div>
      </div>
    );
  }

  if (isCalculating) {
    return (
      <div className="min-h-screen bg-[var(--aurea-cream)] flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">♡</div>
          <p className="text-sm text-[var(--aurea-gray)]">Calcul en cours...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--aurea-cream)] pb-28">
      <header className="pt-16 px-8 pb-6 text-center">
        <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-2">
          Compatibilité
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 400 }}>
          {report ? 'Votre Synastrie' : 'Nouvelle Synastrie'}
        </h1>
      </header>

      {!report ? (
        <PartnerForm onSubmit={handlePartnerSubmit} />
      ) : (
        <>
          <CoupleDisplay
            user={{ name: profile.name, sign: profile.natalChart.sun.sign }}
            partner={{ name: partnerData!.name, sign: partnerSign || 'Aries' }}
          />
          
          <ScoreDisplay score={report.scores.overall} category={report.category} />
          
          <ScoreBars scores={report.scores} />
          
          <ReportSummary report={report} />
          
          <div className="px-8 mt-6">
            <button
              onClick={resetReport}
              className="w-full p-4 border border-[var(--aurea-black)] text-xs uppercase tracking-widest hover:bg-[var(--aurea-black)] hover:text-[var(--aurea-cream)] transition-colors"
            >
              Nouvelle analyse
            </button>
          </div>
        </>
      )}

      <BottomNav active="synastry" />
    </main>
  );
}
