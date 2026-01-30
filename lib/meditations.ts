// ============================================
// AUREA - MÉDITATIONS LUNAIRES
// ============================================
// Méditations guidées selon les phases de lune
// ============================================

export interface Meditation {
  id: string;
  title: string;
  subtitle: string;
  duration: number; // en minutes
  moonPhase: 'new' | 'waxing_crescent' | 'first_quarter' | 'waxing_gibbous' | 'full' | 'waning_gibbous' | 'last_quarter' | 'waning_crescent' | 'any';
  category: 'intention' | 'release' | 'gratitude' | 'healing' | 'manifestation' | 'grounding' | 'intuition';
  level: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  benefits: string[];
  steps: MeditationStep[];
  closingAffirmation: string;
}

export interface MeditationStep {
  instruction: string;
  duration: number; // en secondes
  type: 'breathe' | 'visualize' | 'affirm' | 'reflect' | 'rest';
  breathPattern?: {
    inhale: number;
    hold: number;
    exhale: number;
  };
}

export interface MeditationSession {
  meditationId: string;
  startedAt: Date;
  completedAt?: Date;
  moonPhase: string;
  moonSign: string;
  notes?: string;
  mood_before?: 1 | 2 | 3 | 4 | 5;
  mood_after?: 1 | 2 | 3 | 4 | 5;
}

// ============================================
// MÉDITATIONS PAR PHASE LUNAIRE
// ============================================

export const LUNAR_MEDITATIONS: Meditation[] = [
  // ===== NOUVELLE LUNE =====
  {
    id: 'new_moon_intentions',
    title: 'Semences d\'Intentions',
    subtitle: 'Méditation de Nouvelle Lune',
    duration: 15,
    moonPhase: 'new',
    category: 'intention',
    level: 'beginner',
    description: 'Plantez les graines de vos désirs dans l\'obscurité fertile de la nouvelle lune. C\'est le moment idéal pour définir vos intentions pour le cycle à venir.',
    benefits: [
      'Clarifier vos objectifs',
      'Aligner vos intentions avec les cycles naturels',
      'Créer un espace de possibilités'
    ],
    steps: [
      {
        instruction: 'Installez-vous confortablement dans un espace calme et sombre. Fermez les yeux.',
        duration: 30,
        type: 'rest'
      },
      {
        instruction: 'Respirez profondément. Inspirez la possibilité, expirez les doutes.',
        duration: 120,
        type: 'breathe',
        breathPattern: { inhale: 4, hold: 2, exhale: 6 }
      },
      {
        instruction: 'Visualisez un ciel nocturne sans lune. Dans cette obscurité, tout est possible.',
        duration: 60,
        type: 'visualize'
      },
      {
        instruction: 'Imaginez une petite graine lumineuse dans votre cœur. Elle contient votre intention la plus chère.',
        duration: 90,
        type: 'visualize'
      },
      {
        instruction: 'Quelle est cette intention ? Laissez-la se former clairement dans votre esprit.',
        duration: 120,
        type: 'reflect'
      },
      {
        instruction: 'Visualisez cette graine descendre dans la terre fertile de votre être. Elle est plantée.',
        duration: 90,
        type: 'visualize'
      },
      {
        instruction: 'Répétez intérieurement : "Je plante cette intention avec foi. Le cycle lunaire la nourrira."',
        duration: 60,
        type: 'affirm'
      },
      {
        instruction: 'Respirez doucement, sentez la paix de ce nouveau départ.',
        duration: 90,
        type: 'breathe',
        breathPattern: { inhale: 4, hold: 0, exhale: 4 }
      },
      {
        instruction: 'Quand vous êtes prêt(e), ouvrez doucement les yeux.',
        duration: 30,
        type: 'rest'
      }
    ],
    closingAffirmation: 'Mes intentions sont plantées. La lune les accompagnera vers leur manifestation.'
  },
  
  // ===== PREMIER QUARTIER =====
  {
    id: 'first_quarter_action',
    title: 'Élan d\'Action',
    subtitle: 'Méditation du Premier Quartier',
    duration: 12,
    moonPhase: 'first_quarter',
    category: 'manifestation',
    level: 'beginner',
    description: 'Le premier quartier apporte l\'énergie de l\'action. Cette méditation vous aide à surmonter les premiers obstacles et à maintenir votre élan.',
    benefits: [
      'Renforcer votre détermination',
      'Clarifier les prochaines étapes',
      'Transmuter les résistances'
    ],
    steps: [
      {
        instruction: 'Asseyez-vous avec le dos droit. Sentez votre force intérieure.',
        duration: 30,
        type: 'rest'
      },
      {
        instruction: 'Respirez avec puissance. Chaque inspiration vous remplit d\'énergie.',
        duration: 90,
        type: 'breathe',
        breathPattern: { inhale: 4, hold: 4, exhale: 4 }
      },
      {
        instruction: 'Visualisez la demi-lune : moitié lumière, moitié ombre. Vous êtes à mi-chemin.',
        duration: 60,
        type: 'visualize'
      },
      {
        instruction: 'Quels obstacles se dressent sur votre chemin ? Observez-les sans jugement.',
        duration: 90,
        type: 'reflect'
      },
      {
        instruction: 'Visualisez une épée de lumière dans votre main. Elle tranche à travers les obstacles.',
        duration: 90,
        type: 'visualize'
      },
      {
        instruction: 'Répétez : "J\'ai la force de surmonter tous les défis. Chaque obstacle est un tremplin."',
        duration: 60,
        type: 'affirm'
      },
      {
        instruction: 'Respirez l\'énergie de la détermination. Vous êtes capable.',
        duration: 90,
        type: 'breathe',
        breathPattern: { inhale: 4, hold: 2, exhale: 4 }
      }
    ],
    closingAffirmation: 'Je transforme chaque défi en opportunité. Mon élan est inarrêtable.'
  },
  
  // ===== PLEINE LUNE =====
  {
    id: 'full_moon_release',
    title: 'Lumière de Libération',
    subtitle: 'Méditation de Pleine Lune',
    duration: 20,
    moonPhase: 'full',
    category: 'release',
    level: 'intermediate',
    description: 'La pleine lune illumine ce qui doit être vu et libéré. Cette méditation vous guide pour lâcher ce qui ne vous sert plus.',
    benefits: [
      'Libérer les émotions stagnantes',
      'Faire la paix avec le passé',
      'Créer de l\'espace pour le nouveau'
    ],
    steps: [
      {
        instruction: 'Si possible, placez-vous près d\'une fenêtre où vous pouvez voir la lune, ou imaginez sa lumière.',
        duration: 30,
        type: 'rest'
      },
      {
        instruction: 'Fermez les yeux. Respirez la lumière argentée de la pleine lune.',
        duration: 120,
        type: 'breathe',
        breathPattern: { inhale: 5, hold: 3, exhale: 7 }
      },
      {
        instruction: 'Visualisez la lumière de la lune vous enveloppant complètement, comme un cocon lumineux.',
        duration: 90,
        type: 'visualize'
      },
      {
        instruction: 'Dans cette lumière, qu\'est-ce qui devient visible ? Quelles émotions, croyances ou situations êtes-vous prêt(e) à libérer ?',
        duration: 150,
        type: 'reflect'
      },
      {
        instruction: 'Rassemblez tout ce que vous souhaitez libérer dans une sphère sombre devant vous.',
        duration: 90,
        type: 'visualize'
      },
      {
        instruction: 'Répétez : "Je libère ce qui ne me sert plus. Je pardonne. Je lâche prise."',
        duration: 90,
        type: 'affirm'
      },
      {
        instruction: 'Visualisez la lumière de la lune dissolvant cette sphère. Elle disparaît dans la lumière.',
        duration: 120,
        type: 'visualize'
      },
      {
        instruction: 'Ressentez la légèreté. Respirez dans cet espace nouvellement créé.',
        duration: 90,
        type: 'breathe',
        breathPattern: { inhale: 4, hold: 0, exhale: 6 }
      },
      {
        instruction: 'Remerciez la lune pour son aide. Ouvrez doucement les yeux.',
        duration: 30,
        type: 'rest'
      }
    ],
    closingAffirmation: 'Je suis libre. Ce qui ne me sert plus est parti. Je suis légèreté et lumière.'
  },
  
  // ===== DERNIER QUARTIER =====
  {
    id: 'last_quarter_reflection',
    title: 'Sagesse du Déclin',
    subtitle: 'Méditation du Dernier Quartier',
    duration: 15,
    moonPhase: 'last_quarter',
    category: 'gratitude',
    level: 'beginner',
    description: 'Le dernier quartier invite à la réflexion et à la gratitude. C\'est le moment de reconnaître le chemin parcouru.',
    benefits: [
      'Cultiver la gratitude',
      'Intégrer les leçons du cycle',
      'Se préparer au repos'
    ],
    steps: [
      {
        instruction: 'Installez-vous dans une position confortable. Le cycle touche à sa fin.',
        duration: 30,
        type: 'rest'
      },
      {
        instruction: 'Respirez doucement, avec la sagesse de celui qui a traversé un cycle complet.',
        duration: 90,
        type: 'breathe',
        breathPattern: { inhale: 4, hold: 2, exhale: 5 }
      },
      {
        instruction: 'Réfléchissez : qu\'avez-vous appris ce mois-ci ? Quelles leçons la vie vous a-t-elle offertes ?',
        duration: 150,
        type: 'reflect'
      },
      {
        instruction: 'Pour chaque leçon, dites intérieurement "Merci".',
        duration: 90,
        type: 'affirm'
      },
      {
        instruction: 'Visualisez tous les moments positifs du mois comme des perles lumineuses formant un collier.',
        duration: 90,
        type: 'visualize'
      },
      {
        instruction: 'Répétez : "Je suis reconnaissant(e) pour tout ce que j\'ai vécu. Chaque expérience m\'a enrichi(e)."',
        duration: 60,
        type: 'affirm'
      },
      {
        instruction: 'Respirez la paix de la sagesse acquise.',
        duration: 90,
        type: 'breathe',
        breathPattern: { inhale: 4, hold: 0, exhale: 6 }
      }
    ],
    closingAffirmation: 'Je suis reconnaissant(e) pour ce cycle. Je porte sa sagesse en moi.'
  },
  
  // ===== MÉDITATION UNIVERSELLE =====
  {
    id: 'grounding_earth',
    title: 'Ancrage Terrestre',
    subtitle: 'Connexion à la Terre',
    duration: 10,
    moonPhase: 'any',
    category: 'grounding',
    level: 'beginner',
    description: 'Une méditation d\'ancrage pour vous reconnecter à la Terre et stabiliser votre énergie, efficace quelle que soit la phase lunaire.',
    benefits: [
      'Réduire l\'anxiété',
      'Se sentir centré et stable',
      'Améliorer la concentration'
    ],
    steps: [
      {
        instruction: 'Asseyez-vous les pieds bien à plat sur le sol, ou allongez-vous.',
        duration: 30,
        type: 'rest'
      },
      {
        instruction: 'Fermez les yeux et prenez trois grandes respirations.',
        duration: 60,
        type: 'breathe',
        breathPattern: { inhale: 4, hold: 0, exhale: 4 }
      },
      {
        instruction: 'Visualisez des racines qui poussent depuis la base de votre colonne vertébrale et vos pieds, s\'enfonçant dans la terre.',
        duration: 90,
        type: 'visualize'
      },
      {
        instruction: 'Ces racines descendent profondément, traversant les couches de terre, jusqu\'au cœur chaud et lumineux de la planète.',
        duration: 60,
        type: 'visualize'
      },
      {
        instruction: 'Inspirez l\'énergie de la Terre à travers vos racines. Elle monte en vous, stable et nourricière.',
        duration: 90,
        type: 'breathe',
        breathPattern: { inhale: 5, hold: 2, exhale: 5 }
      },
      {
        instruction: 'Répétez : "Je suis ancré(e). Je suis stable. Je suis en sécurité."',
        duration: 60,
        type: 'affirm'
      },
      {
        instruction: 'Restez quelques instants dans cette connexion, sentant la solidité de la Terre vous soutenir.',
        duration: 90,
        type: 'rest'
      }
    ],
    closingAffirmation: 'Je suis ancré(e) à la Terre. Rien ne peut me déstabiliser.'
  },
  
  {
    id: 'intuition_third_eye',
    title: 'Éveil Intuitif',
    subtitle: 'Activation du Troisième Œil',
    duration: 18,
    moonPhase: 'any',
    category: 'intuition',
    level: 'intermediate',
    description: 'Développez votre intuition en activant votre troisième œil. Idéal avant une lecture de tarot ou pour prendre une décision importante.',
    benefits: [
      'Développer l\'intuition',
      'Clarifier les décisions',
      'Recevoir des insights'
    ],
    steps: [
      {
        instruction: 'Asseyez-vous confortablement, le dos droit. Fermez les yeux.',
        duration: 30,
        type: 'rest'
      },
      {
        instruction: 'Portez votre attention sur le point entre vos sourcils - votre troisième œil.',
        duration: 60,
        type: 'visualize'
      },
      {
        instruction: 'Respirez en imaginant que chaque inspiration nourrit ce point d\'une lumière indigo.',
        duration: 120,
        type: 'breathe',
        breathPattern: { inhale: 4, hold: 4, exhale: 4 }
      },
      {
        instruction: 'Visualisez un œil qui s\'ouvre doucement à cet endroit, révélant un espace infini de sagesse.',
        duration: 90,
        type: 'visualize'
      },
      {
        instruction: 'Posez une question à votre intuition. Puis écoutez dans le silence.',
        duration: 180,
        type: 'reflect'
      },
      {
        instruction: 'Accueillez toute image, sensation ou pensée qui émerge sans la juger.',
        duration: 120,
        type: 'reflect'
      },
      {
        instruction: 'Répétez : "Je fais confiance à ma sagesse intérieure. Mon intuition me guide."',
        duration: 60,
        type: 'affirm'
      },
      {
        instruction: 'Doucement, laissez l\'œil se refermer tout en gardant la connexion active.',
        duration: 60,
        type: 'visualize'
      }
    ],
    closingAffirmation: 'Mon intuition est éveillée. Je perçois au-delà des apparences.'
  },
  
  {
    id: 'heart_healing',
    title: 'Guérison du Cœur',
    subtitle: 'Méditation de Compassion',
    duration: 15,
    moonPhase: 'any',
    category: 'healing',
    level: 'intermediate',
    description: 'Une méditation douce pour guérir les blessures du cœur et cultiver l\'amour de soi.',
    benefits: [
      'Guérir les blessures émotionnelles',
      'Développer l\'amour de soi',
      'Ouvrir le cœur'
    ],
    steps: [
      {
        instruction: 'Placez vos deux mains sur votre cœur. Sentez sa chaleur.',
        duration: 30,
        type: 'rest'
      },
      {
        instruction: 'Respirez doucement dans votre cœur, comme si l\'air y entrait directement.',
        duration: 90,
        type: 'breathe',
        breathPattern: { inhale: 4, hold: 2, exhale: 6 }
      },
      {
        instruction: 'Visualisez une lumière rose et dorée qui émane de votre cœur à chaque battement.',
        duration: 90,
        type: 'visualize'
      },
      {
        instruction: 'S\'il y a de la douleur, laissez cette lumière l\'envelopper avec douceur, sans la forcer à partir.',
        duration: 120,
        type: 'visualize'
      },
      {
        instruction: 'Dites-vous intérieurement : "Je mérite l\'amour. Je me pardonne. Je m\'accepte tel(le) que je suis."',
        duration: 90,
        type: 'affirm'
      },
      {
        instruction: 'Visualisez votre cœur comme une fleur qui s\'ouvre, pétale après pétale.',
        duration: 90,
        type: 'visualize'
      },
      {
        instruction: 'Envoyez cette lumière d\'amour à quelqu\'un qui en a besoin, puis au monde entier.',
        duration: 90,
        type: 'visualize'
      },
      {
        instruction: 'Respirez dans la paix de votre cœur ouvert.',
        duration: 60,
        type: 'breathe',
        breathPattern: { inhale: 4, hold: 0, exhale: 4 }
      }
    ],
    closingAffirmation: 'Mon cœur est guéri. Il déborde d\'amour pour moi-même et pour le monde.'
  }
];

// ============================================
// FONCTIONS UTILITAIRES
// ============================================

/**
 * Récupère les méditations appropriées pour la phase lunaire actuelle
 */
export function getMeditationsForPhase(
  moonPhase: 'new' | 'waxing_crescent' | 'first_quarter' | 'waxing_gibbous' | 'full' | 'waning_gibbous' | 'last_quarter' | 'waning_crescent'
): Meditation[] {
  const phaseMeditations = LUNAR_MEDITATIONS.filter(m => m.moonPhase === moonPhase);
  const universalMeditations = LUNAR_MEDITATIONS.filter(m => m.moonPhase === 'any');
  
  return [...phaseMeditations, ...universalMeditations];
}

/**
 * Récupère une méditation par son ID
 */
export function getMeditationById(id: string): Meditation | undefined {
  return LUNAR_MEDITATIONS.find(m => m.id === id);
}

/**
 * Récupère les méditations par catégorie
 */
export function getMeditationsByCategory(category: Meditation['category']): Meditation[] {
  return LUNAR_MEDITATIONS.filter(m => m.category === category);
}

/**
 * Récupère les méditations par niveau
 */
export function getMeditationsByLevel(level: Meditation['level']): Meditation[] {
  return LUNAR_MEDITATIONS.filter(m => m.level === level);
}

/**
 * Calcule la durée totale en secondes d'une méditation
 */
export function getMeditationTotalDuration(meditation: Meditation): number {
  return meditation.steps.reduce((total, step) => total + step.duration, 0);
}

/**
 * Sauvegarde une session de méditation
 */
export function saveMeditationSession(session: MeditationSession): void {
  if (typeof window === 'undefined') return;
  
  const stored = localStorage.getItem('aurea_meditation_sessions');
  const sessions: MeditationSession[] = stored ? JSON.parse(stored) : [];
  
  sessions.push(session);
  localStorage.setItem('aurea_meditation_sessions', JSON.stringify(sessions));
}

/**
 * Récupère l'historique des sessions
 */
export function getMeditationHistory(): MeditationSession[] {
  if (typeof window === 'undefined') return [];
  
  const stored = localStorage.getItem('aurea_meditation_sessions');
  return stored ? JSON.parse(stored) : [];
}

/**
 * Calcule les statistiques de méditation
 */
export function getMeditationStats(): {
  totalSessions: number;
  totalMinutes: number;
  averageMoodImprovement: number;
  favoriteCategory: string;
  streak: number;
} {
  const sessions = getMeditationHistory();
  
  if (sessions.length === 0) {
    return {
      totalSessions: 0,
      totalMinutes: 0,
      averageMoodImprovement: 0,
      favoriteCategory: 'intention',
      streak: 0
    };
  }
  
  const totalMinutes = sessions.reduce((total, s) => {
    const meditation = getMeditationById(s.meditationId);
    return total + (meditation?.duration || 0);
  }, 0);
  
  const moodImprovements = sessions
    .filter(s => s.mood_before && s.mood_after)
    .map(s => (s.mood_after || 0) - (s.mood_before || 0));
  
  const avgMoodImprovement = moodImprovements.length > 0
    ? moodImprovements.reduce((a, b) => a + b, 0) / moodImprovements.length
    : 0;
  
  // Trouver la catégorie favorite
  const categoryCounts: Record<string, number> = {};
  sessions.forEach(s => {
    const meditation = getMeditationById(s.meditationId);
    if (meditation) {
      categoryCounts[meditation.category] = (categoryCounts[meditation.category] || 0) + 1;
    }
  });
  
  const favoriteCategory = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1])[0]?.[0] || 'intention';
  
  return {
    totalSessions: sessions.length,
    totalMinutes,
    averageMoodImprovement: avgMoodImprovement,
    favoriteCategory,
    streak: 0 // À implémenter avec les dates
  };
}

/**
 * Recommande une méditation basée sur le contexte
 */
export function recommendMeditation(
  moonPhase: string,
  mood?: number,
  timeAvailable?: number
): Meditation {
  const availableMeditations = getMeditationsForPhase(moonPhase as any);
  
  // Filtrer par temps disponible si spécifié
  let filtered = timeAvailable
    ? availableMeditations.filter(m => m.duration <= timeAvailable)
    : availableMeditations;
  
  if (filtered.length === 0) filtered = availableMeditations;
  
  // Si mood bas, privilégier healing ou grounding
  if (mood && mood <= 2) {
    const healingMeditation = filtered.find(m => m.category === 'healing' || m.category === 'grounding');
    if (healingMeditation) return healingMeditation;
  }
  
  // Sinon, retourner la méditation la plus appropriée pour la phase
  const phaseMeditation = filtered.find(m => m.moonPhase !== 'any');
  return phaseMeditation || filtered[0];
}
