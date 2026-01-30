// ============================================
// AUREA - SYSTÈME DE COMPATIBILITÉ
// ============================================
// Synastrie simplifiée et accessible
// ============================================

import { ZodiacSign, NatalChart, Planet } from './astro';

// ============================================
// TYPES
// ============================================

export interface CompatibilityResult {
  overallScore: number; // 0-100
  overallVerdict: string;
  category: 'challenging' | 'growth' | 'compatible' | 'soulmate';
  
  chemistry: {
    score: number;
    description: string;
    details: string;
  };
  
  emotional: {
    score: number;
    description: string;
    details: string;
  };
  
  communication: {
    score: number;
    description: string;
    details: string;
  };
  
  values: {
    score: number;
    description: string;
    details: string;
  };
  
  longTerm: {
    score: number;
    description: string;
    details: string;
  };
  
  strengths: string[];
  challenges: string[];
  advice: string;
  
  sunSunAnalysis: string;
  moonMoonAnalysis: string;
  venusMarsAnalysis: string;
  risingRisingAnalysis: string;
}

export interface PartnerProfile {
  id: string;
  name: string;
  birthDate: Date;
  birthTime?: string;
  birthPlace?: string;
  natalChart?: NatalChart;
  relationship: 'romantic' | 'friend' | 'family' | 'colleague';
  addedAt: Date;
}

// ============================================
// ÉLÉMENTS ET COMPATIBILITÉ DE BASE
// ============================================

const SIGN_ELEMENTS: Record<ZodiacSign, 'Fire' | 'Earth' | 'Air' | 'Water'> = {
  Aries: 'Fire', Taurus: 'Earth', Gemini: 'Air', Cancer: 'Water',
  Leo: 'Fire', Virgo: 'Earth', Libra: 'Air', Scorpio: 'Water',
  Sagittarius: 'Fire', Capricorn: 'Earth', Aquarius: 'Air', Pisces: 'Water'
};

const SIGN_MODALITIES: Record<ZodiacSign, 'Cardinal' | 'Fixed' | 'Mutable'> = {
  Aries: 'Cardinal', Taurus: 'Fixed', Gemini: 'Mutable', Cancer: 'Cardinal',
  Leo: 'Fixed', Virgo: 'Mutable', Libra: 'Cardinal', Scorpio: 'Fixed',
  Sagittarius: 'Mutable', Capricorn: 'Cardinal', Aquarius: 'Fixed', Pisces: 'Mutable'
};

// Compatibilité élémentaire (base)
const ELEMENT_COMPATIBILITY: Record<string, number> = {
  'Fire-Fire': 85,
  'Fire-Earth': 50,
  'Fire-Air': 90,
  'Fire-Water': 45,
  'Earth-Fire': 50,
  'Earth-Earth': 80,
  'Earth-Air': 55,
  'Earth-Water': 85,
  'Air-Fire': 90,
  'Air-Earth': 55,
  'Air-Air': 75,
  'Air-Water': 60,
  'Water-Fire': 45,
  'Water-Earth': 85,
  'Water-Air': 60,
  'Water-Water': 80
};

// ============================================
// ANALYSE SIGNE À SIGNE
// ============================================

function getSignPosition(sign: ZodiacSign): number {
  const signs: ZodiacSign[] = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
                               'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  return signs.indexOf(sign);
}

function getSignRelation(sign1: ZodiacSign, sign2: ZodiacSign): string {
  const pos1 = getSignPosition(sign1);
  const pos2 = getSignPosition(sign2);
  const diff = Math.abs(pos1 - pos2);
  const relation = Math.min(diff, 12 - diff);
  
  switch (relation) {
    case 0: return 'same'; // Même signe
    case 1: return 'adjacent'; // Signes adjacents
    case 2: return 'sextile'; // 60°
    case 3: return 'square'; // 90°
    case 4: return 'trine'; // 120°
    case 5: return 'quincunx'; // 150°
    case 6: return 'opposite'; // 180°
    default: return 'other';
  }
}

function getSignRelationScore(relation: string): number {
  const scores: Record<string, number> = {
    'same': 75, // Même signe - très compatible mais peut manquer de complémentarité
    'adjacent': 50, // Signes adjacents - friction possible
    'sextile': 80, // Harmonieux mais demande effort
    'square': 55, // Tension créative
    'trine': 90, // Très harmonieux
    'quincunx': 45, // Ajustements constants nécessaires
    'opposite': 70, // Attraction des contraires
    'other': 60
  };
  return scores[relation];
}

// ============================================
// ANALYSES SPÉCIFIQUES
// ============================================

// Analyse Soleil-Soleil
const SUN_SUN_ANALYSES: Record<string, string> = {
  'same': "Vous partagez la même essence solaire, ce qui crée une compréhension instinctive de ce qui motive l'autre. Attention cependant à la rivalité : deux ego similaires peuvent entrer en compétition. L'harmonie vient quand vous célébrez vos similitudes plutôt que de vous mesurer.",
  'adjacent': "Vos natures sont légèrement décalées — ce que l'un trouve naturel peut sembler étrange à l'autre. Cela demande de la patience et de l'adaptation, mais enrichit chacun en élargissant ses perspectives.",
  'sextile': "Vos soleils forment un aspect harmonieux qui favorise l'amitié et le soutien mutuel. Vous vous encouragez naturellement dans vos projets respectifs sans entrer en compétition.",
  'square': "Il y a une tension dynamique entre vos natures. Cela peut créer des frictions, mais aussi une attraction magnétique. Vos différences vous poussent à grandir — si vous les acceptez plutôt que de lutter contre.",
  'trine': "Vos soleils sont en harmonie naturelle. La compréhension est instinctive, le soutien facile. Vous pouvez parfois manquer de challenge, mais la facilité de votre connexion est précieuse.",
  'quincunx': "Vos natures ne s'accordent pas naturellement — vous devrez constamment vous ajuster l'un à l'autre. C'est exigeant mais peut mener à une croissance significative pour les deux.",
  'opposite': "L'attraction des contraires est forte entre vous. Ce que l'un a, l'autre cherche. Cette complémentarité est stimulante mais demande de respecter vos différences profondes."
};

// Analyse Lune-Lune
const MOON_MOON_ANALYSES: Record<string, string> = {
  'same': "Vos besoins émotionnels sont similaires — vous comprenez intuitivement ce dont l'autre a besoin pour se sentir en sécurité. Cette connexion émotionnelle profonde est une base solide pour l'intimité.",
  'adjacent': "Vos mondes émotionnels ne parlent pas tout à fait le même langage. Ce qui réconforte l'un peut laisser l'autre perplexe. La patience et la communication explicite sont essentielles.",
  'sextile': "Vos natures émotionnelles se soutiennent avec une certaine facilité. Vous pouvez vous réconforter mutuellement sans effort excessif, même si ce n'est pas automatique.",
  'square': "Tension émotionnelle probable — ce dont l'un a besoin peut frustrer l'autre. Cela demande un travail conscient pour se comprendre et répondre aux besoins de chacun.",
  'trine': "Harmonie émotionnelle naturelle. Vous vous sentez en sécurité ensemble, capables de vous montrer vulnérables. Cette connexion lunaire est un trésor pour une relation durable.",
  'quincunx': "Vos besoins émotionnels sont difficiles à concilier. Ce qui nourrit l'un peut épuiser l'autre. Il faudra beaucoup de communication et de compromis créatifs.",
  'opposite': "Vos natures émotionnelles sont complémentaires — ce qui manque à l'un, l'autre l'a. Cela peut créer un équilibre magnifique ou une frustration mutuelle selon votre maturité."
};

// ============================================
// CALCUL DE COMPATIBILITÉ
// ============================================

export function calculateCompatibility(
  chart1: NatalChart,
  chart2: NatalChart,
  name1: string,
  name2: string
): CompatibilityResult {
  
  // === ANALYSE ÉLÉMENTAIRE ===
  const element1 = SIGN_ELEMENTS[chart1.sun.sign];
  const element2 = SIGN_ELEMENTS[chart2.sun.sign];
  const baseCompatibility = ELEMENT_COMPATIBILITY[`${element1}-${element2}`];
  
  // === ANALYSE SOLEIL-SOLEIL ===
  const sunRelation = getSignRelation(chart1.sun.sign, chart2.sun.sign);
  const sunScore = getSignRelationScore(sunRelation);
  const sunAnalysis = SUN_SUN_ANALYSES[sunRelation];
  
  // === ANALYSE LUNE-LUNE ===
  const moonRelation = getSignRelation(chart1.moon.sign, chart2.moon.sign);
  const moonScore = getSignRelationScore(moonRelation);
  const moonAnalysis = MOON_MOON_ANALYSES[moonRelation];
  
  // === ANALYSE VÉNUS-MARS (CHIMIE) ===
  const venusElement1 = SIGN_ELEMENTS[chart1.planets.Venus.sign];
  const marsElement2 = SIGN_ELEMENTS[chart2.planets.Mars.sign];
  const venusElement2 = SIGN_ELEMENTS[chart2.planets.Venus.sign];
  const marsElement1 = SIGN_ELEMENTS[chart1.planets.Mars.sign];
  
  const chemistry1 = ELEMENT_COMPATIBILITY[`${venusElement1}-${marsElement2}`];
  const chemistry2 = ELEMENT_COMPATIBILITY[`${venusElement2}-${marsElement1}`];
  const chemistryScore = Math.round((chemistry1 + chemistry2) / 2);
  
  // === ANALYSE MERCURE-MERCURE (COMMUNICATION) ===
  const mercuryRelation = getSignRelation(chart1.planets.Mercury.sign, chart2.planets.Mercury.sign);
  const communicationScore = getSignRelationScore(mercuryRelation);
  
  // === ANALYSE ASCENDANT-ASCENDANT ===
  const risingRelation = getSignRelation(chart1.rising.sign, chart2.rising.sign);
  const risingScore = getSignRelationScore(risingRelation);
  
  // === ANALYSE SATURNE (LONG TERME) ===
  const saturn1Element = SIGN_ELEMENTS[chart1.planets.Saturn.sign];
  const saturn2Element = SIGN_ELEMENTS[chart2.planets.Saturn.sign];
  const saturnCompatibility = ELEMENT_COMPATIBILITY[`${saturn1Element}-${saturn2Element}`];
  const longTermScore = Math.round((saturnCompatibility + sunScore + moonScore) / 3);
  
  // === CALCUL DU SCORE GLOBAL ===
  const overallScore = Math.round(
    (sunScore * 0.25) +
    (moonScore * 0.25) +
    (chemistryScore * 0.20) +
    (communicationScore * 0.15) +
    (longTermScore * 0.15)
  );
  
  // === DÉTERMINER LA CATÉGORIE ===
  let category: CompatibilityResult['category'];
  if (overallScore >= 85) category = 'soulmate';
  else if (overallScore >= 70) category = 'compatible';
  else if (overallScore >= 55) category = 'growth';
  else category = 'challenging';
  
  // === GÉNÉRER LE VERDICT ===
  const verdicts = {
    soulmate: `${name1} et ${name2}, vous avez une connexion rare et profonde. Les étoiles sourient à votre union.`,
    compatible: `${name1} et ${name2}, vous avez de solides bases pour une relation harmonieuse. Avec de la conscience, c'est prometteur.`,
    growth: `${name1} et ${name2}, votre relation sera une source de croissance mutuelle. Les défis vous feront grandir — si vous les acceptez.`,
    challenging: `${name1} et ${name2}, votre connexion demande du travail. Ce n'est pas impossible, mais il faudra de la patience et de la maturité.`
  };
  
  // === FORCES ET DÉFIS ===
  const strengths: string[] = [];
  const challenges: string[] = [];
  
  if (sunScore >= 75) strengths.push("Compréhension mutuelle de vos identités profondes");
  else if (sunScore < 55) challenges.push("Vos natures fondamentales peuvent entrer en friction");
  
  if (moonScore >= 75) strengths.push("Connexion émotionnelle naturelle et sécurisante");
  else if (moonScore < 55) challenges.push("Vos besoins émotionnels sont difficiles à harmoniser");
  
  if (chemistryScore >= 75) strengths.push("Attraction physique et chimie indéniables");
  else if (chemistryScore < 55) challenges.push("La passion peut demander un effort conscient");
  
  if (communicationScore >= 75) strengths.push("Communication fluide et compréhension intellectuelle");
  else if (communicationScore < 55) challenges.push("Malentendus possibles dans la communication");
  
  if (longTermScore >= 75) strengths.push("Bases solides pour une relation durable");
  else if (longTermScore < 55) challenges.push("La construction à long terme demandera des efforts");
  
  // Élément dominant partagé
  if (element1 === element2) {
    strengths.push(`Vous partagez l'élément ${element1 === 'Fire' ? 'Feu' : element1 === 'Earth' ? 'Terre' : element1 === 'Air' ? 'Air' : 'Eau'} — compréhension instinctive`);
  }
  
  // === CONSEIL PERSONNALISÉ ===
  let advice: string;
  if (category === 'soulmate') {
    advice = "Votre connexion est exceptionnelle. Le défi sera de ne pas prendre cette facilité pour acquise. Continuez à cultiver la curiosité et le respect mutuel.";
  } else if (category === 'compatible') {
    advice = "Vous avez les ingrédients d'une belle relation. Focalisez-vous sur la communication honnête et la célébration de vos points communs.";
  } else if (category === 'growth') {
    advice = "Cette relation vous transformera tous les deux — si vous êtes prêts. Voyez les frictions comme des opportunités de comprendre l'autre plus profondément.";
  } else {
    advice = "Votre relation sera un défi. Si vous choisissez de vous y engager, il faudra beaucoup de patience, de communication, et une volonté mutuelle de grandir.";
  }
  
  return {
    overallScore,
    overallVerdict: verdicts[category],
    category,
    
    chemistry: {
      score: chemistryScore,
      description: chemistryScore >= 75 ? "🔥 Attraction puissante" : chemistryScore >= 55 ? "✨ Chimie présente" : "💫 Connexion subtile",
      details: generateChemistryDetails(chart1, chart2, chemistryScore)
    },
    
    emotional: {
      score: moonScore,
      description: moonScore >= 75 ? "💗 Connexion profonde" : moonScore >= 55 ? "💙 Compréhension possible" : "💜 Travail nécessaire",
      details: generateEmotionalDetails(chart1, chart2, moonScore)
    },
    
    communication: {
      score: communicationScore,
      description: communicationScore >= 75 ? "💬 Dialogue fluide" : communicationScore >= 55 ? "🗣️ Échanges constructifs" : "📝 Adaptation requise",
      details: generateCommunicationDetails(chart1, chart2, communicationScore)
    },
    
    values: {
      score: Math.round((sunScore + saturnCompatibility) / 2),
      description: sunScore >= 70 ? "🎯 Valeurs alignées" : sunScore >= 55 ? "🤝 Terrain d'entente" : "⚖️ Compromis nécessaires",
      details: generateValuesDetails(chart1, chart2, sunScore)
    },
    
    longTerm: {
      score: longTermScore,
      description: longTermScore >= 75 ? "🏠 Durabilité forte" : longTermScore >= 55 ? "🌱 Potentiel de croissance" : "🔧 Construction progressive",
      details: generateLongTermDetails(chart1, chart2, longTermScore)
    },
    
    strengths: strengths.length > 0 ? strengths : ["Toute relation peut fleurir avec de la conscience et de l'effort"],
    challenges: challenges.length > 0 ? challenges : ["Pas de défi majeur identifié — restez attentifs quand même"],
    advice,
    
    sunSunAnalysis: sunAnalysis,
    moonMoonAnalysis: moonAnalysis,
    venusMarsAnalysis: generateVenusMarsAnalysis(chart1, chart2),
    risingRisingAnalysis: generateRisingAnalysis(chart1, chart2)
  };
}

// ============================================
// GÉNÉRATEURS DE DÉTAILS
// ============================================

function generateChemistryDetails(chart1: NatalChart, chart2: NatalChart, score: number): string {
  const venus1 = chart1.planets.Venus.sign;
  const mars1 = chart1.planets.Mars.sign;
  const venus2 = chart2.planets.Venus.sign;
  const mars2 = chart2.planets.Mars.sign;
  
  if (score >= 75) {
    return `L'attraction entre vous est naturelle. Ta Vénus en ${venus1} résonne avec son Mars en ${mars2}, créant une attirance magnétique. De même, sa Vénus en ${venus2} trouve un écho dans ton Mars en ${mars1}.`;
  } else if (score >= 55) {
    return `La chimie existe mais n'est pas immédiate. Elle se développera avec le temps et la connexion émotionnelle. Ta Vénus en ${venus1} et son Mars en ${mars2} ont des langages légèrement différents.`;
  } else {
    return `L'attraction physique n'est pas votre point fort. Cela ne signifie pas qu'elle n'existe pas, mais elle peut demander plus de connexion émotionnelle et intellectuelle d'abord.`;
  }
}

function generateEmotionalDetails(chart1: NatalChart, chart2: NatalChart, score: number): string {
  const moon1 = chart1.moon.sign;
  const moon2 = chart2.moon.sign;
  
  if (score >= 75) {
    return `Vos Lunes en ${moon1} et ${moon2} créent un espace de sécurité émotionnelle naturel. Vous pouvez être vulnérables ensemble sans crainte.`;
  } else if (score >= 55) {
    return `Vos besoins émotionnels (${moon1} et ${moon2}) ne sont pas identiques mais peuvent coexister avec de la compréhension mutuelle.`;
  } else {
    return `Vos Lunes en ${moon1} et ${moon2} parlent des langages émotionnels différents. Il faudra apprendre à traduire vos besoins l'un pour l'autre.`;
  }
}

function generateCommunicationDetails(chart1: NatalChart, chart2: NatalChart, score: number): string {
  const mercury1 = chart1.planets.Mercury.sign;
  const mercury2 = chart2.planets.Mercury.sign;
  
  if (score >= 75) {
    return `Vos Mercure en ${mercury1} et ${mercury2} s'entendent naturellement. Les conversations coulent, la compréhension est rapide.`;
  } else if (score >= 55) {
    return `La communication (${mercury1} et ${mercury2}) demande un peu d'adaptation mais reste constructive.`;
  } else {
    return `Vos styles de communication (${mercury1} et ${mercury2}) sont différents. Soyez explicites et patients dans vos échanges.`;
  }
}

function generateValuesDetails(chart1: NatalChart, chart2: NatalChart, score: number): string {
  if (score >= 70) {
    return "Vos valeurs fondamentales et votre direction de vie s'alignent naturellement.";
  } else if (score >= 55) {
    return "Certaines valeurs divergent mais vous pouvez trouver un terrain d'entente.";
  } else {
    return "Vos valeurs et priorités de vie peuvent entrer en conflit. La négociation sera importante.";
  }
}

function generateLongTermDetails(chart1: NatalChart, chart2: NatalChart, score: number): string {
  if (score >= 75) {
    return "Vous avez les ingrédients pour construire quelque chose de durable. La stabilité est naturelle.";
  } else if (score >= 55) {
    return "Le long terme est possible avec un engagement conscient des deux côtés.";
  } else {
    return "La construction à long terme demandera des efforts constants et une volonté mutuelle de s'adapter.";
  }
}

function generateVenusMarsAnalysis(chart1: NatalChart, chart2: NatalChart): string {
  const venus1 = chart1.planets.Venus.sign;
  const mars2 = chart2.planets.Mars.sign;
  const venus2 = chart2.planets.Venus.sign;
  const mars1 = chart1.planets.Mars.sign;
  
  const el1 = SIGN_ELEMENTS[venus1];
  const el2 = SIGN_ELEMENTS[mars2];
  
  if (el1 === el2 || (el1 === 'Fire' && el2 === 'Air') || (el1 === 'Air' && el2 === 'Fire') ||
      (el1 === 'Earth' && el2 === 'Water') || (el1 === 'Water' && el2 === 'Earth')) {
    return `Ta façon d'aimer (Vénus en ${venus1}) et sa façon de désirer (Mars en ${mars2}) sont compatibles. L'attraction est naturelle et la danse romantique facile. De même, sa Vénus en ${venus2} trouve un écho favorable dans ton Mars en ${mars1}.`;
  } else {
    return `Ta Vénus en ${venus1} et son Mars en ${mars2} ont des langages différents. Cela peut créer de la tension mais aussi de l'intrigue — l'inconnu attire. Avec de la communication, vous pouvez apprendre le langage de l'autre.`;
  }
}

function generateRisingAnalysis(chart1: NatalChart, chart2: NatalChart): string {
  const rising1 = chart1.rising.sign;
  const rising2 = chart2.rising.sign;
  const relation = getSignRelation(rising1, rising2);
  
  if (relation === 'same' || relation === 'trine' || relation === 'sextile') {
    return `Vos Ascendants en ${rising1} et ${rising2} créent une première impression mutuelle positive. Vous vous sentez à l'aise ensemble dès le départ, vous comprenez instinctivement l'approche de l'autre face à la vie.`;
  } else if (relation === 'opposite') {
    return `Vos Ascendants en ${rising1} et ${rising2} sont opposés — ce qui crée une fascination immédiate. Vous voyez en l'autre ce qui vous manque, ce qui peut être très attirant mais aussi source de projection.`;
  } else {
    return `Vos Ascendants en ${rising1} et ${rising2} abordent la vie différemment. La première impression peut être déroutante, mais ne vous fiez pas qu'à elle — la vraie connexion vient avec le temps.`;
  }
}

// ============================================
// GESTION DES PROFILS PARTENAIRES
// ============================================

export function savePartnerProfile(profile: PartnerProfile): void {
  const profiles = getPartnerProfiles();
  const existingIndex = profiles.findIndex(p => p.id === profile.id);
  
  if (existingIndex >= 0) {
    profiles[existingIndex] = profile;
  } else {
    profiles.push(profile);
  }
  
  localStorage.setItem('aurea_partner_profiles', JSON.stringify(profiles));
}

export function getPartnerProfiles(): PartnerProfile[] {
  const data = localStorage.getItem('aurea_partner_profiles');
  if (!data) return [];
  
  const profiles = JSON.parse(data);
  return profiles.map((p: PartnerProfile) => ({
    ...p,
    birthDate: new Date(p.birthDate),
    addedAt: new Date(p.addedAt)
  }));
}

export function deletePartnerProfile(id: string): void {
  const profiles = getPartnerProfiles().filter(p => p.id !== id);
  localStorage.setItem('aurea_partner_profiles', JSON.stringify(profiles));
}

export function generatePartnerId(): string {
  return `partner_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
