'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getUserProfile, UserProfile } from '@/lib/user-profile';
import { getCurrentTransits, SIGN_DESCRIPTIONS, ZODIAC_SYMBOLS, ZodiacSign } from '@/lib/astro';
import { getMoonPhase } from '@/lib/lunar-calendar';
import { incrementCounter, unlockBadge } from '@/lib/gamification';

// ============================================
// TYPES
// ============================================

interface JournalEntry {
  id: string;
  date: string;
  mood: number;
  content: string;
  moonSign: ZodiacSign;
  moonPhase: string;
}

// ============================================
// LOCAL STORAGE
// ============================================

const STORAGE_KEY = 'aurea_journal_entries';

function getEntries(): JournalEntry[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveEntry(entry: JournalEntry): void {
  const entries = getEntries();
  entries.unshift(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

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

function MoodSelector({ 
  selected, 
  onSelect 
}: { 
  selected: number | null; 
  onSelect: (mood: number) => void;
}) {
  const moods = [
    { value: 1, emoji: '😔', label: 'Difficile' },
    { value: 2, emoji: '😐', label: 'Moyen' },
    { value: 3, emoji: '😌', label: 'Calme' },
    { value: 4, emoji: '😊', label: 'Bien' },
    { value: 5, emoji: '✨', label: 'Excellent' },
  ];

  return (
    <div className="px-8 mb-6">
      <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-4">
        Comment te sens-tu ?
      </p>
      <div className="flex gap-3">
        {moods.map((mood) => (
          <button
            key={mood.value}
            onClick={() => onSelect(mood.value)}
            className={`flex-1 aspect-square border flex items-center justify-center text-2xl transition-all ${
              selected === mood.value
                ? 'border-[var(--aurea-black)] bg-[var(--aurea-black)]'
                : 'border-[var(--aurea-cream-dark)] hover:border-[var(--aurea-gray-light)]'
            }`}
          >
            {mood.emoji}
          </button>
        ))}
      </div>
    </div>
  );
}

function JournalTextarea({ 
  value, 
  onChange 
}: { 
  value: string; 
  onChange: (value: string) => void;
}) {
  return (
    <div className="px-8 mb-6">
      <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-4">
        Notes du jour
      </p>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Qu'est-ce qui t'a marqué aujourd'hui ?"
        className="w-full min-h-[160px] p-5 bg-transparent border border-[var(--aurea-cream-dark)] text-sm leading-relaxed focus:border-[var(--aurea-black)] outline-none transition-colors resize-none"
        style={{ fontFamily: 'var(--font-sans)' }}
      />
    </div>
  );
}

function CosmicContext({ moonSign, moonPhase }: { moonSign: ZodiacSign; moonPhase: string }) {
  return (
    <div className="px-8 mb-6">
      <div className="flex items-center gap-3 p-4 bg-[var(--aurea-cream-dark)]">
        <span className="text-xl">{ZODIAC_SYMBOLS[moonSign]}</span>
        <div>
          <p className="text-sm">Lune en {SIGN_DESCRIPTIONS[moonSign].nameFr}</p>
          <p className="text-xs text-[var(--aurea-gray)]">{moonPhase}</p>
        </div>
      </div>
    </div>
  );
}

function PastEntries({ entries }: { entries: JournalEntry[] }) {
  if (entries.length === 0) {
    return (
      <div className="px-8 py-8 text-center">
        <p className="text-sm text-[var(--aurea-gray)]">
          Aucune entrée pour le moment.
          <br />
          Commence à écrire pour garder trace de ton voyage cosmique.
        </p>
      </div>
    );
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  };

  return (
    <div className="px-8">
      <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-4">
        Entrées précédentes
      </p>
      <div className="space-y-0">
        {entries.slice(0, 10).map((entry) => (
          <div 
            key={entry.id}
            className="py-4 border-b border-[var(--aurea-cream-dark)] last:border-0"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs text-[var(--aurea-gray)]">
                {formatDate(entry.date)} · {ZODIAC_SYMBOLS[entry.moonSign]} {entry.moonPhase}
              </span>
            </div>
            <p className="text-sm line-clamp-2">{entry.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================
// PAGE PRINCIPALE
// ============================================

export default function JournalPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mood, setMood] = useState<number | null>(null);
  const [content, setContent] = useState('');
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [moonSign, setMoonSign] = useState<ZodiacSign>('Aries');
  const [moonPhase, setMoonPhase] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const userProfile = getUserProfile();
    
    if (!userProfile) {
      router.push('/onboarding');
      return;
    }
    
    setProfile(userProfile);
    
    // Get moon info
    const transits = getCurrentTransits();
    const phase = getMoonPhase();
    setMoonSign(transits.Moon.sign);
    setMoonPhase(phase.phaseFr);
    
    // Load entries
    setEntries(getEntries());
    setIsLoading(false);
  }, [router]);

  const handleSave = () => {
    if (!mood || !content.trim()) return;
    
    setIsSaving(true);
    
    const entry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      mood,
      content: content.trim(),
      moonSign,
      moonPhase
    };
    
    saveEntry(entry);
    setEntries([entry, ...entries]);
    
    // Track
    const badge = incrementCounter('journalEntries');
    
    // Check for special moon badges
    const phase = getMoonPhase();
    if (phase.phase === 'new_moon') {
      unlockBadge('new_moon_wish');
    } else if (phase.phase === 'full_moon') {
      unlockBadge('full_moon_release');
    }
    
    // Reset form
    setMood(null);
    setContent('');
    setIsSaving(false);
    setShowSuccess(true);
    
    setTimeout(() => setShowSuccess(false), 2000);
  };

  const today = new Date();
  const dayNames = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  const monthNames = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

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

  return (
    <main className="min-h-screen bg-[var(--aurea-cream)] pb-28">
      <header className="pt-16 px-8 pb-6">
        <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-2">
          {dayNames[today.getDay()]} {today.getDate()} {monthNames[today.getMonth()]}
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 400 }}>
          Journal Astral
        </h1>
      </header>

      {/* Cosmic Context */}
      <CosmicContext moonSign={moonSign} moonPhase={moonPhase} />

      {/* Mood Selector */}
      <MoodSelector selected={mood} onSelect={setMood} />

      {/* Text Input */}
      <JournalTextarea value={content} onChange={setContent} />

      {/* Save Button */}
      <div className="px-8 mb-8">
        <button
          onClick={handleSave}
          disabled={!mood || !content.trim() || isSaving}
          className={`w-full p-4 text-xs uppercase tracking-widest transition-colors ${
            mood && content.trim()
              ? 'bg-[var(--aurea-black)] text-[var(--aurea-cream)] hover:bg-[var(--aurea-black-soft)]'
              : 'bg-[var(--aurea-cream-dark)] text-[var(--aurea-gray)] cursor-not-allowed'
          }`}
        >
          {isSaving ? 'Enregistrement...' : 'Enregistrer'}
        </button>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 px-6 py-3 bg-[var(--aurea-black)] text-[var(--aurea-cream)] text-sm z-50">
          ✓ Entrée enregistrée
        </div>
      )}

      {/* Past Entries */}
      <PastEntries entries={entries} />

      {/* Bottom Navigation */}
      <BottomNav active="journal" />
    </main>
  );
}
