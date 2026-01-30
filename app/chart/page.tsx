'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ZODIAC_SYMBOLS, 
  SIGN_DESCRIPTIONS, 
  PLANET_MEANINGS,
  Planet,
  ZodiacSign,
  NatalChartData
} from '@/lib/astro';
import { getUserProfile, UserProfile } from '@/lib/user-profile';
import { SUN_IN_SIGNS, MOON_IN_SIGNS, RISING_IN_SIGNS } from '@/lib/detailed-interpretations';
import { incrementCounter } from '@/lib/gamification';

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
    <nav className="fixed bottom-0 left-0 right-0 h-[88px] bg-[var(--aurea-cream)] border-t border-[var(--aurea-cream-dark)] flex justify-around items-start pt-4 pb-safe z-50">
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

function MinimalWheel({ chart }: { chart: NatalChartData }) {
  const planets: Planet[] = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'];
  
  const getPosition = (sign: ZodiacSign, degree: number) => {
    const signs: ZodiacSign[] = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 
                                  'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
    const index = signs.indexOf(sign);
    const totalDegree = index * 30 + degree;
    const angle = (totalDegree - 90) * (Math.PI / 180);
    const radius = 85;
    return {
      x: 110 + radius * Math.cos(angle),
      y: 110 + radius * Math.sin(angle)
    };
  };

  return (
    <div className="flex justify-center py-6">
      <svg width="220" height="220" viewBox="0 0 220 220">
        {/* Cercle extérieur */}
        <circle cx="110" cy="110" r="100" fill="none" stroke="var(--aurea-black)" strokeWidth="1" />
        {/* Cercle intérieur */}
        <circle cx="110" cy="110" r="70" fill="none" stroke="var(--aurea-cream-dark)" strokeWidth="1" />
        {/* Cercle central */}
        <circle cx="110" cy="110" r="30" fill="none" stroke="var(--aurea-cream-dark)" strokeWidth="1" />
        
        {/* Symbole central - Soleil */}
        <text x="110" y="116" textAnchor="middle" fontSize="20" fill="var(--aurea-black)">
          {ZODIAC_SYMBOLS[chart.sun.sign]}
        </text>
        
        {/* Planètes positionnées */}
        {planets.map((planet) => {
          const position = chart.planets[planet];
          const pos = getPosition(position.sign, position.degree);
          return (
            <text 
              key={planet}
              x={pos.x} 
              y={pos.y + 5}
              textAnchor="middle" 
              fontSize="14" 
              fill="var(--aurea-black)"
            >
              {PLANET_MEANINGS[planet].symbol}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

function BigThreeSection({ chart }: { chart: NatalChartData }) {
  const items = [
    { 
      symbol: '☉', 
      label: 'Soleil', 
      sign: chart.sun.sign, 
      degree: chart.sun.degree,
      meaning: 'Identité & Ego'
    },
    { 
      symbol: '☽', 
      label: 'Lune', 
      sign: chart.moon.sign, 
      degree: chart.moon.degree,
      meaning: 'Émotions & Intuition'
    },
    { 
      symbol: '↑', 
      label: 'Ascendant', 
      sign: chart.rising.sign, 
      degree: chart.rising.degree,
      meaning: 'Image & Apparence'
    },
  ];

  return (
    <div className="px-8 mb-8">
      <div className="grid grid-cols-3 gap-4">
        {items.map((item, i) => (
          <div 
            key={item.label} 
            className={`text-center ${i === 0 ? 'bg-[var(--aurea-black)] text-[var(--aurea-cream)] p-4' : 'p-4 border border-[var(--aurea-cream-dark)]'}`}
          >
            <span className="text-2xl block mb-2">{item.symbol}</span>
            <p className="text-[9px] uppercase tracking-widest opacity-60 mb-1">{item.label}</p>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem' }}>
              {SIGN_DESCRIPTIONS[item.sign].nameFr}
            </p>
            <p className="text-[10px] opacity-50 mt-1">{Math.round(item.degree)}°</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PlanetList({ chart }: { chart: NatalChartData }) {
  const planets: Planet[] = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];

  return (
    <div className="px-8">
      <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--aurea-gray)] mb-4">
        Positions planétaires
      </p>
      
      {planets.map((planet) => {
        const position = chart.planets[planet];
        const info = PLANET_MEANINGS[planet];
        
        return (
          <div 
            key={planet}
            className="flex items-center py-3.5 border-b border-[var(--aurea-cream-dark)] last:border-0"
          >
            <span className="w-10 text-lg">{info.symbol}</span>
            <div className="flex-1">
              <p className="text-[13px] font-normal">{info.name}</p>
              <p className="text-[11px] text-[var(--aurea-gray)]">
                {SIGN_DESCRIPTIONS[position.sign].nameFr}
              </p>
            </div>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.95rem' }}>
              {Math.round(position.degree)}°
            </span>
          </div>
        );
      })}
    </div>
  );
}

function InterpretationCard({ 
  title, 
  sign, 
  content 
}: { 
  title: string; 
  sign: ZodiacSign;
  content: { summary: string; traits: string[] };
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mb-4">
      <button 
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left p-4 bg-[var(--aurea-cream-dark)] flex justify-between items-center"
      >
        <div>
          <p className="text-[10px] uppercase tracking-wider text-[var(--aurea-gray)] mb-1">{title}</p>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem' }}>
            {ZODIAC_SYMBOLS[sign]} {SIGN_DESCRIPTIONS[sign].nameFr}
          </p>
        </div>
        <span className="text-lg opacity-50">{expanded ? '−' : '+'}</span>
      </button>
      
      {expanded && (
        <div className="p-4 border-l-2 border-[var(--aurea-terracotta)] ml-4 mt-2">
          <p className="text-sm text-[var(--aurea-black-soft)] leading-relaxed mb-3">
            {content.summary}
          </p>
          <div className="flex flex-wrap gap-2">
            {content.traits.slice(0, 4).map((trait, i) => (
              <span 
                key={i}
                className="text-[10px] uppercase tracking-wider px-2 py-1 bg-[var(--aurea-cream-darker)] text-[var(--aurea-gray)]"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================
// PAGE PRINCIPALE
// ============================================

export default function ChartPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'planets' | 'interpretations'>('overview');

  useEffect(() => {
    const userProfile = getUserProfile();
    
    if (!userProfile) {
      router.push('/onboarding');
      return;
    }
    
    setProfile(userProfile);
    incrementCounter('chartsViewed');
    setIsLoading(false);
  }, [router]);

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

  const chart = profile.natalChart;
  const birthDate = new Date(profile.birthData.date);

  // Préparer les interprétations
  const sunInterpretation = SUN_IN_SIGNS[chart.sun.sign] || { essence: "Votre essence solaire guide votre chemin.", strengths: ["Unique"] };
  const moonInterpretation = MOON_IN_SIGNS[chart.moon.sign] || { emotionalNature: "Votre lune influence vos émotions.", needs: ["Sécurité"] };
  const risingInterpretation = RISING_IN_SIGNS[chart.rising.sign] || { firstImpression: "Votre ascendant façonne votre image.", approachToLife: "Présence authentique" };

  return (
    <main className="min-h-screen bg-[var(--aurea-cream)] pb-28">
      {/* Header */}
      <header className="pt-16 px-8 pb-4 text-center">
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 400 }}>
          {profile.name}
        </h1>
        <p className="text-[12px] text-[var(--aurea-gray)] mt-1">
          {birthDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
          {profile.birthData.time && ` · ${profile.birthData.time}`}
          {profile.birthData.location.city && ` · ${profile.birthData.location.city}`}
        </p>
      </header>

      {/* Tabs */}
      <div className="flex justify-center gap-1 px-8 mb-6">
        {[
          { id: 'overview', label: 'Vue' },
          { id: 'planets', label: 'Planètes' },
          { id: 'interpretations', label: 'Interprétations' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-4 py-2 text-[11px] uppercase tracking-wider transition-colors ${
              activeTab === tab.id 
                ? 'bg-[var(--aurea-black)] text-[var(--aurea-cream)]' 
                : 'text-[var(--aurea-gray)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content based on active tab */}
      {activeTab === 'overview' && (
        <>
          <MinimalWheel chart={chart} />
          <BigThreeSection chart={chart} />
        </>
      )}

      {activeTab === 'planets' && (
        <PlanetList chart={chart} />
      )}

      {activeTab === 'interpretations' && (
        <div className="px-8">
          <InterpretationCard 
            title="Ton Soleil"
            sign={chart.sun.sign}
            content={{
              summary: sunInterpretation.essence,
              traits: sunInterpretation.strengths || []
            }}
          />
          <InterpretationCard 
            title="Ta Lune"
            sign={chart.moon.sign}
            content={{
              summary: moonInterpretation.emotionalNature,
              traits: moonInterpretation.needs || []
            }}
          />
          <InterpretationCard 
            title="Ton Ascendant"
            sign={chart.rising.sign}
            content={{
              summary: risingInterpretation.firstImpression,
              traits: [risingInterpretation.approachToLife]
            }}
          />
        </div>
      )}

      {/* Link to transits */}
      <div className="px-8 mt-8">
        <Link 
          href="/transits"
          className="block w-full p-4 bg-[var(--aurea-cream-dark)] text-center transition-colors hover:bg-[var(--aurea-cream-darker)]"
        >
          <span className="text-[11px] uppercase tracking-wider">Voir les transits actuels →</span>
        </Link>
      </div>

      {/* Bottom Navigation */}
      <BottomNav active="chart" />
    </main>
  );
}
