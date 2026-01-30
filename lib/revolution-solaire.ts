// ============================================
// AUREA - RÉVOLUTION SOLAIRE
// ============================================
// Thème calculé pour l'anniversaire de l'utilisateur
// Prévisions pour l'année à venir
// ============================================

import { ZodiacSign, Planet, NatalChartData, calculateNatalChart } from './astro';

export interface SolarReturnTheme {
  year: number;
  birthDate: Date;
  returnDate: Date;
  positions: {
    sun: { sign: ZodiacSign; degree: number; house: number };
    moon: { sign: ZodiacSign; degree: number; house: number };
    rising: { sign: ZodiacSign; degree: number };
    planets: Record<Planet, { sign: ZodiacSign; degree: number; house: number }>;
  };
  themes: YearlyTheme[];
  monthlyFocus: MonthlyFocus[];
  keyDates: KeyDate[];
}

export interface YearlyTheme {
  id: string;
  title: string;
  area: 'career' | 'love' | 'health' | 'finances' | 'growth' | 'relationships' | 'creativity' | 'spirituality';
  description: string;
  intensity: 1 | 2 | 3 | 4 | 5;
  advice: string;
}

export interface MonthlyFocus {
  month: number; // 1-12
  monthName: string;
  theme: string;
  energy: 'expansion' | 'consolidation' | 'transition' | 'challenge' | 'opportunity';
  description: string;
  focusAreas: string[];
}

export interface KeyDate {
  date: Date;
  event: string;
  type: 'opportunity' | 'challenge' | 'turning_point' | 'completion';
  description: string;
}

// ============================================
// INTERPRÉTATIONS PAR POSITION
// ============================================

const RISING_SIGN_THEMES: Record<ZodiacSign, { theme: string; focus: string; energy: string }> = {
  Aries: {
    theme: "Année de nouveaux départs",
    focus: "Initiative personnelle, leadership, indépendance",
    energy: "Dynamique et pionnière - c'est le moment d'agir"
  },
  Taurus: {
    theme: "Année de construction",
    focus: "Stabilité financière, confort, valeurs personnelles",
    energy: "Patiente et déterminée - construire sur du solide"
  },
  Gemini: {
    theme: "Année de communication",
    focus: "Apprentissage, échanges, mobilité intellectuelle",
    energy: "Curieuse et adaptable - multiplier les connexions"
  },
  Cancer: {
    theme: "Année du foyer",
    focus: "Famille, émotions, racines, sécurité intérieure",
    energy: "Sensible et protectrice - nourrir l'intime"
  },
  Leo: {
    theme: "Année d'expression",
    focus: "Créativité, reconnaissance, amour, joie de vivre",
    energy: "Rayonnante et généreuse - briller authentiquement"
  },
  Virgo: {
    theme: "Année d'amélioration",
    focus: "Santé, travail quotidien, service, perfectionnement",
    energy: "Analytique et serviable - optimiser le quotidien"
  },
  Libra: {
    theme: "Année des partenariats",
    focus: "Relations, équilibre, esthétique, diplomatie",
    energy: "Harmonieuse et relationnelle - créer l'équilibre"
  },
  Scorpio: {
    theme: "Année de transformation",
    focus: "Régénération, profondeur, ressources partagées",
    energy: "Intense et transformatrice - mourir pour renaître"
  },
  Sagittarius: {
    theme: "Année d'expansion",
    focus: "Voyages, études, philosophie, horizons lointains",
    energy: "Optimiste et aventurière - élargir les horizons"
  },
  Capricorn: {
    theme: "Année d'accomplissement",
    focus: "Carrière, ambition, responsabilités, structure",
    energy: "Ambitieuse et structurée - gravir les sommets"
  },
  Aquarius: {
    theme: "Année d'innovation",
    focus: "Groupe, idéaux, originalité, liberté",
    energy: "Visionnaire et indépendante - révolutionner"
  },
  Pisces: {
    theme: "Année spirituelle",
    focus: "Intuition, compassion, dissolution, transcendance",
    energy: "Mystique et compassionnelle - se connecter à l'invisible"
  }
};

const MOON_HOUSE_FOCUS: Record<number, string> = {
  1: "Vos émotions seront au premier plan, affectant votre image et vos initiatives",
  2: "Focus sur la sécurité émotionnelle à travers les finances et les possessions",
  3: "Communication émotionnelle intense, liens avec frères/sœurs et voisinage",
  4: "Année centrée sur le foyer, la famille et les fondations émotionnelles",
  5: "Créativité émotionnelle, romance, et joie à travers les enfants ou projets créatifs",
  6: "Bien-être émotionnel lié au travail quotidien et à la santé",
  7: "Les partenariats seront le miroir de vos besoins émotionnels",
  8: "Transformation émotionnelle profonde, intimité et ressources partagées",
  9: "Expansion émotionnelle à travers voyages, études ou quête de sens",
  10: "Carrière et image publique colorées par vos émotions",
  11: "Émotions liées aux amitiés, groupes et aspirations futures",
  12: "Année d'introspection émotionnelle et de guérison inconsciente"
};

// ============================================
// CALCUL DE LA RÉVOLUTION SOLAIRE
// ============================================

/**
 * Calcule la date exacte de la révolution solaire
 */
function calculateSolarReturnDate(birthDate: Date, year: number): Date {
  // Approximation : la révolution solaire se produit autour de l'anniversaire
  // Pour un calcul précis, il faudrait calculer quand le Soleil revient à sa position exacte
  const returnDate = new Date(year, birthDate.getMonth(), birthDate.getDate());
  
  // Ajustement si nécessaire (le Soleil peut revenir 1 jour avant ou après)
  return returnDate;
}

/**
 * Détermine la maison d'une planète basée sur l'ascendant
 */
function getHouseForSign(planetSign: ZodiacSign, risingSign: ZodiacSign): number {
  const signs: ZodiacSign[] = [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
  ];
  
  const risingIndex = signs.indexOf(risingSign);
  const planetIndex = signs.indexOf(planetSign);
  
  let house = planetIndex - risingIndex + 1;
  if (house <= 0) house += 12;
  
  return house;
}

/**
 * Génère les thèmes de l'année basés sur les positions
 */
function generateYearlyThemes(
  risingSign: ZodiacSign,
  moonSign: ZodiacSign,
  moonHouse: number,
  planets: Record<Planet, { sign: ZodiacSign; house: number }>
): YearlyTheme[] {
  const themes: YearlyTheme[] = [];
  
  // Thème principal basé sur l'ascendant de la RS
  const risingTheme = RISING_SIGN_THEMES[risingSign];
  themes.push({
    id: 'main_theme',
    title: risingTheme.theme,
    area: 'growth',
    description: risingTheme.energy,
    intensity: 5,
    advice: `Concentrez-vous sur : ${risingTheme.focus}`
  });
  
  // Thème émotionnel basé sur la Lune
  themes.push({
    id: 'emotional_theme',
    title: "Focus Émotionnel",
    area: 'relationships',
    description: MOON_HOUSE_FOCUS[moonHouse] || "Évolution émotionnelle importante cette année",
    intensity: 4,
    advice: `La Lune en ${moonSign} vous invite à honorer vos besoins émotionnels`
  });
  
  // Thème de carrière basé sur Saturne
  const saturnHouse = planets.Saturn?.house || 10;
  if (saturnHouse === 10 || saturnHouse === 6 || saturnHouse === 2) {
    themes.push({
      id: 'career_theme',
      title: "Année de Structuration Professionnelle",
      area: 'career',
      description: "Saturne active votre secteur professionnel - temps de consolider",
      intensity: 4,
      advice: "Prenez vos responsabilités avec sérieux, les efforts paieront"
    });
  }
  
  // Thème d'expansion basé sur Jupiter
  const jupiterHouse = planets.Jupiter?.house || 9;
  const jupiterAreas: Record<number, { area: YearlyTheme['area']; title: string; desc: string }> = {
    1: { area: 'growth', title: "Expansion Personnelle", desc: "Jupiter favorise votre développement personnel" },
    2: { area: 'finances', title: "Croissance Financière", desc: "Opportunités d'augmenter vos revenus" },
    5: { area: 'creativity', title: "Explosion Créative", desc: "Votre créativité et joie de vivre s'épanouissent" },
    7: { area: 'relationships', title: "Bénédictions Relationnelles", desc: "Les partenariats sont favorisés" },
    9: { area: 'spirituality', title: "Quête de Sens", desc: "Expansion par les voyages, études ou spiritualité" },
    10: { area: 'career', title: "Ascension Professionnelle", desc: "Reconnaissance et avancement possibles" }
  };
  
  if (jupiterAreas[jupiterHouse]) {
    const jTheme = jupiterAreas[jupiterHouse];
    themes.push({
      id: 'jupiter_theme',
      title: jTheme.title,
      area: jTheme.area,
      description: jTheme.desc,
      intensity: 4,
      advice: "Osez voir grand et saisir les opportunités"
    });
  }
  
  // Thème de transformation basé sur Pluton
  const plutoHouse = planets.Pluto?.house || 8;
  if (plutoHouse <= 4 || plutoHouse === 7 || plutoHouse === 10) {
    themes.push({
      id: 'transformation_theme',
      title: "Transformation Profonde",
      area: 'growth',
      description: "Pluton invite à une métamorphose dans un domaine clé de votre vie",
      intensity: 5,
      advice: "Accueillez les changements, même inconfortables - ils vous libèrent"
    });
  }
  
  return themes;
}

/**
 * Génère les focus mensuels
 */
function generateMonthlyFocus(startMonth: number): MonthlyFocus[] {
  const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];
  
  const energyCycle: MonthlyFocus['energy'][] = [
    'expansion', 'consolidation', 'opportunity', 'challenge',
    'transition', 'expansion', 'consolidation', 'opportunity',
    'challenge', 'transition', 'expansion', 'consolidation'
  ];
  
  const focusThemes = [
    { theme: "Lancement & Initiatives", areas: ["Nouveaux projets", "Énergie personnelle"] },
    { theme: "Stabilisation", areas: ["Finances", "Ressources"] },
    { theme: "Communication", areas: ["Échanges", "Apprentissage"] },
    { theme: "Fondations", areas: ["Foyer", "Famille"] },
    { theme: "Expression", areas: ["Créativité", "Plaisirs"] },
    { theme: "Organisation", areas: ["Santé", "Routine"] },
    { theme: "Relations", areas: ["Partenariats", "Équilibre"] },
    { theme: "Transformation", areas: ["Profondeur", "Renouveau"] },
    { theme: "Expansion", areas: ["Voyages", "Vision"] },
    { theme: "Accomplissement", areas: ["Carrière", "Objectifs"] },
    { theme: "Communauté", areas: ["Amitiés", "Projets collectifs"] },
    { theme: "Intériorité", areas: ["Repos", "Spiritualité"] }
  ];
  
  const monthly: MonthlyFocus[] = [];
  
  for (let i = 0; i < 12; i++) {
    const monthIndex = (startMonth + i - 1) % 12;
    const focus = focusThemes[i];
    
    monthly.push({
      month: monthIndex + 1,
      monthName: monthNames[monthIndex],
      theme: focus.theme,
      energy: energyCycle[i],
      description: `Mois favorable pour ${focus.areas.join(' et ').toLowerCase()}`,
      focusAreas: focus.areas
    });
  }
  
  return monthly;
}

/**
 * Génère les dates clés de l'année
 */
function generateKeyDates(year: number, birthDate: Date): KeyDate[] {
  const dates: KeyDate[] = [];
  const birthMonth = birthDate.getMonth();
  
  // Nouvelle lune proche de l'anniversaire (approximation)
  dates.push({
    date: new Date(year, birthMonth, 15),
    event: "Nouvelle Lune d'Intention",
    type: 'opportunity',
    description: "Moment idéal pour poser vos intentions pour l'année"
  });
  
  // 6 mois après l'anniversaire - point de révision
  dates.push({
    date: new Date(year, (birthMonth + 6) % 12, 15),
    event: "Point de Mi-Parcours",
    type: 'turning_point',
    description: "Temps de réviser vos objectifs et ajuster votre trajectoire"
  });
  
  // Périodes de Mercure rétrograde (approximations pour 2024-2026)
  const mercuryRetrogrades = [
    { start: new Date(year, 3, 1), end: new Date(year, 3, 25) },
    { start: new Date(year, 7, 5), end: new Date(year, 7, 28) },
    { start: new Date(year, 10, 25), end: new Date(year, 11, 15) }
  ];
  
  mercuryRetrogrades.forEach((retro, index) => {
    dates.push({
      date: retro.start,
      event: `Mercure Rétrograde #${index + 1}`,
      type: 'challenge',
      description: "Période de révision - évitez les signatures importantes et les achats tech"
    });
  });
  
  // Éclipses (approximations)
  dates.push({
    date: new Date(year, 2, 25),
    event: "Éclipse de Printemps",
    type: 'turning_point',
    description: "Portail de transformation - des fins et des débuts sont possibles"
  });
  
  dates.push({
    date: new Date(year, 8, 18),
    event: "Éclipse d'Automne",
    type: 'turning_point',
    description: "Second portail de l'année - culmination de thèmes importants"
  });
  
  return dates.sort((a, b) => a.date.getTime() - b.date.getTime());
}

// ============================================
// FONCTION PRINCIPALE
// ============================================

/**
 * Calcule la révolution solaire complète
 */
export function calculateSolarReturn(
  birthDate: Date,
  birthTime: string,
  latitude: number,
  longitude: number,
  targetYear?: number
): SolarReturnTheme {
  const year = targetYear || new Date().getFullYear();
  const returnDate = calculateSolarReturnDate(birthDate, year);
  
  // Calculer le thème pour le moment de la révolution solaire
  const chart = calculateNatalChart(returnDate, birthTime, latitude, longitude);
  
  const risingSign = chart.rising.sign;
  const moonSign = chart.moon.sign;
  const moonHouse = getHouseForSign(moonSign, risingSign);
  
  // Construire les positions avec maisons
  const planetPositions: Record<Planet, { sign: ZodiacSign; degree: number; house: number }> = {} as any;
  
  for (const [planet, position] of Object.entries(chart.planets)) {
    planetPositions[planet as Planet] = {
      sign: position.sign,
      degree: position.degree,
      house: getHouseForSign(position.sign, risingSign)
    };
  }
  
  // Générer les interprétations
  const themes = generateYearlyThemes(risingSign, moonSign, moonHouse, planetPositions);
  const monthlyFocus = generateMonthlyFocus(birthDate.getMonth() + 1);
  const keyDates = generateKeyDates(year, birthDate);
  
  return {
    year,
    birthDate,
    returnDate,
    positions: {
      sun: {
        sign: chart.sun.sign,
        degree: chart.sun.degree,
        house: getHouseForSign(chart.sun.sign, risingSign)
      },
      moon: {
        sign: moonSign,
        degree: chart.moon.degree,
        house: moonHouse
      },
      rising: {
        sign: risingSign,
        degree: chart.rising.degree
      },
      planets: planetPositions
    },
    themes,
    monthlyFocus,
    keyDates
  };
}

/**
 * Récupère le résumé de l'année
 */
export function getSolarReturnSummary(solarReturn: SolarReturnTheme): {
  mainTheme: string;
  risingSign: ZodiacSign;
  keyAreas: string[];
  energyLevel: 'calme' | 'modérée' | 'intense';
  advice: string;
} {
  const mainTheme = solarReturn.themes.find(t => t.id === 'main_theme');
  const risingTheme = RISING_SIGN_THEMES[solarReturn.positions.rising.sign];
  
  const keyAreas = solarReturn.themes
    .slice(0, 3)
    .map(t => t.area)
    .filter((v, i, a) => a.indexOf(v) === i);
  
  // Déterminer l'intensité générale
  const avgIntensity = solarReturn.themes.reduce((sum, t) => sum + t.intensity, 0) / solarReturn.themes.length;
  const energyLevel = avgIntensity < 3 ? 'calme' : avgIntensity < 4 ? 'modérée' : 'intense';
  
  return {
    mainTheme: mainTheme?.title || risingTheme.theme,
    risingSign: solarReturn.positions.rising.sign,
    keyAreas,
    energyLevel,
    advice: risingTheme.focus
  };
}
