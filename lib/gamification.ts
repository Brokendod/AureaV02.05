// ============================================
// AUREA - SYSTÈME DE GAMIFICATION
// ============================================
// Streaks, badges et achievements
// ============================================

export interface UserStreak {
  currentStreak: number;
  longestStreak: number;
  lastActivityDate: string; // ISO date string
  totalDaysActive: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'streak' | 'exploration' | 'social' | 'mastery' | 'special';
  requirement: string;
  unlockedAt?: Date;
}

export interface UserAchievements {
  streak: UserStreak;
  badges: string[]; // IDs of unlocked badges
  journalEntries: number;
  chartsViewed: number;
  synastryCalculations: number;
  meditationsCompleted: number;
  ritualsCompleted: number;
}

// ============================================
// BADGES DISPONIBLES
// ============================================

export const ALL_BADGES: Badge[] = [
  // Streak badges
  {
    id: 'streak_3',
    name: 'Première Flamme',
    description: '3 jours consécutifs',
    icon: '🔥',
    category: 'streak',
    requirement: '3 jours de streak'
  },
  {
    id: 'streak_7',
    name: 'Semaine Stellaire',
    description: '7 jours consécutifs',
    icon: '⭐',
    category: 'streak',
    requirement: '7 jours de streak'
  },
  {
    id: 'streak_30',
    name: 'Cycle Lunaire',
    description: '30 jours consécutifs',
    icon: '🌙',
    category: 'streak',
    requirement: '30 jours de streak'
  },
  {
    id: 'streak_90',
    name: 'Trimestre Cosmique',
    description: '90 jours consécutifs',
    icon: '💫',
    category: 'streak',
    requirement: '90 jours de streak'
  },
  {
    id: 'streak_365',
    name: 'Révolution Complète',
    description: '365 jours consécutifs',
    icon: '🌟',
    category: 'streak',
    requirement: '1 an de streak'
  },
  
  // Exploration badges
  {
    id: 'first_chart',
    name: 'Cartographe',
    description: 'Premier thème consulté',
    icon: '🗺️',
    category: 'exploration',
    requirement: 'Consulter son thème natal'
  },
  {
    id: 'transit_watcher',
    name: 'Observateur',
    description: '10 transits consultés',
    icon: '👁️',
    category: 'exploration',
    requirement: 'Consulter 10 transits'
  },
  {
    id: 'moon_tracker',
    name: 'Lunaire',
    description: 'Suivre toutes les phases lunaires',
    icon: '🌕',
    category: 'exploration',
    requirement: 'Voir les 8 phases lunaires'
  },
  {
    id: 'calendar_master',
    name: 'Planificateur',
    description: 'Consulter 30 jours du calendrier',
    icon: '📅',
    category: 'exploration',
    requirement: 'Explorer 30 jours'
  },
  
  // Social badges
  {
    id: 'first_synastry',
    name: 'Connecteur',
    description: 'Première synastrie calculée',
    icon: '💕',
    category: 'social',
    requirement: 'Calculer une synastrie'
  },
  {
    id: 'synastry_5',
    name: 'Entremetteur',
    description: '5 synastries calculées',
    icon: '💞',
    category: 'social',
    requirement: 'Calculer 5 synastries'
  },
  {
    id: 'perfect_match',
    name: 'Match Parfait',
    description: 'Score de compatibilité > 90%',
    icon: '💯',
    category: 'social',
    requirement: 'Obtenir 90%+ de compatibilité'
  },
  
  // Mastery badges
  {
    id: 'journal_10',
    name: 'Écrivain',
    description: '10 entrées de journal',
    icon: '✍️',
    category: 'mastery',
    requirement: 'Écrire 10 entrées'
  },
  {
    id: 'journal_50',
    name: 'Chroniqueur',
    description: '50 entrées de journal',
    icon: '📖',
    category: 'mastery',
    requirement: 'Écrire 50 entrées'
  },
  {
    id: 'meditation_5',
    name: 'Méditant',
    description: '5 méditations complétées',
    icon: '🧘',
    category: 'mastery',
    requirement: 'Compléter 5 méditations'
  },
  {
    id: 'ritual_master',
    name: 'Ritualiste',
    description: '10 rituels lunaires',
    icon: '🕯️',
    category: 'mastery',
    requirement: 'Compléter 10 rituels'
  },
  
  // Special badges
  {
    id: 'new_moon_wish',
    name: 'Faiseur de Vœux',
    description: 'Journal écrit à la nouvelle lune',
    icon: '🌑',
    category: 'special',
    requirement: 'Écrire pendant une nouvelle lune'
  },
  {
    id: 'full_moon_release',
    name: 'Libérateur',
    description: 'Journal écrit à la pleine lune',
    icon: '🌕',
    category: 'special',
    requirement: 'Écrire pendant une pleine lune'
  },
  {
    id: 'birthday_chart',
    name: 'Célébration Solaire',
    description: 'Consulter l\'app le jour de son anniversaire',
    icon: '🎂',
    category: 'special',
    requirement: 'Se connecter à son anniversaire'
  },
  {
    id: 'mercury_retrograde_survivor',
    name: 'Survivant',
    description: 'Actif pendant tout un Mercure rétrograde',
    icon: '☿️',
    category: 'special',
    requirement: 'Streak pendant Mercure rétrograde'
  }
];

// ============================================
// FONCTIONS UTILITAIRES
// ============================================

const STORAGE_KEY = 'aurea_achievements';

/**
 * Récupère les achievements de l'utilisateur
 */
export function getUserAchievements(): UserAchievements {
  if (typeof window === 'undefined') {
    return getDefaultAchievements();
  }
  
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return getDefaultAchievements();
  }
  
  try {
    return JSON.parse(stored);
  } catch {
    return getDefaultAchievements();
  }
}

/**
 * Sauvegarde les achievements
 */
export function saveUserAchievements(achievements: UserAchievements): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(achievements));
}

/**
 * Retourne les achievements par défaut
 */
function getDefaultAchievements(): UserAchievements {
  return {
    streak: {
      currentStreak: 0,
      longestStreak: 0,
      lastActivityDate: '',
      totalDaysActive: 0
    },
    badges: [],
    journalEntries: 0,
    chartsViewed: 0,
    synastryCalculations: 0,
    meditationsCompleted: 0,
    ritualsCompleted: 0
  };
}

/**
 * Met à jour le streak de l'utilisateur
 */
export function updateStreak(): { newStreak: number; streakMaintained: boolean; streakBroken: boolean; newBadges: Badge[] } {
  const achievements = getUserAchievements();
  const today = new Date().toISOString().split('T')[0];
  const lastDate = achievements.streak.lastActivityDate;
  
  let newBadges: Badge[] = [];
  let streakMaintained = false;
  let streakBroken = false;
  
  if (!lastDate) {
    // Première visite
    achievements.streak.currentStreak = 1;
    achievements.streak.totalDaysActive = 1;
  } else if (lastDate === today) {
    // Déjà enregistré aujourd'hui
    streakMaintained = true;
  } else {
    const lastDateObj = new Date(lastDate);
    const todayObj = new Date(today);
    const diffTime = todayObj.getTime() - lastDateObj.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      // Jour consécutif
      achievements.streak.currentStreak += 1;
      achievements.streak.totalDaysActive += 1;
      streakMaintained = true;
    } else if (diffDays > 1) {
      // Streak cassé
      achievements.streak.currentStreak = 1;
      achievements.streak.totalDaysActive += 1;
      streakBroken = true;
    }
  }
  
  // Mettre à jour le record
  if (achievements.streak.currentStreak > achievements.streak.longestStreak) {
    achievements.streak.longestStreak = achievements.streak.currentStreak;
  }
  
  achievements.streak.lastActivityDate = today;
  
  // Vérifier les badges de streak
  const streakBadges = [
    { id: 'streak_3', threshold: 3 },
    { id: 'streak_7', threshold: 7 },
    { id: 'streak_30', threshold: 30 },
    { id: 'streak_90', threshold: 90 },
    { id: 'streak_365', threshold: 365 }
  ];
  
  for (const { id, threshold } of streakBadges) {
    if (achievements.streak.currentStreak >= threshold && !achievements.badges.includes(id)) {
      achievements.badges.push(id);
      const badge = ALL_BADGES.find(b => b.id === id);
      if (badge) {
        newBadges.push({ ...badge, unlockedAt: new Date() });
      }
    }
  }
  
  saveUserAchievements(achievements);
  
  return {
    newStreak: achievements.streak.currentStreak,
    streakMaintained,
    streakBroken,
    newBadges
  };
}

/**
 * Débloque un badge spécifique
 */
export function unlockBadge(badgeId: string): Badge | null {
  const achievements = getUserAchievements();
  
  if (achievements.badges.includes(badgeId)) {
    return null; // Déjà débloqué
  }
  
  const badge = ALL_BADGES.find(b => b.id === badgeId);
  if (!badge) {
    return null;
  }
  
  achievements.badges.push(badgeId);
  saveUserAchievements(achievements);
  
  return { ...badge, unlockedAt: new Date() };
}

/**
 * Incrémente un compteur et vérifie les badges associés
 */
export function incrementCounter(
  counter: 'journalEntries' | 'chartsViewed' | 'synastryCalculations' | 'meditationsCompleted' | 'ritualsCompleted'
): Badge | null {
  const achievements = getUserAchievements();
  achievements[counter] += 1;
  
  let newBadge: Badge | null = null;
  
  // Vérifier les badges liés aux compteurs
  switch (counter) {
    case 'journalEntries':
      if (achievements.journalEntries === 10) {
        newBadge = unlockBadge('journal_10');
      } else if (achievements.journalEntries === 50) {
        newBadge = unlockBadge('journal_50');
      }
      break;
    case 'chartsViewed':
      if (achievements.chartsViewed === 1) {
        newBadge = unlockBadge('first_chart');
      }
      break;
    case 'synastryCalculations':
      if (achievements.synastryCalculations === 1) {
        newBadge = unlockBadge('first_synastry');
      } else if (achievements.synastryCalculations === 5) {
        newBadge = unlockBadge('synastry_5');
      }
      break;
    case 'meditationsCompleted':
      if (achievements.meditationsCompleted === 5) {
        newBadge = unlockBadge('meditation_5');
      }
      break;
    case 'ritualsCompleted':
      if (achievements.ritualsCompleted === 10) {
        newBadge = unlockBadge('ritual_master');
      }
      break;
  }
  
  saveUserAchievements(achievements);
  return newBadge;
}

/**
 * Récupère les badges débloqués avec leurs détails
 */
export function getUnlockedBadges(): Badge[] {
  const achievements = getUserAchievements();
  return ALL_BADGES.filter(b => achievements.badges.includes(b.id));
}

/**
 * Récupère tous les badges avec leur statut
 */
export function getAllBadgesWithStatus(): (Badge & { unlocked: boolean })[] {
  const achievements = getUserAchievements();
  return ALL_BADGES.map(badge => ({
    ...badge,
    unlocked: achievements.badges.includes(badge.id)
  }));
}

/**
 * Calcule le pourcentage de complétion
 */
export function getCompletionPercentage(): number {
  const achievements = getUserAchievements();
  return Math.round((achievements.badges.length / ALL_BADGES.length) * 100);
}

/**
 * Retourne le message de streak
 */
export function getStreakMessage(streak: number): string {
  if (streak === 0) return "Commence ton voyage cosmique !";
  if (streak === 1) return "Premier pas vers les étoiles";
  if (streak < 3) return "Continue sur ta lancée";
  if (streak < 7) return "Belle régularité !";
  if (streak < 14) return "Une semaine de connexion stellaire";
  if (streak < 30) return "Les astres t'accompagnent fidèlement";
  if (streak < 60) return "Un mois de sagesse cosmique";
  if (streak < 90) return "Ta persévérance illumine ton chemin";
  if (streak < 180) return "Un trimestre d'éveil spirituel";
  if (streak < 365) return "Tu maîtrises les cycles célestes";
  return "Une année complète de connexion astrale !";
}
