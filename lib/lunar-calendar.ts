// ============================================
// AUREA - CALENDRIER LUNAIRE & RITUELS
// ============================================
// Phases lunaires et rituels personnalisés
// ============================================

import { ZodiacSign } from './astro';

// ============================================
// TYPES
// ============================================

export interface MoonPhaseInfo {
  phase: MoonPhase;
  phaseFr: string;
  emoji: string;
  illumination: number;
  sign: ZodiacSign;
  signFr: string;
  exactDate?: Date;
  description: string;
  energy: string;
  keywords: string[];
}

export interface LunarRitual {
  id: string;
  title: string;
  duration: string;
  description: string;
  steps: string[];
  bestFor: string[];
  moonPhases: MoonPhase[];
  elements?: ('Fire' | 'Earth' | 'Air' | 'Water')[];
  personalizedTip?: string;
}

export interface LunarCalendarDay {
  date: Date;
  moonPhase: MoonPhaseInfo;
  isSpecial: boolean;
  specialEvent?: string;
  rituals: LunarRitual[];
  voidOfCourse?: { start: Date; end: Date };
}

export type MoonPhase = 
  | 'new_moon'
  | 'waxing_crescent' 
  | 'first_quarter'
  | 'waxing_gibbous'
  | 'full_moon'
  | 'waning_gibbous'
  | 'last_quarter'
  | 'waning_crescent';

// ============================================
// CALCULS LUNAIRES
// ============================================

const LUNAR_CYCLE = 29.53058867; // Durée du cycle lunaire en jours
const REFERENCE_NEW_MOON = new Date('2024-01-11T11:57:00Z'); // Nouvelle lune de référence

export function getMoonPhase(date: Date = new Date()): MoonPhaseInfo {
  const daysSinceNewMoon = (date.getTime() - REFERENCE_NEW_MOON.getTime()) / (1000 * 60 * 60 * 24);
  const cyclePosition = daysSinceNewMoon % LUNAR_CYCLE;
  const normalizedPosition = cyclePosition / LUNAR_CYCLE;
  
  // Phase et illumination
  let phase: MoonPhase;
  let phaseFr: string;
  let emoji: string;
  let illumination: number;
  
  if (normalizedPosition < 0.0625) {
    phase = 'new_moon';
    phaseFr = 'Nouvelle Lune';
    emoji = '🌑';
    illumination = normalizedPosition * 8 * 12.5;
  } else if (normalizedPosition < 0.25) {
    phase = 'waxing_crescent';
    phaseFr = 'Premier Croissant';
    emoji = '🌒';
    illumination = (normalizedPosition - 0.0625) * 4 * 25 + 12.5;
  } else if (normalizedPosition < 0.3125) {
    phase = 'first_quarter';
    phaseFr = 'Premier Quartier';
    emoji = '🌓';
    illumination = 50;
  } else if (normalizedPosition < 0.5) {
    phase = 'waxing_gibbous';
    phaseFr = 'Lune Gibbeuse Croissante';
    emoji = '🌔';
    illumination = 50 + (normalizedPosition - 0.3125) * 4 * 25;
  } else if (normalizedPosition < 0.5625) {
    phase = 'full_moon';
    phaseFr = 'Pleine Lune';
    emoji = '🌕';
    illumination = 100;
  } else if (normalizedPosition < 0.75) {
    phase = 'waning_gibbous';
    phaseFr = 'Lune Gibbeuse Décroissante';
    emoji = '🌖';
    illumination = 100 - (normalizedPosition - 0.5625) * 4 * 25;
  } else if (normalizedPosition < 0.8125) {
    phase = 'last_quarter';
    phaseFr = 'Dernier Quartier';
    emoji = '🌗';
    illumination = 50;
  } else {
    phase = 'waning_crescent';
    phaseFr = 'Dernier Croissant';
    emoji = '🌘';
    illumination = 50 - (normalizedPosition - 0.8125) * 4 * 25;
  }
  
  // Calcul du signe lunaire (simplifié)
  const moonSign = getMoonSign(date);
  
  return {
    phase,
    phaseFr,
    emoji,
    illumination: Math.round(illumination),
    sign: moonSign,
    signFr: getSignFr(moonSign),
    description: getMoonPhaseDescription(phase),
    energy: getMoonPhaseEnergy(phase),
    keywords: getMoonPhaseKeywords(phase)
  };
}

function getMoonSign(date: Date): ZodiacSign {
  // La Lune traverse un signe en ~2.5 jours
  const signs: ZodiacSign[] = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
                               'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  
  // Référence : Lune en Cancer le 11 jan 2024
  const referenceMoonSign = 3; // Cancer = index 3
  const referenceDate = new Date('2024-01-11');
  
  const daysDiff = (date.getTime() - referenceDate.getTime()) / (1000 * 60 * 60 * 24);
  const signsPassed = Math.floor(daysDiff / 2.5);
  const currentSignIndex = (referenceMoonSign + signsPassed) % 12;
  
  return signs[currentSignIndex];
}

function getSignFr(sign: ZodiacSign): string {
  const translations: Record<ZodiacSign, string> = {
    Aries: 'Bélier', Taurus: 'Taureau', Gemini: 'Gémeaux', Cancer: 'Cancer',
    Leo: 'Lion', Virgo: 'Vierge', Libra: 'Balance', Scorpio: 'Scorpion',
    Sagittarius: 'Sagittaire', Capricorn: 'Capricorne', Aquarius: 'Verseau', Pisces: 'Poissons'
  };
  return translations[sign];
}

// ============================================
// DESCRIPTIONS DES PHASES
// ============================================

function getMoonPhaseDescription(phase: MoonPhase): string {
  const descriptions: Record<MoonPhase, string> = {
    new_moon: "La Nouvelle Lune marque le début d'un nouveau cycle. C'est le moment de planter des graines — littérales ou métaphoriques. L'énergie est introspective, tournée vers l'intérieur. C'est le moment idéal pour définir tes intentions.",
    waxing_crescent: "Le Premier Croissant apporte l'énergie des débuts. Les intentions posées à la Nouvelle Lune commencent à prendre forme. C'est le moment d'agir sur tes projets, de faire les premiers pas.",
    first_quarter: "Le Premier Quartier apporte des défis et des choix. C'est un moment de décision et d'action. Des obstacles peuvent apparaître pour tester ta détermination.",
    waxing_gibbous: "La Lune Gibbeuse Croissante est un temps d'affinage et de perfectionnement. Les projets avancent, ajuste les détails. Prépare-toi pour la culmination.",
    full_moon: "La Pleine Lune est le sommet du cycle — illumination, révélation, culmination. Les émotions sont à leur apogée. C'est le moment des récoltes, des prises de conscience, des célébrations.",
    waning_gibbous: "La Lune Gibbeuse Décroissante invite au partage et à la gratitude. Transmets ce que tu as appris, exprime ta reconnaissance. L'énergie commence à se tourner vers l'intérieur.",
    last_quarter: "Le Dernier Quartier est un temps de libération et de lâcher-prise. Qu'est-ce qui ne te sert plus ? C'est le moment de faire le tri, de te délester.",
    waning_crescent: "Le Dernier Croissant invite au repos et à l'introspection. Le cycle se termine, prépare l'espace pour le nouveau. C'est le moment du silence intérieur, de la récupération."
  };
  return descriptions[phase];
}

function getMoonPhaseEnergy(phase: MoonPhase): string {
  const energies: Record<MoonPhase, string> = {
    new_moon: "Introspection & Intentions",
    waxing_crescent: "Action & Élan",
    first_quarter: "Décision & Défi",
    waxing_gibbous: "Affinage & Persévérance",
    full_moon: "Illumination & Culmination",
    waning_gibbous: "Gratitude & Partage",
    last_quarter: "Libération & Tri",
    waning_crescent: "Repos & Lâcher-prise"
  };
  return energies[phase];
}

function getMoonPhaseKeywords(phase: MoonPhase): string[] {
  const keywords: Record<MoonPhase, string[]> = {
    new_moon: ["Nouveau départ", "Intentions", "Silence", "Potentiel"],
    waxing_crescent: ["Action", "Élan", "Courage", "Initiative"],
    first_quarter: ["Décision", "Défi", "Détermination", "Choix"],
    waxing_gibbous: ["Perfectionnement", "Ajustement", "Patience", "Focus"],
    full_moon: ["Illumination", "Émotions", "Révélation", "Célébration"],
    waning_gibbous: ["Gratitude", "Partage", "Transmission", "Générosité"],
    last_quarter: ["Libération", "Lâcher-prise", "Tri", "Nettoyage"],
    waning_crescent: ["Repos", "Introspection", "Récupération", "Préparation"]
  };
  return keywords[phase];
}

// ============================================
// RITUELS LUNAIRES
// ============================================

export const LUNAR_RITUALS: LunarRitual[] = [
  // NOUVELLE LUNE
  {
    id: 'new_moon_intentions',
    title: "Rituel d'Intentions",
    duration: "15-20 minutes",
    description: "Pose tes intentions pour le cycle lunaire qui commence. La Nouvelle Lune est le moment le plus puissant pour planter des graines de changement.",
    steps: [
      "Trouve un espace calme et éteins les distractions",
      "Allume une bougie si tu le souhaites (symbolise la lumière à venir)",
      "Prends 5 respirations profondes pour te centrer",
      "Écris 3 intentions claires et positives pour ce cycle",
      "Formule-les au présent, comme si c'était déjà réel",
      "Lis-les à voix haute avec conviction",
      "Visualise chaque intention réalisée pendant 1-2 minutes",
      "Remercie et range tes intentions dans un endroit spécial"
    ],
    bestFor: ["Nouveaux projets", "Changements d'habitudes", "Objectifs personnels"],
    moonPhases: ['new_moon']
  },
  {
    id: 'new_moon_meditation',
    title: "Méditation du Vide Fertile",
    duration: "10 minutes",
    description: "Une méditation guidée pour embrasser le vide créatif de la Nouvelle Lune et te connecter à ton potentiel.",
    steps: [
      "Assieds-toi confortablement dans l'obscurité ou les yeux fermés",
      "Imagine-toi dans un espace noir, infini, paisible",
      "Ce vide n'est pas néant — c'est pure potentialité",
      "Sens que tout est possible dans cet espace",
      "Laisse émerger une image de ce que tu veux créer",
      "Ne force rien, observe simplement ce qui vient",
      "Quand tu es prêt, reviens doucement à la lumière"
    ],
    bestFor: ["Clarté mentale", "Inspiration", "Reset émotionnel"],
    moonPhases: ['new_moon', 'waning_crescent']
  },
  
  // PLEINE LUNE
  {
    id: 'full_moon_release',
    title: "Rituel de Libération",
    duration: "20-30 minutes",
    description: "La Pleine Lune illumine ce qui doit être libéré. Ce rituel t'aide à lâcher ce qui ne te sert plus.",
    steps: [
      "Écris sur un papier ce que tu veux libérer (peurs, croyances, habitudes)",
      "Sois spécifique et honnête — personne ne lira ceci",
      "Relis ta liste et ressens le poids de ces choses",
      "Dis à voix haute : 'Je choisis de lâcher [chaque élément]'",
      "Brûle le papier de façon sécuritaire (ou déchire-le en petits morceaux)",
      "Regarde la transformation — le papier en fumée ou confettis",
      "Respire profondément et sens l'espace que tu viens de créer",
      "Termine par 3 choses pour lesquelles tu es reconnaissant"
    ],
    bestFor: ["Libération émotionnelle", "Fin de patterns", "Pardon"],
    moonPhases: ['full_moon']
  },
  {
    id: 'full_moon_gratitude',
    title: "Cercle de Gratitude",
    duration: "10-15 minutes",
    description: "Célèbre les accomplissements de ce cycle et cultive la gratitude pour amplifier l'énergie positive.",
    steps: [
      "Prends ton journal ou un papier",
      "Écris 10 choses pour lesquelles tu es reconnaissant ce mois-ci",
      "Inclus au moins 3 choses que TU as accomplies",
      "Relis ta liste lentement, en savourant chaque élément",
      "Ferme les yeux et laisse la gratitude remplir ton cœur",
      "Si possible, partage ta gratitude avec quelqu'un"
    ],
    bestFor: ["Bien-être", "Abondance", "Connexion"],
    moonPhases: ['full_moon', 'waning_gibbous']
  },
  {
    id: 'full_moon_charging',
    title: "Charge Lunaire",
    duration: "5 minutes + nuit",
    description: "Utilise l'énergie de la Pleine Lune pour charger des objets significatifs (cristaux, bijoux, eau).",
    steps: [
      "Choisis un objet que tu veux charger (cristal, bijou, bouteille d'eau)",
      "Nettoie-le physiquement ou énergétiquement (fumée de sauge, son de cloche)",
      "Tiens l'objet et définis ton intention pour lui",
      "Place-le sur un rebord de fenêtre où la lune peut l'éclairer",
      "Laisse-le toute la nuit (ou au moins quelques heures)",
      "Récupère-le au matin et utilise-le avec ton intention"
    ],
    bestFor: ["Amplification énergétique", "Objets rituels", "Eau de lune"],
    moonPhases: ['full_moon']
  },
  
  // PHASES CROISSANTES
  {
    id: 'waxing_action',
    title: "Sprint d'Action",
    duration: "25 minutes",
    description: "L'énergie croissante de la Lune soutient l'action. Ce rituel t'aide à avancer concrètement sur tes projets.",
    steps: [
      "Choisis UN projet ou intention de ta Nouvelle Lune",
      "Identifie 3 actions concrètes que tu peux faire MAINTENANT",
      "Règle un timer de 25 minutes (technique Pomodoro)",
      "Travaille sur ces actions sans distraction",
      "À la fin, note tes progrès et ce qui reste à faire",
      "Célèbre ce que tu as accompli, même si c'est petit"
    ],
    bestFor: ["Productivité", "Projets créatifs", "Objectifs professionnels"],
    moonPhases: ['waxing_crescent', 'first_quarter', 'waxing_gibbous']
  },
  {
    id: 'first_quarter_decision',
    title: "Clarification de Décision",
    duration: "15 minutes",
    description: "Le Premier Quartier apporte des choix. Ce rituel t'aide à prendre des décisions alignées.",
    steps: [
      "Identifie la décision que tu dois prendre",
      "Divise une page en deux : Option A | Option B",
      "Pour chaque option, écris les pour et les contre",
      "Ferme les yeux et imagine-toi ayant choisi A — comment te sens-tu ?",
      "Fais de même pour B — compare les sensations",
      "Ta réponse est souvent dans le corps, pas dans la tête",
      "Engage-toi sur une option et fais le premier pas"
    ],
    bestFor: ["Décisions importantes", "Clarté", "Alignement"],
    moonPhases: ['first_quarter']
  },
  
  // PHASES DÉCROISSANTES
  {
    id: 'waning_declutter',
    title: "Désencombrement Conscient",
    duration: "30-60 minutes",
    description: "L'énergie décroissante soutient le tri et la libération. Désencombre un espace physique pour libérer de l'énergie.",
    steps: [
      "Choisis UN espace à désencombrer (tiroir, placard, bureau)",
      "Sors TOUT de cet espace",
      "Pour chaque objet, demande : 'Cela me sert-il ? M'apporte-t-il de la joie ?'",
      "Crée 3 piles : Garder, Donner, Jeter",
      "Nettoie l'espace vide",
      "Replace seulement ce que tu gardes, avec intention",
      "Évacue les piles Donner et Jeter rapidement"
    ],
    bestFor: ["Clarté mentale", "Énergie stagnante", "Renouveau"],
    moonPhases: ['waning_gibbous', 'last_quarter', 'waning_crescent']
  },
  {
    id: 'last_quarter_forgiveness',
    title: "Pratique de Pardon",
    duration: "15-20 minutes",
    description: "Le Dernier Quartier est idéal pour libérer les rancœurs. Le pardon est pour toi, pas pour l'autre.",
    steps: [
      "Identifie une situation ou personne que tu as du mal à pardonner",
      "Écris ce qui s'est passé et comment tu t'es senti",
      "Reconnais ta douleur — elle est valide",
      "Comprends que pardonner n'est pas approuver ou oublier",
      "Répète : 'Je choisis de libérer cette charge pour MON bien-être'",
      "Visualise la situation s'éloigner, devenir floue, disparaître",
      "Respire dans l'espace libéré et remplis-le de paix"
    ],
    bestFor: ["Guérison émotionnelle", "Libération", "Paix intérieure"],
    moonPhases: ['last_quarter', 'waning_crescent']
  },
  {
    id: 'waning_crescent_rest',
    title: "Journée de Récupération",
    duration: "Journée entière",
    description: "Le Dernier Croissant demande du repos. Ce n'est pas un rituel actif mais une permission de ralentir.",
    steps: [
      "Aujourd'hui, tu as permission de ne rien accomplir",
      "Annule ce qui peut être annulé sans conséquence",
      "Dors plus si ton corps le demande",
      "Évite les écrans et stimulations intenses",
      "Passe du temps dans le calme — bain, nature, lecture",
      "Si des pensées d'action viennent, note-les pour plus tard",
      "Fais confiance au cycle — le repos prépare le prochain élan"
    ],
    bestFor: ["Prévention du burnout", "Écoute du corps", "Régénération"],
    moonPhases: ['waning_crescent']
  }
];

// ============================================
// RITUELS PERSONNALISÉS
// ============================================

export function getPersonalizedRituals(
  moonPhase: MoonPhase,
  sunSign: ZodiacSign,
  moonSign: ZodiacSign
): LunarRitual[] {
  // Filtrer les rituels appropriés pour la phase
  const phaseRituals = LUNAR_RITUALS.filter(r => r.moonPhases.includes(moonPhase));
  
  // Ajouter des conseils personnalisés basés sur le signe lunaire
  return phaseRituals.map(ritual => ({
    ...ritual,
    personalizedTip: getPersonalizedTip(ritual, moonSign)
  }));
}

function getPersonalizedTip(ritual: LunarRitual, moonSign: ZodiacSign): string {
  const element = getElement(moonSign);
  
  const tips: Record<string, Record<string, string>> = {
    new_moon_intentions: {
      Fire: "Avec ta Lune de Feu, tes intentions seront plus puissantes si elles incluent de l'action et du mouvement.",
      Earth: "Ta Lune de Terre a besoin d'intentions concrètes et mesurables. Sois spécifique.",
      Air: "Ta Lune d'Air peut éparpiller les intentions. Choisis-en moins mais avec plus de clarté.",
      Water: "Ta Lune d'Eau est intuitive. Laisse tes intentions émerger de ton ressenti profond."
    },
    full_moon_release: {
      Fire: "Ta Lune de Feu peut résister à lâcher prise. Utilise l'élément du feu (brûler) pour symboliser la transformation.",
      Earth: "Ta Lune de Terre s'accroche à la sécurité. Rappelle-toi que lâcher crée de l'espace pour mieux.",
      Air: "Ta Lune d'Air peut intellectualiser. Descends dans le corps pour vraiment ressentir la libération.",
      Water: "Ta Lune d'Eau peut se noyer dans les émotions. Pleure si tu en as besoin, c'est une libération."
    }
  };
  
  return tips[ritual.id]?.[element] || `Avec ta Lune en ${moonSign}, adapte ce rituel à ce qui résonne pour toi.`;
}

function getElement(sign: ZodiacSign): string {
  const elements: Record<ZodiacSign, string> = {
    Aries: 'Fire', Taurus: 'Earth', Gemini: 'Air', Cancer: 'Water',
    Leo: 'Fire', Virgo: 'Earth', Libra: 'Air', Scorpio: 'Water',
    Sagittarius: 'Fire', Capricorn: 'Earth', Aquarius: 'Air', Pisces: 'Water'
  };
  return elements[sign];
}

// ============================================
// CALENDRIER MENSUEL
// ============================================

export function getMonthlyLunarCalendar(year: number, month: number): LunarCalendarDay[] {
  const days: LunarCalendarDay[] = [];
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const moonPhase = getMoonPhase(date);
    
    const isSpecial = ['new_moon', 'full_moon', 'first_quarter', 'last_quarter'].includes(moonPhase.phase);
    
    days.push({
      date,
      moonPhase,
      isSpecial,
      specialEvent: isSpecial ? moonPhase.phaseFr : undefined,
      rituals: getPersonalizedRituals(moonPhase.phase, 'Aries', 'Aries') // Sera personnalisé avec le vrai profil
    });
  }
  
  return days;
}

// ============================================
// PROCHAINS ÉVÉNEMENTS LUNAIRES
// ============================================

export function getUpcomingLunarEvents(days: number = 30): { date: Date; event: string; phase: MoonPhase }[] {
  const events: { date: Date; event: string; phase: MoonPhase }[] = [];
  const today = new Date();
  
  for (let i = 0; i <= days; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    
    const moonPhase = getMoonPhase(date);
    const nextDayPhase = getMoonPhase(new Date(date.getTime() + 24 * 60 * 60 * 1000));
    
    // Détecter les changements de phase majeurs
    if (moonPhase.phase !== nextDayPhase.phase) {
      if (['new_moon', 'full_moon', 'first_quarter', 'last_quarter'].includes(nextDayPhase.phase)) {
        events.push({
          date: new Date(date.getTime() + 24 * 60 * 60 * 1000),
          event: nextDayPhase.phaseFr,
          phase: nextDayPhase.phase
        });
      }
    }
  }
  
  return events;
}
