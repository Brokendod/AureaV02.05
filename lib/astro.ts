// ============================================
// AUREA - MOTEUR ASTROLOGIQUE COMPLET
// ============================================
// Calculs précis pour thème natal personnalisé
// ============================================

// ============================================
// TYPES & CONSTANTS
// ============================================

export const ZODIAC_SIGNS = [
  'Aries', 'Taurus', 'Gemini', 'Cancer',
  'Leo', 'Virgo', 'Libra', 'Scorpio',
  'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
] as const;

export type ZodiacSign = typeof ZODIAC_SIGNS[number];

export const ZODIAC_SYMBOLS: Record<ZodiacSign, string> = {
  'Aries': '♈', 'Taurus': '♉', 'Gemini': '♊', 'Cancer': '♋',
  'Leo': '♌', 'Virgo': '♍', 'Libra': '♎', 'Scorpio': '♏',
  'Sagittarius': '♐', 'Capricorn': '♑', 'Aquarius': '♒', 'Pisces': '♓',
};

export const ZODIAC_ELEMENTS: Record<ZodiacSign, 'Fire' | 'Earth' | 'Air' | 'Water'> = {
  'Aries': 'Fire', 'Taurus': 'Earth', 'Gemini': 'Air', 'Cancer': 'Water',
  'Leo': 'Fire', 'Virgo': 'Earth', 'Libra': 'Air', 'Scorpio': 'Water',
  'Sagittarius': 'Fire', 'Capricorn': 'Earth', 'Aquarius': 'Air', 'Pisces': 'Water',
};

export const ZODIAC_MODALITIES: Record<ZodiacSign, 'Cardinal' | 'Fixed' | 'Mutable'> = {
  'Aries': 'Cardinal', 'Taurus': 'Fixed', 'Gemini': 'Mutable', 'Cancer': 'Cardinal',
  'Leo': 'Fixed', 'Virgo': 'Mutable', 'Libra': 'Cardinal', 'Scorpio': 'Fixed',
  'Sagittarius': 'Mutable', 'Capricorn': 'Cardinal', 'Aquarius': 'Fixed', 'Pisces': 'Mutable',
};

export const PLANETS = [
  'Sun', 'Moon', 'Mercury', 'Venus', 'Mars',
  'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'
] as const;

export type Planet = typeof PLANETS[number];

export const PLANET_SYMBOLS: Record<Planet, string> = {
  'Sun': '☉', 'Moon': '☽', 'Mercury': '☿', 'Venus': '♀', 'Mars': '♂',
  'Jupiter': '♃', 'Saturn': '♄', 'Uranus': '♅', 'Neptune': '♆', 'Pluto': '♇',
};

export const HOUSES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;
export type House = typeof HOUSES[number];

export const HOUSE_MEANINGS: Record<House, { title: string; description: string }> = {
  1: { title: 'Maison de Soi', description: 'Identité, apparence, première impression' },
  2: { title: 'Maison des Ressources', description: 'Argent, possessions, valeurs personnelles' },
  3: { title: 'Maison de la Communication', description: 'Communication, pensée, courts trajets' },
  4: { title: 'Maison du Foyer', description: 'Famille, racines, maison, vie privée' },
  5: { title: 'Maison de la Créativité', description: 'Créativité, romance, enfants, plaisirs' },
  6: { title: 'Maison du Service', description: 'Santé, travail quotidien, routines' },
  7: { title: 'Maison des Partenariats', description: 'Mariage, partenariats, contrats' },
  8: { title: 'Maison de la Transformation', description: 'Transformation, ressources partagées, mystères' },
  9: { title: 'Maison de l\'Expansion', description: 'Philosophie, voyages, études supérieures' },
  10: { title: 'Maison de la Carrière', description: 'Carrière, réputation, statut social' },
  11: { title: 'Maison des Amitiés', description: 'Amis, groupes, espoirs, projets' },
  12: { title: 'Maison de l\'Inconscient', description: 'Inconscient, secrets, spiritualité' },
};

// ============================================
// PLANETARY MEANINGS
// ============================================

export const PLANET_MEANINGS: Record<Planet, {
  name: string;
  symbol: string;
  rules: string;
  keywords: string[];
  question: string;
  governs: string;
}> = {
  'Sun': {
    name: 'Soleil',
    symbol: '☉',
    rules: 'Identité fondamentale',
    keywords: ['ego', 'vitalité', 'essence', 'père', 'autorité'],
    question: 'Qui suis-je vraiment ?',
    governs: 'Votre identité centrale et ce qui vous fait briller'
  },
  'Moon': {
    name: 'Lune',
    symbol: '☽',
    rules: 'Monde émotionnel',
    keywords: ['émotions', 'instinct', 'mère', 'besoins', 'confort'],
    question: 'De quoi ai-je besoin pour me sentir en sécurité ?',
    governs: 'Vos émotions profondes et vos besoins fondamentaux'
  },
  'Mercury': {
    name: 'Mercure',
    symbol: '☿',
    rules: 'Mental et communication',
    keywords: ['pensée', 'parole', 'apprentissage', 'logique', 'curiosité'],
    question: 'Comment je pense et communique ?',
    governs: 'Votre façon de penser et de communiquer'
  },
  'Venus': {
    name: 'Vénus',
    symbol: '♀',
    rules: 'Amour et valeurs',
    keywords: ['amour', 'beauté', 'argent', 'plaisir', 'harmonie'],
    question: 'Qu\'est-ce que j\'aime et valorise ?',
    governs: 'Vos relations amoureuses et vos valeurs'
  },
  'Mars': {
    name: 'Mars',
    symbol: '♂',
    rules: 'Action et désir',
    keywords: ['énergie', 'action', 'colère', 'passion', 'courage'],
    question: 'Comment je poursuis ce que je veux ?',
    governs: 'Votre énergie et votre façon d\'agir'
  },
  'Jupiter': {
    name: 'Jupiter',
    symbol: '♃',
    rules: 'Expansion et chance',
    keywords: ['croissance', 'optimisme', 'chance', 'sagesse', 'excès'],
    question: 'Où puis-je m\'épanouir ?',
    governs: 'Vos opportunités et votre croissance'
  },
  'Saturn': {
    name: 'Saturne',
    symbol: '♄',
    rules: 'Structure et discipline',
    keywords: ['limites', 'responsabilité', 'temps', 'karma', 'maturité'],
    question: 'Où dois-je travailler dur ?',
    governs: 'Vos défis et votre chemin de maturation'
  },
  'Uranus': {
    name: 'Uranus',
    symbol: '♅',
    rules: 'Innovation et rébellion',
    keywords: ['changement', 'originalité', 'liberté', 'révolution', 'technologie'],
    question: 'Où suis-je unique et rebelle ?',
    governs: 'Votre originalité et votre besoin de liberté'
  },
  'Neptune': {
    name: 'Neptune',
    symbol: '♆',
    rules: 'Spiritualité et illusion',
    keywords: ['rêves', 'intuition', 'art', 'illusion', 'transcendance'],
    question: 'Où je transcende la réalité ?',
    governs: 'Votre spiritualité et votre imagination'
  },
  'Pluto': {
    name: 'Pluton',
    symbol: '♇',
    rules: 'Transformation et pouvoir',
    keywords: ['transformation', 'pouvoir', 'mort/renaissance', 'intensité', 'secrets'],
    question: 'Où je me transforme profondément ?',
    governs: 'Vos transformations profondes et votre pouvoir personnel'
  }
};

// ============================================
// SIGN DESCRIPTIONS
// ============================================

export const SIGN_DESCRIPTIONS: Record<ZodiacSign, {
  name: string;
  nameFr: string;
  element: string;
  modality: string;
  ruler: Planet;
  short: string;
  personality: string;
  strengths: string[];
  challenges: string[];
  compatibleSigns: ZodiacSign[];
}> = {
  'Aries': {
    name: 'Aries', nameFr: 'Bélier', element: 'Feu', modality: 'Cardinal', ruler: 'Mars',
    short: 'Audacieux, énergique, pionnier',
    personality: 'Le Bélier est le premier signe, incarnant l\'énergie brute du commencement.',
    strengths: ['Courageux', 'Déterminé', 'Confiant', 'Enthousiaste'],
    challenges: ['Impatience', 'Impulsivité', 'Agressivité'],
    compatibleSigns: ['Leo', 'Sagittarius', 'Gemini', 'Aquarius']
  },
  'Taurus': {
    name: 'Taurus', nameFr: 'Taureau', element: 'Terre', modality: 'Fixe', ruler: 'Venus',
    short: 'Stable, sensuel, déterminé',
    personality: 'Le Taureau représente la stabilité et l\'ancrage.',
    strengths: ['Fiable', 'Patient', 'Pratique', 'Dévoué'],
    challenges: ['Têtu', 'Possessif', 'Résistant au changement'],
    compatibleSigns: ['Virgo', 'Capricorn', 'Cancer', 'Pisces']
  },
  'Gemini': {
    name: 'Gemini', nameFr: 'Gémeaux', element: 'Air', modality: 'Mutable', ruler: 'Mercury',
    short: 'Curieux, adaptable, communicatif',
    personality: 'Les Gémeaux sont le signe de la dualité et de la communication.',
    strengths: ['Adaptable', 'Curieux', 'Éloquent', 'Vif d\'esprit'],
    challenges: ['Inconstant', 'Nerveux', 'Superficiel'],
    compatibleSigns: ['Libra', 'Aquarius', 'Aries', 'Leo']
  },
  'Cancer': {
    name: 'Cancer', nameFr: 'Cancer', element: 'Eau', modality: 'Cardinal', ruler: 'Moon',
    short: 'Protecteur, intuitif, émotionnel',
    personality: 'Le Cancer est le gardien du zodiaque.',
    strengths: ['Intuitif', 'Loyal', 'Protecteur', 'Empathique'],
    challenges: ['Lunatique', 'Susceptible', 'Rancunier'],
    compatibleSigns: ['Scorpio', 'Pisces', 'Taurus', 'Virgo']
  },
  'Leo': {
    name: 'Leo', nameFr: 'Lion', element: 'Feu', modality: 'Fixe', ruler: 'Sun',
    short: 'Charismatique, créatif, généreux',
    personality: 'Le Lion rayonne naturellement.',
    strengths: ['Créatif', 'Généreux', 'Charismatique', 'Chaleureux'],
    challenges: ['Arrogant', 'Dramatique', 'Dominant'],
    compatibleSigns: ['Aries', 'Sagittarius', 'Gemini', 'Libra']
  },
  'Virgo': {
    name: 'Virgo', nameFr: 'Vierge', element: 'Terre', modality: 'Mutable', ruler: 'Mercury',
    short: 'Analytique, pratique, perfectionniste',
    personality: 'La Vierge est le signe de l\'analyse et du service.',
    strengths: ['Analytique', 'Travailleur', 'Pratique', 'Fiable'],
    challenges: ['Critique', 'Anxieux', 'Perfectionniste'],
    compatibleSigns: ['Taurus', 'Capricorn', 'Cancer', 'Scorpio']
  },
  'Libra': {
    name: 'Libra', nameFr: 'Balance', element: 'Air', modality: 'Cardinal', ruler: 'Venus',
    short: 'Diplomatique, équilibré, esthète',
    personality: 'La Balance cherche l\'harmonie en toutes choses.',
    strengths: ['Diplomatique', 'Équilibré', 'Social', 'Juste'],
    challenges: ['Indécis', 'Évite les conflits', 'Dépendant'],
    compatibleSigns: ['Gemini', 'Aquarius', 'Leo', 'Sagittarius']
  },
  'Scorpio': {
    name: 'Scorpio', nameFr: 'Scorpion', element: 'Eau', modality: 'Fixe', ruler: 'Pluto',
    short: 'Intense, passionné, transformateur',
    personality: 'Le Scorpion plonge dans les profondeurs.',
    strengths: ['Déterminé', 'Courageux', 'Loyal', 'Perspicace'],
    challenges: ['Jaloux', 'Rancunier', 'Manipulateur'],
    compatibleSigns: ['Cancer', 'Pisces', 'Virgo', 'Capricorn']
  },
  'Sagittarius': {
    name: 'Sagittarius', nameFr: 'Sagittaire', element: 'Feu', modality: 'Mutable', ruler: 'Jupiter',
    short: 'Aventurier, optimiste, philosophe',
    personality: 'Le Sagittaire est l\'éternel explorateur.',
    strengths: ['Optimiste', 'Aventurier', 'Honnête', 'Philosophe'],
    challenges: ['Impatient', 'Tactless', 'Irresponsable'],
    compatibleSigns: ['Aries', 'Leo', 'Libra', 'Aquarius']
  },
  'Capricorn': {
    name: 'Capricorn', nameFr: 'Capricorne', element: 'Terre', modality: 'Cardinal', ruler: 'Saturn',
    short: 'Ambitieux, discipliné, pragmatique',
    personality: 'Le Capricorne gravit la montagne.',
    strengths: ['Responsable', 'Discipliné', 'Ambitieux', 'Pratique'],
    challenges: ['Pessimiste', 'Rigide', 'Workaholic'],
    compatibleSigns: ['Taurus', 'Virgo', 'Scorpio', 'Pisces']
  },
  'Aquarius': {
    name: 'Aquarius', nameFr: 'Verseau', element: 'Air', modality: 'Fixe', ruler: 'Uranus',
    short: 'Innovateur, indépendant, humanitaire',
    personality: 'Le Verseau marche à son propre rythme.',
    strengths: ['Original', 'Indépendant', 'Humanitaire', 'Inventif'],
    challenges: ['Détaché', 'Imprévisible', 'Extrémiste'],
    compatibleSigns: ['Gemini', 'Libra', 'Aries', 'Sagittarius']
  },
  'Pisces': {
    name: 'Pisces', nameFr: 'Poissons', element: 'Eau', modality: 'Mutable', ruler: 'Neptune',
    short: 'Empathique, artistique, spirituel',
    personality: 'Les Poissons naviguent entre les mondes.',
    strengths: ['Empathique', 'Artistique', 'Intuitif', 'Sage'],
    challenges: ['Évasif', 'Confus', 'Idéaliste'],
    compatibleSigns: ['Cancer', 'Scorpio', 'Taurus', 'Capricorn']
  },
};

// ============================================
// ÉPHÉMÉRIDES (1940-2030)
// ============================================

interface SignPeriod {
  start: string;
  end: string;
  sign: ZodiacSign;
}

const JUPITER_SIGNS: SignPeriod[] = [
  { start: '1940-01-01', end: '1941-05-26', sign: 'Taurus' },
  { start: '1941-05-26', end: '1942-06-10', sign: 'Gemini' },
  { start: '1942-06-10', end: '1943-06-30', sign: 'Cancer' },
  { start: '1943-06-30', end: '1944-07-26', sign: 'Leo' },
  { start: '1944-07-26', end: '1945-08-25', sign: 'Virgo' },
  { start: '1945-08-25', end: '1946-09-25', sign: 'Libra' },
  { start: '1946-09-25', end: '1947-10-24', sign: 'Scorpio' },
  { start: '1947-10-24', end: '1948-11-15', sign: 'Sagittarius' },
  { start: '1948-11-15', end: '1949-12-01', sign: 'Capricorn' },
  { start: '1949-12-01', end: '1951-04-21', sign: 'Aquarius' },
  { start: '1951-04-21', end: '1952-04-28', sign: 'Aries' },
  { start: '1952-04-28', end: '1953-05-09', sign: 'Taurus' },
  { start: '1953-05-09', end: '1954-05-24', sign: 'Gemini' },
  { start: '1954-05-24', end: '1955-06-13', sign: 'Cancer' },
  { start: '1955-06-13', end: '1956-07-07', sign: 'Leo' },
  { start: '1956-07-07', end: '1957-08-07', sign: 'Virgo' },
  { start: '1957-08-07', end: '1958-09-07', sign: 'Libra' },
  { start: '1958-09-07', end: '1959-10-05', sign: 'Scorpio' },
  { start: '1959-10-05', end: '1960-10-26', sign: 'Sagittarius' },
  { start: '1960-10-26', end: '1961-11-04', sign: 'Capricorn' },
  { start: '1961-11-04', end: '1962-03-25', sign: 'Aquarius' },
  { start: '1962-03-25', end: '1963-04-04', sign: 'Pisces' },
  { start: '1963-04-04', end: '1964-04-12', sign: 'Aries' },
  { start: '1964-04-12', end: '1965-04-22', sign: 'Taurus' },
  { start: '1965-04-22', end: '1966-09-27', sign: 'Gemini' },
  { start: '1966-09-27', end: '1968-06-15', sign: 'Leo' },
  { start: '1968-06-15', end: '1969-07-15', sign: 'Virgo' },
  { start: '1969-07-15', end: '1970-08-15', sign: 'Libra' },
  { start: '1970-08-15', end: '1971-09-11', sign: 'Scorpio' },
  { start: '1971-09-11', end: '1972-09-25', sign: 'Sagittarius' },
  { start: '1972-09-25', end: '1973-02-23', sign: 'Capricorn' },
  { start: '1973-02-23', end: '1974-03-08', sign: 'Aquarius' },
  { start: '1974-03-08', end: '1975-03-18', sign: 'Pisces' },
  { start: '1975-03-18', end: '1976-03-26', sign: 'Aries' },
  { start: '1976-03-26', end: '1977-04-03', sign: 'Taurus' },
  { start: '1977-04-03', end: '1978-04-12', sign: 'Gemini' },
  { start: '1978-04-12', end: '1979-04-20', sign: 'Cancer' },
  { start: '1979-04-20', end: '1980-10-27', sign: 'Leo' },
  { start: '1980-10-27', end: '1981-11-27', sign: 'Libra' },
  { start: '1981-11-27', end: '1982-12-26', sign: 'Scorpio' },
  { start: '1982-12-26', end: '1984-01-19', sign: 'Sagittarius' },
  { start: '1984-01-19', end: '1985-02-06', sign: 'Capricorn' },
  { start: '1985-02-06', end: '1986-02-20', sign: 'Aquarius' },
  { start: '1986-02-20', end: '1987-03-02', sign: 'Pisces' },
  { start: '1987-03-02', end: '1988-03-08', sign: 'Aries' },
  { start: '1988-03-08', end: '1989-03-11', sign: 'Taurus' },
  { start: '1989-03-11', end: '1990-08-18', sign: 'Gemini' },
  { start: '1990-08-18', end: '1991-09-12', sign: 'Leo' },
  { start: '1991-09-12', end: '1992-10-10', sign: 'Virgo' },
  { start: '1992-10-10', end: '1993-11-10', sign: 'Libra' },
  { start: '1993-11-10', end: '1994-12-09', sign: 'Scorpio' },
  { start: '1994-12-09', end: '1996-01-03', sign: 'Sagittarius' },
  { start: '1996-01-03', end: '1997-01-21', sign: 'Capricorn' },
  { start: '1997-01-21', end: '1998-02-04', sign: 'Aquarius' },
  { start: '1998-02-04', end: '1999-02-13', sign: 'Pisces' },
  { start: '1999-02-13', end: '2000-06-30', sign: 'Aries' },
  { start: '2000-06-30', end: '2001-07-13', sign: 'Gemini' },
  { start: '2001-07-13', end: '2002-08-01', sign: 'Cancer' },
  { start: '2002-08-01', end: '2003-08-27', sign: 'Leo' },
  { start: '2003-08-27', end: '2004-09-25', sign: 'Virgo' },
  { start: '2004-09-25', end: '2005-10-26', sign: 'Libra' },
  { start: '2005-10-26', end: '2006-11-24', sign: 'Scorpio' },
  { start: '2006-11-24', end: '2007-12-18', sign: 'Sagittarius' },
  { start: '2007-12-18', end: '2009-01-05', sign: 'Capricorn' },
  { start: '2009-01-05', end: '2010-01-18', sign: 'Aquarius' },
  { start: '2010-01-18', end: '2011-01-22', sign: 'Pisces' },
  { start: '2011-01-22', end: '2012-06-11', sign: 'Taurus' },
  { start: '2012-06-11', end: '2013-06-26', sign: 'Gemini' },
  { start: '2013-06-26', end: '2014-07-16', sign: 'Cancer' },
  { start: '2014-07-16', end: '2015-08-11', sign: 'Leo' },
  { start: '2015-08-11', end: '2016-09-09', sign: 'Virgo' },
  { start: '2016-09-09', end: '2017-10-10', sign: 'Libra' },
  { start: '2017-10-10', end: '2018-11-08', sign: 'Scorpio' },
  { start: '2018-11-08', end: '2019-12-02', sign: 'Sagittarius' },
  { start: '2019-12-02', end: '2020-12-19', sign: 'Capricorn' },
  { start: '2020-12-19', end: '2021-12-29', sign: 'Aquarius' },
  { start: '2021-12-29', end: '2022-12-20', sign: 'Pisces' },
  { start: '2022-12-20', end: '2023-05-16', sign: 'Aries' },
  { start: '2023-05-16', end: '2024-05-25', sign: 'Taurus' },
  { start: '2024-05-25', end: '2025-06-09', sign: 'Gemini' },
  { start: '2025-06-09', end: '2026-06-30', sign: 'Cancer' },
  { start: '2026-06-30', end: '2030-12-31', sign: 'Leo' },
];

const SATURN_SIGNS: SignPeriod[] = [
  { start: '1940-01-01', end: '1942-05-08', sign: 'Taurus' },
  { start: '1942-05-08', end: '1944-06-20', sign: 'Gemini' },
  { start: '1944-06-20', end: '1946-08-02', sign: 'Cancer' },
  { start: '1946-08-02', end: '1948-09-19', sign: 'Leo' },
  { start: '1948-09-19', end: '1950-11-20', sign: 'Virgo' },
  { start: '1950-11-20', end: '1953-10-22', sign: 'Libra' },
  { start: '1953-10-22', end: '1956-01-12', sign: 'Scorpio' },
  { start: '1956-01-12', end: '1959-01-05', sign: 'Sagittarius' },
  { start: '1959-01-05', end: '1962-01-03', sign: 'Capricorn' },
  { start: '1962-01-03', end: '1964-12-16', sign: 'Aquarius' },
  { start: '1964-12-16', end: '1967-03-03', sign: 'Pisces' },
  { start: '1967-03-03', end: '1969-04-29', sign: 'Aries' },
  { start: '1969-04-29', end: '1971-06-18', sign: 'Taurus' },
  { start: '1971-06-18', end: '1973-08-01', sign: 'Gemini' },
  { start: '1973-08-01', end: '1976-09-17', sign: 'Cancer' },
  { start: '1976-09-17', end: '1977-11-17', sign: 'Leo' },
  { start: '1977-11-17', end: '1980-09-21', sign: 'Virgo' },
  { start: '1980-09-21', end: '1982-11-29', sign: 'Libra' },
  { start: '1982-11-29', end: '1985-11-17', sign: 'Scorpio' },
  { start: '1985-11-17', end: '1988-02-13', sign: 'Sagittarius' },
  { start: '1988-02-13', end: '1991-02-06', sign: 'Capricorn' },
  { start: '1991-02-06', end: '1994-01-28', sign: 'Aquarius' },
  { start: '1994-01-28', end: '1996-04-07', sign: 'Pisces' },
  { start: '1996-04-07', end: '1998-06-09', sign: 'Aries' },
  { start: '1998-06-09', end: '2000-08-10', sign: 'Taurus' },
  { start: '2000-08-10', end: '2003-06-04', sign: 'Gemini' },
  { start: '2003-06-04', end: '2005-07-16', sign: 'Cancer' },
  { start: '2005-07-16', end: '2007-09-02', sign: 'Leo' },
  { start: '2007-09-02', end: '2009-10-29', sign: 'Virgo' },
  { start: '2009-10-29', end: '2012-10-05', sign: 'Libra' },
  { start: '2012-10-05', end: '2014-12-23', sign: 'Scorpio' },
  { start: '2014-12-23', end: '2017-12-20', sign: 'Sagittarius' },
  { start: '2017-12-20', end: '2020-03-22', sign: 'Capricorn' },
  { start: '2020-03-22', end: '2023-03-07', sign: 'Aquarius' },
  { start: '2023-03-07', end: '2026-02-14', sign: 'Pisces' },
  { start: '2026-02-14', end: '2028-04-13', sign: 'Aries' },
  { start: '2028-04-13', end: '2030-12-31', sign: 'Taurus' },
];

const URANUS_SIGNS: SignPeriod[] = [
  { start: '1940-01-01', end: '1948-08-30', sign: 'Taurus' },
  { start: '1948-08-30', end: '1955-08-24', sign: 'Cancer' },
  { start: '1955-08-24', end: '1961-11-01', sign: 'Leo' },
  { start: '1961-11-01', end: '1968-09-28', sign: 'Virgo' },
  { start: '1968-09-28', end: '1974-11-21', sign: 'Libra' },
  { start: '1974-11-21', end: '1981-02-17', sign: 'Scorpio' },
  { start: '1981-02-17', end: '1988-02-15', sign: 'Sagittarius' },
  { start: '1988-02-15', end: '1995-04-01', sign: 'Capricorn' },
  { start: '1995-04-01', end: '2003-03-10', sign: 'Aquarius' },
  { start: '2003-03-10', end: '2010-05-28', sign: 'Pisces' },
  { start: '2010-05-28', end: '2018-05-15', sign: 'Aries' },
  { start: '2018-05-15', end: '2025-07-07', sign: 'Taurus' },
  { start: '2025-07-07', end: '2030-12-31', sign: 'Gemini' },
];

const NEPTUNE_SIGNS: SignPeriod[] = [
  { start: '1940-01-01', end: '1942-10-03', sign: 'Virgo' },
  { start: '1942-10-03', end: '1955-12-24', sign: 'Libra' },
  { start: '1955-12-24', end: '1970-01-04', sign: 'Scorpio' },
  { start: '1970-01-04', end: '1984-01-19', sign: 'Sagittarius' },
  { start: '1984-01-19', end: '1998-01-29', sign: 'Capricorn' },
  { start: '1998-01-29', end: '2011-04-04', sign: 'Aquarius' },
  { start: '2011-04-04', end: '2025-03-30', sign: 'Pisces' },
  { start: '2025-03-30', end: '2030-12-31', sign: 'Aries' },
];

const PLUTO_SIGNS: SignPeriod[] = [
  { start: '1940-01-01', end: '1956-10-20', sign: 'Leo' },
  { start: '1956-10-20', end: '1971-10-05', sign: 'Virgo' },
  { start: '1971-10-05', end: '1983-11-05', sign: 'Libra' },
  { start: '1983-11-05', end: '1995-01-17', sign: 'Scorpio' },
  { start: '1995-01-17', end: '2008-01-26', sign: 'Sagittarius' },
  { start: '2008-01-26', end: '2023-03-23', sign: 'Capricorn' },
  { start: '2023-03-23', end: '2030-12-31', sign: 'Aquarius' },
];

// ============================================
// CALCULATION FUNCTIONS
// ============================================

function toJulianDay(date: Date): number {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const hour = date.getUTCHours() + date.getUTCMinutes() / 60;

  let y = year, m = month;
  if (m <= 2) { y -= 1; m += 12; }

  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);

  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + hour / 24 + B - 1524.5;
}

function getLocalSiderealTime(date: Date, longitude: number): number {
  const JD = toJulianDay(date);
  const T = (JD - 2451545.0) / 36525;
  let GMST = 280.46061837 + 360.98564736629 * (JD - 2451545.0) + 0.000387933 * T * T;
  GMST = ((GMST % 360) + 360) % 360;
  let LST = GMST + longitude;
  return ((LST % 360) + 360) % 360;
}

function getSunLongitude(date: Date): number {
  const JD = toJulianDay(date);
  const T = (JD - 2451545.0) / 36525;
  const L0 = (280.46646 + 36000.76983 * T) % 360;
  const M = (357.52911 + 35999.05029 * T) % 360;
  const Mrad = M * Math.PI / 180;
  const C = (1.914602 - 0.004817 * T) * Math.sin(Mrad) + 0.019993 * Math.sin(2 * Mrad);
  let sunLong = L0 + C;
  return ((sunLong % 360) + 360) % 360;
}

function getMoonLongitude(date: Date): number {
  const JD = toJulianDay(date);
  const T = (JD - 2451545.0) / 36525;
  const Lp = (218.3164477 + 481267.88123421 * T) % 360;
  const D = (297.8501921 + 445267.1114034 * T) % 360;
  const M = (357.5291092 + 35999.0502909 * T) % 360;
  const Mp = (134.9633964 + 477198.8675055 * T) % 360;
  const F = (93.2720950 + 483202.0175233 * T) % 360;
  
  const Drad = D * Math.PI / 180;
  const Mrad = M * Math.PI / 180;
  const Mprad = Mp * Math.PI / 180;
  const Frad = F * Math.PI / 180;

  let moonLong = Lp + 6.289 * Math.sin(Mprad) + 1.274 * Math.sin(2 * Drad - Mprad) 
    + 0.658 * Math.sin(2 * Drad) + 0.214 * Math.sin(2 * Mprad) - 0.186 * Math.sin(Mrad);
  return ((moonLong % 360) + 360) % 360;
}

function getMercuryLongitude(date: Date): number {
  const JD = toJulianDay(date);
  const T = (JD - 2451545.0) / 36525;
  const L = (252.2509 + 149472.6746 * T) % 360;
  const M = (174.7948 + 149472.5153 * T) % 360;
  const C = 23.4400 * Math.sin(M * Math.PI / 180) + 2.9818 * Math.sin(2 * M * Math.PI / 180);
  return ((L + C) % 360 + 360) % 360;
}

function getVenusLongitude(date: Date): number {
  const JD = toJulianDay(date);
  const T = (JD - 2451545.0) / 36525;
  const L = (181.9798 + 58517.8156 * T) % 360;
  const M = (50.4161 + 58517.8039 * T) % 360;
  const C = 0.7758 * Math.sin(M * Math.PI / 180);
  return ((L + C) % 360 + 360) % 360;
}

function getMarsLongitude(date: Date): number {
  const JD = toJulianDay(date);
  const T = (JD - 2451545.0) / 36525;
  const L = (355.4330 + 19140.2993 * T) % 360;
  const M = (19.3730 + 19139.8585 * T) % 360;
  const C = 10.6912 * Math.sin(M * Math.PI / 180) + 0.6228 * Math.sin(2 * M * Math.PI / 180);
  return ((L + C) % 360 + 360) % 360;
}

function longitudeToSign(longitude: number): { sign: ZodiacSign; degree: number } {
  const normalized = ((longitude % 360) + 360) % 360;
  const signIndex = Math.floor(normalized / 30);
  const degree = normalized % 30;
  return { sign: ZODIAC_SIGNS[signIndex], degree: Math.floor(degree) };
}

function findSignFromPeriods(periods: SignPeriod[], dateStr: string): ZodiacSign {
  const targetDate = new Date(dateStr);
  for (const period of periods) {
    if (targetDate >= new Date(period.start) && targetDate < new Date(period.end)) {
      return period.sign;
    }
  }
  return periods[periods.length - 1].sign;
}

// ============================================
// API PRINCIPALE
// ============================================

export interface PlanetPosition {
  sign: ZodiacSign;
  degree: number;
  retrograde?: boolean;
}

export interface Aspect {
  planet1: Planet | 'Ascendant';
  planet2: Planet | 'Ascendant';
  type: 'conjunction' | 'opposition' | 'trine' | 'square' | 'sextile';
  orb: number;
}

export interface NatalChartData {
  sun: PlanetPosition;
  moon: PlanetPosition;
  rising: PlanetPosition;
  planets: Record<Planet, PlanetPosition>;
  houses: Record<House, { sign: ZodiacSign; degree: number }>;
  aspects: Aspect[];
  elements: { fire: number; earth: number; air: number; water: number };
  modalities: { cardinal: number; fixed: number; mutable: number };
  dominantElement: 'Fire' | 'Earth' | 'Air' | 'Water';
  dominantModality: 'Cardinal' | 'Fixed' | 'Mutable';
  dominantPlanet: Planet;
}

// Alias pour la compatibilité
export type NatalChart = NatalChartData;

export function getSunSign(birthDate: Date): ZodiacSign {
  return longitudeToSign(getSunLongitude(birthDate)).sign;
}

export function getMoonSign(birthDate: Date, birthTime: string): ZodiacSign {
  const [hours, minutes] = (birthTime || '12:00').split(':').map(Number);
  const dateWithTime = new Date(birthDate);
  dateWithTime.setHours(hours || 12, minutes || 0, 0, 0);
  return longitudeToSign(getMoonLongitude(dateWithTime)).sign;
}

export function getRisingSign(birthDate: Date, birthTime: string, latitude: number, longitude: number): ZodiacSign {
  const [hours, minutes] = (birthTime || '12:00').split(':').map(Number);
  const dateWithTime = new Date(birthDate);
  dateWithTime.setHours(hours || 12, minutes || 0, 0, 0);

  const LST = getLocalSiderealTime(dateWithTime, longitude);
  const latRad = latitude * Math.PI / 180;
  const oblRad = 23.4397 * Math.PI / 180;
  const LSTrad = LST * Math.PI / 180;

  const y = Math.cos(LSTrad);
  const x = -(Math.sin(oblRad) * Math.tan(latRad) + Math.cos(oblRad) * Math.sin(LSTrad));
  let ascendant = Math.atan2(y, x) * 180 / Math.PI;
  ascendant = ((ascendant % 360) + 360) % 360;

  return longitudeToSign(ascendant).sign;
}

function calculateHouses(ascendantDegree: number): Record<House, { sign: ZodiacSign; degree: number }> {
  const houses: Record<House, { sign: ZodiacSign; degree: number }> = {} as any;
  for (let i = 0; i < 12; i++) {
    const houseDegree = (ascendantDegree + i * 30) % 360;
    houses[(i + 1) as House] = longitudeToSign(houseDegree);
  }
  return houses;
}

function calculateAspects(positions: Record<string, number>): Aspect[] {
  const aspects: Aspect[] = [];
  const aspectAngles = {
    conjunction: { angle: 0, orb: 8 },
    opposition: { angle: 180, orb: 8 },
    trine: { angle: 120, orb: 8 },
    square: { angle: 90, orb: 7 },
    sextile: { angle: 60, orb: 6 }
  };

  const bodies = Object.keys(positions);
  for (let i = 0; i < bodies.length; i++) {
    for (let j = i + 1; j < bodies.length; j++) {
      let diff = Math.abs(positions[bodies[i]] - positions[bodies[j]]);
      if (diff > 180) diff = 360 - diff;

      for (const [aspectType, config] of Object.entries(aspectAngles)) {
        const orb = Math.abs(diff - config.angle);
        if (orb <= config.orb) {
          aspects.push({
            planet1: bodies[i] as Planet | 'Ascendant',
            planet2: bodies[j] as Planet | 'Ascendant',
            type: aspectType as any,
            orb: Math.round(orb * 10) / 10
          });
        }
      }
    }
  }
  return aspects;
}

export function calculateNatalChart(
  birthDate: Date,
  birthTime: string,
  latitude: number,
  longitude: number
): NatalChartData {
  const [hours, minutes] = (birthTime || '12:00').split(':').map(Number);
  const dateWithTime = new Date(birthDate);
  dateWithTime.setHours(hours || 12, minutes || 0, 0, 0);
  const dateStr = birthDate.toISOString().split('T')[0];

  const sunLong = getSunLongitude(dateWithTime);
  const moonLong = getMoonLongitude(dateWithTime);
  const mercuryLong = getMercuryLongitude(dateWithTime);
  const venusLong = getVenusLongitude(dateWithTime);
  const marsLong = getMarsLongitude(dateWithTime);

  const jupiterSign = findSignFromPeriods(JUPITER_SIGNS, dateStr);
  const saturnSign = findSignFromPeriods(SATURN_SIGNS, dateStr);
  const uranusSign = findSignFromPeriods(URANUS_SIGNS, dateStr);
  const neptuneSign = findSignFromPeriods(NEPTUNE_SIGNS, dateStr);
  const plutoSign = findSignFromPeriods(PLUTO_SIGNS, dateStr);

  const LST = getLocalSiderealTime(dateWithTime, longitude);
  const latRad = latitude * Math.PI / 180;
  const oblRad = 23.4397 * Math.PI / 180;
  const LSTrad = LST * Math.PI / 180;
  const y = Math.cos(LSTrad);
  const x = -(Math.sin(oblRad) * Math.tan(latRad) + Math.cos(oblRad) * Math.sin(LSTrad));
  let ascendantLong = Math.atan2(y, x) * 180 / Math.PI;
  ascendantLong = ((ascendantLong % 360) + 360) % 360;

  const sunPos = longitudeToSign(sunLong);
  const moonPos = longitudeToSign(moonLong);
  const risingPos = longitudeToSign(ascendantLong);
  const mercuryPos = longitudeToSign(mercuryLong);
  const venusPos = longitudeToSign(venusLong);
  const marsPos = longitudeToSign(marsLong);

  const planets: Record<Planet, PlanetPosition> = {
    Sun: sunPos, Moon: moonPos, Mercury: mercuryPos, Venus: venusPos, Mars: marsPos,
    Jupiter: { sign: jupiterSign, degree: 15 },
    Saturn: { sign: saturnSign, degree: 15 },
    Uranus: { sign: uranusSign, degree: 15 },
    Neptune: { sign: neptuneSign, degree: 15 },
    Pluto: { sign: plutoSign, degree: 15 }
  };

  const houses = calculateHouses(ascendantLong);

  const positionsForAspects: Record<string, number> = {
    Sun: sunLong, Moon: moonLong, Mercury: mercuryLong, Venus: venusLong, Mars: marsLong, Ascendant: ascendantLong
  };
  const aspects = calculateAspects(positionsForAspects);

  const elements = { fire: 0, earth: 0, air: 0, water: 0 };
  const modalities = { cardinal: 0, fixed: 0, mutable: 0 };
  const weights = { Sun: 4, Moon: 4, Rising: 4, Mercury: 3, Venus: 3, Mars: 3, Jupiter: 2, Saturn: 2, Uranus: 1, Neptune: 1, Pluto: 1 };

  const allPositions = [
    { sign: sunPos.sign, weight: 4 }, { sign: moonPos.sign, weight: 4 }, { sign: risingPos.sign, weight: 4 },
    { sign: mercuryPos.sign, weight: 3 }, { sign: venusPos.sign, weight: 3 }, { sign: marsPos.sign, weight: 3 },
    { sign: jupiterSign, weight: 2 }, { sign: saturnSign, weight: 2 },
    { sign: uranusSign, weight: 1 }, { sign: neptuneSign, weight: 1 }, { sign: plutoSign, weight: 1 }
  ];

  allPositions.forEach(({ sign, weight }) => {
    elements[ZODIAC_ELEMENTS[sign].toLowerCase() as keyof typeof elements] += weight;
    modalities[ZODIAC_MODALITIES[sign].toLowerCase() as keyof typeof modalities] += weight;
  });

  const dominantElement = Object.entries(elements).reduce((a, b) => a[1] > b[1] ? a : b)[0];
  const dominantModality = Object.entries(modalities).reduce((a, b) => a[1] > b[1] ? a : b)[0];

  const aspectCounts: Record<string, number> = {};
  aspects.forEach(a => {
    if (a.planet1 !== 'Ascendant') aspectCounts[a.planet1] = (aspectCounts[a.planet1] || 0) + 1;
    if (a.planet2 !== 'Ascendant') aspectCounts[a.planet2] = (aspectCounts[a.planet2] || 0) + 1;
  });
  
  let dominantPlanet: Planet = 'Sun';
  let maxAspects = 0;
  PLANETS.forEach(p => {
    if ((aspectCounts[p] || 0) > maxAspects) { maxAspects = aspectCounts[p] || 0; dominantPlanet = p; }
  });

  return {
    sun: sunPos, moon: moonPos, rising: risingPos, planets, houses, aspects, elements, modalities,
    dominantElement: dominantElement.charAt(0).toUpperCase() + dominantElement.slice(1) as any,
    dominantModality: dominantModality.charAt(0).toUpperCase() + dominantModality.slice(1) as any,
    dominantPlanet
  };
}

export function getCurrentTransits(): Record<Planet, PlanetPosition> {
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];
  return {
    Sun: longitudeToSign(getSunLongitude(now)),
    Moon: longitudeToSign(getMoonLongitude(now)),
    Mercury: longitudeToSign(getMercuryLongitude(now)),
    Venus: longitudeToSign(getVenusLongitude(now)),
    Mars: longitudeToSign(getMarsLongitude(now)),
    Jupiter: { sign: findSignFromPeriods(JUPITER_SIGNS, dateStr), degree: 15 },
    Saturn: { sign: findSignFromPeriods(SATURN_SIGNS, dateStr), degree: 15 },
    Uranus: { sign: findSignFromPeriods(URANUS_SIGNS, dateStr), degree: 15 },
    Neptune: { sign: findSignFromPeriods(NEPTUNE_SIGNS, dateStr), degree: 15 },
    Pluto: { sign: findSignFromPeriods(PLUTO_SIGNS, dateStr), degree: 15 }
  };
}

// ============================================
// INTERPRETATION FUNCTIONS
// ============================================

export function getPlanetInSignInterpretation(planet: Planet, sign: ZodiacSign): string {
  const interpretations: Partial<Record<Planet, Partial<Record<ZodiacSign, string>>>> = {
    Sun: {
      Aries: "Votre identité est marquée par le courage et l'initiative. Vous êtes un pionnier né.",
      Taurus: "Votre essence est ancrée dans la stabilité. Vous construisez avec patience et détermination.",
      Gemini: "Votre identité est multiple et curieuse. La communication est au cœur de qui vous êtes.",
      Cancer: "Votre être profond est nourricier. Vous rayonnez à travers les soins aux autres.",
      Leo: "Vous brillez naturellement. Votre identité s'exprime à travers la créativité et le leadership.",
      Virgo: "Votre essence est analytique et serviable. Vous trouvez votre sens dans l'amélioration.",
      Libra: "Votre identité est liée à l'harmonie. Vous vous définissez à travers vos partenariats.",
      Scorpio: "Votre être est intense et transformateur. Vous vivez chaque expérience avec profondeur.",
      Sagittarius: "Votre identité est celle d'un explorateur. Vous cherchez à élargir vos horizons.",
      Capricorn: "Votre essence est ambitieuse et disciplinée. Vous construisez méthodiquement.",
      Aquarius: "Votre identité est unique et avant-gardiste. Vous êtes ici pour innover.",
      Pisces: "Votre être est empathique et spirituel. Vous naviguez entre les mondes avec sensibilité."
    },
    Moon: {
      Aries: "Vos émotions sont vives et directes. Vous avez besoin d'action pour vous sentir vivant.",
      Taurus: "Votre monde émotionnel est stable. Vous avez besoin de sécurité et plaisirs simples.",
      Gemini: "Vos émotions passent par le mental. Vous avez besoin de stimulation intellectuelle.",
      Cancer: "Vos émotions sont profondes et intuitives. La famille est essentielle à votre bien-être.",
      Leo: "Vos émotions s'expriment avec générosité. Vous avez besoin de reconnaissance et d'amour.",
      Virgo: "Vos émotions passent par l'analyse. Vous avez besoin d'ordre et de vous sentir utile.",
      Libra: "Vos émotions cherchent l'équilibre. Vous avez besoin d'harmonie relationnelle.",
      Scorpio: "Vos émotions sont intenses. Vous vivez tout avec passion et profondeur.",
      Sagittarius: "Vos émotions sont optimistes. Vous avez besoin de liberté et d'expansion.",
      Capricorn: "Vos émotions sont contrôlées. Vous avez besoin de structure et d'accomplissement.",
      Aquarius: "Vos émotions sont détachées. Vous avez besoin d'indépendance et de causes.",
      Pisces: "Vos émotions sont océaniques. Vous absorbez l'atmosphère émotionnelle autour de vous."
    }
  };

  return interpretations[planet]?.[sign] || 
    `${PLANET_MEANINGS[planet].name} en ${SIGN_DESCRIPTIONS[sign].nameFr} influence votre ${PLANET_MEANINGS[planet].rules.toLowerCase()}.`;
}

export function getAspectInterpretation(aspect: Aspect): string {
  const meanings: Record<string, string> = {
    conjunction: 'fusionne avec',
    opposition: 'est en tension avec',
    trine: 'harmonise avec',
    square: 'défie',
    sextile: 'soutient'
  };
  const p1 = aspect.planet1 === 'Ascendant' ? 'Votre Ascendant' : `Votre ${PLANET_MEANINGS[aspect.planet1 as Planet]?.name}`;
  const p2 = aspect.planet2 === 'Ascendant' ? 'votre Ascendant' : PLANET_MEANINGS[aspect.planet2 as Planet]?.name;
  return `${p1} ${meanings[aspect.type]} ${p2}`;
}
