// ============================================
// AUREA - GEOCODING SERVICE
// ============================================
// Utilise OpenStreetMap/Nominatim pour trouver
// n'importe quelle ville dans le monde
// ============================================

export interface GeocodingResult {
  city: string;
  country: string;
  displayName: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

// ============================================
// TIMEZONE ESTIMATION
// ============================================

// Estime le timezone basé sur la longitude (approximatif mais suffisant)
function estimateTimezone(lat: number, lng: number, country: string): string {
  // Timezones connus par pays
  const countryTimezones: Record<string, string> = {
    'France': 'Europe/Paris',
    'Belgium': 'Europe/Brussels',
    'Switzerland': 'Europe/Zurich',
    'Germany': 'Europe/Berlin',
    'Italy': 'Europe/Rome',
    'Spain': 'Europe/Madrid',
    'Portugal': 'Europe/Lisbon',
    'United Kingdom': 'Europe/London',
    'Netherlands': 'Europe/Amsterdam',
    'Austria': 'Europe/Vienna',
    'Poland': 'Europe/Warsaw',
    'Czech Republic': 'Europe/Prague',
    'Czechia': 'Europe/Prague',
    'Greece': 'Europe/Athens',
    'Sweden': 'Europe/Stockholm',
    'Norway': 'Europe/Oslo',
    'Denmark': 'Europe/Copenhagen',
    'Finland': 'Europe/Helsinki',
    'Ireland': 'Europe/Dublin',
    'Russia': 'Europe/Moscow',
    'Ukraine': 'Europe/Kiev',
    'Romania': 'Europe/Bucharest',
    'Hungary': 'Europe/Budapest',
    'Turkey': 'Europe/Istanbul',
    
    'United States': lng < -115 ? 'America/Los_Angeles' : lng < -100 ? 'America/Denver' : lng < -85 ? 'America/Chicago' : 'America/New_York',
    'United States of America': lng < -115 ? 'America/Los_Angeles' : lng < -100 ? 'America/Denver' : lng < -85 ? 'America/Chicago' : 'America/New_York',
    'Canada': lng < -115 ? 'America/Vancouver' : lng < -90 ? 'America/Edmonton' : lng < -75 ? 'America/Toronto' : 'America/Halifax',
    'Mexico': 'America/Mexico_City',
    'Brazil': 'America/Sao_Paulo',
    'Argentina': 'America/Buenos_Aires',
    'Chile': 'America/Santiago',
    'Colombia': 'America/Bogota',
    'Peru': 'America/Lima',
    
    'Japan': 'Asia/Tokyo',
    'China': 'Asia/Shanghai',
    'South Korea': 'Asia/Seoul',
    'India': 'Asia/Kolkata',
    'Thailand': 'Asia/Bangkok',
    'Vietnam': 'Asia/Ho_Chi_Minh',
    'Indonesia': 'Asia/Jakarta',
    'Philippines': 'Asia/Manila',
    'Singapore': 'Asia/Singapore',
    'Malaysia': 'Asia/Kuala_Lumpur',
    'Hong Kong': 'Asia/Hong_Kong',
    'Taiwan': 'Asia/Taipei',
    'Israel': 'Asia/Jerusalem',
    'United Arab Emirates': 'Asia/Dubai',
    'Saudi Arabia': 'Asia/Riyadh',
    
    'Australia': lng < 130 ? 'Australia/Perth' : lng < 145 ? 'Australia/Adelaide' : 'Australia/Sydney',
    'New Zealand': 'Pacific/Auckland',
    
    'South Africa': 'Africa/Johannesburg',
    'Egypt': 'Africa/Cairo',
    'Morocco': 'Africa/Casablanca',
    'Nigeria': 'Africa/Lagos',
    'Kenya': 'Africa/Nairobi',
    'Algeria': 'Africa/Algiers',
    'Tunisia': 'Africa/Tunis',
  };

  // Check si on a le pays
  if (country && countryTimezones[country]) {
    const tz = countryTimezones[country];
    return typeof tz === 'string' ? tz : tz;
  }

  // Fallback: estimation par longitude
  const offset = Math.round(lng / 15);
  if (offset === 0) return 'Europe/London';
  if (offset === 1) return 'Europe/Paris';
  if (offset === 2) return 'Europe/Athens';
  if (offset === 3) return 'Europe/Moscow';
  if (offset >= 4 && offset <= 5) return 'Asia/Dubai';
  if (offset >= 5 && offset <= 6) return 'Asia/Kolkata';
  if (offset >= 7 && offset <= 8) return 'Asia/Bangkok';
  if (offset === 9) return 'Asia/Tokyo';
  if (offset === 10) return 'Australia/Sydney';
  if (offset === 12) return 'Pacific/Auckland';
  if (offset === -5) return 'America/New_York';
  if (offset === -6) return 'America/Chicago';
  if (offset === -7) return 'America/Denver';
  if (offset === -8) return 'America/Los_Angeles';
  
  return 'UTC';
}

// ============================================
// NOMINATIM API (OpenStreetMap)
// ============================================

export async function searchCities(query: string): Promise<GeocodingResult[]> {
  if (!query || query.length < 2) return [];

  try {
    // Nominatim API (gratuit, pas de clé API requise)
    // Rate limit: 1 requête/seconde
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?` +
      `q=${encodeURIComponent(query)}&` +
      `format=json&` +
      `addressdetails=1&` +
      `limit=8&` +
      `featuretype=city,town,village`,
      {
        headers: {
          'Accept-Language': 'fr',
          'User-Agent': 'Aurea Astrology App'
        }
      }
    );

    if (!response.ok) {
      throw new Error('Geocoding failed');
    }

    const data = await response.json();
    
    const results: GeocodingResult[] = data
      .filter((item: any) => {
        // Filtrer pour n'avoir que des lieux habités
        const type = item.type;
        return ['city', 'town', 'village', 'municipality', 'administrative'].includes(type) ||
               item.class === 'place' ||
               item.class === 'boundary';
      })
      .map((item: any) => {
        const lat = parseFloat(item.lat);
        const lng = parseFloat(item.lon);
        const address = item.address || {};
        
        // Construire le nom de la ville
        const city = address.city || address.town || address.village || 
                     address.municipality || address.county || item.name;
        const country = address.country || '';
        
        // Nom d'affichage propre
        let displayName = city;
        if (address.state && address.state !== city) {
          displayName += `, ${address.state}`;
        }
        if (country) {
          displayName += `, ${country}`;
        }
        
        return {
          city,
          country,
          displayName,
          latitude: lat,
          longitude: lng,
          timezone: estimateTimezone(lat, lng, country)
        };
      })
      // Dédupliquer par coordonnées (arrondi à 2 décimales)
      .filter((item: GeocodingResult, index: number, self: GeocodingResult[]) => {
        const key = `${item.latitude.toFixed(2)},${item.longitude.toFixed(2)}`;
        return index === self.findIndex(t => 
          `${t.latitude.toFixed(2)},${t.longitude.toFixed(2)}` === key
        );
      });

    return results;
  } catch (error) {
    console.error('Geocoding error:', error);
    return [];
  }
}

// ============================================
// DEBOUNCE HELPER
// ============================================

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// ============================================
// POPULAR CITIES (fallback rapide)
// ============================================

export const POPULAR_CITIES: GeocodingResult[] = [
  { city: 'Paris', country: 'France', displayName: 'Paris, France', latitude: 48.8566, longitude: 2.3522, timezone: 'Europe/Paris' },
  { city: 'Lyon', country: 'France', displayName: 'Lyon, France', latitude: 45.7640, longitude: 4.8357, timezone: 'Europe/Paris' },
  { city: 'Marseille', country: 'France', displayName: 'Marseille, France', latitude: 43.2965, longitude: 5.3698, timezone: 'Europe/Paris' },
  { city: 'Toulouse', country: 'France', displayName: 'Toulouse, France', latitude: 43.6047, longitude: 1.4442, timezone: 'Europe/Paris' },
  { city: 'Nice', country: 'France', displayName: 'Nice, France', latitude: 43.7102, longitude: 7.2620, timezone: 'Europe/Paris' },
  { city: 'Bordeaux', country: 'France', displayName: 'Bordeaux, France', latitude: 44.8378, longitude: -0.5792, timezone: 'Europe/Paris' },
  { city: 'Lille', country: 'France', displayName: 'Lille, France', latitude: 50.6292, longitude: 3.0573, timezone: 'Europe/Paris' },
  { city: 'Nantes', country: 'France', displayName: 'Nantes, France', latitude: 47.2184, longitude: -1.5536, timezone: 'Europe/Paris' },
  { city: 'London', country: 'UK', displayName: 'London, UK', latitude: 51.5074, longitude: -0.1278, timezone: 'Europe/London' },
  { city: 'New York', country: 'USA', displayName: 'New York, USA', latitude: 40.7128, longitude: -74.0060, timezone: 'America/New_York' },
];
