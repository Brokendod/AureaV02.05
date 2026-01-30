// ============================================
// AUREA - INTERPRÉTATIONS PLANÈTES PROFESSIONNELLES
// ============================================
// Vénus, Mars, Jupiter, Saturne, Uranus, Neptune, Pluton
// ============================================

import { ZodiacSign } from './astro';

// ========== VÉNUS ==========
export const VENUS_IN_SIGNS: Record<ZodiacSign, { title: string; detailed: string; }> = {
  Aries: {
    title: "L'Amour Conquérant",
    detailed: `Vénus en Bélier te donne un style amoureux direct, passionné et impétueux. Tu n'attends pas que l'amour vienne à toi — tu vas le chercher. La phase de conquête est ce qui t'excite le plus : la poursuite, l'incertitude, le frisson de ne pas savoir si tu vas "gagner". Une fois la conquête faite, tu as besoin que la relation reste dynamique pour maintenir ton intérêt.

Tu aimes avec intensité — quand tu veux quelqu'un, c'est avec tout ton être. Les disputes peuvent être intenses mais courtes ; tu ne gardes pas rancune et tu préfères une bonne explosion suivie d'une réconciliation passionnée. Tu as besoin d'un partenaire qui peut tenir tête, qui a sa propre force, qui n'est pas facilement acquis. L'indépendance reste importante même en couple.`
  },
  Taurus: {
    title: "L'Amour Sensuel",
    detailed: `Vénus en Taureau — son domicile — te donne un style amoureux ancré dans les sens et la fidélité. Tu aimes avec tout ton corps, pas seulement ton cœur. Le toucher, le goût, l'odeur de ton partenaire sont centraux dans ton expérience amoureuse. Tu ne tombes pas amoureux facilement, mais une fois engagé, tu es là pour le long terme.

Tu exprimes ton amour de façon tangible — cadeaux choisis avec soin, repas préparés, présence physique constante. Tu veux construire quelque chose de beau avec ton partenaire : un foyer agréable, des rituels partagés. Le défi est la possessivité — quand tu aimes, tu veux garder, et tu peux avoir du mal avec les partenaires trop indépendants.`
  },
  Gemini: {
    title: "L'Amour Intellectuel",
    detailed: `Vénus en Gémeaux te donne un style amoureux basé sur la connexion mentale. L'attraction commence par l'esprit — si quelqu'un ne peut pas maintenir une conversation intéressante, l'attirance physique ne tiendra pas. Tu as besoin de variété et de stimulation : la routine tue ton intérêt, la nouveauté le ravive.

Le flirt est ton art naturel. Tu séduis par les mots, le suspense, l'esprit. Tu veux un partenaire qui est d'abord ton meilleur ami — quelqu'un avec qui partager des aventures intellectuelles et des rires. L'engagement profond peut être un défi car tu changes toi-même constamment. Tu as besoin de liberté de mouvement et de pensée dans tes relations.`
  },
  Cancer: {
    title: "L'Amour Nourricier",
    detailed: `Vénus en Cancer te donne un style amoureux profondément nourricier et protecteur. Tu aimes en créant un cocon de sécurité émotionnelle, en prenant soin, en anticipant les besoins de ton partenaire avant même qu'il les exprime. Tu te donnes entièrement une fois que tu fais confiance — mais cette confiance est difficile à gagner.

La création d'un foyer est centrale dans ta vision de l'amour. Tu veux construire une maison, une famille, des rituels partagés. Tes humeurs affectent ta vie amoureuse : quand tu te sens en sécurité, tu es généreux ; quand tu te sens menacé, tu peux te replier. Le passé est toujours présent dans ton amour — les patterns familiaux colorent tes relations actuelles.`
  },
  Leo: {
    title: "L'Amour Royal",
    detailed: `Vénus en Lion te donne un style amoureux grandiose, généreux et démonstratif. Quand tu aimes, c'est toute une production — les grandes déclarations, les gestes romantiques spectaculaires. Tu veux que ton partenaire se sente comme la personne la plus spéciale du monde, et tu attends le même traitement en retour.

L'admiration est ton carburant amoureux. Tu as besoin que ton partenaire te trouve beau/belle, te désire visiblement, te célèbre. Un partenaire qui te prend pour acquis perdra ton intérêt ; un partenaire qui te traite comme royauté aura ta loyauté éternelle. Tu es fier en amour — les humiliations publiques sont impardonnables.`
  },
  Virgo: {
    title: "L'Amour Attentionné",
    detailed: `Vénus en Vierge te donne un style amoureux discret mais profondément attentionné. Tu montres ton amour par ce que tu fais : préparer un repas, anticiper un besoin, remarquer un détail que personne d'autre ne remarque. Tu as des standards élevés et tu ne te donnes pas à n'importe qui.

Tu peux exprimer la critique envers ceux que tu aimes — non par méchanceté, mais parce que tu vois leur potentiel. Cette tendance peut être utile ou blessante selon la réception. Tu es réservé dans l'intimité physique au début, mais une fois en confiance, ta sensualité est attentive et généreuse. Apprendre à accepter l'imperfection en amour est ton chemin de croissance.`
  },
  Libra: {
    title: "L'Amour Harmonieux",
    detailed: `Vénus en Balance — son domicile — te rend naturellement orienté vers le couple et l'harmonie. Tu t'épanouis dans le "nous" ; tu es fait pour être en relation. Tu cherches l'équilibre : donner et recevoir, être ensemble et avoir son espace, parler et écouter.

L'esthétique et le romantisme sont essentiels. Tu apprécies les beaux gestes, les environnements élégants, la grâce dans les interactions. Tu évites le conflit, parfois jusqu'à l'excès, préférant la paix à l'authenticité. Le défi est de maintenir ton identité propre à l'intérieur de la relation sans te perdre dans l'autre.`
  },
  Scorpio: {
    title: "L'Amour Intense",
    detailed: `Vénus en Scorpion te donne un style amoureux d'une intensité qui peut être magnifique ou dévastatrice. Tu ne fais pas les choses à moitié — quand tu te donnes, c'est totalement, sans réserve. Tu cherches la fusion complète, pas simplement être ensemble mais se fondre l'un dans l'autre.

La confiance est tout pour toi. Elle prend du temps à gagner et elle est presque impossible à regagner si elle est perdue. La jalousie et la possessivité sont tes défis — quand tu aimes, tu veux posséder complètement. La sexualité est centrale, pas simplement comme plaisir mais comme voie de transformation et de pouvoir partagé.`
  },
  Sagittarius: {
    title: "L'Amour Aventurier",
    detailed: `Vénus en Sagittaire te donne un style amoureux basé sur la liberté et l'aventure. Tu cherches un compagnon de voyage — quelqu'un avec qui explorer le monde, les idées, les possibilités. L'étouffement te fait fuir ; la confiance et l'espace te permettent de rester fidèle.

L'optimisme colore ton amour. Tu crois que les problèmes peuvent être surmontés, que l'amour peut survivre aux difficultés. L'honnêteté est ta valeur centrale — tu dis ce que tu penses et tu attends la même franchise. Tu peux avoir du mal avec l'engagement formel, non par manque de sincérité mais parce que les structures te semblent limiter quelque chose qui devrait être libre.`
  },
  Capricorn: {
    title: "L'Amour Construit",
    detailed: `Vénus en Capricorne te donne un style amoureux sérieux, orienté vers le long terme. Tu ne perds pas de temps avec les aventures sans avenir ; tu cherches quelqu'un avec qui bâtir quelque chose de durable. Tu es lent à t'engager mais inébranlable une fois engagé.

Tu montres ton amour par des actes concrets : assurer la sécurité financière, construire un futur, être fiable. Le statut et l'ambition peuvent jouer un rôle dans tes choix. Tu peux avoir du mal à exprimer tes émotions — derrière la façade de contrôle, il y a un cœur qui aime profondément mais qui a peur de le montrer.`
  },
  Aquarius: {
    title: "L'Amour Libre",
    detailed: `Vénus en Verseau te donne un style amoureux non conventionnel. Tu ne cherches pas la relation "normale" ; tu veux quelque chose d'unique qui correspond à qui tu es vraiment. L'amitié est le fondement : tu veux d'abord être ami avec ton partenaire, une connexion intellectuelle avant l'attraction romantique.

Tu as besoin d'espace et d'indépendance. Tu peux aimer profondément tout en ayant besoin de temps seul et de vie propre. Les conventions amoureuses peuvent ne pas t'intéresser — tu veux définir ta relation selon tes propres termes. Tu peux sembler émotionnellement distant, même quand tu aimes, car l'expression émotionnelle n'est pas ton fort.`
  },
  Pisces: {
    title: "L'Amour Transcendant",
    detailed: `Vénus en Poissons — son exaltation — te donne un amour d'une beauté et d'une profondeur rares. Tu aimes sans conditions, sans limites, avec une compassion quasi spirituelle. Tu vois le meilleur en ceux que tu aimes, parfois au point d'ignorer leurs défauts réels.

Tu te donnes complètement, parfois jusqu'à te perdre. La romance et le rêve sont essentiels — tu veux de la magie, des moments qui transcendent l'ordinaire. Tu peux attirer les personnes qui ont besoin d'être sauvées, et tu veux les sauver. Apprendre à aimer sans perdre tes propres besoins est crucial pour ton équilibre.`
  }
};

// ========== MARS ==========
export const MARS_IN_SIGNS: Record<ZodiacSign, { title: string; detailed: string; }> = {
  Aries: {
    title: "Le Guerrier Pur",
    detailed: `Mars en Bélier — son domicile — te donne une énergie d'action directe et sans détour. Quand tu veux quelque chose, tu y vas. Pas de stratégie élaborée, pas de manipulation — juste l'élan pur de la volonté qui se met en mouvement. Tu es le premier à agir dans les situations de crise.

Ta colère est vive et explosive, mais brève. Tu t'enflammes rapidement puis tu passes à autre chose. Tu ne comprends pas ceux qui ruminent leur ressentiment — pour toi, une fois que c'est sorti, c'est fini. En compétition, tu veux gagner, mais l'honneur compte : tu préfères une défaite noble à une victoire malhonnête. Tu as besoin de défis constants pour canaliser ton énergie.`
  },
  Taurus: {
    title: "La Force Tranquille",
    detailed: `Mars en Taureau te donne une force lente mais implacable. Tu n'agis pas sur l'impulsion — tu prends ton temps pour décider, mais une fois lancé, rien ne peut t'arrêter. Tu es le signe de l'endurance : tu continues longtemps après que les autres ont abandonné.

Ta colère est lente à monter mais dangereuse une fois éveillée. Tu peux supporter beaucoup, encaisser les provocations, mais quand tu exploses finalement, c'est dévastateur. Tu canalises ton énergie vers la construction de choses durables — ta maison, ta carrière, ta sécurité financière. Tu es motivé par le désir de confort et de stabilité.`
  },
  Gemini: {
    title: "Le Stratège Agile",
    detailed: `Mars en Gémeaux te donne une énergie mentale plutôt que physique. Tu agis par les mots, les idées, la communication. Tu préfères convaincre plutôt que forcer, débattre plutôt que combattre. Ton arme est ton esprit, et tu sais l'utiliser.

Tu peux mener plusieurs batailles à la fois, jonglant entre projets et objectifs avec une agilité qui laisse les autres épuisés. Ta colère s'exprime verbalement — sarcasme, critiques acérées, arguments qui déconstruisent l'adversaire. Le danger est la dispersion : tu peux commencer beaucoup de choses sans en finir aucune.`
  },
  Cancer: {
    title: "Le Protecteur",
    detailed: `Mars en Cancer te donne une énergie protectrice et indirecte. Tu n'attaques pas de front — tu défends, tu protèges, tu manœuvres. Ton courage s'éveille pour ceux que tu aimes ; pour toi-même, tu peux être plus passif.

Ta colère est liée à tes émotions et peut être passive-agressive. Tu bouderas, tu te replieras, tu lanceras des piques indirectes plutôt que d'affronter directement. Quand quelqu'un menace ta famille ou ton foyer, par contre, tu deviens féroce. Tu es motivé par le besoin de sécurité et d'appartenance.`
  },
  Leo: {
    title: "Le Champion",
    detailed: `Mars en Lion te donne une énergie théâtrale et courageuse. Tu ne fais rien discrètement — tes actions sont des performances, tes batailles des épopées. Tu veux gagner, oui, mais avec panache, avec honneur, d'une façon qui mérite d'être racontée.

Ta fierté est impliquée dans chaque combat. Tu ne supportes pas l'humiliation ou le manque de respect. Ta colère est royale — impressionnante mais souvent brève. Tu es généreux même dans la compétition : tu veux des adversaires dignes, pas des victimes. Tu es motivé par le désir de briller et d'être reconnu.`
  },
  Virgo: {
    title: "Le Perfectionniste",
    detailed: `Mars en Vierge te donne une énergie précise et méthodique. Tu ne gaspilles pas d'effort — chaque action est calculée, efficace, orientée vers un résultat concret. Tu excelles dans les tâches qui demandent de l'attention au détail et de la persévérance.

Ta colère se manifeste par la critique et l'irritabilité. Tu peux devenir pointilleux, remarquant chaque défaut, chaque erreur. Tu préfères améliorer les choses plutôt que les détruire — ton énergie se canalise vers le perfectionnement. Tu es motivé par le désir de compétence et d'utilité.`
  },
  Libra: {
    title: "Le Diplomate",
    detailed: `Mars en Balance — son détriment — te donne une énergie qui cherche l'équilibre et l'harmonie. Tu préfères la négociation à la confrontation, le compromis à la victoire totale. L'agressivité directe te met mal à l'aise.

Tu peux avoir du mal à te battre pour toi-même, alors que tu es capable de te battre pour les autres ou pour la justice. Ta colère est souvent réprimée ou exprimée de façon passive-agressive. Quand tu te décides finalement à l'action, tu essaies d'être fair et équilibré. Tu es motivé par le désir de paix et d'équité.`
  },
  Scorpio: {
    title: "Le Stratège des Ombres",
    detailed: `Mars en Scorpion — son domicile traditionnel — te donne une énergie intense, stratégique et implacable. Tu ne montres pas ta force — tu la gardes en réserve jusqu'au moment décisif. Quand tu frappes, c'est avec une précision chirurgicale.

Tu es capable d'une volonté extraordinaire. Quand tu veux quelque chose, tu mobilises toutes tes ressources — patience, stratégie, endurance — pour l'obtenir. Ta colère est froide et durable ; tu ne pardonnes pas facilement les offenses. Tu es motivé par le pouvoir, le contrôle, et la transformation.`
  },
  Sagittarius: {
    title: "L'Aventurier",
    detailed: `Mars en Sagittaire te donne une énergie enthousiaste et expansive. Tu agis avec foi et optimisme, croyant que les choses vont s'arranger. Tu prends des risques que d'autres n'oseraient pas, confiant dans ta bonne étoile.

Tu t'ennuies vite et tu as besoin de nouveaux défis constants. Ta colère est explosive mais de courte durée — tu préfères avancer plutôt que ruminer. Tu peux être dogmatique dans tes convictions, prêt à te battre pour tes croyances. Tu es motivé par la quête de sens, d'aventure et de liberté.`
  },
  Capricorn: {
    title: "L'Ambitieux",
    detailed: `Mars en Capricorne — son exaltation — te donne une énergie disciplinée et stratégique. Tu ne gaspilles pas d'effort dans des batailles inutiles ; tu gardes tes forces pour les combats qui comptent. Tu joues le long jeu, sachant que le succès vient à ceux qui persistent.

Tu as un contrôle remarquable sur tes impulsions. Tu peux attendre, planifier, endurer des retards sans perdre de vue ton objectif. Ta colère est froide et contrôlée — tu ne t'emportes pas, tu planifies ta réponse. Tu es motivé par l'ambition, le succès, et le désir de construire quelque chose qui dure.`
  },
  Aquarius: {
    title: "Le Révolutionnaire",
    detailed: `Mars en Verseau te donne une énergie non conventionnelle et orientée vers le collectif. Tu te bats pour des causes, des idées, des changements systémiques plutôt que pour des gains personnels. Tu peux être détaché de tes propres désirs, agissant pour le bien commun.

Tu utilises la stratégie et l'intellect plutôt que la force brute. Ta colère est froide et peut s'exprimer par la rébellion contre les systèmes injustes. Tu peux être imprévisible dans tes actions, surprenant tes adversaires par des tactiques non conventionnelles. Tu es motivé par le progrès, la liberté, et la réforme.`
  },
  Pisces: {
    title: "Le Mystique",
    detailed: `Mars en Poissons te donne une énergie subtile et indirecte. Tu n'attaques pas de front — tu contournes, tu adaptes, tu trouves le chemin de moindre résistance. Tu es capable de sacrifice pour des causes qui te dépassent.

Tu peux avoir du mal à te battre pour toi-même, manquant parfois de l'agressivité nécessaire. Ta colère est souvent tournée vers l'intérieur ou exprimée de façon passive. Tu es plus fort quand tu agis pour les autres ou pour une cause spirituelle. Tu es motivé par la compassion, l'inspiration, et le désir de transcendance.`
  }
};

// ========== JUPITER ==========
export const JUPITER_IN_SIGNS: Record<ZodiacSign, { title: string; detailed: string; }> = {
  Aries: {
    title: "L'Expansion Pionnière",
    detailed: `Jupiter en Bélier t'apporte la chance par l'initiative et le courage. Tu grandis en osant, en étant le premier, en prenant des risques que d'autres n'osent pas. Ta confiance en toi-même est ton plus grand atout — quand tu crois en quelque chose, les portes s'ouvrent.

L'univers te récompense quand tu agis avec audace et authenticité. Les opportunités viennent quand tu te lances, pas quand tu attends. Attention à l'excès de confiance qui pourrait t'amener à surestimer tes capacités ou à négliger les détails.`
  },
  Taurus: {
    title: "L'Expansion Matérielle",
    detailed: `Jupiter en Taureau t'apporte la chance dans les domaines matériels — l'argent, les possessions, les ressources. Tu as un don naturel pour attirer l'abondance et la faire fructifier. Ta croissance vient par la patience et la construction progressive.

L'univers te récompense quand tu investis dans la qualité, quand tu construis pour le long terme, quand tu apprécies ce que tu as. Les opportunités viennent dans les domaines tangibles : immobilier, finance, art. Attention à la tendance à l'excès de confort ou à l'accumulation pour elle-même.`
  },
  Gemini: {
    title: "L'Expansion Intellectuelle",
    detailed: `Jupiter en Gémeaux t'apporte la chance par la communication et les connexions. Tu grandis en apprenant, en échangeant, en connectant des gens et des idées. Ta curiosité est ton plus grand atout — elle t'ouvre des portes que d'autres ne voient même pas.

L'univers te récompense quand tu partages tes connaissances, quand tu fais des présentations, quand tu résautes. Les opportunités viennent par les mots, les médias, l'éducation. Attention à la dispersion qui pourrait t'empêcher d'approfondir suffisamment.`
  },
  Cancer: {
    title: "L'Expansion Nourricière",
    detailed: `Jupiter en Cancer — son exaltation — t'apporte la chance par la famille, le foyer, et le soin. Tu grandis en créant des espaces de sécurité, en nourrissant les autres, en honorant tes racines. Ton intuition est ton plus grand atout.

L'univers te récompense quand tu prends soin de ta tribu, quand tu crées du confort pour les autres, quand tu fais confiance à tes instincts. Les opportunités viennent par la famille, l'immobilier, tout ce qui concerne le "foyer". Attention à l'excès de protection ou au repli sur le connu.`
  },
  Leo: {
    title: "L'Expansion Créative",
    detailed: `Jupiter en Lion t'apporte la chance par la créativité et l'expression de soi. Tu grandis en brillant, en créant, en inspirant. Ta générosité et ton enthousiasme sont tes plus grands atouts — ils attirent les gens et les opportunités.

L'univers te récompense quand tu exprimes ton unicité, quand tu prends des risques créatifs, quand tu partages ta joie. Les opportunités viennent par les arts, le divertissement, les enfants, tout ce qui te permet de briller. Attention à l'excès d'ego ou au besoin excessif de reconnaissance.`
  },
  Virgo: {
    title: "L'Expansion par le Service",
    detailed: `Jupiter en Vierge — son détriment — t'apporte la chance par le service et l'amélioration des choses. Tu grandis en résolvant des problèmes, en aidant les autres, en perfectionnant les systèmes. Ton attention aux détails est ton atout.

L'univers te récompense quand tu te rends utile, quand tu améliores les processus, quand tu prends soin de ta santé et de celle des autres. Les opportunités viennent par le travail, la santé, le service. Attention au perfectionnisme excessif qui pourrait limiter ta capacité à voir les grandes possibilités.`
  },
  Libra: {
    title: "L'Expansion Relationnelle",
    detailed: `Jupiter en Balance t'apporte la chance par les relations et les partenariats. Tu grandis en collaborant, en négociant, en créant de l'harmonie. Ton sens de l'équité et de la beauté sont tes plus grands atouts.

L'univers te récompense quand tu crées des partenariats, quand tu apportes de l'équilibre, quand tu embellis le monde. Les opportunités viennent par le mariage, les associations, le droit, les arts. Attention à l'indécision ou à la dépendance excessive aux autres pour ta croissance.`
  },
  Scorpio: {
    title: "L'Expansion Transformatrice",
    detailed: `Jupiter en Scorpion t'apporte la chance par la transformation et la profondeur. Tu grandis en traversant les crises, en touchant le pouvoir, en explorant ce qui est caché. Ton courage psychologique est ton plus grand atout.

L'univers te récompense quand tu plonges dans les profondeurs, quand tu aides les autres dans leurs transformations, quand tu gères les ressources partagées. Les opportunités viennent par les héritages, les investissements, la psychologie, tout ce qui est "tabou". Attention à l'obsession ou à la manipulation.`
  },
  Sagittarius: {
    title: "L'Expansion Philosophique",
    detailed: `Jupiter en Sagittaire — son domicile — t'apporte une chance naturelle et expansive. Tu grandis en explorant, en voyageant, en philosophant. Ton optimisme et ta foi en la vie sont tes plus grands atouts — ils attirent les opportunités.

L'univers te récompense quand tu prends des risques basés sur ta vision, quand tu voyages (physiquement ou mentalement), quand tu enseignes ce que tu as appris. Les opportunités viennent par l'étranger, l'éducation supérieure, la publication. Attention à l'excès de confiance ou aux promesses impossibles à tenir.`
  },
  Capricorn: {
    title: "L'Expansion Structurée",
    detailed: `Jupiter en Capricorne — sa chute — t'apporte la chance par la discipline et la structure. Tu grandis en construisant patiemment, en gravissant les échelons, en gagnant le respect. Ta persévérance est ton plus grand atout.

L'univers te récompense quand tu travailles dur vers des objectifs à long terme, quand tu assumes des responsabilités, quand tu construis des choses durables. Les opportunités viennent par la carrière, les institutions, l'autorité. Attention à limiter ta vision à ce qui est "réaliste" au détriment des possibilités plus grandes.`
  },
  Aquarius: {
    title: "L'Expansion Humanitaire",
    detailed: `Jupiter en Verseau t'apporte la chance par l'innovation et le collectif. Tu grandis en étant différent, en rejoignant des causes, en pensant au futur. Ton originalité et ton sens de la communauté sont tes plus grands atouts.

L'univers te récompense quand tu innoves, quand tu travailles pour le bien commun, quand tu oses être toi-même. Les opportunités viennent par la technologie, les groupes, les réformes sociales. Attention au détachement excessif ou à l'idéalisme qui ignore les réalités humaines.`
  },
  Pisces: {
    title: "L'Expansion Spirituelle",
    detailed: `Jupiter en Poissons — son domicile traditionnel — t'apporte la chance par la compassion et la spiritualité. Tu grandis en aidant les autres, en développant ta vie intérieure, en faisant confiance à l'invisible. Ton intuition et ta foi sont tes plus grands atouts.

L'univers te récompense quand tu suis ton intuition, quand tu pratiques la compassion, quand tu te connectes au transcendant. Les opportunités viennent par les arts, la spiritualité, les institutions de soin. Attention à la naïveté ou à la fuite dans les rêves.`
  }
};

// ========== SATURNE ==========
export const SATURN_IN_SIGNS: Record<ZodiacSign, { title: string; detailed: string; }> = {
  Aries: {
    title: "La Discipline de l'Initiative",
    detailed: `Saturne en Bélier te demande d'apprendre la patience dans l'action. Tu peux avoir des doutes sur ta capacité à te lancer, à t'affirmer, à prendre les devants. La leçon est de développer un courage mature — pas impulsif mais réfléchi, pas agressif mais assertif.

Tes défis viennent quand tu agis trop vite ou quand tu n'agis pas du tout par peur. La maturité vient quand tu apprends à équilibrer l'initiative avec la responsabilité, l'audace avec la prudence. Le succès arrive tard mais il est durable — tu deviens un leader respecté.`
  },
  Taurus: {
    title: "La Discipline des Ressources",
    detailed: `Saturne en Taureau te demande d'apprendre la responsabilité avec les ressources — l'argent, les possessions, les talents. Tu peux avoir des craintes autour de la sécurité matérielle ou des limitations dans ce domaine. La leçon est de construire la vraie valeur par le travail patient.

Tes défis viennent de l'insécurité ou de la rigidité autour des questions matérielles. La maturité vient quand tu apprends que la vraie sécurité vient de l'intérieur, et que les ressources se construisent lentement mais sûrement. Le succès financier arrive avec le temps et la discipline.`
  },
  Gemini: {
    title: "La Discipline de la Communication",
    detailed: `Saturne en Gémeaux te demande d'apprendre la profondeur dans la communication et la pensée. Tu peux avoir des doutes sur ton intelligence ou des difficultés d'expression. La leçon est de développer une communication structurée et significative plutôt que superficielle.

Tes défis viennent quand tu disperses ton mental ou quand tu te censures par peur de mal dire. La maturité vient quand tu apprends à communiquer avec précision et autorité, à approfondir plutôt qu'à papillonner. Tu peux devenir un expert reconnu dans ton domaine.`
  },
  Cancer: {
    title: "La Discipline Émotionnelle",
    detailed: `Saturne en Cancer — son détriment — te demande d'apprendre la maturité émotionnelle. Tu peux avoir eu une enfance difficile ou des restrictions autour de la sécurité et de la famille. La leçon est de devenir ton propre parent, de créer ta propre sécurité intérieure.

Tes défis viennent de la peur de la vulnérabilité ou de la difficulté à recevoir du soin. La maturité vient quand tu apprends à nourrir toi-même et les autres de façon responsable, à créer un foyer stable malgré le passé. Tu deviens un pilier pour ta famille.`
  },
  Leo: {
    title: "La Discipline Créative",
    detailed: `Saturne en Lion te demande d'apprendre l'humilité dans l'expression de soi. Tu peux avoir des doutes sur ta valeur personnelle, ta créativité, ou ta capacité à briller. La leçon est de développer une confiance mature basée sur le travail plutôt que sur l'admiration.

Tes défis viennent quand tu cherches trop l'attention ou quand tu la fuis par peur du rejet. La maturité vient quand tu apprends à créer avec discipline, à diriger avec responsabilité, à briller sans avoir besoin d'applaudissements constants. Tu deviens une autorité dans ton domaine créatif.`
  },
  Virgo: {
    title: "La Discipline du Détail",
    detailed: `Saturne en Vierge te demande d'apprendre la perfection constructive plutôt que paralysante. Tu peux avoir des tendances au perfectionnisme excessif ou à l'autocritique. La leçon est de développer des systèmes efficaces sans tomber dans l'obsession des détails.

Tes défis viennent quand le perfectionnisme te bloque ou quand tu te critiques trop durement. La maturité vient quand tu apprends que "assez bien" est parfois mieux que parfait, tout en maintenant des standards élevés. Tu deviens un maître de l'efficacité et de la qualité.`
  },
  Libra: {
    title: "La Discipline Relationnelle",
    detailed: `Saturne en Balance — son exaltation — te demande d'apprendre la maturité dans les relations. Tu peux avoir des peurs autour de l'engagement ou prendre les relations très au sérieux. La leçon est de développer des partenariats équilibrés basés sur la responsabilité mutuelle.

Tes défis viennent de la difficulté à t'engager ou d'engagements dans des relations déséquilibrées. La maturité vient quand tu apprends à choisir tes partenaires avec discernement et à maintenir l'équilibre. Tu deviens excellent dans les négociations et les contrats.`
  },
  Scorpio: {
    title: "La Discipline Transformatrice",
    detailed: `Saturne en Scorpion te demande d'apprendre à gérer le pouvoir et l'intensité avec maturité. Tu peux avoir des peurs profondes autour du contrôle, de la mort, de l'intimité. La leçon est de développer une force intérieure qui peut traverser les crises sans être détruite.

Tes défis viennent quand tu abuses du pouvoir ou quand tu le fuis par peur. La maturité vient quand tu apprends à transformer ta douleur en sagesse, ta peur en courage. Tu deviens un guide pour les autres dans leurs propres transformations.`
  },
  Sagittarius: {
    title: "La Discipline de la Sagesse",
    detailed: `Saturne en Sagittaire te demande d'apprendre la responsabilité dans les croyances et la quête de sens. Tu peux avoir des doutes sur ta philosophie de vie ou des limitations dans l'expansion. La leçon est de développer une sagesse pratique basée sur l'expérience.

Tes défis viennent de l'excès de dogmatisme ou du cynisme. La maturité vient quand tu apprends à équilibrer la foi avec la raison, l'expansion avec la structure. Tu deviens un enseignant respecté dont la sagesse est ancrée dans l'expérience.`
  },
  Capricorn: {
    title: "La Discipline Maîtrisée",
    detailed: `Saturne en Capricorne — son domicile — te donne une affinité naturelle avec la structure et l'accomplissement. Tu comprends que le succès demande du travail et du temps. Tu peux être très sérieux, parfois trop, avec une tendance à porter trop de responsabilités.

Tes défis viennent de l'excès de travail ou de la rigidité. La maturité vient quand tu apprends à équilibrer l'ambition avec la vie personnelle, la discipline avec la joie. Tu as le potentiel d'accomplissements remarquables et durables.`
  },
  Aquarius: {
    title: "La Discipline de l'Originalité",
    detailed: `Saturne en Verseau — son domicile traditionnel — te demande d'apprendre à structurer ton originalité. Tu peux osciller entre conformisme et rébellion. La leçon est de développer une indépendance mature qui sert le collectif.

Tes défis viennent de l'aliénation ou du détachement excessif. La maturité vient quand tu apprends à être différent de façon constructive, à innover avec responsabilité. Tu deviens un réformateur efficace dont les idées sont prises au sérieux.`
  },
  Pisces: {
    title: "La Discipline Spirituelle",
    detailed: `Saturne en Poissons te demande d'apprendre à ancrer tes dons spirituels et créatifs dans la réalité. Tu peux avoir des peurs autour de la perte de contrôle ou des difficultés à poser des limites. La leçon est de développer une spiritualité pratique et une compassion avec des frontières.

Tes défis viennent de la fuite dans les rêves ou du sacrifice excessif. La maturité vient quand tu apprends à servir les autres sans te perdre, à rêver tout en agissant. Tu deviens un guide spirituel ancré dont la compassion est sage.`
  }
};

// ========== URANUS ==========
export const URANUS_IN_SIGNS: Record<ZodiacSign, { title: string; detailed: string; }> = {
  Aries: { title: "Révolution de l'Identité", detailed: `Uranus en Bélier (2010-2018) marque une génération qui révolutionne l'individualité et l'action directe. Tu fais partie d'un groupe qui défie les conventions sur ce que signifie être soi-même. Tu as un besoin de liberté dans l'expression de ton identité unique.` },
  Taurus: { title: "Révolution des Valeurs", detailed: `Uranus en Taureau (2018-2026) marque une génération qui révolutionne les valeurs, l'économie, et notre relation à la nature. Tu fais partie d'un groupe qui repense la signification de la richesse, de la sécurité, et de la durabilité.` },
  Gemini: { title: "Révolution de la Communication", detailed: `Uranus en Gémeaux marque une génération qui révolutionne la communication et l'information. L'esprit est agile, non conventionnel, capable de voir des connexions que d'autres manquent. Innovation dans la façon de penser et de communiquer.` },
  Cancer: { title: "Révolution du Foyer", detailed: `Uranus en Cancer marque une génération qui révolutionne la famille et le foyer. Concepts non traditionnels de famille, besoin de liberté dans l'espace privé. La sécurité vient de façons non conventionnelles.` },
  Leo: { title: "Révolution Créative", detailed: `Uranus en Lion marque une génération qui révolutionne l'expression créative et l'individualité. Originalité radicale dans l'art et le divertissement. Le besoin de briller de façon unique et non conventionnelle.` },
  Virgo: { title: "Révolution du Travail", detailed: `Uranus en Vierge marque une génération qui révolutionne le travail et la santé. Nouvelles approches de l'efficacité, du service, du bien-être. Innovation dans les systèmes pratiques et les méthodes.` },
  Libra: { title: "Révolution Relationnelle", detailed: `Uranus en Balance marque une génération qui révolutionne les relations et le mariage. Nouvelles formes de partenariat, défis aux conventions sociales. L'équité et la justice prennent des formes nouvelles.` },
  Scorpio: { title: "Révolution Psychologique", detailed: `Uranus en Scorpion (1975-1981) marque une génération qui révolutionne la psychologie et les tabous. Exploration des profondeurs avec des outils nouveaux. Transformation des attitudes envers le sexe, la mort, le pouvoir.` },
  Sagittarius: { title: "Révolution Philosophique", detailed: `Uranus en Sagittaire (1981-1988) marque une génération qui révolutionne les croyances et l'éducation. Nouvelles philosophies, nouvelles façons d'apprendre et de voyager. Expansion des horizons mentaux.` },
  Capricorn: { title: "Révolution des Structures", detailed: `Uranus en Capricorne (1988-1996) marque une génération qui révolutionne les structures et les institutions. Réforme des gouvernements, des entreprises, des systèmes d'autorité. L'ambition prend des formes nouvelles.` },
  Aquarius: { title: "Révolution Technologique", detailed: `Uranus en Verseau (1996-2003) — son domicile — marque une génération native du numérique. Innovation radicale, pensée systémique, orientation vers le futur. Humanitarisme technologique et réseaux globaux.` },
  Pisces: { title: "Révolution Spirituelle", detailed: `Uranus en Poissons (2003-2010) marque une génération qui révolutionne la spiritualité et la compassion. Nouvelles formes de conscience, dissolution des frontières entre réel et virtuel. Créativité sans limites.` }
};

// ========== NEPTUNE ==========
export const NEPTUNE_IN_SIGNS: Record<ZodiacSign, { title: string; detailed: string; }> = {
  Aries: { title: "Rêves Pionniers", detailed: `Neptune en Bélier amène des idéaux autour de l'action et du leadership. Une génération qui rêve de héros et d'initiatives audacieuses. Inspiration pour commencer des mouvements nouveaux.` },
  Taurus: { title: "Rêves de Beauté", detailed: `Neptune en Taureau amène des idéaux autour de la beauté et de la nature. Romantisme de la terre, idéalisation du naturel et de l'authentique. Confusion possible entre valeur réelle et illusion.` },
  Gemini: { title: "Rêves de Connexion", detailed: `Neptune en Gémeaux amène des idéaux autour de la communication et des idées. Inspiration poétique, confusion dans l'information. Fascination pour les mots et leur pouvoir magique.` },
  Cancer: { title: "Rêves de Foyer", detailed: `Neptune en Cancer amène des idéaux autour de la famille et du foyer. Nostalgie du passé, idéalisation de la mère et de la patrie. Compassion profonde mais aussi illusions familiales.` },
  Leo: { title: "Rêves de Gloire", detailed: `Neptune en Lion amène des idéaux autour de la créativité et de la romance. Fascination pour les stars et le glamour. Inspiration artistique mais aussi ego idéalisé.` },
  Virgo: { title: "Rêves de Service", detailed: `Neptune en Vierge amène des idéaux autour du service et de la santé. Inspiration pour guérir et aider. Confusion possible entre le parfait et le réel dans le travail.` },
  Libra: { title: "Rêves d'Harmonie", detailed: `Neptune en Balance (1943-1957) amène des idéaux romantiques autour des relations et de la paix. Génération qui a idéalisé l'amour et l'harmonie sociale. Art et beauté comme voies spirituelles.` },
  Scorpio: { title: "Rêves de Transformation", detailed: `Neptune en Scorpion (1957-1970) amène des idéaux autour de l'intensité et du mystère. Fascination pour le psychédélique, le tabou, la transformation. Spiritualité de la profondeur.` },
  Sagittarius: { title: "Rêves d'Expansion", detailed: `Neptune en Sagittaire (1970-1984) amène des idéaux autour des croyances et des voyages. Spiritualité globale, syncrétisme religieux. Idéalisation de l'étranger et de la liberté.` },
  Capricorn: { title: "Rêves d'Accomplissement", detailed: `Neptune en Capricorne (1984-1998) amène des idéaux autour du succès et des structures. Glamour du pouvoir, confusion autour de l'autorité. Rêves de construction durable.` },
  Aquarius: { title: "Rêves d'Humanité", detailed: `Neptune en Verseau (1998-2012) amène des idéaux autour du collectif et de la technologie. Utopies numériques, spiritualité connectée. Rêves de fraternité universelle.` },
  Pisces: { title: "Rêves Transcendants", detailed: `Neptune en Poissons (2012-2026) — son domicile — amène une dissolution des frontières. Spiritualité sans religion, compassion universelle. Créativité illimitée mais aussi confusion maximale. Cette génération navigue entre réalité et virtuel.` }
};

// ========== PLUTON ==========
export const PLUTO_IN_SIGNS: Record<ZodiacSign, { title: string; detailed: string; }> = {
  Aries: { title: "Pouvoir de l'Individu", detailed: `Pluton en Bélier transforme radicalement le concept de l'individu et du pouvoir personnel. Révolution dans l'affirmation de soi et le leadership.` },
  Taurus: { title: "Pouvoir de la Matière", detailed: `Pluton en Taureau transforme radicalement les valeurs et l'économie. Crises et régénérations dans les systèmes financiers et notre relation aux ressources.` },
  Gemini: { title: "Pouvoir de l'Information", detailed: `Pluton en Gémeaux transforme radicalement la communication. Pouvoir des mots, transformation des médias et de l'éducation.` },
  Cancer: { title: "Pouvoir de la Famille", detailed: `Pluton en Cancer transforme radicalement la famille et la nation. Crises patriotiques, transformation des structures familiales.` },
  Leo: { title: "Pouvoir Créatif", detailed: `Pluton en Lion (1939-1957) transforme radicalement l'expression personnelle et le pouvoir. Génération qui a vécu la bombe atomique — puissance créatrice et destructrice.` },
  Virgo: { title: "Pouvoir du Service", detailed: `Pluton en Vierge (1957-1972) transforme radicalement le travail et la santé. Révolution dans les systèmes de santé, obsession de la pureté et de l'environnement.` },
  Libra: { title: "Pouvoir Relationnel", detailed: `Pluton en Balance (1972-1984) transforme radicalement les relations et la justice. Cette génération révolutionne le mariage, le divorce, l'égalité des sexes. Pouvoir dans et par les relations.` },
  Scorpio: { title: "Pouvoir de la Transformation", detailed: `Pluton en Scorpion (1984-1995) — son domicile — intensifie tout. Cette génération est confrontée au pouvoir, à la mort, à la sexualité, aux crises profondes. Capacité de régénération extraordinaire, mais aussi confrontation à la destruction.` },
  Sagittarius: { title: "Pouvoir de la Croyance", detailed: `Pluton en Sagittaire (1995-2008) transforme radicalement les croyances et la globalisation. Cette génération vit la crise des religions et l'expansion mondiale. Pouvoir des convictions, transformation des frontières.` },
  Capricorn: { title: "Pouvoir des Structures", detailed: `Pluton en Capricorne (2008-2024) transforme radicalement les institutions et le pouvoir. Crise et transformation des gouvernements, des entreprises, des systèmes économiques. Cette génération reconstruit les structures de fond en comble.` },
  Aquarius: { title: "Pouvoir du Collectif", detailed: `Pluton en Verseau (2024-2044) transforme radicalement les réseaux et le collectif. Révolution technologique et sociale, transformation du concept même de communauté. L'ère de la décentralisation du pouvoir.` },
  Pisces: { title: "Pouvoir de la Dissolution", detailed: `Pluton en Poissons transformera radicalement la spiritualité et les limites de la réalité. Dissolution des anciennes structures, renaissance spirituelle globale.` }
};
