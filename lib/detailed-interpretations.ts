// ============================================
// AUREA - INTERPRÉTATIONS ASTROLOGIQUES PRO
// ============================================
// Interprétations détaillées dignes d'un
// astrologue professionnel
// ============================================

import { ZodiacSign, Planet, NatalChartData } from './astro';

// ============================================
// SOLEIL DANS LES SIGNES (Identité profonde)
// ============================================

export const SUN_IN_SIGNS: Record<ZodiacSign, {
  essence: string;
  detailed: string;
  strengths: string[];
  challenges: string[];
  lifeLesson: string;
  advice: string;
}> = {
  Aries: {
    essence: "L'Initiateur Courageux",
    detailed: `Avec ton Soleil en Bélier, tu incarnes l'énergie primordiale du zodiaque — celle du printemps qui brise la glace, de la graine qui fend la terre. Tu es né avec un feu intérieur qui te pousse à agir, à initier, à conquérir.

Tu fonctionnes dans l'instant présent avec une spontanéité désarmante. Là où d'autres hésitent et calculent, tu as déjà sauté. Cette impulsivité, souvent critiquée, est en réalité ton superpouvoir : elle te permet de saisir des opportunités que les plus prudents laissent passer.

En amour comme en amitié, tu es direct et entier. Tu ne connais pas les demi-mesures : quand tu aimes, c'est avec passion et loyauté.`,
    strengths: [
      "Courage naturel face à l'adversité",
      "Capacité à rebondir rapidement après les échecs",
      "Leadership instinctif qui inspire les autres",
      "Honnêteté frontale et absence de manipulation",
      "Énergie physique et mentale remarquable"
    ],
    challenges: [
      "Impatience qui peut te faire abandonner trop tôt",
      "Tendance à l'égocentrisme sous pression",
      "Difficulté avec la diplomatie",
      "Colères explosives mais de courte durée",
      "Besoin constant de stimulation"
    ],
    lifeLesson: "Apprendre que la vraie force inclut aussi la patience. Ton défi est de canaliser ton feu vers des projets durables.",
    advice: "Choisis tes combats. Ton énergie est précieuse — investis-la là où elle peut vraiment faire la différence."
  },

  Taurus: {
    essence: "Le Bâtisseur Sensuel",
    detailed: `Avec ton Soleil en Taureau, tu es l'architecte patient du zodiaque. Gouverné par Vénus, tu possèdes une connexion profonde avec le monde matériel et sensoriel. Tu ne vis pas simplement — tu savoures.

Ta force réside dans ta constance. Là où le Bélier initie et passe à autre chose, toi tu construis, tu consolides, tu fais durer. Cette persévérance fait de toi quelqu'un sur qui on peut compter.

Tu as un sens inné de la valeur — pas seulement financière, mais intrinsèque. Tu sais reconnaître la qualité dans un objet, une relation ou une opportunité.`,
    strengths: [
      "Fiabilité exceptionnelle — ta parole est ton contrat",
      "Patience qui permet d'atteindre des objectifs à long terme",
      "Sens esthétique développé et goût pour la beauté",
      "Capacité à créer de la sécurité",
      "Pragmatisme qui garde les pieds sur terre"
    ],
    challenges: [
      "Résistance au changement qui peut devenir entêtement",
      "Possessivité dans les relations",
      "Tendance à la complaisance",
      "Difficulté à lâcher prise",
      "Rythme lent qui peut frustrer les autres"
    ],
    lifeLesson: "Comprendre que la vraie sécurité vient de l'intérieur. Ton défi est d'accueillir le changement comme une opportunité.",
    advice: "Cultive la flexibilité dans ta stabilité. Tu peux être un chêne solide tout en laissant tes branches danser avec le vent."
  },

  Gemini: {
    essence: "L'Explorateur Mental",
    detailed: `Avec ton Soleil en Gémeaux, ton esprit est ton terrain de jeu infini. Gouverné par Mercure, tu es né pour connecter, communiquer, et tisser des liens entre des idées apparemment disparates.

Tu possèdes une agilité mentale remarquable. Là où d'autres voient un problème, tu vois dix angles d'approche. Cette versatilité te permet de t'adapter à presque n'importe quelle situation.

Ta dualité — symbolisée par les Jumeaux — n'est pas une faiblesse mais une richesse. Tu peux voir les deux côtés de chaque argument.`,
    strengths: [
      "Intelligence vive et capacité d'apprentissage rapide",
      "Talent naturel pour la communication",
      "Adaptabilité sociale remarquable",
      "Curiosité qui pousse vers une croissance continue",
      "Sens de l'humour et légèreté"
    ],
    challenges: [
      "Éparpillement qui peut empêcher d'approfondir",
      "Nervosité et anxiété",
      "Difficulté à s'engager dans une seule direction",
      "Tendance à intellectualiser les émotions",
      "Inconsistance perçue comme superficialité"
    ],
    lifeLesson: "Découvrir que profondeur et largeur ne sont pas mutuellement exclusives.",
    advice: "Choisis quelques domaines à approfondir vraiment. Ta polyvalence est un don, mais la maîtrise demande de la concentration."
  },

  Cancer: {
    essence: "Le Gardien Émotionnel",
    detailed: `Avec ton Soleil en Cancer, tu es le cœur battant du zodiaque. Gouverné par la Lune, tu vis dans un monde où les émotions sont aussi réelles que les objets physiques.

Tu possèdes une mémoire émotionnelle extraordinaire. Les expériences ne te traversent pas — elles s'inscrivent en toi, formant un riche paysage intérieur.

Ton instinct de protection est puissant. Tu ressens un besoin viscéral de prendre soin, de nourrir, de protéger ceux que tu aimes.`,
    strengths: [
      "Intelligence émotionnelle et empathie profonde",
      "Capacité à créer un foyer chaleureux",
      "Loyauté indéfectible",
      "Intuition puissante",
      "Mémoire qui permet de tirer les leçons du passé"
    ],
    challenges: [
      "Humeurs changeantes suivant les cycles lunaires",
      "Tendance à se replier face au conflit",
      "Difficulté à lâcher le passé",
      "Possessivité émotionnelle",
      "Sensibilité excessive aux critiques"
    ],
    lifeLesson: "Apprendre que tu peux être ouvert et vulnérable sans te perdre.",
    advice: "Honore ta sensibilité comme le don qu'elle est. Mais apprends aussi à mettre des limites saines."
  },

  Leo: {
    essence: "Le Créateur Rayonnant",
    detailed: `Avec ton Soleil en Lion — son domicile naturel — tu incarnes l'énergie solaire dans toute sa splendeur. Tu es né pour briller, non par vanité, mais parce que ta lumière intérieure demande naturellement à s'exprimer.

Tu possèdes une présence naturelle qui attire l'attention sans effort. Cette qualité magnétique vient de ta connexion authentique avec ton moi profond.

Tu as un cœur de créateur. Tu as besoin de laisser ta marque, de créer quelque chose qui te survivra.`,
    strengths: [
      "Charisme naturel qui inspire et motive",
      "Générosité de cœur",
      "Courage d'être authentiquement soi-même",
      "Créativité débordante",
      "Loyauté féroce"
    ],
    challenges: [
      "Ego qui peut prendre trop de place",
      "Besoin d'attention parfois excessif",
      "Difficulté à accepter les critiques",
      "Tendance au drame",
      "Orgueil qui empêche de demander de l'aide"
    ],
    lifeLesson: "Comprendre que ta valeur ne dépend pas de la reconnaissance extérieure.",
    advice: "Utilise ton charisme pour élever les autres. Un vrai roi crée d'autres rois."
  },

  Virgo: {
    essence: "L'Alchimiste du Quotidien",
    detailed: `Avec ton Soleil en Vierge, tu possèdes le don rare de voir le potentiel d'amélioration dans tout. Gouverné par Mercure dans son expression analytique, ton esprit est un outil de précision.

Ta nature de service n'est pas de la servilité — c'est une compréhension profonde que ta contribution au monde passe par des actes concrets et utiles.

Tu as une relation particulière avec le corps et la santé. Tu comprends que le physique et le mental sont interconnectés.`,
    strengths: [
      "Sens du détail exceptionnel",
      "Fiabilité et sens du devoir",
      "Intelligence pratique",
      "Humilité authentique",
      "Capacité d'analyse fine"
    ],
    challenges: [
      "Perfectionnisme paralysant",
      "Auto-critique excessive",
      "Perte dans les détails",
      "Anxiété du contrôle",
      "Difficulté à accepter les imperfections"
    ],
    lifeLesson: "Découvrir que l'imperfection fait partie de la perfection de la vie.",
    advice: "Applique à toi-même la compassion que tu offres aux autres."
  },

  Libra: {
    essence: "L'Harmonisateur Esthète",
    detailed: `Avec ton Soleil en Balance, tu es le diplomate né du zodiaque. Gouverné par Vénus dans son expression intellectuelle, tu possèdes un sens inné de l'équilibre, de la beauté et de la justice.

Ta quête d'harmonie est profonde et constante. Tu ressens physiquement les déséquilibres — dans une pièce mal décorée, dans une conversation tendue, dans une injustice.

Tu as une intelligence relationnelle rare. Tu comprends intuitivement les dynamiques entre les gens.`,
    strengths: [
      "Diplomatie naturelle",
      "Sens de la justice profond",
      "Charme social",
      "Capacité à voir plusieurs perspectives",
      "Raffinement esthétique"
    ],
    challenges: [
      "Indécision paralysante",
      "Évitement des conflits nécessaires",
      "Dépendance à l'approbation des autres",
      "Difficulté à défendre ses propres besoins",
      "Superficialité apparente"
    ],
    lifeLesson: "Apprendre que tu peux être toi-même ET en relation.",
    advice: "Rappelle-toi que dire non est parfois l'acte le plus équilibré."
  },

  Scorpio: {
    essence: "Le Transformateur Intense",
    detailed: `Avec ton Soleil en Scorpion, tu vis dans les profondeurs où peu osent s'aventurer. Gouverné par Pluton, tu possèdes une intensité qui peut être intimidante pour les âmes plus légères.

Ta capacité à percevoir ce qui est caché est extraordinaire. Tu vois à travers les masques, les mensonges, les façades.

Tu as une relation unique avec la mort et la renaissance symboliques. Tu as probablement déjà vécu plusieurs "morts" — des transformations profondes.`,
    strengths: [
      "Perception psychologique pénétrante",
      "Résilience extraordinaire",
      "Passion et intensité inspirantes",
      "Capacité de transformation",
      "Détermination implacable"
    ],
    challenges: [
      "Jalousie et possessivité",
      "Difficulté à faire confiance",
      "Rancœur toxique",
      "Intensité épuisante",
      "Obsession consumante"
    ],
    lifeLesson: "Comprendre que le vrai pouvoir vient du lâcher-prise, pas du contrôle.",
    advice: "Utilise ton pouvoir de transformation sur toi-même d'abord."
  },

  Sagittarius: {
    essence: "L'Aventurier Philosophe",
    detailed: `Avec ton Soleil en Sagittaire, tu es l'éternel explorateur du zodiaque. Gouverné par Jupiter, tu possèdes un optimisme naturel et une soif de sens qui te poussent toujours vers l'horizon.

Ta quête n'est pas seulement géographique — elle est aussi intellectuelle et spirituelle. Tu cherches la vérité, le sens, la sagesse.

Tu as une foi naturelle en la vie qui peut sembler naïve mais qui est en réalité une forme de sagesse.`,
    strengths: [
      "Optimisme contagieux",
      "Vision large des possibilités",
      "Honnêteté directe",
      "Capacité à donner du sens",
      "Générosité d'esprit"
    ],
    challenges: [
      "Impatience avec les détails",
      "Promesses excessives",
      "Difficulté à s'engager",
      "Franchise blessante",
      "Fuite face aux responsabilités"
    ],
    lifeLesson: "Découvrir que la liberté vraie inclut la capacité de s'engager.",
    advice: "La plus grande aventure est peut-être celle de la profondeur plutôt que de la largeur."
  },

  Capricorn: {
    essence: "L'Architecte Ambitieux",
    detailed: `Avec ton Soleil en Capricorne, tu es le bâtisseur d'empires du zodiaque. Gouverné par Saturne, tu comprends intuitivement que les grandes choses se construisent pierre par pierre.

Ta relation avec le temps est unique. Là où d'autres vivent dans l'instant, tu penses en décennies. Cette perspective te donne une patience et une persévérance rares.

Tu portes naturellement le poids de la responsabilité. Tu as probablement été le "mature" depuis ton enfance.`,
    strengths: [
      "Discipline et auto-contrôle remarquables",
      "Vision stratégique à long terme",
      "Intégrité et sens de l'honneur",
      "Capacité à transformer les obstacles en tremplins",
      "Sagesse pratique"
    ],
    challenges: [
      "Pessimisme et mélancolie",
      "Difficulté à se détendre",
      "Dureté envers soi-même et les autres",
      "Peur de l'échec paralysante",
      "Isolement émotionnel"
    ],
    lifeLesson: "Apprendre que la vraie réussite inclut le bonheur, pas seulement l'accomplissement.",
    advice: "Donne-toi la permission de jouer, de rire, d'être léger parfois."
  },

  Aquarius: {
    essence: "Le Visionnaire Humaniste",
    detailed: `Avec ton Soleil en Verseau, tu es l'avant-gardiste du zodiaque. Gouverné par Uranus, tu vois le monde non pas tel qu'il est, mais tel qu'il pourrait être.

Ta relation avec le collectif est centrale. Tu ne te penses pas comme un individu isolé mais comme partie d'un tout plus grand — l'humanité.

Tu as une relation particulière avec la normalité — tu la rejettes instinctivement. Être "comme tout le monde" te semble une trahison de toi-même.`,
    strengths: [
      "Pensée originale et innovante",
      "Vision humanitaire",
      "Indépendance d'esprit",
      "Capacité à créer des communautés",
      "Objectivité analytique"
    ],
    challenges: [
      "Détachement émotionnel",
      "Entêtement intellectuel",
      "Difficulté avec l'intimité",
      "Préférence pour l'humanité abstraite",
      "Rebellion sans but"
    ],
    lifeLesson: "Découvrir que la vraie connexion demande de descendre de la tour d'ivoire intellectuelle.",
    advice: "N'oublie pas que les révolutions commencent dans le cœur, pas seulement dans l'esprit."
  },

  Pisces: {
    essence: "Le Mystique Compatissant",
    detailed: `Avec ton Soleil en Poissons, tu es le pont entre les mondes. Gouverné par Neptune, tu possèdes une sensibilité qui dissout les frontières — entre toi et les autres, entre le réel et l'imaginaire.

Ta compassion est océanique. Tu ressens la souffrance des autres comme si c'était la tienne, ce qui fait de toi un guérisseur naturel.

Tu as un accès naturel aux dimensions subtiles de l'existence — l'art, la spiritualité, les rêves, l'intuition.`,
    strengths: [
      "Compassion universelle",
      "Créativité et imagination sans limites",
      "Intuition et connexion spirituelle",
      "Capacité à transcender les divisions",
      "Douceur qui désarme et guérit"
    ],
    challenges: [
      "Fuite dans les rêves ou les substances",
      "Difficulté à établir des limites",
      "Confusion émotionnelle",
      "Victimisation inconsciente",
      "Manque de structure pratique"
    ],
    lifeLesson: "Apprendre à être dans le monde sans être du monde.",
    advice: "Ta sensibilité est un don sacré, pas une malédiction. Apprends à la protéger avec des limites saines."
  }
};

// ============================================
// LUNE DANS LES SIGNES (Monde émotionnel)
// ============================================

export const MOON_IN_SIGNS: Record<ZodiacSign, {
  emotionalNature: string;
  detailed: string;
  needs: string[];
  comfortZone: string;
  shadowSide: string;
  healingPath: string;
}> = {
  Aries: {
    emotionalNature: "Émotions de feu — vives, directes, courageuses",
    detailed: `Ta Lune en Bélier révèle un monde émotionnel passionné et spontané. Tes émotions arrivent vite, fort, et directement — tu ne sais pas faire semblant.

Tu as besoin d'action pour traiter tes émotions. Là où d'autres parlent ou pleurent, toi tu bouges — tu cours, tu nettoies, tu crées.

Tes réactions peuvent être explosives mais elles sont aussi de courte durée. Tu te mets en colère vite mais tu pardonnes tout aussi rapidement.`,
    needs: [
      "Indépendance émotionnelle",
      "Action physique pour libérer les tensions",
      "Honnêteté directe dans les relations",
      "Des défis pour prouver ta force",
      "Un partenaire qui respecte ton espace"
    ],
    comfortZone: "Tu te sens le mieux en mouvement, en relevant un défi, en étant spontané. La compétition amicale et l'activité physique te ressourcent.",
    shadowSide: "Quand tu es blessé, tu peux devenir agressif ou te fermer. Ta colère peut exploser de façon disproportionnée.",
    healingPath: "Apprends que demander de l'aide est un acte de courage. Permets-toi de rester avec les émotions douloureuses."
  },

  Taurus: {
    emotionalNature: "Émotions de terre — stables, sensorielles, fidèles",
    detailed: `Ta Lune en Taureau — position d'exaltation — te donne une stabilité émotionnelle remarquable. Tu es le roc sur lequel les autres peuvent compter.

Tu ressens le monde à travers tes sens. La nourriture, les textures, les odeurs, la musique — ce sont tes portes d'entrée vers le confort émotionnel.

Ton besoin de sécurité émotionnelle est fondamental. Tu ne te sens vraiment bien que lorsque tu as une base stable.`,
    needs: [
      "Sécurité matérielle et émotionnelle",
      "Contact physique et affection tactile",
      "Routines et rituels rassurants",
      "Du temps pour traiter les émotions",
      "Fidélité et constance"
    ],
    comfortZone: "Tu te ressources dans le confort physique — un bon repas, un environnement douillet, le contact avec la nature.",
    shadowSide: "Tu peux devenir possessif et jaloux. Ta résistance au changement peut se transformer en entêtement destructeur.",
    healingPath: "Apprends que le changement n'est pas une menace mais une opportunité. Ta sécurité ultime vient de l'intérieur."
  },

  Gemini: {
    emotionalNature: "Émotions d'air — curieuses, verbales, changeantes",
    detailed: `Ta Lune en Gémeaux révèle un monde émotionnel vif et intellectuel. Tu ressens à travers tes pensées — pour comprendre ce que tu éprouves, tu as besoin de le nommer.

Tu as une curiosité émotionnelle qui te pousse à explorer tes sentiments comme un nouveau sujet d'étude.

Tes humeurs peuvent changer rapidement, suivant le flux de tes pensées.`,
    needs: [
      "Communication constante",
      "Stimulation intellectuelle",
      "Variété et mouvement",
      "Légèreté et humour",
      "Liberté de changer d'avis"
    ],
    comfortZone: "Tu te ressources dans les conversations stimulantes, la lecture, l'apprentissage, les sorties sociales variées.",
    shadowSide: "Tu peux intellectualiser tes émotions au point de les éviter. Ta nervosité peut se manifester en anxiété.",
    healingPath: "Apprends à rester avec les émotions sans immédiatement les analyser. Permets-toi de ressentir avant de comprendre."
  },

  Cancer: {
    emotionalNature: "Émotions d'eau — profondes, intuitives, maternelles",
    detailed: `Ta Lune en Cancer — son domicile naturel — te donne une profondeur émotionnelle extraordinaire. Tu ressens tout intensément.

Ta connexion avec le passé est forte. Tu gardes en toi les souvenirs, les blessures, les joies — rien ne s'efface vraiment.

Ton instinct maternel/paternel est puissant, que tu aies des enfants ou non.`,
    needs: [
      "Un foyer qui soit ton sanctuaire",
      "Intimité émotionnelle profonde",
      "Temps seul pour traiter tes émotions",
      "Connexion avec ta famille ou tribu",
      "Sécurité et stabilité"
    ],
    comfortZone: "Tu te ressources chez toi, entouré de tes proches, dans des activités qui nourrissent. L'eau t'apaise.",
    shadowSide: "Tu peux devenir étouffant dans ton besoin de prendre soin. Tu peux utiliser la culpabilité comme manipulation.",
    healingPath: "Apprends à prendre soin de toi avec la même dévotion que tu prends soin des autres."
  },

  Leo: {
    emotionalNature: "Émotions de feu — généreuses, dramatiques, loyales",
    detailed: `Ta Lune en Lion révèle un cœur qui a besoin de briller et d'être vu. Tes émotions sont grandes, expressives, théâtrales.

Tu as un besoin profond de reconnaissance émotionnelle. Tu veux être apprécié, admiré, célébré.

Ta générosité émotionnelle est remarquable. Tu donnes ton amour avec une largesse qui peut épuiser.`,
    needs: [
      "Reconnaissance verbalisée",
      "Occasions d'exprimer ta créativité",
      "Un partenaire qui te traite comme royauté",
      "Des moments de plaisir et célébration",
      "Loyauté inconditionnelle"
    ],
    comfortZone: "Tu te ressources quand tu es le centre d'attention positive, quand tu fais plaisir à ceux que tu aimes.",
    shadowSide: "Tu peux devenir dramatique quand tu te sens négligé. Ton orgueil peut t'empêcher de reconnaître tes torts.",
    healingPath: "Apprends que ta valeur ne dépend pas de l'admiration des autres. Cultive une source interne de validation."
  },

  Virgo: {
    emotionalNature: "Émotions de terre — analytiques, dévouées, anxieuses",
    detailed: `Ta Lune en Vierge révèle un monde émotionnel qui cherche l'ordre. Tu ressens à travers ton besoin d'analyser et comprendre.

Tu montres ton amour par des actes de service plutôt que par des grandes déclarations.

Ton sens critique, retourné vers l'intérieur, peut créer une anxiété considérable.`,
    needs: [
      "Ordre et propreté dans ton environnement",
      "Des moyens pratiques d'exprimer l'affection",
      "Reconnaissance de tes efforts",
      "Du temps seul pour t'organiser",
      "Un partenaire qui apprécie ta nature attentive"
    ],
    comfortZone: "Tu te ressources dans les activités qui créent de l'ordre — ranger, planifier. Prendre soin de ta santé te rassure.",
    shadowSide: "Tu peux devenir critique et pointilleux sous stress. Ton anxiété peut devenir paralysante.",
    healingPath: "Apprends à t'appliquer la même compassion que tu offres aux autres. L'imperfection est humaine."
  },

  Libra: {
    emotionalNature: "Émotions d'air — harmonieuses, relationnelles, esthétiques",
    detailed: `Ta Lune en Balance révèle un monde émotionnel centré sur l'harmonie et les relations. Tu te sens complet quand tu es en relation.

Tu as une aversion profonde pour le conflit. Les disputes te touchent physiquement.

Ton sens esthétique est lié à ton bien-être émotionnel. Un environnement laid affecte ton humeur.`,
    needs: [
      "Harmonie dans tes relations",
      "Un partenaire ou des proches",
      "Un environnement esthétiquement plaisant",
      "Équité et justice",
      "Du temps pour peser les options"
    ],
    comfortZone: "Tu te ressources dans les interactions harmonieuses, les environnements beaux, les activités artistiques.",
    shadowSide: "Tu peux sacrifier tes besoins pour éviter le conflit. Tu peux être passif-agressif.",
    healingPath: "Apprends que le conflit sain fait partie des relations authentiques. Découvre qui tu es seul."
  },

  Scorpio: {
    emotionalNature: "Émotions d'eau — intenses, transformatrices, secrètes",
    detailed: `Ta Lune en Scorpion révèle une vie émotionnelle d'une intensité rare. Tu ne ressens rien à moitié — tes émotions sont profondes, puissantes.

Tu as un besoin de vérité émotionnelle absolue. Les faux-semblants t'insupportent.

La confiance est ton plus grand défi. Tu ne la donnes pas facilement car tu sais combien tu peux être blessé.`,
    needs: [
      "Intimité profonde et authentique",
      "Contrôle sur ton environnement émotionnel",
      "Un partenaire capable de soutenir ton intensité",
      "Du temps seul pour traiter tes émotions",
      "Loyauté absolue"
    ],
    comfortZone: "Tu te ressources dans l'intimité profonde, les conversations profondes, le temps seul. La sexualité et les mystères te fascinent.",
    shadowSide: "Tu peux devenir manipulateur quand tu as peur. Ta jalousie peut être destructrice. Tu gardes des rancœurs.",
    healingPath: "Apprends que la vulnérabilité est une forme de force. Pratique le pardon pour te libérer."
  },

  Sagittarius: {
    emotionalNature: "Émotions de feu — optimistes, aventurières, philosophiques",
    detailed: `Ta Lune en Sagittaire révèle un monde émotionnel qui a besoin d'expansion et de liberté. Tu ressens le mieux quand tu explores.

Tu as un optimisme émotionnel naturel. Même dans les moments difficiles, tu trouves une raison d'espérer.

Tu as besoin de sens dans ta vie émotionnelle. Les émotions pour elles-mêmes ne te suffisent pas.`,
    needs: [
      "Liberté de mouvement et d'exploration",
      "Un sens et un but plus grand",
      "Aventure et nouveauté régulières",
      "Un partenaire qui partage ta soif d'apprendre",
      "Honnêteté et authenticité"
    ],
    comfortZone: "Tu te ressources dans les voyages, l'apprentissage, les discussions philosophiques, le contact avec d'autres cultures.",
    shadowSide: "Tu peux fuir les émotions difficiles. Ton optimisme peut devenir du déni. Tu promets plus que tu ne tiens.",
    healingPath: "Apprends que l'engagement profond est aussi une forme d'aventure. Reste avec les émotions difficiles."
  },

  Capricorn: {
    emotionalNature: "Émotions de terre — contrôlées, responsables, profondes",
    detailed: `Ta Lune en Capricorne — position de détriment — révèle un monde émotionnel que tu gardes sous strict contrôle. Tu ressens profondément, mais tu as appris à maîtriser.

Tu as souvent dû être "adulte" très jeune. Cette maturité forcée t'a donné une force intérieure.

La sécurité émotionnelle passe par la sécurité matérielle et professionnelle pour toi.`,
    needs: [
      "Respect et reconnaissance de tes accomplissements",
      "Stabilité et structure",
      "Un partenaire mature et responsable",
      "Du temps seul pour traiter en privé",
      "Des objectifs concrets"
    ],
    comfortZone: "Tu te ressources dans le travail accompli, les plans qui avancent, la reconnaissance de tes efforts.",
    shadowSide: "Tu peux devenir froid et distant sous stress. Tu juges les autres pour leur 'faiblesse' émotionnelle.",
    healingPath: "Apprends que la vulnérabilité n'est pas une faiblesse. Permets-toi de recevoir du soutien."
  },

  Aquarius: {
    emotionalNature: "Émotions d'air — détachées, humanitaires, non conventionnelles",
    detailed: `Ta Lune en Aquarius révèle un monde émotionnel qui fonctionne différemment. Tu ressens à travers un filtre intellectuel qui peut créer de la distance.

Tu as une capacité unique à observer tes émotions sans être submergé. Cette objectivité peut être précieuse mais aussi couper de l'expérience directe.

Tes besoins émotionnels sont non conventionnels. Tu as besoin de plus d'espace que la plupart.`,
    needs: [
      "Liberté et indépendance",
      "Des connexions basées sur des idées",
      "De l'espace pour être différent",
      "Contribution à quelque chose de plus grand",
      "Un partenaire qui respecte ton espace"
    ],
    comfortZone: "Tu te ressources dans les activités de groupe, les conversations intellectuelles, le temps seul pour réfléchir.",
    shadowSide: "Tu peux être émotionnellement distant. Ton détachement peut blesser ceux qui ont besoin de chaleur.",
    healingPath: "Apprends que les émotions ne sont pas irrationnelles mais une forme d'intelligence. Permets-toi d'être touché."
  },

  Pisces: {
    emotionalNature: "Émotions d'eau — infinies, empathiques, mystiques",
    detailed: `Ta Lune en Poissons révèle un monde émotionnel sans frontières. Tu ressens tout — tes émotions, celles des autres, l'atmosphère.

Tu as une empathie naturelle qui va au-delà de la compréhension — tu ressens littéralement ce que les autres ressentent.

Tu as besoin de temps seul pour distinguer tes émotions de celles que tu absorbes.`,
    needs: [
      "Du temps seul pour te ressourcer",
      "Un environnement paisible",
      "Expression créative ou spirituelle",
      "Un partenaire doux et compréhensif",
      "Des limites saines"
    ],
    comfortZone: "Tu te ressources près de l'eau, dans les activités créatives ou spirituelles, dans le sommeil et les rêves.",
    shadowSide: "Tu peux fuir la réalité. Tes limites peuvent être inexistantes. Tu peux jouer la victime.",
    healingPath: "Apprends à mettre des limites sans te fermer. Développe ton ancrage dans la réalité."
  }
};

// ============================================
// ASCENDANT DANS LES SIGNES
// ============================================

export const RISING_IN_SIGNS: Record<ZodiacSign, {
  firstImpression: string;
  detailed: string;
  physicalTendencies: string;
  approachToLife: string;
  developmentPath: string;
}> = {
  Aries: {
    firstImpression: "Dynamique, direct, un peu intimidant mais rafraîchissant",
    detailed: `Avec l'Ascendant Bélier, tu arrives dans le monde comme un guerrier — prêt à l'action, direct, sans détour. Les gens te perçoivent comme quelqu'un de dynamique, parfois un peu brusque, mais toujours authentique.`,
    physicalTendencies: "Corps souvent athlétique, démarche rapide et décidée, visage expressif avec souvent des traits marqués.",
    approachToLife: "Tu abordes la vie comme une série de défis à relever. Chaque obstacle est une invitation à prouver ta force.",
    developmentPath: "Apprendre à tempérer ton impulsivité avec de la stratégie. Développer la patience."
  },
  Taurus: {
    firstImpression: "Calme, solide, ancré, fiable — une présence rassurante",
    detailed: `Avec l'Ascendant Taureau, tu dégages une stabilité naturelle qui rassure les autres. On te perçoit comme quelqu'un de fiable, de constant.`,
    physicalTendencies: "Corps souvent robuste, cou parfois remarquable, mouvements lents et délibérés, tendance à bien vieillir.",
    approachToLife: "Tu abordes la vie comme un jardinier — avec patience, constance, et foi dans le temps.",
    developmentPath: "Apprendre à accueillir le changement comme une opportunité plutôt qu'une menace."
  },
  Gemini: {
    firstImpression: "Vif, curieux, communicatif, parfois insaisissable",
    detailed: `Avec l'Ascendant Gémeaux, tu arrives dans le monde comme un papillon — léger, curieux, allant de fleur en fleur.`,
    physicalTendencies: "Corps souvent svelte et mobile, mains expressives, visage animé, apparence parfois juvénile.",
    approachToLife: "Tu abordes la vie comme un étudiant éternel — toujours curieux, toujours prêt à apprendre.",
    developmentPath: "Apprendre à approfondir plutôt que de toujours passer à la chose suivante."
  },
  Cancer: {
    firstImpression: "Doux, accueillant, un peu réservé au premier abord mais chaleureux",
    detailed: `Avec l'Ascendant Cancer, tu arrives dans le monde avec une sensibilité perceptible. On te perçoit comme quelqu'un de doux, de maternel/paternel.`,
    physicalTendencies: "Visage souvent rond ou expressif, yeux très expressifs, poitrine ou estomac parfois proéminent.",
    approachToLife: "Tu abordes la vie avec une prudence instinctive. Tu sens le terrain avant de t'engager.",
    developmentPath: "Apprendre à s'ouvrir plus rapidement sans perdre ta prudence saine."
  },
  Leo: {
    firstImpression: "Charismatique, confiant, remarquable — impossible à ignorer",
    detailed: `Avec l'Ascendant Lion, tu arrives dans le monde comme une star — que tu le veuilles ou non. Tu attires naturellement l'attention.`,
    physicalTendencies: "Stature souvent impressionnante, chevelure notable, regard confiant, posture droite et fière.",
    approachToLife: "Tu abordes la vie comme une scène où tu es le héros de ta propre histoire.",
    developmentPath: "Apprendre l'humilité sans perdre ta confiance."
  },
  Virgo: {
    firstImpression: "Modeste, observateur, compétent, parfois réservé",
    detailed: `Avec l'Ascendant Vierge, tu arrives dans le monde avec une modestie et une réserve apparentes. On te perçoit comme quelqu'un de compétent.`,
    physicalTendencies: "Corps souvent svelte ou bien entretenu, apparence soignée et propre, traits souvent fins et réguliers.",
    approachToLife: "Tu abordes la vie comme un artisan — avec soin, attention aux détails, désir de bien faire.",
    developmentPath: "Apprendre à accepter l'imperfection — la tienne et celle des autres."
  },
  Libra: {
    firstImpression: "Charmant, élégant, diplomatique, agréable",
    detailed: `Avec l'Ascendant Balance, tu arrives dans le monde comme un diplomate — charmant, équilibré, soucieux de plaire.`,
    physicalTendencies: "Traits souvent harmonieux, sourire charmant, apparence soignée, mouvements gracieux.",
    approachToLife: "Tu abordes la vie comme un danseur — cherchant l'équilibre, l'harmonie, la beauté.",
    developmentPath: "Apprendre à être authentique même quand cela crée du conflit."
  },
  Scorpio: {
    firstImpression: "Intense, mystérieux, magnétique — on ne t'oublie pas",
    detailed: `Avec l'Ascendant Scorpion, tu arrives dans le monde avec une intensité perceptible. On te perçoit comme quelqu'un de profond, de mystérieux.`,
    physicalTendencies: "Regard intense et pénétrant, traits souvent marqués, présence magnétique, apparence parfois sombre.",
    approachToLife: "Tu abordes la vie comme un détective — cherchant toujours ce qui est caché sous la surface.",
    developmentPath: "Apprendre à faire confiance et à se révéler. Développer la légèreté."
  },
  Sagittarius: {
    firstImpression: "Enthousiaste, optimiste, aventurier, parfois trop direct",
    detailed: `Avec l'Ascendant Sagittaire, tu arrives dans le monde comme un aventurier — enthousiaste, optimiste, prêt pour la prochaine découverte.`,
    physicalTendencies: "Stature souvent grande, sourire large et franc, mouvements amples, regard vers le lointain.",
    approachToLife: "Tu abordes la vie comme une grande aventure où tout est à explorer.",
    developmentPath: "Apprendre la valeur de l'engagement et de la profondeur."
  },
  Capricorn: {
    firstImpression: "Sérieux, compétent, ambitieux, parfois distant",
    detailed: `Avec l'Ascendant Capricorne, tu arrives dans le monde comme un professionnel — sérieux, compétent, maître de toi-même.`,
    physicalTendencies: "Structure osseuse souvent marquée, traits parfois austères, posture droite, vieillissement favorable.",
    approachToLife: "Tu abordes la vie comme un alpiniste — avec détermination et patience.",
    developmentPath: "Apprendre à te détendre et à profiter du voyage."
  },
  Aquarius: {
    firstImpression: "Original, indépendant, un peu excentrique, intellectuellement stimulant",
    detailed: `Avec l'Ascendant Verseau, tu arrives dans le monde comme un électron libre — original, indépendant, refusant de te conformer.`,
    physicalTendencies: "Apparence souvent originale ou non conventionnelle, regard parfois distant, style unique.",
    approachToLife: "Tu abordes la vie comme un inventeur — toujours à la recherche de nouvelles façons de faire.",
    developmentPath: "Apprendre l'intimité émotionnelle. Développer la connexion profonde."
  },
  Pisces: {
    firstImpression: "Doux, rêveur, empathique, parfois difficile à saisir",
    detailed: `Avec l'Ascendant Poissons, tu arrives dans le monde comme un rêve — doux, éthéré, difficile à définir.`,
    physicalTendencies: "Yeux souvent remarquables (grands, rêveurs), traits souvent doux, mouvements fluides.",
    approachToLife: "Tu abordes la vie comme un poète — cherchant la beauté cachée, le sens plus profond.",
    developmentPath: "Apprendre l'ancrage et les limites. Rester présent dans la réalité."
  }
};

// ============================================
// PLANÈTES DANS LES SIGNES
// ============================================

export const PLANET_IN_SIGN_DETAILED: Record<Planet, Record<ZodiacSign, string>> = {
  Sun: Object.fromEntries(
    Object.entries(SUN_IN_SIGNS).map(([sign, data]) => [sign, data.detailed])
  ) as Record<ZodiacSign, string>,
  
  Moon: Object.fromEntries(
    Object.entries(MOON_IN_SIGNS).map(([sign, data]) => [sign, data.detailed])
  ) as Record<ZodiacSign, string>,

  Mercury: {
    Aries: `Ton Mercure en Bélier fait de toi un penseur rapide et décisif. Tes idées arrivent comme des éclairs. Tu n'as pas la patience pour les longues délibérations.`,
    Taurus: `Ton Mercure en Taureau te donne un esprit méthodique et pratique. Tu ne te précipites jamais dans tes conclusions — tu construis tes pensées pierre par pierre.`,
    Gemini: `Ton Mercure en Gémeaux — son domicile — fait de toi un communicateur né. Tu peux jongler avec plusieurs idées simultanément.`,
    Cancer: `Ton Mercure en Cancer colore ta pensée d'émotions. Tu ne peux pas séparer ce que tu penses de ce que tu ressens.`,
    Leo: `Ton Mercure en Lion te donne une façon de communiquer qui commande l'attention. Tu as un talent pour la mise en scène des idées.`,
    Virgo: `Ton Mercure en Vierge — son domicile et exaltation — fait de toi un analyste redoutable. Tu remarques les détails que les autres manquent.`,
    Libra: `Ton Mercure en Balance te donne un esprit naturellement diplomatique. Tu vois toujours les deux côtés d'une question.`,
    Scorpio: `Ton Mercure en Scorpion te donne un esprit qui va au fond des choses. Tu ne te contentes jamais des explications superficielles.`,
    Sagittarius: `Ton Mercure en Sagittaire te donne un esprit philosophique et expansif. Tu penses en grand — les grandes idées te passionnent.`,
    Capricorn: `Ton Mercure en Capricorne te donne un esprit stratégique et pragmatique. Tu penses pour obtenir des résultats.`,
    Aquarius: `Ton Mercure en Verseau te donne un esprit original et visionnaire. Tu vois des angles que les autres ne voient pas.`,
    Pisces: `Ton Mercure en Poissons te donne un esprit intuitif et imaginatif. Tu ne penses pas de façon linéaire mais associative, poétique.`
  },

  Venus: {
    Aries: `Ta Vénus en Bélier te donne un style d'amour passionné et direct. Tu tombes amoureux vite et intensément.`,
    Taurus: `Ta Vénus en Taureau — son domicile — te donne un style d'amour sensuel et dévoué. Tu aimes avec tout ton corps.`,
    Gemini: `Ta Vénus en Gémeaux te donne un style d'amour léger et intellectuel. Tu tombes amoureux de l'esprit autant que du corps.`,
    Cancer: `Ta Vénus en Cancer te donne un style d'amour protecteur et nourrissant. Tu aimes en prenant soin, en créant un foyer.`,
    Leo: `Ta Vénus en Lion te donne un style d'amour généreux et dramatique. Tu aimes avec tout ton cœur, de façon royale.`,
    Virgo: `Ta Vénus en Vierge te donne un style d'amour pratique et dévoué. Tu montres ton amour par des actes de service.`,
    Libra: `Ta Vénus en Balance — son domicile — te donne un style d'amour harmonieux et partenarial. Tu es né pour être en couple.`,
    Scorpio: `Ta Vénus en Scorpion te donne un style d'amour intense et transformateur. Tu veux la fusion totale.`,
    Sagittarius: `Ta Vénus en Sagittaire te donne un style d'amour aventurier et libre. Tu as besoin de liberté dans tes relations.`,
    Capricorn: `Ta Vénus en Capricorne te donne un style d'amour sérieux et engagé. Tu t'engages pour le long terme.`,
    Aquarius: `Ta Vénus en Aquarius te donne un style d'amour non conventionnel et intellectuel. Tu as besoin de liberté et d'originalité.`,
    Pisces: `Ta Vénus en Poissons — son exaltation — te donne un style d'amour transcendant et inconditionnel. Tu aimes sans limites.`
  },

  Mars: {
    Aries: `Ton Mars en Bélier — son domicile — te donne une énergie directe et explosive. Tu agis sur impulsion.`,
    Taurus: `Ton Mars en Taureau te donne une énergie lente mais imparable. Une fois en mouvement, rien ne peut t'arrêter.`,
    Gemini: `Ton Mars en Gémeaux te donne une énergie mentale et versatile. Tu agis à travers les mots, les idées.`,
    Cancer: `Ton Mars en Cancer te donne une énergie protectrice et défensive. Tu te bats pour ta famille.`,
    Leo: `Ton Mars en Lion te donne une énergie créative et dramatique. Tu agis avec style et panache.`,
    Virgo: `Ton Mars en Vierge te donne une énergie précise et productive. Tu travailles de façon méthodique.`,
    Libra: `Ton Mars en Balance — position de détriment — te donne une énergie qui s'exprime mieux en collaboration.`,
    Scorpio: `Ton Mars en Scorpion — son autre domicile — te donne une énergie intense et stratégique. Ta volonté est formidable.`,
    Sagittarius: `Ton Mars en Sagittaire te donne une énergie aventurière et expansive. Tu agis pour explorer et découvrir.`,
    Capricorn: `Ton Mars en Capricorne — son exaltation — te donne une énergie disciplinée et ambitieuse. Tu travailles vers le long terme.`,
    Aquarius: `Ton Mars en Verseau te donne une énergie non conventionnelle et humanitaire. Tu agis pour des causes.`,
    Pisces: `Ton Mars en Poissons te donne une énergie fluide et adaptable. Tu agis de façon intuitive.`
  },

  Jupiter: {
    Aries: `Ton Jupiter en Bélier t'amène la chance à travers l'initiative et le courage. Tu grandis en osant.`,
    Taurus: `Ton Jupiter en Taureau t'amène l'abondance à travers la patience. Tu grandis lentement mais sûrement.`,
    Gemini: `Ton Jupiter en Gémeaux t'amène l'expansion à travers la communication. Tu grandis en apprenant et partageant.`,
    Cancer: `Ton Jupiter en Cancer — son exaltation — t'amène l'abondance à travers le foyer et la famille.`,
    Leo: `Ton Jupiter en Lion t'amène l'expansion à travers la créativité et l'expression personnelle.`,
    Virgo: `Ton Jupiter en Vierge t'amène l'abondance à travers le service et l'amélioration.`,
    Libra: `Ton Jupiter en Balance t'amène l'expansion à travers les relations et la collaboration.`,
    Scorpio: `Ton Jupiter en Scorpion t'amène l'abondance à travers la transformation et la profondeur.`,
    Sagittarius: `Ton Jupiter en Sagittaire — son domicile — t'amène l'expansion naturelle à travers l'aventure et la philosophie.`,
    Capricorn: `Ton Jupiter en Capricorne — position de chute — te demande de travailler pour ton expansion.`,
    Aquarius: `Ton Jupiter en Verseau t'amène l'abondance à travers l'innovation et la communauté.`,
    Pisces: `Ton Jupiter en Poissons — son autre domicile — t'amène l'expansion à travers la spiritualité et la compassion.`
  },

  Saturn: {
    Aries: `Ton Saturne en Bélier crée une tension entre ton besoin d'agir et des blocages autour de l'initiative.`,
    Taurus: `Ton Saturne en Taureau te demande de construire une sécurité qui vient de l'intérieur.`,
    Gemini: `Ton Saturne en Gémeaux te demande de discipliner ton esprit, de communiquer avec responsabilité.`,
    Cancer: `Ton Saturne en Cancer crée des défis autour de la famille et des émotions.`,
    Leo: `Ton Saturne en Lion crée des défis autour de l'expression personnelle et la reconnaissance.`,
    Virgo: `Ton Saturne en Vierge peut intensifier le perfectionnisme et l'auto-critique.`,
    Libra: `Ton Saturne en Balance — son exaltation — te donne un sens profond de la justice et de l'engagement.`,
    Scorpio: `Ton Saturne en Scorpion te demande d'affronter tes peurs profondes.`,
    Sagittarius: `Ton Saturne en Sagittaire te demande de transformer tes croyances en sagesse pratique.`,
    Capricorn: `Ton Saturne en Capricorne — son domicile — te donne une capacité naturelle pour la discipline.`,
    Aquarius: `Ton Saturne en Verseau — son autre domicile — te donne une capacité à structurer l'innovation.`,
    Pisces: `Ton Saturne en Poissons te demande de donner forme à tes rêves, d'ancrer ta spiritualité.`
  },

  Uranus: {
    Aries: `Uranus en Bélier apporte une génération de pionniers révolutionnaires.`,
    Taurus: `Uranus en Taureau révolutionne ta relation avec les ressources et les valeurs.`,
    Gemini: `Uranus en Gémeaux révolutionne la communication et la pensée.`,
    Cancer: `Uranus en Cancer révolutionne le foyer et la famille.`,
    Leo: `Uranus en Lion révolutionne l'expression créative et l'individualité.`,
    Virgo: `Uranus en Vierge révolutionne le travail et la santé.`,
    Libra: `Uranus en Balance révolutionne les relations et la justice.`,
    Scorpio: `Uranus en Scorpion révolutionne la sexualité, la mort, le pouvoir.`,
    Sagittarius: `Uranus en Sagittaire révolutionne les croyances et l'éducation.`,
    Capricorn: `Uranus en Capricorne révolutionne les structures sociales et l'autorité.`,
    Aquarius: `Uranus en Verseau — son domicile — amplifie l'innovation et l'humanitarisme.`,
    Pisces: `Uranus en Poissons révolutionne la spiritualité et la compassion.`
  },

  Neptune: {
    Aries: `Neptune en Bélier apporte des idéaux autour de l'identité et du courage.`,
    Taurus: `Neptune en Taureau crée des rêves autour des valeurs et des ressources.`,
    Gemini: `Neptune en Gémeaux inspire la communication et la pensée.`,
    Cancer: `Neptune en Cancer — son exaltation — inspire le foyer et la compassion familiale.`,
    Leo: `Neptune en Lion inspire la créativité et la romance.`,
    Virgo: `Neptune en Vierge — position de détriment — crée une tension entre idéaux et réalité pratique.`,
    Libra: `Neptune en Balance inspire les relations idéales et la paix.`,
    Scorpio: `Neptune en Scorpion inspire la transformation profonde et les mystères.`,
    Sagittarius: `Neptune en Sagittaire inspire la quête spirituelle et l'expansion.`,
    Capricorn: `Neptune en Capricorne inspire de nouvelles structures et responsabilités.`,
    Aquarius: `Neptune en Verseau inspire l'humanitarisme et l'utopie.`,
    Pisces: `Neptune en Poissons — son domicile — amplifie la spiritualité et la compassion.`
  },

  Pluto: {
    Aries: `Pluton en Bélier transforme l'identité et le courage collectif.`,
    Taurus: `Pluton en Taureau transforme les valeurs et les ressources de façon profonde.`,
    Gemini: `Pluton en Gémeaux transforme la communication et l'information.`,
    Cancer: `Pluton en Cancer transforme la famille et les émotions collectives.`,
    Leo: `Pluton en Lion transforme l'expression créative et le pouvoir personnel.`,
    Virgo: `Pluton en Vierge transforme le travail et la santé.`,
    Libra: `Pluton en Balance transforme les relations et la justice.`,
    Scorpio: `Pluton en Scorpion — son domicile — intensifie la transformation et le pouvoir.`,
    Sagittarius: `Pluton en Sagittaire transforme les croyances et l'éducation.`,
    Capricorn: `Pluton en Capricorne transforme les structures de pouvoir et les institutions.`,
    Aquarius: `Pluton en Verseau transforme la société et la technologie.`,
    Pisces: `Pluton en Poissons transforme la spiritualité et la compassion collective.`
  }
};

// ============================================
// GÉNÉRATEUR DE MESSAGE COSMIQUE DÉTAILLÉ
// ============================================

export function generateDetailedCosmicMessage(
  natalChart: NatalChartData,
  currentTransits: Record<Planet, { sign: ZodiacSign; degree: number }>,
  currentMoonSign: ZodiacSign
): {
  headline: string;
  mainMessage: string;
  personalizedInsight: string;
  practicalAdvice: string;
  luckyElement: string;
} {
  const sunSign = natalChart.sun.sign;
  const moonSign = natalChart.moon.sign;
  const risingSign = natalChart.rising.sign;
  const dominantElement = natalChart.dominantElement;

  const moonHarmony = analyzeMoonHarmony(currentMoonSign, moonSign);
  
  let headline: string;
  let mainMessage: string;

  if (currentMoonSign === moonSign) {
    headline = `✨ La Lune revient chez elle — journée d'alignement émotionnel`;
    mainMessage = `Aujourd'hui, la Lune traverse ${MOON_IN_SIGNS[currentMoonSign].emotionalNature.toLowerCase()}. C'est ton signe lunaire natal — tes émotions sont alignées avec l'énergie cosmique. Tu devrais te sentir plus "toi-même" que d'habitude.`;
  } else if (moonHarmony === 'harmonious') {
    headline = `🌙 Harmonie lunaire — tes émotions coulent facilement`;
    mainMessage = `La Lune en ${MOON_IN_SIGNS[currentMoonSign].emotionalNature.toLowerCase()} crée un aspect harmonieux avec ta Lune natale. C'est une journée favorable pour les décisions émotionnelles et les connexions authentiques.`;
  } else if (moonHarmony === 'challenging') {
    headline = `⚡ Tension créative — utilise la friction pour avancer`;
    mainMessage = `La Lune en ${MOON_IN_SIGNS[currentMoonSign].emotionalNature.toLowerCase()} défie ta Lune natale. Tu peux ressentir une agitation intérieure. C'est inconfortable mais potentiellement transformateur.`;
  } else {
    headline = `🌿 Journée neutre — focus sur l'essentiel`;
    mainMessage = `La Lune traverse ${MOON_IN_SIGNS[currentMoonSign].emotionalNature.toLowerCase()}, sans aspect majeur avec ton thème natal. C'est une journée pour avancer tranquillement.`;
  }

  const sunData = SUN_IN_SIGNS[sunSign];
  const personalizedInsight = `En tant que ${sunData.essence} avec un Ascendant ${risingSign}, aujourd'hui est une invitation à ${sunData.advice.toLowerCase()}`;

  const elementAdvice: Record<string, string> = {
    'Fire': `Ton élément dominant Feu te demande du mouvement aujourd'hui. Une activité physique t'aidera à canaliser l'énergie.`,
    'Earth': `Ton élément dominant Terre t'invite à la productivité concrète. Concentre-toi sur une tâche tangible.`,
    'Air': `Ton élément dominant Air demande de la stimulation intellectuelle. Une conversation intéressante te ressourcera.`,
    'Water': `Ton élément dominant Eau t'invite à honorer tes émotions. Prends du temps pour te connecter à ton monde intérieur.`
  };

  const practicalAdvice = elementAdvice[dominantElement] || "Écoute ton intuition pour naviguer cette journée.";

  const colors: Record<ZodiacSign, string> = {
    Aries: 'Rouge vif', Taurus: 'Vert forêt', Gemini: 'Jaune vif', Cancer: 'Blanc argenté',
    Leo: 'Or', Virgo: 'Beige', Libra: 'Rose pastel', Scorpio: 'Bordeaux',
    Sagittarius: 'Violet', Capricorn: 'Gris anthracite', Aquarius: 'Bleu électrique', Pisces: 'Lavande'
  };

  const times: Record<string, string> = {
    'Fire': 'Matin (6h-12h)', 'Earth': 'Après-midi (12h-18h)', 
    'Air': 'Fin d\'après-midi (15h-19h)', 'Water': 'Soir (18h-22h)'
  };

  const luckyElement = `🎨 ${colors[sunSign]} • ⏰ ${times[dominantElement] || 'Écoute ton rythme'} • 💎 ${sunData.strengths[0]}`;

  return { headline, mainMessage, personalizedInsight, practicalAdvice, luckyElement };
}

function analyzeMoonHarmony(currentMoon: ZodiacSign, natalMoon: ZodiacSign): 'harmonious' | 'challenging' | 'neutral' {
  const fireSign = ['Aries', 'Leo', 'Sagittarius'];
  const earthSigns = ['Taurus', 'Virgo', 'Capricorn'];
  const airSigns = ['Gemini', 'Libra', 'Aquarius'];
  const waterSigns = ['Cancer', 'Scorpio', 'Pisces'];

  const getElement = (sign: ZodiacSign) => {
    if (fireSign.includes(sign)) return 'fire';
    if (earthSigns.includes(sign)) return 'earth';
    if (airSigns.includes(sign)) return 'air';
    return 'water';
  };

  const currentElement = getElement(currentMoon);
  const natalElement = getElement(natalMoon);

  if (currentElement === natalElement) return 'harmonious';
  if ((currentElement === 'fire' && natalElement === 'air') || (currentElement === 'air' && natalElement === 'fire')) return 'harmonious';
  if ((currentElement === 'earth' && natalElement === 'water') || (currentElement === 'water' && natalElement === 'earth')) return 'harmonious';
  if ((currentElement === 'fire' && natalElement === 'water') || (currentElement === 'water' && natalElement === 'fire')) return 'challenging';
  if ((currentElement === 'earth' && natalElement === 'air') || (currentElement === 'air' && natalElement === 'earth')) return 'challenging';
  
  return 'neutral';
}
