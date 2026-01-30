'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getUserProfile, saveUserProfile, UserProfile } from '@/lib/user-profile';
import { getUserAchievements, getAllBadgesWithStatus, getCompletionPercentage, getStreakMessage } from '@/lib/gamification';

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

function StreakCard() {
  const achievements = getUserAchievements();
  const streak = achievements.streak;

  return (
    <div className="mx-8 mb-6 p-5 bg-[var(--aurea-cream-dark)]">
      <div className="flex items-center gap-4">
        <span className="text-3xl">🔥</span>
        <div className="flex-1">
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>
            {streak.currentStreak} jours
          </p>
          <p className="text-xs text-[var(--aurea-gray)]">
            {getStreakMessage(streak.currentStreak)}
          </p>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-[var(--aurea-cream-darker)] flex justify-between text-xs text-[var(--aurea-gray)]">
        <span>Record: {streak.longestStreak} jours</span>
        <span>Total: {streak.totalDaysActive} jours actifs</span>
      </div>
    </div>
  );
}

function BadgesSection() {
  const badges = getAllBadgesWithStatus();
  const completion = getCompletionPercentage();

  return (
    <div className="mx-8 mb-8">
      <div className="flex justify-between items-center mb-4">
        <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)]">
          Badges
        </p>
        <span className="text-xs text-[var(--aurea-gray)]">{completion}% complété</span>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {badges.slice(0, 12).map((badge) => (
          <div 
            key={badge.id}
            className={`text-center p-3 ${badge.unlocked ? '' : 'opacity-30'}`}
          >
            <span className="text-2xl block mb-1">{badge.icon}</span>
            <p className="text-[9px] text-[var(--aurea-gray)] line-clamp-1">{badge.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfileSection({ profile }: { profile: UserProfile }) {
  const birthDate = new Date(profile.birthData.date);

  return (
    <div className="mx-8 mb-8">
      <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-4">
        Profil
      </p>
      <div className="space-y-0">
        <div className="py-4 border-b border-[var(--aurea-cream-dark)] flex justify-between">
          <span className="text-sm text-[var(--aurea-gray)]">Nom</span>
          <span className="text-sm">{profile.name}</span>
        </div>
        <div className="py-4 border-b border-[var(--aurea-cream-dark)] flex justify-between">
          <span className="text-sm text-[var(--aurea-gray)]">Naissance</span>
          <span className="text-sm">
            {birthDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
          </span>
        </div>
        <div className="py-4 border-b border-[var(--aurea-cream-dark)] flex justify-between">
          <span className="text-sm text-[var(--aurea-gray)]">Heure</span>
          <span className="text-sm">{profile.birthData.time}</span>
        </div>
        <div className="py-4 flex justify-between">
          <span className="text-sm text-[var(--aurea-gray)]">Lieu</span>
          <span className="text-sm">{profile.birthData.location.city}</span>
        </div>
      </div>
    </div>
  );
}

// ============================================
// PAGE PRINCIPALE
// ============================================

export default function SettingsPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const userProfile = getUserProfile();
    
    if (!userProfile) {
      router.push('/onboarding');
      return;
    }
    
    setProfile(userProfile);
    setIsLoading(false);
  }, [router]);

  const handleResetProfile = () => {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser votre profil ? Cette action est irréversible.')) {
      localStorage.clear();
      router.push('/onboarding');
    }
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

  return (
    <main className="min-h-screen bg-[var(--aurea-cream)] pb-28">
      <header className="pt-16 px-8 pb-6">
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 400 }}>
          Paramètres
        </h1>
      </header>

      <StreakCard />
      
      <BadgesSection />
      
      <ProfileSection profile={profile} />

      <div className="mx-8 space-y-3">
        <Link
          href="/onboarding"
          className="block w-full p-4 border border-[var(--aurea-cream-dark)] text-center text-xs uppercase tracking-widest hover:bg-[var(--aurea-cream-dark)] transition-colors"
        >
          Modifier mon profil
        </Link>
        
        <button
          onClick={handleResetProfile}
          className="w-full p-4 border border-[var(--aurea-terracotta)] text-[var(--aurea-terracotta)] text-xs uppercase tracking-widest hover:bg-[var(--aurea-terracotta)] hover:text-[var(--aurea-cream)] transition-colors"
        >
          Réinitialiser
        </button>
      </div>

      <div className="mt-12 text-center">
        <p className="text-xs text-[var(--aurea-gray)]">Aurea v2.0</p>
        <p className="text-[10px] text-[var(--aurea-gray-light)] mt-1">Design minimaliste</p>
      </div>

      <BottomNav active="settings" />
    </main>
  );
}
