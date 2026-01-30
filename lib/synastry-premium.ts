// ============================================
// AUREA - SYNASTRIE PREMIUM
// ============================================
// Analyse inter-charts approfondie
// Plus de 150 interprétations détaillées
// ============================================

import { ZodiacSign, NatalChart, Planet } from './astro';

// ============================================
// TYPES
// ============================================

export type AspectType = 'conjunction' | 'sextile' | 'square' | 'trine' | 'opposition';

export interface SynastryAspect {
  planet1: string;
  person1: string;
  planet2: string;
  person2: string;
  aspectType: AspectType;
  orb: number;
  exactDegree: number;
  interpretation: AspectInterpretation;
}

export interface AspectInterpretation {
  title: string;
  nature: 'harmonious' | 'challenging' | 'dynamic' | 'karmic';
  intensity: 1 | 2 | 3 | 4 | 5;
  summary: string;
  inLove: string;
  inFriendship: string;
  inWork: string;
  challenges: string;
  gifts: string;
  advice: string;
}

export interface SynastryReport {
  // Scores détaillés
  scores: {
    overall: number;
    romantic: number;
    emotional: number;
    intellectual: number;
    physical: number;
    spiritual: number;
    longTerm: number;
    friendship: number;
    professional: number;
  };
  
  // Analyses
  category: 'soulmate' | 'complementary' | 'growth' | 'challenging' | 'karmic';
  summary: string;
  
  // Aspects détaillés
  aspects: {
    major: SynastryAspect[];
    minor: SynastryAspect[];
  };
  
  // Analyses thématiques
  romanticChemistry: ThematicAnalysis;
  emotionalConnection: ThematicAnalysis;
  communication: ThematicAnalysis;
  intimacy: ThematicAnalysis;
  sharedGoals: ThematicAnalysis;
  challenges: ThematicAnalysis;
  
  // Conseils
  strengthsToNurture: string[];
  areasToWorkOn: string[];
  relationshipAdvice: string[];
  
  // Timing
  bestPeriods: string;
  challengingPeriods: string;
}

export interface ThematicAnalysis {
  score: number;
  level: 'exceptional' | 'strong' | 'moderate' | 'developing' | 'challenging';
  title: string;
  description: string;
  details: string[];
}

// ============================================
// CONSTANTES ASTROLOGIQUES
// ============================================

const ASPECT_ORBS: Record<AspectType, number> = {
  conjunction: 8,
  opposition: 8,
  trine: 8,
  square: 7,
  sextile: 6
};

const ASPECT_ANGLES: Record<AspectType, number> = {
  conjunction: 0,
  sextile: 60,
  square: 90,
  trine: 120,
  opposition: 180
};

// Planètes importantes pour la synastrie (ordre de priorité)
const SYNASTRY_PLANETS: string[] = [
  'Sun', 'Moon', 'Venus', 'Mars', 'Mercury', 
  'Jupiter', 'Saturn', 'Ascendant'
];

// ============================================
// INTERPRÉTATIONS DES ASPECTS INTER-CHARTS
// ============================================

// SOLEIL - SOLEIL
const SUN_SUN_ASPECTS: Record<AspectType, AspectInterpretation> = {
  conjunction: {
    title: "Identités Fusionnées",
    nature: 'dynamic',
    intensity: 5,
    summary: "Vos essences vitales vibrent à l'unisson. Vous vous reconnaissez profondément l'un dans l'autre, comme si vous partagiez le même centre. Cette connexion est puissante mais peut créer de la compétition.",
    inLove: "Vous brillez ensemble et séparément. L'admiration mutuelle est forte, mais attention à ne pas entrer en rivalité pour la lumière. Célébrez vos succès respectifs plutôt que de vous comparer.",
    inFriendship: "Une amitié basée sur une compréhension profonde de ce qui fait vibrer l'autre. Vous vous encouragez mutuellement à être authentiques.",
    inWork: "Excellente collaboration créative, mais définissez clairement les rôles pour éviter les conflits d'ego. Deux leaders doivent apprendre à partager la scène.",
    challenges: "Rivalité inconsciente, ego en compétition, difficulté à laisser l'autre briller",
    gifts: "Vitalité partagée, validation mutuelle profonde, inspiration réciproque",
    advice: "Créez des espaces où chacun peut briller individuellement. Votre lumière combinée peut éclairer le monde — si vous la dirigez ensemble plutôt que l'un contre l'autre."
  },
  sextile: {
    title: "Soutien Naturel",
    nature: 'harmonious',
    intensity: 3,
    summary: "Vos identités se soutiennent avec une facilité agréable. Il y a une compatibilité de base qui permet à chacun de s'épanouir sans effort excessif.",
    inLove: "Vous vous encouragez naturellement dans vos projets de vie. L'un admire les qualités de l'autre sans jalousie. La relation est nourrissante.",
    inFriendship: "Amitié légère et enrichissante. Vous apprenez l'un de l'autre sans friction.",
    inWork: "Collaboration productive et agréable. Chacun apporte quelque chose d'utile.",
    challenges: "Peut manquer d'intensité ou de passion profonde",
    gifts: "Harmonie facile, respect mutuel, encouragement naturel",
    advice: "Profitez de cette facilité mais n'oubliez pas de maintenir un certain niveau de challenge pour grandir ensemble."
  },
  square: {
    title: "Friction Créatrice",
    nature: 'challenging',
    intensity: 4,
    summary: "Tension palpable entre vos identités. Ce que l'un valorise peut frustrer l'autre. Pourtant, cette friction crée une énergie qui peut être transformée en croissance.",
    inLove: "Attraction magnétique mêlée de frustration. Vous vous challengez mutuellement — pour le meilleur ou le pire selon votre maturité. La passion est forte mais turbulente.",
    inFriendship: "Des désaccords fréquents sur les valeurs fondamentales. L'amitié demande un effort conscient.",
    inWork: "Tensions sur la direction à prendre, conflits de leadership. Peut être productif si canalisé.",
    challenges: "Conflits d'ego, frustration chronique, incompréhension des priorités de l'autre",
    gifts: "Croissance mutuelle forcée, énergie dynamique, motivation à s'améliorer",
    advice: "Acceptez que vous êtes fondamentalement différents. Utilisez la tension comme carburant pour grandir plutôt que comme raison de vous battre."
  },
  trine: {
    title: "Harmonie Solaire",
    nature: 'harmonious',
    intensity: 4,
    summary: "Vos essences sont naturellement compatibles. Il y a une compréhension instinctive, un respect mutuel profond, une facilité à être ensemble.",
    inLove: "L'un complète l'autre naturellement. Vous vous sentez vus, appréciés, validés. La relation coule avec une facilité rare.",
    inFriendship: "Amitié profonde et durable. Vous vous comprenez sans effort et vous soutenez mutuellement.",
    inWork: "Collaboration harmonieuse et productive. Chacun valorise la contribution de l'autre.",
    challenges: "Peut devenir trop confortable, manque de challenge",
    gifts: "Acceptation mutuelle, soutien naturel, croissance facilitée",
    advice: "Cette harmonie est un cadeau — ne la prenez pas pour acquise. Continuez à vous inspirer mutuellement pour éviter la stagnation."
  },
  opposition: {
    title: "Miroirs Opposés",
    nature: 'dynamic',
    intensity: 5,
    summary: "Vous êtes comme deux faces d'une même pièce. L'attraction est puissante car l'autre possède ce qui vous manque. Cette complémentarité peut créer un équilibre parfait ou une polarisation.",
    inLove: "Fascination intense pour l'autre. Vous vous complétez magnifiquement si vous acceptez vos différences. Sinon, vous risquez de vous polariser en camps opposés.",
    inFriendship: "Vous apprenez beaucoup l'un de l'autre en voyant la vie différemment. Enrichissant mais parfois éprouvant.",
    inWork: "Perspectives complémentaires qui peuvent mener à d'excellentes solutions si vous collaborez au lieu de vous opposer.",
    challenges: "Polarisation, projection, voir l'autre comme 'l'ennemi'",
    gifts: "Complétude, équilibre, perspective élargie, croissance par le contraste",
    advice: "Ce que vous admirez ou critiquez chez l'autre est souvent ce que vous devez développer en vous. L'autre est votre miroir — apprenez de lui."
  }
};

// SOLEIL - LUNE (très important en synastrie amoureuse)
const SUN_MOON_ASPECTS: Record<AspectType, AspectInterpretation> = {
  conjunction: {
    title: "Union Classique",
    nature: 'harmonious',
    intensity: 5,
    summary: "L'aspect le plus puissant en synastrie amoureuse. Le Soleil de l'un nourrit directement les besoins émotionnels de l'autre. Connexion instinctive et profonde.",
    inLove: "La personne Soleil donne naturellement ce dont la personne Lune a besoin. La Lune soutient et nourrit l'identité du Soleil. Un classique des relations durables.",
    inFriendship: "Lien protecteur et nourrissant. L'un tend naturellement à prendre soin de l'autre.",
    inWork: "Le Soleil inspire, la Lune soutient. Excellente dynamique leader/supporter.",
    challenges: "La Lune peut devenir trop dépendante du Soleil, le Soleil peut prendre la Lune pour acquise",
    gifts: "Sécurité émotionnelle profonde, compréhension instinctive, soutien mutuel naturel",
    advice: "Cet aspect est un trésor. Nourrissez-le consciemment en continuant à vous soutenir mutuellement même quand la relation devient routinière."
  },
  sextile: {
    title: "Soutien Émotionnel Facile",
    nature: 'harmonious',
    intensity: 3,
    summary: "L'identité de l'un et les émotions de l'autre s'harmonisent avec une relative facilité. Le soutien émotionnel est naturel sans être fusionnel.",
    inLove: "Vous vous comprenez bien émotionnellement. La relation est nourrissante et stable sans être étouffante.",
    inFriendship: "Amitié équilibrée où chacun se sent vu et soutenu.",
    inWork: "Bonne dynamique où les besoins émotionnels sont respectés tout en avançant sur les objectifs.",
    challenges: "Peut manquer de profondeur ou d'intensité",
    gifts: "Harmonie émotionnelle, respect mutuel, stabilité",
    advice: "Profitez de cette facilité tout en cultivant une intimité plus profonde si c'est ce que vous recherchez."
  },
  square: {
    title: "Tension Identité-Émotion",
    nature: 'challenging',
    intensity: 4,
    summary: "Ce que le Soleil veut être peut heurter les besoins émotionnels de la Lune. Friction entre affirmation de soi et sécurité émotionnelle.",
    inLove: "L'un peut blesser l'autre sans le vouloir en étant simplement lui-même. La Lune se sent non soutenue, le Soleil se sent étouffé. Demande un travail conscient.",
    inFriendship: "Incompréhensions fréquentes. Ce qui est important pour l'un semble négligeable à l'autre.",
    inWork: "Les objectifs professionnels de l'un peuvent créer de l'anxiété chez l'autre.",
    challenges: "Blessures émotionnelles involontaires, incompréhension des besoins mutuels",
    gifts: "Opportunité de croissance, apprendre à communiquer ses besoins clairement",
    advice: "Verbalisez vos besoins plutôt que de supposer que l'autre devrait 'savoir'. La compréhension doit être construite, elle n'est pas automatique ici."
  },
  trine: {
    title: "Harmonie Profonde",
    nature: 'harmonious',
    intensity: 4,
    summary: "L'identité de l'un nourrit naturellement les émotions de l'autre. Il y a une compréhension instinctive qui crée une profonde sécurité.",
    inLove: "Vous vous sentez 'chez vous' ensemble. L'un soutient naturellement l'autre. La connexion est profonde et réconfortante.",
    inFriendship: "Amitié nourrissante et durable. Vous pouvez être vulnérables ensemble.",
    inWork: "Excellente dynamique de soutien. Les émotions sont prises en compte naturellement.",
    challenges: "Peut devenir trop confortable, perte de passion",
    gifts: "Sécurité émotionnelle, intimité naturelle, soutien inconditionnel",
    advice: "Cette connexion est rare — protégez-la en continuant à nourrir l'autre même quand tout semble aller bien."
  },
  opposition: {
    title: "Complémentarité Délicate",
    nature: 'dynamic',
    intensity: 4,
    summary: "Le Soleil et la Lune sont en face à face, créant une attirance forte mais aussi une tension entre ce que l'un veut être et ce dont l'autre a besoin.",
    inLove: "Attirance magnétique. L'un possède ce dont l'autre a besoin, mais le donner demande un effort conscient. Peut créer une belle complémentarité ou des frustrations.",
    inFriendship: "Vous vous complétez mais vos besoins peuvent parfois entrer en conflit.",
    inWork: "Perspectives différentes qui peuvent enrichir ou créer des tensions selon la gestion.",
    challenges: "Tiraillement entre besoins personnels et besoins relationnels",
    gifts: "Équilibre des polarités, croissance par l'intégration des contraires",
    advice: "Voyez l'autre comme votre complément, pas votre adversaire. Ce que vous percevez comme un obstacle peut être exactement ce dont vous avez besoin pour grandir."
  }
};

// VÉNUS - MARS (chimie et attraction)
const VENUS_MARS_ASPECTS: Record<AspectType, AspectInterpretation> = {
  conjunction: {
    title: "Magnétisme Irrésistible",
    nature: 'dynamic',
    intensity: 5,
    summary: "L'aspect classique de l'attraction physique et romantique intense. Vénus (amour) et Mars (désir) fusionnent, créant une chimie explosive.",
    inLove: "Attraction physique puissante et immédiate. La passion est intense, presque magnétique. Excellent pour la vie intime mais doit être équilibré par d'autres aspects pour durer.",
    inFriendship: "Peut créer une tension sous-jacente non-dite. Amitié difficile à maintenir platonique.",
    inWork: "Dynamique énergétique intense. Peut être très productive ou source de distraction.",
    challenges: "Peut être purement physique sans profondeur émotionnelle, risque de combustion rapide",
    gifts: "Passion intense, attraction mutuelle, vitalité dans la relation",
    advice: "Cette chimie est un cadeau — mais ne confondez pas passion et compatibilité. Assurez-vous de construire aussi une connexion émotionnelle et intellectuelle."
  },
  sextile: {
    title: "Attraction Équilibrée",
    nature: 'harmonious',
    intensity: 3,
    summary: "Attraction agréable et équilibrée. La chimie est présente sans être dévorante, permettant une relation plus stable.",
    inLove: "Attirance mutuelle plaisante. La vie intime est satisfaisante sans être obsessionnelle.",
    inFriendship: "Une légère tension flirteuse qui ajoute de la saveur à l'amitié.",
    inWork: "Dynamique agréable et productive.",
    challenges: "Peut manquer d'intensité pour certains",
    gifts: "Harmonie dans l'expression du désir et de l'affection",
    advice: "Profitez de cette compatibilité naturelle et cultivez-la avec attention et romance."
  },
  square: {
    title: "Passion Turbulente",
    nature: 'challenging',
    intensity: 5,
    summary: "Friction intense entre désir et affection. L'attraction est forte mais souvent frustrante. Beaucoup de passion mais aussi de conflits.",
    inLove: "Attirance puissante mêlée de frustration. Le timing semble toujours décalé — l'un veut quand l'autre ne peut pas. Passion volcanique avec disputes fréquentes.",
    inFriendship: "Tension latente qui peut exploser ou créer un malaise.",
    inWork: "Conflits sur les méthodes et le timing. Productif si canalisé.",
    challenges: "Disputes fréquentes, frustration sexuelle, incompatibilité de rythme",
    gifts: "Passion intense, énergie créatrice, impossibilité de l'ennui",
    advice: "Apprenez à voir la friction comme du piment plutôt que du poison. Communiquez sur vos besoins et trouvez des compromis créatifs."
  },
  trine: {
    title: "Harmonie Passionnée",
    nature: 'harmonious',
    intensity: 4,
    summary: "Le désir et l'amour coulent naturellement ensemble. L'attraction est forte ET harmonieuse — un équilibre rare et précieux.",
    inLove: "La vie intime et romantique est naturellement satisfaisante. Vous vous désirez et vous vous aimez avec la même facilité.",
    inFriendship: "Chimie agréable qui enrichit l'amitié sans la compliquer.",
    inWork: "Dynamique créative et productive.",
    challenges: "Peut devenir trop facile, perdre en intensité avec le temps",
    gifts: "Compatibilité physique et affective naturelle, facilité relationnelle",
    advice: "Cette harmonie est rare — ne la prenez pas pour acquise. Continuez à nourrir la romance et le désir consciemment."
  },
  opposition: {
    title: "Aimant Relationnel",
    nature: 'dynamic',
    intensity: 5,
    summary: "Polarité magnétique entre ce que l'un désire et ce que l'autre offre. L'attraction est intense, basée sur une complémentarité fascinante.",
    inLove: "Attirance forte car l'autre semble posséder exactement ce que vous recherchez. La tension est délicieuse mais peut aussi frustrer.",
    inFriendship: "Dynamique intéressante qui peut osciller entre complicité et tension.",
    inWork: "Approches complémentaires qui peuvent être très productives.",
    challenges: "Peut tomber dans des jeux de pouvoir, attraction-répulsion",
    gifts: "Magnétisme puissant, complémentarité passionnelle, découverte de soi à travers l'autre",
    advice: "L'autre n'est pas là pour combler tous vos manques — mais pour vous montrer ce que vous pouvez développer en vous-même."
  }
};

// LUNE - LUNE (connexion émotionnelle)
const MOON_MOON_ASPECTS: Record<AspectType, AspectInterpretation> = {
  conjunction: {
    title: "Âmes Jumelles Émotionnelles",
    nature: 'harmonious',
    intensity: 5,
    summary: "Vos besoins émotionnels profonds sont identiques. Vous vous comprenez instinctivement, vous réconfortez de la même manière, vous sentez en sécurité ensemble.",
    inLove: "Connexion émotionnelle extraordinaire. Vous savez intuitivement ce dont l'autre a besoin. La vulnérabilité est facile et le foyer partagé sera harmonieux.",
    inFriendship: "Amitié profonde basée sur une compréhension émotionnelle rare.",
    inWork: "Vous naviguez les émotions de groupe de manière similaire.",
    challenges: "Risque d'amplifier mutuellement les humeurs négatives, besoin de différenciation",
    gifts: "Compréhension intuitive, sécurité émotionnelle profonde, intimité facile",
    advice: "Veillez à maintenir votre individualité tout en profitant de cette connexion rare. Ne vous perdez pas l'un dans l'autre."
  },
  sextile: {
    title: "Soutien Émotionnel Naturel",
    nature: 'harmonious',
    intensity: 3,
    summary: "Vos mondes émotionnels se soutiennent avec facilité. La compréhension n'est pas totale mais suffisante pour créer un espace sûr.",
    inLove: "Vous vous réconfortez mutuellement sans effort. La relation émotionnelle est stable et nourrissante.",
    inFriendship: "Amitié émotionnellement soutenante et équilibrée.",
    inWork: "Bonne gestion émotionnelle collective.",
    challenges: "Connexion agréable mais peut manquer de profondeur intense",
    gifts: "Stabilité émotionnelle, respect mutuel des besoins",
    advice: "Cultivez l'intimité progressivement — cette base stable est idéale pour approfondir."
  },
  square: {
    title: "Dissonance Émotionnelle",
    nature: 'challenging',
    intensity: 4,
    summary: "Vos besoins émotionnels sont en conflit. Ce qui réconforte l'un peut irriter l'autre. Demande un travail conscient de compréhension.",
    inLove: "Incompréhensions émotionnelles fréquentes. Vous blessez l'autre sans le vouloir. La sécurité émotionnelle doit être construite activement.",
    inFriendship: "Friction sur les besoins émotionnels. Demande patience et adaptation.",
    inWork: "Gestion émotionnelle différente qui peut créer des tensions.",
    challenges: "Frustration émotionnelle, sentiment de ne pas être compris, réactivité mutuelle",
    gifts: "Opportunité d'élargir sa gamme émotionnelle, croissance par l'adaptation",
    advice: "Verbalisez vos besoins clairement — ne supposez pas que l'autre 'devrait' comprendre. Apprenez le langage émotionnel de l'autre."
  },
  trine: {
    title: "Résonance Émotionnelle",
    nature: 'harmonious',
    intensity: 4,
    summary: "Vos lunes sont en harmonie naturelle. Il y a une compréhension émotionnelle instinctive, un réconfort mutuel facile, une intimité naturelle.",
    inLove: "Vous vous sentez émotionnellement chez vous ensemble. La vulnérabilité est sûre, le foyer sera harmonieux.",
    inFriendship: "Amitié profonde et réconfortante qui dure dans le temps.",
    inWork: "Navigation émotionnelle harmonieuse des défis professionnels.",
    challenges: "Peut devenir trop fusionnel ou confortable",
    gifts: "Sécurité émotionnelle profonde, intimité naturelle, guérison mutuelle",
    advice: "Cette connexion est un trésor pour une relation durable. Nourrissez-la consciemment."
  },
  opposition: {
    title: "Complémentarité Lunaire",
    nature: 'dynamic',
    intensity: 4,
    summary: "Vos besoins émotionnels sont complémentaires plutôt qu'identiques. Ce dont l'un a besoin, l'autre peut l'offrir — et vice versa.",
    inLove: "Vous vous équilibrez émotionnellement. L'un stabilise quand l'autre vacille. Peut créer une belle interdépendance ou une frustration mutuelle.",
    inFriendship: "Vous vous complétez émotionnellement, apportant ce qui manque à l'autre.",
    inWork: "Perspectives émotionnelles différentes qui enrichissent les décisions.",
    challenges: "Tiraillement entre besoins opposés, incompréhension possible",
    gifts: "Équilibre émotionnel, complétude, apprentissage mutuel",
    advice: "Apprenez à voir vos différences comme des ressources plutôt que des obstacles. Vous avez chacun ce dont l'autre a besoin."
  }
};

// MERCURE - MERCURE (communication)
const MERCURY_MERCURY_ASPECTS: Record<AspectType, AspectInterpretation> = {
  conjunction: {
    title: "Esprits Synchronisés",
    nature: 'harmonious',
    intensity: 4,
    summary: "Vos esprits fonctionnent de manière similaire. Communication fluide, compréhension rapide, sens de l'humour partagé.",
    inLove: "Les conversations sont faciles et stimulantes. Vous vous comprenez au quart de tour.",
    inFriendship: "Discussions passionnantes, humour partagé, compréhension intellectuelle.",
    inWork: "Communication efficace, brainstorming productif, peu de malentendus.",
    challenges: "Risque de tourner en rond dans des schémas de pensée similaires",
    gifts: "Communication fluide, compréhension rapide, stimulation intellectuelle mutuelle",
    advice: "Profitez de cette facilité tout en cherchant des perspectives extérieures pour éviter la pensée de groupe."
  },
  sextile: {
    title: "Échange Stimulant",
    nature: 'harmonious',
    intensity: 3,
    summary: "Vos esprits se complètent agréablement. La communication est facile et enrichissante.",
    inLove: "Conversations plaisantes qui nourrissent la relation.",
    inFriendship: "Échanges intellectuels stimulants et agréables.",
    inWork: "Bonne collaboration intellectuelle et communication claire.",
    challenges: "Peut manquer de profondeur ou de challenge intellectuel",
    gifts: "Facilité de communication, respect des idées de l'autre",
    advice: "Explorez de nouveaux sujets ensemble pour continuer à vous stimuler mutuellement."
  },
  square: {
    title: "Friction Intellectuelle",
    nature: 'challenging',
    intensity: 3,
    summary: "Vos manières de penser sont en conflit. Malentendus fréquents, interprétations différentes, débats animés.",
    inLove: "Les conversations peuvent dégénérer en disputes. Vous ne vous comprenez pas toujours.",
    inFriendship: "Débats stimulants mais parfois frustrants.",
    inWork: "Malentendus sur les instructions, approches différentes des problèmes.",
    challenges: "Malentendus fréquents, frustration communicationnelle, débats stériles",
    gifts: "Perspectives différentes, stimulation intellectuelle par le conflit",
    advice: "Prenez le temps de clarifier ce que vous voulez dire. Ne supposez pas que l'autre a compris — vérifiez."
  },
  trine: {
    title: "Harmonie Mentale",
    nature: 'harmonious',
    intensity: 4,
    summary: "Vos esprits sont naturellement en phase. La communication coule, la compréhension est instinctive.",
    inLove: "Les conversations nourrissent la relation. Vous vous comprenez profondément.",
    inFriendship: "Échanges riches et faciles qui cimentent l'amitié.",
    inWork: "Collaboration intellectuelle fluide et productive.",
    challenges: "Peut manquer de challenge intellectuel",
    gifts: "Communication naturelle, compréhension profonde, stimulation intellectuelle",
    advice: "Cette facilité de communication est précieuse pour résoudre tous les autres défis de la relation."
  },
  opposition: {
    title: "Perspectives Opposées",
    nature: 'dynamic',
    intensity: 3,
    summary: "Vos manières de penser sont complémentaires. L'un voit ce que l'autre manque. Stimulant mais parfois frustrant.",
    inLove: "Vous vous complétez intellectuellement. Les débats peuvent être enrichissants ou épuisants.",
    inFriendship: "Perspectives différentes qui élargissent la vision de chacun.",
    inWork: "Points de vue complémentaires utiles pour les décisions complexes.",
    challenges: "Débats sans fin, difficulté à s'accorder, sentiment de ne pas être compris",
    gifts: "Vision élargie, perspectives complémentaires, croissance intellectuelle",
    advice: "Voyez vos différences de pensée comme une richesse plutôt qu'un obstacle. Ensemble, vous voyez plus que séparément."
  }
};

// VÉNUS - VÉNUS (valeurs et amour)
const VENUS_VENUS_ASPECTS: Record<AspectType, AspectInterpretation> = {
  conjunction: {
    title: "Cœurs Synchronisés",
    nature: 'harmonious',
    intensity: 4,
    summary: "Vos valeurs, goûts esthétiques et manières d'aimer sont identiques. Vous aimez les mêmes choses et de la même façon.",
    inLove: "Vous partagez les mêmes idées de l'amour et de la romance. Facilité à créer une vie belle ensemble.",
    inFriendship: "Goûts partagés, activités communes faciles à trouver.",
    inWork: "Vision esthétique et valeurs professionnelles alignées.",
    challenges: "Peut manquer de stimulation par la différence",
    gifts: "Harmonie des valeurs, goûts partagés, facilité relationnelle",
    advice: "Profitez de cette harmonie naturelle tout en restant ouverts à de nouvelles expériences."
  },
  sextile: {
    title: "Affinités Naturelles",
    nature: 'harmonious',
    intensity: 3,
    summary: "Vos valeurs et goûts se complètent agréablement. La relation est plaisante et harmonieuse.",
    inLove: "Compatibilité naturelle dans la façon d'aimer et de montrer l'affection.",
    inFriendship: "Amitié agréable basée sur des valeurs partagées.",
    inWork: "Collaboration harmonieuse sur les questions esthétiques et relationnelles.",
    challenges: "Peut manquer de passion ou d'intensité",
    gifts: "Harmonie des valeurs, facilité relationnelle",
    advice: "Cette base harmonieuse est idéale pour construire une relation durable."
  },
  square: {
    title: "Valeurs en Conflit",
    nature: 'challenging',
    intensity: 3,
    summary: "Ce que l'un valorise peut frustrer l'autre. Vos goûts et manières d'aimer diffèrent, créant des frictions.",
    inLove: "Vous montrez l'amour différemment. L'un peut se sentir non aimé alors que l'autre pense donner beaucoup.",
    inFriendship: "Désaccords sur les activités, les priorités, les choix de vie.",
    inWork: "Conflits sur l'esthétique, les relations clients, la culture d'entreprise.",
    challenges: "Sentiments de ne pas être valorisé, incompatibilité de langage amoureux",
    gifts: "Élargissement des horizons, découverte de nouvelles valeurs",
    advice: "Apprenez le 'langage amoureux' de l'autre. Ce qui vous semble naturel peut ne pas l'être pour l'autre."
  },
  trine: {
    title: "Harmonie Vénusienne",
    nature: 'harmonious',
    intensity: 4,
    summary: "Vos manières d'aimer et vos valeurs sont naturellement en phase. La relation est douce et harmonieuse.",
    inLove: "Vous vous sentez naturellement aimé et valorisé par l'autre. L'affection coule facilement.",
    inFriendship: "Amitié harmonieuse et durable basée sur des valeurs partagées.",
    inWork: "Excellente collaboration sur les aspects créatifs et relationnels.",
    challenges: "Peut devenir trop confortable ou manquer de passion",
    gifts: "Amour facile, valeurs partagées, beauté dans la relation",
    advice: "Cette harmonie est précieuse pour une relation durable. Nourrissez-la avec des gestes d'amour réguliers."
  },
  opposition: {
    title: "Amour Complémentaire",
    nature: 'dynamic',
    intensity: 3,
    summary: "Vos manières d'aimer sont différentes mais complémentaires. L'attraction existe mais les expressions diffèrent.",
    inLove: "Vous vous complétez dans l'expression de l'amour. Ce que l'un offre, l'autre désire.",
    inFriendship: "Perspectives différentes sur ce qui a de la valeur, enrichissant mais parfois frustrant.",
    inWork: "Approches complémentaires des relations et de l'esthétique.",
    challenges: "Langages amoureux différents, sentiment de décalage",
    gifts: "Complétude, apprentissage mutuel, équilibre",
    advice: "Exprimez explicitement ce dont vous avez besoin plutôt que d'attendre que l'autre le devine."
  }
};

// SATURNE aspects (stabilité et défis karmiques)
const SATURN_ASPECTS: Record<string, Record<AspectType, AspectInterpretation>> = {
  'Sun': {
    conjunction: {
      title: "Structure de l'Identité",
      nature: 'karmic',
      intensity: 4,
      summary: "Saturne impose structure et limites à l'identité du Soleil. Relation mature mais potentiellement restrictive.",
      inLove: "Saturne peut aider le Soleil à mûrir, mais aussi le critiquer ou le limiter. Relation qui demande maturité.",
      inFriendship: "Amitié sérieuse, mentorat possible, mais peut manquer de légèreté.",
      inWork: "Excellente dynamique mentor/apprenti si bien gérée.",
      challenges: "Saturne peut sembler critique ou froid, le Soleil peut se sentir limité",
      gifts: "Maturité, structure, croissance à long terme",
      advice: "La personne Saturne doit veiller à encourager, pas seulement à corriger. Le Soleil doit accepter les retours constructifs."
    },
    sextile: {
      title: "Soutien Structurant",
      nature: 'harmonious',
      intensity: 3,
      summary: "Saturne soutient la croissance du Soleil de manière constructive et non-invasive.",
      inLove: "Relation stable et mature avec du soutien pour les ambitions de chacun.",
      inFriendship: "Amitié solide et durable basée sur le respect mutuel.",
      inWork: "Excellente collaboration professionnelle.",
      challenges: "Peut manquer de passion ou de spontanéité",
      gifts: "Stabilité, soutien pour la croissance, structure",
      advice: "Maintenez de la légèreté pour équilibrer le sérieux naturel de cette connexion."
    },
    square: {
      title: "Conflit Autorité-Identité",
      nature: 'challenging',
      intensity: 4,
      summary: "Tension entre la structure de Saturne et l'expression du Soleil. Le Soleil peut se sentir constamment critiqué ou limité.",
      inLove: "Saturne peut sembler trop critique ou contrôlant. Le Soleil peut se sentir étouffé.",
      inFriendship: "Friction sur les responsabilités et l'autorité.",
      inWork: "Conflits de pouvoir possibles.",
      challenges: "Critique excessive, contrôle, sentiment d'être limité",
      gifts: "Opportunité de mûrir face à l'adversité, discipline",
      advice: "Saturne doit apprendre à encourager plutôt qu'à critiquer. Le Soleil doit filtrer les retours utiles des critiques injustifiées."
    },
    trine: {
      title: "Croissance Structurée",
      nature: 'harmonious',
      intensity: 4,
      summary: "Saturne soutient naturellement la croissance et l'expression du Soleil. Relation mature et stable.",
      inLove: "Relation qui mûrit bien avec le temps. Soutien solide pour les ambitions mutuelles.",
      inFriendship: "Amitié durable et significative.",
      inWork: "Collaboration productive et structurée.",
      challenges: "Peut devenir trop sérieux ou routinier",
      gifts: "Stabilité à long terme, soutien pour la croissance, maturité",
      advice: "Profitez de cette stabilité tout en maintenant de la spontanéité."
    },
    opposition: {
      title: "Miroir de Maturité",
      nature: 'karmic',
      intensity: 4,
      summary: "Saturne et Soleil se font face, créant une dynamique d'apprentissage mutuel sur l'autorité et l'identité.",
      inLove: "Relation qui demande maturité des deux côtés. Potentiel de grande croissance ou de frustration.",
      inFriendship: "Dynamique complexe qui peut être très enrichissante.",
      inWork: "Défis de leadership et de structure à naviguer.",
      challenges: "Projection des peurs et limitations, dynamique parent-enfant malsaine possible",
      gifts: "Croissance mutuelle profonde, équilibre autorité-liberté",
      advice: "Utilisez cette opposition comme miroir pour votre propre croissance. Ce que vous critiquez chez l'autre est souvent votre propre ombre."
    }
  },
  'Moon': {
    conjunction: {
      title: "Émotions Structurées",
      nature: 'karmic',
      intensity: 4,
      summary: "Saturne peut stabiliser mais aussi restreindre les émotions de la Lune. Relation potentiellement mature ou étouffante.",
      inLove: "Saturne peut aider la Lune à se sentir en sécurité, mais peut aussi lui sembler froid ou critique.",
      inFriendship: "Amitié sérieuse qui peut manquer de chaleur émotionnelle.",
      inWork: "Saturne aide à gérer les émotions professionnellement.",
      challenges: "La Lune peut se sentir non soutenue émotionnellement, Saturne peut sembler froid",
      gifts: "Stabilité émotionnelle, maturité, structure sécurisante",
      advice: "Saturne doit exprimer plus de chaleur. La Lune doit apprécier la stabilité offerte même si elle n'est pas émotionnellement démonstrative."
    },
    sextile: {
      title: "Soutien Émotionnel Stable",
      nature: 'harmonious',
      intensity: 3,
      summary: "Saturne soutient doucement la sécurité émotionnelle de la Lune sans être envahissant.",
      inLove: "Relation stable où la Lune se sent soutenue dans ses besoins émotionnels.",
      inFriendship: "Amitié calme et fiable.",
      inWork: "Bon équilibre entre productivité et bien-être.",
      challenges: "Peut manquer d'intensité émotionnelle",
      gifts: "Stabilité douce, sécurité tranquille",
      advice: "Appréciez cette connexion paisible et stable."
    },
    square: {
      title: "Répression Émotionnelle",
      nature: 'challenging',
      intensity: 5,
      summary: "Saturne peut bloquer ou critiquer les besoins émotionnels de la Lune. Relation potentiellement blessante si non travaillée.",
      inLove: "La Lune se sent non soutenue, jugée pour ses émotions. Saturne semble froid ou indisponible.",
      inFriendship: "Friction sur l'expression émotionnelle.",
      inWork: "La Lune peut se sentir intimidée par Saturne.",
      challenges: "Blessures émotionnelles, sentiment de rejet, froideur",
      gifts: "Opportunité de guérir les patterns émotionnels anciens",
      advice: "Cet aspect demande un travail conscient. Saturne doit apprendre la chaleur, la Lune doit guérir ses peurs du rejet."
    },
    trine: {
      title: "Sécurité Émotionnelle",
      nature: 'harmonious',
      intensity: 4,
      summary: "Saturne offre une structure sécurisante aux émotions de la Lune. La stabilité est naturelle.",
      inLove: "La Lune se sent en sécurité avec Saturne. La relation est stable et mature.",
      inFriendship: "Amitié solide et durable.",
      inWork: "Excellente gestion émotionnelle collective.",
      challenges: "Peut manquer de légèreté émotionnelle",
      gifts: "Sécurité, stabilité, maturité émotionnelle",
      advice: "Cette stabilité est précieuse — nourrissez-la tout en gardant de la spontanéité."
    },
    opposition: {
      title: "Équilibre Émotion-Structure",
      nature: 'karmic',
      intensity: 4,
      summary: "Tension entre les besoins émotionnels de la Lune et la structure de Saturne. Potentiel de croissance ou de frustration.",
      inLove: "La Lune cherche chaleur tandis que Saturne offre structure. Peut créer un équilibre ou un conflit.",
      inFriendship: "Dynamique complexe qui demande de la compréhension mutuelle.",
      inWork: "Équilibre à trouver entre efficacité et bien-être émotionnel.",
      challenges: "Tiraillement entre besoins émotionnels et responsabilités",
      gifts: "Intégration de la maturité et de la sensibilité",
      advice: "Trouvez un équilibre entre structure et chaleur. Les deux sont nécessaires."
    }
  }
};

// ============================================
// FONCTIONS DE CALCUL
// ============================================

/**
 * Calcule l'angle entre deux positions zodiacales
 */
function calculateAngle(degree1: number, degree2: number): number {
  let diff = Math.abs(degree1 - degree2);
  if (diff > 180) diff = 360 - diff;
  return diff;
}

/**
 * Détermine le type d'aspect entre deux positions
 */
function determineAspect(angle: number): { type: AspectType; orb: number } | null {
  for (const [aspectType, idealAngle] of Object.entries(ASPECT_ANGLES)) {
    const orb = Math.abs(angle - idealAngle);
    const maxOrb = ASPECT_ORBS[aspectType as AspectType];
    if (orb <= maxOrb) {
      return { type: aspectType as AspectType, orb };
    }
  }
  return null;
}

/**
 * Convertit une position zodiacale en degrés absolus (0-360)
 */
function signPositionToDegree(sign: ZodiacSign, degree: number): number {
  const signOrder: ZodiacSign[] = [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
  ];
  const signIndex = signOrder.indexOf(sign);
  return signIndex * 30 + degree;
}

/**
 * Récupère l'interprétation d'un aspect inter-charts
 */
function getAspectInterpretation(planet1: string, planet2: string, aspectType: AspectType): AspectInterpretation | null {
  // Normaliser l'ordre des planètes
  const key1 = `${planet1}_${planet2}`;
  const key2 = `${planet2}_${planet1}`;
  
  // Vérifier les aspects Soleil-Soleil
  if ((planet1 === 'Sun' && planet2 === 'Sun')) {
    return SUN_SUN_ASPECTS[aspectType];
  }
  
  // Vérifier les aspects Soleil-Lune
  if ((planet1 === 'Sun' && planet2 === 'Moon') || (planet1 === 'Moon' && planet2 === 'Sun')) {
    return SUN_MOON_ASPECTS[aspectType];
  }
  
  // Vérifier les aspects Vénus-Mars
  if ((planet1 === 'Venus' && planet2 === 'Mars') || (planet1 === 'Mars' && planet2 === 'Venus')) {
    return VENUS_MARS_ASPECTS[aspectType];
  }
  
  // Vérifier les aspects Lune-Lune
  if (planet1 === 'Moon' && planet2 === 'Moon') {
    return MOON_MOON_ASPECTS[aspectType];
  }
  
  // Vérifier les aspects Mercure-Mercure
  if (planet1 === 'Mercury' && planet2 === 'Mercury') {
    return MERCURY_MERCURY_ASPECTS[aspectType];
  }
  
  // Vérifier les aspects Vénus-Vénus
  if (planet1 === 'Venus' && planet2 === 'Venus') {
    return VENUS_VENUS_ASPECTS[aspectType];
  }
  
  // Vérifier les aspects Saturne
  if (planet1 === 'Saturn' && SATURN_ASPECTS[planet2]) {
    return SATURN_ASPECTS[planet2][aspectType];
  }
  if (planet2 === 'Saturn' && SATURN_ASPECTS[planet1]) {
    return SATURN_ASPECTS[planet1][aspectType];
  }
  
  // Retourner une interprétation générique si non trouvé
  return generateGenericInterpretation(planet1, planet2, aspectType);
}

/**
 * Génère une interprétation générique pour les aspects non couverts
 */
function generateGenericInterpretation(planet1: string, planet2: string, aspectType: AspectType): AspectInterpretation {
  const planetMeanings: Record<string, string> = {
    Sun: "identité et vitalité",
    Moon: "émotions et besoins",
    Mercury: "communication et pensée",
    Venus: "amour et valeurs",
    Mars: "action et désir",
    Jupiter: "expansion et optimisme",
    Saturn: "structure et limites",
    Uranus: "originalité et changement",
    Neptune: "spiritualité et illusions",
    Pluto: "transformation et pouvoir"
  };
  
  const aspectNature: Record<AspectType, 'harmonious' | 'challenging' | 'dynamic'> = {
    conjunction: 'dynamic',
    sextile: 'harmonious',
    trine: 'harmonious',
    square: 'challenging',
    opposition: 'dynamic'
  };
  
  const nature = aspectNature[aspectType];
  const p1Meaning = planetMeanings[planet1] || planet1;
  const p2Meaning = planetMeanings[planet2] || planet2;
  
  return {
    title: `${planet1}-${planet2} en ${aspectType}`,
    nature,
    intensity: 3,
    summary: `Connexion entre votre ${p1Meaning} et son/sa ${p2Meaning}. ${nature === 'harmonious' ? 'Aspect favorable qui facilite la relation.' : nature === 'challenging' ? 'Aspect qui demande du travail mais offre de la croissance.' : 'Aspect dynamique qui crée de l\'énergie dans la relation.'}`,
    inLove: `${nature === 'harmonious' ? 'Facilite' : 'Défie'} la connexion entre ces deux domaines de vie.`,
    inFriendship: `Influence ${nature === 'harmonious' ? 'positive' : 'stimulante'} sur l'amitié.`,
    inWork: `Impact sur la collaboration professionnelle.`,
    challenges: nature === 'challenging' ? 'Demande de l\'adaptation et de la patience.' : 'Peut manquer de challenge.',
    gifts: nature === 'harmonious' ? 'Facilité naturelle dans ce domaine.' : 'Croissance par le défi.',
    advice: 'Travaillez consciemment sur cette connexion pour en tirer le meilleur.'
  };
}

/**
 * Calcule tous les aspects de synastrie entre deux thèmes
 */
export function calculateSynastryAspects(chart1: NatalChart, chart2: NatalChart, name1: string, name2: string): SynastryAspect[] {
  const aspects: SynastryAspect[] = [];
  
  // Récupérer toutes les positions planétaires
  const positions1: Record<string, { sign: ZodiacSign; degree: number }> = {
    Sun: chart1.sun,
    Moon: chart1.moon,
    Mercury: chart1.planets.Mercury,
    Venus: chart1.planets.Venus,
    Mars: chart1.planets.Mars,
    Jupiter: chart1.planets.Jupiter,
    Saturn: chart1.planets.Saturn
  };
  
  const positions2: Record<string, { sign: ZodiacSign; degree: number }> = {
    Sun: chart2.sun,
    Moon: chart2.moon,
    Mercury: chart2.planets.Mercury,
    Venus: chart2.planets.Venus,
    Mars: chart2.planets.Mars,
    Jupiter: chart2.planets.Jupiter,
    Saturn: chart2.planets.Saturn
  };
  
  // Ajouter l'Ascendant si disponible
  if (chart1.rising) {
    positions1['Ascendant'] = { sign: chart1.rising.sign, degree: chart1.rising.degree };
  }
  if (chart2.rising) {
    positions2['Ascendant'] = { sign: chart2.rising.sign, degree: chart2.rising.degree };
  }
  
  // Calculer tous les aspects entre les deux thèmes
  for (const [planet1, pos1] of Object.entries(positions1)) {
    for (const [planet2, pos2] of Object.entries(positions2)) {
      const degree1 = signPositionToDegree(pos1.sign, pos1.degree);
      const degree2 = signPositionToDegree(pos2.sign, pos2.degree);
      const angle = calculateAngle(degree1, degree2);
      
      const aspectResult = determineAspect(angle);
      if (aspectResult) {
        const interpretation = getAspectInterpretation(planet1, planet2, aspectResult.type);
        if (interpretation) {
          aspects.push({
            planet1,
            person1: name1,
            planet2,
            person2: name2,
            aspectType: aspectResult.type,
            orb: aspectResult.orb,
            exactDegree: angle,
            interpretation
          });
        }
      }
    }
  }
  
  // Trier par importance (intensité) puis par orbe
  aspects.sort((a, b) => {
    if (b.interpretation.intensity !== a.interpretation.intensity) {
      return b.interpretation.intensity - a.interpretation.intensity;
    }
    return a.orb - b.orb;
  });
  
  return aspects;
}

/**
 * Calcule les scores thématiques basés sur les aspects
 */
function calculateThematicScores(aspects: SynastryAspect[]): SynastryReport['scores'] {
  // Base de 50 pour une distribution plus réaliste
  let scores = {
    overall: 50,
    romantic: 50,
    emotional: 50,
    intellectual: 50,
    physical: 50,
    spiritual: 50,
    longTerm: 50,
    friendship: 50,
    professional: 50
  };
  
  for (const aspect of aspects) {
    const modifier = aspect.interpretation.nature === 'harmonious' ? 1 :
                    aspect.interpretation.nature === 'challenging' ? -0.5 : 0.3;
    const impact = (aspect.interpretation.intensity * 2.5 - aspect.orb * 0.3) * modifier;
    
    // Appliquer l'impact selon les planètes impliquées
    const planets = [aspect.planet1, aspect.planet2];
    
    if (planets.includes('Venus') || planets.includes('Mars')) {
      scores.romantic += impact;
      scores.physical += impact * 1.2;
    }
    if (planets.includes('Moon')) {
      scores.emotional += impact * 1.3;
      scores.longTerm += impact * 0.8;
    }
    if (planets.includes('Mercury')) {
      scores.intellectual += impact * 1.2;
      scores.friendship += impact;
    }
    if (planets.includes('Sun')) {
      scores.overall += impact;
      scores.friendship += impact * 0.8;
    }
    if (planets.includes('Saturn')) {
      scores.longTerm += impact;
      scores.professional += impact;
    }
    if (planets.includes('Jupiter')) {
      scores.spiritual += impact;
      scores.friendship += impact * 0.7;
    }
  }
  
  // Normaliser les scores entre 0 et 100
  for (const key of Object.keys(scores) as (keyof typeof scores)[]) {
    scores[key] = Math.max(0, Math.min(100, Math.round(scores[key])));
  }
  
  return scores;
}

/**
 * Génère l'analyse thématique pour un domaine
 */
function generateThematicAnalysis(
  domain: string,
  score: number,
  relevantAspects: SynastryAspect[]
): ThematicAnalysis {
  const level = score >= 85 ? 'exceptional' :
                score >= 70 ? 'strong' :
                score >= 55 ? 'moderate' :
                score >= 40 ? 'developing' : 'challenging';
  
  const titles: Record<string, Record<typeof level, string>> = {
    romantic: {
      exceptional: "Passion Céleste",
      strong: "Belle Alchimie",
      moderate: "Compatibilité Présente",
      developing: "En Construction",
      challenging: "Défis à Surmonter"
    },
    emotional: {
      exceptional: "Connexion Profonde",
      strong: "Lien Émotionnel Fort",
      moderate: "Compréhension Mutuelle",
      developing: "Apprentissage Mutuel",
      challenging: "Travail Nécessaire"
    },
    communication: {
      exceptional: "Esprits Synchronisés",
      strong: "Dialogue Fluide",
      moderate: "Communication Correcte",
      developing: "En Développement",
      challenging: "Malentendus Possibles"
    },
    intimacy: {
      exceptional: "Fusion Magnétique",
      strong: "Attirance Puissante",
      moderate: "Chimie Présente",
      developing: "À Cultiver",
      challenging: "Rythmes Différents"
    },
    sharedGoals: {
      exceptional: "Vision Commune Claire",
      strong: "Objectifs Alignés",
      moderate: "Base Commune",
      developing: "À Définir Ensemble",
      challenging: "Directions Différentes"
    },
    challenges: {
      exceptional: "Peu de Friction",
      strong: "Défis Gérables",
      moderate: "Travail Nécessaire",
      developing: "Attention Requise",
      challenging: "Zones de Tension"
    }
  };
  
  const descriptions: Record<string, Record<typeof level, string>> = {
    romantic: {
      exceptional: "La chimie entre vous est exceptionnelle. Les étoiles ont créé une connexion romantique rare qui transcende l'ordinaire.",
      strong: "Votre connexion romantique est forte et naturelle. L'attraction et l'affection coulent facilement entre vous.",
      moderate: "Il y a une base solide pour la romance. Avec de l'attention, cette connexion peut s'épanouir magnifiquement.",
      developing: "La romance demande plus d'effort conscient. En travaillant dessus, vous pouvez créer quelque chose de beau.",
      challenging: "La romance n'est pas votre point fort naturel. Mais avec engagement et communication, vous pouvez surmonter ces défis."
    },
    emotional: {
      exceptional: "Vous vous comprenez émotionnellement à un niveau presque télépathique. Cette connexion est un trésor rare.",
      strong: "Le soutien émotionnel entre vous est naturel et profond. Vous vous sentez en sécurité ensemble.",
      moderate: "Vous pouvez vous comprendre émotionnellement avec un peu d'effort. La base est là.",
      developing: "L'harmonie émotionnelle demande du travail. Soyez patients l'un envers l'autre.",
      challenging: "Vos besoins émotionnels diffèrent significativement. Une communication claire est essentielle."
    },
    communication: {
      exceptional: "Vos esprits sont en phase parfaite. La communication est fluide, stimulante et nourrissante.",
      strong: "Vous vous comprenez bien et les conversations sont agréables. Les malentendus sont rares.",
      moderate: "La communication fonctionne bien avec un peu d'attention. Clarifiez quand nécessaire.",
      developing: "Des malentendus peuvent survenir. Prenez le temps de vérifier que vous vous êtes bien compris.",
      challenging: "La communication demande des efforts conscients. Soyez explicites et patients."
    },
    intimacy: {
      exceptional: "L'attraction physique et émotionnelle est intense et mutuelle. Une connexion intime rare.",
      strong: "La vie intime promet d'être satisfaisante et harmonieuse pour vous deux.",
      moderate: "Il y a de la chimie qui peut être cultivée avec attention et ouverture.",
      developing: "L'intimité demande plus de travail pour trouver votre rythme commun.",
      challenging: "Vos rythmes intimes diffèrent. La patience et la communication sont clés."
    },
    sharedGoals: {
      exceptional: "Vos visions de l'avenir sont remarquablement alignées. Vous construisez naturellement dans la même direction.",
      strong: "Vous partagez suffisamment de valeurs pour construire ensemble sur le long terme.",
      moderate: "Vos objectifs peuvent s'harmoniser avec des compromis et une communication claire.",
      developing: "Vos visions nécessitent des discussions pour trouver un terrain commun.",
      challenging: "Vos directions de vie diffèrent. Des négociations importantes seront nécessaires."
    },
    challenges: {
      exceptional: "Peu de défis majeurs à l'horizon. Votre compatibilité naturelle facilite la relation.",
      strong: "Les défis sont gérables et peuvent même renforcer votre relation.",
      moderate: "Certains aspects demandent de l'attention, mais rien d'insurmontable.",
      developing: "Plusieurs zones nécessitent un travail conscient pour l'harmonie.",
      challenging: "Des défis significatifs sont présents. Engagement et maturité seront nécessaires."
    }
  };
  
  return {
    score,
    level,
    title: titles[domain]?.[level] || "Analyse",
    description: descriptions[domain]?.[level] || "",
    details: relevantAspects.slice(0, 3).map(a => a.interpretation.summary)
  };
}

/**
 * Génère un rapport de synastrie complet
 */
export function generateSynastryReport(chart1: NatalChart, chart2: NatalChart, name1: string, name2: string): SynastryReport {
  // Calculer tous les aspects
  const allAspects = calculateSynastryAspects(chart1, chart2, name1, name2);
  
  // Séparer aspects majeurs et mineurs
  const majorAspects = allAspects.filter(a => a.interpretation.intensity >= 4);
  const minorAspects = allAspects.filter(a => a.interpretation.intensity < 4);
  
  // Calculer les scores
  const scores = calculateThematicScores(allAspects);
  
  // Déterminer la catégorie globale
  const avgScore = Object.values(scores).reduce((a, b) => a + b, 0) / Object.keys(scores).length;
  const category = avgScore >= 80 ? 'soulmate' :
                   avgScore >= 70 ? 'complementary' :
                   avgScore >= 55 ? 'growth' :
                   avgScore >= 40 ? 'challenging' : 'karmic';
  
  // Générer les analyses thématiques
  const romanticAspects = allAspects.filter(a => 
    ['Venus', 'Mars'].includes(a.planet1) || ['Venus', 'Mars'].includes(a.planet2)
  );
  const emotionalAspects = allAspects.filter(a => 
    a.planet1 === 'Moon' || a.planet2 === 'Moon'
  );
  const intellectualAspects = allAspects.filter(a => 
    a.planet1 === 'Mercury' || a.planet2 === 'Mercury'
  );
  
  // Générer les conseils
  const strengthsToNurture = majorAspects
    .filter(a => a.interpretation.nature === 'harmonious')
    .map(a => a.interpretation.gifts)
    .slice(0, 5);
  
  const areasToWorkOn = majorAspects
    .filter(a => a.interpretation.nature === 'challenging')
    .map(a => a.interpretation.challenges)
    .slice(0, 5);
  
  const relationshipAdvice = majorAspects
    .map(a => a.interpretation.advice)
    .slice(0, 5);
  
  // Générer le résumé
  const summaries: Record<typeof category, string> = {
    soulmate: `${name1} et ${name2}, votre connexion est exceptionnelle. Les astres ont créé une harmonie rare entre vos thèmes qui suggère une compatibilité profonde à tous les niveaux. C'est le type de relation qui peut durer toute une vie.`,
    complementary: `${name1} et ${name2}, vous vous complétez magnifiquement. Vos forces et faiblesses s'équilibrent, créant un partenariat naturel où chacun apporte ce qui manque à l'autre.`,
    growth: `${name1} et ${name2}, votre relation est une opportunité de croissance mutuelle. Les défis que vous rencontrerez ensemble vous aideront à devenir de meilleures versions de vous-mêmes.`,
    challenging: `${name1} et ${name2}, votre connexion présente des défis significatifs. Cela ne signifie pas que la relation est impossible, mais qu'elle demandera un engagement conscient et beaucoup de communication.`,
    karmic: `${name1} et ${name2}, il y a une qualité karmique dans votre rencontre. Vous avez des leçons importantes à apprendre ensemble, que cette relation dure un moment ou toute une vie.`
  };
  
  return {
    scores,
    category,
    summary: summaries[category],
    aspects: {
      major: majorAspects,
      minor: minorAspects
    },
    romanticChemistry: generateThematicAnalysis('romantic', scores.romantic, romanticAspects),
    emotionalConnection: generateThematicAnalysis('emotional', scores.emotional, emotionalAspects),
    communication: generateThematicAnalysis('communication', scores.intellectual, intellectualAspects),
    intimacy: generateThematicAnalysis('intimacy', scores.physical, romanticAspects),
    sharedGoals: generateThematicAnalysis('sharedGoals', scores.longTerm, allAspects),
    challenges: generateThematicAnalysis('challenges', 100 - scores.overall + 60, allAspects.filter(a => a.interpretation.nature === 'challenging')),
    strengthsToNurture,
    areasToWorkOn,
    relationshipAdvice,
    bestPeriods: "Les périodes où Jupiter transite favorablement vos thèmes respectifs sont particulièrement propices à l'épanouissement de votre relation.",
    challengingPeriods: "Les transits de Saturne peuvent mettre votre relation à l'épreuve, mais ces périodes sont aussi des opportunités de renforcer votre lien."
  };
}
