// ============================================
// AUREA - USER PROFILE MANAGEMENT
// ============================================
// Gestion complète du profil utilisateur
// avec thème natal et préférences
// ============================================

import {
  calculateNatalChart,
  NatalChartData,
  ZodiacSign,
  Planet,
  PLANETS,
  SIGN_DESCRIPTIONS,
  PLANET_MEANINGS,
  ZODIAC_SYMBOLS,
  PLANET_SYMBOLS,
  getPlanetInSignInterpretation,
  getCurrentTransits,
  PlanetPosition
} from './astro';

// ============================================
// TYPES
// ============================================

export interface BirthData {
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  location: {
    city: string;
    country: string;
    latitude: number;
    longitude: number;
    timezone: string;
  };
}

export interface UserProfile {
  id: string;
  name: string;
  email?: string;
  birthData: BirthData;
  natalChart: NatalChartData;
  createdAt: string;
  updatedAt: string;
  isPremium: boolean;
  preferences: {
    notifications: boolean;
    dailyInsightTime: string;
    language: 'fr' | 'en';
    theme: 'light' | 'dark' | 'auto';
  };
}

export interface DailyInsight {
  date: string;
  title: string;
  message: string;
  planet: Planet;
  transitSign: ZodiacSign;
  affectedArea: string;
  mood: 'challenging' | 'neutral' | 'favorable' | 'excellent';
  tip: string;
}

// ============================================
// STORAGE KEYS
// ============================================

const STORAGE_KEYS = {
  USER_PROFILE: 'aurea_user_profile',
  MOOD_ENTRIES: 'aurea_mood_entries',
  DAILY_INSIGHTS: 'aurea_daily_insights',
  STREAK_DATA: 'aurea_streak_data',
};

// ============================================
// CITIES DATABASE (principales villes)
// ============================================

export const CITIES_DATABASE: Record<string, { lat: number; lng: number; tz: string }> = {
  // France
  'Paris, France': { lat: 48.8566, lng: 2.3522, tz: 'Europe/Paris' },
  'Lyon, France': { lat: 45.7640, lng: 4.8357, tz: 'Europe/Paris' },
  'Marseille, France': { lat: 43.2965, lng: 5.3698, tz: 'Europe/Paris' },
  'Toulouse, France': { lat: 43.6047, lng: 1.4442, tz: 'Europe/Paris' },
  'Nice, France': { lat: 43.7102, lng: 7.2620, tz: 'Europe/Paris' },
  'Nantes, France': { lat: 47.2184, lng: -1.5536, tz: 'Europe/Paris' },
  'Bordeaux, France': { lat: 44.8378, lng: -0.5792, tz: 'Europe/Paris' },
  'Lille, France': { lat: 50.6292, lng: 3.0573, tz: 'Europe/Paris' },
  'Strasbourg, France': { lat: 48.5734, lng: 7.7521, tz: 'Europe/Paris' },
  'Montpellier, France': { lat: 43.6108, lng: 3.8767, tz: 'Europe/Paris' },
  
  // Europe
  'London, UK': { lat: 51.5074, lng: -0.1278, tz: 'Europe/London' },
  'Berlin, Germany': { lat: 52.5200, lng: 13.4050, tz: 'Europe/Berlin' },
  'Madrid, Spain': { lat: 40.4168, lng: -3.7038, tz: 'Europe/Madrid' },
  'Rome, Italy': { lat: 41.9028, lng: 12.4964, tz: 'Europe/Rome' },
  'Amsterdam, Netherlands': { lat: 52.3676, lng: 4.9041, tz: 'Europe/Amsterdam' },
  'Brussels, Belgium': { lat: 50.8503, lng: 4.3517, tz: 'Europe/Brussels' },
  'Vienna, Austria': { lat: 48.2082, lng: 16.3738, tz: 'Europe/Vienna' },
  'Zurich, Switzerland': { lat: 47.3769, lng: 8.5417, tz: 'Europe/Zurich' },
  'Geneva, Switzerland': { lat: 46.2044, lng: 6.1432, tz: 'Europe/Zurich' },
  'Barcelona, Spain': { lat: 41.3851, lng: 2.1734, tz: 'Europe/Madrid' },
  'Lisbon, Portugal': { lat: 38.7223, lng: -9.1393, tz: 'Europe/Lisbon' },
  'Dublin, Ireland': { lat: 53.3498, lng: -6.2603, tz: 'Europe/Dublin' },
  'Stockholm, Sweden': { lat: 59.3293, lng: 18.0686, tz: 'Europe/Stockholm' },
  'Copenhagen, Denmark': { lat: 55.6761, lng: 12.5683, tz: 'Europe/Copenhagen' },
  'Oslo, Norway': { lat: 59.9139, lng: 10.7522, tz: 'Europe/Oslo' },
  'Helsinki, Finland': { lat: 60.1699, lng: 24.9384, tz: 'Europe/Helsinki' },
  'Warsaw, Poland': { lat: 52.2297, lng: 21.0122, tz: 'Europe/Warsaw' },
  'Prague, Czech Republic': { lat: 50.0755, lng: 14.4378, tz: 'Europe/Prague' },
  'Budapest, Hungary': { lat: 47.4979, lng: 19.0402, tz: 'Europe/Budapest' },
  'Athens, Greece': { lat: 37.9838, lng: 23.7275, tz: 'Europe/Athens' },
  
  // North America
  'New York, USA': { lat: 40.7128, lng: -74.0060, tz: 'America/New_York' },
  'Los Angeles, USA': { lat: 34.0522, lng: -118.2437, tz: 'America/Los_Angeles' },
  'Chicago, USA': { lat: 41.8781, lng: -87.6298, tz: 'America/Chicago' },
  'San Francisco, USA': { lat: 37.7749, lng: -122.4194, tz: 'America/Los_Angeles' },
  'Miami, USA': { lat: 25.7617, lng: -80.1918, tz: 'America/New_York' },
  'Seattle, USA': { lat: 47.6062, lng: -122.3321, tz: 'America/Los_Angeles' },
  'Boston, USA': { lat: 42.3601, lng: -71.0589, tz: 'America/New_York' },
  'Washington DC, USA': { lat: 38.9072, lng: -77.0369, tz: 'America/New_York' },
  'Toronto, Canada': { lat: 43.6532, lng: -79.3832, tz: 'America/Toronto' },
  'Montreal, Canada': { lat: 45.5017, lng: -73.5673, tz: 'America/Toronto' },
  'Vancouver, Canada': { lat: 49.2827, lng: -123.1207, tz: 'America/Vancouver' },
  'Mexico City, Mexico': { lat: 19.4326, lng: -99.1332, tz: 'America/Mexico_City' },
  
  // South America
  'São Paulo, Brazil': { lat: -23.5505, lng: -46.6333, tz: 'America/Sao_Paulo' },
  'Rio de Janeiro, Brazil': { lat: -22.9068, lng: -43.1729, tz: 'America/Sao_Paulo' },
  'Buenos Aires, Argentina': { lat: -34.6037, lng: -58.3816, tz: 'America/Argentina/Buenos_Aires' },
  'Lima, Peru': { lat: -12.0464, lng: -77.0428, tz: 'America/Lima' },
  'Bogota, Colombia': { lat: 4.7110, lng: -74.0721, tz: 'America/Bogota' },
  'Santiago, Chile': { lat: -33.4489, lng: -70.6693, tz: 'America/Santiago' },
  
  // Asia
  'Tokyo, Japan': { lat: 35.6762, lng: 139.6503, tz: 'Asia/Tokyo' },
  'Seoul, South Korea': { lat: 37.5665, lng: 126.9780, tz: 'Asia/Seoul' },
  'Beijing, China': { lat: 39.9042, lng: 116.4074, tz: 'Asia/Shanghai' },
  'Shanghai, China': { lat: 31.2304, lng: 121.4737, tz: 'Asia/Shanghai' },
  'Hong Kong': { lat: 22.3193, lng: 114.1694, tz: 'Asia/Hong_Kong' },
  'Singapore': { lat: 1.3521, lng: 103.8198, tz: 'Asia/Singapore' },
  'Bangkok, Thailand': { lat: 13.7563, lng: 100.5018, tz: 'Asia/Bangkok' },
  'Mumbai, India': { lat: 19.0760, lng: 72.8777, tz: 'Asia/Kolkata' },
  'New Delhi, India': { lat: 28.6139, lng: 77.2090, tz: 'Asia/Kolkata' },
  'Dubai, UAE': { lat: 25.2048, lng: 55.2708, tz: 'Asia/Dubai' },
  'Tel Aviv, Israel': { lat: 32.0853, lng: 34.7818, tz: 'Asia/Jerusalem' },
  'Istanbul, Turkey': { lat: 41.0082, lng: 28.9784, tz: 'Europe/Istanbul' },
  
  // Africa
  'Cairo, Egypt': { lat: 30.0444, lng: 31.2357, tz: 'Africa/Cairo' },
  'Cape Town, South Africa': { lat: -33.9249, lng: 18.4241, tz: 'Africa/Johannesburg' },
  'Johannesburg, South Africa': { lat: -26.2041, lng: 28.0473, tz: 'Africa/Johannesburg' },
  'Casablanca, Morocco': { lat: 33.5731, lng: -7.5898, tz: 'Africa/Casablanca' },
  'Lagos, Nigeria': { lat: 6.5244, lng: 3.3792, tz: 'Africa/Lagos' },
  'Nairobi, Kenya': { lat: -1.2921, lng: 36.8219, tz: 'Africa/Nairobi' },
  
  // Oceania
  'Sydney, Australia': { lat: -33.8688, lng: 151.2093, tz: 'Australia/Sydney' },
  'Melbourne, Australia': { lat: -37.8136, lng: 144.9631, tz: 'Australia/Melbourne' },
  'Brisbane, Australia': { lat: -27.4698, lng: 153.0251, tz: 'Australia/Brisbane' },
  'Auckland, New Zealand': { lat: -36.8509, lng: 174.7645, tz: 'Pacific/Auckland' },
  'Wellington, New Zealand': { lat: -41.2865, lng: 174.7762, tz: 'Pacific/Auckland' },
};

// ============================================
// PROFILE FUNCTIONS
// ============================================

/**
 * Génère un ID unique
 */
function generateId(): string {
  return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Crée un nouveau profil utilisateur avec thème natal calculé
 */
export function createUserProfile(
  name: string,
  birthDate: string,
  birthTime: string,
  city: string
): UserProfile {
  const location = CITIES_DATABASE[city];
  
  if (!location) {
    throw new Error(`City not found: ${city}`);
  }

  const birthData: BirthData = {
    date: birthDate,
    time: birthTime,
    location: {
      city: city.split(',')[0].trim(),
      country: city.split(',')[1]?.trim() || '',
      latitude: location.lat,
      longitude: location.lng,
      timezone: location.tz,
    },
  };

  const natalChart = calculateNatalChart(
    new Date(birthDate),
    birthTime,
    location.lat,
    location.lng
  );

  const profile: UserProfile = {
    id: generateId(),
    name,
    birthData,
    natalChart,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isPremium: false,
    preferences: {
      notifications: true,
      dailyInsightTime: '08:00',
      language: 'fr',
      theme: 'auto',
    },
  };

  return profile;
}

/**
 * Crée un nouveau profil utilisateur avec coordonnées fournies directement
 * Utilisé avec l'API de géocodage pour supporter toutes les villes du monde
 */
export function createUserProfileWithCoords(
  name: string,
  birthDate: string,
  birthTime: string,
  cityName: string,
  latitude: number,
  longitude: number,
  timezone: string
): UserProfile {
  // Extraire ville et pays du nom complet
  const parts = cityName.split(',').map(s => s.trim());
  const city = parts[0] || cityName;
  const country = parts[parts.length - 1] || '';

  const birthData: BirthData = {
    date: birthDate,
    time: birthTime,
    location: {
      city,
      country,
      latitude,
      longitude,
      timezone,
    },
  };

  const natalChart = calculateNatalChart(
    new Date(birthDate),
    birthTime,
    latitude,
    longitude
  );

  const profile: UserProfile = {
    id: generateId(),
    name,
    birthData,
    natalChart,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isPremium: false,
    preferences: {
      notifications: true,
      dailyInsightTime: '08:00',
      language: 'fr',
      theme: 'auto',
    },
  };

  return profile;
}

/**
 * Sauvegarde le profil en localStorage
 */
export function saveUserProfile(profile: UserProfile): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  }
}

/**
 * Récupère le profil depuis localStorage
 */
export function getUserProfile(): UserProfile | null {
  if (typeof window === 'undefined') return null;
  
  const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
  if (!data) return null;
  
  try {
    return JSON.parse(data) as UserProfile;
  } catch {
    return null;
  }
}

/**
 * Met à jour le profil
 */
export function updateUserProfile(updates: Partial<UserProfile>): UserProfile | null {
  const profile = getUserProfile();
  if (!profile) return null;

  const updatedProfile = {
    ...profile,
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  saveUserProfile(updatedProfile);
  return updatedProfile;
}

/**
 * Supprime le profil (logout)
 */
export function deleteUserProfile(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
    localStorage.removeItem(STORAGE_KEYS.MOOD_ENTRIES);
    localStorage.removeItem(STORAGE_KEYS.DAILY_INSIGHTS);
    localStorage.removeItem(STORAGE_KEYS.STREAK_DATA);
  }
}

// ============================================
// DAILY INSIGHTS GENERATION
// ============================================

/**
 * Génère l'insight quotidien personnalisé
 */
export function generateDailyInsight(profile: UserProfile): DailyInsight {
  const transits = getCurrentTransits();
  const natal = profile.natalChart;
  
  // Trouver le transit le plus significatif du jour
  const significantTransits: Array<{
    planet: Planet;
    transitSign: ZodiacSign;
    natalPlanet: Planet;
    natalSign: ZodiacSign;
    aspect: string;
    strength: number;
  }> = [];

  // Prioriser les planètes rapides pour les insights quotidiens
  const dailyPlanets: Planet[] = ['Moon', 'Sun', 'Mercury', 'Venus', 'Mars'];
  
  dailyPlanets.forEach(transitPlanet => {
    const transit = transits[transitPlanet];
    
    // Vérifier les aspects avec les planètes natales
    PLANETS.forEach(natalPlanet => {
      const natalPos = natal.planets[natalPlanet];
      const transitIndex = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 
                           'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces']
                           .indexOf(transit.sign);
      const natalIndex = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 
                         'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces']
                         .indexOf(natalPos.sign);
      
      const diff = Math.abs(transitIndex - natalIndex);
      
      // Conjonction (même signe)
      if (diff === 0) {
        significantTransits.push({
          planet: transitPlanet,
          transitSign: transit.sign,
          natalPlanet,
          natalSign: natalPos.sign,
          aspect: 'conjunction',
          strength: transitPlanet === 'Moon' ? 8 : 10,
        });
      }
      // Opposition (6 signes d'écart)
      else if (diff === 6) {
        significantTransits.push({
          planet: transitPlanet,
          transitSign: transit.sign,
          natalPlanet,
          natalSign: natalPos.sign,
          aspect: 'opposition',
          strength: 7,
        });
      }
      // Trigone (4 ou 8 signes)
      else if (diff === 4 || diff === 8) {
        significantTransits.push({
          planet: transitPlanet,
          transitSign: transit.sign,
          natalPlanet,
          natalSign: natalPos.sign,
          aspect: 'trine',
          strength: 6,
        });
      }
      // Carré (3 ou 9 signes)
      else if (diff === 3 || diff === 9) {
        significantTransits.push({
          planet: transitPlanet,
          transitSign: transit.sign,
          natalPlanet,
          natalSign: natalPos.sign,
          aspect: 'square',
          strength: 5,
        });
      }
    });
  });

  // Trier par force et prendre le plus significatif
  significantTransits.sort((a, b) => b.strength - a.strength);
  
  const mainTransit = significantTransits[0] || {
    planet: 'Moon' as Planet,
    transitSign: transits.Moon.sign,
    natalPlanet: 'Sun' as Planet,
    natalSign: natal.sun.sign,
    aspect: 'general',
    strength: 3,
  };

  // Générer l'insight basé sur le transit
  const insight = generateInsightFromTransit(mainTransit, profile);
  
  return insight;
}

/**
 * Génère un insight textuel à partir d'un transit
 */
function generateInsightFromTransit(
  transit: {
    planet: Planet;
    transitSign: ZodiacSign;
    natalPlanet: Planet;
    natalSign: ZodiacSign;
    aspect: string;
    strength: number;
  },
  profile: UserProfile
): DailyInsight {
  const planetMeaning = PLANET_MEANINGS[transit.planet];
  const natalMeaning = PLANET_MEANINGS[transit.natalPlanet];
  const signInfo = SIGN_DESCRIPTIONS[transit.transitSign];
  
  // Templates d'insights basés sur l'aspect
  const templates: Record<string, {
    titles: string[];
    messages: string[];
    moods: ('challenging' | 'neutral' | 'favorable' | 'excellent')[];
    tips: string[];
  }> = {
    conjunction: {
      titles: [
        `${planetMeaning.symbol} Active ton ${natalMeaning.name}`,
        `Énergie de ${planetMeaning.name} sur ton ${natalMeaning.name}`,
        `${planetMeaning.name} illumine ton ${natalMeaning.name}`,
      ],
      messages: [
        `${planetMeaning.name} transite dans ton signe de ${natalMeaning.name} (${signInfo.nameFr}). C'est un moment d'intensification dans le domaine ${natalMeaning.governs.toLowerCase()}.`,
        `L'énergie de ${planetMeaning.name} fusionne avec ton ${natalMeaning.name} natal. ${natalMeaning.question} — cette question est amplifiée aujourd'hui.`,
        `Transit puissant : ${planetMeaning.name} active directement ton ${natalMeaning.name}. C'est le moment idéal pour ${natalMeaning.keywords.slice(0, 2).join(' et ')}.`,
      ],
      moods: ['excellent', 'favorable', 'excellent'],
      tips: [
        `Profite de cette énergie pour avancer sur tes projets liés à ${natalMeaning.keywords[0]}.`,
        `C'est un bon jour pour réfléchir à : ${natalMeaning.question}`,
        `L'univers met en lumière ton ${natalMeaning.name} — sois attentif aux opportunités.`,
      ],
    },
    opposition: {
      titles: [
        `Tension ${planetMeaning.name}/${natalMeaning.name}`,
        `Équilibre à trouver`,
        `${planetMeaning.symbol} face à ton ${natalMeaning.name}`,
      ],
      messages: [
        `${planetMeaning.name} s'oppose à ton ${natalMeaning.name} natal. Tu peux ressentir une tension entre ${planetMeaning.keywords[0]} et ${natalMeaning.keywords[0]}.`,
        `C'est un jour de conscience : l'opposition ${planetMeaning.name}/${natalMeaning.name} t'invite à voir les deux côtés d'une situation.`,
        `Cette tension peut être productive si tu l'utilises pour trouver un équilibre entre tes besoins et les demandes extérieures.`,
      ],
      moods: ['challenging', 'neutral', 'challenging'],
      tips: [
        `Prends du recul avant de réagir — l'opposition demande de la réflexion.`,
        `Cherche le compromis plutôt que la confrontation aujourd'hui.`,
        `Utilise cette tension comme carburant pour clarifier ce que tu veux vraiment.`,
      ],
    },
    trine: {
      titles: [
        `Harmonie ${planetMeaning.name}/${natalMeaning.name}`,
        `Flow cosmique`,
        `${planetMeaning.symbol} soutient ton ${natalMeaning.name}`,
      ],
      messages: [
        `${planetMeaning.name} forme un trigone harmonieux avec ton ${natalMeaning.name}. L'énergie coule facilement dans le domaine ${natalMeaning.governs.toLowerCase()}.`,
        `C'est un jour où les choses se mettent en place naturellement. Le trigone ${planetMeaning.name}/${natalMeaning.name} facilite tes actions.`,
        `L'harmonie entre ${planetMeaning.name} en ${signInfo.nameFr} et ton ${natalMeaning.name} natal crée une fenêtre d'opportunité.`,
      ],
      moods: ['excellent', 'favorable', 'excellent'],
      tips: [
        `C'est le moment d'agir — les énergies sont avec toi.`,
        `Profite de ce flow pour avancer sur des projets qui te tiennent à cœur.`,
        `L'harmonie est là — ne la laisse pas passer sans en profiter.`,
      ],
    },
    square: {
      titles: [
        `Défi ${planetMeaning.name}/${natalMeaning.name}`,
        `Croissance par la friction`,
        `${planetMeaning.symbol} te pousse à évoluer`,
      ],
      messages: [
        `${planetMeaning.name} forme un carré avec ton ${natalMeaning.name}. C'est un défi qui peut générer de la croissance si tu l'acceptes.`,
        `La tension du carré ${planetMeaning.name}/${natalMeaning.name} peut créer de la frustration, mais aussi de la motivation pour changer.`,
        `Ce carré t'invite à sortir de ta zone de confort dans le domaine ${natalMeaning.governs.toLowerCase()}.`,
      ],
      moods: ['challenging', 'challenging', 'neutral'],
      tips: [
        `Respire et prends les obstacles comme des opportunités d'apprentissage.`,
        `La friction crée du mouvement — utilise cette énergie pour avancer.`,
        `Demande-toi : qu'est-ce que ce défi m'apprend sur moi-même ?`,
      ],
    },
    general: {
      titles: [
        `${planetMeaning.name} en ${signInfo.nameFr}`,
        `Énergie du jour`,
        `Influence de ${planetMeaning.symbol}`,
      ],
      messages: [
        `${planetMeaning.name} traverse ${signInfo.nameFr}, colorant la journée de son énergie. Avec ton ${natalMeaning.name} en ${SIGN_DESCRIPTIONS[transit.natalSign].nameFr}, tu ressens cette influence de manière unique.`,
        `L'énergie de ${planetMeaning.name} en ${signInfo.nameFr} interagit avec ton thème natal. C'est un jour pour ${planetMeaning.keywords.slice(0, 2).join(' et ')}.`,
        `Aujourd'hui, ${planetMeaning.name} t'invite à explorer ${planetMeaning.rules.toLowerCase()}.`,
      ],
      moods: ['neutral', 'favorable', 'neutral'],
      tips: [
        `Reste ouvert aux influences subtiles de la journée.`,
        `Observe comment l'énergie de ${planetMeaning.name} se manifeste dans ta vie.`,
        `C'est un bon jour pour ${planetMeaning.keywords[Math.floor(Math.random() * planetMeaning.keywords.length)]}.`,
      ],
    },
  };

  const template = templates[transit.aspect] || templates.general;
  const index = Math.floor(Math.random() * template.titles.length);

  // Déterminer le domaine affecté
  const affectedAreas: Record<Planet, string> = {
    Sun: 'identité et vitalité',
    Moon: 'émotions et intuition',
    Mercury: 'communication et pensée',
    Venus: 'amour et relations',
    Mars: 'énergie et action',
    Jupiter: 'chance et expansion',
    Saturn: 'responsabilités et structure',
    Uranus: 'changement et innovation',
    Neptune: 'intuition et spiritualité',
    Pluto: 'transformation et pouvoir',
  };

  return {
    date: new Date().toISOString().split('T')[0],
    title: template.titles[index],
    message: template.messages[index],
    planet: transit.planet,
    transitSign: transit.transitSign,
    affectedArea: affectedAreas[transit.natalPlanet],
    mood: template.moods[index],
    tip: template.tips[index],
  };
}

// ============================================
// CHART SUMMARY FUNCTIONS
// ============================================

/**
 * Génère un résumé textuel du thème natal
 */
export function generateChartSummary(chart: NatalChartData): string {
  const sun = chart.sun;
  const moon = chart.moon;
  const rising = chart.rising;
  
  const sunDesc = SIGN_DESCRIPTIONS[sun.sign];
  const moonDesc = SIGN_DESCRIPTIONS[moon.sign];
  const risingDesc = SIGN_DESCRIPTIONS[rising.sign];

  return `
Tu es un **${sunDesc.nameFr}** (Soleil), avec une **Lune en ${moonDesc.nameFr}** et un **Ascendant ${risingDesc.nameFr}**.

**Ton essence (Soleil en ${sunDesc.nameFr})** : ${sunDesc.personality}

**Tes émotions (Lune en ${moonDesc.nameFr})** : ${getPlanetInSignInterpretation('Moon', moon.sign)}

**Ta façade sociale (Ascendant ${risingDesc.nameFr})** : Tu projettes une image ${risingDesc.short.toLowerCase()}. Les autres te perçoivent d'abord comme quelqu'un de ${risingDesc.strengths.slice(0, 2).join(' et ').toLowerCase()}.

**Ton élément dominant** : ${chart.dominantElement} (${chart.elements[chart.dominantElement.toLowerCase() as keyof typeof chart.elements]} points)
**Ta modalité dominante** : ${chart.dominantModality}
`.trim();
}

/**
 * Génère les insights pour chaque planète
 */
export function generatePlanetaryInsights(chart: NatalChartData): Array<{
  planet: Planet;
  sign: ZodiacSign;
  interpretation: string;
}> {
  return PLANETS.map(planet => ({
    planet,
    sign: chart.planets[planet].sign,
    interpretation: getPlanetInSignInterpretation(planet, chart.planets[planet].sign),
  }));
}

/**
 * Calcule la compatibilité entre deux profils
 */
export function calculateCompatibility(profile1: UserProfile, profile2: UserProfile): {
  score: number;
  strengths: string[];
  challenges: string[];
  summary: string;
} {
  const chart1 = profile1.natalChart;
  const chart2 = profile2.natalChart;
  
  let score = 50; // Base
  const strengths: string[] = [];
  const challenges: string[] = [];

  // Compatibilité Soleil-Soleil
  if (SIGN_DESCRIPTIONS[chart1.sun.sign].compatibleSigns.includes(chart2.sun.sign)) {
    score += 10;
    strengths.push(`Vos Soleils (${SIGN_DESCRIPTIONS[chart1.sun.sign].nameFr} et ${SIGN_DESCRIPTIONS[chart2.sun.sign].nameFr}) sont naturellement compatibles.`);
  }

  // Compatibilité Lune-Lune (important pour l'émotionnel)
  if (chart1.moon.sign === chart2.moon.sign) {
    score += 15;
    strengths.push(`Vos Lunes sont dans le même signe — vous vous comprenez émotionnellement.`);
  } else if (SIGN_DESCRIPTIONS[chart1.moon.sign].compatibleSigns.includes(chart2.moon.sign)) {
    score += 10;
    strengths.push(`Vos Lunes sont en harmonie — bonne connexion émotionnelle.`);
  }

  // Compatibilité Vénus-Mars (attraction)
  if (chart1.planets.Venus.sign === chart2.planets.Mars.sign ||
      chart2.planets.Venus.sign === chart1.planets.Mars.sign) {
    score += 12;
    strengths.push(`Forte attraction Vénus-Mars entre vous.`);
  }

  // Éléments dominants compatibles
  const compatibleElements: Record<string, string[]> = {
    Fire: ['Fire', 'Air'],
    Earth: ['Earth', 'Water'],
    Air: ['Air', 'Fire'],
    Water: ['Water', 'Earth'],
  };

  if (compatibleElements[chart1.dominantElement].includes(chart2.dominantElement)) {
    score += 8;
    strengths.push(`Vos éléments dominants (${chart1.dominantElement} et ${chart2.dominantElement}) se complètent bien.`);
  } else {
    challenges.push(`Vos éléments dominants sont différents — cela peut créer des frictions mais aussi de la complémentarité.`);
  }

  // Vérifier les carrés/oppositions entre Soleils
  const sunIndex1 = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 
                     'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces']
                     .indexOf(chart1.sun.sign);
  const sunIndex2 = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 
                     'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces']
                     .indexOf(chart2.sun.sign);
  const diff = Math.abs(sunIndex1 - sunIndex2);

  if (diff === 3 || diff === 9) {
    score -= 5;
    challenges.push(`Vos Soleils sont en carré — tension potentielle mais aussi opportunité de croissance.`);
  }
  if (diff === 6) {
    score += 5;
    strengths.push(`Vos Soleils sont opposés — attraction des contraires et complémentarité.`);
  }

  // Limiter le score entre 0 et 100
  score = Math.max(0, Math.min(100, score));

  const summary = score >= 75 
    ? `Excellente compatibilité ! Vous avez de nombreux points d'harmonie.`
    : score >= 50
    ? `Bonne compatibilité avec quelques défis à naviguer ensemble.`
    : `Compatibilité modérée — la relation demandera des efforts mais peut être enrichissante.`;

  return { score, strengths, challenges, summary };
}

export { STORAGE_KEYS };
