// ============================================
// AUREA - RÉTRO-TRANSITS
// ============================================
// Analyse des transits passés pour comprendre
// les événements de vie
// ============================================

import { ZodiacSign, Planet, NatalChartData } from './astro';

export interface RetroTransit {
  date: Date;
  transitPlanet: Planet;
  transitSign: ZodiacSign;
  aspectType: 'conjunction' | 'opposition' | 'trine' | 'square' | 'sextile';
  natalPlanet: Planet | 'Ascendant';
  natalSign: ZodiacSign;
  intensity: 'low' | 'medium' | 'high' | 'critical';
  theme: string;
  description: string;
  possibleEvents: string[];
  lifeArea: 'identity' | 'emotions' | 'communication' | 'home' | 'creativity' | 'work' | 'relationships' | 'transformation' | 'expansion' | 'career' | 'community' | 'spirituality';
}

export interface RetroAnalysis {
  period: {
    start: Date;
    end: Date;
  };
  majorTransits: RetroTransit[];
  dominantThemes: string[];
  lifeLessons: string[];
  summary: string;
}

// ============================================
// DONNÉES DES TRANSITS MAJEURS PASSÉS
// ============================================

// Positions approximatives des planètes lentes (pour les 5 dernières années)
const SLOW_PLANET_POSITIONS: Record<string, Record<Planet, ZodiacSign>> = {
  '2020': { Sun: 'Capricorn', Moon: 'Aries', Mercury: 'Aquarius', Venus: 'Pisces', Mars: 'Aries', Jupiter: 'Capricorn', Saturn: 'Capricorn', Uranus: 'Taurus', Neptune: 'Pisces', Pluto: 'Capricorn' },
  '2021': { Sun: 'Aquarius', Moon: 'Taurus', Mercury: 'Aquarius', Venus: 'Capricorn', Mars: 'Taurus', Jupiter: 'Aquarius', Saturn: 'Aquarius', Uranus: 'Taurus', Neptune: 'Pisces', Pluto: 'Capricorn' },
  '2022': { Sun: 'Aquarius', Moon: 'Cancer', Mercury: 'Capricorn', Venus: 'Capricorn', Mars: 'Sagittarius', Jupiter: 'Pisces', Saturn: 'Aquarius', Uranus: 'Taurus', Neptune: 'Pisces', Pluto: 'Capricorn' },
  '2023': { Sun: 'Aquarius', Moon: 'Virgo', Mercury: 'Capricorn', Venus: 'Aquarius', Mars: 'Gemini', Jupiter: 'Aries', Saturn: 'Pisces', Uranus: 'Taurus', Neptune: 'Pisces', Pluto: 'Capricorn' },
  '2024': { Sun: 'Capricorn', Moon: 'Libra', Mercury: 'Capricorn', Venus: 'Sagittarius', Mars: 'Capricorn', Jupiter: 'Taurus', Saturn: 'Pisces', Uranus: 'Taurus', Neptune: 'Pisces', Pluto: 'Aquarius' },
  '2025': { Sun: 'Aquarius', Moon: 'Scorpio', Mercury: 'Capricorn', Venus: 'Pisces', Mars: 'Cancer', Jupiter: 'Gemini', Saturn: 'Pisces', Uranus: 'Taurus', Neptune: 'Pisces', Pluto: 'Aquarius' }
};

// ============================================
// INTERPRÉTATIONS DES TRANSITS
// ============================================

const TRANSIT_THEMES: Record<Planet, Record<string, { theme: string; events: string[]; area: RetroTransit['lifeArea'] }>> = {
  Saturn: {
    conjunction: {
      theme: "Restructuration majeure",
      events: ["Prise de responsabilités", "Fin d'un cycle", "Maturité forcée", "Test de réalité"],
      area: 'career'
    },
    opposition: {
      theme: "Confrontation aux limites",
      events: ["Obstacles professionnels", "Conflits d'autorité", "Remise en question"],
      area: 'career'
    },
    square: {
      theme: "Friction et croissance",
      events: ["Défis de carrière", "Frustrations", "Leçons difficiles"],
      area: 'work'
    },
    trine: {
      theme: "Stabilisation positive",
      events: ["Reconnaissance", "Consolidation", "Progrès stable"],
      area: 'career'
    },
    sextile: {
      theme: "Opportunité de structure",
      events: ["Nouvelle responsabilité", "Mentorat", "Organisation"],
      area: 'work'
    }
  },
  Jupiter: {
    conjunction: {
      theme: "Expansion et chance",
      events: ["Nouvelle opportunité", "Voyage important", "Croissance", "Succès"],
      area: 'expansion'
    },
    opposition: {
      theme: "Excès et ajustement",
      events: ["Sur-engagement", "Besoin de modération", "Rééquilibrage"],
      area: 'expansion'
    },
    square: {
      theme: "Croissance par le défi",
      events: ["Ambition contrariée", "Trop vouloir trop vite"],
      area: 'expansion'
    },
    trine: {
      theme: "Bénédiction naturelle",
      events: ["Chance", "Facilité", "Protection", "Abondance"],
      area: 'expansion'
    },
    sextile: {
      theme: "Opportunité à saisir",
      events: ["Porte qui s'ouvre", "Connexion favorable"],
      area: 'expansion'
    }
  },
  Uranus: {
    conjunction: {
      theme: "Révolution personnelle",
      events: ["Changement radical", "Libération", "Éveil soudain", "Rupture"],
      area: 'identity'
    },
    opposition: {
      theme: "Confrontation au changement",
      events: ["Crise d'identité", "Besoin de liberté", "Événement perturbateur"],
      area: 'relationships'
    },
    square: {
      theme: "Tension vers la liberté",
      events: ["Frustration", "Besoin d'indépendance", "Rébellion"],
      area: 'identity'
    },
    trine: {
      theme: "Innovation harmonieuse",
      events: ["Changement positif", "Créativité", "Originalité"],
      area: 'creativity'
    },
    sextile: {
      theme: "Opportunité de renouveau",
      events: ["Nouvelle perspective", "Ouverture d'esprit"],
      area: 'creativity'
    }
  },
  Neptune: {
    conjunction: {
      theme: "Dissolution et transcendance",
      events: ["Confusion", "Inspiration spirituelle", "Perte de repères", "Éveil artistique"],
      area: 'spirituality'
    },
    opposition: {
      theme: "Illusion vs réalité",
      events: ["Désillusion", "Révélation", "Fin d'une illusion"],
      area: 'relationships'
    },
    square: {
      theme: "Brouillard et incertitude",
      events: ["Confusion", "Tromperie possible", "Besoin de clarté"],
      area: 'spirituality'
    },
    trine: {
      theme: "Inspiration divine",
      events: ["Créativité accrue", "Intuition forte", "Connexion spirituelle"],
      area: 'spirituality'
    },
    sextile: {
      theme: "Ouverture spirituelle",
      events: ["Sensibilité accrue", "Rêves significatifs"],
      area: 'spirituality'
    }
  },
  Pluto: {
    conjunction: {
      theme: "Transformation profonde",
      events: ["Mort symbolique", "Renaissance", "Pouvoir retrouvé", "Crise majeure"],
      area: 'transformation'
    },
    opposition: {
      theme: "Confrontation au pouvoir",
      events: ["Lutte de pouvoir", "Manipulation", "Révélation choquante"],
      area: 'relationships'
    },
    square: {
      theme: "Crise de pouvoir",
      events: ["Obsession", "Contrôle", "Destruction/reconstruction"],
      area: 'transformation'
    },
    trine: {
      theme: "Transformation harmonieuse",
      events: ["Régénération", "Pouvoir personnel", "Guérison profonde"],
      area: 'transformation'
    },
    sextile: {
      theme: "Opportunité de transformation",
      events: ["Prise de conscience", "Changement graduel"],
      area: 'transformation'
    }
  },
  Mars: {
    conjunction: { theme: "Énergie et action", events: ["Initiative", "Conflit possible", "Énergie forte"], area: 'identity' },
    opposition: { theme: "Confrontation", events: ["Conflit", "Compétition", "Assertion"], area: 'relationships' },
    square: { theme: "Frustration active", events: ["Impatience", "Colère", "Obstacles"], area: 'work' },
    trine: { theme: "Action fluide", events: ["Énergie positive", "Réussite", "Sport"], area: 'identity' },
    sextile: { theme: "Opportunité d'agir", events: ["Motivation", "Dynamisme"], area: 'work' }
  },
  Venus: {
    conjunction: { theme: "Harmonie et amour", events: ["Rencontre amoureuse", "Beauté", "Plaisirs"], area: 'relationships' },
    opposition: { theme: "Tension relationnelle", events: ["Désaccord amoureux", "Jalousie"], area: 'relationships' },
    square: { theme: "Friction amoureuse", events: ["Conflit de valeurs", "Tension financière"], area: 'relationships' },
    trine: { theme: "Grâce et facilité", events: ["Amour facile", "Argent", "Beauté"], area: 'relationships' },
    sextile: { theme: "Opportunité sociale", events: ["Rencontre", "Harmonie"], area: 'relationships' }
  },
  Mercury: {
    conjunction: { theme: "Communication intense", events: ["Nouvelles importantes", "Apprentissage"], area: 'communication' },
    opposition: { theme: "Dialogue difficile", events: ["Malentendu", "Débat"], area: 'communication' },
    square: { theme: "Friction mentale", events: ["Stress mental", "Erreur de communication"], area: 'communication' },
    trine: { theme: "Clarté mentale", events: ["Bonne communication", "Compréhension"], area: 'communication' },
    sextile: { theme: "Échange favorable", events: ["Conversation importante", "Idée"], area: 'communication' }
  },
  Sun: {
    conjunction: { theme: "Illumination", events: ["Clarté", "Vitalité", "Succès"], area: 'identity' },
    opposition: { theme: "Confrontation à soi", events: ["Remise en question", "Miroir"], area: 'relationships' },
    square: { theme: "Défi d'identité", events: ["Tension", "Ego"], area: 'identity' },
    trine: { theme: "Harmonie vitale", events: ["Confiance", "Créativité"], area: 'identity' },
    sextile: { theme: "Opportunité personnelle", events: ["Reconnaissance", "Expression"], area: 'identity' }
  },
  Moon: {
    conjunction: { theme: "Émotion intense", events: ["Sensibilité", "Mémoire", "Famille"], area: 'emotions' },
    opposition: { theme: "Tension émotionnelle", events: ["Conflit intérieur", "Équilibre"], area: 'emotions' },
    square: { theme: "Inconfort émotionnel", events: ["Anxiété", "Besoin de sécurité"], area: 'emotions' },
    trine: { theme: "Fluidité émotionnelle", events: ["Bien-être", "Intuition"], area: 'emotions' },
    sextile: { theme: "Soutien émotionnel", events: ["Connexion", "Confort"], area: 'emotions' }
  }
};

// ============================================
// FONCTIONS DE CALCUL
// ============================================

/**
 * Calcule l'aspect entre deux signes
 */
function calculateAspect(sign1: ZodiacSign, sign2: ZodiacSign): 'conjunction' | 'opposition' | 'trine' | 'square' | 'sextile' | null {
  const signs: ZodiacSign[] = [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
  ];
  
  const index1 = signs.indexOf(sign1);
  const index2 = signs.indexOf(sign2);
  let diff = Math.abs(index1 - index2);
  if (diff > 6) diff = 12 - diff;
  
  switch (diff) {
    case 0: return 'conjunction';
    case 6: return 'opposition';
    case 4: return 'trine';
    case 3: return 'square';
    case 2: return 'sextile';
    default: return null;
  }
}

/**
 * Analyse les transits pour une période donnée
 */
export function analyzeRetroTransits(
  natalChart: NatalChartData,
  startDate: Date,
  endDate: Date
): RetroAnalysis {
  const majorTransits: RetroTransit[] = [];
  const startYear = startDate.getFullYear();
  const endYear = endDate.getFullYear();
  
  // Planètes lentes à analyser
  const slowPlanets: Planet[] = ['Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
  // Points nataux importants
  const natalPoints: (Planet | 'Ascendant')[] = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Ascendant'];
  
  for (let year = startYear; year <= endYear; year++) {
    const yearStr = year.toString();
    const positions = SLOW_PLANET_POSITIONS[yearStr];
    
    if (!positions) continue;
    
    for (const transitPlanet of slowPlanets) {
      const transitSign = positions[transitPlanet];
      
      for (const natalPoint of natalPoints) {
        const natalSign = natalPoint === 'Ascendant' 
          ? natalChart.rising.sign 
          : natalPoint === 'Sun' 
            ? natalChart.sun.sign 
            : natalPoint === 'Moon' 
              ? natalChart.moon.sign 
              : natalChart.planets[natalPoint].sign;
        
        const aspectType = calculateAspect(transitSign, natalSign);
        
        if (aspectType && TRANSIT_THEMES[transitPlanet]?.[aspectType]) {
          const theme = TRANSIT_THEMES[transitPlanet][aspectType];
          
          majorTransits.push({
            date: new Date(year, 6, 1), // Milieu de l'année comme approximation
            transitPlanet,
            transitSign,
            aspectType,
            natalPlanet: natalPoint,
            natalSign,
            intensity: ['Jupiter', 'Saturn'].includes(transitPlanet) ? 'high' : 'critical',
            theme: theme.theme,
            description: `${transitPlanet} en ${transitSign} ${aspectType} ${natalPoint} natal en ${natalSign}`,
            possibleEvents: theme.events,
            lifeArea: theme.area
          });
        }
      }
    }
  }
  
  // Extraire les thèmes dominants
  const themeCounts: Record<string, number> = {};
  majorTransits.forEach(t => {
    themeCounts[t.theme] = (themeCounts[t.theme] || 0) + 1;
  });
  
  const dominantThemes = Object.entries(themeCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([theme]) => theme);
  
  // Générer les leçons de vie
  const lifeLessons = generateLifeLessons(majorTransits);
  
  // Générer le résumé
  const summary = generatePeriodSummary(majorTransits, startDate, endDate);
  
  return {
    period: { start: startDate, end: endDate },
    majorTransits: majorTransits.sort((a, b) => a.date.getTime() - b.date.getTime()),
    dominantThemes,
    lifeLessons,
    summary
  };
}

/**
 * Génère les leçons de vie basées sur les transits
 */
function generateLifeLessons(transits: RetroTransit[]): string[] {
  const lessons: string[] = [];
  
  // Vérifier les transits de Saturne
  const saturnTransits = transits.filter(t => t.transitPlanet === 'Saturn');
  if (saturnTransits.length > 0) {
    lessons.push("Période de maturation et de prise de responsabilités — les structures de vie ont été testées et renforcées");
  }
  
  // Vérifier les transits de Pluton
  const plutoTransits = transits.filter(t => t.transitPlanet === 'Pluto');
  if (plutoTransits.length > 0) {
    lessons.push("Transformation profonde en cours — certaines parties de vous ont dû mourir pour laisser place au renouveau");
  }
  
  // Vérifier les transits d'Uranus
  const uranusTransits = transits.filter(t => t.transitPlanet === 'Uranus');
  if (uranusTransits.length > 0) {
    lessons.push("Besoin de liberté et d'authenticité — les changements soudains vous ont poussé vers plus d'indépendance");
  }
  
  // Vérifier les transits de Neptune
  const neptuneTransits = transits.filter(t => t.transitPlanet === 'Neptune');
  if (neptuneTransits.length > 0) {
    lessons.push("Développement spirituel et créatif — invitation à transcender le matériel et cultiver la foi");
  }
  
  // Vérifier les transits de Jupiter
  const jupiterTransits = transits.filter(t => t.transitPlanet === 'Jupiter');
  if (jupiterTransits.length > 0) {
    lessons.push("Opportunités d'expansion — la chance vous a souri dans certains domaines, l'avez-vous saisie ?");
  }
  
  return lessons;
}

/**
 * Génère un résumé de la période
 */
function generatePeriodSummary(transits: RetroTransit[], start: Date, end: Date): string {
  const yearsDiff = end.getFullYear() - start.getFullYear();
  const criticalCount = transits.filter(t => t.intensity === 'critical').length;
  
  if (criticalCount > 5) {
    return `Cette période de ${yearsDiff} an(s) a été marquée par des transformations majeures. Les transits des planètes lentes ont activé plusieurs points sensibles de votre thème, catalysant une évolution profonde.`;
  } else if (criticalCount > 2) {
    return `Cette période a connu quelques moments charnières importants. Des changements significatifs ont eu lieu, préparant le terrain pour une nouvelle phase de vie.`;
  } else {
    return `Cette période a été relativement stable avec des évolutions progressives. Les transits ont favorisé une croissance graduelle plutôt que des bouleversements.`;
  }
}

/**
 * Trouve les transits correspondant à une date spécifique
 */
export function findTransitsForDate(
  natalChart: NatalChartData,
  targetDate: Date
): RetroTransit[] {
  const year = targetDate.getFullYear();
  const analysis = analyzeRetroTransits(
    natalChart,
    new Date(year, 0, 1),
    new Date(year, 11, 31)
  );
  
  return analysis.majorTransits;
}

/**
 * Génère une réflexion sur un événement passé
 */
export function generateEventReflection(
  event: string,
  date: Date,
  transits: RetroTransit[]
): {
  astrological_context: string;
  possible_meaning: string;
  growth_opportunity: string;
} {
  const relevantTransits = transits.filter(t => 
    t.date.getFullYear() === date.getFullYear()
  );
  
  if (relevantTransits.length === 0) {
    return {
      astrological_context: "Aucun transit majeur identifié pour cette période",
      possible_meaning: "Cet événement peut être lié à des cycles plus personnels ou à des transits rapides",
      growth_opportunity: "Chaque expérience est une occasion d'apprentissage, même sans transit majeur visible"
    };
  }
  
  const mainTransit = relevantTransits[0];
  
  return {
    astrological_context: `${mainTransit.transitPlanet} en ${mainTransit.transitSign} formait un ${mainTransit.aspectType} avec votre ${mainTransit.natalPlanet} natal — thème de "${mainTransit.theme}"`,
    possible_meaning: `Ce transit suggère que cet événement faisait partie d'un cycle de ${mainTransit.theme.toLowerCase()}. Les événements possibles incluaient : ${mainTransit.possibleEvents.join(', ')}`,
    growth_opportunity: `La leçon de ce transit était d'apprendre à naviguer les énergies de ${mainTransit.transitPlanet} dans le domaine de votre ${mainTransit.natalPlanet}`
  };
}
