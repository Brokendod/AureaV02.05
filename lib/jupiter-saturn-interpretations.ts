// ============================================
// AUREA - INTERPRÉTATIONS JUPITER & SATURNE PROFESSIONNELLES
// ============================================
// Planètes sociales - croissance et structure
// ============================================

import { ZodiacSign } from './astro';

export const JUPITER_IN_SIGNS_DETAILED: Record<ZodiacSign, {
  essence: string;
  expansionStyle: string;
  beliefSystem: string;
  luckAndOpportunity: string;
  growthPath: string;
  advice: string;
}> = {

  Aries: {
    essence: "L'Expansion Pionnière — Croître par l'Action",
    
    expansionStyle: `Ton Jupiter en Bélier t'accorde la chance du pionnier. Tu trouves ta croissance et ton expansion en osant, en étant le premier, en prenant des initiatives que d'autres n'osent pas. La fortune favorise les audacieux — c'est particulièrement vrai pour toi.

Tu as une foi naturelle en toi-même et en ta capacité d'action. Cette confiance peut sembler de l'arrogance aux timides, mais c'est en réalité un atout précieux qui te pousse à saisir les opportunités que d'autres laissent passer par peur.

Ton optimisme est orienté vers l'action — tu crois que si tu fais quelque chose, quelque chose de bon en résultera. Cette foi pragmatique te protège de la paralysie et te garde en mouvement vers tes objectifs.`,

    beliefSystem: `Tu crois en l'initiative individuelle, en la capacité de chacun à créer son propre destin. La philosophie de "celui qui ose gagne" résonne profondément en toi.

Ta spiritualité, si tu en as une, est probablement active et directe — pas de contemplation passive mais une relation dynamique avec le divin ou le sens.

Tu as tendance à croire que l'univers récompense le courage et l'action, pas l'attente passive.`,

    luckAndOpportunity: `La chance vient à toi quand tu prends des risques, quand tu te lances dans de nouvelles aventures, quand tu es le premier à agir. L'hésitation peut te faire manquer des opportunités qui récompensent l'audace.

Les domaines sportifs, entrepreneuriaux, pionniers sont particulièrement favorables pour toi. Là où tu peux être indépendant et initiateur, tu prospères.`,

    growthPath: `Tu grandis en relevant des défis, en testant tes limites, en osant ce que tu pensais impossible. Chaque victoire te fait grandir — et même les défaites t'enseignent le courage.

Ton évolution passe par l'apprentissage de la patience sans perdre ton élan, de la stratégie sans perdre ta spontanéité.`,

    advice: "Ta chance est dans l'action — ne la gaspille pas en hésitation. Mais apprends aussi que la vraie expansion inclut parfois la patience stratégique. Foncer est ton don ; savoir quand foncer est ta sagesse à développer."
  },

  Taurus: {
    essence: "L'Expansion Tangible — Croître par l'Accumulation",
    
    expansionStyle: `Ton Jupiter en Taureau t'accorde la chance du bâtisseur. Tu trouves ta croissance dans l'accumulation patiente, dans la construction de valeur durable, dans l'appréciation des bonnes choses de la vie. Ta fortune se construit lentement mais solidement.

Tu as une foi naturelle dans la valeur des choses tangibles — l'argent, les possessions, les plaisirs réels. Cette appréciation du matériel n'est pas superficielle : c'est une reconnaissance de l'abondance de la vie sous sa forme concrète.

Ton optimisme est terrestre — tu crois que le monde offre suffisamment pour tous ceux qui sont prêts à cultiver patiemment leur jardin.`,

    beliefSystem: `Tu crois en la valeur du travail régulier, de la patience, de la jouissance des fruits de ton labeur. La philosophie de l'accumulation progressive te parle.

Ta spiritualité est probablement incarnée — tu trouves le sacré dans la nature, dans la beauté, dans les plaisirs simples plutôt que dans l'abstrait.`,

    luckAndOpportunity: `La chance vient à toi dans les domaines financiers, artistiques, et tout ce qui implique la création de valeur durable. Les investissements à long terme, les projets qui construisent de la richesse progressive te favorisent.

Tu as un "nez" pour les opportunités qui ont de la vraie valeur, pas seulement l'apparence.`,

    growthPath: `Tu grandis en développant tes ressources, en affinant ton sens de la valeur, en créant de l'abondance qui dure. Ton évolution passe par l'apprentissage du partage généreux sans perdre ta prudence sage.`,

    advice: "Ta chance est dans la construction patiente — ne la gaspille pas en cherchant des gains rapides. Mais apprends aussi que la vraie richesse inclut ce qui ne peut pas être possédé. La générosité fait circuler l'abondance."
  },

  Gemini: {
    essence: "L'Expansion Intellectuelle — Croître par la Connaissance",
    
    expansionStyle: `Ton Jupiter en Gémeaux t'accorde la chance du communicateur. Tu trouves ta croissance dans l'apprentissage, les connexions, la multiplication des perspectives. Chaque nouvelle idée, chaque nouvelle personne rencontrée est une porte vers l'expansion.

Tu as une foi naturelle dans le pouvoir des idées et de la communication. Tu crois que les mots peuvent changer le monde, que l'information est pouvoir, que les connexions créent des opportunités.

Ton optimisme est intellectuel — tu crois qu'il y a toujours quelque chose de nouveau à apprendre, quelqu'un d'intéressant à rencontrer.`,

    beliefSystem: `Tu crois en la valeur de la connaissance, de la diversité des perspectives, de l'échange d'idées. La philosophie du "savoir, c'est pouvoir" te parle.

Ta spiritualité peut être éclectique — tu prends ce qui te parle dans différentes traditions sans t'attacher à une seule.`,

    luckAndOpportunity: `La chance vient à toi dans les domaines de la communication, de l'éducation, des médias, du commerce. Les connexions que tu fais peuvent ouvrir des portes inattendues.

Ton réseau est ta ressource — les gens que tu connais peuvent t'apporter des opportunités que tu n'aurais pas trouvées seul.`,

    growthPath: `Tu grandis en multipliant tes compétences, tes contacts, tes perspectives. Ton évolution passe par l'apprentissage de la profondeur — choisir quelques domaines où aller vraiment en profondeur plutôt que survoler tout.`,

    advice: "Ta chance est dans les connexions — ne la gaspille pas en restant isolé. Mais apprends aussi que la profondeur peut être aussi enrichissante que la largeur. Parfois, maîtriser une chose vaut mieux qu'effleurer dix."
  },

  Cancer: {
    essence: "L'Expansion Émotionnelle — Croître par le Cœur",
    
    expansionStyle: `Ton Jupiter en Cancer — position d'exaltation — t'accorde une chance exceptionnelle dans les domaines du foyer, de la famille, de l'émotionnel. Tu trouves ta croissance en nourrissant et en étant nourri, en créant des espaces de sécurité pour toi et les autres.

Tu as une foi naturelle dans la bonté des gens et dans la valeur des liens familiaux. Cette confiance peut sembler naïve aux cyniques, mais elle t'ouvre des portes que leur méfiance ferme.

Ton optimisme est émotionnel — tu crois que l'amour et le soin peuvent surmonter beaucoup de difficultés.`,

    beliefSystem: `Tu crois en la valeur de la famille, des racines, de prendre soin les uns des autres. La philosophie du "home is where the heart is" te parle profondément.

Ta spiritualité est probablement intuitive et émotionnelle — tu sens le divin plutôt que tu ne le rationalises.`,

    luckAndOpportunity: `La chance vient à toi dans les domaines domestiques, immobiliers, nutritionnels, et tout ce qui implique le soin et la protection. La création d'un foyer, d'une famille, d'une communauté est particulièrement favorisée.

Les opportunités viennent souvent par la famille ou les connexions proches.`,

    growthPath: `Tu grandis en développant ta capacité d'accueil, de nourrissement, de protection. Ton évolution passe par l'apprentissage des limites saines dans le soin — donner sans te perdre.`,

    advice: "Ta chance est dans le cœur — ne la gaspille pas en te fermant par peur. Mais apprends aussi que le soin de toi-même est aussi important que le soin des autres. Tu ne peux nourrir depuis un puits vide."
  },

  Leo: {
    essence: "L'Expansion Créatrice — Croître par l'Expression",
    
    expansionStyle: `Ton Jupiter en Lion t'accorde la chance du créateur. Tu trouves ta croissance en t'exprimant, en créant, en brillant. La reconnaissance de tes talents est une voie vers l'expansion et l'abondance.

Tu as une foi naturelle en ta propre valeur et en ton droit de briller. Cette confiance, quand elle est bien équilibrée, attire les opportunités qui correspondent à tes talents.

Ton optimisme est solaire — tu crois que la vie est faite pour être vécue grandement, que la joie est ta nature, que tu es destiné à quelque chose de spécial.`,

    beliefSystem: `Tu crois en la valeur de l'expression authentique, de la créativité, de la générosité. La philosophie de "être soi-même" te parle.

Ta spiritualité peut être joyeuse et célébrante — tu trouves le divin dans la créativité, dans l'amour, dans la beauté de l'expression.`,

    luckAndOpportunity: `La chance vient à toi dans les domaines créatifs, artistiques, du divertissement, et partout où tu peux briller et inspirer. Les enfants et les projets créatifs sont particulièrement favorisés.

Ta générosité et ton charisme attirent naturellement les opportunités et les personnes qui peuvent t'aider.`,

    growthPath: `Tu grandis en développant tes dons créatifs, en osant t'exprimer pleinement, en inspirant les autres par ton exemple. Ton évolution passe par l'apprentissage de l'humilité dans la grandeur — briller sans écraser.`,

    advice: "Ta chance est dans l'expression — ne la gaspille pas en te cachant ou en te comparant. Mais apprends aussi que les plus grandes lumières sont celles qui élèvent les autres, pas celles qui les éblouissent."
  },

  Virgo: {
    essence: "L'Expansion Pratique — Croître par le Service",
    
    expansionStyle: `Ton Jupiter en Vierge — position traditionnellement considérée comme difficile (détriment) — trouve sa croissance dans le perfectionnement, le service, et l'attention aux détails qui font la différence. Ta fortune vient de ton utilité, de ta compétence, de ta capacité à améliorer les choses.

Tu as une foi dans la valeur du travail bien fait, du service rendu, de l'amélioration continue. Cette croyance peut sembler modeste aux ambitieux tape-à-l'œil, mais elle produit des résultats durables.

Ton optimisme est pratique — tu crois que les problèmes ont des solutions, que les systèmes peuvent être améliorés, que le détail fait la différence.`,

    beliefSystem: `Tu crois en la valeur du service, de la compétence, de l'humilité face à la complexité du monde. La philosophie du "faire de son mieux" te parle.

Ta spiritualité peut être pratique — service aux autres, amélioration de soi, attention à la santé du corps et de l'esprit.`,

    luckAndOpportunity: `La chance vient à toi dans les domaines de la santé, du service, de l'analyse, et partout où l'attention aux détails et la compétence sont valorisées.

Ton dévouement et ta fiabilité ouvrent des portes que le charme seul ne peut pas ouvrir.`,

    growthPath: `Tu grandis en développant tes compétences, en servant utilement, en affinant ton discernement. Ton évolution passe par l'apprentissage de la générosité envers l'imperfection — la tienne et celle des autres.`,

    advice: "Ta chance est dans la compétence — ne la gaspille pas en visant des chimères grandioses. Mais apprends aussi que parfois 'assez bien' est suffisant. Le perfectionnisme peut être l'ennemi du bien."
  },

  Libra: {
    essence: "L'Expansion Relationnelle — Croître par le Partenariat",
    
    expansionStyle: `Ton Jupiter en Balance t'accorde la chance du diplomate. Tu trouves ta croissance dans les relations, les partenariats, la création d'harmonie. Les autres sont souvent la clé de ton expansion et de ton succès.

Tu as une foi naturelle dans la valeur de la collaboration, du compromis, de la beauté. Tu crois que les meilleures choses arrivent quand les gens travaillent ensemble harmonieusement.

Ton optimisme est social — tu crois aux bonnes intentions des autres, à la possibilité de l'accord, à la beauté de la connexion.`,

    beliefSystem: `Tu crois en la valeur de l'équité, de la beauté, des relations équilibrées. La philosophie du "gagnant-gagnant" te parle.

Ta spiritualité peut être relationnelle — tu trouves le divin dans la connexion avec les autres, dans l'harmonie, dans la beauté partagée.`,

    luckAndOpportunity: `La chance vient à toi par les autres — partenaires, collaborateurs, médiations. Les domaines juridiques, artistiques, diplomatiques sont particulièrement favorisés.

Le mariage et les partenariats de toutes sortes peuvent être des sources d'expansion.`,

    growthPath: `Tu grandis en développant tes capacités relationnelles, ton sens de l'équité, ton appréciation de la beauté. Ton évolution passe par l'apprentissage de l'affirmation de soi dans le partenariat — ne pas te perdre dans le "nous".`,

    advice: "Ta chance est dans les relations — ne la gaspille pas en restant seul ou en conflit. Mais apprends aussi que la vraie harmonie t'inclut. Ne te sacrifie pas sur l'autel du partenariat."
  },

  Scorpio: {
    essence: "L'Expansion Transformatrice — Croître par la Profondeur",
    
    expansionStyle: `Ton Jupiter en Scorpion t'accorde la chance du transformateur. Tu trouves ta croissance dans les profondeurs — les crises qui t'obligent à te réinventer, les ressources cachées que tu découvres, les vérités que d'autres évitent.

Tu as une foi dans le pouvoir de la transformation, dans la valeur de regarder la vérité en face, dans la renaissance qui suit la mort symbolique.

Ton optimisme est profond — tu crois que même les pires situations contiennent des germes de croissance, que la vérité libère, que la mort mène à la renaissance.`,

    beliefSystem: `Tu crois en la valeur de la vérité, même difficile, de la transformation, du pouvoir de l'intensité. La philosophie du phénix te parle.

Ta spiritualité est probablement intense — attirée par les mystères, la transformation, ce qui est caché.`,

    luckAndOpportunity: `La chance vient à toi dans les domaines de la psychologie, de la finance (surtout l'argent des autres — investissements, héritages), de la recherche, et tout ce qui implique la transformation.

Les crises peuvent être des tremplins vers une meilleure situation.`,

    growthPath: `Tu grandis en traversant les transformations plutôt qu'en les évitant, en plongeant dans les profondeurs plutôt qu'en restant en surface. Ton évolution passe par l'apprentissage du lâcher-prise dans le contrôle — faire confiance au processus.`,

    advice: "Ta chance est dans la profondeur — ne la gaspille pas en restant superficiel. Mais apprends aussi que la légèreté a sa place. Tu n'as pas besoin de tout transformer tout le temps."
  },

  Sagittarius: {
    essence: "L'Expansion Philosophique — Croître par la Vision",
    
    expansionStyle: `Ton Jupiter en Sagittaire — son domicile naturel — t'accorde une chance exceptionnelle. Tu trouves ta croissance dans l'exploration, l'aventure, la quête de sens. Les voyages, l'éducation, les grandes visions sont tes voies d'expansion.

Tu as une foi naturelle dans la vie, dans le sens de l'existence, dans les possibilités infinies. Cette confiance cosmique te porte vers des horizons que les pessimistes ne voient même pas.

Ton optimisme est philosophique — tu crois que l'univers a du sens, que la vie récompense l'exploration, que quelque chose de plus grand nous guide.`,

    beliefSystem: `Tu crois en la valeur de la vérité, de la liberté, de la quête de sens. La philosophie de l'expansion de la conscience te parle.

Ta spiritualité est probablement ouverte et exploratrice — intéressée par différentes traditions, en quête de vérité plutôt qu'attachée à un dogme.`,

    luckAndOpportunity: `La chance vient à toi dans l'éducation supérieure, les voyages, l'édition, le droit, et tout ce qui implique la vision large et la transmission de sens.

Ton enthousiasme et ta vision attirent naturellement les opportunités et les personnes qui peuvent t'aider à réaliser tes rêves.`,

    growthPath: `Tu grandis en explorant, en questionnant, en intégrant de nouvelles perspectives. Ton évolution passe par l'apprentissage de l'ancrage — transformer les grandes visions en réalités concrètes.`,

    advice: "Ta chance est dans la vision — ne la gaspille pas en restant petit ou limité. Mais apprends aussi que les grandes visions se réalisent dans les petits pas. L'action concrète est le véhicule du rêve."
  },

  Capricorn: {
    essence: "L'Expansion Structurée — Croître par la Discipline",
    
    expansionStyle: `Ton Jupiter en Capricorne — position traditionnellement considérée comme difficile (chute) — trouve sa croissance dans la discipline, la structure, et l'accomplissement à long terme. Ta fortune se construit par le travail, la patience, et la montée progressive vers le sommet.

Tu as une foi dans la valeur de l'effort, de la responsabilité, de la construction solide. Cette croyance pragmatique peut sembler austère aux rêveurs, mais elle produit des résultats que les châteaux en Espagne n'atteignent jamais.

Ton optimisme est réaliste — tu crois que le travail paie, que les structures bien construites durent, que la patience est récompensée.`,

    beliefSystem: `Tu crois en la valeur de la responsabilité, de l'accomplissement, du mérite prouvé. La philosophie du "qui sème récolte" te parle.

Ta spiritualité peut être traditionnelle ou pratique — ancrée dans des structures qui ont fait leurs preuves.`,

    luckAndOpportunity: `La chance vient à toi dans les domaines des affaires, de la politique, de l'administration, et partout où la compétence et la persévérance sont reconnues.

Le temps est ton allié — ta fortune grandit avec les années plutôt que par des coups de chance.`,

    growthPath: `Tu grandis en assumant des responsabilités, en construisant patiemment, en gagnant le respect par tes actes. Ton évolution passe par l'apprentissage de la joie dans le chemin, pas seulement dans le sommet.`,

    advice: "Ta chance est dans la construction — ne la gaspille pas en cherchant des raccourcis. Mais apprends aussi que la vie n'est pas seulement un projet à gérer. Permets-toi aussi la légèreté et le plaisir."
  },

  Aquarius: {
    essence: "L'Expansion Humanitaire — Croître par l'Innovation",
    
    expansionStyle: `Ton Jupiter en Verseau t'accorde la chance de l'innovateur. Tu trouves ta croissance dans l'originalité, les causes humanitaires, les connexions qui transcendent les frontières habituelles. Le futur et le collectif sont tes territoires d'expansion.

Tu as une foi dans le progrès, dans la capacité de l'humanité à s'améliorer, dans la valeur de la différence. Cette croyance peut sembler utopique aux cyniques, mais elle te pousse vers des innovations réelles.

Ton optimisme est progressiste — tu crois que demain peut être meilleur qu'aujourd'hui, que les changements sont possibles, que l'humanité évolue.`,

    beliefSystem: `Tu crois en la valeur de l'innovation, de la liberté, de l'égalité entre les êtres. La philosophie humaniste te parle.

Ta spiritualité peut être non conventionnelle — intéressée par les connexions cosmiques, les communautés spirituelles alternatives.`,

    luckAndOpportunity: `La chance vient à toi dans les domaines technologiques, humanitaires, communautaires, et tout ce qui implique l'innovation et le futur.

Les amitiés et les groupes peuvent être des sources d'expansion importantes.`,

    growthPath: `Tu grandis en contribuant au collectif, en innovant, en restant fidèle à tes valeurs de liberté et d'égalité. Ton évolution passe par l'apprentissage de la connexion individuelle — l'humanité abstraite est faite d'humains concrets.`,

    advice: "Ta chance est dans l'innovation — ne la gaspille pas en te conformant. Mais apprends aussi que les connexions individuelles sont aussi importantes que les causes globales."
  },

  Pisces: {
    essence: "L'Expansion Spirituelle — Croître par la Compassion",
    
    expansionStyle: `Ton Jupiter en Poissons — son second domicile — t'accorde une chance exceptionnelle dans les domaines spirituels et imaginatifs. Tu trouves ta croissance dans la compassion, l'art, la spiritualité, tout ce qui transcende les limites matérielles.

Tu as une foi profonde — en la bonté de l'univers, en la connexion entre tous les êtres, en quelque chose de plus grand que le visible. Cette foi peut sembler naïve aux matérialistes, mais elle t'ouvre à des dimensions qu'ils ne perçoivent pas.

Ton optimisme est spirituel — tu crois que l'amour est plus fort que la peur, que la compassion transforme, que nous sommes tous connectés.`,

    beliefSystem: `Tu crois en la valeur de la compassion, de la connexion spirituelle, de la beauté de l'âme. La philosophie de l'unité te parle.

Ta spiritualité est probablement développée et importante — que ce soit dans une tradition établie ou dans une connexion personnelle au divin.`,

    luckAndOpportunity: `La chance vient à toi dans les domaines artistiques, spirituels, de l'aide aux autres, et tout ce qui implique l'imagination et la compassion.

Ton intuition peut te guider vers des opportunités que la logique seule ne trouverait pas.`,

    growthPath: `Tu grandis en développant ta compassion, ta créativité, ta connexion spirituelle. Ton évolution passe par l'apprentissage de l'ancrage — ne pas te perdre dans les rêves au point d'oublier la réalité.`,

    advice: "Ta chance est dans la transcendance — ne la gaspille pas en restant cynique ou matérialiste. Mais apprends aussi que le spirituel doit s'incarner. Les rêves ont besoin de mains pour devenir réels."
  }
};

// ============================================
// SATURNE - Structure et Leçons de Vie
// ============================================

export const SATURN_IN_SIGNS_DETAILED: Record<ZodiacSign, {
  essence: string;
  lifeLessons: string;
  challengeAreas: string;
  maturityPath: string;
  careerKarma: string;
  advice: string;
}> = {

  Aries: {
    essence: "Le Défi de l'Action — Apprendre le Courage Mature",
    
    lifeLessons: `Ton Saturne en Bélier te demande d'apprendre le courage vrai — non pas l'impulsivité inconsciente, mais l'action délibérée face à la peur. Tu peux avoir eu des inhibitions autour de l'initiative, de l'affirmation de soi, de la prise de risque. Ces blocages sont là pour t'enseigner la valeur de l'action réfléchie.

Dans ta jeunesse, tu as peut-être été freiné dans tes élans, critiqué pour ton agressivité, ou au contraire forcé de grandir trop vite par des circonstances qui demandaient de l'action avant que tu sois prêt.

La leçon karmique est d'apprendre à agir avec maturité — ni la paralysie de la peur, ni l'impulsivité de l'inconscience, mais l'action sage qui sait quand foncer et quand attendre.`,

    challengeAreas: `Les défis peuvent apparaître dans les domaines où l'initiative et le leadership sont demandés. Tu peux te sentir bloqué quand il faut te lancer, prendre les devants, t'affirmer face à l'opposition.

La colère et l'agressivité peuvent être problématiques — soit réprimées au point de te rendre passif, soit explosives quand la pression devient insupportable.

Les débuts de projets ou de relations peuvent être particulièrement difficiles — cette peur du premier pas.`,

    maturityPath: `Avec le temps et le travail, tu développes un courage mature qui impressionne. Le leader que tu deviens n'est pas celui qui fonce aveuglément mais celui qui sait quand l'action est juste et agit avec détermination.

Autour de ton retour de Saturne (29 ans), ces leçons peuvent s'intégrer et tes blocages se transformer en sagesse de l'action.`,

    careerKarma: `Ta carrière peut demander que tu surmontes la peur de l'initiative, que tu apprennes à diriger sans dominer, que tu développes un courage professionnel qui ne dépend pas de l'approbation des autres.

Les rôles de leadership peuvent venir tard mais solidement — tu auras gagné le droit de diriger par le travail sur toi-même.`,

    advice: "Tes peurs autour de l'action sont là pour t'enseigner le vrai courage — celui qui connaît la peur et agit quand même. Chaque fois que tu surmontes l'hésitation pour agir, tu construis un muscle de courage qui ne te quittera plus."
  },

  Taurus: {
    essence: "Le Défi de la Valeur — Apprendre la Sécurité Intérieure",
    
    lifeLessons: `Ton Saturne en Taureau te demande d'apprendre que la vraie sécurité vient de l'intérieur, pas des possessions ou du compte en banque. Tu peux avoir vécu des restrictions matérielles, des peurs autour de l'argent, des insécurités sur ta propre valeur.

Ces expériences ne sont pas des punitions mais des enseignements : apprendre à distinguer entre les besoins réels et les attachements, entre la sécurité saine et l'accumulation anxieuse.

La leçon karmique est de développer un sens de ta propre valeur qui ne dépend pas de ce que tu possèdes, et une relation à l'argent qui est mature et non anxieuse.`,

    challengeAreas: `Les défis peuvent apparaître autour de l'argent et des possessions — périodes de restriction, peurs de manquer, ou au contraire attachement excessif au matériel comme substitut de sécurité émotionnelle.

L'estime de soi peut être fragile, trop liée à ce que tu as plutôt qu'à qui tu es.

Le corps et les plaisirs physiques peuvent être des terrains de difficulté — une relation compliquée avec la nourriture, le confort, la sensualité.`,

    maturityPath: `Avec le temps et le travail, tu développes une stabilité intérieure qui ne dépend pas des circonstances extérieures. Tu apprends à construire une sécurité réelle — matérielle ET intérieure.

Ton rapport à l'argent devient sage : ni avare ni gaspilleur, mais gardien conscient des ressources.`,

    careerKarma: `Ta carrière peut demander que tu surmontes les insécurités autour de ta valeur, que tu apprennes à demander ce que tu mérites, que tu construises patiemment une base financière solide.

Les domaines financiers, artistiques, ou liés aux ressources peuvent être ton terrain d'apprentissage et éventuellement de maîtrise.`,

    advice: "Tes peurs autour de la sécurité sont là pour t'enseigner que la vraie richesse est intérieure. Chaque fois que tu te sens suffisant indépendamment de ton compte en banque, tu touches à la vraie abondance."
  },

  Gemini: {
    essence: "Le Défi de la Communication — Apprendre la Parole Vraie",
    
    lifeLessons: `Ton Saturne en Gémeaux te demande d'apprendre la communication responsable et profonde. Tu peux avoir vécu des difficultés autour de l'expression, de l'apprentissage, des relations avec les frères et sœurs ou les voisins.

Ces défis t'enseignent la valeur des mots pesés, des idées structurées, de la communication qui construit plutôt que qui disperse.

La leçon karmique est de développer une pensée rigoureuse et une expression claire — pas le bavardage superficiel mais la parole qui compte.`,

    challengeAreas: `Les défis peuvent apparaître dans l'apprentissage — difficultés scolaires, anxiété autour des examens, sentiment de ne pas être "intelligent".

La communication peut être un terrain de peur — timidité, anxiété sociale, peur de ne pas trouver les mots ou de dire des bêtises.

Les relations avec les frères et sœurs ou les voisins proches peuvent être sources de leçons difficiles.`,

    maturityPath: `Avec le temps et le travail, tu développes une intelligence pratique et une expression maîtrisée. Les gens écoutent quand tu parles parce que tu as gagné le droit de parler par la réflexion.

Ton esprit, qui pouvait sembler lent ou anxieux jeune, devient un outil fiable et profond.`,

    careerKarma: `Ta carrière peut demander que tu surmontes les peurs de communication, que tu apprennes à structurer tes pensées, que tu développes une expertise réelle dans un domaine.

L'écriture, l'enseignement, ou tout domaine demandant une communication maîtrisée peuvent être ton terrain de croissance.`,

    advice: "Tes difficultés de communication sont là pour t'enseigner la parole qui compte. Chaque mot que tu prends le temps de choisir, chaque idée que tu structures avec soin, construit une voix qui sera écoutée."
  },

  Cancer: {
    essence: "Le Défi de l'Émotionnel — Apprendre la Sécurité Intérieure",
    
    lifeLessons: `Ton Saturne en Cancer — position traditionnellement considérée comme difficile (détriment) — te demande d'apprendre l'autonomie émotionnelle. Tu peux avoir vécu un manque de nourrissement, une enfance qui t'a demandé de grandir trop vite émotionnellement, des difficultés avec la figure maternelle.

Ces expériences t'enseignent à devenir ton propre parent, à te nourrir toi-même, à créer ta propre sécurité émotionnelle.

La leçon karmique est de développer une force intérieure qui peut à la fois recevoir et donner le soin — sans dépendance excessive ni fermeture protectrice.`,

    challengeAreas: `Les défis peuvent apparaître dans le domaine familial et domestique — relation difficile avec les parents, sentiment de ne pas avoir eu un vrai foyer, difficultés à créer ton propre foyer.

Les émotions peuvent être réprimées ou difficiles à exprimer. Tu peux avoir appris jeune que montrer tes besoins était dangereux ou inutile.

La vulnérabilité peut te sembler une faiblesse à éviter plutôt qu'une force à embrasser.`,

    maturityPath: `Avec le temps et le travail, tu développes une maturité émotionnelle profonde. Tu deviens capable de te nourrir toi-même ET de nourrir les autres — une figure parentale solide pour toi et pour ceux que tu aimes.

Ton foyer, que tu construis toi-même, devient une base de sécurité réelle.`,

    careerKarma: `Ta carrière peut demander que tu développes des compétences de soin et de nourrissement — dans les métiers de l'aide, de la famille, de l'immobilier, ou simplement en apportant une qualité émotionnelle mature à n'importe quel travail.`,

    advice: "Tes difficultés émotionnelles sont là pour t'enseigner que tu peux être ton propre refuge. Chaque fois que tu te donnes le soin que tu n'as pas reçu, tu guéris le passé et construis un avenir plus nourrissant."
  },

  Leo: {
    essence: "Le Défi de l'Expression — Apprendre la Confiance Vraie",
    
    lifeLessons: `Ton Saturne en Lion te demande d'apprendre la confiance en soi authentique — non pas basée sur l'admiration des autres mais sur la connaissance de ta propre valeur. Tu peux avoir vécu des expériences qui ont sapé ta confiance, des critiques sur ta créativité, des humiliations qui t'ont fait douter de ton droit de briller.

Ces expériences t'enseignent que la vraie confiance ne dépend pas de l'approbation externe — elle vient d'une acceptation profonde de qui tu es.

La leçon karmique est de développer un rayonnement qui n'a pas besoin d'audience pour briller, une créativité qui n'a pas besoin d'applaudissements pour s'exprimer.`,

    challengeAreas: `Les défis peuvent apparaître autour de l'expression créative — blocages artistiques, peur de montrer tes créations, sentiment que ce que tu fais n'est jamais assez bien.

La confiance peut être fragile, trop dépendante de ce que les autres pensent de toi. L'humiliation ou l'ignorance peuvent être particulièrement douloureuses.

Les relations avec les enfants ou les projets créatifs peuvent être des terrains de leçons difficiles.`,

    maturityPath: `Avec le temps et le travail, tu développes une confiance qui ne tremble pas — non pas l'arrogance mais la certitude tranquille de ta valeur. Ta créativité, longtemps réprimée, peut s'épanouir avec une maturité qui impressionne.

Tu apprends à briller pour la joie de briller, pas pour les applaudissements.`,

    careerKarma: `Ta carrière peut demander que tu surmontes les peurs d'expression, que tu apprennes à prendre ta place sans t'excuser, que tu développes une autorité naturelle basée sur la compétence et l'intégrité.`,

    advice: "Tes difficultés de confiance sont là pour t'enseigner que ta lumière n'a pas besoin de permission. Chaque fois que tu oses t'exprimer malgré la peur du jugement, tu libères une partie de toi qui attendait depuis longtemps."
  },

  Virgo: {
    essence: "Le Défi du Perfectionnisme — Apprendre l'Acceptation",
    
    lifeLessons: `Ton Saturne en Vierge te demande d'apprendre la différence entre l'excellence et le perfectionnisme destructeur. Tu peux avoir vécu des critiques constantes, une attention excessive aux défauts, une anxiété autour de "bien faire les choses".

Ces expériences t'enseignent que l'imperfection est humaine et que la vraie compétence inclut la compassion pour les limites.

La leçon karmique est de développer un discernement qui n'est pas cruel — envers toi-même comme envers les autres.`,

    challengeAreas: `Les défis peuvent apparaître autour du travail et du service — burnout, perfectionnisme paralysant, sentiment de ne jamais en faire assez.

La santé peut être un terrain de préoccupation — vraies difficultés ou anxiété hypocondriaque.

L'auto-critique peut être dévastatrice, te gardant prisonnier d'un standard impossible.`,

    maturityPath: `Avec le temps et le travail, tu développes une compétence réelle alliée à une compassion sage. Tu deviens quelqu'un sur qui on peut compter — non pas parce que tu es parfait mais parce que tu es fiable et humble.

Ton attention au détail, autrefois source d'anxiété, devient un don au service des autres.`,

    careerKarma: `Ta carrière peut demander que tu apprennes l'excellence sans perfectionnisme, le service sans martyrdom, la compétence sans auto-flagellation.

Les domaines de la santé, du service, de l'analyse peuvent être ton terrain de maîtrise mature.`,

    advice: "Ton perfectionnisme est là pour t'enseigner que la perfection est un voyage, pas une destination. Chaque fois que tu t'accordes la compassion que tu accordes aux autres, tu te rapproches de la vraie excellence."
  },

  Libra: {
    essence: "Le Défi Relationnel — Apprendre l'Équilibre Vrai",
    
    lifeLessons: `Ton Saturne en Balance — position d'exaltation — te demande d'apprendre les leçons des relations matures. Tu peux avoir vécu des difficultés relationnelles, des partenariats qui t'ont appris par la douleur, des leçons sur l'équilibre entre soi et l'autre.

Ces expériences t'enseignent la valeur de l'engagement conscient, du compromis vrai, et de l'harmonie qui n'exclut pas l'authenticité.

La leçon karmique est de développer des relations qui sont à la fois harmonieuses et vraies — ni sacrifice de soi, ni égocentrisme, mais équilibre.`,

    challengeAreas: `Les défis peuvent apparaître dans les partenariats — mariages difficiles, apprentissages douloureux sur la relation, sentiment de ne pas être traité équitablement.

Tu peux avoir tendance à éviter les relations de peur des leçons qu'elles apportent, ou au contraire à rester dans des relations déséquilibrées par peur de la solitude.

L'équité et la justice peuvent être des préoccupations importantes — tu sens profondément les injustices.`,

    maturityPath: `Avec le temps et le travail, tu développes une sagesse relationnelle remarquable. Tu comprends ce qui fait fonctionner les partenariats, tu sais créer l'harmonie sans te perdre, tu deviens un conseiller naturel pour les questions de couple.

Tes relations, commencées avec difficulté, peuvent devenir des modèles de partenariat mature.`,

    careerKarma: `Ta carrière peut demander que tu développes des compétences relationnelles et de négociation. Le droit, la médiation, le conseil de couple, ou tout domaine demandant un sens aigu de l'équité peuvent être ton terrain.`,

    advice: "Tes difficultés relationnelles sont là pour t'enseigner le vrai partenariat. Chaque leçon apprise dans la relation te rapproche de l'harmonie authentique que tu cherches."
  },

  Scorpio: {
    essence: "Le Défi de la Transformation — Apprendre le Pouvoir Sage",
    
    lifeLessons: `Ton Saturne en Scorpion te demande d'apprendre le vrai pouvoir — non pas le contrôle anxieux mais la force qui vient de l'acceptation de la vulnérabilité. Tu peux avoir vécu des expériences intenses — pertes, crises, confrontations avec les aspects sombres de la vie.

Ces expériences t'enseignent que la vraie puissance vient de la capacité à traverser la mort symbolique et à renaître.

La leçon karmique est de développer une relation saine avec le pouvoir, le contrôle, et la transformation — ni fuite, ni obsession, mais maîtrise sage.`,

    challengeAreas: `Les défis peuvent apparaître autour du pouvoir et du contrôle — soit une tendance à vouloir tout contrôler par peur, soit une difficulté à assumer ton propre pouvoir.

Les domaines de la sexualité, de l'argent partagé, de l'héritage, des ressources des autres peuvent être sources de leçons difficiles.

Tu peux avoir une peur profonde de la perte de contrôle ou de l'abandon.`,

    maturityPath: `Avec le temps et le travail, tu développes une force intérieure qui impressionne. Tu as traversé des profondeurs que d'autres évitent, et tu en ressors avec une sagesse et une puissance authentiques.

Tu deviens quelqu'un capable de naviguer les crises — pour toi et pour guider les autres.`,

    careerKarma: `Ta carrière peut demander que tu développes une maîtrise des ressources, de la transformation, des processus de mort et renaissance. La psychologie, la finance, la recherche, ou tout domaine demandant de regarder ce que d'autres évitent peuvent être ton terrain.`,

    advice: "Tes défis avec le pouvoir sont là pour t'enseigner la vraie force — celle qui n'a pas besoin de contrôler parce qu'elle fait confiance au processus. Chaque fois que tu lâches prise sans t'effondrer, tu touches ta vraie puissance."
  },

  Sagittarius: {
    essence: "Le Défi du Sens — Apprendre la Foi Mature",
    
    lifeLessons: `Ton Saturne en Sagittaire te demande d'apprendre une foi qui a été testée — non pas l'optimisme naïf mais la confiance qui a traversé le doute. Tu peux avoir vécu des expériences qui ont challengé tes croyances, des déceptions qui ont mis à l'épreuve ton optimisme.

Ces expériences t'enseignent à développer une philosophie de vie qui est vraiment la tienne, pas un système hérité ou un optimisme de façade.

La leçon karmique est de développer une vision du monde qui peut soutenir le regard de la réalité — ni déni, ni cynisme, mais sagesse.`,

    challengeAreas: `Les défis peuvent apparaître autour de l'éducation supérieure, des voyages, de la religion, ou de la quête de sens — obstacles à l'expansion, déceptions dans la recherche de vérité.

Tu peux avoir été confronté au dogmatisme — le tien ou celui des autres — et appris les limites des certitudes.

L'optimisme naturel du Sagittaire peut être tempéré par des expériences qui exigent un réalisme plus mature.`,

    maturityPath: `Avec le temps et le travail, tu développes une sagesse qui a été gagnée, pas héritée. Tes croyances ont été testées au feu du doute et en ressortent plus solides.

Tu deviens un enseignant ou un guide naturel — non pas parce que tu as toutes les réponses mais parce que tu as appris à vivre avec les questions.`,

    careerKarma: `Ta carrière peut demander que tu développes une expertise réelle, pas seulement des enthousiasmes. L'éducation, l'édition, le droit, ou tout domaine demandant une vision large ET une compétence solide peuvent être ton terrain.`,

    advice: "Tes défis de foi sont là pour t'enseigner que la vraie sagesse embrasse le doute. Chaque question que tu explores honnêtement te rapproche d'une vérité plus profonde que les réponses faciles."
  },

  Capricorn: {
    essence: "Le Défi de l'Accomplissement — Apprendre l'Autorité Vraie",
    
    lifeLessons: `Ton Saturne en Capricorne — son domicile naturel — est particulièrement puissant. Tu es ici pour apprendre les leçons de la responsabilité, de l'autorité, de l'accomplissement. Ces leçons peuvent être intenses mais elles te préparent à une vraie maîtrise.

Tu peux avoir eu des expériences précoces de responsabilité, une relation complexe avec l'autorité (parentale ou autre), une pression pour réussir.

La leçon karmique est de développer une autorité qui est gagnée par l'intégrité, pas imposée par le pouvoir — et de réussir d'une façon qui honore tes valeurs.`,

    challengeAreas: `Les défis peuvent apparaître dans la carrière et la vie publique — obstacles à l'avancement, responsabilités lourdes, pression constante pour performer.

La relation avec le père ou les figures d'autorité peut être un terrain de leçons importantes.

Tu peux avoir tendance au workaholisme ou au contraire à la paralysie face à l'ampleur de ce qui semble attendu de toi.`,

    maturityPath: `Avec le temps et le travail, tu développes une autorité naturelle qui vient de la compétence et de l'intégrité. Les gens te respectent non parce que tu as un titre mais parce que tu as fait tes preuves.

Ta carrière, qui peut avoir eu des débuts difficiles, atteint souvent son apogée dans la maturité.`,

    careerKarma: `Ta carrière EST ton terrain karmique principal. Tu es ici pour accomplir quelque chose de significatif — non pas pour l'ego mais pour la contribution réelle.

Le management, la politique, l'administration, ou tout domaine demandant responsabilité et structure peuvent être ton terrain.`,

    advice: "Tes défis d'accomplissement sont là pour t'enseigner que le vrai succès est intègre. Chaque responsabilité que tu assumes avec conscience te rapproche de l'autorité naturelle qui est ton potentiel."
  },

  Aquarius: {
    essence: "Le Défi de l'Individualité — Apprendre la Liberté Responsable",
    
    lifeLessons: `Ton Saturne en Verseau te demande d'apprendre la différence entre la vraie originalité et la rébellion réactive. Tu peux avoir eu des expériences qui t'ont fait sentir différent, exclu, ou en conflit avec les normes sociales.

Ces expériences t'enseignent que la vraie liberté n'est pas contre quelque chose mais pour quelque chose — une expression authentique de qui tu es.

La leçon karmique est de développer une individualité qui peut exister au sein de la société, pas contre elle — contribuer de façon unique sans s'aliéner.`,

    challengeAreas: `Les défis peuvent apparaître autour de l'appartenance sociale — sentiment d'être un outsider, difficultés avec les groupes, tension entre conformité et authenticité.

Tu peux avoir des relations compliquées avec l'amitié — soit trop de distance, soit trop de dépendance aux groupes.

L'innovation et l'originalité peuvent être des terrains de peur — oser être différent tout en restant connecté.`,

    maturityPath: `Avec le temps et le travail, tu développes une capacité à être authentiquement toi-même tout en contribuant à la communauté. Tu n'as plus besoin de te rebeller parce que tu es en paix avec qui tu es.

Tu deviens souvent quelqu'un qui aide les autres à être authentiques — un modèle d'individualité mature.`,

    careerKarma: `Ta carrière peut demander que tu apprennes à innover dans les structures existantes, à être original de façon constructive. La technologie, le social, tout domaine demandant de la vision pour le futur peuvent être ton terrain.`,

    advice: "Ton sentiment de différence est là pour t'enseigner que l'originalité vraie n'a pas besoin de s'opposer. Chaque fois que tu exprimes qui tu es vraiment sans avoir besoin de rejeter les autres, tu touches ta vraie liberté."
  },

  Pisces: {
    essence: "Le Défi de la Transcendance — Apprendre la Spiritualité Incarnée",
    
    lifeLessons: `Ton Saturne en Poissons te demande d'apprendre à incarner le spirituel dans le concret. Tu peux avoir eu des expériences qui t'ont confronté aux limites du matériel, aux réalités de la souffrance, à la difficulté de vivre dans un monde dense quand ton âme aspire à la transcendance.

Ces expériences t'enseignent que la vraie spiritualité ne fuit pas le monde mais l'embrasse avec compassion.

La leçon karmique est de développer une connexion spirituelle qui n'est pas une fuite mais une présence — être dans le monde sans être du monde.`,

    challengeAreas: `Les défis peuvent apparaître autour de l'évasion et de l'ancrage — tendance à fuir dans les rêves, les substances, ou les mondes imaginaires quand la réalité est trop dure.

La confusion sur les limites — les tiennes et celles des autres — peut créer des difficultés. Tu peux absorber la souffrance des autres ou te perdre dans le chaos.

La spiritualité peut être un terrain d'illusions ou de déceptions si tu cherches des échappées plutôt que l'éveil.`,

    maturityPath: `Avec le temps et le travail, tu développes une spiritualité incarnée qui peut être présente dans le chaos du monde. Tu deviens un phare — quelqu'un qui a trouvé le divin non en fuyant la matière mais en la transcendant de l'intérieur.

Ta compassion, tempérée par les leçons de Saturne, devient sagesse et aide concrète.`,

    careerKarma: `Ta carrière peut demander que tu apprennes à rendre service de façon concrète, à incarner tes inspirations. Les domaines de l'aide, de l'art, de la spiritualité peuvent être ton terrain — mais avec les pieds sur terre.`,

    advice: "Ton désir de transcendance est là pour t'enseigner que le divin est aussi ici et maintenant. Chaque fois que tu restes présent avec ce qui est difficile plutôt que de fuir, tu touches la vraie spiritualité."
  }
};
