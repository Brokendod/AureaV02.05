// ============================================
// AUREA - INTERPRÉTATIONS MERCURE PROFESSIONNELLES
// ============================================
// Comment tu penses, communiques et traites l'information
// ============================================

import { ZodiacSign } from './astro';

export const MERCURY_IN_SIGNS: Record<ZodiacSign, {
  title: string;
  overview: string;
  detailed: string;
  strengths: string[];
  challenges: string[];
}> = {

  Aries: {
    title: "L'Esprit Pionnier",
    overview: "Tu penses vite, tu parles direct, tu décides en un éclair.",
    
    detailed: `Mercure en Bélier te donne un esprit qui fonctionne comme une flèche — rapide, direct, orienté vers l'action. Tu ne tournes pas autour du pot, ni dans ta pensée ni dans ta communication. Quand une idée te vient, tu la dis ; quand tu vois une solution, tu agis.

Cette rapidité mentale est un atout extraordinaire dans les situations qui demandent des décisions rapides. Tu es celui qu'on veut dans une crise — pendant que les autres analysent encore, tu as déjà trouvé la sortie. Ton instinct mental est souvent juste, même si tu ne peux pas toujours expliquer comment tu es arrivé à cette conclusion.

Cependant, cette vélocité a son revers. Tu peux parler avant de réfléchir, blessant sans le vouloir. Tu peux sauter aux conclusions, manquant des nuances importantes. Tu peux t'ennuyer des détails et des analyses longues, ce qui peut te faire rater des informations cruciales.

Ta communication est énergique et enthousiaste. Quand un sujet te passionne, tu peux être incroyablement persuasif — ton énergie est contagieuse. En débat, tu es un adversaire redoutable — rapide à la répartie, n'ayant pas peur de la confrontation intellectuelle.`,

    strengths: [
      "Rapidité de décision et d'action mentale",
      "Courage intellectuel face aux idées nouvelles",
      "Capacité à simplifier et aller à l'essentiel",
      "Énergie communicative qui motive et inspire",
      "Honnêteté directe sans manipulation"
    ],
    
    challenges: [
      "Impatience qui fait manquer des détails",
      "Tendance à interrompre les conversations",
      "Parler avant de réfléchir peut blesser",
      "Ennui avec les processus longs",
      "Difficulté à écouter vraiment"
    ]
  },

  Taurus: {
    title: "L'Esprit Pratique",
    overview: "Tu penses lentement mais sûrement, avec un bon sens remarquable.",
    
    detailed: `Mercure en Taureau te donne un esprit qui fonctionne comme un artisan — méthodique, patient, orienté vers le concret. Tu ne te précipites pas dans les conclusions ; tu laisses les idées mûrir, tu les tournes et les retournes jusqu'à ce qu'elles aient du sens pour toi.

Cette lenteur délibérée est en fait une force. Là où d'autres sautent aux conclusions et doivent revenir en arrière, toi tu avances sûrement. Tes décisions, une fois prises, sont solides parce qu'elles ont été bien réfléchies. Ton bon sens est remarquable — tu vois à travers les complications inutiles pour trouver la solution pratique.

Tu penses en termes concrets et tangibles. Les abstractions pures te laissent froid — tu as besoin de voir comment une idée s'applique dans le monde réel. "C'est bien joli en théorie, mais est-ce que ça marche ?" est ta question réflexe.

Ta mémoire est excellente, surtout pour les choses pratiques et sensorielles. Tu te souviens des détails que d'autres oublient, des conversations d'il y a des années, des promesses faites. Une fois que tu t'es fait une opinion, il est très difficile de t'en faire changer.`,

    strengths: [
      "Bon sens remarquable et pensée pratique",
      "Mémoire fiable pour les détails concrets",
      "Décisions solides et bien réfléchies",
      "Patience pour les processus complexes",
      "Communication claire sans ambiguïté"
    ],
    
    challenges: [
      "Lenteur parfois frustrante pour les autres",
      "Rigidité mentale, difficulté à changer d'avis",
      "Manque d'intérêt pour les idées abstraites",
      "Peut sembler têtu ou fermé",
      "Adaptation lente aux nouvelles situations"
    ]
  },

  Gemini: {
    title: "L'Esprit Mercurien",
    overview: "Mercure est chez lui ici — ton esprit est vif, curieux, polyvalent.",
    
    detailed: `Mercure en Gémeaux — son domicile — te donne un esprit qui fonctionne comme un réseau — rapide, connecté, capable de traiter plusieurs flux d'information simultanément. Tu es le multitâche mental par excellence.

Ta curiosité est insatiable et omnidirectionnelle. Tout t'intéresse, au moins momentanément. Tu peux passer d'un sujet à l'autre avec une agilité qui laisse les autres essoufflés. Cette capacité à faire des connexions entre des domaines disparates est ta superpuissance intellectuelle.

Tu apprends vite — incroyablement vite. Tu saisis les concepts avec une facilité qui peut sembler injuste aux penseurs plus lents. Mais cette facilité a un revers : tu peux manquer de profondeur, touchant à tout sans maîtriser vraiment rien.

Ta communication est ton art. Tu as le don des mots — pour expliquer, pour persuader, pour divertir. Tu peux adapter ton langage à n'importe quel interlocuteur. Le bavardage est ta respiration mentale — tu as besoin de parler, d'échanger, de traiter à voix haute. Ton défi principal est la dispersion.`,

    strengths: [
      "Intelligence vive et polyvalente",
      "Don de communication et d'explication",
      "Connexions entre domaines disparates",
      "Adaptabilité mentale à tous les contextes",
      "Apprentissage rapide de presque tout"
    ],
    
    challenges: [
      "Dispersion et difficulté à approfondir",
      "Nervosité mentale et besoin de stimulation",
      "Superficialité possible",
      "Bavardage excessif parfois",
      "Difficulté à se concentrer longtemps"
    ]
  },

  Cancer: {
    title: "L'Esprit Intuitif",
    overview: "Tu penses avec ton cœur autant qu'avec ta tête.",
    
    detailed: `Mercure en Cancer te donne un esprit qui fonctionne par association émotionnelle et intuition. Tu ne traites pas l'information de façon purement logique — tes sentiments colorent tout ce que tu penses, et c'est à la fois ta force et ton défi.

Ta mémoire est remarquable, surtout pour les expériences émotionnellement chargées. Tu te souviens non seulement des faits, mais des atmosphères, des sentiments, des nuances. Cette mémoire riche fait de toi un conteur naturel — tu peux faire revivre le passé avec une vivacité que les penseurs plus secs ne peuvent atteindre.

Tu apprends mieux quand tu es émotionnellement engagé. Un sujet qui te touche, qui résonne avec tes valeurs ou tes expériences, s'imprime facilement. Un sujet qui te laisse froid sera difficile à retenir.

Ta communication est teintée d'émotion. Tu ne donnes pas simplement de l'information — tu partages une expérience. Cependant, cette fusion pensée-émotion peut créer des biais. Quand tu es émotionnellement perturbé, ta pensée en souffre.`,

    strengths: [
      "Mémoire riche et vivante",
      "Intuition qui capte les nuances",
      "Communication empathique",
      "Don pour le storytelling",
      "Compréhension des motivations humaines"
    ],
    
    challenges: [
      "Objectivité difficile sur les sujets émotionnels",
      "Pensée affectée par les humeurs",
      "Critiques prises personnellement",
      "Tendance à ruminer le passé",
      "Défensivité sur certains sujets"
    ]
  },

  Leo: {
    title: "L'Esprit Créatif",
    overview: "Tu penses en grand, tu communiques avec flair.",
    
    detailed: `Mercure en Lion te donne un esprit qui fonctionne de façon dramatique et créative. Tu ne penses pas petit — tes idées sont grandes, tes visions ambitieuses. Tu as une façon de présenter les choses qui les rend plus excitantes qu'elles ne le seraient dans une autre bouche.

Ta communication est une forme d'art et de performance. Tu as le don de captiver un auditoire, de rendre n'importe quel sujet intéressant par la force de ta présentation. Les mots ne sont pas simplement des outils pour toi — ils sont des instruments pour créer un effet.

Tu as confiance en tes opinions et tu n'as pas peur de les défendre. Cette assurance peut être inspirante — les gens sont attirés par quelqu'un qui sait ce qu'il pense. Mais elle peut aussi te rendre sourd aux perspectives qui contredisent les tiennes.

L'ego est impliqué dans ta pensée d'une façon que tu ne réalises peut-être pas. Avoir raison n'est pas simplement une question de vérité — c'est une question d'honneur. Ta créativité mentale est remarquable — tu trouves des angles originaux, des formulations mémorables.`,

    strengths: [
      "Communication charismatique qui captive",
      "Créativité dans la présentation des idées",
      "Confiance qui donne du poids aux opinions",
      "Vision d'ensemble et pensée en grand",
      "Générosité intellectuelle"
    ],
    
    challenges: [
      "Ego impliqué dans les opinions",
      "Peut ignorer les détails",
      "Tendance à dominer les conversations",
      "Style parfois privilégié sur substance",
      "Critiques mal acceptées"
    ]
  },

  Virgo: {
    title: "L'Esprit Analytique",
    overview: "Mercure est chez lui ici — ton esprit est précis, analytique, orienté détails.",
    
    detailed: `Mercure en Vierge — son domicile et lieu d'exaltation — te donne un esprit qui fonctionne comme un instrument de précision. Tu perçois les détails que d'autres manquent, tu analyses avec une rigueur que peu peuvent égaler.

Ta capacité à décortiquer un problème en ses composantes est remarquable. Là où d'autres voient un bloc confus, toi tu vois les parties distinctes et leurs relations. Cette vision analytique fait de toi un excellent diagnosticien, que ce soit de problèmes techniques, de textes, ou de situations.

Tu es un perfectionniste intellectuel. Tu n'es jamais tout à fait satisfait — il y a toujours quelque chose à améliorer, à préciser, à corriger. Cette exigence te pousse vers l'excellence mais peut aussi créer une anxiété chronique.

Ta communication est précise et nuancée. Tu choisis tes mots avec soin, tu distingues ce que d'autres confondent. L'auto-critique est ton compagnon mental constant. Tu as une intelligence pratique remarquable — tu veux savoir comment les choses fonctionnent VRAIMENT.`,

    strengths: [
      "Précision analytique et attention aux détails",
      "Capacité à améliorer et perfectionner",
      "Communication claire et nuancée",
      "Bon sens pratique",
      "Vision des failles et améliorations possibles"
    ],
    
    challenges: [
      "Perfectionnisme paralysant",
      "Auto-critique excessive",
      "Peut se perdre dans les détails",
      "Tendance à critiquer",
      "Anxiété liée à l'imperfection"
    ]
  },

  Libra: {
    title: "L'Esprit Équilibré",
    overview: "Tu penses en termes de relation et d'équilibre.",
    
    detailed: `Mercure en Balance te donne un esprit qui fonctionne comme une balance — pesant toujours, comparant toujours, cherchant l'équilibre et l'équité. Tu vois naturellement tous les côtés d'une question, ce qui fait de toi un médiateur et un diplomate né.

Ta capacité à voir les perspectives multiples est remarquable. Là où d'autres voient noir ou blanc, toi tu vois les nuances de gris. Cette vision équilibrée fait de toi un excellent juge, conseiller, ou négociateur — tu peux vraiment comprendre des positions opposées.

Cependant, cette même qualité peut te rendre chroniquement indécis. Quand tu vois la validité de chaque option, choisir devient difficile. Tu peux tourner en rond indéfiniment, pesant et repesant sans jamais conclure.

Ta communication est diplomate et soignée. Tu sais présenter les choses de façon à ne blesser personne. Tu as un sens esthétique qui s'étend à la pensée — les idées doivent être "belles" pour toi, élégantes et harmonieuses.`,

    strengths: [
      "Compréhension des perspectives multiples",
      "Diplomatie et tact en communication",
      "Sens de l'équité intellectuelle",
      "Élégance dans la formulation",
      "Don pour la médiation"
    ],
    
    challenges: [
      "Indécision chronique",
      "Peut sembler vague ou non-engagé",
      "Tendance à plaire plutôt qu'être honnête",
      "Difficulté à prendre position",
      "Dépendance aux opinions des autres"
    ]
  },

  Scorpio: {
    title: "L'Esprit Pénétrant",
    overview: "Tu penses en profondeur, tu cherches ce qui est caché.",
    
    detailed: `Mercure en Scorpion te donne un esprit qui fonctionne comme une sonde — toujours en train de creuser, de chercher ce qui se cache sous la surface. Tu n'acceptes jamais les explications faciles ; tu veux savoir ce qui se passe VRAIMENT.

Ta perception psychologique est remarquable. Tu vois à travers les masques que les gens portent, tu sens les motivations cachées, tu détectes les mensonges avec une précision troublante. Cette capacité fait de toi un excellent psychologue, enquêteur, ou stratège.

Tu es attiré par les sujets que d'autres évitent — la mort, le sexe, le pouvoir, les tabous. Ce n'est pas par morbidité mais par besoin de comprendre la réalité complète, pas seulement la version sanitisée.

Ta communication peut être intense et pénétrante. Tu poses des questions qui vont droit au cœur du sujet, parfois de façon inconfortable. Le secret est ton mode par défaut — tu ne partages pas facilement tes pensées. Tu peux être obsessionnel quand un sujet te fascine.`,

    strengths: [
      "Perception psychologique aiguë",
      "Capacité à voir ce qui est caché",
      "Profondeur d'analyse remarquable",
      "Détermination à trouver la vérité",
      "Pensée stratégique"
    ],
    
    challenges: [
      "Peut devenir obsessionnel ou fixé",
      "Tendance à la suspicion",
      "Difficulté à prendre les choses légèrement",
      "Communication parfois intimidante",
      "Tendance à manipuler l'information"
    ]
  },

  Sagittarius: {
    title: "L'Esprit Philosophe",
    overview: "Tu penses en grand, en termes de sens et de vision.",
    
    detailed: `Mercure en Sagittaire te donne un esprit qui fonctionne comme un explorateur — toujours en quête de nouveaux territoires mentaux, de sens plus grand, de vérités plus larges. Tu n'es pas intéressé par les détails ; tu veux comprendre le POURQUOI derrière le quoi.

Ta pensée est naturellement philosophique. Tu ne peux pas simplement accepter l'information — tu dois la placer dans un cadre de sens plus large. "Qu'est-ce que ça signifie ?" est ta question réflexe face à tout nouvel apprentissage.

Tu as une confiance en tes opinions qui peut être inspirante ou aveuglante. Tu crois en ce que tu penses, et cette conviction donne du poids à tes paroles. Mais elle peut aussi te fermer aux perspectives contraires.

Ta communication est enthousiaste et optimiste. Tu présentes les idées avec une foi qui donne envie d'y croire. Tu es un excellent enseignant — tu transmets non seulement l'information mais l'enthousiasme pour l'information. L'humour est ton outil intellectuel.`,

    strengths: [
      "Vision d'ensemble et pensée philosophique",
      "Enthousiasme contagieux pour les idées",
      "Optimisme intellectuel et ouverture",
      "Don pour l'enseignement",
      "Capacité à donner du sens"
    ],
    
    challenges: [
      "Peut négliger les détails",
      "Tendance au dogmatisme",
      "Exagération et promesses excessives",
      "Impatience avec la nuance",
      "Difficulté à écouter les perspectives contraires"
    ]
  },

  Capricorn: {
    title: "L'Esprit Structuré",
    overview: "Tu penses de façon méthodique, stratégique, orientée résultats.",
    
    detailed: `Mercure en Capricorne te donne un esprit qui fonctionne comme un architecte — structuré, méthodique, orienté vers la construction de quelque chose de durable. Tu ne perds pas de temps avec les idées qui ne mènent nulle part ; tu veux de la substance et des résultats.

Ta pensée est naturellement stratégique. Tu vois les étapes, tu planifies les chemins, tu anticipes les obstacles. Cette capacité fait de toi un excellent gestionnaire, planificateur, ou leader de projet.

Tu as une autorité naturelle dans ta communication. Tes mots ont du poids parce qu'ils sont pesés, réfléchis, pas lancés à la légère. Les gens te font confiance parce que tu ne promets pas plus que tu ne peux tenir.

Le sérieux est ton mode par défaut. Tu n'as pas de temps pour les frivolités intellectuelles. Tu peux être pessimiste ou excessivement prudent — tu vois les obstacles, les risques. Cette prudence peut te sauver des erreurs mais aussi te faire manquer des opportunités.`,

    strengths: [
      "Pensée stratégique et planification",
      "Communication autoritaire et crédible",
      "Structure et organisation de l'information",
      "Réalisme et sens pratique",
      "Persévérance intellectuelle"
    ],
    
    challenges: [
      "Peut être trop sérieux ou rigide",
      "Tendance au pessimisme",
      "Difficulté avec la légèreté",
      "Peut sembler condescendant",
      "Anxiété liée au besoin de compétence"
    ]
  },

  Aquarius: {
    title: "L'Esprit Innovant",
    overview: "Tu penses différemment, en dehors des sentiers battus.",
    
    detailed: `Mercure en Verseau te donne un esprit qui fonctionne comme un innovateur — toujours en train de chercher une nouvelle façon de voir, de penser, de résoudre. Tu ne te satisfais jamais des solutions conventionnelles ; tu veux quelque chose d'original.

Ta pensée est naturellement systémique et abstraite. Tu vois les patterns, les structures, les connexions que d'autres manquent. Cette capacité fait de toi un excellent scientifique, programmeur, ou penseur de systèmes.

Tu as une indépendance intellectuelle qui peut être inspirante ou aliénante. Tu penses par toi-même, tu arrives à tes propres conclusions, tu ne suis pas la foule. Cette originalité est ta force, mais elle peut aussi t'isoler.

Ta communication peut être déconcertante pour ceux qui pensent conventionnellement. Tu fais des sauts logiques que les autres ne suivent pas. Tu peux être émotionnellement détaché dans ta pensée — les idées sont des objets à manipuler, pas des expériences à vivre.`,

    strengths: [
      "Originalité de pensée et innovation",
      "Vision systémique et des patterns",
      "Indépendance intellectuelle",
      "Capacité à penser le futur",
      "Objectivité analytique"
    ],
    
    challenges: [
      "Peut être trop détaché",
      "Communication parfois difficile à suivre",
      "Néglige l'aspect émotionnel",
      "Anticonformisme parfois contrarian",
      "Sentiment d'être incompris"
    ]
  },

  Pisces: {
    title: "L'Esprit Poétique",
    overview: "Tu penses par images, intuitions et impressions.",
    
    detailed: `Mercure en Poissons te donne un esprit qui fonctionne comme un rêveur — par images, impressions, intuitions plutôt que par logique linéaire. Tu captes des vérités que la pensée analytique manque, mais tu peux aussi te perdre dans le flou.

Ta pensée est naturellement symbolique et associative. Tu comprends par métaphores, par analogies, par résonance. Cette façon de penser fait de toi un excellent artiste, thérapeute, ou tout rôle qui demande de saisir l'intangible.

Tu as une perméabilité mentale qui te permet d'absorber les idées et atmosphères autour de toi. Cette réceptivité peut être une source d'inspiration ou de confusion — parfois tu ne sais plus quelles pensées sont les tiennes.

Ta communication peut être poétique et évocatrice. Tu ne donnes pas simplement de l'information — tu crées une ambiance. La logique stricte peut t'échapper ou t'ennuyer. Tu comprends intuitivement des choses que tu aurais du mal à expliquer rationnellement.`,

    strengths: [
      "Intuition qui capte l'indicible",
      "Pensée créative et symbolique",
      "Compréhension de l'intangible",
      "Communication poétique",
      "Empathie intellectuelle"
    ],
    
    challenges: [
      "Manque de précision et clarté",
      "Difficulté avec la logique stricte",
      "Confusion entre ses pensées et celles des autres",
      "Peut se perdre dans le vague",
      "Difficulté à défendre ses idées rationnellement"
    ]
  }
};
