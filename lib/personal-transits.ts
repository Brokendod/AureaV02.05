// ============================================
// AUREA - SYSTÈME DE TRANSITS PERSONNALISÉS
// ============================================
// Analyse des transits actuels vs thème natal
// ============================================

import { ZodiacSign, Planet, getCurrentTransits, NatalChart } from './astro';

// ============================================
// TYPES
// ============================================

export type AspectType = 'conjunction' | 'opposition' | 'trine' | 'square' | 'sextile';

export interface PersonalTransit {
  id: string;
  transitPlanet: Planet;
  transitSign: ZodiacSign;
  transitDegree: number;
  natalPlanet: Planet | 'Ascendant';
  natalSign: ZodiacSign;
  natalDegree: number;
  aspectType: AspectType | null;
  orb: number;
  isExact: boolean;
  intensity: 'low' | 'medium' | 'high' | 'critical';
  interpretation: {
    title: string;
    summary: string;
    detailed: string;
    advice: string;
    duration: string;
  };
  category: 'opportunity' | 'challenge' | 'transformation' | 'growth' | 'reflection';
  startDate?: Date;
  peakDate?: Date;
  endDate?: Date;
}

export interface DailyTransitSummary {
  date: Date;
  moonSign: ZodiacSign;
  moonPhase: string;
  overallEnergy: 'challenging' | 'neutral' | 'supportive' | 'powerful';
  headline: string;
  personalTransits: PersonalTransit[];
  collectiveTransits: CollectiveTransit[];
  advice: string;
  luckyHours: string[];
  focusAreas: string[];
}

export interface CollectiveTransit {
  planet: Planet;
  event: string;
  description: string;
  startDate: Date;
  endDate?: Date;
}

// ============================================
// CALCUL DES ASPECTS
// ============================================

const ASPECT_ORBS: Record<AspectType, number> = {
  conjunction: 8,
  opposition: 8,
  trine: 7,
  square: 7,
  sextile: 5,
};

const ASPECT_ANGLES: Record<AspectType, number> = {
  conjunction: 0,
  opposition: 180,
  trine: 120,
  square: 90,
  sextile: 60,
};

function getSignDegree(sign: ZodiacSign, degree: number): number {
  const signs: ZodiacSign[] = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 
                               'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  const signIndex = signs.indexOf(sign);
  return signIndex * 30 + degree;
}

function calculateAspect(
  transitSign: ZodiacSign, 
  transitDegree: number, 
  natalSign: ZodiacSign, 
  natalDegree: number
): { aspect: AspectType | null; orb: number } {
  const transitAbsolute = getSignDegree(transitSign, transitDegree);
  const natalAbsolute = getSignDegree(natalSign, natalDegree);
  
  let diff = Math.abs(transitAbsolute - natalAbsolute);
  if (diff > 180) diff = 360 - diff;
  
  for (const [aspect, angle] of Object.entries(ASPECT_ANGLES) as [AspectType, number][]) {
    const orb = Math.abs(diff - angle);
    if (orb <= ASPECT_ORBS[aspect]) {
      return { aspect, orb };
    }
  }
  
  return { aspect: null, orb: 0 };
}

// ============================================
// INTERPRÉTATIONS DES TRANSITS
// ============================================

interface TransitInterpretation {
  title: string;
  summary: string;
  detailed: string;
  advice: string;
  category: PersonalTransit['category'];
}

const TRANSIT_INTERPRETATIONS: Record<Planet, Record<Planet | 'Ascendant', Record<AspectType, TransitInterpretation>>> = {
  Sun: {
    Sun: {
      conjunction: {
        title: "Retour Solaire ☀️",
        summary: "C'est ton anniversaire cosmique ! Un nouveau cycle commence.",
        detailed: "Le Soleil revient à sa position natale, marquant le début d'une nouvelle année personnelle. C'est un moment de renouveau, de clarté sur qui tu es et ce que tu veux accomplir. L'énergie est favorable pour définir tes intentions pour l'année à venir.",
        advice: "Prends le temps de réfléchir à tes objectifs. C'est le moment idéal pour un nouveau départ.",
        category: 'growth'
      },
      opposition: {
        title: "Bilan de Mi-Année",
        summary: "Temps de faire le point sur ta direction de vie.",
        detailed: "Six mois après ton anniversaire, le Soleil t'invite à évaluer tes progrès. As-tu suivi le cap que tu t'étais fixé ? C'est un moment de réajustement potentiel.",
        advice: "Fais le bilan de tes accomplissements et ajuste ta trajectoire si nécessaire.",
        category: 'reflection'
      },
      trine: {
        title: "Flow Créatif",
        summary: "L'énergie coule naturellement pour t'exprimer.",
        detailed: "Le Soleil en transit harmonieux avec ton Soleil natal facilite l'expression de qui tu es vraiment. C'est un moment où tu te sens aligné, confiant, capable.",
        advice: "Profite de cette énergie pour avancer sur tes projets personnels.",
        category: 'opportunity'
      },
      square: {
        title: "Tension Identitaire",
        summary: "Des défis qui te poussent à affirmer qui tu es.",
        detailed: "Cette tension temporaire entre le Soleil en transit et ton Soleil natal peut créer des frictions avec des figures d'autorité ou des remises en question de ta direction. C'est un appel à te réaffirmer.",
        advice: "Reste centré sur tes valeurs. Les obstacles sont des opportunités de clarifier ta position.",
        category: 'challenge'
      },
      sextile: {
        title: "Opportunité d'Expression",
        summary: "Portes ouvertes pour montrer qui tu es.",
        detailed: "Un aspect doux qui facilite les connexions et les opportunités. C'est un bon moment pour les entretiens, les présentations, tout ce qui te met en avant.",
        advice: "Saisis les opportunités qui se présentent. Tu es vu favorablement.",
        category: 'opportunity'
      }
    },
    Moon: {
      conjunction: {
        title: "Lumière sur tes Émotions",
        summary: "Tes besoins émotionnels sont éclairés.",
        detailed: "Le Soleil illumine ta Lune natale, mettant en lumière tes besoins émotionnels, ta vie domestique, tes patterns relationnels. C'est un moment de prise de conscience.",
        advice: "Prends soin de toi. C'est le moment d'honorer ce dont tu as vraiment besoin.",
        category: 'reflection'
      },
      opposition: {
        title: "Équilibre Vie Perso/Pro",
        summary: "Tension entre tes besoins et tes obligations.",
        detailed: "Le Soleil oppose ta Lune, créant une tension entre ce que tu veux faire (Soleil) et ce dont tu as besoin émotionnellement (Lune). Travail vs famille, ambition vs confort.",
        advice: "Cherche l'équilibre plutôt que de choisir un extrême.",
        category: 'challenge'
      },
      trine: {
        title: "Harmonie Intérieure",
        summary: "Ta tête et ton cœur sont alignés.",
        detailed: "Un moment rare où tes désirs conscients et tes besoins émotionnels s'accordent. Tu te sens entier, en paix avec toi-même.",
        advice: "Savoure cet alignement. Prends des décisions importantes maintenant.",
        category: 'opportunity'
      },
      square: {
        title: "Conflit Intérieur",
        summary: "Tension entre ce que tu veux et ce que tu ressens.",
        detailed: "Ce que tu penses vouloir peut être en conflit avec ce dont tu as vraiment besoin. Irritabilité possible, sentiment d'être tiré dans deux directions.",
        advice: "Écoute tes émotions avant de forcer les choses. Elles ont quelque chose à te dire.",
        category: 'challenge'
      },
      sextile: {
        title: "Connexion Facile",
        summary: "Relations harmonieuses, bien-être émotionnel.",
        detailed: "Un aspect doux qui favorise les échanges émotionnels positifs, les moments en famille, la connexion avec les femmes de ta vie.",
        advice: "Bon moment pour les conversations importantes avec tes proches.",
        category: 'opportunity'
      }
    },
    Ascendant: {
      conjunction: {
        title: "Spotlight sur Toi",
        summary: "Tu es remarqué, ta présence rayonne.",
        detailed: "Le Soleil traverse ton Ascendant, te mettant littéralement en lumière. C'est un moment de visibilité accrue, où les autres te voient vraiment.",
        advice: "Profite de cette visibilité pour faire une bonne impression.",
        category: 'opportunity'
      },
      opposition: {
        title: "Focus sur les Autres",
        summary: "L'attention se porte sur tes relations.",
        detailed: "Le Soleil éclaire ta maison 7, mettant l'accent sur tes partenariats, tes relations one-on-one. C'est un moment pour les autres plus que pour toi.",
        advice: "Sois présent pour tes partenaires. Ce n'est pas le moment de tout ramener à toi.",
        category: 'reflection'
      },
      trine: {
        title: "Expression Naturelle",
        summary: "Tu es toi-même sans effort.",
        detailed: "L'énergie solaire soutient ton expression naturelle. Tu te présentes au monde avec confiance et authenticité.",
        advice: "C'est le moment de te montrer tel que tu es.",
        category: 'opportunity'
      },
      square: {
        title: "Ajustements Nécessaires",
        summary: "Friction entre ton image et ta direction.",
        detailed: "Comment tu te présentes peut être en décalage avec où tu veux aller. Des ajustements sont nécessaires.",
        advice: "Réévalue comment tu te présentes au monde.",
        category: 'challenge'
      },
      sextile: {
        title: "Portes Ouvertes",
        summary: "Les opportunités viennent naturellement.",
        detailed: "Un aspect favorable qui facilite les nouvelles rencontres et les opportunités d'être vu favorablement.",
        advice: "Sors de ta zone de confort, les retours seront positifs.",
        category: 'opportunity'
      }
    },
    Mercury: {
      conjunction: { title: "Clarté Mentale", summary: "Moment idéal pour communiquer et apprendre.", detailed: "Le Soleil illumine ton Mercure natal, amplifiant tes capacités mentales et communicatives.", advice: "Lance les conversations importantes maintenant.", category: 'opportunity' },
      opposition: { title: "Perspectives Différentes", summary: "Confrontation d'idées avec les autres.", detailed: "Tes idées peuvent être challengées par d'autres perspectives.", advice: "Écoute avant de défendre ta position.", category: 'reflection' },
      trine: { title: "Pensée Fluide", summary: "Les idées viennent facilement.", detailed: "Ton esprit est vif et ta communication efficace.", advice: "Profite pour écrire, négocier, apprendre.", category: 'opportunity' },
      square: { title: "Malentendus Possibles", summary: "Communication tendue.", detailed: "Risque de mauvaise interprétation de tes mots.", advice: "Sois extra clair dans ta communication.", category: 'challenge' },
      sextile: { title: "Échanges Positifs", summary: "Conversations productives.", detailed: "Bon moment pour les discussions et l'apprentissage.", advice: "Engage les dialogues importants.", category: 'opportunity' }
    },
    Venus: {
      conjunction: { title: "Amour en Lumière", summary: "Ta vie amoureuse et tes valeurs sont illuminées.", detailed: "Le Soleil met en lumière ta Vénus natale, favorisant l'amour, la beauté, les plaisirs.", advice: "Exprime ton affection et profite des plaisirs de la vie.", category: 'opportunity' },
      opposition: { title: "Balance Donner/Recevoir", summary: "Évaluation de tes relations.", detailed: "Est-ce équilibré dans tes relations ? Ce transit pose la question.", advice: "Rééquilibre si nécessaire.", category: 'reflection' },
      trine: { title: "Grâce Sociale", summary: "Charme naturel et harmonie.", detailed: "Tu es particulièrement charmant et attirant en ce moment.", advice: "Parfait pour les rendez-vous et les événements sociaux.", category: 'opportunity' },
      square: { title: "Tensions Relationnelles", summary: "Friction dans les relations ou les finances.", detailed: "Possible désaccord sur les valeurs ou l'argent.", advice: "Ne force pas les résolutions maintenant.", category: 'challenge' },
      sextile: { title: "Douceur Quotidienne", summary: "Petits plaisirs et connexions agréables.", detailed: "Un transit léger qui apporte des moments doux.", advice: "Savoure les petites joies.", category: 'opportunity' }
    },
    Mars: {
      conjunction: { title: "Énergie Maximum", summary: "Boost de vitalité et de motivation.", detailed: "Le Soleil active ton Mars natal, déclenchant une vague d'énergie et de volonté d'agir.", advice: "Canalise cette énergie dans l'action constructive.", category: 'growth' },
      opposition: { title: "Confrontation", summary: "Tensions possibles avec les autres.", detailed: "Tes désirs peuvent entrer en conflit avec ceux des autres.", advice: "Choisis tes batailles. Tout ne mérite pas un combat.", category: 'challenge' },
      trine: { title: "Action Efficace", summary: "L'énergie coule vers l'accomplissement.", detailed: "Moment favorable pour avancer sur tes objectifs.", advice: "Agis maintenant, les résultats suivront.", category: 'opportunity' },
      square: { title: "Frustration", summary: "Obstacles à ta volonté.", detailed: "Des blocages peuvent créer de la frustration.", advice: "Patience. Trouve des voies alternatives.", category: 'challenge' },
      sextile: { title: "Motivation Douce", summary: "Énergie disponible pour tes projets.", detailed: "Un soutien subtil pour tes initiatives.", advice: "Avance pas à pas, avec constance.", category: 'opportunity' }
    },
    Jupiter: {
      conjunction: { title: "Expansion Majeure", summary: "Période de croissance et d'opportunités.", detailed: "Le Soleil active ton Jupiter natal, ouvrant des portes et amplifiant ta chance.", advice: "Pense grand. C'est le moment d'élargir tes horizons.", category: 'growth' },
      opposition: { title: "Excès Possible", summary: "Attention à l'over-optimisme.", detailed: "Tendance à en faire trop ou à promettre plus que tu ne peux tenir.", advice: "Reste réaliste malgré l'enthousiasme.", category: 'reflection' },
      trine: { title: "Chance Naturelle", summary: "Les choses tournent en ta faveur.", detailed: "Un des meilleurs transits pour les opportunités et la croissance.", advice: "Dis oui aux opportunités qui se présentent.", category: 'opportunity' },
      square: { title: "Croissance Inconfortable", summary: "Expansion qui demande des ajustements.", detailed: "La croissance peut venir avec des défis à relever.", advice: "Vois les obstacles comme des opportunités de grandir.", category: 'growth' },
      sextile: { title: "Portes Entrouvertes", summary: "Petites opportunités à saisir.", detailed: "Des chances subtiles qui méritent attention.", advice: "Sois attentif aux signes positifs.", category: 'opportunity' }
    },
    Saturn: {
      conjunction: { title: "Test de Maturité", summary: "Le moment de prouver ce que tu vaux.", detailed: "Le Soleil active ton Saturne natal, testant ta structure, ta discipline, ton intégrité.", advice: "Assume tes responsabilités. Ce que tu bâtis maintenant durera.", category: 'transformation' },
      opposition: { title: "Limites Évidentes", summary: "Confrontation avec les restrictions.", detailed: "Les limites — les tiennes ou celles imposées par d'autres — sont en lumière.", advice: "Accepte ce que tu ne peux pas changer, travaille sur le reste.", category: 'reflection' },
      trine: { title: "Stabilité Soutenue", summary: "Structure et discipline récompensées.", detailed: "Tes efforts de long terme portent leurs fruits.", advice: "Continue sur ta lancée disciplinée.", category: 'opportunity' },
      square: { title: "Obstacles Structurels", summary: "Défis liés à l'autorité ou aux responsabilités.", detailed: "Des blocages peuvent sembler insurmontables.", advice: "Persévère. Ces défis te renforcent.", category: 'challenge' },
      sextile: { title: "Progrès Solide", summary: "Avancement stable vers tes objectifs.", detailed: "Les efforts constants sont soutenus.", advice: "Maintiens le cap, pas à pas.", category: 'opportunity' }
    },
    Uranus: {
      conjunction: { title: "Éveil Soudain", summary: "Insights et changements inattendus.", detailed: "Le Soleil active ton Uranus natal, provoquant des prises de conscience ou des changements soudains.", advice: "Reste ouvert à l'inattendu. Libère-toi des anciennes contraintes.", category: 'transformation' },
      opposition: { title: "Rupture Nécessaire", summary: "Tension entre stabilité et changement.", detailed: "Ce qui ne te sert plus peut tomber.", advice: "Laisse partir ce qui doit partir.", category: 'transformation' },
      trine: { title: "Innovation Facile", summary: "Idées originales bien reçues.", detailed: "Ton originalité est acceptée et appréciée.", advice: "Partage tes idées uniques.", category: 'opportunity' },
      square: { title: "Perturbations", summary: "Instabilité et changements forcés.", detailed: "L'imprévu peut déstabiliser.", advice: "Trouve la flexibilité dans l'instabilité.", category: 'challenge' },
      sextile: { title: "Fraîcheur Bienvenue", summary: "Petits changements positifs.", detailed: "De nouvelles perspectives s'ouvrent subtilement.", advice: "Essaie quelque chose de nouveau.", category: 'opportunity' }
    },
    Neptune: {
      conjunction: { title: "Inspiration Spirituelle", summary: "Connexion accrue à l'invisible.", detailed: "Le Soleil illumine ton Neptune natal, renforçant intuition, créativité, spiritualité.", advice: "Fais confiance à ton intuition. Crée. Rêve.", category: 'growth' },
      opposition: { title: "Confusion Possible", summary: "Difficulté à voir clairement.", detailed: "La réalité peut sembler floue ou décevante.", advice: "Ne prends pas de décisions majeures maintenant.", category: 'reflection' },
      trine: { title: "Magie Quotidienne", summary: "Connexion douce au mystique.", detailed: "La beauté et le sens sont plus accessibles.", advice: "Laisse-toi guider par ta créativité.", category: 'opportunity' },
      square: { title: "Illusions Challengées", summary: "Ce que tu croyais peut être remis en question.", detailed: "Certaines illusions peuvent se dissiper.", advice: "Accepte la réalité, même si elle déçoit.", category: 'challenge' },
      sextile: { title: "Sensibilité Accrue", summary: "Réceptivité aux signes subtils.", detailed: "Ton intuition capte des choses importantes.", advice: "Écoute tes rêves et impressions.", category: 'opportunity' }
    },
    Pluto: {
      conjunction: { title: "Transformation Profonde", summary: "Rencontre avec ton pouvoir personnel.", detailed: "Le Soleil active ton Pluton natal, mettant en lumière tes zones de pouvoir et de transformation.", advice: "Regarde tes ombres en face. Le vrai pouvoir vient de là.", category: 'transformation' },
      opposition: { title: "Confrontation au Pouvoir", summary: "Dynamiques de pouvoir avec les autres.", detailed: "Luttes de pouvoir possibles dans les relations.", advice: "Ne manipule pas. Ne te laisse pas manipuler.", category: 'challenge' },
      trine: { title: "Pouvoir Personnel", summary: "Accès facilité à ta force intérieure.", detailed: "Tu peux transformer les situations avec moins d'effort.", advice: "Utilise ton influence positivement.", category: 'opportunity' },
      square: { title: "Crise de Pouvoir", summary: "Tensions intenses autour du contrôle.", detailed: "Des situations peuvent sembler hors de contrôle.", advice: "Lâche prise sur ce que tu ne contrôles pas.", category: 'challenge' },
      sextile: { title: "Transformation Douce", summary: "Évolution subtile mais réelle.", detailed: "Des changements positifs s'opèrent en douceur.", advice: "Accompagne ta transformation.", category: 'growth' }
    }
  },
  
  // ... Les autres planètes en transit (Moon, Mercury, Venus, Mars, etc.)
  // Pour garder le fichier gérable, je crée des interprétations par défaut pour les autres
  Moon: {} as Record<Planet | 'Ascendant', Record<AspectType, TransitInterpretation>>,
  Mercury: {} as Record<Planet | 'Ascendant', Record<AspectType, TransitInterpretation>>,
  Venus: {} as Record<Planet | 'Ascendant', Record<AspectType, TransitInterpretation>>,
  Mars: {} as Record<Planet | 'Ascendant', Record<AspectType, TransitInterpretation>>,
  Jupiter: {} as Record<Planet | 'Ascendant', Record<AspectType, TransitInterpretation>>,
  Saturn: {} as Record<Planet | 'Ascendant', Record<AspectType, TransitInterpretation>>,
  Uranus: {} as Record<Planet | 'Ascendant', Record<AspectType, TransitInterpretation>>,
  Neptune: {} as Record<Planet | 'Ascendant', Record<AspectType, TransitInterpretation>>,
  Pluto: {} as Record<Planet | 'Ascendant', Record<AspectType, TransitInterpretation>>,
};

// ============================================
// GÉNÉRATION DES TRANSITS PERSONNELS
// ============================================

function getDefaultInterpretation(
  transitPlanet: Planet,
  natalPlanet: Planet | 'Ascendant',
  aspect: AspectType
): TransitInterpretation {
  const planetNames: Record<Planet | 'Ascendant', string> = {
    Sun: 'Soleil', Moon: 'Lune', Mercury: 'Mercure', Venus: 'Vénus',
    Mars: 'Mars', Jupiter: 'Jupiter', Saturn: 'Saturne',
    Uranus: 'Uranus', Neptune: 'Neptune', Pluto: 'Pluton', Ascendant: 'Ascendant'
  };
  
  const aspectDescriptions: Record<AspectType, { nature: string; keyword: string }> = {
    conjunction: { nature: 'fusion', keyword: 'intensification' },
    opposition: { nature: 'tension', keyword: 'équilibre' },
    trine: { nature: 'harmonie', keyword: 'facilité' },
    square: { nature: 'défi', keyword: 'croissance' },
    sextile: { nature: 'opportunité', keyword: 'ouverture' }
  };
  
  const aspectInfo = aspectDescriptions[aspect];
  const transitName = planetNames[transitPlanet];
  const natalName = planetNames[natalPlanet];
  
  return {
    title: `${transitName} ${aspect === 'conjunction' ? 'conjoint' : aspect === 'opposition' ? 'oppose' : aspect === 'trine' ? 'trigone' : aspect === 'square' ? 'carré' : 'sextile'} ${natalName}`,
    summary: `${aspectInfo.nature.charAt(0).toUpperCase() + aspectInfo.nature.slice(1)} entre l'énergie de ${transitName} et ton ${natalName} natal.`,
    detailed: `${transitName} en transit forme un aspect de ${aspectInfo.nature} avec ton ${natalName} natal. Cette configuration apporte une ${aspectInfo.keyword} dans les domaines régis par ces deux planètes. L'énergie de ${transitName} (${getTransitPlanetMeaning(transitPlanet)}) interagit avec ton ${natalName} natal (${getNatalPlanetMeaning(natalPlanet)}).`,
    advice: aspect === 'trine' || aspect === 'sextile' 
      ? 'Profite de cette énergie favorable pour avancer sur tes projets.'
      : aspect === 'conjunction'
        ? 'Moment d\'intensification — reste conscient de cette énergie.'
        : 'Utilise cette tension comme un catalyseur de croissance.',
    category: aspect === 'trine' || aspect === 'sextile' ? 'opportunity' 
           : aspect === 'conjunction' ? 'growth'
           : aspect === 'square' ? 'challenge' : 'reflection'
  };
}

function getTransitPlanetMeaning(planet: Planet): string {
  const meanings: Record<Planet, string> = {
    Sun: 'vitalité et conscience de soi',
    Moon: 'émotions et besoins',
    Mercury: 'communication et pensée',
    Venus: 'amour et valeurs',
    Mars: 'action et désir',
    Jupiter: 'expansion et chance',
    Saturn: 'structure et leçons',
    Uranus: 'changement et libération',
    Neptune: 'rêves et intuition',
    Pluto: 'transformation et pouvoir'
  };
  return meanings[planet];
}

function getNatalPlanetMeaning(planet: Planet | 'Ascendant'): string {
  const meanings: Record<Planet | 'Ascendant', string> = {
    Sun: 'ton identité profonde',
    Moon: 'tes besoins émotionnels',
    Mercury: 'ta façon de penser',
    Venus: 'ta façon d\'aimer',
    Mars: 'ta façon d\'agir',
    Jupiter: 'ta zone d\'expansion',
    Saturn: 'tes responsabilités',
    Uranus: 'ton besoin de liberté',
    Neptune: 'ta spiritualité',
    Pluto: 'ton pouvoir de transformation',
    Ascendant: 'ta façon de te présenter au monde'
  };
  return meanings[planet];
}

function getTransitIntensity(
  transitPlanet: Planet,
  aspect: AspectType,
  orb: number
): PersonalTransit['intensity'] {
  const planetWeight: Record<Planet, number> = {
    Sun: 8, Moon: 6, Mercury: 4, Venus: 5, Mars: 6,
    Jupiter: 7, Saturn: 8, Uranus: 7, Neptune: 6, Pluto: 8
  };
  
  const aspectWeight: Record<AspectType, number> = {
    conjunction: 10, opposition: 8, square: 7, trine: 5, sextile: 3
  };
  
  const orbFactor = 1 - (orb / 10);
  const score = planetWeight[transitPlanet] * aspectWeight[aspect] * orbFactor;
  
  if (score >= 60) return 'critical';
  if (score >= 40) return 'high';
  if (score >= 20) return 'medium';
  return 'low';
}

function getTransitDuration(transitPlanet: Planet): string {
  const durations: Record<Planet, string> = {
    Sun: '1-2 jours',
    Moon: 'Quelques heures',
    Mercury: '1-3 jours',
    Venus: '2-4 jours',
    Mars: '3-5 jours',
    Jupiter: '2-3 semaines',
    Saturn: '3-4 semaines',
    Uranus: '1-2 mois',
    Neptune: '2-3 mois',
    Pluto: '3-6 mois'
  };
  return durations[transitPlanet];
}

export function calculatePersonalTransits(natalChart: NatalChart): PersonalTransit[] {
  const currentTransits = getCurrentTransits();
  const personalTransits: PersonalTransit[] = [];
  
  const transitPlanets: Planet[] = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'];
  const natalPoints: (Planet | 'Ascendant')[] = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Ascendant'];
  
  for (const transitPlanet of transitPlanets) {
    const transitPosition = currentTransits[transitPlanet];
    
    for (const natalPoint of natalPoints) {
      let natalPosition;
      if (natalPoint === 'Ascendant') {
        natalPosition = { sign: natalChart.rising.sign, degree: natalChart.rising.degree };
      } else {
        natalPosition = natalChart.planets[natalPoint];
      }
      
      const { aspect, orb } = calculateAspect(
        transitPosition.sign,
        transitPosition.degree,
        natalPosition.sign,
        natalPosition.degree
      );
      
      if (aspect) {
        // Get interpretation
        let interpretation: TransitInterpretation;
        
        if (TRANSIT_INTERPRETATIONS[transitPlanet]?.[natalPoint]?.[aspect]) {
          interpretation = TRANSIT_INTERPRETATIONS[transitPlanet][natalPoint][aspect];
        } else {
          interpretation = getDefaultInterpretation(transitPlanet, natalPoint, aspect);
        }
        
        personalTransits.push({
          id: `${transitPlanet}-${natalPoint}-${aspect}`,
          transitPlanet,
          transitSign: transitPosition.sign,
          transitDegree: transitPosition.degree,
          natalPlanet: natalPoint,
          natalSign: natalPosition.sign,
          natalDegree: natalPosition.degree,
          aspectType: aspect,
          orb,
          isExact: orb < 1,
          intensity: getTransitIntensity(transitPlanet, aspect, orb),
          interpretation: {
            ...interpretation,
            duration: getTransitDuration(transitPlanet)
          },
          category: interpretation.category
        });
      }
    }
  }
  
  // Sort by intensity
  return personalTransits.sort((a, b) => {
    const intensityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    return intensityOrder[a.intensity] - intensityOrder[b.intensity];
  });
}

// ============================================
// RÉSUMÉ QUOTIDIEN
// ============================================

export function generateDailyTransitSummary(natalChart: NatalChart): DailyTransitSummary {
  const personalTransits = calculatePersonalTransits(natalChart);
  const currentTransits = getCurrentTransits();
  const moonSign = currentTransits.Moon.sign;
  
  // Calculate moon phase (simplified)
  const now = new Date();
  const lunarCycle = 29.53; // days
  const referenceNewMoon = new Date('2024-01-11'); // Known new moon
  const daysSinceNewMoon = (now.getTime() - referenceNewMoon.getTime()) / (1000 * 60 * 60 * 24);
  const moonPhaseDay = daysSinceNewMoon % lunarCycle;
  
  let moonPhase: string;
  if (moonPhaseDay < 1.85) moonPhase = 'Nouvelle Lune 🌑';
  else if (moonPhaseDay < 7.38) moonPhase = 'Premier Croissant 🌒';
  else if (moonPhaseDay < 11.07) moonPhase = 'Premier Quartier 🌓';
  else if (moonPhaseDay < 14.77) moonPhase = 'Lune Gibbeuse 🌔';
  else if (moonPhaseDay < 16.61) moonPhase = 'Pleine Lune 🌕';
  else if (moonPhaseDay < 22.14) moonPhase = 'Lune Gibbeuse 🌖';
  else if (moonPhaseDay < 25.84) moonPhase = 'Dernier Quartier 🌗';
  else moonPhase = 'Dernier Croissant 🌘';
  
  // Determine overall energy
  const criticalCount = personalTransits.filter(t => t.intensity === 'critical').length;
  const highCount = personalTransits.filter(t => t.intensity === 'high').length;
  const challengeCount = personalTransits.filter(t => t.category === 'challenge').length;
  const opportunityCount = personalTransits.filter(t => t.category === 'opportunity').length;
  
  let overallEnergy: DailyTransitSummary['overallEnergy'];
  if (criticalCount > 0) overallEnergy = 'powerful';
  else if (challengeCount > opportunityCount) overallEnergy = 'challenging';
  else if (opportunityCount > challengeCount) overallEnergy = 'supportive';
  else overallEnergy = 'neutral';
  
  // Generate headline
  const topTransit = personalTransits[0];
  let headline: string;
  
  if (topTransit) {
    headline = topTransit.interpretation.title;
  } else {
    headline = `Lune en ${moonSign} — ${getMoonSignEnergy(moonSign)}`;
  }
  
  // Generate advice based on overall picture
  let advice: string;
  if (overallEnergy === 'powerful') {
    advice = "Journée d'intensité. Les énergies sont fortes — canalise-les consciemment.";
  } else if (overallEnergy === 'challenging') {
    advice = "Quelques défis à naviguer aujourd'hui. Reste centré et patient.";
  } else if (overallEnergy === 'supportive') {
    advice = "L'énergie est favorable. Avance sur tes projets importants.";
  } else {
    advice = "Journée équilibrée. Bon moment pour la routine et la consolidation.";
  }
  
  // Focus areas based on activated natal planets
  const focusAreas = [...new Set(personalTransits.slice(0, 3).map(t => {
    const areas: Record<Planet | 'Ascendant', string> = {
      Sun: 'Identité & Direction',
      Moon: 'Émotions & Bien-être',
      Mercury: 'Communication & Décisions',
      Venus: 'Relations & Valeurs',
      Mars: 'Action & Énergie',
      Jupiter: 'Croissance & Opportunités',
      Saturn: 'Responsabilités & Structure',
      Uranus: 'Changement & Innovation',
      Neptune: 'Intuition & Créativité',
      Pluto: 'Transformation & Pouvoir',
      Ascendant: 'Image & Présence'
    };
    return areas[t.natalPlanet];
  }))];
  
  return {
    date: new Date(),
    moonSign,
    moonPhase,
    overallEnergy,
    headline,
    personalTransits,
    collectiveTransits: [], // À implémenter avec les rétrogrades, etc.
    advice,
    luckyHours: getLuckyHours(moonSign),
    focusAreas
  };
}

function getMoonSignEnergy(sign: ZodiacSign): string {
  const energies: Record<ZodiacSign, string> = {
    Aries: "Énergie dynamique et initiative",
    Taurus: "Stabilité et plaisirs sensoriels",
    Gemini: "Curiosité et communication",
    Cancer: "Sensibilité et soin de soi",
    Leo: "Créativité et expression",
    Virgo: "Organisation et amélioration",
    Libra: "Harmonie et relations",
    Scorpio: "Profondeur et transformation",
    Sagittarius: "Expansion et aventure",
    Capricorn: "Discipline et ambition",
    Aquarius: "Innovation et liberté",
    Pisces: "Intuition et rêverie"
  };
  return energies[sign];
}

function getLuckyHours(moonSign: ZodiacSign): string[] {
  // Simplified lucky hours based on moon sign element
  const element = getElement(moonSign);
  const hours: Record<string, string[]> = {
    Fire: ['6h-8h', '12h-14h'],
    Earth: ['9h-11h', '15h-17h'],
    Air: ['10h-12h', '16h-18h'],
    Water: ['7h-9h', '20h-22h']
  };
  return hours[element] || ['12h-14h'];
}

function getElement(sign: ZodiacSign): string {
  const elements: Record<ZodiacSign, string> = {
    Aries: 'Fire', Taurus: 'Earth', Gemini: 'Air', Cancer: 'Water',
    Leo: 'Fire', Virgo: 'Earth', Libra: 'Air', Scorpio: 'Water',
    Sagittarius: 'Fire', Capricorn: 'Earth', Aquarius: 'Air', Pisces: 'Water'
  };
  return elements[sign];
}
