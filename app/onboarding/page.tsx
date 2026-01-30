'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { calculateNatalChart, ZODIAC_SYMBOLS, SIGN_DESCRIPTIONS, ZodiacSign } from '@/lib/astro';
import { createUserProfileWithCoords, saveUserProfile } from '@/lib/user-profile';

// ============================================
// TYPES
// ============================================

interface FormData {
  name: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
}

// ============================================
// COMPOSANTS
// ============================================

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex justify-center gap-2 mb-8">
      {Array.from({ length: total }, (_, i) => (
        <div 
          key={i}
          className={`w-8 h-0.5 transition-colors ${
            i <= current ? 'bg-[var(--aurea-black)]' : 'bg-[var(--aurea-cream-dark)]'
          }`}
        />
      ))}
    </div>
  );
}

function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-8 text-center">
      <div className="text-6xl mb-8">✨</div>
      
      <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: 300 }} className="mb-4">
        Aurea
      </h1>
      
      <p className="text-[var(--aurea-gray)] mb-2 max-w-xs">
        Votre compagnon astrologique personnel
      </p>
      
      <p className="text-sm text-[var(--aurea-gray)] mb-12 max-w-xs">
        Découvrez vos transits, suivez les cycles lunaires, et connectez-vous à votre thème natal.
      </p>
      
      <button
        onClick={onNext}
        className="px-12 py-4 bg-[var(--aurea-black)] text-[var(--aurea-cream)] text-[11px] uppercase tracking-wider"
      >
        Commencer
      </button>
    </div>
  );
}

function NameStep({ 
  value, 
  onChange, 
  onNext, 
  onBack 
}: { 
  value: string; 
  onChange: (v: string) => void; 
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <div className="px-8 pt-16">
      <button onClick={onBack} className="text-sm text-[var(--aurea-gray)] mb-8">
        ← Retour
      </button>
      
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem' }} className="mb-2">
        Comment t'appelles-tu ?
      </h2>
      <p className="text-sm text-[var(--aurea-gray)] mb-8">
        Ton prénom pour personnaliser ton expérience
      </p>
      
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ton prénom"
        className="w-full p-4 bg-transparent border border-[var(--aurea-cream-dark)] text-lg focus:border-[var(--aurea-black)] focus:outline-none transition-colors mb-8"
        autoFocus
      />
      
      <button
        onClick={onNext}
        disabled={!value.trim()}
        className="w-full py-4 bg-[var(--aurea-black)] text-[var(--aurea-cream)] text-[11px] uppercase tracking-wider disabled:opacity-50 transition-opacity"
      >
        Continuer
      </button>
    </div>
  );
}

function BirthDateStep({ 
  value, 
  onChange, 
  onNext, 
  onBack 
}: { 
  value: string; 
  onChange: (v: string) => void; 
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <div className="px-8 pt-16">
      <button onClick={onBack} className="text-sm text-[var(--aurea-gray)] mb-8">
        ← Retour
      </button>
      
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem' }} className="mb-2">
        Ta date de naissance
      </h2>
      <p className="text-sm text-[var(--aurea-gray)] mb-8">
        Pour calculer ton thème natal
      </p>
      
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full p-4 bg-transparent border border-[var(--aurea-cream-dark)] text-lg focus:border-[var(--aurea-black)] focus:outline-none transition-colors mb-8"
      />
      
      <button
        onClick={onNext}
        disabled={!value}
        className="w-full py-4 bg-[var(--aurea-black)] text-[var(--aurea-cream)] text-[11px] uppercase tracking-wider disabled:opacity-50 transition-opacity"
      >
        Continuer
      </button>
    </div>
  );
}

function BirthTimeStep({ 
  value, 
  onChange, 
  onNext, 
  onBack,
  onSkip
}: { 
  value: string; 
  onChange: (v: string) => void; 
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
}) {
  return (
    <div className="px-8 pt-16">
      <button onClick={onBack} className="text-sm text-[var(--aurea-gray)] mb-8">
        ← Retour
      </button>
      
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem' }} className="mb-2">
        Ton heure de naissance
      </h2>
      <p className="text-sm text-[var(--aurea-gray)] mb-8">
        Nécessaire pour calculer ton ascendant et tes maisons
      </p>
      
      <input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full p-4 bg-transparent border border-[var(--aurea-cream-dark)] text-lg focus:border-[var(--aurea-black)] focus:outline-none transition-colors mb-4"
      />
      
      <p className="text-xs text-[var(--aurea-gray)] mb-8">
        Tu peux trouver cette information sur ton acte de naissance
      </p>
      
      <button
        onClick={onNext}
        disabled={!value}
        className="w-full py-4 bg-[var(--aurea-black)] text-[var(--aurea-cream)] text-[11px] uppercase tracking-wider disabled:opacity-50 transition-opacity mb-3"
      >
        Continuer
      </button>
      
      <button
        onClick={onSkip}
        className="w-full py-3 text-[11px] text-[var(--aurea-gray)] uppercase tracking-wider"
      >
        Je ne connais pas mon heure
      </button>
    </div>
  );
}

function BirthPlaceStep({ 
  value, 
  onChange, 
  onNext, 
  onBack 
}: { 
  value: string; 
  onChange: (v: string) => void; 
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <div className="px-8 pt-16">
      <button onClick={onBack} className="text-sm text-[var(--aurea-gray)] mb-8">
        ← Retour
      </button>
      
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem' }} className="mb-2">
        Ton lieu de naissance
      </h2>
      <p className="text-sm text-[var(--aurea-gray)] mb-8">
        Pour une précision maximale de ton thème
      </p>
      
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ex: Paris, France"
        className="w-full p-4 bg-transparent border border-[var(--aurea-cream-dark)] text-lg focus:border-[var(--aurea-black)] focus:outline-none transition-colors mb-8"
      />
      
      <button
        onClick={onNext}
        className="w-full py-4 bg-[var(--aurea-black)] text-[var(--aurea-cream)] text-[11px] uppercase tracking-wider"
      >
        Calculer mon thème
      </button>
    </div>
  );
}

function ResultStep({ 
  formData, 
  sunSign,
  moonSign,
  risingSign,
  onComplete 
}: { 
  formData: FormData;
  sunSign: ZodiacSign;
  moonSign: ZodiacSign;
  risingSign: ZodiacSign;
  onComplete: () => void;
}) {
  return (
    <div className="px-8 pt-16 text-center">
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem' }} className="mb-2">
        Bienvenue, {formData.name}
      </h2>
      <p className="text-sm text-[var(--aurea-gray)] mb-10">
        Voici ton Big Three astrologique
      </p>
      
      {/* Big Three Display */}
      <div className="flex justify-center gap-6 mb-10">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-[var(--aurea-black)] text-[var(--aurea-cream)] flex items-center justify-center mx-auto mb-3">
            <span className="text-3xl">{ZODIAC_SYMBOLS[sunSign]}</span>
          </div>
          <p className="text-[10px] uppercase tracking-wider text-[var(--aurea-gray)] mb-1">Soleil</p>
          <p style={{ fontFamily: 'var(--font-serif)' }}>{SIGN_DESCRIPTIONS[sunSign].nameFr}</p>
        </div>
        
        <div className="text-center">
          <div className="w-20 h-20 rounded-full border border-[var(--aurea-black)] flex items-center justify-center mx-auto mb-3">
            <span className="text-3xl">{ZODIAC_SYMBOLS[moonSign]}</span>
          </div>
          <p className="text-[10px] uppercase tracking-wider text-[var(--aurea-gray)] mb-1">Lune</p>
          <p style={{ fontFamily: 'var(--font-serif)' }}>{SIGN_DESCRIPTIONS[moonSign].nameFr}</p>
        </div>
        
        <div className="text-center">
          <div className="w-20 h-20 rounded-full border border-[var(--aurea-black)] flex items-center justify-center mx-auto mb-3">
            <span className="text-3xl">{ZODIAC_SYMBOLS[risingSign]}</span>
          </div>
          <p className="text-[10px] uppercase tracking-wider text-[var(--aurea-gray)] mb-1">Ascendant</p>
          <p style={{ fontFamily: 'var(--font-serif)' }}>{SIGN_DESCRIPTIONS[risingSign].nameFr}</p>
        </div>
      </div>
      
      <button
        onClick={onComplete}
        className="w-full py-4 bg-[var(--aurea-black)] text-[var(--aurea-cream)] text-[11px] uppercase tracking-wider"
      >
        Découvrir mon thème complet
      </button>
    </div>
  );
}

// ============================================
// PAGE PRINCIPALE
// ============================================

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    birthDate: '',
    birthTime: '12:00',
    birthPlace: ''
  });
  const [calculatedChart, setCalculatedChart] = useState<{
    sun: ZodiacSign;
    moon: ZodiacSign;
    rising: ZodiacSign;
  } | null>(null);

  const handleCalculate = () => {
    // Coordonnées par défaut (Paris)
    const lat = 48.8566;
    const lon = 2.3522;
    const timezone = 'Europe/Paris';
    const cityName = formData.birthPlace || 'Paris, France';
    
    const birthDate = new Date(formData.birthDate);
    const chart = calculateNatalChart(
      birthDate,
      formData.birthTime || '12:00',
      lat,
      lon
    );
    
    setCalculatedChart({
      sun: chart.sun.sign,
      moon: chart.moon.sign,
      rising: chart.rising.sign
    });
    
    // Create and save profile with proper structure
    const profile = createUserProfileWithCoords(
      formData.name,
      formData.birthDate,
      formData.birthTime || '12:00',
      cityName,
      lat,
      lon,
      timezone
    );
    saveUserProfile(profile);
    
    setStep(5);
  };

  const handleComplete = () => {
    router.push('/home');
  };

  const totalSteps = 5;

  return (
    <main className="min-h-screen bg-[var(--aurea-cream)]">
      {step > 0 && step < 5 && (
        <div className="pt-8 px-8">
          <StepIndicator current={step - 1} total={4} />
        </div>
      )}

      {step === 0 && <WelcomeStep onNext={() => setStep(1)} />}
      
      {step === 1 && (
        <NameStep
          value={formData.name}
          onChange={(v) => setFormData({ ...formData, name: v })}
          onNext={() => setStep(2)}
          onBack={() => setStep(0)}
        />
      )}
      
      {step === 2 && (
        <BirthDateStep
          value={formData.birthDate}
          onChange={(v) => setFormData({ ...formData, birthDate: v })}
          onNext={() => setStep(3)}
          onBack={() => setStep(1)}
        />
      )}
      
      {step === 3 && (
        <BirthTimeStep
          value={formData.birthTime}
          onChange={(v) => setFormData({ ...formData, birthTime: v })}
          onNext={() => setStep(4)}
          onBack={() => setStep(2)}
          onSkip={() => {
            setFormData({ ...formData, birthTime: '12:00' });
            setStep(4);
          }}
        />
      )}
      
      {step === 4 && (
        <BirthPlaceStep
          value={formData.birthPlace}
          onChange={(v) => setFormData({ ...formData, birthPlace: v })}
          onNext={handleCalculate}
          onBack={() => setStep(3)}
        />
      )}
      
      {step === 5 && calculatedChart && (
        <ResultStep
          formData={formData}
          sunSign={calculatedChart.sun}
          moonSign={calculatedChart.moon}
          risingSign={calculatedChart.rising}
          onComplete={handleComplete}
        />
      )}
    </main>
  );
}
