// ============================================
// AUREA - INDEX DES INTERPRÉTATIONS ASTROLOGIQUES
// ============================================
// Regroupe et expose toutes les interprétations
// ============================================

export { SUN_IN_SIGNS_DETAILED } from './sun-interpretations';
export { MOON_IN_SIGNS_DETAILED } from './moon-interpretations';
export { RISING_IN_SIGNS_DETAILED } from './rising-interpretations';
export { MERCURY_IN_SIGNS } from './mercury-interpretations';
export { VENUS_IN_SIGNS, MARS_IN_SIGNS, JUPITER_IN_SIGNS, SATURN_IN_SIGNS, URANUS_IN_SIGNS, NEPTUNE_IN_SIGNS, PLUTO_IN_SIGNS } from './planets-interpretations';

import { ZodiacSign, Planet } from './astro';
import { SUN_IN_SIGNS_DETAILED } from './sun-interpretations';
import { MOON_IN_SIGNS_DETAILED } from './moon-interpretations';
import { RISING_IN_SIGNS_DETAILED } from './rising-interpretations';
import { MERCURY_IN_SIGNS } from './mercury-interpretations';
import { VENUS_IN_SIGNS, MARS_IN_SIGNS, JUPITER_IN_SIGNS, SATURN_IN_SIGNS, URANUS_IN_SIGNS, NEPTUNE_IN_SIGNS, PLUTO_IN_SIGNS } from './planets-interpretations';

// ========== FONCTIONS UTILITAIRES ==========

/**
 * Récupère l'interprétation détaillée du Soleil
 */
export function getSunInterpretation(sign: ZodiacSign) {
  return SUN_IN_SIGNS_DETAILED[sign];
}

/**
 * Récupère l'interprétation détaillée de la Lune
 */
export function getMoonInterpretation(sign: ZodiacSign) {
  return MOON_IN_SIGNS_DETAILED[sign];
}

/**
 * Récupère l'interprétation détaillée de l'Ascendant
 */
export function getRisingInterpretation(sign: ZodiacSign) {
  return RISING_IN_SIGNS_DETAILED[sign];
}

/**
 * Récupère l'interprétation d'une planète dans un signe
 */
export function getPlanetInterpretation(planet: Planet, sign: ZodiacSign): { title: string; detailed: string } | null {
  const interpretations: Partial<Record<Planet, Record<ZodiacSign, { title: string; detailed: string }>>> = {
    Mercury: MERCURY_IN_SIGNS as Record<ZodiacSign, { title: string; detailed: string }>,
    Venus: VENUS_IN_SIGNS,
    Mars: MARS_IN_SIGNS,
    Jupiter: JUPITER_IN_SIGNS,
    Saturn: SATURN_IN_SIGNS,
    Uranus: URANUS_IN_SIGNS,
    Neptune: NEPTUNE_IN_SIGNS,
    Pluto: PLUTO_IN_SIGNS,
  };

  const planetInterpretations = interpretations[planet];
  if (!planetInterpretations) return null;
  
  return planetInterpretations[sign] || null;
}

// ========== DESCRIPTIONS COURTES POUR AFFICHAGE ==========

export const SIGN_ESSENCES: Record<ZodiacSign, string> = {
  Aries: "Le pionnier courageux qui ouvre la voie",
  Taurus: "Le bâtisseur stable qui crée de la beauté",
  Gemini: "L'explorateur curieux des idées et connexions",
  Cancer: "Le gardien sensible qui nourrit et protège",
  Leo: "Le créateur radieux qui inspire et rayonne",
  Virgo: "L'artisan méticuleux qui perfectionne et guérit",
  Libra: "L'harmonisateur qui équilibre et connecte",
  Scorpio: "Le transformateur profond qui renaît de ses cendres",
  Sagittarius: "L'aventurier philosophe en quête de sens",
  Capricorn: "L'architecte ambitieux qui construit pour durer",
  Aquarius: "Le visionnaire original qui réinvente le futur",
  Pisces: "Le mystique compassionnel qui transcende les limites"
};

export const PLANET_MEANINGS: Record<Planet, { symbol: string; domain: string; question: string }> = {
  Sun: {
    symbol: "☉",
    domain: "Identité & Vitalité",
    question: "Qui suis-je au plus profond ?"
  },
  Moon: {
    symbol: "☽",
    domain: "Émotions & Besoins",
    question: "De quoi ai-je besoin pour me sentir en sécurité ?"
  },
  Mercury: {
    symbol: "☿",
    domain: "Communication & Pensée",
    question: "Comment je pense et m'exprime ?"
  },
  Venus: {
    symbol: "♀",
    domain: "Amour & Valeurs",
    question: "Comment j'aime et qu'est-ce que je valorise ?"
  },
  Mars: {
    symbol: "♂",
    domain: "Action & Désir",
    question: "Comment je m'affirme et poursuis mes désirs ?"
  },
  Jupiter: {
    symbol: "♃",
    domain: "Expansion & Chance",
    question: "Où se trouve ma croissance et ma chance ?"
  },
  Saturn: {
    symbol: "♄",
    domain: "Structure & Leçons",
    question: "Quelles sont mes leçons de vie et mes limites ?"
  },
  Uranus: {
    symbol: "♅",
    domain: "Innovation & Liberté",
    question: "Où suis-je appelé à être différent ?"
  },
  Neptune: {
    symbol: "♆",
    domain: "Rêves & Spiritualité",
    question: "Où sont mes idéaux et ma connexion au transcendant ?"
  },
  Pluto: {
    symbol: "♇",
    domain: "Transformation & Pouvoir",
    question: "Où sont mes transformations profondes ?"
  }
};

// ========== ÉLÉMENTS ET MODALITÉS ==========

export const ELEMENT_DESCRIPTIONS: Record<string, { title: string; keywords: string; description: string }> = {
  Fire: {
    title: "Feu — L'Esprit d'Action",
    keywords: "Énergie, passion, inspiration, initiative, spontanéité",
    description: "L'élément Feu donne de l'énergie, de l'enthousiasme et le courage d'agir. Tu es animé par la passion et l'inspiration. Tu as besoin de défis pour te sentir vivant, et tu abordes la vie avec une spontanéité qui peut être contagieuse. Le Feu brûle vite mais illumine le chemin pour les autres."
  },
  Earth: {
    title: "Terre — L'Esprit de Manifestation",
    keywords: "Stabilité, pratique, sensualité, persévérance, réalisme",
    description: "L'élément Terre donne de l'ancrage, du sens pratique et la capacité de construire des choses durables. Tu es connecté au monde physique — les sens, le corps, les ressources matérielles. Tu as besoin de sécurité et de résultats tangibles. La Terre prend son temps mais ce qu'elle construit dure."
  },
  Air: {
    title: "Air — L'Esprit de Connexion",
    keywords: "Intellect, communication, objectivité, sociabilité, curiosité",
    description: "L'élément Air donne de l'agilité mentale, le don de communication et la capacité de voir les choses objectivement. Tu vis dans le monde des idées et des connexions. Tu as besoin de stimulation intellectuelle et d'échanges. L'Air circule partout et relie tout."
  },
  Water: {
    title: "Eau — L'Esprit d'Émotion",
    keywords: "Sensibilité, intuition, empathie, profondeur, imagination",
    description: "L'élément Eau donne de la profondeur émotionnelle, de l'intuition et la capacité de connexion empathique. Tu ressens le monde autant que tu le penses. Tu as besoin d'intimité et de sens. L'Eau s'adapte, nourrit et peut atteindre les profondeurs que les autres éléments ne touchent pas."
  }
};

export const MODALITY_DESCRIPTIONS: Record<string, { title: string; keywords: string; description: string }> = {
  Cardinal: {
    title: "Cardinal — L'Initiateur",
    keywords: "Initiative, leadership, action, commencement, direction",
    description: "L'énergie Cardinale est celle du commencement. Tu es naturellement porté à initier, à lancer des choses, à donner la direction. Tu ne te contentes pas de réagir — tu crées le mouvement. Le défi est de maintenir ce que tu commences."
  },
  Fixed: {
    title: "Fixe — Le Stabilisateur",
    keywords: "Persévérance, détermination, stabilité, concentration, endurance",
    description: "L'énergie Fixe est celle de la continuation. Tu es naturellement porté à maintenir, approfondir, stabiliser. Une fois engagé dans une direction, tu ne dévies pas facilement. Le défi est de savoir quand il est temps de changer."
  },
  Mutable: {
    title: "Mutable — L'Adaptateur",
    keywords: "Flexibilité, adaptation, polyvalence, transition, communication",
    description: "L'énergie Mutable est celle du changement et de l'adaptation. Tu es naturellement porté à t'ajuster, à transitionner, à faire le pont entre différentes réalités. Le défi est de trouver ta propre stabilité au milieu du flux."
  }
};

// ========== MESSAGE COSMIQUE PERSONNALISÉ ==========

export function generateCosmicMessage(
  sunSign: ZodiacSign,
  moonSign: ZodiacSign,
  risingSign: ZodiacSign,
  currentMoonSign: ZodiacSign
): {
  headline: string;
  mainMessage: string;
  personalizedInsight: string;
  practicalAdvice: string;
} {
  // Analyse de l'harmonie entre la Lune actuelle et la Lune natale
  const moonHarmony = analyzeMoonHarmony(moonSign, currentMoonSign);
  
  // Génération du headline
  let headline: string;
  if (currentMoonSign === moonSign) {
    headline = "✨ La Lune revient chez elle — journée d'alignement émotionnel";
  } else if (moonHarmony === 'harmonious') {
    headline = "🌙 Harmonie lunaire — tes émotions coulent facilement";
  } else if (moonHarmony === 'challenging') {
    headline = "⚡ Tension créative — utilise la friction pour avancer";
  } else {
    headline = "🌟 Équilibre cosmique — reste centré et présent";
  }
  
  // Message principal basé sur la Lune actuelle
  const moonMessages: Record<ZodiacSign, string> = {
    Aries: "L'énergie est vive et directe aujourd'hui. C'est le moment d'agir, d'initier, de prendre des décisions rapides. Ne laisse pas les doutes te retenir.",
    Taurus: "L'atmosphère invite au confort et à la stabilité. Prends le temps d'apprécier les plaisirs simples. C'est un bon jour pour ancrer tes projets.",
    Gemini: "La curiosité est à son comble. C'est le moment d'apprendre, de communiquer, de connecter. Les conversations peuvent apporter des insights précieux.",
    Cancer: "L'énergie est tournée vers le foyer et l'intimité. Prends soin de toi et de tes proches. Les émotions sont plus sensibles — honore-les.",
    Leo: "L'atmosphère est créative et expressive. C'est le moment de briller, de créer, de partager ta lumière. N'aie pas peur d'être vu.",
    Virgo: "L'énergie favorise l'organisation et l'amélioration. C'est un bon jour pour trier, planifier, prendre soin des détails qui comptent.",
    Libra: "L'harmonie relationnelle est au premier plan. C'est le moment de créer des ponts, de négocier, de chercher l'équilibre dans tes relations.",
    Scorpio: "L'atmosphère est intense et profonde. C'est le moment d'aller sous la surface, de transformer ce qui doit l'être, de regarder la vérité en face.",
    Sagittarius: "L'énergie est expansive et optimiste. C'est le moment de voir grand, d'explorer de nouvelles possibilités, de faire confiance à la vie.",
    Capricorn: "L'atmosphère est sérieuse et productive. C'est un bon jour pour avancer sur tes objectifs à long terme, pour structurer et construire.",
    Aquarius: "L'énergie est innovante et collective. C'est le moment de penser différemment, de connecter avec ta communauté, de contribuer au changement.",
    Pisces: "L'atmosphère est rêveuse et intuitive. C'est le moment d'écouter ton intuition, de créer, de te connecter au transcendant."
  };
  
  const mainMessage = moonMessages[currentMoonSign];
  
  // Insight personnalisé basé sur le Soleil et l'Ascendant
  const sunRisingInsight = `Avec ton Soleil en ${sunSign} et ton Ascendant ${risingSign}, tu es naturellement équipé pour ${getSunRisingStrength(sunSign, risingSign)}. Aujourd'hui, utilise cette force.`;
  
  // Conseil pratique basé sur l'élément dominant
  const dominantElement = getDominantElement(sunSign, moonSign, risingSign);
  const practicalAdvices: Record<string, string> = {
    Fire: "Bouge ton corps — l'exercice physique t'aidera à canaliser ton énergie. Lance-toi dans un projet qui t'excite.",
    Earth: "Ancre-toi dans le concret — une promenade dans la nature ou un repas préparé avec soin te ressourcera.",
    Air: "Stimule ton esprit — une bonne conversation, un livre, ou de nouvelles idées nourriront ton bien-être.",
    Water: "Prends du temps pour toi — la solitude et l'introspection te permettront de te reconnecter à ton centre."
  };
  
  return {
    headline,
    mainMessage,
    personalizedInsight: sunRisingInsight,
    practicalAdvice: practicalAdvices[dominantElement] || practicalAdvices.Water
  };
}

function analyzeMoonHarmony(natalMoon: ZodiacSign, currentMoon: ZodiacSign): 'harmonious' | 'challenging' | 'neutral' {
  const elements: Record<ZodiacSign, string> = {
    Aries: 'Fire', Taurus: 'Earth', Gemini: 'Air', Cancer: 'Water',
    Leo: 'Fire', Virgo: 'Earth', Libra: 'Air', Scorpio: 'Water',
    Sagittarius: 'Fire', Capricorn: 'Earth', Aquarius: 'Air', Pisces: 'Water'
  };
  
  const natalElement = elements[natalMoon];
  const currentElement = elements[currentMoon];
  
  // Mêmes éléments ou éléments compatibles
  if (natalElement === currentElement) return 'harmonious';
  if ((natalElement === 'Fire' && currentElement === 'Air') ||
      (natalElement === 'Air' && currentElement === 'Fire') ||
      (natalElement === 'Earth' && currentElement === 'Water') ||
      (natalElement === 'Water' && currentElement === 'Earth')) {
    return 'harmonious';
  }
  
  // Éléments en tension
  if ((natalElement === 'Fire' && currentElement === 'Water') ||
      (natalElement === 'Water' && currentElement === 'Fire') ||
      (natalElement === 'Earth' && currentElement === 'Air') ||
      (natalElement === 'Air' && currentElement === 'Earth')) {
    return 'challenging';
  }
  
  return 'neutral';
}

function getSunRisingStrength(sunSign: ZodiacSign, risingSign: ZodiacSign): string {
  // Simplification - retourne une force combinée
  const strengths: Record<ZodiacSign, string> = {
    Aries: "prendre l'initiative et inspirer les autres par ton courage",
    Taurus: "créer de la stabilité et apprécier la beauté du moment",
    Gemini: "faire des connexions et communiquer tes idées avec clarté",
    Cancer: "créer un espace de sécurité et nourrir ceux qui t'entourent",
    Leo: "rayonner ta lumière unique et inspirer par ta générosité",
    Virgo: "apporter ordre et amélioration dans ton environnement",
    Libra: "créer de l'harmonie et construire des ponts entre les gens",
    Scorpio: "aller en profondeur et transformer les obstacles en pouvoir",
    Sagittarius: "voir la grande image et inspirer par ton optimisme",
    Capricorn: "construire quelque chose de durable et atteindre tes objectifs",
    Aquarius: "apporter une perspective unique et innover",
    Pisces: "connecter avec l'invisible et apporter de la compassion"
  };
  
  return strengths[sunSign] || strengths[risingSign];
}

function getDominantElement(sunSign: ZodiacSign, moonSign: ZodiacSign, risingSign: ZodiacSign): string {
  const elements: Record<ZodiacSign, string> = {
    Aries: 'Fire', Taurus: 'Earth', Gemini: 'Air', Cancer: 'Water',
    Leo: 'Fire', Virgo: 'Earth', Libra: 'Air', Scorpio: 'Water',
    Sagittarius: 'Fire', Capricorn: 'Earth', Aquarius: 'Air', Pisces: 'Water'
  };
  
  const counts = { Fire: 0, Earth: 0, Air: 0, Water: 0 };
  counts[elements[sunSign] as keyof typeof counts]++;
  counts[elements[moonSign] as keyof typeof counts]++;
  counts[elements[risingSign] as keyof typeof counts]++;
  
  let max = 0;
  let dominant = 'Water';
  for (const [element, count] of Object.entries(counts)) {
    if (count > max) {
      max = count;
      dominant = element;
    }
  }
  
  return dominant;
}
