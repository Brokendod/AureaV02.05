'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getUserProfile, UserProfile } from '@/lib/user-profile';
import { getCurrentTransits, SIGN_DESCRIPTIONS, ZODIAC_SYMBOLS, PLANET_MEANINGS, Planet, ZodiacSign } from '@/lib/astro';
import { generateDailyTransitSummary, DailyTransitSummary, PersonalTransit } from '@/lib/personal-transits';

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

function TransitSummaryCard({ summary }: { summary: DailyTransitSummary }) {
  const energyColors = {
    powerful: 'text-[var(--aurea-terracotta)]',
    supportive: 'text-[var(--aurea-sage)]',
    neutral: 'text-[var(--aurea-gray)]',
    challenging: 'text-[#D4A043]'
  };

  return (
    <div className="mx-8 mb-8 p-5 bg-[var(--aurea-cream-dark)]">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-1">
            Énergie du jour
          </p>
          <p className={`text-sm font-medium ${energyColors[summary.overallEnergy]}`}>
            {summary.overallEnergy === 'powerful' ? 'Intense' :
             summary.overallEnergy === 'supportive' ? 'Favorable' :
             summary.overallEnergy === 'challenging' ? 'Délicat' : 'Neutre'}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm">{ZODIAC_SYMBOLS[summary.moonSign]} {SIGN_DESCRIPTIONS[summary.moonSign].nameFr}</p>
          <p className="text-xs text-[var(--aurea-gray)]">{summary.moonPhase}</p>
        </div>
      </div>
      <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', lineHeight: 1.6 }}>
        {summary.headline}
      </p>
    </div>
  );
}

function TransitCard({ transit }: { transit: PersonalTransit }) {
  const categoryColors: Record<string, string> = {
    opportunity: 'bg-[var(--aurea-sage)]',
    challenge: 'bg-[var(--aurea-terracotta)]',
    transformation: 'bg-[#D4A043]',
    growth: 'bg-[var(--aurea-sage)]',
    reflection: 'bg-[var(--aurea-gray-light)]'
  };

  const intensityLevels: Record<string, number> = {
    low: 1,
    medium: 2,
    high: 4,
    critical: 5
  };

  const aspectSymbols: Record<string, string> = {
    conjunction: '☌',
    opposition: '☍',
    trine: '△',
    square: '□',
    sextile: '⚹'
  };

  const intensityNum = intensityLevels[transit.intensity] || 2;
  const colorClass = categoryColors[transit.category] || 'bg-[var(--aurea-gray-light)]';

  return (
    <div className="py-5 border-b border-[var(--aurea-cream-dark)] last:border-0">
      <div className="flex items-start gap-4">
        <div className={`w-1.5 h-1.5 rounded-full mt-2 ${colorClass}`} />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{PLANET_MEANINGS[transit.transitPlanet].symbol}</span>
            <span className="text-xs text-[var(--aurea-gray)]">
              {transit.aspectType ? aspectSymbols[transit.aspectType] || transit.aspectType : '→'}
            </span>
            <span className="text-lg">
              {transit.natalPlanet === 'Ascendant' ? '↑' : PLANET_MEANINGS[transit.natalPlanet as Planet]?.symbol || ''}
            </span>
          </div>
          <p className="text-sm mb-1">
            {PLANET_MEANINGS[transit.transitPlanet].name} {transit.aspectType || 'en'} {transit.natalPlanet === 'Ascendant' ? 'Ascendant' : PLANET_MEANINGS[transit.natalPlanet as Planet]?.name || transit.natalPlanet}
          </p>
          <p className="text-xs text-[var(--aurea-gray)]">
            {transit.interpretation.summary}
          </p>
          {transit.interpretation.advice && (
            <p className="text-xs text-[var(--aurea-terracotta)] mt-2">
              💡 {transit.interpretation.advice}
            </p>
          )}
        </div>
        <div className="text-right">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <div 
                key={i}
                className={`w-1.5 h-1.5 rounded-full ${
                  i <= intensityNum ? colorClass : 'bg-[var(--aurea-cream-dark)]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CurrentPositions() {
  const transits = getCurrentTransits();
  const planets: Planet[] = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'];

  return (
    <div className="mx-8 mb-8">
      <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-4">
        Positions actuelles
      </p>
      <div className="grid grid-cols-4 gap-3">
        {planets.map((planet) => (
          <div key={planet} className="text-center">
            <p className="text-lg mb-1">{PLANET_MEANINGS[planet].symbol}</p>
            <p className="text-xs">{ZODIAC_SYMBOLS[transits[planet].sign]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================
// PAGE PRINCIPALE
// ============================================

export default function TransitsPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [summary, setSummary] = useState<DailyTransitSummary | null>(null);

  useEffect(() => {
    const userProfile = getUserProfile();
    
    if (!userProfile) {
      router.push('/onboarding');
      return;
    }
    
    setProfile(userProfile);
    
    const transitSummary = generateDailyTransitSummary(userProfile.natalChart);
    setSummary(transitSummary);
    
    setIsLoading(false);
  }, [router]);

  if (isLoading || !profile || !summary) {
    return (
      <div className="min-h-screen bg-[var(--aurea-cream)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border border-[var(--aurea-black)] rounded-full mx-auto mb-4 animate-pulse" />
          <p className="text-sm text-[var(--aurea-gray)]">Chargement...</p>
        </div>
      </div>
    );
  }

  const today = new Date();

  return (
    <main className="min-h-screen bg-[var(--aurea-cream)] pb-28">
      <header className="pt-16 px-8 pb-6">
        <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-2">
          {today.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 400 }}>
          Transits du Jour
        </h1>
      </header>

      <TransitSummaryCard summary={summary} />
      
      <CurrentPositions />

      <div className="px-8">
        <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-4">
          Transits personnels ({summary.personalTransits.length})
        </p>
        {summary.personalTransits.length > 0 ? (
          summary.personalTransits.map((transit, i) => (
            <TransitCard key={i} transit={transit} />
          ))
        ) : (
          <p className="text-sm text-[var(--aurea-gray)] py-4">
            Aucun transit majeur aujourd&apos;hui. Profitez de cette accalmie cosmique.
          </p>
        )}
      </div>

      <BottomNav active="transits" />
    </main>
  );
}
