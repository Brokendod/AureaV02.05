// lib/aspects-interpretations.ts
// Interprétations détaillées des aspects astrologiques entre planètes

import { Planet, ZodiacSign } from './astro';

// ========== TYPES ==========

export type AspectType = 'conjunction' | 'sextile' | 'square' | 'trine' | 'opposition';

export interface Aspect {
  planet1: Planet;
  planet2: Planet;
  type: AspectType;
  orb: number; // Écart en degrés par rapport à l'aspect exact
  applying: boolean; // L'aspect se rapproche (true) ou s'éloigne (false)
}

export interface AspectInterpretation {
  title: string;
  nature: 'harmonious' | 'challenging' | 'dynamic';
  keywords: string[];
  summary: string;
  strengths: string[];
  challenges: string[];
  advice: string;
  manifestation: string;
}

// ========== CONSTANTES ==========

export const ASPECT_INFO: Record<AspectType, {
  name: string;
  symbol: string;
  degrees: number;
  nature: 'harmonious' | 'challenging' | 'dynamic';
  color: string;
  description: string;
}> = {
  conjunction: {
    name: 'Conjonction',
    symbol: '☌',
    degrees: 0,
    nature: 'dynamic',
    color: '#FFD700',
    description: 'Fusion des énergies — intensification et amplification'
  },
  sextile: {
    name: 'Sextile',
    symbol: '⚹',
    degrees: 60,
    nature: 'harmonious',
    color: '#2ECC71',
    description: 'Opportunité et facilité — talent latent à développer'
  },
  square: {
    name: 'Carré',
    symbol: '□',
    degrees: 90,
    nature: 'challenging',
    color: '#E74C3C',
    description: 'Tension créative — motivation et croissance par le défi'
  },
  trine: {
    name: 'Trigone',
    symbol: '△',
    degrees: 120,
    nature: 'harmonious',
    color: '#3498DB',
    description: 'Harmonie naturelle — dons et facilités innés'
  },
  opposition: {
    name: 'Opposition',
    symbol: '☍',
    degrees: 180,
    nature: 'challenging',
    color: '#9B59B6',
    description: 'Polarité et équilibre — intégration des opposés'
  }
};

// ========== INTERPRÉTATIONS DES ASPECTS ==========

// Structure: ASPECTS[planet1][planet2][aspectType]
// Note: Les interprétations sont symétriques (Sun-Moon = Moon-Sun)

export const ASPECT_INTERPRETATIONS: Record<string, AspectInterpretation> = {
  // ===== SOLEIL - LUNE =====
  'Sun-Moon-conjunction': {
    title: 'Nouvelle Lune intérieure',
    nature: 'dynamic',
    keywords: ['unité intérieure', 'instinct puissant', 'subjectivité', 'renouveau'],
    summary: 'Votre volonté consciente et vos besoins émotionnels sont fusionnés. Vous agissez avec une cohérence instinctive mais pouvez manquer de recul sur vous-même.',
    strengths: [
      'Grande cohérence entre ce que vous voulez et ce dont vous avez besoin',
      'Capacité à démarrer de nouveaux cycles avec enthousiasme',
      'Force intérieure et détermination naturelle',
      'Connexion profonde à votre essence'
    ],
    challenges: [
      'Difficulté à voir vos propres angles morts',
      'Tendance à la subjectivité excessive',
      'Besoin de validation extérieure parfois difficile',
      'Relations avec le sexe opposé potentiellement complexes'
    ],
    advice: 'Cultivez des relations avec des personnes qui vous offrent un miroir honnête. Votre force réside dans votre authenticité, mais vous gagnez à intégrer d\'autres perspectives.',
    manifestation: 'Vous êtes souvent perçu comme quelqu\'un d\'entier, d\'authentique. Vos nouveaux départs sont puissants car tout votre être s\'y engage.'
  },
  'Sun-Moon-sextile': {
    title: 'Dialogue intérieur fluide',
    nature: 'harmonious',
    keywords: ['équilibre', 'adaptabilité', 'créativité', 'charme'],
    summary: 'Votre conscient et votre inconscient communiquent facilement. Vous savez intuitivement comment exprimer vos émotions de manière constructive.',
    strengths: [
      'Excellente intelligence émotionnelle',
      'Capacité naturelle à créer l\'harmonie',
      'Relations équilibrées avec les deux sexes',
      'Créativité accessible et productive'
    ],
    challenges: [
      'Peut sous-utiliser ce talent naturel',
      'Tendance à éviter les confrontations nécessaires',
      'Confort pouvant mener à la stagnation'
    ],
    advice: 'Votre don pour l\'harmonie est un talent à cultiver activement. Utilisez-le pour faciliter la communication et la créativité, pas pour éviter les défis.',
    manifestation: 'Les gens vous trouvent agréable et équilibré. Vous naviguez facilement entre différents groupes et situations.'
  },
  'Sun-Moon-square': {
    title: 'Tension créatrice intérieure',
    nature: 'challenging',
    keywords: ['conflit intérieur', 'motivation', 'croissance', 'dynamisme'],
    summary: 'Une tension existe entre ce que vous voulez consciemment et ce dont vous avez besoin émotionnellement. Cette friction génère une grande énergie de transformation.',
    strengths: [
      'Motivation puissante pour évoluer',
      'Capacité à comprendre les deux côtés d\'un conflit',
      'Énergie dynamique et productive',
      'Profondeur psychologique développée par la nécessité'
    ],
    challenges: [
      'Sentiment de tiraillement intérieur récurrent',
      'Difficultés avec l\'un ou les deux parents possibles',
      'Tendance à l\'insatisfaction chronique',
      'Décisions parfois difficiles entre raison et cœur'
    ],
    advice: 'Ce carré est votre moteur de croissance. Apprenez à voir la tension comme une invitation à l\'intégration plutôt qu\'un problème à résoudre. Les deux parties de vous ont raison.',
    manifestation: 'Vous êtes souvent en mouvement, cherchant à réconcilier différentes parties de vous-même. Cette quête vous rend profond et nuancé.'
  },
  'Sun-Moon-trine': {
    title: 'Harmonie lumineuse',
    nature: 'harmonious',
    keywords: ['fluidité', 'confiance', 'charisme', 'bien-être'],
    summary: 'Une harmonie naturelle existe entre votre volonté et vos émotions. Vous possédez une confiance innée et une présence chaleureuse.',
    strengths: [
      'Confiance en soi naturelle et non arrogante',
      'Capacité à mettre les autres à l\'aise',
      'Créativité fluide et expression authentique',
      'Relations généralement harmonieuses avec les parents'
    ],
    challenges: [
      'Peut prendre cette harmonie pour acquise',
      'Risque de ne pas développer pleinement les talents',
      'Parfois trop à l\'aise dans le confort',
      'Peut ne pas comprendre ceux qui luttent'
    ],
    advice: 'Votre harmonie intérieure est un don précieux — utilisez-la pour accomplir de grandes choses plutôt que pour rester dans votre zone de confort.',
    manifestation: 'Les gens sont attirés par votre présence apaisante. Vous semblez être en paix avec vous-même, ce qui inspire confiance.'
  },
  'Sun-Moon-opposition': {
    title: 'Pleine Lune intérieure',
    nature: 'challenging',
    keywords: ['conscience', 'relations', 'objectivité', 'équilibre'],
    summary: 'Vous êtes né sous une énergie de Pleine Lune, avec une conscience aiguë de la dualité entre soi et l\'autre. Les relations sont votre terrain d\'apprentissage.',
    strengths: [
      'Grande capacité d\'objectivité sur soi-même',
      'Compréhension profonde des relations',
      'Conscience de vos projections',
      'Capacité à voir tous les côtés d\'une situation'
    ],
    challenges: [
      'Tendance à définir votre identité à travers les autres',
      'Tiraillement entre besoins personnels et relationnels',
      'Parents vécus comme très différents',
      'Difficulté à prendre des décisions seul'
    ],
    advice: 'L\'équilibre que vous cherchez ne viendra pas de l\'extérieur mais de l\'intégration intérieure. Apprenez à être complet en vous-même tout en appréciant ce que l\'autre apporte.',
    manifestation: 'Vous êtes souvent le médiateur, celui qui voit les deux côtés. Les relations sont centrales dans votre vie et votre évolution.'
  },

  // ===== SOLEIL - MERCURE =====
  // Note: Seule la conjonction est possible (Mercure ne s'éloigne jamais plus de 28° du Soleil)
  'Sun-Mercury-conjunction': {
    title: 'L\'esprit illuminé',
    nature: 'dynamic',
    keywords: ['intellect', 'communication', 'identité mentale', 'expression'],
    summary: 'Votre identité est fortement liée à votre intellect et votre communication. Vous pensez, donc vous êtes.',
    strengths: [
      'Excellentes capacités de communication',
      'Pensée claire et volonté mentale forte',
      'Capacité à s\'exprimer avec autorité',
      'Intelligence vive et curieuse'
    ],
    challenges: [
      'Peut sur-identifier avec les idées',
      'Difficulté à séparer ego et intellect',
      'Tendance à intellectualiser les émotions',
      'Combuste si trop proche (< 1°): pensées moins objectives'
    ],
    advice: 'Votre mental est puissant mais n\'est pas tout ce que vous êtes. Cultivez aussi d\'autres formes d\'intelligence — émotionnelle, corporelle, intuitive.',
    manifestation: 'Vous êtes souvent reconnu pour votre esprit vif et votre éloquence. Les gens vous écoutent quand vous parlez.'
  },

  // ===== SOLEIL - VÉNUS =====
  // Note: Seules conjonction et sextile sont possibles (Vénus ne s'éloigne jamais plus de 48° du Soleil)
  'Sun-Venus-conjunction': {
    title: 'Le charme solaire',
    nature: 'dynamic',
    keywords: ['charme', 'beauté', 'amour', 'créativité', 'valeurs'],
    summary: 'L\'amour et la beauté sont au cœur de votre identité. Vous brillez par votre grâce et votre capacité à créer l\'harmonie.',
    strengths: [
      'Charme naturel et magnétisme',
      'Sens esthétique développé',
      'Capacité à créer de la beauté',
      'Relations amoureuses centrales dans la vie',
      'Talents artistiques potentiels'
    ],
    challenges: [
      'Peut être trop dépendant de l\'approbation',
      'Tendance à éviter les conflits au détriment de l\'authenticité',
      'Vanité possible si mal aspecté',
      'Difficulté à être seul'
    ],
    advice: 'Votre don pour l\'harmonie est précieux, mais apprenez aussi à affronter ce qui est désagréable. La vraie beauté inclut l\'ombre.',
    manifestation: 'Vous attirez facilement les autres et créez une atmosphère agréable. L\'amour et les relations sont des thèmes majeurs de votre vie.'
  },

  // ===== SOLEIL - MARS =====
  'Sun-Mars-conjunction': {
    title: 'Le guerrier solaire',
    nature: 'dynamic',
    keywords: ['énergie', 'courage', 'action', 'leadership', 'compétition'],
    summary: 'Votre volonté est fusionnée avec votre énergie d\'action. Vous êtes fait pour agir, conquérir et mener.',
    strengths: [
      'Énergie vitale exceptionnelle',
      'Courage et capacité à prendre des risques',
      'Leadership naturel et charisme d\'action',
      'Capacité à démarrer et à accomplir',
      'Honnêteté directe'
    ],
    challenges: [
      'Impulsivité et impatience',
      'Tendance à la confrontation',
      'Peut épuiser les autres par son intensité',
      'Colère pouvant émerger facilement',
      'Difficulté avec l\'autorité'
    ],
    advice: 'Canalisez votre feu intérieur vers des objectifs constructifs. Votre énergie est un don — apprenez à la doser et à la diriger consciemment.',
    manifestation: 'Vous êtes perçu comme dynamique, parfois intimidant. Les gens admirent votre courage mais peuvent craindre votre intensité.'
  },
  'Sun-Mars-sextile': {
    title: 'L\'action opportune',
    nature: 'harmonious',
    keywords: ['initiative', 'confiance', 'énergie', 'assertivité'],
    summary: 'Vous savez quand et comment agir. Votre volonté et votre énergie collaborent naturellement.',
    strengths: [
      'Assertivité saine et constructive',
      'Bonne gestion de l\'énergie',
      'Capacité à saisir les opportunités',
      'Courage équilibré'
    ],
    challenges: [
      'Peut sous-utiliser ce potentiel',
      'Nécessite une activation consciente'
    ],
    advice: 'Votre talent pour l\'action efficace demande à être cultivé. Ne restez pas passif — ce sextile vous donne les outils pour réussir ce que vous entreprenez.',
    manifestation: 'Vous semblez naturellement compétent et capable. Les gens vous font confiance pour accomplir les choses.'
  },
  'Sun-Mars-square': {
    title: 'La friction créatrice',
    nature: 'challenging',
    keywords: ['tension', 'ambition', 'frustration', 'détermination'],
    summary: 'Une tension existe entre ce que vous voulez être et comment vous agissez. Cette friction génère une énorme énergie de réalisation.',
    strengths: [
      'Détermination exceptionnelle',
      'Capacité à surmonter les obstacles',
      'Énergie compétitive canalisable',
      'Résilience face à l\'adversité'
    ],
    challenges: [
      'Impulsivité et décisions précipitées',
      'Conflits avec les figures d\'autorité',
      'Frustration et colère latentes',
      'Tendance à l\'épuisement'
    ],
    advice: 'Votre carré est un moteur puissant. Apprenez à canaliser cette énergie vers des objectifs constructifs plutôt que contre vous-même ou les autres.',
    manifestation: 'Vous êtes souvent en mouvement, en action. Les défis vous stimulent, mais apprenez à choisir vos batailles.'
  },
  'Sun-Mars-trine': {
    title: 'Le héros naturel',
    nature: 'harmonious',
    keywords: ['vitalité', 'confiance', 'leadership', 'courage'],
    summary: 'Votre volonté et votre capacité d\'action sont naturellement alignées. Vous agissez avec confiance et efficacité.',
    strengths: [
      'Vitalité physique excellente',
      'Confiance en soi et en ses actions',
      'Leadership naturel sans agressivité',
      'Capacité à inspirer les autres à l\'action'
    ],
    challenges: [
      'Peut tenir les choses pour acquises',
      'Risque de sous-estimer les difficultés des autres',
      'Facilité pouvant mener à la paresse'
    ],
    advice: 'Votre talent pour l\'action est un don — utilisez-le pour accomplir de grandes choses et aider les autres à trouver leur propre courage.',
    manifestation: 'Les gens admirent votre confiance et votre capacité à agir. Vous semblez naturellement capable et compétent.'
  },
  'Sun-Mars-opposition': {
    title: 'Le miroir guerrier',
    nature: 'challenging',
    keywords: ['projection', 'confrontation', 'partenariat', 'équilibre'],
    summary: 'Votre énergie d\'action est souvent projetée sur les autres ou rencontrée à travers eux. Les relations sont des arènes d\'apprentissage.',
    strengths: [
      'Grande conscience de la dynamique de pouvoir',
      'Capacité à apprendre des autres',
      'Motivation par les relations',
      'Objectivité sur ses propres actions'
    ],
    challenges: [
      'Attirance pour des partenaires dominants ou conflictuels',
      'Tendance à la compétition dans les relations',
      'Projection de sa propre agressivité',
      'Conflits récurrents'
    ],
    advice: 'Reconnaissez votre propre guerrier intérieur au lieu de le voir uniquement chez les autres. L\'équilibre vient de l\'intégration, pas de la séparation.',
    manifestation: 'Vos relations sont souvent intenses et dynamiques. Vous apprenez beaucoup sur vous-même à travers les conflits et collaborations.'
  },

  // ===== SOLEIL - JUPITER =====
  'Sun-Jupiter-conjunction': {
    title: 'L\'optimiste radieux',
    nature: 'dynamic',
    keywords: ['expansion', 'chance', 'générosité', 'vision', 'excès'],
    summary: 'Votre personnalité est naturellement expansive et optimiste. Vous voyez grand et attirez les opportunités.',
    strengths: [
      'Optimisme contagieux',
      'Générosité naturelle',
      'Vision large et inspirante',
      'Capacité à voir le positif',
      'Chance et timing favorable'
    ],
    challenges: [
      'Tendance à l\'excès en tout',
      'Promesses difficiles à tenir',
      'Peut manquer d\'attention aux détails',
      'Orgueil ou arrogance possibles'
    ],
    advice: 'Votre enthousiasme est un don — apprenez à le canaliser avec discernement. La vraie sagesse inclut de reconnaître ses limites.',
    manifestation: 'Vous êtes perçu comme chanceux, généreux, parfois excessif. Les gens sont inspirés par votre vision positive.'
  },
  'Sun-Jupiter-sextile': {
    title: 'La chance cultivée',
    nature: 'harmonious',
    keywords: ['opportunités', 'croissance', 'sagesse', 'bienveillance'],
    summary: 'Vous avez un talent naturel pour saisir les bonnes opportunités et voir le côté positif des situations.',
    strengths: [
      'Capacité à attirer des mentors et protecteurs',
      'Optimisme réaliste et constructif',
      'Bonne fortune dans les entreprises',
      'Sagesse accessible'
    ],
    challenges: [
      'Peut sous-utiliser ce potentiel',
      'Tendance à la complaisance'
    ],
    advice: 'Votre sextile demande une activation consciente. Cherchez activement la croissance et les opportunités — elles viendront à vous.',
    manifestation: 'Les gens vous voient comme quelqu\'un de chanceux et de sage. Vous semblez toujours retomber sur vos pieds.'
  },
  'Sun-Jupiter-square': {
    title: 'L\'ambition démesurée',
    nature: 'challenging',
    keywords: ['excès', 'ambition', 'tension', 'croissance'],
    summary: 'Une tension existe entre votre ego et votre désir d\'expansion. Vous visez grand, parfois trop grand.',
    strengths: [
      'Ambition puissante et motivante',
      'Capacité à prendre des risques calculés',
      'Résilience face aux échecs',
      'Apprentissage par l\'expérience'
    ],
    challenges: [
      'Tendance à surestimer ses capacités',
      'Promesses excessives difficiles à tenir',
      'Conflits avec les figures d\'autorité morale',
      'Gestion financière potentiellement problématique'
    ],
    advice: 'Votre ambition est une force — apprenez à la tempérer avec du réalisme. Visez haut mais avec des étapes concrètes.',
    manifestation: 'Vous êtes souvent perçu comme ambitieux, parfois présomptueux. Vos réussites sont impressionnantes, vos échecs aussi.'
  },
  'Sun-Jupiter-trine': {
    title: 'La bénédiction naturelle',
    nature: 'harmonious',
    keywords: ['chance', 'sagesse', 'générosité', 'protection'],
    summary: 'Une grâce naturelle vous accompagne. Vous semblez béni par la fortune et la sagesse.',
    strengths: [
      'Chance naturelle et timing favorable',
      'Générosité innée et inspirante',
      'Confiance en la vie et en l\'avenir',
      'Capacité à inspirer les autres'
    ],
    challenges: [
      'Peut tenir cette grâce pour acquise',
      'Risque de ne pas développer pleinement le potentiel',
      'Peut ne pas comprendre ceux qui luttent'
    ],
    advice: 'Votre bénédiction est un don à partager. Utilisez votre fortune pour élever les autres, pas seulement pour votre confort.',
    manifestation: 'Les gens voient en vous quelqu\'un de béni, de sage, de généreux. Vous inspirez confiance et espoir.'
  },
  'Sun-Jupiter-opposition': {
    title: 'Le sage et l\'ego',
    nature: 'challenging',
    keywords: ['équilibre', 'excès', 'sagesse', 'projection'],
    summary: 'Votre quête de sens et d\'expansion se joue souvent à travers les autres. L\'équilibre entre confiance et humilité est votre défi.',
    strengths: [
      'Grande capacité d\'apprentissage par les autres',
      'Objectivité sur ses propres excès',
      'Richesse des échanges philosophiques',
      'Croissance par les relations'
    ],
    challenges: [
      'Partenaires vécus comme excessifs ou moralisateurs',
      'Tendance à chercher la validation externe',
      'Conflits autour des croyances et valeurs',
      'Balance difficile entre donner et recevoir'
    ],
    advice: 'La sagesse que vous cherchez chez les autres existe aussi en vous. Apprenez à être votre propre guide tout en restant ouvert.',
    manifestation: 'Vos relations impliquent souvent des thèmes de croissance, de voyage, d\'apprentissage. Vous évoluez beaucoup par les autres.'
  },

  // ===== SOLEIL - SATURNE =====
  'Sun-Saturn-conjunction': {
    title: 'Le sage précoce',
    nature: 'dynamic',
    keywords: ['maturité', 'responsabilité', 'structure', 'ambition', 'limite'],
    summary: 'Vous êtes né vieux et rajeunissez avec le temps. La responsabilité et la structure sont au cœur de votre identité.',
    strengths: [
      'Maturité et sagesse au-delà de votre âge',
      'Sens des responsabilités développé',
      'Capacité à construire sur le long terme',
      'Discipline et persévérance',
      'Autorité naturelle gagnée par l\'expérience'
    ],
    challenges: [
      'Enfance potentiellement difficile ou responsabilisante',
      'Tendance au pessimisme ou à l\'autocritique',
      'Difficulté à s\'amuser et se détendre',
      'Père vécu comme distant ou exigeant',
      'Peur de l\'échec paralysante'
    ],
    advice: 'Votre sérieux est une force, mais apprenez aussi à jouer. Le temps est votre allié — vous brillerez de plus en plus avec l\'âge.',
    manifestation: 'Vous êtes perçu comme mature, fiable, parfois austère. Les gens vous respectent et comptent sur vous.'
  },
  'Sun-Saturn-sextile': {
    title: 'La discipline constructive',
    nature: 'harmonious',
    keywords: ['structure', 'patience', 'accomplissement', 'sagesse'],
    summary: 'Vous savez naturellement comment structurer vos efforts pour atteindre vos objectifs.',
    strengths: [
      'Discipline accessible et non pesante',
      'Capacité à planifier et exécuter',
      'Respect naturel des autres',
      'Sagesse pratique'
    ],
    challenges: [
      'Peut sous-utiliser ce talent pour la structure',
      'Tendance à la prudence excessive'
    ],
    advice: 'Votre capacité à structurer est un talent précieux — utilisez-le activement pour construire quelque chose de durable.',
    manifestation: 'Les gens vous voient comme quelqu\'un de fiable et compétent. Vous inspirez confiance par votre sérieux.'
  },
  'Sun-Saturn-square': {
    title: 'L\'épreuve du temps',
    nature: 'challenging',
    keywords: ['limitation', 'frustration', 'persévérance', 'maturité'],
    summary: 'Des obstacles semblent se dresser sur votre chemin vers la réalisation de soi. Mais chaque défi vous renforce.',
    strengths: [
      'Résilience exceptionnelle',
      'Capacité à transformer les obstacles en marches',
      'Sagesse gagnée par l\'expérience difficile',
      'Détermination inébranlable'
    ],
    challenges: [
      'Sentiment d\'être bloqué ou limité',
      'Relations difficiles avec l\'autorité (père, patron)',
      'Tendance à l\'autocritique excessive',
      'Peur du succès ou de l\'échec',
      'Retards frustrants dans les accomplissements'
    ],
    advice: 'Vos limites sont vos professeurs. Chaque obstacle surmonté construit votre caractère. Le succès viendra — il sera d\'autant plus mérité.',
    manifestation: 'Votre parcours est marqué par des défis, mais aussi par une croissance remarquable. Les gens admirent votre persévérance.'
  },
  'Sun-Saturn-trine': {
    title: 'L\'architecte naturel',
    nature: 'harmonious',
    keywords: ['stabilité', 'accomplissement', 'sagesse', 'autorité'],
    summary: 'Vous avez un don naturel pour construire des structures durables dans votre vie.',
    strengths: [
      'Discipline sans effort',
      'Capacité à atteindre des objectifs à long terme',
      'Autorité naturelle et respectée',
      'Sagesse et maturité accessibles'
    ],
    challenges: [
      'Peut devenir trop conservateur',
      'Risque de rigidité',
      'Peut manquer de spontanéité'
    ],
    advice: 'Votre capacité à construire est un don — veillez à ne pas devenir prisonnier de vos propres structures. Gardez une place pour l\'imprévu.',
    manifestation: 'Vous êtes perçu comme solide, fiable, mature. Les gens vous respectent et vous font confiance pour les projets importants.'
  },
  'Sun-Saturn-opposition': {
    title: 'L\'autorité projetée',
    nature: 'challenging',
    keywords: ['autorité', 'projection', 'responsabilité', 'maturité'],
    summary: 'L\'autorité et les limites sont souvent rencontrées à travers les autres. Vos relations vous enseignent la responsabilité.',
    strengths: [
      'Grande conscience des dynamiques de pouvoir',
      'Capacité à apprendre des figures d\'autorité',
      'Objectivité sur ses propres limitations',
      'Maturité développée par les relations'
    ],
    challenges: [
      'Partenaires perçus comme limitants ou contrôlants',
      'Projection de son propre critique intérieur',
      'Difficulté à assumer sa propre autorité',
      'Sentiment d\'être jugé ou restreint'
    ],
    advice: 'L\'autorité que vous voyez chez les autres est aussi en vous. Apprenez à être votre propre Saturne — discipliné mais bienveillant.',
    manifestation: 'Vos relations impliquent souvent des thèmes d\'autorité, de responsabilité, de maturité. Vous grandissez beaucoup par les autres.'
  },

  // ===== LUNE - VÉNUS =====
  'Moon-Venus-conjunction': {
    title: 'Le cœur tendre',
    nature: 'dynamic',
    keywords: ['affection', 'beauté émotionnelle', 'charme', 'douceur'],
    summary: 'Vos besoins émotionnels et votre capacité d\'aimer sont fusionnés. Vous êtes naturellement affectueux et attirant.',
    strengths: [
      'Grande capacité d\'affection et de tendresse',
      'Sens esthétique lié à l\'émotion',
      'Charme naturel et chaleureux',
      'Capacité à créer des espaces accueillants',
      'Relations nourrissantes'
    ],
    challenges: [
      'Besoin excessif de plaire',
      'Difficulté avec le rejet ou le conflit',
      'Tendance à la complaisance affective',
      'Peut confondre amour et besoin'
    ],
    advice: 'Votre douceur est un don précieux — apprenez aussi à vous affirmer et à poser des limites. L\'amour vrai inclut l\'honnêteté.',
    manifestation: 'Vous êtes perçu comme chaleureux, aimable, attirant. Les gens se sentent à l\'aise et aimés en votre présence.'
  },
  'Moon-Venus-sextile': {
    title: 'La grâce émotionnelle',
    nature: 'harmonious',
    keywords: ['harmonie', 'charme', 'facilité relationnelle', 'art'],
    summary: 'Vos émotions et votre sens de l\'amour communiquent facilement, créant une grâce naturelle dans vos relations.',
    strengths: [
      'Facilité à créer des liens agréables',
      'Sens artistique accessible',
      'Équilibre entre donner et recevoir',
      'Charme discret mais efficace'
    ],
    challenges: [
      'Peut sous-utiliser ce talent relationnel',
      'Tendance à éviter les profondeurs émotionnelles'
    ],
    advice: 'Votre grâce relationnelle est un talent à cultiver. Utilisez-le pour créer de la beauté et de l\'harmonie autour de vous.',
    manifestation: 'Les gens apprécient votre compagnie et votre élégance émotionnelle. Vous savez naturellement mettre les autres à l\'aise.'
  },
  'Moon-Venus-square': {
    title: 'Le cœur en tension',
    nature: 'challenging',
    keywords: ['insatisfaction', 'désir', 'tension affective', 'créativité'],
    summary: 'Une tension existe entre vos besoins émotionnels et vos désirs amoureux. Cette friction peut devenir une source de créativité.',
    strengths: [
      'Profondeur émotionnelle développée',
      'Créativité née de la tension',
      'Capacité à comprendre les dynamiques relationnelles complexes',
      'Motivation à travailler sur les relations'
    ],
    challenges: [
      'Insatisfaction récurrente en amour',
      'Difficultés avec les femmes dans la vie',
      'Confusion entre besoin et désir',
      'Tendance à l\'indulgence compensatoire'
    ],
    advice: 'Votre tension intérieure peut devenir art et profondeur. Apprenez à distinguer ce dont vous avez besoin de ce que vous désirez.',
    manifestation: 'Vos relations amoureuses sont souvent complexes mais riches d\'enseignements. Vous cherchez un amour qui nourrit vraiment.'
  },
  'Moon-Venus-trine': {
    title: 'La douceur naturelle',
    nature: 'harmonious',
    keywords: ['harmonie', 'beauté', 'amour facile', 'créativité'],
    summary: 'Vos émotions et votre capacité d\'aimer coulent naturellement ensemble, créant une douceur innée.',
    strengths: [
      'Charme naturel et attractif',
      'Relations généralement harmonieuses',
      'Sens artistique développé',
      'Capacité à créer de la beauté émotionnelle'
    ],
    challenges: [
      'Peut éviter les confrontations nécessaires',
      'Tendance à la passivité relationnelle',
      'Facilité pouvant mener à la superficialité'
    ],
    advice: 'Votre douceur est un don — veillez à ne pas l\'utiliser pour éviter les vérités difficiles. L\'amour profond inclut aussi la friction.',
    manifestation: 'Les gens sont attirés par votre chaleur et votre beauté intérieure. Vous créez naturellement de l\'harmonie autour de vous.'
  },
  'Moon-Venus-opposition': {
    title: 'L\'amour miroir',
    nature: 'challenging',
    keywords: ['projection', 'désir', 'relations', 'équilibre'],
    summary: 'Vos besoins émotionnels et vos désirs amoureux sont souvent rencontrés à travers les autres. Les relations sont votre école.',
    strengths: [
      'Grande conscience relationnelle',
      'Capacité à apprendre par l\'amour',
      'Objectivité sur ses propres besoins affectifs',
      'Richesse des échanges émotionnels'
    ],
    challenges: [
      'Dépendance affective possible',
      'Tendance à chercher à l\'extérieur ce qui est en soi',
      'Partenaires perçus comme indulgents ou superficiels',
      'Difficulté à être seul'
    ],
    advice: 'L\'amour que vous cherchez existe aussi en vous. Apprenez à vous nourrir vous-même tout en appréciant ce que l\'autre apporte.',
    manifestation: 'Vos relations sont centrales dans votre vie émotionnelle. Vous évoluez beaucoup par et pour l\'amour.'
  },

  // ===== VÉNUS - MARS =====
  'Venus-Mars-conjunction': {
    title: 'La passion incarnée',
    nature: 'dynamic',
    keywords: ['passion', 'magnétisme', 'créativité', 'désir', 'attraction'],
    summary: 'L\'amour et le désir sont fusionnés en vous. Vous possédez un magnétisme naturel et une passion créatrice.',
    strengths: [
      'Magnétisme sexuel et romantique puissant',
      'Créativité passionnée',
      'Capacité à poursuivre ce que vous aimez',
      'Charme actif et engageant',
      'Intégration du masculin et du féminin'
    ],
    challenges: [
      'Intensité pouvant être écrasante',
      'Difficulté à séparer amour et désir',
      'Impatience en amour',
      'Possessivité possible'
    ],
    advice: 'Votre passion est un feu puissant — apprenez à le canaliser consciemment. La vraie intimité requiert aussi de la douceur et de la patience.',
    manifestation: 'Vous êtes perçu comme passionné, magnétique, créatif. Les gens sont attirés par votre intensité et votre vitalité.'
  },
  'Venus-Mars-sextile': {
    title: 'Le charme actif',
    nature: 'harmonious',
    keywords: ['séduction', 'créativité', 'équilibre', 'attraction'],
    summary: 'Vous savez naturellement comment combiner charme et action. Votre approche amoureuse est équilibrée.',
    strengths: [
      'Capacité de séduction efficace et naturelle',
      'Créativité accessible',
      'Bon équilibre donner/recevoir en amour',
      'Assertivité gracieuse'
    ],
    challenges: [
      'Peut sous-utiliser ce charme',
      'Tendance à la facilité relationnelle'
    ],
    advice: 'Votre talent pour l\'amour actif est précieux — utilisez-le pour créer des relations dynamiques et épanouissantes.',
    manifestation: 'Les gens apprécient votre approche équilibrée des relations. Vous savez être à la fois doux et direct.'
  },
  'Venus-Mars-square': {
    title: 'La tension passionnelle',
    nature: 'challenging',
    keywords: ['frustration', 'passion', 'conflit', 'créativité'],
    summary: 'Une tension existe entre ce que vous aimez et comment vous agissez. Cette friction génère une grande énergie créative et passionnelle.',
    strengths: [
      'Passion intense et motivante',
      'Créativité née de la tension',
      'Magnétisme du conflit intérieur',
      'Capacité à transformer la frustration en art'
    ],
    challenges: [
      'Relations amoureuses souvent conflictuelles',
      'Frustration sexuelle ou romantique',
      'Difficulté à harmoniser désir et tendresse',
      'Timing souvent décalé en amour'
    ],
    advice: 'Votre passion est votre force — apprenez à l\'exprimer de manière constructive. La tension peut devenir créativité plutôt que conflit.',
    manifestation: 'Vos relations sont souvent intenses et dynamiques. Vous cherchez une passion qui transcende le quotidien.'
  },
  'Venus-Mars-trine': {
    title: 'L\'amour fluide',
    nature: 'harmonious',
    keywords: ['harmonie', 'passion', 'créativité', 'magnétisme'],
    summary: 'L\'amour et le désir coulent naturellement ensemble en vous. Vous possédez un charme magnétique sans effort.',
    strengths: [
      'Magnétisme naturel et attractif',
      'Relations amoureuses généralement harmonieuses',
      'Créativité passionnée et fluide',
      'Capacité à aimer activement'
    ],
    challenges: [
      'Peut tenir cette harmonie pour acquise',
      'Risque de superficialité passionnelle',
      'Facilité pouvant mener à l\'ennui'
    ],
    advice: 'Votre don pour l\'amour passionné est précieux — utilisez-le pour créer des relations profondes, pas seulement agréables.',
    manifestation: 'Les gens sont attirés par votre chaleur et votre vitalité amoureuse. Vous semblez naturellement épanoui dans l\'amour.'
  },
  'Venus-Mars-opposition': {
    title: 'L\'attraction des opposés',
    nature: 'challenging',
    keywords: ['polarité', 'attraction', 'projection', 'passion'],
    summary: 'L\'amour et le désir sont souvent rencontrés à travers les autres. Vos relations sont des danses de polarités.',
    strengths: [
      'Grande conscience de la dynamique amoureuse',
      'Attraction puissante pour les partenaires',
      'Capacité à apprendre par les relations',
      'Passion relationnelle intense'
    ],
    challenges: [
      'Projection des qualités désirées sur l\'autre',
      'Relations comme champs de bataille',
      'Difficulté à intégrer tendresse et désir en soi',
      'Dépendance relationnelle possible'
    ],
    advice: 'Les qualités que vous admirez chez l\'autre existent aussi en vous. Intégrez vos propres polarités pour des relations plus équilibrées.',
    manifestation: 'Vos relations sont souvent passionnées et intenses. Vous êtes attiré par des personnes qui semblent posséder ce que vous cherchez.'
  },
};

// ========== FONCTIONS UTILITAIRES ==========

/**
 * Génère une clé unique pour un aspect
 */
export function getAspectKey(planet1: Planet, planet2: Planet, aspectType: AspectType): string {
  // Ordre alphabétique pour cohérence
  const [p1, p2] = [planet1, planet2].sort();
  return `${p1}-${p2}-${aspectType}`;
}

/**
 * Récupère l'interprétation d'un aspect
 */
export function getAspectInterpretation(
  planet1: Planet,
  planet2: Planet,
  aspectType: AspectType
): AspectInterpretation | null {
  const key = getAspectKey(planet1, planet2, aspectType);
  return ASPECT_INTERPRETATIONS[key] || null;
}

/**
 * Génère une interprétation par défaut si non trouvée
 */
export function generateDefaultInterpretation(
  planet1: Planet,
  planet2: Planet,
  aspectType: AspectType
): AspectInterpretation {
  const info = ASPECT_INFO[aspectType];
  
  return {
    title: `${planet1} ${info.symbol} ${planet2}`,
    nature: info.nature,
    keywords: [planet1.toLowerCase(), planet2.toLowerCase(), info.name.toLowerCase()],
    summary: `L'énergie de ${planet1} est en ${info.name.toLowerCase()} avec celle de ${planet2}. ${info.description}.`,
    strengths: [`Les qualités de ${planet1} et ${planet2} interagissent de manière ${info.nature === 'harmonious' ? 'fluide' : 'dynamique'}.`],
    challenges: [`Cette combinaison demande une attention consciente pour être bien intégrée.`],
    advice: `Explorez comment ces deux énergies peuvent travailler ensemble dans votre vie.`,
    manifestation: `Cet aspect colore votre façon d'exprimer à la fois ${planet1} et ${planet2}.`
  };
}

/**
 * Liste tous les aspects majeurs d'un thème
 */
export function calculateNatalAspects(
  planetPositions: Record<Planet, { sign: ZodiacSign; degree: number }>
): Aspect[] {
  const aspects: Aspect[] = [];
  const planets: Planet[] = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
  const aspectAngles: { type: AspectType; angle: number; orb: number }[] = [
    { type: 'conjunction', angle: 0, orb: 10 },
    { type: 'sextile', angle: 60, orb: 6 },
    { type: 'square', angle: 90, orb: 8 },
    { type: 'trine', angle: 120, orb: 8 },
    { type: 'opposition', angle: 180, orb: 10 },
  ];
  
  for (let i = 0; i < planets.length; i++) {
    for (let j = i + 1; j < planets.length; j++) {
      const planet1 = planets[i];
      const planet2 = planets[j];
      const pos1 = planetPositions[planet1];
      const pos2 = planetPositions[planet2];
      
      if (!pos1 || !pos2) continue;
      
      const diff = Math.abs(pos1.degree - pos2.degree);
      const normalizedDiff = diff > 180 ? 360 - diff : diff;
      
      for (const { type, angle, orb } of aspectAngles) {
        const actualOrb = Math.abs(normalizedDiff - angle);
        if (actualOrb <= orb) {
          aspects.push({
            planet1,
            planet2,
            type,
            orb: Math.round(actualOrb * 10) / 10,
            applying: pos1.degree < pos2.degree
          });
          break; // Un seul aspect par paire
        }
      }
    }
  }
  
  return aspects;
}
