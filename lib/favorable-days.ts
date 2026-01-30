// lib/favorable-days.ts
// Système de calcul des jours favorables basé sur transits + thème natal

import { ZodiacSign, Planet } from './astro';

// ========== TYPES ==========

export type LifeArea = 'love' | 'career' | 'finance' | 'health' | 'creativity' | 'travel' | 'communication' | 'spirituality';

export interface DayRating {
  score: number; // -2 à +2
  level: 'excellent' | 'good' | 'neutral' | 'challenging' | 'difficult';
  reasons: string[];
  advice: string;
}

export interface DayForecast {
  date: Date;
  overall: DayRating;
  areas: Record<LifeArea, DayRating>;
  keyTransits: TransitImpact[];
  moonPhase: string;
  moonSign: ZodiacSign;
}

export interface TransitImpact {
  transitPlanet: Planet;
  transitSign: ZodiacSign;
  natalPlanet?: Planet;
  natalSign?: ZodiacSign;
  aspectType: AspectType;
  influence: 'positive' | 'neutral' | 'challenging';
  description: string;
}

export type AspectType = 'conjunction' | 'sextile' | 'square' | 'trine' | 'opposition';

// ========== CONSTANTES ASTROLOGIQUES ==========

const SIGN_DEGREES: Record<ZodiacSign, number> = {
  Aries: 0, Taurus: 30, Gemini: 60, Cancer: 90,
  Leo: 120, Virgo: 150, Libra: 180, Scorpio: 210,
  Sagittarius: 240, Capricorn: 270, Aquarius: 300, Pisces: 330
};

const ASPECT_ORBS: Record<AspectType, number> = {
  conjunction: 0,
  sextile: 60,
  square: 90,
  trine: 120,
  opposition: 180
};

const ASPECT_NATURE: Record<AspectType, 'harmonious' | 'challenging' | 'neutral'> = {
  conjunction: 'neutral', // Dépend des planètes
  sextile: 'harmonious',
  square: 'challenging',
  trine: 'harmonious',
  opposition: 'challenging'
};

// Planètes gouvernant chaque domaine de vie
const AREA_RULERS: Record<LifeArea, Planet[]> = {
  love: ['Venus', 'Moon', 'Mars'],
  career: ['Saturn', 'Sun', 'Jupiter', 'Mars'],
  finance: ['Venus', 'Jupiter', 'Saturn'],
  health: ['Mars', 'Sun', 'Moon'],
  creativity: ['Venus', 'Neptune', 'Sun', 'Moon'],
  travel: ['Jupiter', 'Mercury', 'Uranus'],
  communication: ['Mercury', 'Moon', 'Venus'],
  spirituality: ['Neptune', 'Jupiter', 'Moon', 'Pluto']
};

// Maisons associées à chaque domaine
const AREA_HOUSES: Record<LifeArea, number[]> = {
  love: [5, 7, 8],
  career: [10, 6, 2],
  finance: [2, 8, 11],
  health: [6, 1, 12],
  creativity: [5, 3, 12],
  travel: [9, 3, 12],
  communication: [3, 7, 11],
  spirituality: [9, 12, 8]
};

// ========== DESCRIPTIONS DES ASPECTS ==========

const ASPECT_DESCRIPTIONS: Record<string, Record<AspectType, { positive: string; challenging: string }>> = {
  'Sun': {
    conjunction: {
      positive: "Énergie vitale amplifiée, moment de brillance personnelle",
      challenging: "Ego potentiellement surdimensionné, attention à l'orgueil"
    },
    sextile: {
      positive: "Opportunités créatives, expression de soi facilitée",
      challenging: "Opportunités qui demandent un effort pour être saisies"
    },
    square: {
      positive: "Motivation pour surmonter les obstacles",
      challenging: "Tensions avec l'autorité, frustrations d'ego"
    },
    trine: {
      positive: "Confiance naturelle, créativité fluide",
      challenging: "Risque de passivité face aux facilités"
    },
    opposition: {
      positive: "Prise de conscience de soi à travers les autres",
      challenging: "Conflits d'ego, projection sur autrui"
    }
  },
  'Moon': {
    conjunction: {
      positive: "Intuition forte, connexion émotionnelle profonde",
      challenging: "Émotions intenses pouvant submerger"
    },
    sextile: {
      positive: "Harmonie émotionnelle, bons échanges",
      challenging: "Sensibilité accrue demandant de l'attention"
    },
    square: {
      positive: "Prise de conscience émotionnelle",
      challenging: "Tensions intérieures, humeur instable"
    },
    trine: {
      positive: "Bien-être émotionnel, intuition fluide",
      challenging: "Tendance à la complaisance émotionnelle"
    },
    opposition: {
      positive: "Équilibre entre besoins personnels et relationnels",
      challenging: "Tiraillement entre raison et émotion"
    }
  },
  'Mercury': {
    conjunction: {
      positive: "Clarté mentale, communications efficaces",
      challenging: "Surcharge mentale, nervosité"
    },
    sextile: {
      positive: "Échanges stimulants, apprentissages facilités",
      challenging: "Dispersion possible de l'attention"
    },
    square: {
      positive: "Stimulation intellectuelle, débats constructifs",
      challenging: "Malentendus, erreurs de communication"
    },
    trine: {
      positive: "Pensée fluide, négociations réussies",
      challenging: "Risque de superficialité"
    },
    opposition: {
      positive: "Perspective différente enrichissante",
      challenging: "Désaccords, difficultés à se comprendre"
    }
  },
  'Venus': {
    conjunction: {
      positive: "Attraction magnétique, harmonie relationnelle",
      challenging: "Excès de plaisir, indulgence"
    },
    sextile: {
      positive: "Charme naturel, opportunités sociales",
      challenging: "Désir de plaire pouvant manquer d'authenticité"
    },
    square: {
      positive: "Désir stimulant l'action",
      challenging: "Tensions amoureuses, insatisfaction"
    },
    trine: {
      positive: "Amour fluide, beauté et plaisir naturels",
      challenging: "Tendance à éviter les efforts relationnels"
    },
    opposition: {
      positive: "Attraction des opposés, complémentarité",
      challenging: "Conflits de valeurs, jalousie possible"
    }
  },
  'Mars': {
    conjunction: {
      positive: "Énergie puissante, courage et initiative",
      challenging: "Impulsivité, agressivité potentielle"
    },
    sextile: {
      positive: "Action efficace, motivation constructive",
      challenging: "Impatience face aux obstacles"
    },
    square: {
      positive: "Combativité, détermination accrue",
      challenging: "Conflits, frustration, accidents possibles"
    },
    trine: {
      positive: "Actions fluides, énergie bien canalisée",
      challenging: "Actions précipitées par excès de confiance"
    },
    opposition: {
      positive: "Prise de conscience des désirs à travers l'autre",
      challenging: "Confrontations, luttes de pouvoir"
    }
  },
  'Jupiter': {
    conjunction: {
      positive: "Expansion, chance et opportunités majeures",
      challenging: "Excès d'optimisme, promesses non tenues"
    },
    sextile: {
      positive: "Croissance facilitée, soutien bienveillant",
      challenging: "Opportunités nécessitant un effort d'initiative"
    },
    square: {
      positive: "Ambition stimulée, volonté d'expansion",
      challenging: "Excès, jugement erroné, dépenses excessives"
    },
    trine: {
      positive: "Bénédictions naturelles, croissance harmonieuse",
      challenging: "Facilité pouvant mener à la paresse"
    },
    opposition: {
      positive: "Équilibre entre expansion et limites",
      challenging: "Promesses exagérées, conflits philosophiques"
    }
  },
  'Saturn': {
    conjunction: {
      positive: "Structure, discipline, accomplissements durables",
      challenging: "Restrictions, responsabilités lourdes"
    },
    sextile: {
      positive: "Progrès méthodique, reconnaissance du travail",
      challenging: "Efforts nécessaires mais récompensés"
    },
    square: {
      positive: "Test qui renforce, leçons importantes",
      challenging: "Obstacles, retards, limitations frustrantes"
    },
    trine: {
      positive: "Maturité naturelle, bases solides",
      challenging: "Rigidité possible dans les succès"
    },
    opposition: {
      positive: "Équilibre entre liberté et responsabilité",
      challenging: "Conflits d'autorité, sentiment d'emprisonnement"
    }
  },
  'Uranus': {
    conjunction: {
      positive: "Libération, révélations, changements excitants",
      challenging: "Instabilité soudaine, perturbations"
    },
    sextile: {
      positive: "Innovations accessibles, changements positifs",
      challenging: "Besoin d'adaptation rapide"
    },
    square: {
      positive: "Éveil, sortie de zone de confort bénéfique",
      challenging: "Chaos, ruptures inattendues, stress"
    },
    trine: {
      positive: "Intuition originale, liberté créative",
      challenging: "Détachement excessif"
    },
    opposition: {
      positive: "Perspective révolutionnaire par l'autre",
      challenging: "Rebellions relationnelles, séparations soudaines"
    }
  },
  'Neptune': {
    conjunction: {
      positive: "Inspiration divine, connexion spirituelle profonde",
      challenging: "Confusion, illusions, fuite de la réalité"
    },
    sextile: {
      positive: "Créativité intuitive, compassion accrue",
      challenging: "Idéalisme nécessitant ancrage"
    },
    square: {
      positive: "Dissolution des illusions, éveil spirituel",
      challenging: "Désillusions, tromperies, addictions"
    },
    trine: {
      positive: "Inspiration naturelle, dons artistiques",
      challenging: "Évasion trop facile"
    },
    opposition: {
      positive: "Miroir révélant les illusions",
      challenging: "Projection, victimisation, confusion relationnelle"
    }
  },
  'Pluto': {
    conjunction: {
      positive: "Transformation profonde, pouvoir personnel",
      challenging: "Obsessions, confrontation à l'ombre"
    },
    sextile: {
      positive: "Évolution facilitée, pouvoir canalisé",
      challenging: "Intensité demandant de la maîtrise"
    },
    square: {
      positive: "Renaissance après crise, force intérieure",
      challenging: "Crises, manipulations, luttes de pouvoir"
    },
    trine: {
      positive: "Transformation naturelle, magnétisme",
      challenging: "Pouvoir pouvant être utilisé à mauvais escient"
    },
    opposition: {
      positive: "Révélations profondes par les relations",
      challenging: "Confrontations intenses, contrôle relationnel"
    }
  }
};

// ========== CONSEILS PAR DOMAINE ==========

const AREA_ADVICE: Record<LifeArea, { good: string[]; challenging: string[] }> = {
  love: {
    good: [
      "Excellente journée pour une déclaration ou une conversation importante",
      "Profitez de cette harmonie pour approfondir vos liens",
      "Moment idéal pour un premier rendez-vous ou une sortie romantique",
      "Votre charme naturel est à son maximum aujourd'hui"
    ],
    challenging: [
      "Évitez les discussions sensibles sur la relation aujourd'hui",
      "Prenez du recul si des tensions émergent - ce n'est pas le bon moment",
      "Concentrez-vous sur l'auto-amour plutôt que sur les attentes des autres",
      "Les malentendus sont possibles - clarifiez vos intentions"
    ]
  },
  career: {
    good: [
      "Moment propice pour demander une augmentation ou une promotion",
      "Vos initiatives professionnelles seront bien reçues",
      "Excellente journée pour des présentations ou négociations",
      "Votre leadership naturel brille - prenez les devants"
    ],
    challenging: [
      "Remettez les décisions importantes à plus tard si possible",
      "Évitez les confrontations avec la hiérarchie aujourd'hui",
      "Concentrez-vous sur les tâches de routine plutôt que les nouveaux projets",
      "Restez discret et observez plutôt que d'agir impulsivement"
    ]
  },
  finance: {
    good: [
      "Bon moment pour des investissements réfléchis",
      "Vos négociations financières seront favorables",
      "Opportunités inattendues de revenus possibles",
      "Excellente journée pour revoir votre budget et planifier"
    ],
    challenging: [
      "Évitez les achats impulsifs ou les investissements risqués",
      "Revérifiez tous les contrats avant de signer",
      "Ce n'est pas le jour pour demander un prêt",
      "Méfiez-vous des offres trop belles pour être vraies"
    ]
  },
  health: {
    good: [
      "Excellente énergie pour commencer une nouvelle routine sportive",
      "Votre vitalité est au top - profitez-en",
      "Bon moment pour des examens médicaux (résultats favorables)",
      "Vos efforts de bien-être porteront leurs fruits"
    ],
    challenging: [
      "Reposez-vous si vous sentez la fatigue - écoutez votre corps",
      "Évitez les sports extrêmes ou les prises de risque physique",
      "Attention aux accidents domestiques - restez vigilant",
      "Le stress peut affecter votre système immunitaire - détendez-vous"
    ]
  },
  creativity: {
    good: [
      "Inspiration au rendez-vous - laissez libre cours à votre imagination",
      "Vos projets artistiques progresseront facilement",
      "Excellent moment pour brainstormer ou démarrer un projet créatif",
      "Votre sensibilité artistique est particulièrement aiguisée"
    ],
    challenging: [
      "Le syndrome de la page blanche est possible - ne forcez pas",
      "Évitez de soumettre des travaux créatifs importants aujourd'hui",
      "Prenez du recul sur vos créations avant de les partager",
      "L'auto-critique peut être forte - soyez bienveillant envers vous-même"
    ]
  },
  travel: {
    good: [
      "Excellent moment pour réserver un voyage ou planifier une escapade",
      "Les déplacements se feront sans encombre",
      "Ouverture aux nouvelles cultures et expériences",
      "Les voyages d'affaires seront productifs"
    ],
    challenging: [
      "Vérifiez deux fois vos réservations et documents",
      "Prévoyez des marges pour les retards potentiels",
      "Évitez de commencer un long voyage aujourd'hui si possible",
      "Restez flexible face aux imprévus de transport"
    ]
  },
  communication: {
    good: [
      "Vos mots portent - excellent moment pour des conversations importantes",
      "Les négociations et présentations seront réussies",
      "Votre éloquence naturelle vous ouvrira des portes",
      "Bon moment pour envoyer des emails ou messages importants"
    ],
    challenging: [
      "Relisez avant d'envoyer - les malentendus sont possibles",
      "Évitez les sujets sensibles dans les conversations",
      "Écoutez plus que vous ne parlez aujourd'hui",
      "Les non-dits peuvent créer des tensions - restez clair"
    ]
  },
  spirituality: {
    good: [
      "Connexion intuitive forte - méditez ou priez",
      "Les synchronicités et signes seront plus clairs",
      "Excellent moment pour un travail de développement personnel",
      "Votre guidance intérieure est particulièrement accessible"
    ],
    challenging: [
      "L'agitation mentale peut perturber la méditation - soyez patient",
      "Évitez les décisions basées uniquement sur l'intuition",
      "Le doute spirituel est normal - il fait partie du chemin",
      "Ancrez-vous dans le pratique avant de vous élever"
    ]
  }
};

// ========== FONCTIONS DE CALCUL ==========

/**
 * Calcule l'aspect entre deux positions en degrés
 */
function calculateAspect(degree1: number, degree2: number): AspectType | null {
  const diff = Math.abs(degree1 - degree2);
  const normalizedDiff = diff > 180 ? 360 - diff : diff;
  const orb = 8; // Orbe de 8 degrés
  
  if (normalizedDiff <= orb) return 'conjunction';
  if (Math.abs(normalizedDiff - 60) <= orb) return 'sextile';
  if (Math.abs(normalizedDiff - 90) <= orb) return 'square';
  if (Math.abs(normalizedDiff - 120) <= orb) return 'trine';
  if (Math.abs(normalizedDiff - 180) <= orb) return 'opposition';
  
  return null;
}

/**
 * Obtient le degré approximatif d'un signe
 */
function getSignDegree(sign: ZodiacSign): number {
  return SIGN_DEGREES[sign] + 15; // Milieu du signe
}

/**
 * Position approximative des planètes pour une date donnée
 * (En production, utiliser des éphémérides précises)
 */
function getTransitPositions(date: Date): Record<Planet, { sign: ZodiacSign; degree: number }> {
  const dayOfYear = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  const signs: ZodiacSign[] = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  
  // Calculs approximatifs basés sur les vitesses moyennes
  const sunDegree = (dayOfYear * 0.9856) % 360;
  const moonDegree = (dayOfYear * 13.176) % 360; // Lune rapide
  const mercuryDegree = (dayOfYear * 1.2) % 360;
  const venusDegree = (dayOfYear * 0.98) % 360;
  const marsDegree = (dayOfYear * 0.524) % 360;
  const jupiterDegree = (dayOfYear * 0.083) % 360;
  const saturnDegree = (dayOfYear * 0.033) % 360;
  const uranusDegree = (dayOfYear * 0.012) % 360;
  const neptuneDegree = (dayOfYear * 0.006) % 360;
  const plutoDegree = (dayOfYear * 0.004) % 360;
  
  const degreeToSign = (deg: number): ZodiacSign => signs[Math.floor(deg / 30) % 12];
  
  return {
    Sun: { sign: degreeToSign(sunDegree), degree: sunDegree },
    Moon: { sign: degreeToSign(moonDegree), degree: moonDegree },
    Mercury: { sign: degreeToSign(mercuryDegree), degree: mercuryDegree },
    Venus: { sign: degreeToSign(venusDegree), degree: venusDegree },
    Mars: { sign: degreeToSign(marsDegree), degree: marsDegree },
    Jupiter: { sign: degreeToSign(jupiterDegree), degree: jupiterDegree },
    Saturn: { sign: degreeToSign(saturnDegree), degree: saturnDegree },
    Uranus: { sign: degreeToSign(uranusDegree), degree: uranusDegree },
    Neptune: { sign: degreeToSign(neptuneDegree), degree: neptuneDegree },
    Pluto: { sign: degreeToSign(plutoDegree), degree: plutoDegree }
  };
}

/**
 * Calcule la phase lunaire
 */
function getMoonPhase(date: Date): string {
  const synodic = 29.53059; // Durée du cycle lunaire
  const known = new Date(2024, 0, 11); // Nouvelle Lune connue
  const days = (date.getTime() - known.getTime()) / (1000 * 60 * 60 * 24);
  const phase = ((days % synodic) + synodic) % synodic;
  
  if (phase < 1.85) return '🌑 Nouvelle Lune';
  if (phase < 7.38) return '🌒 Premier Croissant';
  if (phase < 9.23) return '🌓 Premier Quartier';
  if (phase < 14.77) return '🌔 Lune Gibbeuse';
  if (phase < 16.61) return '🌕 Pleine Lune';
  if (phase < 22.15) return '🌖 Lune Gibbeuse Décroissante';
  if (phase < 24) return '🌗 Dernier Quartier';
  return '🌘 Dernier Croissant';
}

/**
 * Calcule les impacts des transits sur le thème natal
 */
function calculateTransitImpacts(
  date: Date,
  natalChart: Record<Planet, ZodiacSign>
): TransitImpact[] {
  const transits = getTransitPositions(date);
  const impacts: TransitImpact[] = [];
  const planets: Planet[] = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
  
  // Pour chaque planète en transit
  for (const transitPlanet of planets) {
    const transitPos = transits[transitPlanet];
    
    // Vérifier les aspects avec chaque planète natale
    for (const natalPlanet of planets) {
      const natalSign = natalChart[natalPlanet];
      const natalDegree = getSignDegree(natalSign);
      
      const aspect = calculateAspect(transitPos.degree, natalDegree);
      
      if (aspect) {
        const aspectNature = ASPECT_NATURE[aspect];
        const descriptions = ASPECT_DESCRIPTIONS[transitPlanet]?.[aspect];
        
        let influence: 'positive' | 'neutral' | 'challenging';
        let description: string;
        
        if (aspectNature === 'harmonious') {
          influence = 'positive';
          description = descriptions?.positive || `${transitPlanet} en ${aspect} harmonieux`;
        } else if (aspectNature === 'challenging') {
          influence = 'challenging';
          description = descriptions?.challenging || `${transitPlanet} en ${aspect} tendu`;
        } else {
          // Conjonction - dépend des planètes
          const benefics = ['Venus', 'Jupiter'];
          const malefics = ['Mars', 'Saturn', 'Uranus', 'Pluto'];
          
          if (benefics.includes(transitPlanet)) {
            influence = 'positive';
            description = descriptions?.positive || `${transitPlanet} en conjonction bénéfique`;
          } else if (malefics.includes(transitPlanet)) {
            influence = 'challenging';
            description = descriptions?.challenging || `${transitPlanet} en conjonction intense`;
          } else {
            influence = 'neutral';
            description = descriptions?.positive || `${transitPlanet} en conjonction`;
          }
        }
        
        impacts.push({
          transitPlanet,
          transitSign: transitPos.sign,
          natalPlanet,
          natalSign,
          aspectType: aspect,
          influence,
          description
        });
      }
    }
  }
  
  return impacts;
}

/**
 * Calcule le score pour un domaine de vie
 */
function calculateAreaScore(
  area: LifeArea,
  impacts: TransitImpact[]
): DayRating {
  const rulers = AREA_RULERS[area];
  let score = 0;
  const reasons: string[] = [];
  
  // Filtrer les impacts pertinents pour ce domaine
  const relevantImpacts = impacts.filter(
    impact => rulers.includes(impact.transitPlanet) || rulers.includes(impact.natalPlanet!)
  );
  
  for (const impact of relevantImpacts) {
    if (impact.influence === 'positive') {
      score += 1;
      reasons.push(`✨ ${impact.description}`);
    } else if (impact.influence === 'challenging') {
      score -= 1;
      reasons.push(`⚡ ${impact.description}`);
    }
  }
  
  // Limiter le score entre -2 et +2
  score = Math.max(-2, Math.min(2, score));
  
  // Convertir le score de [-2, +2] vers [0, 100]
  const score100 = Math.round(((score + 2) / 4) * 100);
  
  // Déterminer le niveau basé sur le score 0-100
  let level: DayRating['level'];
  if (score100 >= 80) level = 'excellent';
  else if (score100 >= 60) level = 'good';
  else if (score100 >= 40) level = 'neutral';
  else if (score100 >= 20) level = 'challenging';
  else level = 'difficult';
  
  // Choisir un conseil approprié
  const advicePool = score >= 0 ? AREA_ADVICE[area].good : AREA_ADVICE[area].challenging;
  const advice = advicePool[Math.floor(Math.random() * advicePool.length)];
  
  return {
    score: score100,
    level,
    reasons: reasons.slice(0, 3), // Max 3 raisons
    advice
  };
}

/**
 * Génère la prévision complète pour une journée
 */
export function getDayForecast(
  date: Date,
  natalChart: Record<Planet, ZodiacSign>
): DayForecast {
  const transits = getTransitPositions(date);
  const impacts = calculateTransitImpacts(date, natalChart);
  const moonPhase = getMoonPhase(date);
  
  // Calculer les scores pour chaque domaine
  const areas: Record<LifeArea, DayRating> = {
    love: calculateAreaScore('love', impacts),
    career: calculateAreaScore('career', impacts),
    finance: calculateAreaScore('finance', impacts),
    health: calculateAreaScore('health', impacts),
    creativity: calculateAreaScore('creativity', impacts),
    travel: calculateAreaScore('travel', impacts),
    communication: calculateAreaScore('communication', impacts),
    spirituality: calculateAreaScore('spirituality', impacts)
  };
  
  // Score global = moyenne des scores (déjà sur 0-100)
  const totalScore = Object.values(areas).reduce((sum, area) => sum + area.score, 0);
  const avgScore = Math.round(totalScore / Object.keys(areas).length);
  
  let overallLevel: DayRating['level'];
  if (avgScore >= 80) overallLevel = 'excellent';
  else if (avgScore >= 60) overallLevel = 'good';
  else if (avgScore >= 40) overallLevel = 'neutral';
  else if (avgScore >= 20) overallLevel = 'challenging';
  else overallLevel = 'difficult';
  
  // Trouver les raisons principales
  const topReasons: string[] = [];
  const positiveImpacts = impacts.filter(i => i.influence === 'positive').slice(0, 2);
  const challengingImpacts = impacts.filter(i => i.influence === 'challenging').slice(0, 2);
  
  positiveImpacts.forEach(i => topReasons.push(`✨ ${i.description}`));
  challengingImpacts.forEach(i => topReasons.push(`⚡ ${i.description}`));
  
  // Conseil global
  const overallAdvice = avgScore >= 0
    ? "Journée favorable pour avancer sur vos projets importants."
    : "Journée de réflexion — évitez les décisions majeures.";
  
  return {
    date,
    overall: {
      score: avgScore,
      level: overallLevel,
      reasons: topReasons,
      advice: overallAdvice
    },
    areas,
    keyTransits: impacts.slice(0, 5), // Top 5 transits
    moonPhase,
    moonSign: transits.Moon.sign
  };
}

/**
 * Génère les prévisions pour un mois entier
 */
export function getMonthForecasts(
  year: number,
  month: number, // 0-indexed
  natalChart: Record<Planet, ZodiacSign>
): DayForecast[] {
  const forecasts: DayForecast[] = [];
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    forecasts.push(getDayForecast(date, natalChart));
  }
  
  return forecasts;
}

/**
 * Trouve les meilleurs jours pour une activité donnée
 */
export function getBestDaysForArea(
  year: number,
  month: number,
  area: LifeArea,
  natalChart: Record<Planet, ZodiacSign>,
  limit: number = 5
): DayForecast[] {
  const forecasts = getMonthForecasts(year, month, natalChart);
  
  return forecasts
    .filter(f => f.areas[area].score >= 60)
    .sort((a, b) => b.areas[area].score - a.areas[area].score)
    .slice(0, limit);
}

// ========== LABELS ET HELPERS UI ==========

export const AREA_LABELS: Record<LifeArea, { name: string; emoji: string; description: string }> = {
  love: {
    name: 'Amour',
    emoji: '❤️',
    description: 'Relations amoureuses, romance, intimité'
  },
  career: {
    name: 'Carrière',
    emoji: '💼',
    description: 'Travail, ambitions, réussite professionnelle'
  },
  finance: {
    name: 'Finances',
    emoji: '💰',
    description: 'Argent, investissements, négociations'
  },
  health: {
    name: 'Santé',
    emoji: '🏥',
    description: 'Bien-être physique, énergie, vitalité'
  },
  creativity: {
    name: 'Créativité',
    emoji: '🎨',
    description: 'Art, inspiration, projets créatifs'
  },
  travel: {
    name: 'Voyages',
    emoji: '✈️',
    description: 'Déplacements, aventures, exploration'
  },
  communication: {
    name: 'Communication',
    emoji: '💬',
    description: 'Échanges, négociations, présentations'
  },
  spirituality: {
    name: 'Spiritualité',
    emoji: '🧘',
    description: 'Méditation, intuition, développement personnel'
  }
};

export const LEVEL_COLORS: Record<DayRating['level'], string> = {
  excellent: 'bg-emerald-500',
  good: 'bg-green-400',
  neutral: 'bg-gray-300',
  challenging: 'bg-orange-400',
  difficult: 'bg-red-400'
};

export const LEVEL_LABELS: Record<DayRating['level'], string> = {
  excellent: 'Excellent',
  good: 'Favorable',
  neutral: 'Neutre',
  challenging: 'Délicat',
  difficult: 'Difficile'
};
