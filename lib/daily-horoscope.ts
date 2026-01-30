// ============================================
// AUREA - HOROSCOPE QUOTIDIEN PERSONNALISÉ
// ============================================
// Génère des horoscopes ultra-personnalisés basés sur:
// - Thème natal de l'utilisateur
// - Transits du jour
// - Phase lunaire
// - Saison astrologique
// ============================================

import { ZodiacSign, Planet, NatalChartData, PlanetPosition, getCurrentTransits, SIGN_DESCRIPTIONS } from './astro';
import { getMoonPhase } from './lunar-calendar';

export interface DailyHoroscope {
  date: Date;
  greeting: string;
  mainMessage: string;
  energyLevel: 1 | 2 | 3 | 4 | 5;
  energyType: 'dynamique' | 'réceptive' | 'équilibrée' | 'introspective' | 'transformatrice';
  luckyElements: {
    color: string;
    number: number;
    activity: string;
  };
  focusAreas: {
    prioritize: string[];
    avoid: string[];
  };
  cosmicAdvice: string;
  affirmation: string;
  transitHighlights: TransitHighlight[];
  moonGuidance: string;
}

export interface TransitHighlight {
  planet: Planet;
  aspect: string;
  natalPoint: string;
  influence: 'positive' | 'neutral' | 'challenging';
  message: string;
}

// ============================================
// DONNÉES DE GÉNÉRATION
// ============================================

const GREETINGS: Record<string, string[]> = {
  morning: [
    "Le ciel s'éveille avec toi",
    "Les étoiles t'ont préparé cette journée",
    "Un nouveau cycle commence",
    "L'univers t'accueille dans ce nouveau jour"
  ],
  afternoon: [
    "Le soleil est à son zénith",
    "L'énergie du jour bat son plein",
    "Les astres continuent leur danse"
  ],
  evening: [
    "La lune prend le relais",
    "Le crépuscule apporte sa sagesse",
    "Les étoiles émergent pour te guider"
  ]
};

const ENERGY_MESSAGES: Record<DailyHoroscope['energyType'], string[]> = {
  dynamique: [
    "L'énergie cosmique te pousse à l'action aujourd'hui.",
    "Les astres stimulent ton feu intérieur.",
    "C'est le moment d'initier, de créer, de bouger."
  ],
  réceptive: [
    "Aujourd'hui, laisse venir à toi plutôt que de poursuivre.",
    "Les énergies favorisent l'écoute et l'accueil.",
    "Ouvre-toi aux messages subtils de l'univers."
  ],
  équilibrée: [
    "Les forces cosmiques sont en harmonie.",
    "Journée propice à l'équilibre entre action et repos.",
    "Trouve ton centre et rayonne de là."
  ],
  introspective: [
    "Les astres t'invitent à regarder en toi.",
    "C'est un jour de réflexion et de compréhension profonde.",
    "Ta sagesse intérieure demande ton attention."
  ],
  transformatrice: [
    "Des changements profonds sont en cours.",
    "L'univers te pousse vers ta prochaine version.",
    "Accepte la métamorphose qui s'opère."
  ]
};

const ACTIVITIES_BY_PLANET: Record<Planet, string[]> = {
  Sun: ["leadership", "créativité", "expression de soi", "vitalité"],
  Moon: ["méditation", "cuisine", "soins personnels", "temps en famille"],
  Mercury: ["communication", "écriture", "apprentissage", "négociation"],
  Venus: ["art", "beauté", "relations", "plaisirs"],
  Mars: ["sport", "compétition", "projets ambitieux", "défis"],
  Jupiter: ["voyage", "études", "expansion", "générosité"],
  Saturn: ["organisation", "planification", "discipline", "responsabilités"],
  Uranus: ["innovation", "originalité", "technologie", "liberté"],
  Neptune: ["créativité artistique", "spiritualité", "rêverie", "compassion"],
  Pluto: ["transformation", "recherche profonde", "lâcher-prise", "renaissance"]
};

const COLORS_BY_SIGN: Record<ZodiacSign, string[]> = {
  Aries: ["rouge", "orange vif", "doré"],
  Taurus: ["vert émeraude", "rose poudré", "terre cuite"],
  Gemini: ["jaune", "bleu ciel", "argenté"],
  Cancer: ["blanc nacré", "bleu argenté", "crème"],
  Leo: ["or", "orange solaire", "pourpre"],
  Virgo: ["beige", "vert sauge", "bleu marine"],
  Libra: ["rose pâle", "bleu pastel", "cuivre"],
  Scorpio: ["bordeaux", "noir", "rouge sombre"],
  Sagittarius: ["violet", "turquoise", "bleu royal"],
  Capricorn: ["gris anthracite", "brun", "vert forêt"],
  Aquarius: ["bleu électrique", "violet", "argenté"],
  Pisces: ["lavande", "vert d'eau", "bleu océan"]
};

const AFFIRMATIONS_BY_ELEMENT: Record<string, string[]> = {
  fire: [
    "Ma flamme intérieure illumine mon chemin",
    "J'ai le courage de suivre mes passions",
    "Mon énergie est une force créatrice",
    "Je brille de ma propre lumière"
  ],
  earth: [
    "Je suis ancré(e) et stable",
    "J'attire l'abondance par ma patience",
    "Ma persévérance construit mon succès",
    "Je fais confiance au processus"
  ],
  air: [
    "Mes pensées créent ma réalité",
    "Je communique avec clarté et grâce",
    "Mon esprit est ouvert aux nouvelles idées",
    "Je suis connecté(e) à la sagesse universelle"
  ],
  water: [
    "Mes émotions sont ma force",
    "Je fais confiance à mon intuition",
    "Je m'adapte et je coule avec la vie",
    "Ma sensibilité est un don précieux"
  ]
};

// ============================================
// FONCTIONS DE CALCUL
// ============================================

function getSignElement(sign: ZodiacSign): 'fire' | 'earth' | 'air' | 'water' {
  const elements: Record<string, ZodiacSign[]> = {
    fire: ['Aries', 'Leo', 'Sagittarius'],
    earth: ['Taurus', 'Virgo', 'Capricorn'],
    air: ['Gemini', 'Libra', 'Aquarius'],
    water: ['Cancer', 'Scorpio', 'Pisces']
  };
  
  for (const [element, signs] of Object.entries(elements)) {
    if (signs.includes(sign)) return element as 'fire' | 'earth' | 'air' | 'water';
  }
  return 'fire';
}

function calculateAspect(sign1: ZodiacSign, sign2: ZodiacSign): string | null {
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

function determineEnergyType(
  chart: NatalChartData,
  transits: Record<Planet, PlanetPosition>,
  moonPhase: ReturnType<typeof getMoonPhase>
): { type: DailyHoroscope['energyType']; level: 1 | 2 | 3 | 4 | 5 } {
  let dynamicScore = 0;
  let receptiveScore = 0;
  let transformScore = 0;
  
  // Mars aspects = dynamic
  const marsAspect = calculateAspect(transits.Mars.sign, chart.sun.sign);
  if (marsAspect === 'conjunction' || marsAspect === 'trine') dynamicScore += 2;
  if (marsAspect === 'square') dynamicScore += 1;
  
  // Moon aspects = receptive
  const moonAspect = calculateAspect(transits.Moon.sign, chart.moon.sign);
  if (moonAspect === 'conjunction' || moonAspect === 'trine') receptiveScore += 2;
  
  // Pluto/Saturn = transform
  const plutoAspect = calculateAspect(transits.Pluto.sign, chart.sun.sign);
  if (plutoAspect === 'conjunction' || plutoAspect === 'square') transformScore += 2;
  
  // Moon phase influence
  if (moonPhase.phase === 'new') receptiveScore += 2;
  if (moonPhase.phase === 'full') dynamicScore += 2;
  if (moonPhase.phase.includes('waning')) receptiveScore += 1;
  if (moonPhase.phase.includes('waxing')) dynamicScore += 1;
  
  const totalScore = dynamicScore + receptiveScore + transformScore;
  const energyLevel = Math.min(5, Math.max(1, Math.round(totalScore / 2) + 2)) as 1 | 2 | 3 | 4 | 5;
  
  let type: DailyHoroscope['energyType'];
  if (transformScore > dynamicScore && transformScore > receptiveScore) {
    type = 'transformatrice';
  } else if (dynamicScore > receptiveScore + 2) {
    type = 'dynamique';
  } else if (receptiveScore > dynamicScore + 2) {
    type = moonPhase.illumination < 30 ? 'introspective' : 'réceptive';
  } else {
    type = 'équilibrée';
  }
  
  return { type, level: energyLevel };
}

function generateTransitHighlights(
  chart: NatalChartData,
  transits: Record<Planet, PlanetPosition>
): TransitHighlight[] {
  const highlights: TransitHighlight[] = [];
  const importantPlanets: Planet[] = ['Venus', 'Mars', 'Jupiter', 'Saturn'];
  
  for (const planet of importantPlanets) {
    // Check aspect to natal Sun
    const sunAspect = calculateAspect(transits[planet].sign, chart.sun.sign);
    if (sunAspect) {
      const isHarmonious = sunAspect === 'trine' || sunAspect === 'sextile';
      const isChallenging = sunAspect === 'square' || sunAspect === 'opposition';
      
      highlights.push({
        planet,
        aspect: sunAspect,
        natalPoint: 'Soleil',
        influence: isHarmonious ? 'positive' : isChallenging ? 'challenging' : 'neutral',
        message: generateAspectMessage(planet, sunAspect, 'Soleil')
      });
    }
    
    // Check aspect to natal Moon
    const moonAspect = calculateAspect(transits[planet].sign, chart.moon.sign);
    if (moonAspect && moonAspect !== sunAspect) {
      const isHarmonious = moonAspect === 'trine' || moonAspect === 'sextile';
      const isChallenging = moonAspect === 'square' || moonAspect === 'opposition';
      
      highlights.push({
        planet,
        aspect: moonAspect,
        natalPoint: 'Lune',
        influence: isHarmonious ? 'positive' : isChallenging ? 'challenging' : 'neutral',
        message: generateAspectMessage(planet, moonAspect, 'Lune')
      });
    }
  }
  
  return highlights.slice(0, 4); // Max 4 highlights
}

function generateAspectMessage(planet: Planet, aspect: string, natalPoint: string): string {
  const planetMessages: Record<Planet, Record<string, string>> = {
    Venus: {
      conjunction: `Vénus bénit ton ${natalPoint} — amour et beauté t'entourent`,
      trine: `Vénus harmonise ton ${natalPoint} — relations fluides`,
      sextile: `Vénus ouvre des opportunités pour ton ${natalPoint}`,
      square: `Vénus teste ton ${natalPoint} — clarifier tes valeurs`,
      opposition: `Vénus reflète ton ${natalPoint} — équilibre à trouver`
    },
    Mars: {
      conjunction: `Mars active ton ${natalPoint} — énergie et motivation`,
      trine: `Mars soutient ton ${natalPoint} — action efficace`,
      sextile: `Mars stimule ton ${natalPoint} — initiatives favorisées`,
      square: `Mars défie ton ${natalPoint} — canaliser l'énergie`,
      opposition: `Mars confronte ton ${natalPoint} — patience requise`
    },
    Jupiter: {
      conjunction: `Jupiter amplifie ton ${natalPoint} — expansion et chance`,
      trine: `Jupiter bénit ton ${natalPoint} — croissance naturelle`,
      sextile: `Jupiter ouvre des portes pour ton ${natalPoint}`,
      square: `Jupiter pousse ton ${natalPoint} — modération conseillée`,
      opposition: `Jupiter élargit la perspective de ton ${natalPoint}`
    },
    Saturn: {
      conjunction: `Saturne structure ton ${natalPoint} — fondations solides`,
      trine: `Saturne stabilise ton ${natalPoint} — discipline récompensée`,
      sextile: `Saturne offre de la sagesse à ton ${natalPoint}`,
      square: `Saturne teste ton ${natalPoint} — leçons importantes`,
      opposition: `Saturne demande des comptes à ton ${natalPoint}`
    },
    Sun: { conjunction: '', trine: '', sextile: '', square: '', opposition: '' },
    Moon: { conjunction: '', trine: '', sextile: '', square: '', opposition: '' },
    Mercury: { conjunction: '', trine: '', sextile: '', square: '', opposition: '' },
    Uranus: { conjunction: '', trine: '', sextile: '', square: '', opposition: '' },
    Neptune: { conjunction: '', trine: '', sextile: '', square: '', opposition: '' },
    Pluto: { conjunction: '', trine: '', sextile: '', square: '', opposition: '' }
  };
  
  return planetMessages[planet]?.[aspect] || `${planet} ${aspect} ton ${natalPoint}`;
}

function generateMoonGuidance(
  moonPhase: ReturnType<typeof getMoonPhase>,
  moonSign: ZodiacSign,
  natalMoonSign: ZodiacSign
): string {
  const phaseGuidance: Record<string, string> = {
    'new': "Nouvelle lune — temps de planter des intentions",
    'waxing_crescent': "Lune croissante — nourrir tes projets naissants",
    'first_quarter': "Premier quartier — surmonter les premiers obstacles",
    'waxing_gibbous': "Lune gibbeuse croissante — affiner et ajuster",
    'full': "Pleine lune — illumination et accomplissement",
    'waning_gibbous': "Lune gibbeuse décroissante — partager et enseigner",
    'last_quarter': "Dernier quartier — lâcher ce qui ne sert plus",
    'waning_crescent': "Lune balsamique — repos et préparation"
  };
  
  const signConnection = moonSign === natalMoonSign
    ? `La Lune traverse ton signe lunaire natal — tes émotions sont amplifiées.`
    : `La Lune en ${SIGN_DESCRIPTIONS[moonSign].nameFr} colore tes émotions aujourd'hui.`;
  
  return `${phaseGuidance[moonPhase.phase] || 'Observe le cycle lunaire'} ${signConnection}`;
}

// ============================================
// FONCTION PRINCIPALE
// ============================================

export function generateDailyHoroscope(
  chart: NatalChartData,
  date: Date = new Date()
): DailyHoroscope {
  const transits = getCurrentTransits();
  const moonPhase = getMoonPhase(date);
  const sunSign = chart.sun.sign;
  const moonSign = chart.moon.sign;
  const element = getSignElement(sunSign);
  
  // Determine time of day for greeting
  const hour = date.getHours();
  const timeOfDay = hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening';
  const greetings = GREETINGS[timeOfDay];
  const greeting = greetings[Math.floor(Math.random() * greetings.length)];
  
  // Calculate energy
  const { type: energyType, level: energyLevel } = determineEnergyType(chart, transits, moonPhase);
  const energyMessages = ENERGY_MESSAGES[energyType];
  const mainMessage = energyMessages[Math.floor(Math.random() * energyMessages.length)];
  
  // Transit highlights
  const transitHighlights = generateTransitHighlights(chart, transits);
  
  // Lucky elements
  const colors = COLORS_BY_SIGN[sunSign];
  const luckyColor = colors[Math.floor(Math.random() * colors.length)];
  const luckyNumber = Math.floor(Math.random() * 9) + 1;
  const activities = ACTIVITIES_BY_PLANET[transits.Jupiter.sign === sunSign ? 'Jupiter' : 'Venus'];
  const luckyActivity = activities[Math.floor(Math.random() * activities.length)];
  
  // Focus areas based on transits
  const prioritize: string[] = [];
  const avoid: string[] = [];
  
  transitHighlights.forEach(h => {
    if (h.influence === 'positive') {
      const acts = ACTIVITIES_BY_PLANET[h.planet];
      prioritize.push(acts[0]);
    } else if (h.influence === 'challenging') {
      avoid.push(`décisions impulsives liées à ${ACTIVITIES_BY_PLANET[h.planet][0]}`);
    }
  });
  
  if (prioritize.length === 0) prioritize.push('suivre ton intuition');
  if (avoid.length === 0) avoid.push('te disperser');
  
  // Cosmic advice
  const cosmicAdvice = generateCosmicAdvice(energyType, moonPhase.phase);
  
  // Affirmation based on element
  const affirmations = AFFIRMATIONS_BY_ELEMENT[element];
  const affirmation = affirmations[Math.floor(Math.random() * affirmations.length)];
  
  // Moon guidance
  const moonGuidance = generateMoonGuidance(moonPhase, transits.Moon.sign, moonSign);
  
  return {
    date,
    greeting,
    mainMessage,
    energyLevel,
    energyType,
    luckyElements: {
      color: luckyColor,
      number: luckyNumber,
      activity: luckyActivity
    },
    focusAreas: {
      prioritize: prioritize.slice(0, 3),
      avoid: avoid.slice(0, 2)
    },
    cosmicAdvice,
    affirmation,
    transitHighlights,
    moonGuidance
  };
}

function generateCosmicAdvice(energyType: DailyHoroscope['energyType'], moonPhase: string): string {
  const adviceMap: Record<DailyHoroscope['energyType'], Record<string, string>> = {
    dynamique: {
      new: "Canalise ton énergie vers un nouveau projet significatif.",
      full: "Ton énergie est à son maximum — agis avec intention.",
      default: "Utilise cette dynamique pour avancer sur tes priorités."
    },
    réceptive: {
      new: "Accueille les nouvelles idées qui viennent à toi.",
      full: "Reçois les révélations que cette pleine lune t'apporte.",
      default: "Laisse venir plutôt que de forcer."
    },
    équilibrée: {
      new: "Équilibre action et réflexion dans tes nouveaux projets.",
      full: "Harmonise tes différentes facettes aujourd'hui.",
      default: "Maintiens cet équilibre précieux toute la journée."
    },
    introspective: {
      new: "Explore tes profondeurs intérieures.",
      full: "La lumière de la pleine lune éclaire ton monde intérieur.",
      default: "Prends le temps de te retrouver."
    },
    transformatrice: {
      new: "Plante les graines de ta métamorphose.",
      full: "Les transformations en cours atteignent leur apogée.",
      default: "Accueille le changement comme un allié."
    }
  };
  
  const phaseKey = moonPhase === 'new' ? 'new' : moonPhase === 'full' ? 'full' : 'default';
  return adviceMap[energyType][phaseKey];
}

// ============================================
// EXPORT POUR AFFICHAGE
// ============================================

export function getHoroscopeForDisplay(horoscope: DailyHoroscope): {
  title: string;
  subtitle: string;
  sections: { title: string; content: string }[];
} {
  return {
    title: horoscope.greeting,
    subtitle: horoscope.mainMessage,
    sections: [
      {
        title: 'Énergie du jour',
        content: `${horoscope.energyType.charAt(0).toUpperCase() + horoscope.energyType.slice(1)} — Niveau ${horoscope.energyLevel}/5`
      },
      {
        title: 'Guidance lunaire',
        content: horoscope.moonGuidance
      },
      {
        title: 'À favoriser',
        content: horoscope.focusAreas.prioritize.join(', ')
      },
      {
        title: 'Conseil cosmique',
        content: horoscope.cosmicAdvice
      },
      {
        title: 'Affirmation',
        content: `"${horoscope.affirmation}"`
      }
    ]
  };
}
