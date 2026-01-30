// ============================================
// AUREA - TRANSITS & INSIGHTS UTILITIES
// ============================================
// Utilitaires pour générer des insights
// quotidiens personnalisés basés sur les transits
// ============================================

import {
  Planet,
  ZodiacSign,
  NatalChartData,
  PlanetPosition,
  getCurrentTransits,
  PLANETS,
  PLANET_MEANINGS,
  SIGN_DESCRIPTIONS,
  ZODIAC_SYMBOLS,
  ZODIAC_ELEMENTS
} from './astro';

// ============================================
// TYPES
// ============================================

export interface TransitImpact {
  planet: Planet;
  transitSign: ZodiacSign;
  natalPlanet: Planet;
  natalSign: ZodiacSign;
  aspect: 'conjunction' | 'opposition' | 'trine' | 'square' | 'sextile' | 'none';
  strength: number; // 1-10
  nature: 'harmonious' | 'challenging' | 'intense' | 'neutral';
  area: string;
}

export interface DailyForecast {
  date: string;
  overallEnergy: 'excellent' | 'good' | 'mixed' | 'challenging';
  moonSign: ZodiacSign;
  moonPhase: string;
  headline: string;
  summary: string;
  keyTransits: TransitImpact[];
  advice: string;
  luckyTime: string;
  focusArea: string;
  affirmation: string;
}

export interface WeeklyTheme {
  startDate: string;
  endDate: string;
  theme: string;
  description: string;
  focus: string[];
  challenges: string[];
  opportunities: string[];
}

// ============================================
// ASPECT DETECTION
// ============================================

function getAspect(transitSign: ZodiacSign, natalSign: ZodiacSign): { aspect: TransitImpact['aspect']; nature: TransitImpact['nature'] } {
  const signs = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 
                 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  
  const transitIndex = signs.indexOf(transitSign);
  const natalIndex = signs.indexOf(natalSign);
  let diff = Math.abs(transitIndex - natalIndex);
  if (diff > 6) diff = 12 - diff;
  
  switch (diff) {
    case 0:
      return { aspect: 'conjunction', nature: 'intense' };
    case 6:
      return { aspect: 'opposition', nature: 'challenging' };
    case 4:
    case 8:
      return { aspect: 'trine', nature: 'harmonious' };
    case 3:
    case 9:
      return { aspect: 'square', nature: 'challenging' };
    case 2:
    case 10:
      return { aspect: 'sextile', nature: 'harmonious' };
    default:
      return { aspect: 'none', nature: 'neutral' };
  }
}

// ============================================
// MOON PHASE CALCULATION
// ============================================

function getMoonPhase(date: Date = new Date()): string {
  // Calcul simplifié de la phase lunaire
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  
  // Nouvelle lune de référence: 6 janvier 2000
  const refNew = new Date(2000, 0, 6).getTime();
  const current = date.getTime();
  const daysSinceRef = (current - refNew) / (1000 * 60 * 60 * 24);
  const lunarCycle = 29.53059;
  const daysInCycle = daysSinceRef % lunarCycle;
  
  if (daysInCycle < 1.85) return 'Nouvelle Lune 🌑';
  if (daysInCycle < 7.38) return 'Premier Croissant 🌒';
  if (daysInCycle < 9.23) return 'Premier Quartier 🌓';
  if (daysInCycle < 14.77) return 'Gibbeuse Croissante 🌔';
  if (daysInCycle < 16.61) return 'Pleine Lune 🌕';
  if (daysInCycle < 22.15) return 'Gibbeuse Décroissante 🌖';
  if (daysInCycle < 23.99) return 'Dernier Quartier 🌗';
  return 'Dernier Croissant 🌘';
}

// ============================================
// DAILY FORECAST GENERATOR
// ============================================

export function generateDailyForecast(natalChart: NatalChartData, date: Date = new Date()): DailyForecast {
  const transits = getCurrentTransits();
  const moonPhase = getMoonPhase(date);
  
  // Analyser les transits personnels (Lune, Soleil, Mercure, Vénus, Mars)
  const personalPlanets: Planet[] = ['Moon', 'Sun', 'Mercury', 'Venus', 'Mars'];
  const keyTransits: TransitImpact[] = [];
  
  personalPlanets.forEach(transitPlanet => {
    const transitSign = transits[transitPlanet].sign;
    
    // Vérifier les aspects avec les planètes natales importantes
    const natalPlanetsToCheck: Planet[] = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars'];
    
    natalPlanetsToCheck.forEach(natalPlanet => {
      const natalSign = natalChart.planets[natalPlanet].sign;
      const { aspect, nature } = getAspect(transitSign, natalSign);
      
      if (aspect !== 'none') {
        // Calculer la force
        let strength = 5;
        if (transitPlanet === 'Moon') strength += 2; // La Lune est forte pour le quotidien
        if (natalPlanet === 'Sun' || natalPlanet === 'Moon') strength += 2;
        if (aspect === 'conjunction') strength += 2;
        if (aspect === 'opposition' || aspect === 'square') strength += 1;
        
        strength = Math.min(10, strength);
        
        keyTransits.push({
          planet: transitPlanet,
          transitSign,
          natalPlanet,
          natalSign,
          aspect,
          strength,
          nature,
          area: PLANET_MEANINGS[natalPlanet].rules
        });
      }
    });
  });
  
  // Trier par force
  keyTransits.sort((a, b) => b.strength - a.strength);
  
  // Déterminer l'énergie globale
  const harmonious = keyTransits.filter(t => t.nature === 'harmonious').length;
  const challenging = keyTransits.filter(t => t.nature === 'challenging').length;
  const intense = keyTransits.filter(t => t.nature === 'intense').length;
  
  let overallEnergy: DailyForecast['overallEnergy'] = 'mixed';
  if (harmonious > challenging + intense) overallEnergy = 'excellent';
  else if (harmonious >= challenging) overallEnergy = 'good';
  else if (challenging > harmonious + 2) overallEnergy = 'challenging';
  
  // Générer le texte
  const topTransit = keyTransits[0];
  const moonSign = transits.Moon.sign;
  
  // Headlines basés sur la Lune
  const moonHeadlines: Record<ZodiacSign, string> = {
    Aries: "Énergie vive pour démarrer",
    Taurus: "Journée pour apprécier les plaisirs",
    Gemini: "Communication et curiosité en vedette",
    Cancer: "Émotions et foyer au premier plan",
    Leo: "Moment de briller et créer",
    Virgo: "Focus sur les détails et la santé",
    Libra: "Harmonie et relations favorisées",
    Scorpio: "Profondeur et transformation",
    Sagittarius: "Aventure et optimisme",
    Capricorn: "Discipline et ambition récompensées",
    Aquarius: "Innovation et originalité",
    Pisces: "Intuition et créativité accrues"
  };
  
  // Conseils basés sur l'énergie
  const adviceByEnergy = {
    excellent: "Les énergies sont alignées en ta faveur. C'est le moment d'avancer sur tes projets importants.",
    good: "Journée favorable dans l'ensemble. Profite des bonnes opportunités qui se présentent.",
    mixed: "Journée équilibrée avec des hauts et des bas. Reste flexible et adapte-toi.",
    challenging: "Journée demandant de la patience. Les défis d'aujourd'hui sont des opportunités de croissance."
  };
  
  // Affirmations basées sur le signe solaire
  const affirmations: Record<ZodiacSign, string> = {
    Aries: "Je suis courageux et j'avance avec confiance.",
    Taurus: "Je construis ma stabilité avec patience et détermination.",
    Gemini: "Mon esprit curieux trouve toujours de nouvelles solutions.",
    Cancer: "Je nourris moi-même et les autres avec amour.",
    Leo: "Ma lumière inspire et élève ceux qui m'entourent.",
    Virgo: "Je m'améliore chaque jour tout en acceptant mon imperfection.",
    Libra: "Je crée l'harmonie autour de moi et en moi.",
    Scorpio: "Je me transforme et renais plus fort chaque jour.",
    Sagittarius: "Chaque jour est une nouvelle aventure d'apprentissage.",
    Capricorn: "Je construis mon succès pierre par pierre.",
    Aquarius: "Mon originalité est ma contribution au monde.",
    Pisces: "Ma sensibilité est ma force et ma sagesse."
  };
  
  // Générer le résumé
  let summary = `Aujourd'hui la Lune traverse ${SIGN_DESCRIPTIONS[moonSign].nameFr}, apportant une énergie ${SIGN_DESCRIPTIONS[moonSign].short.toLowerCase()}. `;
  
  if (topTransit && topTransit.aspect !== 'none') {
    const transitPlanetName = PLANET_MEANINGS[topTransit.planet].name;
    const natalPlanetName = PLANET_MEANINGS[topTransit.natalPlanet].name;
    const aspectNames: Record<string, string> = {
      conjunction: 'active directement',
      opposition: 'crée une tension avec',
      trine: 'harmonise avec',
      square: 'défie',
      sextile: 'soutient'
    };
    
    summary += `${transitPlanetName} ${aspectNames[topTransit.aspect] || ''} ton ${natalPlanetName} natal — le domaine ${topTransit.area.toLowerCase()} est particulièrement activé.`;
  }
  
  // Heure propice basée sur l'élément de la Lune
  const luckyTimes: Record<string, string> = {
    Fire: "Matin (6h-12h) — ton énergie est au plus haut",
    Earth: "Après-midi (12h-18h) — moment productif",
    Air: "Fin d'après-midi (15h-19h) — communication favorisée",
    Water: "Soir (18h-22h) — intuition accrue"
  };
  
  const moonElement = ZODIAC_ELEMENTS[moonSign];
  
  return {
    date: date.toISOString().split('T')[0],
    overallEnergy,
    moonSign,
    moonPhase,
    headline: moonHeadlines[moonSign],
    summary,
    keyTransits: keyTransits.slice(0, 5),
    advice: adviceByEnergy[overallEnergy],
    luckyTime: luckyTimes[moonElement],
    focusArea: topTransit ? topTransit.area : 'Bien-être général',
    affirmation: affirmations[natalChart.sun.sign]
  };
}

// ============================================
// TRANSIT INTERPRETATION
// ============================================

export function interpretTransit(transit: TransitImpact): string {
  const transitPlanet = PLANET_MEANINGS[transit.planet];
  const natalPlanet = PLANET_MEANINGS[transit.natalPlanet];
  
  const aspectDescriptions = {
    conjunction: {
      harmonious: `${transitPlanet.name} fusionne avec ton ${natalPlanet.name}, intensifiant son énergie. C'est un moment puissant pour tout ce qui concerne ${natalPlanet.rules.toLowerCase()}.`,
      challenging: `${transitPlanet.name} amplifie intensément ton ${natalPlanet.name}. L'énergie peut être forte à gérer mais offre une opportunité de renouveau.`,
      intense: `${transitPlanet.name} active puissamment ton ${natalPlanet.name}. C'est un temps d'énergie concentrée et de nouveaux départs potentiels.`,
      neutral: `${transitPlanet.name} rencontre ton ${natalPlanet.name}, créant une période d'intensité.`
    },
    opposition: {
      harmonious: `${transitPlanet.name} s'oppose à ton ${natalPlanet.name}, créant une tension créative. Les autres te reflètent des aspects de toi-même.`,
      challenging: `${transitPlanet.name} crée une tension avec ton ${natalPlanet.name}. Tu peux te sentir tiraillé entre des besoins opposés.`,
      intense: `${transitPlanet.name} face à ton ${natalPlanet.name} génère une opposition significative. L'équilibre est la clé.`,
      neutral: `${transitPlanet.name} et ton ${natalPlanet.name} sont en face-à-face, demandant de l'équilibre.`
    },
    trine: {
      harmonious: `${transitPlanet.name} harmonise parfaitement avec ton ${natalPlanet.name}. Les choses coulent facilement dans le domaine ${natalPlanet.rules.toLowerCase()}.`,
      challenging: `${transitPlanet.name} soutient ton ${natalPlanet.name} de manière fluide. Profite de cette énergie positive.`,
      intense: `${transitPlanet.name} crée un flux harmonieux avec ton ${natalPlanet.name}. C'est un excellent moment pour avancer.`,
      neutral: `${transitPlanet.name} est en harmonie avec ton ${natalPlanet.name}, facilitant les choses.`
    },
    square: {
      harmonious: `${transitPlanet.name} défie ton ${natalPlanet.name}, mais ce défi peut être constructif si tu l'accueilles.`,
      challenging: `${transitPlanet.name} crée une friction avec ton ${natalPlanet.name}. Cette tension peut être inconfortable mais pousse à l'action.`,
      intense: `${transitPlanet.name} en carré avec ton ${natalPlanet.name} génère une tension significative. La croissance vient de la résistance.`,
      neutral: `${transitPlanet.name} et ton ${natalPlanet.name} sont en tension — un catalyseur de changement.`
    },
    sextile: {
      harmonious: `${transitPlanet.name} offre des opportunités à ton ${natalPlanet.name}. Sois attentif aux portes qui s'ouvrent.`,
      challenging: `${transitPlanet.name} présente des opportunités subtiles liées à ton ${natalPlanet.name}. Reste ouvert.`,
      intense: `${transitPlanet.name} crée des ouvertures favorables pour ton ${natalPlanet.name}. Saisis-les.`,
      neutral: `${transitPlanet.name} soutient doucement ton ${natalPlanet.name} avec des opportunités.`
    },
    none: {
      harmonious: '',
      challenging: '',
      intense: '',
      neutral: ''
    }
  };
  
  return aspectDescriptions[transit.aspect][transit.nature];
}

// ============================================
// MOON SIGN COMPATIBILITY
// ============================================

export function getMoonSignEnergy(currentMoonSign: ZodiacSign, natalMoonSign: ZodiacSign): {
  compatibility: 'excellent' | 'good' | 'neutral' | 'challenging';
  message: string;
} {
  const { aspect, nature } = getAspect(currentMoonSign, natalMoonSign);
  
  if (currentMoonSign === natalMoonSign) {
    return {
      compatibility: 'excellent',
      message: `La Lune est dans ton signe lunaire natal (${SIGN_DESCRIPTIONS[currentMoonSign].nameFr}) — tu es en phase avec tes émotions profondes. Journée idéale pour t'écouter.`
    };
  }
  
  if (nature === 'harmonious') {
    return {
      compatibility: 'good',
      message: `La Lune en ${SIGN_DESCRIPTIONS[currentMoonSign].nameFr} harmonise avec ta Lune natale. Tes émotions coulent facilement aujourd'hui.`
    };
  }
  
  if (nature === 'challenging') {
    return {
      compatibility: 'challenging',
      message: `La Lune en ${SIGN_DESCRIPTIONS[currentMoonSign].nameFr} crée une tension avec ta Lune natale. Tu peux te sentir émotionnellement bousculé — c'est temporaire.`
    };
  }
  
  return {
    compatibility: 'neutral',
    message: `La Lune en ${SIGN_DESCRIPTIONS[currentMoonSign].nameFr} n'a pas d'aspect majeur avec ta Lune natale. Journée émotionnellement neutre.`
  };
}

// ============================================
// BEST DAYS CALCULATOR
// ============================================

export function findBestDaysThisMonth(natalChart: NatalChartData, month: number, year: number): Array<{
  date: Date;
  reason: string;
  energy: 'excellent' | 'good';
}> {
  const bestDays: Array<{ date: Date; reason: string; energy: 'excellent' | 'good' }> = [];
  
  // Pour chaque jour du mois
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const forecast = generateDailyForecast(natalChart, date);
    
    if (forecast.overallEnergy === 'excellent') {
      bestDays.push({
        date,
        reason: forecast.headline,
        energy: 'excellent'
      });
    } else if (forecast.overallEnergy === 'good' && bestDays.length < 10) {
      bestDays.push({
        date,
        reason: forecast.headline,
        energy: 'good'
      });
    }
  }
  
  return bestDays.slice(0, 7); // Maximum 7 meilleurs jours
}

// ============================================
// PERSONALIZED DAILY MESSAGE
// ============================================

export function generatePersonalizedMessage(natalChart: NatalChartData): string {
  const forecast = generateDailyForecast(natalChart);
  const sunSign = SIGN_DESCRIPTIONS[natalChart.sun.sign];
  const moonSign = SIGN_DESCRIPTIONS[natalChart.moon.sign];
  
  const messages: Record<DailyForecast['overallEnergy'], string[]> = {
    excellent: [
      `Journée exceptionnelle pour toi, ${sunSign.nameFr} ! Les étoiles s'alignent en ta faveur.`,
      `L'univers te sourit aujourd'hui. Profite de cette énergie positive pour avancer.`,
      `Les planètes travaillent pour toi. C'est le moment idéal pour tes projets importants.`
    ],
    good: [
      `Belle journée en perspective ! Ta nature ${sunSign.nameFr} peut s'exprimer pleinement.`,
      `Les énergies sont favorables. Avance avec confiance.`,
      `Journée prometteuse pour ta croissance personnelle.`
    ],
    mixed: [
      `Journée équilibrée avec des opportunités et des défis. Reste centré.`,
      `Un peu de tout aujourd'hui — flexibilité sera ta meilleure alliée.`,
      `Journée contrastée mais riche en apprentissages potentiels.`
    ],
    challenging: [
      `Journée demandant plus d'efforts, mais tu as les ressources pour la traverser.`,
      `Les défis d'aujourd'hui sont des tremplins pour demain. Patience.`,
      `L'univers te teste — mais tu es plus fort que tu ne le penses.`
    ]
  };
  
  const msgArray = messages[forecast.overallEnergy];
  const randomMsg = msgArray[Math.floor(Math.random() * msgArray.length)];
  
  return `${randomMsg}\n\n${forecast.moonPhase} · Lune en ${SIGN_DESCRIPTIONS[forecast.moonSign].nameFr}\n\n💫 ${forecast.advice}`;
}
