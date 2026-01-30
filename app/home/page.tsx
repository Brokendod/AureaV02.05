'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import { 
  getCurrentTransits, 
  ZODIAC_SYMBOLS, 
  SIGN_DESCRIPTIONS, 
  PLANET_MEANINGS,
  Planet,
  ZodiacSign,
  NatalChartData 
} from '@/lib/astro';
import { getUserProfile, UserProfile } from '@/lib/user-profile';
import { getMoonPhase, MoonPhaseInfo } from '@/lib/lunar-calendar';
import { updateStreak, getUserAchievements, getStreakMessage } from '@/lib/gamification';
import { generateDailyHoroscope, DailyHoroscope } from '@/lib/daily-horoscope';

// ============================================
// COMPOSANTS
// ============================================

function ConstellationArt() {
  return (
    <div className="w-40 h-40 relative mx-auto my-6">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Lignes de connexion */}
        <path
          d="M20 15 L35 30 L25 45 L50 40 L45 58 L65 52 L58 72 L75 65 L80 82"
          fill="none"
          stroke="var(--aurea-gray-lighter)"
          strokeWidth="0.5"
        />
        {/* Points - pattern diagonal comme les skieurs */}
        <circle cx="20" cy="15" r="2.5" fill="var(--aurea-black)" />
        <circle cx="35" cy="30" r="1.5" fill="var(--aurea-gray-light)" />
        <circle cx="25" cy="45" r="3" fill="var(--aurea-terracotta)" />
        <circle cx="50" cy="40" r="2.5" fill="var(--aurea-black)" />
        <circle cx="45" cy="58" r="1.5" fill="var(--aurea-gray-light)" />
        <circle cx="65" cy="52" r="2.5" fill="var(--aurea-black)" />
        <circle cx="58" cy="72" r="3" fill="var(--aurea-terracotta)" />
        <circle cx="75" cy="65" r="2.5" fill="var(--aurea-black)" />
        <circle cx="80" cy="82" r="1.5" fill="var(--aurea-gray-light)" />
      </svg>
    </div>
  );
}

function StreakBadge({ streak }: { streak: number }) {
  if (streak < 1) return null;
  
  return (
    <div className="flex items-center justify-center gap-2 mb-6">
      <span className="text-xl">🔥</span>
      <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>{streak}</span>
      <span className="text-[10px] uppercase tracking-wider text-[var(--aurea-gray)]">
        {streak === 1 ? 'jour' : 'jours'}
      </span>
    </div>
  );
}

function BigThree({ chart }: { chart: NatalChartData }) {
  const items = [
    { label: 'Soleil', sign: chart.sun.sign, symbol: '☉' },
    { label: 'Lune', sign: chart.moon.sign, symbol: '☽' },
    { label: 'Asc', sign: chart.rising.sign, symbol: '↑' },
  ];

  return (
    <div className="flex justify-between px-8 mb-8">
      {items.map((item) => (
        <div key={item.label} className="text-center">
          <div className="text-2xl mb-2">{item.symbol}</div>
          <p className="text-[9px] uppercase tracking-[0.15em] text-[var(--aurea-gray)] mb-1">
            {item.label}
          </p>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.875rem' }}>
            {SIGN_DESCRIPTIONS[item.sign].nameFr}
          </p>
        </div>
      ))}
    </div>
  );
}

function CosmicMessage({ horoscope }: { horoscope: DailyHoroscope }) {
  return (
    <div className="px-8 mb-8">
      <div className="border-l-2 border-[var(--aurea-terracotta)] pl-5">
        <p style={{ 
          fontFamily: 'var(--font-serif)', 
          fontSize: '1.1rem',
          lineHeight: 1.65,
          color: 'var(--aurea-black-soft)'
        }}>
          {horoscope.mainMessage}
        </p>
      </div>
    </div>
  );
}

function MoonCard({ moonPhase }: { moonPhase: MoonPhaseInfo }) {
  const getMoonVisual = () => {
    const ill = moonPhase.illumination;
    if (ill < 5) return 'bg-[var(--aurea-black)]';
    if (ill > 95) return 'bg-[var(--aurea-cream-dark)] border border-[var(--aurea-black)]';
    if (moonPhase.phase.includes('waning')) {
      return `bg-gradient-to-l from-[var(--aurea-black)] via-[var(--aurea-black)] to-transparent`;
    }
    return `bg-gradient-to-r from-[var(--aurea-black)] via-[var(--aurea-black)] to-transparent`;
  };

  return (
    <div className="flex items-center gap-5 px-8 mb-8">
      <div 
        className={`w-12 h-12 rounded-full ${getMoonVisual()} border border-[var(--aurea-black)] flex-shrink-0`}
      />
      <div>
        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem' }}>
          {moonPhase.phaseFr}
        </p>
        <p className="text-xs text-[var(--aurea-gray)]">
          {ZODIAC_SYMBOLS[moonPhase.sign]} {SIGN_DESCRIPTIONS[moonPhase.sign].nameFr} · {moonPhase.illumination}%
        </p>
      </div>
    </div>
  );
}

function EnergyLevel({ level, type }: { level: number; type: string }) {
  return (
    <div className="px-8 mb-8">
      <p className="text-[9px] uppercase tracking-[0.2em] text-[var(--aurea-gray)] mb-3">
        Énergie du jour
      </p>
      <div className="flex items-center gap-4">
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={`w-6 h-1 ${i <= level ? 'bg-[var(--aurea-terracotta)]' : 'bg-[var(--aurea-cream-dark)]'}`}
            />
          ))}
        </div>
        <span className="text-sm text-[var(--aurea-gray)]">{type}</span>
      </div>
    </div>
  );
}

function TransitsList({ horoscope }: { horoscope: DailyHoroscope }) {
  const getDotColor = (influence: string) => {
    switch (influence) {
      case 'positive': return 'bg-[var(--aurea-sage)]';
      case 'challenging': return 'bg-[var(--aurea-terracotta)]';
      default: return 'bg-[var(--aurea-gray-light)]';
    }
  };

  if (horoscope.transitHighlights.length === 0) return null;

  return (
    <div className="px-8 mb-8">
      <p className="text-[9px] uppercase tracking-[0.2em] text-[var(--aurea-gray)] mb-4">
        Transits du jour
      </p>
      <div>
        {horoscope.transitHighlights.map((transit, i) => (
          <div 
            key={i} 
            className="flex items-start gap-4 py-3 border-b border-[var(--aurea-cream-dark)] last:border-0"
          >
            <div className={`w-1.5 h-1.5 rounded-full mt-1.5 ${getDotColor(transit.influence)}`} />
            <div className="flex-1">
              <p className="text-[13px] mb-0.5">{transit.message}</p>
            </div>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem' }}>
              {PLANET_MEANINGS[transit.planet].symbol}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DailyAffirmation({ affirmation }: { affirmation: string }) {
  return (
    <div className="mx-8 mb-8 p-5 bg-[var(--aurea-cream-dark)]">
      <p className="text-[9px] uppercase tracking-[0.2em] text-[var(--aurea-gray)] mb-3">
        Affirmation du jour
      </p>
      <p style={{ 
        fontFamily: 'var(--font-serif)', 
        fontSize: '1rem',
        fontStyle: 'italic',
        lineHeight: 1.6 
      }}>
        "{affirmation}"
      </p>
    </div>
  );
}

function QuickActions() {
  const actions = [
    { href: '/journal', icon: '◇', label: 'Journal' },
    { href: '/lunar', icon: '☽', label: 'Rituels' },
    { href: '/transits', icon: '↻', label: 'Transits' },
    { href: '/settings', icon: '◎', label: 'Profil' },
  ];

  return (
    <div className="px-8 mb-10 grid grid-cols-4 gap-2">
      {actions.map((action) => (
        <Link 
          key={action.href}
          href={action.href}
          className="p-3 bg-[var(--aurea-cream-dark)] text-center transition-colors hover:bg-[var(--aurea-cream-darker)]"
        >
          <span className="text-lg block mb-1">{action.icon}</span>
          <span className="text-[9px] uppercase tracking-wide">{action.label}</span>
        </Link>
      ))}
    </div>
  );
}

// ============================================
// PAGE PRINCIPALE
// ============================================

export default function HomePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [streak, setStreak] = useState(0);
  const [moonPhase, setMoonPhase] = useState<MoonPhaseInfo | null>(null);
  const [horoscope, setHoroscope] = useState<DailyHoroscope | null>(null);

  useEffect(() => {
    const loadData = () => {
      const userProfile = getUserProfile();
      
      if (!userProfile) {
        router.push('/onboarding');
        return;
      }
      
      setProfile(userProfile);
      
      // Update streak
      const streakResult = updateStreak();
      setStreak(streakResult.newStreak);
      
      // Get moon phase
      const phase = getMoonPhase();
      setMoonPhase(phase);
      
      // Generate horoscope
      const dailyHoroscope = generateDailyHoroscope(userProfile.natalChart);
      setHoroscope(dailyHoroscope);
      
      setIsLoading(false);
    };
    
    loadData();
  }, [router]);

  if (isLoading || !profile || !moonPhase || !horoscope) {
    return (
      <div className="min-h-screen bg-[var(--aurea-cream)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border border-[var(--aurea-black)] rounded-full mx-auto mb-4 animate-pulse" />
          <p className="text-sm text-[var(--aurea-gray)]">Lecture des étoiles...</p>
        </div>
      </div>
    );
  }

  const today = new Date();
  const dayNames = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  const monthNames = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

  return (
    <main className="min-h-screen bg-[var(--aurea-cream)] pb-24">
      {/* Header */}
      <header className="pt-14 px-8 pb-6">
        <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--aurea-gray)] mb-5">
          {dayNames[today.getDay()]} {today.getDate()} {monthNames[today.getMonth()]}
        </p>
        <h1 style={{ 
          fontFamily: 'var(--font-serif)', 
          fontSize: '2rem', 
          fontWeight: 300, 
          lineHeight: 1.15 
        }}>
          {horoscope.greeting},<br />
          <span className="text-[var(--aurea-terracotta)]">{profile.name}</span>
        </h1>
      </header>

      {/* Streak */}
      <StreakBadge streak={streak} />

      {/* Constellation Art */}
      <ConstellationArt />

      {/* Big Three */}
      <BigThree chart={profile.natalChart} />

      {/* Cosmic Message */}
      <CosmicMessage horoscope={horoscope} />

      {/* Energy Level */}
      <EnergyLevel level={horoscope.energyLevel} type={horoscope.energyType} />

      {/* Moon Phase */}
      <MoonCard moonPhase={moonPhase} />

      {/* Transits */}
      <TransitsList horoscope={horoscope} />

      {/* Affirmation */}
      <DailyAffirmation affirmation={horoscope.affirmation} />

      {/* Quick Actions */}
      <QuickActions />

      {/* Bottom Navigation */}
      <BottomNav active="home" />
    </main>
  );
}
