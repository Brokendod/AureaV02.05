// lib/houses-interpretations.ts
// Interprétations détaillées des 12 maisons astrologiques

import { ZodiacSign, Planet } from './astro';

// ========== TYPES ==========

export interface HouseInterpretation {
  number: number;
  name: string;
  traditionalName: string;
  keywords: string[];
  lifeAreas: string[];
  question: string; // La question existentielle de cette maison
  description: string;
  signOnCusp: {
    [key in ZodiacSign]: {
      approach: string;
      strengths: string[];
      challenges: string[];
    };
  };
  planetsIn: {
    [key in Planet]?: {
      meaning: string;
      gifts: string[];
      lessons: string[];
    };
  };
  emptyHouse: string;
}

// ========== INTERPRÉTATIONS DES MAISONS ==========

export const HOUSES: HouseInterpretation[] = [
  // ===== MAISON 1 =====
  {
    number: 1,
    name: 'Maison I',
    traditionalName: 'L\'Ascendant',
    keywords: ['identité', 'apparence', 'première impression', 'corps physique', 'ego'],
    lifeAreas: ['Apparence physique', 'Personnalité visible', 'Approche de la vie', 'Vitalité'],
    question: 'Qui suis-je et comment me présente-je au monde ?',
    description: 'La Maison I représente votre masque social, la façon dont vous vous présentez spontanément aux autres. C\'est votre carte de visite cosmique, votre première impression. L\'Ascendant et les planètes ici colorent profondément votre personnalité visible et votre approche instinctive de la vie.',
    signOnCusp: {
      Aries: {
        approach: 'Vous abordez la vie avec énergie, courage et une soif d\'action. Votre présence est dynamique et affirmée.',
        strengths: ['Courage naturel', 'Initiative spontanée', 'Énergie contagieuse', 'Authenticité directe'],
        challenges: ['Impatience', 'Impulsivité', 'Tendance à la confrontation', 'Difficulté à écouter']
      },
      Taurus: {
        approach: 'Vous abordez la vie avec calme, sensualité et un besoin de sécurité. Votre présence est apaisante et stable.',
        strengths: ['Fiabilité', 'Sens pratique', 'Patience', 'Charme naturel'],
        challenges: ['Résistance au changement', 'Possessivité', 'Entêtement', 'Lenteur à démarrer']
      },
      Gemini: {
        approach: 'Vous abordez la vie avec curiosité, adaptabilité et un besoin de communication. Votre présence est vive et stimulante.',
        strengths: ['Intelligence vive', 'Adaptabilité', 'Communication facile', 'Jeunesse d\'esprit'],
        challenges: ['Dispersion', 'Superficialité possible', 'Nervosité', 'Inconstance']
      },
      Cancer: {
        approach: 'Vous abordez la vie avec sensibilité, protection et un besoin de sécurité émotionnelle. Votre présence est nourrissante.',
        strengths: ['Intuition développée', 'Empathie naturelle', 'Capacité de protection', 'Mémoire émotionnelle'],
        challenges: ['Hypersensibilité', 'Tendance défensive', 'Humeurs changeantes', 'Attachement au passé']
      },
      Leo: {
        approach: 'Vous abordez la vie avec confiance, créativité et un besoin de reconnaissance. Votre présence est rayonnante et charismatique.',
        strengths: ['Charisme naturel', 'Générosité', 'Créativité expressive', 'Leadership'],
        challenges: ['Besoin d\'attention', 'Orgueil', 'Dramatisation', 'Difficulté avec la critique']
      },
      Virgo: {
        approach: 'Vous abordez la vie avec analyse, service et un besoin de perfection. Votre présence est discrète mais efficace.',
        strengths: ['Sens du détail', 'Utilité pratique', 'Modestie', 'Capacité d\'analyse'],
        challenges: ['Autocritique excessive', 'Anxiété', 'Perfectionnisme', 'Timidité']
      },
      Libra: {
        approach: 'Vous abordez la vie avec diplomatie, esthétique et un besoin d\'harmonie. Votre présence est élégante et conciliante.',
        strengths: ['Charme social', 'Sens esthétique', 'Diplomatie naturelle', 'Équilibre'],
        challenges: ['Indécision', 'Dépendance aux autres', 'Évitement des conflits', 'Superficialité']
      },
      Scorpio: {
        approach: 'Vous abordez la vie avec intensité, profondeur et un besoin de vérité. Votre présence est magnétique et pénétrante.',
        strengths: ['Intensité magnétique', 'Perspicacité', 'Résilience', 'Profondeur'],
        challenges: ['Méfiance', 'Intensité écrasante', 'Tendance au secret', 'Possessivité']
      },
      Sagittarius: {
        approach: 'Vous abordez la vie avec optimisme, aventure et un besoin de sens. Votre présence est inspirante et expansive.',
        strengths: ['Optimisme contagieux', 'Ouverture d\'esprit', 'Enthousiasme', 'Vision large'],
        challenges: ['Excès', 'Manque de tact', 'Promesses non tenues', 'Impatience']
      },
      Capricorn: {
        approach: 'Vous abordez la vie avec sérieux, ambition et un besoin d\'accomplissement. Votre présence est mature et respectable.',
        strengths: ['Maturité précoce', 'Ambition saine', 'Fiabilité', 'Persévérance'],
        challenges: ['Rigidité', 'Pessimisme', 'Difficulté à se détendre', 'Froideur apparente']
      },
      Aquarius: {
        approach: 'Vous abordez la vie avec originalité, indépendance et un besoin de liberté. Votre présence est unique et progressiste.',
        strengths: ['Originalité', 'Indépendance', 'Vision humanitaire', 'Ouverture'],
        challenges: ['Détachement émotionnel', 'Excentricité', 'Rebellinoie', 'Imprévisibilité']
      },
      Pisces: {
        approach: 'Vous abordez la vie avec sensibilité, compassion et un besoin de transcendance. Votre présence est douce et mystérieuse.',
        strengths: ['Empathie profonde', 'Intuition', 'Créativité artistique', 'Adaptabilité'],
        challenges: ['Confusion identitaire', 'Évasion', 'Vulnérabilité', 'Manque de limites']
      }
    },
    planetsIn: {
      Sun: {
        meaning: 'Votre identité est au cœur de votre vie. Vous êtes ici pour briller en étant authentiquement vous-même.',
        gifts: ['Forte présence', 'Vitalité', 'Leadership naturel', 'Confiance en soi'],
        lessons: ['Éviter l\'égocentrisme', 'Équilibrer affirmation et écoute', 'Utiliser le charisme pour servir']
      },
      Moon: {
        meaning: 'Vos émotions sont visibles et influencent fortement votre image. Vous êtes perçu comme nurturant et sensible.',
        gifts: ['Accessibilité émotionnelle', 'Intuition visible', 'Capacité à connecter'],
        lessons: ['Stabiliser les humeurs', 'Ne pas se définir par les émotions', 'Protéger sa vulnérabilité']
      },
      Mercury: {
        meaning: 'Votre intellect et votre communication sont au premier plan. Vous êtes perçu comme vif et curieux.',
        gifts: ['Éloquence', 'Rapidité mentale', 'Polyvalence', 'Jeunesse d\'esprit'],
        lessons: ['Approfondir au-delà de la surface', 'Écouter autant que parler', 'Éviter la nervosité']
      },
      Venus: {
        meaning: 'Le charme et la beauté sont au cœur de votre image. Vous êtes naturellement attirant et gracieux.',
        gifts: ['Beauté naturelle', 'Charme magnétique', 'Élégance', 'Diplomatie'],
        lessons: ['Ne pas dépendre de l\'apparence', 'Développer la substance', 'Éviter la superficialité']
      },
      Mars: {
        meaning: 'L\'énergie et l\'action sont au premier plan. Vous êtes perçu comme dynamique et assertif.',
        gifts: ['Énergie visible', 'Courage', 'Initiative', 'Force physique'],
        lessons: ['Canaliser l\'agressivité', 'Patience', 'Ne pas intimider involontairement']
      },
      Jupiter: {
        meaning: 'L\'optimisme et l\'expansion sont au cœur de votre image. Vous êtes perçu comme généreux et inspirant.',
        gifts: ['Présence imposante', 'Optimisme contagieux', 'Générosité visible', 'Chance naturelle'],
        lessons: ['Modérer les excès', 'Tenir ses promesses', 'Éviter l\'arrogance']
      },
      Saturn: {
        meaning: 'La maturité et la responsabilité sont au premier plan. Vous êtes perçu comme sérieux et fiable.',
        gifts: ['Autorité naturelle', 'Maturité précoce', 'Fiabilité', 'Structure'],
        lessons: ['S\'autoriser la légèreté', 'Surmonter l\'autocritique', 'Accepter l\'aide']
      },
      Uranus: {
        meaning: 'L\'originalité et l\'indépendance sont au cœur de votre image. Vous êtes perçu comme unique et progressiste.',
        gifts: ['Originalité frappante', 'Liberté d\'esprit', 'Innovation', 'Charisme de l\'inattendu'],
        lessons: ['Trouver sa tribu', 'Canaliser l\'excentricité', 'Stabilité malgré le changement']
      },
      Neptune: {
        meaning: 'La sensibilité et le mystère sont au premier plan. Vous êtes perçu comme éthéré et créatif.',
        gifts: ['Aura mystérieuse', 'Sensibilité artistique', 'Empathie visible', 'Charme indéfinissable'],
        lessons: ['Définir son identité', 'Éviter les projections des autres', 'Ancrage dans la réalité']
      },
      Pluto: {
        meaning: 'L\'intensité et le pouvoir sont au cœur de votre image. Vous êtes perçu comme magnétique et transformateur.',
        gifts: ['Présence magnétique', 'Pouvoir personnel', 'Capacité de transformation', 'Profondeur'],
        lessons: ['Utiliser le pouvoir avec sagesse', 'Ne pas intimider', 'Transformer plutôt que contrôler']
      }
    },
    emptyHouse: 'Sans planètes ici, votre identité est principalement colorée par votre Ascendant. Vous n\'êtes pas obsédé par votre image et pouvez vous adapter facilement.'
  },

  // ===== MAISON 2 =====
  {
    number: 2,
    name: 'Maison II',
    traditionalName: 'La Maison des Possessions',
    keywords: ['argent', 'valeurs', 'possessions', 'sécurité matérielle', 'estime de soi'],
    lifeAreas: ['Finances personnelles', 'Talents innés', 'Valeurs fondamentales', 'Ressources personnelles'],
    question: 'Qu\'est-ce qui a de la valeur pour moi et comment je génère mes ressources ?',
    description: 'La Maison II représente votre rapport à l\'argent, aux possessions et à la sécurité matérielle. Plus profondément, elle révèle vos valeurs fondamentales et votre estime de soi — ce que vous considérez comme important et comment vous vous valorisez.',
    signOnCusp: {
      Aries: {
        approach: 'Vous gagnez de l\'argent par l\'initiative et l\'action directe. Impulsif dans les dépenses, vous valorisez l\'indépendance.',
        strengths: ['Capacité à démarrer des projets lucratifs', 'Courage entrepreneurial', 'Rapidité d\'action'],
        challenges: ['Dépenses impulsives', 'Impatience financière', 'Risques excessifs']
      },
      Taurus: {
        approach: 'Position naturelle — vous avez un sens inné de la valeur et de l\'argent. Stable et prudent financièrement.',
        strengths: ['Sens des affaires', 'Capacité d\'accumulation', 'Patience financière', 'Goût pour la qualité'],
        challenges: ['Possessivité matérielle', 'Résistance au changement', 'Attachement excessif']
      },
      Gemini: {
        approach: 'Vous gagnez de l\'argent par la communication et la polyvalence. Plusieurs sources de revenus possibles.',
        strengths: ['Polyvalence lucrative', 'Intelligence financière', 'Adaptabilité'],
        challenges: ['Revenus fluctuants', 'Dispersion des ressources', 'Manque de stratégie long terme']
      },
      Cancer: {
        approach: 'Vous gagnez de l\'argent en prenant soin des autres ou à travers la famille. Besoin de sécurité financière émotionnelle.',
        strengths: ['Intuition financière', 'Épargne pour la sécurité', 'Sens de la famille'],
        challenges: ['Anxiété financière', 'Dépenses émotionnelles', 'Attachement à la sécurité']
      },
      Leo: {
        approach: 'Vous gagnez de l\'argent en brillant et en créant. Généreux mais aussi besoin de reconnaissance matérielle.',
        strengths: ['Générosité', 'Capacité à attirer l\'abondance', 'Créativité lucrative'],
        challenges: ['Dépenses ostentatoires', 'Orgueil financier', 'Besoin de paraître']
      },
      Virgo: {
        approach: 'Vous gagnez de l\'argent par le service et l\'attention aux détails. Prudent et analytique financièrement.',
        strengths: ['Gestion minutieuse', 'Sens du travail', 'Économie pratique'],
        challenges: ['Anxiété sur l\'argent', 'Parcimonie excessive', 'Sous-évaluation de soi']
      },
      Libra: {
        approach: 'Vous gagnez de l\'argent par les partenariats et l\'esthétique. L\'équilibre financier est important.',
        strengths: ['Sens des affaires diplomatique', 'Revenus par le beau', 'Partenariats lucratifs'],
        challenges: ['Dépendance financière', 'Indécision sur les investissements', 'Dépenses esthétiques']
      },
      Scorpio: {
        approach: 'Vous gagnez de l\'argent par la transformation et la gestion des ressources des autres. Intense rapport à l\'argent.',
        strengths: ['Flair pour les investissements', 'Capacité de régénération', 'Ressources cachées'],
        challenges: ['Obsession financière', 'Contrôle par l\'argent', 'Secrets financiers']
      },
      Sagittarius: {
        approach: 'Vous gagnez de l\'argent par l\'expansion, l\'éducation ou les voyages. Optimiste sur les finances.',
        strengths: ['Chance financière', 'Vision large', 'Générosité', 'Opportunités à l\'étranger'],
        challenges: ['Excès de dépenses', 'Optimisme irréaliste', 'Manque de planification']
      },
      Capricorn: {
        approach: 'Vous gagnez de l\'argent par l\'ambition et le travail acharné. Stratège financier à long terme.',
        strengths: ['Discipline financière', 'Ambition matérielle', 'Construction de patrimoine'],
        challenges: ['Anxiété sur le statut', 'Avarice possible', 'Travail excessif pour l\'argent']
      },
      Aquarius: {
        approach: 'Vous gagnez de l\'argent de façon originale ou par la technologie. Rapport détaché à l\'argent.',
        strengths: ['Innovation lucrative', 'Revenus originaux', 'Indépendance financière'],
        challenges: ['Finances imprévisibles', 'Détachement excessif', 'Idéalisme financier']
      },
      Pisces: {
        approach: 'Vous gagnez de l\'argent par la créativité, la compassion ou l\'inspiration. Rapport flou à l\'argent.',
        strengths: ['Intuition financière', 'Gains artistiques', 'Générosité', 'Foi en l\'abondance'],
        challenges: ['Confusion financière', 'Victimisation', 'Manque de limites', 'Évasion']
      }
    },
    planetsIn: {
      Sun: {
        meaning: 'Votre identité est liée à ce que vous possédez et à vos valeurs. L\'indépendance financière est centrale.',
        gifts: ['Talent pour générer des revenus', 'Confiance en ses ressources', 'Leadership financier'],
        lessons: ['Ne pas se définir par l\'argent', 'Générosité', 'Valeurs au-delà du matériel']
      },
      Moon: {
        meaning: 'Votre sécurité émotionnelle dépend de la stabilité financière. Fluctuations possibles.',
        gifts: ['Intuition financière', 'Sens du public', 'Capacité à nourrir par l\'argent'],
        lessons: ['Stabiliser les émotions financières', 'Ne pas dépenser pour combler un vide']
      },
      Venus: {
        meaning: 'Vous attirez l\'argent et les belles choses naturellement. Dépenses pour le plaisir.',
        gifts: ['Magnétisme financier', 'Goût pour le luxe', 'Revenus par la beauté'],
        lessons: ['Modérer le plaisir', 'Valeur au-delà du matériel', 'Gérer l\'indulgence']
      },
      Mars: {
        meaning: 'Vous gagnez de l\'argent par l\'action et la compétition. Agressif pour obtenir ce que vous voulez.',
        gifts: ['Drive financier', 'Capacité à se battre pour ses ressources', 'Initiative'],
        lessons: ['Patience financière', 'Éviter les conflits d\'argent', 'Canaliser l\'énergie']
      },
      Jupiter: {
        meaning: 'Expansion naturelle des ressources. Chance financière et générosité.',
        gifts: ['Abondance naturelle', 'Optimisme financier', 'Générosité'],
        lessons: ['Modérer les excès', 'Planification malgré la chance', 'Sagesse financière']
      },
      Saturn: {
        meaning: 'Leçons autour de l\'argent et de l\'estime de soi. Succès financier par le travail.',
        gifts: ['Discipline financière', 'Construction lente mais solide', 'Gestion responsable'],
        lessons: ['Surmonter la peur du manque', 'S\'autoriser l\'abondance', 'Valeur personnelle']
      }
    },
    emptyHouse: 'L\'argent n\'est pas votre préoccupation principale. Vous avez un rapport naturel et non compliqué aux finances. Regardez le signe sur la cuspide et son maître pour plus d\'informations.'
  },

  // ===== MAISON 3 =====
  {
    number: 3,
    name: 'Maison III',
    traditionalName: 'La Maison de la Communication',
    keywords: ['communication', 'frères et sœurs', 'apprentissage', 'déplacements courts', 'mental'],
    lifeAreas: ['Communication quotidienne', 'Études primaires', 'Frères et sœurs', 'Voisinage', 'Transports'],
    question: 'Comment je pense, j\'apprends et je communique ?',
    description: 'La Maison III représente votre style mental, votre façon de communiquer et d\'apprendre. Elle gouverne aussi les relations avec les frères et sœurs, le voisinage et les déplacements courts. C\'est votre interface quotidienne avec l\'environnement proche.',
    signOnCusp: {
      Aries: {
        approach: 'Communication directe et impulsive. Pensée rapide et orientée action.',
        strengths: ['Rapidité mentale', 'Communication directe', 'Initiative intellectuelle'],
        challenges: ['Impatience dans l\'apprentissage', 'Communication brusque', 'Écoute difficile']
      },
      Taurus: {
        approach: 'Communication lente mais profonde. Pensée pratique et sensorielle.',
        strengths: ['Pensée approfondie', 'Voix agréable', 'Apprentissage par la pratique'],
        challenges: ['Lenteur à s\'exprimer', 'Résistance aux nouvelles idées', 'Entêtement mental']
      },
      Gemini: {
        approach: 'Position naturelle — communication vive et polyvalente. Mental curieux et adaptable.',
        strengths: ['Versatilité mentale', 'Facilité de communication', 'Curiosité insatiable'],
        challenges: ['Dispersion', 'Superficialité', 'Nervosité mentale']
      },
      Cancer: {
        approach: 'Communication émotionnelle et intuitive. Mémoire liée aux souvenirs.',
        strengths: ['Communication empathique', 'Bonne mémoire', 'Intuition mentale'],
        challenges: ['Subjectivité', 'Communication défensive', 'Attachement aux idées passées']
      },
      Leo: {
        approach: 'Communication dramatique et créative. Pensée orientée vers l\'expression de soi.',
        strengths: ['Expression créative', 'Communication charismatique', 'Confiance intellectuelle'],
        challenges: ['Besoin d\'avoir raison', 'Dramatisation', 'Communication centrée sur soi']
      },
      Virgo: {
        approach: 'Communication précise et analytique. Mental orienté vers les détails.',
        strengths: ['Précision', 'Analyse', 'Communication pratique'],
        challenges: ['Critique excessive', 'Anxiété mentale', 'Perfectionnisme']
      },
      Libra: {
        approach: 'Communication diplomatique et équilibrée. Pensée orientée vers l\'harmonie.',
        strengths: ['Diplomatie verbale', 'Équilibre mental', 'Communication élégante'],
        challenges: ['Indécision', 'Évitement du conflit', 'Dépendance aux opinions des autres']
      },
      Scorpio: {
        approach: 'Communication intense et pénétrante. Mental profond et investigateur.',
        strengths: ['Perspicacité', 'Communication puissante', 'Capacité de recherche'],
        challenges: ['Méfiance', 'Communication manipulatrice', 'Obsessions mentales']
      },
      Sagittarius: {
        approach: 'Communication enthousiaste et philosophique. Mental orienté vers le sens.',
        strengths: ['Vision large', 'Enthousiasme', 'Communication inspirante'],
        challenges: ['Exagération', 'Manque de tact', 'Dispersion philosophique']
      },
      Capricorn: {
        approach: 'Communication structurée et sérieuse. Mental orienté vers les objectifs.',
        strengths: ['Structure mentale', 'Communication professionnelle', 'Pensée stratégique'],
        challenges: ['Pessimisme', 'Rigidité mentale', 'Communication froide']
      },
      Aquarius: {
        approach: 'Communication originale et progressiste. Mental non conventionnel.',
        strengths: ['Originalité', 'Pensée innovante', 'Communication de groupe'],
        challenges: ['Détachement', 'Communication impersonnelle', 'Rebelliion intellectuelle']
      },
      Pisces: {
        approach: 'Communication intuitive et artistique. Mental imaginatif et perméable.',
        strengths: ['Intuition', 'Communication créative', 'Empathie mentale'],
        challenges: ['Confusion', 'Communication floue', 'Évasion mentale']
      }
    },
    planetsIn: {
      Mercury: {
        meaning: 'Position puissante — votre intellect est particulièrement développé et central dans votre vie.',
        gifts: ['Intelligence remarquable', 'Don pour la communication', 'Polyvalence'],
        lessons: ['Profondeur vs. étendue', 'Écouter autant que parler']
      },
      Mars: {
        meaning: 'Communication assertive et parfois agressive. Mental combatif.',
        gifts: ['Communication directe', 'Courage intellectuel', 'Débat'],
        lessons: ['Diplomatie', 'Patience dans les échanges', 'Écoute']
      },
      Jupiter: {
        meaning: 'Expansion mentale et communication inspirante. Amour de l\'apprentissage.',
        gifts: ['Enthousiasme intellectuel', 'Communication inspirante', 'Vision large'],
        lessons: ['Focus', 'Profondeur', 'Humilité intellectuelle']
      }
    },
    emptyHouse: 'La communication n\'est pas un thème dominant mais fonctionne naturellement. Regardez le signe sur la cuspide pour comprendre votre style de communication.'
  },

  // ===== MAISON 4 =====
  {
    number: 4,
    name: 'Maison IV',
    traditionalName: 'Le Fond du Ciel (IC)',
    keywords: ['foyer', 'famille', 'racines', 'vie intérieure', 'fin de vie'],
    lifeAreas: ['Famille d\'origine', 'Foyer', 'Vie privée', 'Patrimoine', 'Inconscient'],
    question: 'D\'où je viens et où je me sens chez moi ?',
    description: 'La Maison IV représente vos racines, votre famille d\'origine et votre vie intérieure. C\'est votre fondation psychologique, votre sens du foyer et de la sécurité. Elle révèle aussi les patterns familiaux hérités et votre vie dans l\'intimité.',
    signOnCusp: {
      Aries: {
        approach: 'Foyer actif et parfois conflictuel. Besoin d\'indépendance même à la maison.',
        strengths: ['Initiative domestique', 'Capacité à créer un foyer', 'Énergie familiale'],
        challenges: ['Conflits familiaux', 'Impatience au foyer', 'Difficulté à se poser']
      },
      Taurus: {
        approach: 'Foyer stable et confortable. Besoin profond de sécurité matérielle.',
        strengths: ['Stabilité familiale', 'Création d\'un beau foyer', 'Ancrage'],
        challenges: ['Résistance au changement', 'Attachement matériel', 'Possessivité familiale']
      },
      Gemini: {
        approach: 'Foyer communicatif et variable. Plusieurs maisons ou déménagements possibles.',
        strengths: ['Adaptabilité familiale', 'Communication au foyer', 'Flexibilité'],
        challenges: ['Instabilité', 'Superficialité familiale', 'Manque de racines']
      },
      Cancer: {
        approach: 'Position naturelle — la famille et le foyer sont sacrés. Profonde connexion aux racines.',
        strengths: ['Sens profond de la famille', 'Création d\'un nid', 'Mémoire familiale'],
        challenges: ['Attachement excessif', 'Difficulté à quitter le nid', 'Blessures familiales profondes']
      },
      Leo: {
        approach: 'Foyer comme lieu de règne. Fierté familiale et créativité domestique.',
        strengths: ['Foyer chaleureux', 'Fierté des racines', 'Générosité familiale'],
        challenges: ['Besoin de contrôle', 'Drama familial', 'Ego dans la famille']
      },
      Virgo: {
        approach: 'Foyer organisé et fonctionnel. Sens du service envers la famille.',
        strengths: ['Organisation domestique', 'Service familial', 'Praticité'],
        challenges: ['Critique familiale', 'Perfectionnisme au foyer', 'Anxiété sur la famille']
      },
      Libra: {
        approach: 'Foyer harmonieux et esthétique. Besoin d\'équilibre familial.',
        strengths: ['Harmonie familiale', 'Beau foyer', 'Diplomatie domestique'],
        challenges: ['Évitement des conflits', 'Dépendance familiale', 'Indécision']
      },
      Scorpio: {
        approach: 'Foyer intense et transformateur. Secrets familiaux possibles.',
        strengths: ['Profondeur familiale', 'Transformation par les racines', 'Loyauté intense'],
        challenges: ['Secrets de famille', 'Contrôle', 'Blessures ancestrales']
      },
      Sagittarius: {
        approach: 'Foyer ouvert sur le monde. Famille multiculturelle ou philosophique.',
        strengths: ['Ouverture familiale', 'Foyer inspirant', 'Liberté domestique'],
        challenges: ['Instabilité', 'Fuite du foyer', 'Manque d\'ancrage']
      },
      Capricorn: {
        approach: 'Foyer structuré et traditionnel. Responsabilités familiales lourdes.',
        strengths: ['Structure familiale', 'Tradition', 'Responsabilité'],
        challenges: ['Rigidité familiale', 'Charge excessive', 'Froideur émotionnelle']
      },
      Aquarius: {
        approach: 'Foyer non conventionnel. Famille choisie ou originale.',
        strengths: ['Originalité familiale', 'Liberté au foyer', 'Progressisme'],
        challenges: ['Détachement familial', 'Instabilité', 'Aliénation']
      },
      Pisces: {
        approach: 'Foyer comme refuge spirituel. Frontières familiales floues.',
        strengths: ['Sensibilité familiale', 'Foyer spirituel', 'Compassion'],
        challenges: ['Confusion familiale', 'Secrets', 'Victimisation', 'Évasion']
      }
    },
    planetsIn: {
      Moon: {
        meaning: 'La famille et le foyer sont absolument centraux. Besoin profond de sécurité émotionnelle.',
        gifts: ['Intuition familiale', 'Capacité de nurturing', 'Mémoire des racines'],
        lessons: ['Indépendance émotionnelle', 'Guérir le passé', 'Créer sa propre sécurité']
      },
      Saturn: {
        meaning: 'Responsabilités familiales lourdes. Leçons importantes liées aux racines.',
        gifts: ['Structure familiale', 'Maturité précoce', 'Patrimoine'],
        lessons: ['Libérer le passé', 'Pardonner', 'Créer un foyer sans les anciennes restrictions']
      },
      Pluto: {
        meaning: 'Transformation profonde liée à la famille. Patterns ancestraux à transmuter.',
        gifts: ['Pouvoir de guérison familiale', 'Transformation des racines', 'Profondeur psychologique'],
        lessons: ['Libérer les secrets', 'Briser les cycles', 'Pouvoir sans contrôle']
      }
    },
    emptyHouse: 'La famille n\'est pas un thème dominant dans votre vie, ce qui peut être libérateur. Regardez le signe sur la cuspide et son maître.'
  },

  // ===== MAISONS 5-12 (structures simplifiées pour la longueur) =====
  
  {
    number: 5,
    name: 'Maison V',
    traditionalName: 'La Maison du Plaisir',
    keywords: ['créativité', 'romance', 'enfants', 'plaisir', 'expression de soi'],
    lifeAreas: ['Créativité', 'Romance', 'Enfants', 'Jeux', 'Spéculation'],
    question: 'Comment j\'exprime ma créativité et vis le plaisir ?',
    description: 'La Maison V représente la joie de vivre, la créativité et l\'expression de soi. C\'est la maison des amours romantiques, des enfants (création), des loisirs et de tout ce qui vous fait briller. Ici, vous jouez, créez et aimez librement.',
    signOnCusp: {
      Aries: { approach: 'Créativité spontanée et passionnée.', strengths: ['Initiative créative', 'Passion'], challenges: ['Impatience', 'Compétition'] },
      Taurus: { approach: 'Créativité sensorielle et durable.', strengths: ['Art tangible', 'Plaisirs sensuels'], challenges: ['Lenteur', 'Possessivité'] },
      Gemini: { approach: 'Créativité intellectuelle et variée.', strengths: ['Polyvalence', 'Esprit'], challenges: ['Dispersion', 'Superficialité'] },
      Cancer: { approach: 'Créativité émotionnelle et nurturing.', strengths: ['Art émotionnel', 'Amour des enfants'], challenges: ['Dépendance', 'Sensibilité'] },
      Leo: { approach: 'Position naturelle — créativité rayonnante.', strengths: ['Expression dramatique', 'Charisme'], challenges: ['Ego', 'Besoin d\'attention'] },
      Virgo: { approach: 'Créativité précise et utile.', strengths: ['Artisanat', 'Perfection'], challenges: ['Autocritique', 'Inhibition'] },
      Libra: { approach: 'Créativité esthétique et collaborative.', strengths: ['Beauté', 'Romance'], challenges: ['Indécision', 'Dépendance'] },
      Scorpio: { approach: 'Créativité intense et transformatrice.', strengths: ['Profondeur', 'Passion'], challenges: ['Obsession', 'Contrôle'] },
      Sagittarius: { approach: 'Créativité expansive et aventureuse.', strengths: ['Vision', 'Optimisme'], challenges: ['Excès', 'Promesses'] },
      Capricorn: { approach: 'Créativité structurée et ambitieuse.', strengths: ['Persévérance', 'Qualité'], challenges: ['Rigidité', 'Travail vs. plaisir'] },
      Aquarius: { approach: 'Créativité originale et progressiste.', strengths: ['Innovation', 'Unicité'], challenges: ['Détachement', 'Excentricité'] },
      Pisces: { approach: 'Créativité intuitive et transcendante.', strengths: ['Inspiration', 'Art spirituel'], challenges: ['Évasion', 'Confusion'] }
    },
    planetsIn: {},
    emptyHouse: 'La créativité et la romance ne sont pas des obsessions, mais coulent naturellement. Regardez le signe sur la cuspide.'
  },

  {
    number: 6,
    name: 'Maison VI',
    traditionalName: 'La Maison du Service',
    keywords: ['santé', 'travail quotidien', 'service', 'routines', 'animaux'],
    lifeAreas: ['Santé', 'Travail quotidien', 'Collègues', 'Routines', 'Animaux domestiques'],
    question: 'Comment je prends soin de mon corps et sers les autres ?',
    description: 'La Maison VI représente le travail quotidien, la santé et le service. C\'est ici que vous peaufinez, perfectionnez et maintenez. Elle révèle votre rapport au corps, aux routines et à la contribution utile à la société.',
    signOnCusp: {
      Aries: { approach: 'Travail actif et compétitif.', strengths: ['Énergie', 'Initiative'], challenges: ['Impatience', 'Accidents'] },
      Taurus: { approach: 'Travail stable et sensoriel.', strengths: ['Endurance', 'Praticité'], challenges: ['Lenteur', 'Résistance'] },
      Gemini: { approach: 'Travail communicatif et varié.', strengths: ['Polyvalence', 'Adaptation'], challenges: ['Dispersion', 'Nervosité'] },
      Cancer: { approach: 'Travail nurturing et émotionnel.', strengths: ['Soin', 'Intuition'], challenges: ['Sensibilité', 'Humeurs'] },
      Leo: { approach: 'Travail créatif et fier.', strengths: ['Leadership', 'Créativité'], challenges: ['Ego', 'Besoin de reconnaissance'] },
      Virgo: { approach: 'Position naturelle — perfectionnisme au travail.', strengths: ['Précision', 'Efficacité'], challenges: ['Anxiété', 'Critique'] },
      Libra: { approach: 'Travail harmonieux et collaboratif.', strengths: ['Diplomatie', 'Esthétique'], challenges: ['Indécision', 'Évitement'] },
      Scorpio: { approach: 'Travail intense et transformateur.', strengths: ['Profondeur', 'Recherche'], challenges: ['Obsession', 'Contrôle'] },
      Sagittarius: { approach: 'Travail inspirant et expansif.', strengths: ['Vision', 'Enthousiasme'], challenges: ['Détails', 'Routine'] },
      Capricorn: { approach: 'Travail structuré et ambitieux.', strengths: ['Discipline', 'Responsabilité'], challenges: ['Workaholisme', 'Rigidité'] },
      Aquarius: { approach: 'Travail innovant et humanitaire.', strengths: ['Innovation', 'Originalité'], challenges: ['Détachement', 'Imprévisibilité'] },
      Pisces: { approach: 'Travail compassionnel et intuitif.', strengths: ['Service', 'Créativité'], challenges: ['Limites', 'Évasion'] }
    },
    planetsIn: {},
    emptyHouse: 'Le travail et la santé fonctionnent naturellement sans être une préoccupation majeure.'
  },

  {
    number: 7,
    name: 'Maison VII',
    traditionalName: 'Le Descendant',
    keywords: ['partenariats', 'mariage', 'contrats', 'ennemis déclarés', 'l\'autre'],
    lifeAreas: ['Mariage', 'Partenariats', 'Contrats', 'Procès', 'Relations significatives'],
    question: 'Qui je cherche en l\'autre et comment je fais partenariat ?',
    description: 'La Maison VII représente l\'autre significatif, les partenariats et le mariage. C\'est le miroir de qui vous êtes — ce que vous projetez et cherchez chez l\'autre. Elle révèle votre approche des engagements un-à-un.',
    signOnCusp: {
      Aries: { approach: 'Partenaires dynamiques et assertifs.', strengths: ['Passion', 'Indépendance'], challenges: ['Conflits', 'Compétition'] },
      Taurus: { approach: 'Partenaires stables et sensuels.', strengths: ['Loyauté', 'Sécurité'], challenges: ['Possessivité', 'Résistance'] },
      Gemini: { approach: 'Partenaires intellectuels et communicatifs.', strengths: ['Dialogue', 'Variété'], challenges: ['Superficialité', 'Inconstance'] },
      Cancer: { approach: 'Partenaires nurturing et émotionnels.', strengths: ['Soin', 'Sécurité émotionnelle'], challenges: ['Dépendance', 'Sensibilité'] },
      Leo: { approach: 'Partenaires charismatiques et généreux.', strengths: ['Charisme', 'Loyauté'], challenges: ['Ego', 'Drama'] },
      Virgo: { approach: 'Partenaires pratiques et serviables.', strengths: ['Praticité', 'Service'], challenges: ['Critique', 'Perfectionnisme'] },
      Libra: { approach: 'Position naturelle — harmonie en partenariat.', strengths: ['Équilibre', 'Diplomatie'], challenges: ['Codépendance', 'Indécision'] },
      Scorpio: { approach: 'Partenaires intenses et transformateurs.', strengths: ['Profondeur', 'Loyauté'], challenges: ['Possessivité', 'Pouvoir'] },
      Sagittarius: { approach: 'Partenaires expansifs et aventuriers.', strengths: ['Croissance', 'Liberté'], challenges: ['Engagement', 'Excès'] },
      Capricorn: { approach: 'Partenaires matures et ambitieux.', strengths: ['Stabilité', 'Ambition'], challenges: ['Rigidité', 'Travail'] },
      Aquarius: { approach: 'Partenaires originaux et indépendants.', strengths: ['Liberté', 'Originalité'], challenges: ['Détachement', 'Imprévisibilité'] },
      Pisces: { approach: 'Partenaires sensibles et spirituels.', strengths: ['Compassion', 'Romance'], challenges: ['Illusions', 'Sacrifice'] }
    },
    planetsIn: {},
    emptyHouse: 'Les partenariats ne sont pas une obsession mais une partie naturelle de la vie. Le signe sur la cuspide montre ce que vous cherchez.'
  },

  {
    number: 8,
    name: 'Maison VIII',
    traditionalName: 'La Maison de la Mort',
    keywords: ['transformation', 'sexualité', 'ressources partagées', 'mort', 'héritage'],
    lifeAreas: ['Mort et renaissance', 'Sexualité profonde', 'Héritages', 'Crises', 'Occulte'],
    question: 'Qu\'est-ce que je dois laisser mourir pour renaître ?',
    description: 'La Maison VIII représente les grandes transformations, la sexualité profonde et les ressources partagées. C\'est le domaine de la mort symbolique, des crises qui transforment et de tout ce qui est caché dans les profondeurs.',
    signOnCusp: {
      Aries: { approach: 'Transformations soudaines et courageuses.', strengths: ['Courage face à la mort', 'Régénération'], challenges: ['Impulsivité', 'Conflits'] },
      Taurus: { approach: 'Transformations lentes mais profondes.', strengths: ['Stabilité dans les crises', 'Ressources'], challenges: ['Résistance', 'Attachement'] },
      Gemini: { approach: 'Transformations par la compréhension.', strengths: ['Analyse des crises', 'Adaptation'], challenges: ['Superficialité', 'Évitement'] },
      Cancer: { approach: 'Transformations émotionnelles profondes.', strengths: ['Intuition', 'Guérison émotionnelle'], challenges: ['Attachement', 'Vulnérabilité'] },
      Leo: { approach: 'Transformations dramatiques et créatives.', strengths: ['Résilience', 'Créativité'], challenges: ['Ego', 'Drama'] },
      Virgo: { approach: 'Transformations analytiques et pratiques.', strengths: ['Analyse', 'Praticité'], challenges: ['Anxiété', 'Contrôle'] },
      Libra: { approach: 'Transformations par les relations.', strengths: ['Équilibre', 'Partenariat'], challenges: ['Dépendance', 'Évitement'] },
      Scorpio: { approach: 'Position naturelle — maître de la transformation.', strengths: ['Profondeur', 'Régénération'], challenges: ['Obsession', 'Manipulation'] },
      Sagittarius: { approach: 'Transformations par la quête de sens.', strengths: ['Philosophie', 'Optimisme'], challenges: ['Évitement', 'Excès'] },
      Capricorn: { approach: 'Transformations structurées et contrôlées.', strengths: ['Discipline', 'Stratégie'], challenges: ['Rigidité', 'Peur'] },
      Aquarius: { approach: 'Transformations révolutionnaires.', strengths: ['Innovation', 'Détachement'], challenges: ['Déconnexion', 'Imprévisibilité'] },
      Pisces: { approach: 'Transformations spirituelles et mystiques.', strengths: ['Intuition', 'Transcendance'], challenges: ['Confusion', 'Évasion'] }
    },
    planetsIn: {},
    emptyHouse: 'Les grandes transformations ne sont pas un thème dominant, ce qui peut apporter une certaine légèreté face aux crises.'
  },

  {
    number: 9,
    name: 'Maison IX',
    traditionalName: 'La Maison des Voyages',
    keywords: ['philosophie', 'voyages lointains', 'études supérieures', 'spiritualité', 'expansion'],
    lifeAreas: ['Voyages à l\'étranger', 'Philosophie', 'Université', 'Religion', 'Publication'],
    question: 'Quel sens je donne à la vie et comment j\'élargis mes horizons ?',
    description: 'La Maison IX représente la quête de sens, les voyages lointains et l\'expansion de la conscience. C\'est ici que vous cherchez à comprendre le monde à travers la philosophie, la spiritualité et l\'exploration.',
    signOnCusp: {
      Aries: { approach: 'Quête de sens active et pionnière.', strengths: ['Aventure', 'Courage'], challenges: ['Impatience', 'Dogmatisme'] },
      Taurus: { approach: 'Philosophie pratique et sensorielle.', strengths: ['Ancrage', 'Praticité'], challenges: ['Lenteur', 'Résistance'] },
      Gemini: { approach: 'Philosophie intellectuelle et curieuse.', strengths: ['Apprentissage', 'Communication'], challenges: ['Dispersion', 'Superficialité'] },
      Cancer: { approach: 'Quête de sens émotionnelle.', strengths: ['Intuition', 'Tradition'], challenges: ['Attachement', 'Peur de l\'étranger'] },
      Leo: { approach: 'Philosophie créative et expressive.', strengths: ['Charisme', 'Générosité'], challenges: ['Ego', 'Dogmatisme'] },
      Virgo: { approach: 'Philosophie analytique et pratique.', strengths: ['Analyse', 'Discernement'], challenges: ['Critique', 'Détails'] },
      Libra: { approach: 'Philosophie équilibrée et esthétique.', strengths: ['Harmonie', 'Justice'], challenges: ['Indécision', 'Relativisme'] },
      Scorpio: { approach: 'Quête de sens profonde et transformatrice.', strengths: ['Profondeur', 'Intensité'], challenges: ['Obsession', 'Extrémisme'] },
      Sagittarius: { approach: 'Position naturelle — aventurier de la connaissance.', strengths: ['Expansion', 'Optimisme'], challenges: ['Excès', 'Dogmatisme'] },
      Capricorn: { approach: 'Philosophie structurée et ambitieuse.', strengths: ['Structure', 'Sagesse'], challenges: ['Rigidité', 'Pessimisme'] },
      Aquarius: { approach: 'Philosophie progressiste et humanitaire.', strengths: ['Innovation', 'Vision'], challenges: ['Détachement', 'Excentricité'] },
      Pisces: { approach: 'Quête spirituelle et mystique.', strengths: ['Spiritualité', 'Compassion'], challenges: ['Confusion', 'Évasion'] }
    },
    planetsIn: {},
    emptyHouse: 'La philosophie et les voyages ne sont pas une obsession mais un enrichissement naturel de la vie.'
  },

  {
    number: 10,
    name: 'Maison X',
    traditionalName: 'Le Milieu du Ciel (MC)',
    keywords: ['carrière', 'réputation', 'vocation', 'autorité', 'accomplissement'],
    lifeAreas: ['Carrière', 'Statut social', 'Vocation', 'Autorité', 'Père/Figure d\'autorité'],
    question: 'Quelle est ma vocation et comment je veux être reconnu ?',
    description: 'La Maison X représente votre vocation, votre réputation publique et vos accomplissements. C\'est le point le plus visible de votre thème — ce pourquoi vous voulez être reconnu et votre contribution au monde.',
    signOnCusp: {
      Aries: { approach: 'Carrière de pionnier et de leader.', strengths: ['Initiative', 'Courage'], challenges: ['Impatience', 'Conflits'] },
      Taurus: { approach: 'Carrière stable et prospère.', strengths: ['Persévérance', 'Ressources'], challenges: ['Lenteur', 'Résistance'] },
      Gemini: { approach: 'Carrière dans la communication.', strengths: ['Polyvalence', 'Intelligence'], challenges: ['Dispersion', 'Changements'] },
      Cancer: { approach: 'Carrière de caring et de protection.', strengths: ['Intuition', 'Nurturing'], challenges: ['Émotions', 'Vulnérabilité'] },
      Leo: { approach: 'Carrière créative et charismatique.', strengths: ['Charisme', 'Créativité'], challenges: ['Ego', 'Besoin d\'attention'] },
      Virgo: { approach: 'Carrière de service et de précision.', strengths: ['Efficacité', 'Service'], challenges: ['Critique', 'Sous-estimation'] },
      Libra: { approach: 'Carrière dans la beauté ou la justice.', strengths: ['Diplomatie', 'Esthétique'], challenges: ['Indécision', 'Dépendance'] },
      Scorpio: { approach: 'Carrière de transformation et de pouvoir.', strengths: ['Profondeur', 'Détermination'], challenges: ['Contrôle', 'Secrets'] },
      Sagittarius: { approach: 'Carrière expansive et inspirante.', strengths: ['Vision', 'Enthousiasme'], challenges: ['Excès', 'Promesses'] },
      Capricorn: { approach: 'Position naturelle — ambition et accomplissement.', strengths: ['Structure', 'Ambition'], challenges: ['Workaholisme', 'Rigidité'] },
      Aquarius: { approach: 'Carrière innovante et humanitaire.', strengths: ['Innovation', 'Vision'], challenges: ['Détachement', 'Imprévisibilité'] },
      Pisces: { approach: 'Carrière artistique ou spirituelle.', strengths: ['Créativité', 'Compassion'], challenges: ['Confusion', 'Sacrifice'] }
    },
    planetsIn: {},
    emptyHouse: 'La carrière n\'est pas une obsession mais un aspect naturel de la vie. Le signe indique comment vous brillez.'
  },

  {
    number: 11,
    name: 'Maison XI',
    traditionalName: 'La Maison des Amis',
    keywords: ['amis', 'groupes', 'espoirs', 'idéaux', 'humanité'],
    lifeAreas: ['Amis', 'Groupes', 'Réseaux', 'Causes sociales', 'Espoirs et souhaits'],
    question: 'Quels sont mes idéaux et comment je contribue au collectif ?',
    description: 'La Maison XI représente vos amitiés, vos groupes d\'appartenance et vos idéaux. C\'est la maison de l\'humanité, des causes qui vous tiennent à cœur et de votre contribution à quelque chose de plus grand que vous.',
    signOnCusp: {
      Aries: { approach: 'Amis dynamiques et indépendants.', strengths: ['Initiative', 'Leadership'], challenges: ['Conflits', 'Impatience'] },
      Taurus: { approach: 'Amis loyaux et stables.', strengths: ['Loyauté', 'Stabilité'], challenges: ['Résistance', 'Possessivité'] },
      Gemini: { approach: 'Amis intellectuels et variés.', strengths: ['Communication', 'Variété'], challenges: ['Superficialité', 'Inconstance'] },
      Cancer: { approach: 'Amis comme famille.', strengths: ['Nurturing', 'Loyauté'], challenges: ['Cliques', 'Dépendance'] },
      Leo: { approach: 'Amis admirateurs et créatifs.', strengths: ['Charisme', 'Générosité'], challenges: ['Ego', 'Besoin d\'attention'] },
      Virgo: { approach: 'Amis pratiques et serviables.', strengths: ['Service', 'Praticité'], challenges: ['Critique', 'Perfectionnisme'] },
      Libra: { approach: 'Amis harmonieux et esthètes.', strengths: ['Harmonie', 'Diplomatie'], challenges: ['Superficialité', 'Dépendance'] },
      Scorpio: { approach: 'Amis intenses et loyaux.', strengths: ['Profondeur', 'Loyauté'], challenges: ['Méfiance', 'Contrôle'] },
      Sagittarius: { approach: 'Amis aventuriers et multiculturels.', strengths: ['Expansion', 'Diversité'], challenges: ['Engagement', 'Excès'] },
      Capricorn: { approach: 'Amis ambitieux et utiles.', strengths: ['Réseau', 'Ambition'], challenges: ['Utilitarisme', 'Rigidité'] },
      Aquarius: { approach: 'Position naturelle — amitiés originales et humanitaires.', strengths: ['Originalité', 'Humanité'], challenges: ['Détachement', 'Excentricité'] },
      Pisces: { approach: 'Amis spirituels et compassionnels.', strengths: ['Compassion', 'Créativité'], challenges: ['Limites', 'Victimisation'] }
    },
    planetsIn: {},
    emptyHouse: 'Les amitiés et les groupes fonctionnent naturellement sans être une obsession.'
  },

  {
    number: 12,
    name: 'Maison XII',
    traditionalName: 'La Maison de l\'Inconscient',
    keywords: ['inconscient', 'karma', 'spiritualité', 'isolement', 'sacrifice'],
    lifeAreas: ['Inconscient', 'Spiritualité', 'Isolement', 'Hôpitaux/prisons', 'Ennemis cachés'],
    question: 'Quels sont mes patterns inconscients et ma connexion au divin ?',
    description: 'La Maison XII représente l\'inconscient, la spiritualité et tout ce qui est caché. C\'est la maison du karma, de la dissolution de l\'ego et de la connexion au transcendant. Elle révèle vos patterns invisibles et votre chemin vers la libération.',
    signOnCusp: {
      Aries: { approach: 'Action inconsciente et colère réprimée.', strengths: ['Courage spirituel', 'Initiative cachée'], challenges: ['Colère inconsciente', 'Impatience'] },
      Taurus: { approach: 'Attachements inconscients et sécurité.', strengths: ['Ancrage spirituel', 'Calme'], challenges: ['Attachement', 'Résistance'] },
      Gemini: { approach: 'Mental inconscient et communication.', strengths: ['Intuition mentale', 'Adaptabilité'], challenges: ['Anxiété', 'Dispersion'] },
      Cancer: { approach: 'Émotions inconscientes et mémoire.', strengths: ['Intuition profonde', 'Compassion'], challenges: ['Vulnérabilité', 'Victimisation'] },
      Leo: { approach: 'Ego inconscient et créativité cachée.', strengths: ['Créativité spirituelle', 'Générosité'], challenges: ['Ego caché', 'Besoin de reconnaissance'] },
      Virgo: { approach: 'Service inconscient et critique intérieure.', strengths: ['Service spirituel', 'Analyse'], challenges: ['Autocritique', 'Perfectionnisme'] },
      Libra: { approach: 'Relations inconscientes et équilibre.', strengths: ['Harmonie spirituelle', 'Beauté'], challenges: ['Codépendance', 'Évitement'] },
      Scorpio: { approach: 'Transformation inconsciente et pouvoir.', strengths: ['Profondeur psychique', 'Régénération'], challenges: ['Obsessions', 'Contrôle'] },
      Sagittarius: { approach: 'Quête spirituelle et expansion.', strengths: ['Vision spirituelle', 'Optimisme'], challenges: ['Évasion', 'Excès'] },
      Capricorn: { approach: 'Ambition inconsciente et structure.', strengths: ['Discipline spirituelle', 'Sagesse'], challenges: ['Peur', 'Rigidité'] },
      Aquarius: { approach: 'Humanité inconsciente et détachement.', strengths: ['Vision humanitaire', 'Originalité'], challenges: ['Aliénation', 'Détachement'] },
      Pisces: { approach: 'Position naturelle — dissolution et transcendance.', strengths: ['Spiritualité', 'Compassion'], challenges: ['Confusion', 'Addiction'] }
    },
    planetsIn: {},
    emptyHouse: 'L\'inconscient ne domine pas votre vie, ce qui peut apporter une certaine légèreté. Le signe indique vos patterns cachés.'
  }
];

// ========== FONCTIONS UTILITAIRES ==========

export function getHouseInterpretation(houseNumber: number): HouseInterpretation | null {
  return HOUSES.find(h => h.number === houseNumber) || null;
}

export function getHouseSignInterpretation(houseNumber: number, sign: ZodiacSign) {
  const house = getHouseInterpretation(houseNumber);
  if (!house) return null;
  return house.signOnCusp[sign];
}

export function getPlanetInHouseInterpretation(houseNumber: number, planet: Planet) {
  const house = getHouseInterpretation(houseNumber);
  if (!house) return null;
  return house.planetsIn[planet] || null;
}
