'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getUserProfile, UserProfile } from '@/lib/user-profile';
import { getMoonPhase, getMonthlyLunarCalendar, MoonPhaseInfo } from '@/lib/lunar-calendar';
import { SIGN_DESCRIPTIONS, ZODIAC_SYMBOLS } from '@/lib/astro';
import { 
  LUNAR_MEDITATIONS, 
  getMeditationsForPhase, 
  Meditation,
  getMeditationTotalDuration,
  saveMeditationSession,
  getMeditationStats
} from '@/lib/meditations';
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

function MoonPhaseDisplay({ phase }: { phase: MoonPhaseInfo }) {
  const getMoonVisual = () => {
    const ill = phase.illumination;
    if (ill < 5) return 'bg-[var(--aurea-black)]';
    if (ill > 95) return 'bg-[var(--aurea-cream-dark)] border border-[var(--aurea-black)]';
    if (phase.phase.includes('waxing')) {
      return 'bg-gradient-to-l from-[var(--aurea-cream-dark)] via-[var(--aurea-cream-dark)] to-[var(--aurea-black)]';
    }
    return 'bg-gradient-to-r from-[var(--aurea-cream-dark)] via-[var(--aurea-cream-dark)] to-[var(--aurea-black)]';
  };

  return (
    <div className="px-8 py-8 text-center">
      <div className={`w-32 h-32 rounded-full mx-auto mb-6 ${getMoonVisual()}`} />
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>
        {phase.phaseFr}
      </h2>
      <p className="text-sm text-[var(--aurea-gray)]">
        {ZODIAC_SYMBOLS[phase.sign]} Lune en {SIGN_DESCRIPTIONS[phase.sign].nameFr}
      </p>
      <p className="text-sm text-[var(--aurea-gray)] mt-1">
        Illumination: {phase.illumination}%
      </p>
    </div>
  );
}

function PhaseMessage({ phase }: { phase: MoonPhaseInfo }) {
  const messages: Record<string, { title: string; description: string; ritual: string }> = {
    new_moon: {
      title: 'Temps des Intentions',
      description: 'La nouvelle lune est le moment idéal pour planter les graines de vos désirs. Dans l\'obscurité fertile, tout est possible.',
      ritual: 'Écrivez vos intentions pour ce nouveau cycle lunaire.'
    },
    waxing_crescent: {
      title: 'Croissance Naissante',
      description: 'L\'énergie commence à monter. C\'est le moment de prendre les premières actions concrètes vers vos objectifs.',
      ritual: 'Faites un premier pas concret vers votre intention principale.'
    },
    first_quarter: {
      title: 'Temps d\'Action',
      description: 'La lune est à mi-chemin. Des défis peuvent surgir - ils sont là pour tester votre engagement.',
      ritual: 'Identifiez un obstacle et trouvez comment le surmonter.'
    },
    waxing_gibbous: {
      title: 'Affinage',
      description: 'Votre travail commence à porter ses fruits. C\'est le moment d\'ajuster et de perfectionner.',
      ritual: 'Révisez vos progrès et ajustez votre approche si nécessaire.'
    },
    full_moon: {
      title: 'Illumination & Libération',
      description: 'La pleine lune illumine tout. C\'est le moment de célébrer vos réussites et de libérer ce qui ne vous sert plus.',
      ritual: 'Écrivez ce que vous souhaitez libérer et brûlez symboliquement ce papier.'
    },
    waning_gibbous: {
      title: 'Gratitude',
      description: 'L\'énergie commence à décroître. C\'est le moment de partager votre sagesse et d\'exprimer votre gratitude.',
      ritual: 'Listez 10 choses pour lesquelles vous êtes reconnaissant(e).'
    },
    last_quarter: {
      title: 'Lâcher-Prise',
      description: 'Il est temps de laisser partir ce qui est terminé. Faites de la place pour le nouveau cycle.',
      ritual: 'Rangez, nettoyez, ou donnez quelque chose que vous n\'utilisez plus.'
    },
    waning_crescent: {
      title: 'Repos & Introspection',
      description: 'La lune se prépare à renaître. C\'est un temps de repos, de rêves et de préparation intérieure.',
      ritual: 'Accordez-vous un moment de calme et de méditation.'
    }
  };

  const message = messages[phase.phase] || messages.new_moon;

  return (
    <div className="px-8 mb-8">
      <div className="border-l-2 border-[var(--aurea-terracotta)] pl-5">
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
          {message.title}
        </h3>
        <p className="text-sm text-[var(--aurea-gray)] mb-4">
          {message.description}
        </p>
        <div className="p-4 bg-[var(--aurea-cream-dark)]">
          <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-2">
            Rituel suggéré
          </p>
          <p className="text-sm">{message.ritual}</p>
        </div>
      </div>
    </div>
  );
}

function MeditationCard({ 
  meditation, 
  onStart 
}: { 
  meditation: Meditation;
  onStart: (meditation: Meditation) => void;
}) {
  const categoryLabels: Record<string, string> = {
    intention: 'Intention',
    release: 'Libération',
    gratitude: 'Gratitude',
    healing: 'Guérison',
    manifestation: 'Manifestation',
    grounding: 'Ancrage',
    intuition: 'Intuition'
  };

  return (
    <div className="p-5 border border-[var(--aurea-cream-dark)] mb-4">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', marginBottom: '0.25rem' }}>
            {meditation.title}
          </h4>
          <p className="text-xs text-[var(--aurea-gray)]">{meditation.subtitle}</p>
        </div>
        <span className="text-xs text-[var(--aurea-gray)]">{meditation.duration} min</span>
      </div>
      <p className="text-sm text-[var(--aurea-gray)] mb-4 line-clamp-2">
        {meditation.description}
      </p>
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)]">
          {categoryLabels[meditation.category]}
        </span>
        <button
          onClick={() => onStart(meditation)}
          className="px-4 py-2 bg-[var(--aurea-black)] text-[var(--aurea-cream)] text-xs uppercase tracking-wider"
        >
          Commencer
        </button>
      </div>
    </div>
  );
}

function MeditationPlayer({ 
  meditation, 
  onComplete, 
  onClose 
}: { 
  meditation: Meditation;
  onComplete: () => void;
  onClose: () => void;
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const [timeLeft, setTimeLeft] = useState(meditation.steps[0].duration);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Move to next step
          if (currentStep < meditation.steps.length - 1) {
            setCurrentStep(currentStep + 1);
            return meditation.steps[currentStep + 1].duration;
          } else {
            // Meditation complete
            setIsPlaying(false);
            onComplete();
            return 0;
          }
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [isPlaying, currentStep, meditation.steps, onComplete]);

  const step = meditation.steps[currentStep];
  const progress = ((currentStep + 1) / meditation.steps.length) * 100;

  return (
    <div className="fixed inset-0 bg-[var(--aurea-cream)] z-50 flex flex-col">
      {/* Header */}
      <div className="p-6 flex justify-between items-center">
        <button onClick={onClose} className="text-[var(--aurea-gray)]">
          ✕ Fermer
        </button>
        <span className="text-xs text-[var(--aurea-gray)]">
          {currentStep + 1} / {meditation.steps.length}
        </span>
      </div>
      
      {/* Progress */}
      <div className="h-0.5 bg-[var(--aurea-cream-dark)]">
        <div 
          className="h-full bg-[var(--aurea-black)] transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', lineHeight: 1.7, maxWidth: '300px' }}>
          {step.instruction}
        </p>
        
        {step.breathPattern && (
          <div className="mt-8 text-sm text-[var(--aurea-gray)]">
            Inspirez {step.breathPattern.inhale}s · 
            {step.breathPattern.hold > 0 && ` Retenez ${step.breathPattern.hold}s · `}
            Expirez {step.breathPattern.exhale}s
          </div>
        )}
        
        <div className="mt-8">
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem' }}>
            {timeLeft}
          </span>
          <span className="text-[var(--aurea-gray)] text-sm ml-1">s</span>
        </div>
      </div>
      
      {/* Controls */}
      <div className="p-8">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-full p-4 bg-[var(--aurea-black)] text-[var(--aurea-cream)] text-xs uppercase tracking-widest"
        >
          {isPlaying ? 'Pause' : 'Reprendre'}
        </button>
      </div>
    </div>
  );
}

// ============================================
// PAGE PRINCIPALE
// ============================================

export default function LunarPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [moonPhase, setMoonPhase] = useState<MoonPhaseInfo | null>(null);
  const [meditations, setMeditations] = useState<Meditation[]>([]);
  const [activeMeditation, setActiveMeditation] = useState<Meditation | null>(null);

  useEffect(() => {
    const userProfile = getUserProfile();
    
    if (!userProfile) {
      router.push('/onboarding');
      return;
    }
    
    setProfile(userProfile);
    
    const phase = getMoonPhase();
    setMoonPhase(phase);
    
    // Get meditations for current phase
    const phaseMeditations = getMeditationsForPhase(phase.phase as any);
    setMeditations(phaseMeditations);
    
    setIsLoading(false);
  }, [router]);

  const handleMeditationComplete = () => {
    if (!activeMeditation || !moonPhase) return;
    
    // Save session
    saveMeditationSession({
      meditationId: activeMeditation.id,
      startedAt: new Date(),
      completedAt: new Date(),
      moonPhase: moonPhase.phase,
      moonSign: moonPhase.sign
    });
    
    // Track
    const badge = incrementCounter('meditationsCompleted');
    
    setActiveMeditation(null);
  };

  if (isLoading || !profile || !moonPhase) {
    return (
      <div className="min-h-screen bg-[var(--aurea-cream)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border border-[var(--aurea-black)] rounded-full mx-auto mb-4 animate-pulse" />
          <p className="text-sm text-[var(--aurea-gray)]">Chargement...</p>
        </div>
      </div>
    );
  }

  if (activeMeditation) {
    return (
      <MeditationPlayer
        meditation={activeMeditation}
        onComplete={handleMeditationComplete}
        onClose={() => setActiveMeditation(null)}
      />
    );
  }

  return (
    <main className="min-h-screen bg-[var(--aurea-cream)] pb-28">
      <header className="pt-16 px-8 pb-2 text-center">
        <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-2">
          Cycle Lunaire
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 400 }}>
          Rituels & Méditations
        </h1>
      </header>

      <MoonPhaseDisplay phase={moonPhase} />
      
      <PhaseMessage phase={moonPhase} />

      <div className="px-8">
        <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-4">
          Méditations recommandées
        </p>
        {meditations.map((meditation) => (
          <MeditationCard
            key={meditation.id}
            meditation={meditation}
            onStart={setActiveMeditation}
          />
        ))}
      </div>

      <BottomNav active="lunar" />
    </main>
  );
}
