// ============================================
// AUREA - INTERPRÉTATIONS SOLEIL PROFESSIONNELLES
// ============================================
// Analyse approfondie du Soleil dans chaque signe
// Niveau astrologue professionnel
// ============================================

import { ZodiacSign } from './astro';

export const SUN_IN_SIGNS_DETAILED: Record<ZodiacSign, {
  essence: string;
  archetype: string;
  coreIdentity: string;
  deepAnalysis: string;
  psychologicalProfile: string;
  relationshipPattern: string;
  careerPath: string;
  shadowWork: string;
  evolutionPath: string;
  strengths: string[];
  challenges: string[];
  lifeLesson: string;
  dailyMantra: string;
}> = {
  
  Aries: {
    essence: "L'Initiateur Courageux — Le Feu Primordial",
    archetype: "Le Guerrier, Le Pionnier, L'Enfant Divin",
    
    coreIdentity: `Tu portes en toi l'énergie du commencement absolu. Tu es le Big Bang personnifié — cette force qui dit "Je suis" avant même de savoir ce que cela signifie. Dans la roue zodiacale, tu représentes le premier souffle, le cri primal de l'existence qui s'affirme face au néant. Cette position solaire fait de toi quelqu'un qui ne peut tout simplement pas faire semblant d'être moins que ce que tu es.`,
    
    deepAnalysis: `Le Soleil en Bélier te confère une relation unique avec le temps : tu vis dans un éternel présent. Le passé ne t'intéresse que comme tremplin, le futur n'existe que comme territoire à conquérir, mais c'est dans l'instant que tu trouves ta puissance. Cette présence immédiate peut être perçue comme de l'impulsivité, mais c'est en réalité une forme d'intelligence corporelle qui te permet de réagir plus vite que la pensée.

Ta façon de traiter l'information est kinesthésique : tu comprends en faisant, pas en réfléchissant. Quand on t'explique quelque chose de nouveau, ton corps veut immédiatement l'expérimenter. Cette approche "mains dans le cambouis" fait de toi un apprenant rapide dans tout ce qui implique l'action, mais peut créer de la frustration dans les environnements qui demandent de la patience théorique.

Tu as une relation particulière avec la colère. Là où d'autres la refoulent ou la ruminent, toi tu l'exprimes — vite, fort, et puis c'est fini. Cette capacité à évacuer l'énergie négative instantanément est en fait un mécanisme de santé psychologique remarquable. Tu ne portes pas de rancune parce que tu ne peux littéralement pas : l'énergie doit circuler, pas stagner.

Mars, ton maître planétaire, te donne une connexion directe avec ton instinct de survie. Tu sens le danger avant de le comprendre, tu réagis à la menace avant de l'analyser. Cette vigilance primitive peut te rendre parfois hyperréactif dans des situations qui ne le nécessitent pas, mais elle te protège aussi de façon remarquable dans les vraies crises.`,

    psychologicalProfile: `Psychologiquement, tu fonctionnes sur un mode d'affirmation continue. Ton sens de soi n'est pas une donnée stable mais un processus dynamique : tu te construis en agissant, tu te définis en t'opposant, tu te découvres en relevant des défis. Sans friction, tu peux perdre le sens de qui tu es.

Cette dynamique crée un besoin fondamental de résistance. Paradoxalement, tu as besoin d'obstacles pour te sentir vivant. Un monde sans défis serait pour toi un enfer — non pas parce que tu aimes souffrir, mais parce que c'est dans l'effort de surmonter que tu te sens le plus toi-même.

Ton rapport à l'autorité est complexe. Tu ne respectes pas les titres ou les positions — tu respectes la force, le courage, l'authenticité. Un chef qui se cache derrière son statut perdra immédiatement ton respect. Mais quelqu'un qui se bat à tes côtés, qui prend des risques, qui met sa peau en jeu : celui-là gagnera ta loyauté féroce.

Tu as une forme d'innocence qui peut dérouter : malgré tes expériences, tu abordes chaque nouvelle situation avec une fraîcheur presque enfantine. C'est à la fois ta force (tu n'es pas cynique, tu crois toujours que les choses peuvent s'améliorer) et ta vulnérabilité (tu peux être naïf sur les intentions des autres).`,

    relationshipPattern: `En amour, tu es un conquérant romantique. La phase de séduction t'excite — la poursuite, l'incertitude, le défi de gagner le cœur de l'autre. Le problème peut survenir après la conquête : une fois que la personne est "gagnée", tu risques de perdre de l'intérêt si la relation devient trop prévisible.

Tu as besoin d'un partenaire qui maintient un certain degré d'indépendance et de mystère. Quelqu'un qui te tient tête, qui n'a pas peur de tes éclats, qui a sa propre vie et ses propres passions. Un partenaire trop soumis ou trop disponible t'ennuiera, même si consciemment tu pourrais croire que c'est ce que tu veux.

Tes amitiés sont intenses et actives. Tu ne veux pas un ami pour parler pendant des heures — tu veux un compagnon d'aventure. Quelqu'un avec qui faire des choses, relever des défis, vivre des expériences. Les conversations intellectuelles t'intéressent, mais elles doivent mener quelque part.

En conflit, tu es frontal et explosif, mais aussi rapide à pardonner. Tu préfères une dispute franche suivie d'une réconciliation à des semaines de tension passive-agressive. Ceux qui évitent le conflit ou qui gardent rancune te déconcertent complètement.`,

    careerPath: `Professionnellement, tu t'épanouis dans les rôles qui te permettent d'initier, de lancer, de créer du nouveau. Tu es un excellent starter mais pas toujours un bon finisher — c'est important que tu t'entoures de gens qui peuvent maintenir et développer ce que tu as commencé.

Les carrières qui te conviennent impliquent souvent : le leadership, l'entrepreneuriat, le sport, l'armée ou la police, la chirurgie, les métiers d'urgence, le coaching, ou tout domaine qui demande de prendre des décisions rapides sous pression.

Tu peux avoir du mal avec les hiérarchies rigides, les processus lents, les environnements politiques où il faut "jouer le jeu". Si tu dois te conformer trop longtemps à des règles qui te semblent absurdes, ton énergie vitale s'étiolera et tu deviendras irritable ou déprimé.

Le meilleur conseil carrière pour toi : trouve un domaine où ton impulsivité est un atout plutôt qu'un défaut, et structure-toi avec des partenaires ou des systèmes qui compensent ta tendance à abandonner une fois l'excitation initiale passée.`,

    shadowWork: `Ton ombre contient ce que tu refuses de reconnaître : la peur, la dépendance, la vulnérabilité. Tu as tendance à projeter la faiblesse sur les autres et à la mépriser, alors qu'en réalité elle existe aussi en toi.

Le travail d'ombre pour un Soleil Bélier implique d'accepter que demander de l'aide n'est pas une faiblesse. Que pleurer ne diminue pas ta force. Que parfois, reculer stratégiquement est plus courageux que foncer tête baissée.

Tu peux avoir une tendance à l'égocentrisme inconscient — non pas par méchanceté, mais simplement parce que ton feu intérieur brûle si fort qu'il t'est difficile de voir les autres dans leur propre lumière. Apprendre à vraiment écouter, à mettre ton ego de côté pour être présent à l'autre, est un travail de vie.

Attention aussi à la tyrannie de l'action : parfois, ne rien faire est la chose la plus puissante que tu puisses faire. L'immobilité consciente, la patience stratégique, l'attente du bon moment — ce sont des formes de force que tu dois apprendre.`,

    evolutionPath: `Ton chemin d'évolution passe par l'intégration de ton signe opposé, la Balance. Là où tu es impulsif, elle est réfléchie. Là où tu fonces seul, elle considère les autres. Là où tu vois le combat, elle voit le compromis.

À mesure que tu mûris, tu apprendras que le vrai courage inclut parfois la vulnérabilité. Que la vraie force peut s'exprimer dans la douceur. Que le vrai leadership implique de servir autant que de commander.

Le Bélier évolué est celui qui a intégré sa guerrière intérieure avec sa capacité d'amour. Il peut se battre pour ce qui compte ET cultiver la paix. Il peut affirmer ses besoins ET considérer ceux des autres. Il reste rapide et décisif, mais son impulsivité est tempérée par la sagesse de l'expérience.`,

    strengths: [
      "Courage instinctif qui te fait agir quand les autres hésitent — tu es souvent le premier à intervenir en cas de crise",
      "Énergie vitale élevée qui te permet d'accomplir plus en un jour que beaucoup en une semaine quand tu es motivé",
      "Honnêteté directe et absence de manipulation — les gens savent toujours où ils en sont avec toi",
      "Capacité de rebond extraordinaire — les échecs ne te gardent pas au sol longtemps",
      "Optimisme naturel et foi en l'avenir qui inspire les autres à croire aussi",
      "Sens de l'initiative qui fait de toi un catalyseur de changement dans tous les groupes",
      "Loyauté féroce envers ceux que tu considères comme les tiens"
    ],
    
    challenges: [
      "Impatience chronique qui peut te faire abandonner des projets juste avant qu'ils n'aboutissent",
      "Égocentrisme inconscient qui peut blesser les autres sans que tu t'en rendes compte",
      "Tendance à voir la vie comme un combat perpétuel, même quand la paix serait plus appropriée",
      "Difficulté à écouter les conseils et à apprendre des erreurs des autres",
      "Colères explosives qui, même brèves, peuvent faire des dégâts relationnels",
      "Besoin de stimulation constante qui peut mener à des comportements à risque",
      "Difficulté avec les tâches répétitives ou qui demandent de la patience prolongée"
    ],
    
    lifeLesson: `Ta grande leçon de vie est d'apprendre que le vrai courage n'est pas l'absence de peur mais la capacité d'agir malgré elle — et parfois, d'accepter de ne pas agir du tout. Tu dois découvrir que ta valeur ne dépend pas de tes accomplissements ou de tes victoires, mais de ton essence même. Le défi ultime du Bélier n'est pas de conquérir le monde extérieur, mais d'atteindre la paix intérieure — sans pour autant perdre son feu.`,
    
    dailyMantra: "Mon courage est ma lumière. Je choisis mes batailles avec sagesse. Ma force inclut aussi la douceur."
  },

  Taurus: {
    essence: "Le Bâtisseur Sensuel — La Terre Fertile",
    archetype: "Le Jardinier, Le Gardien, L'Artiste de la Matière",
    
    coreIdentity: `Tu incarnes le principe de manifestation — cette force qui prend l'énergie brute et la transforme en forme stable. Si le Bélier est l'étincelle, tu es le feu qui dure toute la nuit. Tu représentes la capacité de l'univers à créer de la beauté durable, de la valeur tangible, de la permanence dans un monde de flux constant.`,
    
    deepAnalysis: `Le Soleil en Taureau te connecte au monde physique d'une façon que peu de signes expérimentent. Tu n'habites pas simplement ton corps — tu ES ton corps d'une manière profonde et non-duelle. Cette incarnation complète fait de toi un connaisseur naturel des plaisirs sensoriels : tu perçois des nuances dans le goût, le toucher, le son, l'odeur que d'autres manquent complètement.

Vénus, ta planète maîtresse, t'offre une esthétique innée. Tu sais instinctivement ce qui est beau, ce qui a de la valeur, ce qui va durer. Cette capacité s'applique aux objets, mais aussi aux personnes et aux opportunités. Tu "sens" quand quelque chose vaut la peine d'être cultivé.

Ta relation au temps est unique : tu vis dans un temps cyclique plutôt que linéaire. Comme la terre qui suit les saisons, tu comprends intuitivement que tout a son rythme propre. Presser un fruit avant sa maturité le détruit. Cette sagesse temporelle te rend patient d'une façon que les signes de feu et d'air ont du mal à comprendre.

Tu as une mémoire corporelle remarquable. Tu te souviens de la texture d'une étoffe que tu as touchée il y a dix ans, du goût d'un plat de ton enfance, de la sensation d'un moment de bonheur parfait. Cette mémoire sensorielle enrichit ta vie mais peut aussi te maintenir attaché à des expériences passées.

Le concept de propriété est central pour toi, mais pas de façon superficielle. Quand tu possèdes quelque chose — un objet, une relation, une compétence — tu l'investis de toi-même. Tes possessions deviennent des extensions de ton identité. C'est pourquoi les pertes matérielles peuvent te toucher si profondément : ce n'est pas juste un objet que tu perds, c'est une partie de toi.`,

    psychologicalProfile: `Psychologiquement, tu fonctionnes sur le mode de la consolidation. Là où d'autres collectionnent les expériences, toi tu préfères approfondir quelques expériences choisies. Tu es le signe de la qualité plutôt que de la quantité.

Ton système nerveux est conçu pour la stabilité. Les changements brusques, les surprises, l'imprévisibilité te déstabilisent physiologiquement. Ce n'est pas de la résistance mentale au changement — c'est ton corps qui a besoin de temps pour s'ajuster à toute nouvelle situation.

Tu as une force intérieure qui est souvent sous-estimée. Parce que tu es calme et patient, certains te prennent pour quelqu'un de passif. C'est une erreur grave. Une fois que tu t'es engagé dans une direction, tu es pratiquement immuable. Le taureau peut rester tranquille longtemps, mais quand il charge, rien ne l'arrête.

Ta relation avec la sécurité est fondamentale. Tu as besoin de savoir que tes bases sont solides pour pouvoir t'épanouir. Sans sécurité financière, relationnelle, ou matérielle, une partie de ton énergie est constamment drainée par l'anxiété.

Tu peux avoir tendance à la complaisance une fois que tu as atteint un certain niveau de confort. La motivation à changer, à grandir, à évoluer peut s'émousser quand les choses vont bien. C'est ton plus grand risque : stagner dans le confort plutôt que de continuer à t'épanouir.`,

    relationshipPattern: `En amour, tu es le partenaire le plus loyal et dévoué du zodiaque — une fois que tu t'es engagé. La difficulté est dans le "une fois" : tu ne te donnes pas facilement. Tu observes, tu testes, tu attends. Ce processus peut frustrer les partenaires plus pressés, mais c'est ta façon de t'assurer que ton investissement en vaut la peine.

Quand tu aimes, tu aimes avec tout ton être — corps, cœur, et âme. Tu offres une présence solide, une fiabilité absolue, une sensualité généreuse. Tu fais de ton partenaire le centre de ton monde et tu attends la même chose en retour.

La possessivité est ton défi relationnel majeur. Tu peux avoir du mal à distinguer entre l'amour et la propriété. Apprendre que les gens ne t'appartiennent pas, même ceux que tu aimes le plus, est un travail de vie.

Tu exprimes ton amour de façon tangible : des cadeaux choisis avec soin, des repas préparés avec amour, un environnement confortable, une présence physique fiable. Les grandes déclarations verbales te sont moins naturelles que les actes concrets.

En conflit, tu évites longtemps, puis tu exploses. Cette pattern peut être destructrice : tu accumules les frustrations jusqu'à ce qu'elles débordent de façon disproportionnée. Apprendre à exprimer ton mécontentement graduellement est essentiel.`,

    careerPath: `Professionnellement, tu excelles dans tout ce qui demande patience, persévérance, et sens de la qualité. Tu es le bâtisseur par excellence — que ce soit des entreprises, des œuvres d'art, des jardins, ou des fortunes.

Les carrières qui te conviennent incluent : la finance et l'investissement, l'immobilier, l'agriculture et l'horticulture, la cuisine et la gastronomie, les arts plastiques, la musique (surtout le chant), la construction, le design d'intérieur, le luxe et la beauté, la thérapie corporelle.

Tu as besoin d'un environnement de travail agréable physiquement. Un bureau laid ou inconfortable affectera ta productivité plus que pour d'autres signes. Tu travailles mieux quand tes sens sont satisfaits.

Tu préfères la stabilité à l'excitation dans ta carrière. Un salaire régulier vaut plus pour toi qu'un potentiel de gains élevé mais incertain. Cette préférence peut te protéger des risques inconsidérés, mais peut aussi te faire manquer des opportunités.

Le conseil carrière pour toi : utilise ta capacité à voir la valeur à long terme. Pendant que les autres courent après les modes, toi investis dans ce qui va durer.`,

    shadowWork: `Ton ombre contient l'avarice, la paresse, et l'entêtement destructeur. Tu peux t'accrocher à des choses, des personnes, des situations bien après qu'elles aient cessé de te servir, simplement parce que le changement te fait peur.

Le matérialisme peut devenir une obsession qui remplace la vraie satisfaction. Accumuler des possessions pour combler un vide intérieur est une tentation permanente pour ce signe.

Tu peux avoir une tendance au déni : si quelque chose te dérange, tu peux simplement refuser de le voir, espérant que ça disparaîtra tout seul. Cette stratégie d'évitement peut laisser des problèmes s'envenimer.

L'aversion au changement peut devenir paralysante. Tu peux rester dans des emplois, des relations, des situations clairement mauvaises simplement parce que le connu te semble préférable à l'inconnu.

Le travail d'ombre pour toi implique d'apprendre à distinguer entre la sécurité saine et l'attachement malsain. De reconnaître que le changement, bien que inconfortable, est souvent le chemin vers une stabilité plus authentique.`,

    evolutionPath: `Ton chemin d'évolution passe par l'intégration de ton signe opposé, le Scorpion. Là où tu t'attaches à la forme, lui plonge dans la transformation. Là où tu cherches la permanence, il embrasse le cycle de mort et renaissance.

Le Taureau évolué comprend que la vraie sécurité vient de l'intérieur, pas des possessions extérieures. Il peut lâcher prise sur les formes tout en maintenant sa connexion à l'essence. Il reste ancré dans le monde physique tout en étant ouvert à la métamorphose.

Ta croissance implique d'apprendre que le changement n'est pas ton ennemi mais le terreau de toute croissance. Que parfois, perdre quelque chose ouvre l'espace pour quelque chose de meilleur. Que ta valeur ne dépend pas de ce que tu possèdes.`,

    strengths: [
      "Fiabilité absolue — quand tu t'engages, c'est pour de bon, et les gens peuvent construire leur vie autour de ta parole",
      "Patience qui te permet d'accomplir des choses que les natures plus pressées abandonnent",
      "Sens esthétique raffiné qui crée de la beauté dans tout ce que tu touches",
      "Capacité à générer de la richesse et à la faire fructifier sur le long terme",
      "Présence calmante qui apaise les autres et crée des espaces de sécurité",
      "Persévérance devant les obstacles — tu continues quand les autres abandonnent",
      "Connexion profonde au corps et aux plaisirs simples qui enrichit chaque moment"
    ],
    
    challenges: [
      "Résistance au changement qui peut te maintenir dans des situations dépassées",
      "Possessivité qui peut étouffer tes relations et tes proches",
      "Tendance à la complaisance une fois le confort atteint",
      "Rancune tenace — tu n'oublies pas facilement les offenses",
      "Matérialisme qui peut remplacer les vraies sources de satisfaction",
      "Lenteur à s'adapter qui peut te faire manquer des opportunités",
      "Entêtement qui peut te faire foncer dans un mur plutôt que de changer de direction"
    ],
    
    lifeLesson: `Ta grande leçon est de découvrir que la vraie abondance est un état intérieur, pas une accumulation extérieure. Que la sécurité ultime vient de ta relation avec toi-même et avec le flux de la vie, pas des murs que tu construis autour de toi. Le défi du Taureau évolué est de rester ancré tout en restant fluide — d'être comme un arbre dont les racines sont profondes mais dont les branches dansent avec le vent.`,
    
    dailyMantra: "Je suis en sécurité dans le changement. Mon ancrage vient de l'intérieur. J'accueille l'abondance sous toutes ses formes."
  },

  Gemini: {
    essence: "L'Explorateur de l'Esprit — Le Vent du Changement",
    archetype: "Le Messager, Les Jumeaux, L'Éternel Étudiant",
    
    coreIdentity: `Tu incarnes le principe de connexion — le système nerveux de l'univers qui relie tout à tout. Si le Bélier est la naissance et le Taureau la consolidation, tu es la curiosité qui veut tout comprendre. Tu représentes la capacité de l'esprit humain à danser entre les idées, à voir les patterns, à créer du sens par la relation entre les choses.`,
    
    deepAnalysis: `Le Soleil en Gémeaux te donne un esprit qui fonctionne comme un réseau plutôt que comme une ligne droite. Tu ne penses pas séquentiellement mais simultanément, faisant des connexions entre des domaines que d'autres considèrent séparés. Cette capacité fait de toi un innovateur naturel — les nouvelles idées naissent souvent à l'intersection de domaines existants, et c'est exactement là que tu vis.

Mercure, ton maître planétaire, t'offre une facilité linguistique remarquable. Les mots ne sont pas simplement des outils pour toi — ils sont des jouets, des armes, des ponts, des œuvres d'art. Tu peux ajuster ton langage instantanément selon ton interlocuteur, traduisant des concepts complexes en termes simples ou élevant une conversation banale vers des sommets inattendus.

Ton symbole des Jumeaux révèle une vérité profonde : tu contiens des multitudes. Là où d'autres ont une personnalité, tu en as plusieurs qui cohabitent. Cette multiplicité n'est pas de l'incohérence — c'est de la richesse. Tu peux être sérieux et léger, intellectuel et frivole, profond et superficiel, souvent dans la même conversation.

Ta relation avec l'information est presque physique. Tu as besoin d'input mental comme d'autres ont besoin de nourriture. L'ennui intellectuel te cause une douleur presque palpable. C'est pourquoi tu es constamment en train de lire, d'écouter, de questionner, d'absorber — ton esprit a un métabolisme élevé qui demande un apport constant.

La nouveauté est ton oxygène. Tu es le signe qui lit le premier chapitre de dix livres plutôt que de finir un seul. Ce comportement, souvent critiqué, a sa propre logique : pour toi, l'excitation de la découverte est dans l'ouverture, pas dans l'approfondissement. Tu préfères avoir une carte du territoire que de connaître chaque pierre d'un seul chemin.`,

    psychologicalProfile: `Psychologiquement, tu fonctionnes sur le mode de l'adaptation continue. Ton identité n'est pas fixe mais contextuelle — tu deviens partiellement la personne à qui tu parles, l'environnement dans lequel tu te trouves. Cette plasticité peut être perçue comme de l'inauthenticité par les signes plus fixes, mais c'est ta façon naturelle d'être.

Tu as une relation ambivalente avec la profondeur. D'un côté, ton esprit est capable de brillance analytique. De l'autre, tu peux avoir peur de ce que tu trouverais si tu restais trop longtemps au même endroit. Cette fuite vers la prochaine idée peut être une défense contre l'intimité véritable — avec les autres et avec toi-même.

L'anxiété est ton ombre mentale. Ton esprit qui ne s'arrête jamais peut devenir ton tourmenteur, créant des boucles de pensées obsessives, des scénarios catastrophes, des analyses paralysantes. Apprendre à calmer le bavardage mental est un travail de vie pour ce signe.

Tu peux souffrir du syndrome de l'imposteur intellectuel : malgré tes vastes connaissances, tu peux te sentir comme un "touche-à-tout, maître de rien". Reconnaître que ta capacité à voir les connexions EST une forme de maîtrise est important pour ton estime de soi.

Ta dualité intérieure peut créer un dialogue interne constant. Tu débats avec toi-même, tu te remets en question, tu vois toujours l'autre côté de l'argument. Cette capacité rend la prise de décision difficile mais enrichit ta compréhension du monde.`,

    relationshipPattern: `En amour, tu cherches d'abord une connexion mentale. L'attraction physique vient après, ou pas du tout si l'esprit de l'autre ne t'excite pas. Tu tombes amoureux des idées autant que des personnes — parfois, tu tombes amoureux de l'idée que tu te fais d'une personne.

Tu as besoin d'un partenaire qui peut te suivre dans tes tangentes, qui n'est pas menacé par ton besoin de liberté sociale, qui a sa propre vie intellectuelle. Quelqu'un de possessif ou de mental limité t'étouffera rapidement.

La communication est ta langue d'amour. Tu montres ton affection en partageant des idées, en envoyant des articles, en ayant des conversations qui durent toute la nuit. Un partenaire qui ne communique pas te semblera émotionnellement absent, même s'il montre son amour autrement.

Tu peux avoir une tendance à l'infidélité — non pas par manque d'amour, mais par curiosité. La nouveauté d'une autre personne peut être irrésistible pour ton signe. Comprendre cette tendance et mettre en place des structures qui la contiennent (ou un accord relationnel qui l'accueille) est important.

En conflit, tu peux devenir trop intellectuel, analysant le problème au lieu de le ressentir. Tu peux aussi utiliser tes mots comme des armes, sachant exactement quoi dire pour blesser. Apprendre à communiquer depuis ton cœur plutôt que depuis ta tête est un défi relationnel majeur.`,

    careerPath: `Professionnellement, tu excelles dans tout ce qui implique la communication, l'information, les connexions. Tu es l'interface naturelle entre différents mondes, capable de traduire et de transmettre.

Les carrières qui te conviennent incluent : le journalisme, l'écriture, l'enseignement, les médias, le marketing et la publicité, les ventes, la politique, la traduction, la technologie et les startups, le consulting, les relations publiques.

Tu as besoin de variété dans ton travail. Un job avec des tâches identiques chaque jour te tuera lentement. Tu t'épanouis dans des environnements dynamiques où chaque jour apporte de nouveaux défis et de nouvelles personnes.

Le travail en réseau est ta superpuissance professionnelle. Tu connais quelqu'un qui connaît quelqu'un, et cette toile de connexions te donne des opportunités que d'autres n'ont jamais.

Ton défi professionnel est de finir ce que tu commences. Tu peux avoir dix projets en cours et n'en terminer aucun. Trouver des systèmes ou des partenaires qui t'aident à compléter est essentiel pour ta réussite.`,

    shadowWork: `Ton ombre contient la superficialité, le mensonge, et la fuite. Tu peux utiliser ton agilité mentale pour éviter les vérités inconfortables, pour manipuler les perceptions, pour esquiver l'intimité réelle.

Le bavardage peut devenir une défense contre le silence significatif. Tu peux remplir l'espace avec des mots pour éviter de sentir le vide ou l'inconfort. Apprendre la valeur du silence est un travail d'ombre important.

Tu peux avoir une tendance à la duplicité — non pas par méchanceté, mais par désir de plaire à tout le monde. Dire une chose à une personne et son contraire à une autre peut sembler inoffensif mais érode ton intégrité.

La dispersion peut devenir une forme d'autodestruction. Éparpiller ton énergie dans mille directions garantit que tu n'accomplis jamais rien de significatif. Reconnaître cette tendance comme une peur de l'engagement est le premier pas vers la guérison.

L'intellectualisation des émotions est ton mécanisme de défense principal. Tu analyses ce que tu ressens plutôt que de le ressentir. Ce détachement te protège mais t'empêche aussi de vivre pleinement.`,

    evolutionPath: `Ton chemin d'évolution passe par l'intégration de ton signe opposé, le Sagittaire. Là où tu collectes des informations, lui cherche la sagesse. Là où tu vois les détails, il voit le sens global. Là où tu doutes, il croit.

Le Gémeaux évolué a appris que la connaissance devient sagesse quand elle est intégrée, pas simplement accumulée. Il peut aller en profondeur autant qu'en largeur. Il utilise ses mots pour construire plutôt que pour distraire.

Ta croissance implique d'apprendre la valeur de l'engagement — envers une idée, une personne, un chemin. De découvrir que la profondeur n'est pas une prison mais un autre type de liberté. Que le silence peut contenir plus de sens que les mots.`,

    strengths: [
      "Intelligence agile qui fait des connexions que personne d'autre ne voit",
      "Capacité de communication qui peut expliquer n'importe quoi à n'importe qui",
      "Adaptabilité sociale qui te permet de te connecter avec tous types de personnes",
      "Curiosité insatiable qui te garde éternellement jeune et en croissance",
      "Sens de l'humour vif qui allège les situations les plus lourdes",
      "Polyvalence qui te rend précieux dans des contextes variés",
      "Ouverture d'esprit qui accueille les idées nouvelles sans jugement préalable"
    ],
    
    challenges: [
      "Dispersion qui t'empêche d'approfondir quoi que ce soit vraiment",
      "Nervosité et anxiété quand ton esprit s'emballe",
      "Inconstance qui peut blesser ceux qui comptent sur toi",
      "Superficialité qui peut remplacer la vraie connexion",
      "Difficulté avec l'engagement à long terme",
      "Tendance à intellectualiser les émotions plutôt que les vivre",
      "Impatience avec les penseurs plus lents ou les situations statiques"
    ],
    
    lifeLesson: `Ta grande leçon est de découvrir que la profondeur n'est pas l'opposé de la liberté — c'est une autre dimension de liberté. Que s'engager envers quelque chose ou quelqu'un n'est pas une prison mais peut être la plus grande aventure. Le défi du Gémeaux évolué est de rester curieux et ouvert tout en développant la capacité de plonger profondément quand cela en vaut la peine.`,
    
    dailyMantra: "Ma curiosité est un don. Je choisis consciemment où porter mon attention. La profondeur et la légèreté coexistent en moi."
  },

  Cancer: {
    essence: "Le Gardien du Cœur — L'Océan Intérieur",
    archetype: "La Mère, Le Protecteur, Le Gardien de la Mémoire",
    
    coreIdentity: `Tu incarnes le principe de nourrissement — cette force qui crée les conditions pour que la vie puisse s'épanouir. Si le Bélier est la naissance et le Gémeaux la connexion, tu es le foyer où tout cela prend sens. Tu représentes la capacité humaine de créer des espaces sûrs, de se souvenir d'où l'on vient, de prendre soin de ce qui est vulnérable.`,
    
    deepAnalysis: `Le Soleil en Cancer te donne une sensibilité qui fonctionne comme un sixième sens. Tu perçois les courants émotionnels dans une pièce avant même qu'un mot soit prononcé. Les non-dits, les tensions sous-jacentes, les besoins inexprimés — tu les captes tous. Cette perception te donne un avantage social énorme mais peut aussi être épuisante.

La Lune, ta planète maîtresse, te connecte au monde de façon cyclique. Tes humeurs suivent des rythmes — quotidiens, mensuels, saisonniers — que tu peux apprendre à prévoir. Connaître ton cycle émotionnel personnel est crucial pour toi : tu peux alors planifier les activités importantes pendant tes hauts et te protéger pendant tes bas.

Ta carapace — ce mécanisme de protection qui peut sembler froid ou distant — n'est pas qui tu es vraiment. C'est une nécessité évolutive : avec un cœur aussi tendre que le tien, sans protection, tu serais constamment blessé. Apprendre à ouvrir et fermer cette carapace consciemment, plutôt que réactivement, est un travail de vie.

La mémoire est ton trésor et ta malédiction. Tu te souviens de tout — non pas les faits secs, mais les atmosphères, les émotions, les détails sensoriels. Un parfum peut te ramener instantanément à un moment d'il y a vingt ans, avec toute son intensité émotionnelle. Cette mémoire crée ta richesse intérieure mais peut aussi te piéger dans le passé.

Ton rapport au foyer dépasse la simple question d'habitation. Pour toi, "chez toi" est un concept émotionnel autant que physique. Tu portes ton foyer en toi — certaines personnes, certains objets, certains rituels constituent ton "chez-soi" portable. Quand ces éléments sont menacés, c'est ton identité même qui se sent menacée.`,

    psychologicalProfile: `Psychologiquement, tu fonctionnes sur le mode de l'attachement. Tu te définis par tes liens — avec ta famille, tes proches, ton passé, tes racines. Ces connexions ne sont pas périphériques à ton identité : elles EN SONT ton identité. C'est pourquoi les ruptures et les pertes te touchent si profondément.

Ton système émotionnel est sophistiqué mais pas toujours bien compris — même par toi. Tu peux avoir des réactions qui semblent disproportionnées parce qu'elles s'appuient sur des couches de mémoire émotionnelle dont tu n'es pas toujours conscient. Une critique légère aujourd'hui peut résonner avec une blessure d'enfance et déclencher une réponse massive.

Tu as une intelligence émotionnelle naturelle — la capacité de lire les autres, de comprendre leurs besoins, de créer des connexions de confiance. Cette intelligence te sert dans presque tous les domaines de la vie, mais elle peut aussi être épuisante si tu ne sais pas mettre des limites.

La peur de l'abandon est souvent présente en arrière-plan, même si tu n'en es pas toujours conscient. Cette peur peut te pousser à t'accrocher à des relations ou des situations qui ne te servent plus, ou à être trop accommodant pour éviter le conflit.

Ton rapport à la nourriture est émotionnel autant que physique. Tu manges tes émotions — positivement (célébrer avec un bon repas) et négativement (manger pour combler un vide). Comprendre cette connexion est important pour ta santé.`,

    relationshipPattern: `En amour, tu offres une dévotion totale et tu attends la même chose en retour. Tu ne fais pas dans le casual — pour toi, une relation est un investissement de tout ton être. Cette intensité peut être merveilleuse avec le bon partenaire et écrasante avec le mauvais.

Tu as besoin d'un partenaire qui comprend ton besoin de sécurité émotionnelle. Quelqu'un qui peut te rassurer sans te trouver "trop". Qui peut accueillir tes humeurs changeantes avec patience. Qui valorise le foyer et la famille autant que toi.

Ta façon de montrer l'amour passe par le soin. Tu nourris, tu protèges, tu anticipes les besoins, tu crées un cocon. Le danger est de te perdre dans ce rôle de soignant au point de négliger tes propres besoins.

La maternité/paternité — symbolique ou littérale — est centrale dans ton identité. Que tu aies des enfants ou non, tu as un instinct nourricier qui cherche à s'exprimer. Cela peut se manifester envers des proches, des animaux, des projets créatifs, des communautés.

En conflit, tu te replies d'abord, puis tu ressors avec une force surprenante. Ta stratégie défensive peut ressembler à de la manipulation émotionnelle — et parfois elle l'est, même inconsciemment. La culpabilité est une arme que tu peux manier sans même t'en rendre compte.`,

    careerPath: `Professionnellement, tu excelles dans tout ce qui implique le soin, le nourrissement, la création d'espaces sûrs. Tu es le cœur naturel de toute organisation — celui vers qui les gens viennent quand ils ont besoin de soutien.

Les carrières qui te conviennent incluent : les soins de santé (infirmier, thérapeute), l'éducation (surtout des jeunes enfants), la gastronomie et la restauration, l'immobilier et le design d'intérieur, les ressources humaines, le travail social, la psychologie, l'histoire et la généalogie, les métiers du patrimoine.

Tu travailles mieux dans des environnements qui se sentent comme une famille. Les entreprises froides et impersonnelles t'épuiseront même si le travail est intéressant. Tu as besoin de sentir que tes collègues sont aussi tes proches.

Ton instinct protecteur peut te mener vers des rôles de défense — des plus vulnérables, des traditions, du patrimoine. Tu es naturellement attiré par ce qui risque d'être perdu ou oublié.

Ton défi professionnel est de maintenir des limites saines. Tu peux absorber tellement les problèmes des autres que tu t'épuises. Apprendre à donner sans te vider est essentiel.`,

    shadowWork: `Ton ombre contient la manipulation émotionnelle, le martyrdom, et l'étouffement sous couvert d'amour. Tu peux utiliser la culpabilité comme une arme, même inconsciemment. "Après tout ce que j'ai fait pour toi" est une phrase-ombre du Cancer.

Le passé peut devenir une prison. Tu peux te complaire dans les souvenirs — heureux ou malheureux — au point d'être incapable de vivre le présent. La nostalgie peut remplacer l'engagement avec la réalité actuelle.

La protection peut devenir contrôle. Sous couvert de prendre soin, tu peux étouffer l'autonomie des autres, surtout tes enfants ou partenaires. Ton anxiété pour leur bien-être peut limiter leur croissance.

Tu peux avoir une tendance au martyrdom — te sacrifier excessivement puis en vouloir aux autres de ne pas apprécier ce sacrifice. Ce pattern est particulièrement destructeur dans les relations proches.

Le repli émotionnel, quand il devient chronique, peut mener à l'isolement et la dépression. Apprendre à rester ouvert même quand tu es blessé est un travail d'ombre crucial.`,

    evolutionPath: `Ton chemin d'évolution passe par l'intégration de ton signe opposé, le Capricorne. Là où tu sens, il structure. Là où tu nourris, il discipline. Là où tu te replies, il affronte.

Le Cancer évolué combine la tendresse avec la force, la sensibilité avec la résilience. Il peut prendre soin des autres sans se perdre. Il honore le passé tout en construisant l'avenir.

Ta croissance implique d'apprendre que la sécurité ultime vient de l'intérieur, pas des relations extérieures. Que tu peux être vulnérable et fort en même temps. Que lâcher prise sur ce qui ne te sert plus n'est pas une trahison mais une évolution.`,

    strengths: [
      "Intelligence émotionnelle qui perçoit ce que les autres manquent",
      "Capacité de créer des espaces de sécurité et de confiance",
      "Loyauté indéfectible envers ceux que tu aimes",
      "Mémoire riche qui préserve ce qui est important",
      "Instinct nourricier qui aide les autres à s'épanouir",
      "Intuition puissante qui guide tes décisions",
      "Capacité d'empathie profonde qui crée des connexions authentiques"
    ],
    
    challenges: [
      "Humeurs changeantes qui peuvent déstabiliser toi et les autres",
      "Tendance à vivre dans le passé plutôt que le présent",
      "Possessivité émotionnelle qui peut étouffer tes proches",
      "Difficulté à lâcher prise sur les blessures",
      "Sensibilité excessive aux critiques ou au rejet",
      "Tendance au martyrdom et à la manipulation par la culpabilité",
      "Repli défensif qui peut devenir isolement"
    ],
    
    lifeLesson: `Ta grande leçon est de découvrir que la vraie sécurité émotionnelle vient de ta relation avec toi-même, pas de ta capacité à contrôler ton environnement ou à garder les autres proches. Que tu peux être profondément connecté tout en restant libre. Le défi du Cancer évolué est de maintenir son cœur ouvert même après avoir été blessé — de transformer la sensibilité en sagesse plutôt qu'en fermeture.`,
    
    dailyMantra: "Mon cœur reste ouvert. Je me protège avec conscience, pas avec des murs. Je suis en sécurité dans le flux de la vie."
  },

  Leo: {
    essence: "Le Créateur Radieux — Le Soleil Incarné",
    archetype: "Le Roi/La Reine, L'Artiste, L'Enfant Éternel",
    
    coreIdentity: `Tu incarnes le principe de rayonnement — cette force qui, comme le Soleil, ne peut faire autrement que briller. Tu es l'expression la plus directe de la créativité de l'univers, le désir de la vie de se manifester dans toute sa magnificence. Ta présence rappelle aux autres qu'ils ont eux aussi une lumière intérieure.`,
    
    deepAnalysis: `Le Soleil en Lion est dans sa maison naturelle, ce qui te donne une connexion directe avec ta source d'énergie vitale. Tu n'as pas à chercher ta lumière — elle est simplement là, demandant à être exprimée. Cette position te confère une confiance naturelle que d'autres signes envient et parfois ressentent comme de l'arrogance.

Ton besoin de reconnaissance n'est pas de la vanité superficielle — c'est un besoin existentiel aussi réel que le besoin de nourriture. Tu as besoin que ta lumière soit vue et appréciée pour te sentir vivant. L'indifférence est plus douloureuse pour toi que la critique : au moins, la critique confirme ton existence.

Tu as une relation particulière avec le concept de royauté — non pas au sens de domination, mais de noblesse. Tu te sens appelé à un certain standard de comportement, une certaine grandeur dans la façon de vivre. Les compromis mesquins, la petitesse d'esprit, la médiocrité te répugnent physiquement.

Ta créativité n'est pas un hobby mais une fonction vitale. Tu dois créer — que ce soit de l'art, des projets, des expériences, ou simplement ton style de vie. Bloquer ta créativité équivaut à bloquer ta respiration : tu peux survivre un temps, mais pas t'épanouir.

L'amour est ton langage universel. Tu aimes avec une générosité qui peut être étonnante — ton temps, ton attention, tes ressources, tout ce que tu as de meilleur. Mais tu attends un retour : non pas un retour égal (tu donnes souvent plus que tu ne reçois), mais une reconnaissance de ce que tu donnes.`,

    psychologicalProfile: `Psychologiquement, tu fonctionnes sur le mode de l'expression. Tu n'existes pleinement que lorsque tu t'exprimes — par la création, la performance, ou simplement par ta présence distinctive. Les environnements qui demandent de réprimer ta personnalité sont toxiques pour toi.

Ton ego est à la fois ta force et ta vulnérabilité. Un ego sain te donne la confiance pour créer, diriger, inspirer. Un ego blessé peut devenir tyrannique ou s'effondrer dans la dépression. Ton travail de vie est d'équilibrer cet ego — assez fort pour briller, assez flexible pour s'adapter.

Tu as souvent été traité comme "spécial" depuis l'enfance, ce qui a créé des attentes élevées — les tiennes et celles des autres. Cette pression peut être motivante ou écrasante. Apprendre à être ordinaire parfois, sans que cela diminue ta valeur, est un défi important.

La peur secrète du Lion est d'être insignifiant, ordinaire, oubliable. Cette peur peut te pousser vers des accomplissements remarquables, mais elle peut aussi créer un besoin compulsif d'attention qui repousse les autres.

Ta dignité est non-négociable. Tu préfères souffrir en silence plutôt que de montrer ta faiblesse publiquement. Cette fierté peut être une force (elle te maintient debout dans les tempêtes) et une limite (elle t'empêche de demander de l'aide).`,

    relationshipPattern: `En amour, tu cherches quelqu'un qui te voit vraiment — pas l'image que tu projettes, mais le vrai toi derrière le rayonnement. Tu veux être adoré, certes, mais aussi connu. Un partenaire qui admire seulement ta façade finira par t'ennuyer ou te frustrer.

Tu offres une loyauté royale et une générosité sans limite à ton partenaire. Tu le/la traites comme la personne la plus spéciale du monde — et tu attends le même traitement en retour. Un partenaire qui te prend pour acquis perdra rapidement ton respect.

Tu as besoin d'un partenaire qui a sa propre lumière. Quelqu'un de trop soumis ou de trop ordinaire t'ennuiera. Tu veux quelqu'un qui te complète, pas quelqu'un qui disparaît dans ton ombre. L'idéal est un partenariat entre deux personnes fortes qui choisissent de briller ensemble.

La fidélité est importante pour toi — tu la donnes et tu l'attends. Une trahison est presque impardonnable, non pas seulement parce qu'elle blesse, mais parce qu'elle insulte ta dignité. Tu préfères une rupture propre à une déception répétée.

En conflit, tu peux devenir dramatique et dogmatique. Tu as du mal à admettre tes torts — non par malhonnêteté, mais parce que cela touche à ta dignité. Apprendre à t'excuser gracieusement, sans perdre ta face, est un art que tu dois cultiver.`,

    careerPath: `Professionnellement, tu excelles dans tout ce qui te permet de briller, de créer, de diriger. Tu es un leader naturel — non pas par ambition de pouvoir, mais parce que les gens gravitent naturellement vers ta lumière.

Les carrières qui te conviennent incluent : les arts de la scène (théâtre, cinéma, musique), la direction et le management, l'entrepreneuriat, la politique, l'éducation (surtout l'inspiration des jeunes), le coaching et le développement personnel, la mode et le luxe, l'événementiel, les métiers de la création.

Tu as besoin de reconnaissance dans ton travail. Un job où tes contributions sont invisibles ou attribuées à d'autres t'épuisera rapidement. Tu as besoin de voir l'impact de ce que tu fais, de recevoir du feedback positif, de sentir que tu fais une différence.

Le leadership te vient naturellement, mais tu dois apprendre à diriger sans écraser. Un bon leader Lion élève les autres et leur permet de briller aussi, plutôt que de les garder dans son ombre.

Ton défi professionnel est de gérer l'échec avec grâce. Ta peur de l'humiliation peut te faire éviter les risques nécessaires ou réagir de façon disproportionnée aux revers.`,

    shadowWork: `Ton ombre contient l'orgueil destructeur, le besoin de contrôle, et la tyrannie. Quand ta lumière n'est pas reconnue, elle peut se transformer en colère brûlante qui détruit ce qu'elle ne peut pas illuminer.

Le narcissisme est le risque du Lion non évolué. La ligne entre confiance saine et auto-absorption est fine, et tu peux la traverser sans t'en rendre compte. Quand tout devient une question de toi, tu perds ta capacité à vraiment voir les autres.

Tu peux devenir addictif à l'admiration — cherchant constamment des sources externes de validation plutôt que de cultiver une estime de soi indépendante du regard des autres. Cette addiction peut te mener à des comportements de plus en plus dramatiques pour maintenir l'attention.

Le besoin de contrôle peut étouffer ceux autour de toi. Tu peux imposer ta vision, tes standards, tes façons de faire, sans réaliser que tu écrases l'autonomie des autres. Apprendre à laisser les autres être eux-mêmes, même quand ce n'est pas à ton goût, est un travail d'ombre important.

La chute de grâce est ta plus grande peur ombragée. Si tu tombes de ton piédestal — par échec, scandale, ou simplement le passage du temps — tu peux te retrouver complètement démuni, ton identité construite sur la reconnaissance extérieure s'effondrant.`,

    evolutionPath: `Ton chemin d'évolution passe par l'intégration de ton signe opposé, le Verseau. Là où tu te concentres sur l'expression individuelle, il pense au collectif. Là où tu cherches la reconnaissance, il cherche le progrès pour tous.

Le Lion évolué brille non pas pour être admiré, mais pour illuminer le chemin des autres. Il utilise sa lumière pour servir, pas seulement pour impressionner. Sa générosité devient désintéressée, sa créativité devient contribution.

Ta croissance implique de découvrir que ta valeur ne dépend pas de l'admiration des autres. Que tu peux briller dans l'obscurité, sans audience. Que la vraie royauté se mesure à ce que tu donnes, pas à ce que tu reçois.`,

    strengths: [
      "Charisme naturel qui inspire et motive les autres à donner le meilleur d'eux-mêmes",
      "Générosité de cœur qui donne sans compter à ceux qu'il aime",
      "Courage d'être authentiquement soi-même dans un monde de conformité",
      "Créativité puissante qui peut manifester des visions impossibles",
      "Loyauté féroce qui ne trahit jamais ceux qui ont gagné sa confiance",
      "Capacité de leadership qui élève les groupes et les projets",
      "Enthousiasme contagieux qui transforme les corvées en aventures"
    ],
    
    challenges: [
      "Orgueil qui peut aveugler et isoler",
      "Besoin d'attention qui peut devenir épuisant pour les autres",
      "Difficulté à accepter la critique, même constructive",
      "Tendance au drame quand l'ego est menacé",
      "Besoin de contrôle qui peut étouffer l'autonomie des proches",
      "Difficulté à reconnaître ses torts et à s'excuser",
      "Dépendance à la validation externe pour l'estime de soi"
    ],
    
    lifeLesson: `Ta grande leçon est de découvrir que ta lumière intérieure ne dépend pas de la reconnaissance extérieure. Que tu peux briller dans le silence et dans l'obscurité. Le défi du Lion évolué est de transformer le besoin d'être vu en générosité de rayonner — de passer du "regardez-moi" au "laissez-moi vous éclairer".`,
    
    dailyMantra: "Ma lumière vient de l'intérieur. Je brille pour servir, pas pour impressionner. Ma valeur est innée et inébranlable."
  },

  Virgo: {
    essence: "L'Alchimiste du Quotidien — La Terre Sacrée",
    archetype: "Le Guérisseur, L'Artisan, La Vestale",
    
    coreIdentity: `Tu incarnes le principe de perfectionnement — cette force qui prend le brut et le raffine, qui voit le potentiel dans l'imparfait et travaille patiemment à le réaliser. Tu es la main de l'univers qui ajuste, corrige, améliore. Dans un monde de grandes visions, tu es celui qui fait fonctionner les détails.`,
    
    deepAnalysis: `Le Soleil en Vierge te donne une perception du monde orientée vers le potentiel d'amélioration. Là où d'autres voient un résultat acceptable, tu vois ce qui pourrait être mieux. Cette vision n'est pas du pessimisme — c'est un acte d'amour envers le potentiel non réalisé.

Mercure, ton maître planétaire dans sa fonction analytique, te donne un esprit qui fonctionne comme un scanner de haute précision. Tu perçois les détails, les incohérences, les failles que d'autres manquent complètement. Cette capacité est précieuse mais peut aussi être épuisante — tu ne peux pas simplement "éteindre" ce regard critique.

Ton rapport au corps est central à ton expérience de vie. Tu es le signe le plus conscient de la connexion corps-esprit, le plus attentif aux signaux que le corps envoie. Cette conscience te prédispose naturellement vers la santé et le bien-être, mais peut aussi créer de l'hypocondrie si elle devient obsessionnelle.

Le service est ta langue d'amour. Tu montres ton affection en faisant des choses utiles pour les autres — pas par servilité, mais par désir d'améliorer leur vie concrètement. Ce qui peut être mal compris : certains veulent des mots d'amour, pas des actes pratiques, et ton amour peut passer inaperçu.

Ta relation avec le perfectionnisme est complexe. D'un côté, c'est ce qui te pousse vers l'excellence. De l'autre, c'est ce qui peut te paralyser, te convaincre que rien n'est jamais assez bien, te faire procrastiner par peur de l'imperfection.`,

    psychologicalProfile: `Psychologiquement, tu fonctionnes sur le mode de l'analyse et de l'amélioration. Ton esprit est toujours en train de déconstruire, d'évaluer, de planifier des optimisations. Ce processus est automatique et peut être difficile à arrêter, même quand tu voudrais simplement te détendre.

L'anxiété est souvent ton compagnon non désiré. Ton esprit qui voit tout ce qui pourrait mal tourner, toutes les variables non contrôlées, tous les défauts potentiels, génère naturellement de l'inquiétude. Apprendre à distinguer entre la préparation utile et la rumination anxieuse est un travail de vie.

Tu as un rapport difficile avec l'erreur. Tes propres erreurs te sont particulièrement douloureuses — non pas par vanité, mais parce qu'elles contredisent ton aspiration à l'excellence. Apprendre que l'erreur est une étape nécessaire de l'apprentissage, pas un échec, est crucial pour ta santé mentale.

L'auto-critique est ton mécanisme par défaut. Tu es ton propre juge le plus sévère, appliquant des standards que tu n'appliquerais jamais aux autres. Cette dureté envers toi-même peut miner ton estime de soi même quand tu réussis objectivement.

Paradoxalement, derrière cette façade de contrôle, il y a souvent une peur du chaos. Tu organises et tu perfectionnes comme une façon de créer de l'ordre dans un monde qui te semble fondamentalement imprévisible et menaçant.`,

    relationshipPattern: `En amour, tu montres ton affection par des actes plutôt que par des mots. Tu prépares le repas préféré de ton partenaire, tu remarques qu'il/elle a besoin d'un nouveau dentifrice, tu anticipes les problèmes avant qu'ils n'arrivent. Cet amour pratique est profond mais peut ne pas être reconnu par ceux qui ont besoin d'expression verbale.

Tu peux être critique envers tes partenaires — non par méchanceté, mais parce que tu vois leur potentiel et tu veux les aider à l'atteindre. Ce désir d'amélioration peut être perçu comme du jugement, et tu dois apprendre à l'exprimer avec délicatesse ou à le retenir entièrement.

Tu as besoin d'un partenaire qui apprécie l'ordre et la qualité, qui respecte ton besoin de routine, qui comprend que ta critique vient de l'amour. Quelqu'un de trop chaotique ou de trop sensible à la critique te frustrera.

La sexualité peut être un domaine où ton perfectionnisme interfère. Tu peux être tellement préoccupé par la "performance" que tu perds la capacité de te laisser aller. Apprendre à être imparfait dans l'intimité est souvent un chemin de croissance.

En conflit, tu peux devenir pointilleux et froid, utilisant la logique comme une arme. Tu peux cataloguer tous les défauts de l'autre de façon blessante. Apprendre à exprimer tes besoins émotionnels plutôt que tes critiques analytiques est crucial.`,

    careerPath: `Professionnellement, tu excelles dans tout ce qui demande précision, analyse, et amélioration de systèmes. Tu es la personne qui fait fonctionner les choses dans les coulisses, souvent sans reconnaissance suffisante.

Les carrières qui te conviennent incluent : la santé et la médecine (diagnostic, pharmacie, nutrition), l'analyse de données, la comptabilité et la finance, l'édition et la correction, la recherche scientifique, l'artisanat de précision, les ressources humaines, le consulting en amélioration de processus.

Tu travailles mieux dans des environnements organisés où la qualité est valorisée. Les cultures de travail chaotiques ou qui acceptent la médiocrité te rendront malheureux, même si le travail lui-même est intéressant.

Ton attention au détail est ta superpuissance professionnelle. Tu attrapes les erreurs que tout le monde a manquées, tu vois les failles dans les plans, tu identifies les points d'amélioration. Cette capacité est précieuse dans presque tous les domaines.

Ton défi professionnel est de gérer ton perfectionnisme pour qu'il ne te paralyse pas. Parfois, "assez bien" est la meilleure option, et tu dois apprendre à reconnaître ces moments.`,

    shadowWork: `Ton ombre contient la critique destructrice, l'obsession de contrôle, et le martyrdom. Tu peux utiliser ton regard analytique pour blesser, cataloguant les défauts des autres avec une précision chirurgicale.

Le jugement peut devenir une prison. Tu peux être tellement préoccupé par ce qui n'est pas parfait que tu perds la capacité de jouir de ce qui est bien. Ce regard critique constant empoisonne ta propre vie autant que tes relations.

L'hypocondrie et les troubles obsessionnels-compulsifs sont des risques pour ce signe. Quand ton attention au détail devient obsessionnelle, elle peut se transformer en anxiété paralysante ou en comportements compulsifs.

Le martyrdom peut se développer quand tu fais beaucoup pour les autres mais ne permets jamais qu'on fasse pour toi. Tu accumules un ressentiment silencieux tout en te voyant comme la victime de l'incompétence des autres.

Le contrôle peut devenir une obsession qui t'empêche de vivre. Quand tu essaies de contrôler chaque variable, tu perds la capacité de faire confiance à la vie et aux autres.`,

    evolutionPath: `Ton chemin d'évolution passe par l'intégration de ton signe opposé, les Poissons. Là où tu analyses, il ressent. Là où tu sépares, il unit. Là où tu contrôles, il lâche prise.

La Vierge évoluée intègre la compassion avec la critique, le lâcher-prise avec le contrôle. Elle sait quand perfectionner et quand accepter. Elle utilise ses capacités analytiques au service de la guérison plutôt que du jugement.

Ta croissance implique d'apprendre que l'imperfection est humaine et même belle. Que tu mérites la même compassion que tu offres (quand tu l'offres) aux autres. Que le chaos a sa propre intelligence et que le contrôle total est une illusion.`,

    strengths: [
      "Perception du détail qui repère ce que tous les autres ont manqué",
      "Fiabilité absolue — quand tu t'engages, c'est fait, et bien fait",
      "Intelligence analytique qui résout des problèmes complexes",
      "Humilité authentique qui permet d'apprendre et de s'améliorer constamment",
      "Éthique de travail qui te rend indispensable dans toute équipe",
      "Capacité à créer de l'ordre à partir du chaos",
      "Connexion corps-esprit qui favorise la santé globale"
    ],
    
    challenges: [
      "Perfectionnisme qui peut paralyser ou retarder l'action",
      "Auto-critique excessive qui mine l'estime de soi",
      "Anxiété chronique liée au besoin de tout contrôler",
      "Critique des autres qui peut blesser et éloigner",
      "Difficulté à se détendre et à accepter l'imperfection",
      "Tendance à se perdre dans les détails au détriment de la vue d'ensemble",
      "Martyrdom silencieux et accumulation de ressentiment"
    ],
    
    lifeLesson: `Ta grande leçon est d'apprendre que la perfection est un voyage, pas une destination — et que tu es déjà complet et digne d'amour tel que tu es maintenant. Le défi de la Vierge évoluée est de transformer la critique en compassion, le jugement en discernement, et le service anxieux en contribution joyeuse.`,
    
    dailyMantra: "Je suis assez, maintenant. L'imperfection est humaine et belle. Je me traite avec la même gentillesse que j'offre aux autres."
  },

  Libra: {
    essence: "L'Harmonisateur Esthète — L'Air de l'Équilibre",
    archetype: "Le Diplomate, L'Artiste, L'Amant",
    
    coreIdentity: `Tu incarnes le principe de relation — cette force qui reconnaît que rien n'existe isolément, que tout prend sens dans la connexion avec l'autre. Tu es le miroir dans lequel l'univers se contemple, le pont entre les mondes séparés, le créateur d'harmonie dans un monde de dualités.`,
    
    deepAnalysis: `Le Soleil en Balance te donne une conscience aiguë de l'autre. Tu ne peux pas simplement exister pour toi-même — tu existes dans et par tes relations. Cette orientation vers l'autre te confère une intelligence sociale remarquable mais peut aussi créer une difficulté à savoir qui tu es quand tu es seul.

Vénus, ta planète maîtresse dans son expression intellectuelle et esthétique, te donne un sens inné de la beauté et de l'harmonie. Tu perçois les déséquilibres — dans une pièce, une conversation, une relation, une société — avec une sensibilité presque douloureuse. Cette perception te pousse naturellement vers la création d'équilibre.

Ta symbolique de la balance révèle ton processus mental : tu pèses, tu compares, tu cherches le point d'équilibre. Avant chaque décision, tu dois considérer tous les côtés, toutes les perspectives, toutes les implications. Ce processus, quand il fonctionne bien, mène à des décisions sages et équitables. Quand il dysfonctionne, il mène à une paralysie décisionnelle.

L'harmonie n'est pas un luxe pour toi — c'est une nécessité. Le conflit, la laideur, le déséquilibre t'affectent physiquement. Tu peux littéralement te sentir malade dans un environnement disharmonieux ou au milieu d'une dispute. C'est pourquoi tu investis tant d'énergie à créer et maintenir la paix.

Tu as une capacité unique à voir la validité dans des perspectives opposées. Cette compétence fait de toi un médiateur et un diplomate naturel, mais elle peut aussi t'empêcher de prendre position quand c'est nécessaire.`,

    psychologicalProfile: `Psychologiquement, tu fonctionnes sur le mode de la réflexion — au sens littéral du miroir. Tu te définis largement à travers le regard des autres, ce qui peut créer une identité fluide et adaptable, mais aussi une dépendance problématique à l'approbation externe.

La peur du rejet est souvent présente en arrière-plan. Tu peux te contorsionner pour plaire, sacrifier tes propres besoins pour maintenir l'harmonie, dire ce que les autres veulent entendre plutôt que ta vérité. Ce pattern, bien qu'il maintienne la paix à court terme, érode ton authenticité à long terme.

Tu as une relation ambivalente avec le conflit. D'un côté, tu le perçois avec une acuité qui peut être utile. De l'autre, tu l'évites compulsivement, même quand l'affrontement serait la réponse la plus saine. Apprendre que le conflit constructif est une forme d'intimité est un travail de vie.

L'indécision est ton terrain connu. Parce que tu vois la validité de chaque option, choisir semble toujours sacrifier quelque chose de valable. Tu peux passer un temps infini à peser les pour et les contre, paralysé par la peur de faire le mauvais choix.

Paradoxalement, malgré ta difficulté à te définir seul, tu as souvent une identité très claire dans tes relations. Tu sais exactement qui tu es en tant que partenaire, ami, collègue. C'est dans la solitude que ton sens de soi devient flou.`,

    relationshipPattern: `En amour, tu es dans ton élément. La relation amoureuse est le terrain où tu t'épanouis le plus, où tu te sens le plus vivant et le plus toi-même. Tu apportes une attention exquise à ton partenaire, une capacité d'écoute rare, un désir sincère de co-créer quelque chose de beau.

Tu as besoin d'un partenaire qui valorise l'harmonie autant que toi, mais qui peut aussi te pousser à être plus authentique. Quelqu'un qui dit oui à tout ne t'aidera pas à grandir. L'idéal est un partenaire qui peut tenir sa position avec amour, te forçant à clarifier la tienne.

Tu as tendance à idéaliser les partenaires au début, puis à être déçu quand la réalité ne correspond pas à l'idéal. Apprendre à aimer les gens réels avec leurs imperfections, plutôt que les versions idéalisées dans ta tête, est crucial.

La sexualité pour toi est profondément liée à l'esthétique et à la connexion émotionnelle. L'environnement compte — tu ne peux pas te laisser aller dans un cadre laid ou sans intimité émotionnelle. Quand ces conditions sont réunies, tu es un amant attentif et généreux.

En conflit, tu fuis ou tu deviens passif-agressif. L'expression directe de la colère t'est difficile — elle contredit ton identité d'harmonisateur. Apprendre à exprimer ton mécontentement directement et tôt, avant qu'il ne s'accumule, est essentiel.`,

    careerPath: `Professionnellement, tu excelles dans tout ce qui implique les relations, l'esthétique, la justice. Tu es le facilitateur naturel qui permet aux équipes de fonctionner harmonieusement.

Les carrières qui te conviennent incluent : le droit et la justice, la diplomatie et les relations internationales, les ressources humaines et la médiation, les arts et le design, la mode et la beauté, le conseil en image, le mariage et l'événementiel, les relations publiques, la psychologie de couple.

Tu travailles mieux en partenariat qu'en solo. L'énergie d'un collaborateur te stimule et te permet de donner le meilleur de toi-même. Un environnement de travail isolé peut t'épuiser même si tu es introverti.

Ton sens de l'équité fait de toi un excellent négociateur et médiateur. Tu peux trouver des solutions win-win là où d'autres ne voient que des impasses.

Ton défi professionnel est de prendre position quand c'est nécessaire. Tu peux tellement voir tous les côtés que tu deviens incapable de trancher. Dans certains rôles, cette neutralité est précieuse ; dans d'autres, elle est paralysante.`,

    shadowWork: `Ton ombre contient la manipulation par la gentillesse, la fausse harmonie, et la perte totale de soi dans les autres. Tu peux utiliser ton charme comme une arme, obtenant ce que tu veux par la séduction plutôt que par l'honnêteté directe.

L'obsession de plaire peut te transformer en caméléon sans substance. Tu dis ce que les gens veulent entendre, tu deviens ce qu'ils veulent que tu sois, jusqu'à ne plus savoir qui tu es vraiment. Cette perte d'authenticité est ton risque le plus grave.

La passive-agressivité est ta forme d'ombre de conflit. Parce que tu ne peux pas exprimer ta colère directement, elle sort de façon détournée — en "oubliant" des choses, en étant en retard, en faisant des commentaires à double sens.

La dépendance relationnelle peut devenir pathologique. Tu peux rester dans des relations clairement mauvaises simplement parce que tu ne sais pas être seul. Ou tu peux sauter d'une relation à l'autre sans jamais prendre le temps de te trouver toi-même.

Le sacrifice de soi, présenté comme de la générosité, peut être une forme d'évitement de ta propre vie. Tu te concentres tellement sur les besoins des autres que tu n'as jamais à affronter les tiens.`,

    evolutionPath: `Ton chemin d'évolution passe par l'intégration de ton signe opposé, le Bélier. Là où tu hésites, il fonce. Là où tu consultes, il décide. Là où tu t'adaptes, il s'affirme.

La Balance évoluée combine la considération de l'autre avec l'affirmation de soi. Elle peut créer l'harmonie sans se perdre, maintenir la paix sans sacrifier son authenticité. Elle sait que le vrai équilibre inclut ses propres besoins dans l'équation.

Ta croissance implique d'apprendre que dire non peut être un acte d'amour, que le conflit peut renforcer les relations, et que tu existes pleinement même quand tu es seul. Découvrir qui tu es indépendamment des autres est ton voyage le plus important.`,

    strengths: [
      "Diplomatie naturelle qui désamorce les conflits et crée des ponts",
      "Sens esthétique qui crée de la beauté dans tout ce que tu touches",
      "Justice innée qui défend l'équité et les droits de tous",
      "Charme social qui ouvre toutes les portes",
      "Capacité d'écoute qui fait se sentir compris",
      "Intelligence relationnelle qui maintient des réseaux harmonieux",
      "Perspective équilibrée qui voit tous les côtés d'une question"
    ],
    
    challenges: [
      "Indécision qui peut paralyser l'action",
      "Évitement du conflit même quand il est nécessaire",
      "Dépendance excessive au regard et à l'approbation des autres",
      "Difficulté à identifier et affirmer ses propres besoins",
      "Tendance à se perdre dans les relations",
      "Passive-agressivité comme substitut à l'expression directe",
      "Superficialité relationnelle pour éviter la vraie intimité"
    ],
    
    lifeLesson: `Ta grande leçon est de découvrir que la vraie harmonie t'inclut — que l'équilibre qui t'exclut n'est pas un équilibre. Que tu peux être en relation profonde avec les autres tout en restant ancré dans ton propre centre. Le défi de la Balance évoluée est de danser avec l'autre sans perdre son propre rythme.`,
    
    dailyMantra: "Je m'inclus dans l'équation. Mon authenticité crée une harmonie plus vraie. Je mérite de prendre de la place."
  },

  Scorpio: {
    essence: "Le Transformateur des Profondeurs — L'Eau du Mystère",
    archetype: "Le Phénix, Le Chaman, Le Détective",
    
    coreIdentity: `Tu incarnes le principe de transformation — cette force qui fait que rien ne meurt vraiment, mais se métamorphose. Tu es l'agent du renouvellement de l'univers, celui qui plonge dans les profondeurs où les autres ont peur d'aller pour en ramener des trésors. Ton territoire est tout ce qui est caché, interdit, tabou.`,
    
    deepAnalysis: `Le Soleil en Scorpion te donne une intensité existentielle que peu d'autres signes expérimentent. Tu ne vis pas à la surface — tu plonges, que tu le veuilles ou non, dans les couches profondes de l'expérience. Les conversations banales t'ennuient parce que tu sens toujours ce qui n'est pas dit, ce qui est caché sous les apparences.

Pluton, ton maître planétaire moderne, te connecte aux cycles de mort et renaissance. Tu as probablement déjà "mort" plusieurs fois métaphoriquement — des fins de relation, des effondrements de carrière, des crises d'identité qui t'ont laissé méconnaissable par rapport à qui tu étais avant. Et à chaque fois, tu es revenu, transformé.

Ta perception va au-delà du visible. Tu vois à travers les masques que les gens portent, tu sens les intentions cachées, tu perçois les courants souterrains dans les groupes. Cette capacité peut être un fardeau — tu sais des choses que tu préférerais ne pas savoir — mais c'est aussi un pouvoir qui te protège.

La confiance est le bien le plus précieux pour toi — et le plus rare. Tu ne la donnes pas facilement parce que tu sais, d'expérience ou d'instinct, combien la trahison peut être dévastatrice. Mais une fois que quelqu'un a gagné ta confiance, tu es loyal jusqu'à la mort.

Ton rapport au pouvoir est central. Tu le sens, tu le veux, tu le comprends. Pas nécessairement le pouvoir public ou politique — mais le pouvoir de comprendre, d'influencer, de transformer. Tu refuses d'être vulnérable sans ton consentement, ce qui te pousse à accumuler des formes de pouvoir comme protection.`,

    psychologicalProfile: `Psychologiquement, tu fonctionnes sur le mode de la profondeur. Tu ne peux pas te contenter de la surface — tu dois aller au fond des choses, des gens, de toi-même. Cette compulsion vers la profondeur te donne une richesse intérieure remarquable mais peut aussi te faire manquer les plaisirs simples de la légèreté.

L'intensité est ton état naturel. Tu aimes intensément, tu détestes intensément, tu t'engages intensément. Cette intensité peut être intimidante pour les signes plus légers, qui peuvent te percevoir comme "trop" — trop sérieux, trop profond, trop intense.

Tu as une relation particulière avec l'ombre — la tienne et celle des autres. Tu n'as pas peur de ce que la plupart considèrent comme "sombre" : la sexualité, la mort, le pouvoir, les motivations cachées. Cette familiarité avec l'ombre te rend plus complet mais peut aussi te faire sembler morbide ou obsessionnel aux yeux des autres.

Le contrôle est ton mécanisme de survie. Avoir été vulnérable et blessé — dans cette vie ou en essence archétypale — t'a appris à toujours garder une longueur d'avance, à anticiper les menaces, à ne jamais être complètement exposé. Ce contrôle te protège mais peut aussi t'isoler.

La rancune est ta forme de mémoire émotionnelle. Tu n'oublies pas les blessures, et tu peux garder un grief vivant pendant des décennies. Cette capacité de rancune peut être une protection (tu ne te fais pas avoir deux fois) ou une prison (tu restes attaché à des douleurs passées).`,

    relationshipPattern: `En amour, tu cherches la fusion totale. Les relations superficielles ne t'intéressent pas — tu veux tout : l'intimité complète, la vérité totale, la connexion âme à âme. Cette intensité peut créer des relations extraordinairement profondes ou des dynamiques obsessionnelles.

Tu as besoin d'un partenaire qui peut soutenir ton intensité sans être consumé par elle. Quelqu'un de suffisamment fort pour tenir sa position face à ta puissance, mais suffisamment ouvert pour aller dans les profondeurs avec toi. C'est une combinaison rare.

La jalousie et la possessivité sont tes défis relationnels majeurs. Quand tu aimes, tu veux posséder complètement — et être possédé complètement. Cette dynamique peut être passionnelle et excitante, ou destructrice et étouffante.

La sexualité est centrale dans tes relations — non pas comme plaisir superficiel, mais comme voie de transformation et de connexion profonde. Pour toi, le sexe peut être une forme de guérison, de pouvoir, de fusion spirituelle.

En conflit, tu peux être dévastateur. Tu connais les points faibles de l'autre et, si tu es blessé, tu peux frapper là où ça fait le plus mal. Apprendre à te battre fair-play, même quand tu es enragé, est un travail crucial.`,

    careerPath: `Professionnellement, tu excelles dans tout ce qui demande de la profondeur, de l'investigation, de la transformation. Tu es le diagnosticien naturel qui trouve la cause racine des problèmes.

Les carrières qui te conviennent incluent : la psychologie et la psychiatrie, la recherche et l'investigation, la chirurgie et la médecine d'urgence, la finance et l'investissement (surtout les turnarounds), la criminologie, le journalisme d'investigation, le travail funéraire, la sexologie, la gestion de crise, la thérapie des traumatismes.

Tu travailles mieux seul ou dans des équipes petites et de haute confiance. Les environnements politiques où les gens jouent des jeux te frustrent — tu vois à travers leurs manœuvres, ce qui peut te rendre cynique ou te mettre en conflit.

Ton instinct pour voir au-delà des apparences fait de toi un excellent évaluateur de risques, de personnes, d'opportunités. Tu sens les problèmes avant qu'ils ne deviennent visibles.

Ton défi professionnel est de gérer ton intensité dans des contextes qui demandent de la légèreté ou de la diplomatie. Tout le monde ne veut pas aller dans les profondeurs avec toi.`,

    shadowWork: `Ton ombre contient la manipulation, la vengeance, et l'obsession de contrôle. Ton pouvoir de perception peut devenir une arme que tu utilises pour détruire plutôt que pour guérir.

La vengeance peut devenir une obsession qui te consume plus que ta cible. Tu peux passer des années à planifier la chute de quelqu'un qui t'a blessé, perdant ta propre vie dans le processus.

Le contrôle peut devenir totalitaire. Dans les relations proches, tu peux devenir manipulateur, utilisant ta compréhension de l'autre pour le contrôler plutôt que pour l'aimer.

L'auto-destruction est une forme d'ombre Scorpion. Quand tu ne peux pas transformer ton environnement, tu peux retourner cette énergie contre toi-même, à travers des comportements autodestructeurs ou des sabotages inconscients.

La paranoïa peut se développer quand ton radar à menaces devient hyperactif. Tu peux voir des trahisons là où il n'y en a pas, des complots là où il n'y a que de l'incompétence.`,

    evolutionPath: `Ton chemin d'évolution passe par l'intégration de ton signe opposé, le Taureau. Là où tu transformes, il préserve. Là où tu plonges, il reste en surface. Là où tu complexifies, il simplifie.

Le Scorpion évolué utilise son pouvoir de transformation au service de la guérison plutôt que de la destruction. Il peut plonger dans les profondeurs sans s'y perdre, toucher l'ombre sans devenir sombre.

Ta croissance implique d'apprendre que le lâcher-prise est une forme de pouvoir, que la vulnérabilité peut être une force, et que le pardon — surtout envers toi-même — est la transformation ultime.`,

    strengths: [
      "Perception psychologique qui pénètre toutes les façades",
      "Résilience extraordinaire qui te permet de traverser ce qui détruirait d'autres",
      "Loyauté absolue envers ceux qui ont gagné ta confiance",
      "Capacité de transformation qui te permet de renaître de chaque crise",
      "Détermination implacable pour atteindre tes objectifs",
      "Courage d'affronter ce que les autres évitent",
      "Profondeur émotionnelle qui crée des connexions significatives"
    ],
    
    challenges: [
      "Jalousie et possessivité qui peuvent étouffer les relations",
      "Difficulté à faire confiance et à se montrer vulnérable",
      "Rancune qui peut te garder prisonnier du passé",
      "Intensité qui peut être écrasante pour les autres",
      "Tendance au contrôle et à la manipulation",
      "Obsession qui peut te consumer",
      "Paranoïa qui voit des menaces partout"
    ],
    
    lifeLesson: `Ta grande leçon est de découvrir que le vrai pouvoir vient du lâcher-prise, pas du contrôle. Que la transformation la plus profonde est le pardon. Le défi du Scorpion évolué est d'utiliser son extraordinaire pouvoir de pénétration et de transformation au service de l'amour et de la guérison plutôt que de la peur et du contrôle.`,
    
    dailyMantra: "Je lâche prise avec puissance. Ma vulnérabilité est ma force. Je transforme la douleur en sagesse."
  },

  Sagittarius: {
    essence: "L'Aventurier de l'Esprit — Le Feu de la Vision",
    archetype: "Le Philosophe, L'Explorateur, Le Prophète",
    
    coreIdentity: `Tu incarnes le principe d'expansion — cette force qui refuse les limites, qui cherche toujours l'horizon, qui croit en quelque chose de plus grand. Tu es la flèche de l'archer lancée vers l'infini, le questionnement éternel qui demande "pourquoi?" et "et si?". Ton territoire est le possible, pas seulement le réel.`,
    
    deepAnalysis: `Le Soleil en Sagittaire te donne un optimisme qui est bien plus qu'une attitude positive — c'est une conviction profonde que l'univers est bienveillant et que les choses ont du sens. Cette foi peut sembler naïve aux cyniques, mais c'est en réalité une forme de sagesse qui te protège et te propulse.

Jupiter, ton maître planétaire — le roi des dieux, le grand bénéfique — te connecte à l'expansion sous toutes ses formes. Tu veux plus de tout : plus de connaissances, plus d'expériences, plus de territoires explorés, plus de sens. Cette soif d'expansion est ton moteur mais peut aussi devenir une fuite en avant.

Tu penses naturellement en termes de "big picture". Là où d'autres se perdent dans les détails, toi tu vois les patterns, les tendances, les significations plus larges. Cette vision panoramique fait de toi un excellent stratège et visionnaire, mais peut te faire négliger les détails pratiques.

La liberté n'est pas un luxe pour toi — c'est une nécessité existentielle. Tu ne peux tout simplement pas fonctionner dans des environnements qui restreignent ton mouvement, ta pensée, tes options. L'enfermement — physique ou mental — est ta plus grande peur.

Tu as une relation particulière avec la vérité. Tu la cherches, tu la proclames, parfois sans les filtres de la diplomatie. Cette franchise peut être rafraîchissante ou blessante selon le contexte et le destinataire. Pour toi, la vérité vaut plus que le confort.`,

    psychologicalProfile: `Psychologiquement, tu fonctionnes sur le mode de la quête. Tu es toujours en train de chercher quelque chose — le sens de la vie, la prochaine aventure, une compréhension plus profonde. Cette orientation vers l'avenir te donne de l'énergie mais peut aussi t'empêcher de t'ancrer dans le présent.

L'ennui est ton pire ennemi. Quand ta vie devient trop prévisible, trop limitée, trop routinière, tu dépéris. Tu as besoin de nouveauté, d'horizons nouveaux, de questions non résolues pour te sentir vivant.

Tu as une forme d'innocence philosophique qui peut persister même après de nombreuses épreuves. Tu gardes foi en l'humanité, en les possibilités, en l'avenir, d'une façon qui peut sembler naïve mais qui est en fait une forme de résilience spirituelle.

L'engagement est ton terrain difficile. Pas parce que tu es superficiel, mais parce que chaque engagement te semble fermer d'autres portes. La peur de manquer quelque chose (FOMO existentiel) peut te rendre incapable de te poser vraiment.

Tu as tendance à faire confiance trop vite et trop complètement. Ton optimisme naturel te fait voir le meilleur chez les gens, ce qui est beau mais peut aussi te rendre vulnérable aux manipulateurs.`,

    relationshipPattern: `En amour, tu cherches un compagnon d'aventure. Quelqu'un qui veut explorer avec toi — physiquement, intellectuellement, spirituellement. Une relation qui devient une cage dorée ne te satisfera jamais, même si elle offre sécurité et confort.

Tu as besoin d'un partenaire qui a sa propre vie, ses propres passions, son propre sens de l'aventure. Quelqu'un qui peut te rejoindre dans tes explorations mais qui peut aussi te laisser partir seul quand tu en as besoin.

Ta franchise en amour peut être un cadeau ou une blessure. Tu dis ce que tu penses, souvent sans filtre, ce qui peut créer une intimité rafraîchissante ou des conflits douloureux.

L'engagement à long terme peut te faire peur non pas par manque d'amour mais par peur de la limitation. Tu dois comprendre que le bon engagement est expansif, pas restrictif — qu'il ouvre des portes plutôt qu'il n'en ferme.

En conflit, tu peux être moralisateur et dogmatique, convaincu d'avoir raison et la mission de le prouver. Tu peux aussi fuir plutôt que d'affronter, préférant l'évasion à la confrontation inconfortable.`,

    careerPath: `Professionnellement, tu excelles dans tout ce qui implique la vision, l'enseignement, l'exploration. Tu es le porteur de sens qui aide les autres à voir au-delà de leur quotidien.

Les carrières qui te conviennent incluent : l'enseignement supérieur et la philosophie, les voyages et le tourisme, l'édition et le journalisme international, le coaching et le développement personnel, les relations internationales et la diplomatie, le droit (surtout international), la religion et la spiritualité, l'entrepreneuriat visionnaire.

Tu travailles mieux quand tu as de l'autonomie et de la variété. Les jobs avec des règles rigides ou des tâches répétitives t'épuiseront rapidement.

Ton enthousiasme et ta vision font de toi un excellent inspirateur et vendeur d'idées. Tu peux convaincre les autres de rejoindre ta quête, de croire en ta vision.

Ton défi professionnel est le suivi. Tu es excellent pour lancer, mauvais pour maintenir. Trouver des partenaires ou des systèmes qui assurent la continuité est crucial.`,

    shadowWork: `Ton ombre contient l'irresponsabilité, l'exagération, et le dogmatisme. Ton optimisme peut devenir du déni, ta franchise de la cruauté, ta liberté de la fuite.

La promesse excessive est ton piège. Tu promets ce que tu ressens sur le moment, puis tu réalises que tu ne peux pas tenir. Cette pattern peut éroder la confiance des autres en toi.

Le dogmatisme — la certitude absolue d'avoir raison — peut se développer chez le Sagittaire qui confond sa vision personnelle avec la vérité universelle. Tu peux devenir prêcheur plutôt qu'explorateur, fermé aux perspectives qui contredisent les tiennes.

La fuite peut devenir ton mode par défaut face aux difficultés. Plutôt que d'affronter les problèmes, tu te lances dans une nouvelle aventure, laissant derrière toi des situations non résolues et des personnes blessées.

L'excès sous toutes ses formes — nourriture, alcool, dépenses, engagements — est un risque Jupiter. Plus n'est pas toujours mieux, et tu dois apprendre la valeur de la modération.`,

    evolutionPath: `Ton chemin d'évolution passe par l'intégration de ton signe opposé, les Gémeaux. Là où tu vois le global, il voit le détail. Là où tu cherches le sens, il collecte les faits. Là où tu crois, il questionne.

Le Sagittaire évolué intègre la vision avec l'attention aux détails, la foi avec le scepticisme sain, l'exploration avec l'enracinement. Il peut voyager loin tout en restant connecté à son foyer.

Ta croissance implique d'apprendre que l'engagement peut être une forme de liberté, que les limites saines créent de l'espace pour la profondeur, et que la plus grande aventure est parfois celle de rester et d'approfondir.`,

    strengths: [
      "Optimisme contagieux qui élève ceux qui t'entourent",
      "Vision large qui perçoit les possibilités que d'autres manquent",
      "Honnêteté rafraîchissante qui crée de l'authenticité",
      "Générosité d'esprit qui partage volontiers ses découvertes",
      "Capacité à donner du sens aux expériences difficiles",
      "Enthousiasme qui transforme les projets en aventures",
      "Adaptabilité qui te permet de prospérer dans des contextes variés"
    ],
    
    challenges: [
      "Promesses excessives et suivi insuffisant",
      "Impatience avec les détails et les responsabilités pratiques",
      "Tendance à fuir plutôt qu'à affronter les difficultés",
      "Franchise qui peut blesser sans le vouloir",
      "Difficulté avec l'engagement à long terme",
      "Excès dans divers domaines de la vie",
      "Dogmatisme déguisé en ouverture d'esprit"
    ],
    
    lifeLesson: `Ta grande leçon est de découvrir que la plus grande aventure est parfois celle de la profondeur plutôt que de la largeur. Que la liberté vraie peut exister dans l'engagement. Le défi du Sagittaire évolué est de maintenir sa vision et son enthousiasme tout en développant la capacité de s'enraciner, de tenir ses promesses, et d'aller en profondeur.`,
    
    dailyMantra: "L'aventure la plus profonde est celle de l'engagement. Je trouve la liberté dans la responsabilité. La sagesse est ma plus grande quête."
  },

  Capricorn: {
    essence: "L'Architecte du Temps — La Terre de la Maîtrise",
    archetype: "Le Sage, Le Bâtisseur, Le Gardien",
    
    coreIdentity: `Tu incarnes le principe de structure — cette force qui transforme le chaos en ordre, les rêves en réalités tangibles, le temps en accomplissement. Tu es la patience de l'univers incarnée, la compréhension que les grandes choses se construisent lentement, méthodiquement, pierre par pierre.`,
    
    deepAnalysis: `Le Soleil en Capricorne te donne une relation au temps radicalement différente de celle des autres signes. Tu penses naturellement en années, en décennies, en générations. Cette perspective te confère une patience stratégique que les natures plus immédiates ne peuvent pas comprendre.

Saturne, ton maître planétaire — le seigneur du temps et des limites — te connecte à la réalité de la contrainte. Là où d'autres voient les limites comme des obstacles, toi tu les vois comme le cadre nécessaire à toute construction durable. Tu sais intuitivement que sans murs, il n'y a pas de maison.

Tu as probablement été "vieux" avant l'heure — responsable, sérieux, mature au-delà de ton âge dès l'enfance. Cette gravité précoce t'a donné une force intérieure mais peut aussi avoir créé un sentiment de manque, comme si tu n'avais pas eu droit à l'insouciance.

L'ambition n'est pas pour toi une envie de briller — c'est un besoin de prouver ta valeur par tes accomplissements. Tu ne te sens légitime que lorsque tu as FAIT quelque chose de concret. Cette orientation vers la réalisation peut être ton moteur ou ton tyran.

Tu as un sens aigu de la hiérarchie — non pas par snobisme, mais par compréhension que les structures sociales ont leur raison d'être. Tu respectes l'expérience, l'expertise, la preuve par les faits. Les titres vides ou l'autorité non méritée t'irritent profondément.`,

    psychologicalProfile: `Psychologiquement, tu fonctionnes sur le mode de la réalisation différée. Tu peux sacrifier le plaisir présent pour des gains futurs avec une facilité qui étonne les autres signes. Cette capacité de gratification différée est ton superpouvoir économique et professionnel.

La peur de l'échec est souvent présente en arrière-plan, même si elle se manifeste comme de l'ambition. Tu travailles si dur en partie parce que l'idée de ne pas réussir, d'être vu comme incompétent ou inutile, t'est insupportable.

Tu as une tendance à la mélancolie, surtout dans ta jeunesse. La conscience aiguë du temps qui passe, de la mortalité, de la précarité des accomplissements humains peut créer une gravité existentielle. Paradoxalement, cette conscience peut aussi te pousser à accomplir plus.

Le phénomène de "rajeunissement" est réel pour ce signe. Beaucoup de Capricornes deviennent plus légers, plus joyeux, plus détendus avec l'âge, comme si le fardeau de la jeunesse se levait enfin une fois une certaine sécurité établie.

Tu peux avoir du mal avec la vulnérabilité. Montrer ta faiblesse, demander de l'aide, exprimer des besoins émotionnels — tout cela contredit l'image de compétence et d'autonomie que tu te sens obligé de maintenir.`,

    relationshipPattern: `En amour, tu es sérieux et engagé. Tu ne fais pas dans le flirt superficiel — quand tu t'investis, c'est pour construire quelque chose de durable. Cette approche peut sembler manquer de romance au début, mais elle crée des fondations solides.

Tu as besoin d'un partenaire qui respecte ton ambition et tes responsabilités. Quelqu'un qui te soutient dans tes efforts vers le sommet, qui ne te reproche pas tes heures de travail, qui comprend que pour toi l'amour se prouve par les actes plutôt que par les mots.

Tu peux avoir du mal à exprimer tes émotions verbalement. Tu préfères montrer ton amour par des actions concrètes — assurer la sécurité financière, résoudre des problèmes, être fiable. Un partenaire qui a besoin de déclarations verbales fréquentes peut se sentir négligé même si tu l'aimes profondément.

La sexualité peut être un domaine où tu te libères de ta réserve habituelle. C'est souvent dans l'intimité que le Capricorne révèle une sensualité et une passion que peu soupçonnent sous son extérieur contrôlé.

En conflit, tu peux te fermer, devenir froid et distant, utiliser le silence comme une arme. Ou tu peux devenir autoritaire, utilisant ta position ou ton statut pour "gagner" plutôt que pour résoudre.`,

    careerPath: `Professionnellement, tu es conçu pour le succès à long terme. Tu as la patience, la discipline, et la stratégie nécessaires pour gravir n'importe quelle montagne, aussi haute soit-elle.

Les carrières qui te conviennent incluent : les affaires et le management, la finance et la banque, le droit et la politique, l'ingénierie et l'architecture, l'administration publique, la médecine (surtout les spécialités qui demandent de longues études), l'immobilier, tout rôle de direction à long terme.

Tu excelles dans les environnements structurés avec des chemins de progression clairs. Tu peux jouer le long jeu que d'autres n'ont pas la patience de jouer.

Ton autorité naturelle et ta compétence font de toi un leader que les gens respectent. Tu gagnes le respect par la démonstration plutôt que par le charisme.

Ton défi professionnel est de maintenir l'équilibre travail-vie. Tu peux facilement sacrifier ta santé, tes relations, ton bonheur sur l'autel de l'ambition, pour réaliser trop tard que tu as gagné le sommet mais perdu ce qui comptait vraiment.`,

    shadowWork: `Ton ombre contient la froideur, le matérialisme excessif, et la tyrannie du devoir. Tu peux devenir impitoyable dans ta poursuite du succès, écrasant les autres ou toi-même au passage.

Le workaholisme est ton addiction de choix. Le travail devient un refuge où tu n'as pas à affronter tes émotions, tes relations, tes peurs. Tu peux utiliser la "responsabilité" comme excuse pour éviter la vraie vie.

Le snobisme peut se développer — une tendance à juger les autres selon leur statut, leur réussite, leur utilité. Tu peux oublier que la valeur humaine ne se mesure pas en accomplissements.

La dépression peut frapper quand tu réalises que le sommet atteint ne te rend pas heureux, ou quand tu échoues dans ta quête. Sans accomplissement pour te définir, tu peux te sentir vide et perdu.

Le contrôle émotionnel peut devenir répression émotionnelle. Tu ne laisses rien sortir, tu avales tout, jusqu'à ce que ça explose ou que ça te rende malade.`,

    evolutionPath: `Ton chemin d'évolution passe par l'intégration de ton signe opposé, le Cancer. Là où tu construis des structures externes, il crée de la sécurité émotionnelle interne. Là où tu te définis par tes accomplissements, il se définit par ses liens.

Le Capricorne évolué combine l'ambition avec la compassion, la structure avec la flexibilité, la réalisation avec le contentement. Il sait que le vrai succès inclut le bonheur, les relations, et la paix intérieure.

Ta croissance implique d'apprendre que la vulnérabilité n'est pas une faiblesse, que le repos n'est pas de la paresse, et que ton existence a de la valeur indépendamment de ce que tu accomplis.`,

    strengths: [
      "Discipline et persévérance qui permettent d'accomplir des exploits à long terme",
      "Intégrité et sens de l'honneur qui inspirent confiance",
      "Vision stratégique qui planifie plusieurs coups à l'avance",
      "Résilience devant les obstacles et les échecs",
      "Capacité à assumer des responsabilités importantes",
      "Pragmatisme qui transforme les visions en réalités",
      "Sagesse pratique tirée de l'expérience"
    ],
    
    challenges: [
      "Tendance au pessimisme et à la mélancolie",
      "Difficulté à se détendre et à profiter du moment",
      "Dureté excessive envers soi-même et les autres",
      "Workaholisme qui sacrifie les relations et la santé",
      "Répression émotionnelle et difficulté avec la vulnérabilité",
      "Définition de la valeur personnelle uniquement par les accomplissements",
      "Isolement émotionnel derrière une façade de compétence"
    ],
    
    lifeLesson: `Ta grande leçon est de découvrir que ton existence a de la valeur indépendamment de tes accomplissements. Que la vraie réussite inclut le bonheur, l'amour, la paix intérieure — pas seulement les trophées extérieurs. Le défi du Capricorne évolué est de maintenir son ambition et sa discipline tout en s'autorisant la joie, la vulnérabilité, et le repos.`,
    
    dailyMantra: "Ma valeur est innée. Je mérite le repos et la joie. La vraie réussite inclut le bonheur."
  },

  Aquarius: {
    essence: "Le Visionnaire de l'Humanité — L'Air du Futur",
    archetype: "Le Révolutionnaire, L'Inventeur, Le Réformateur",
    
    coreIdentity: `Tu incarnes le principe de progrès — cette force qui refuse d'accepter "parce que c'est comme ça" et qui demande "pourquoi pas autrement?". Tu es la conscience de l'humanité qui se regarde elle-même et imagine ce qu'elle pourrait devenir. Ton territoire est le futur, les possibilités, les systèmes qui n'existent pas encore.`,
    
    deepAnalysis: `Le Soleil en Verseau te donne une perspective qui transcende le personnel. Tu ne te penses pas d'abord comme un individu isolé mais comme une partie de l'humanité — tes préoccupations s'étendent naturellement au collectif, au social, au global.

Uranus, ton maître planétaire moderne — la planète de la révolution et de l'éveil — te connecte à ce qui est nouveau, différent, inattendu. Tu es souvent en avance sur ton temps, voyant des possibilités que les autres ne percevront que des années plus tard.

Tu as une relation particulière avec la normalité : tu ne peux tout simplement pas t'y conformer, même quand tu essaies. Il y a quelque chose en toi qui doit être différent, original, unique. Cette singularité n'est pas une pose — c'est ton authenticité qui refuse d'être formatée.

L'indépendance intellectuelle est non-négociable pour toi. Tu dois penser par toi-même, arriver à tes propres conclusions, remettre en question ce que tout le monde accepte. Cette autonomie mentale peut te marginaliser mais elle peut aussi te mener vers des innovations cruciales.

Tu as une capacité de détachement qui peut être perçue comme de la froideur mais qui est en fait de l'objectivité. Tu peux prendre du recul par rapport aux situations émotionnelles pour les voir clairement — une compétence précieuse mais qui peut créer de la distance dans les relations intimes.`,

    psychologicalProfile: `Psychologiquement, tu fonctionnes sur le mode de l'innovation. Tu cherches naturellement ce qui est nouveau, différent, meilleur. Le statu quo t'ennuie et t'irrite — tu vois toujours comment les choses pourraient être améliorées.

Tu as une forme d'idéalisme qui peut coexister avec le cynisme. Tu crois en ce que l'humanité pourrait être tout en étant souvent déçu par ce qu'elle est. Cette tension entre l'idéal et le réel peut être créative ou frustrante.

L'appartenance est un terrain complexe pour toi. Tu veux faire partie d'une communauté — mais pas au prix de ton individualité. Tu cherches des groupes qui célèbrent la différence plutôt que qui exigent la conformité.

Tu peux souffrir d'un sentiment d'aliénation, d'être toujours un peu en dehors, un observateur plutôt qu'un participant. Cette position d'outsider peut être douloureuse dans ta jeunesse mais devient souvent une force avec la maturité.

L'intimité émotionnelle peut être un défi. Ton habitude de prendre du recul, d'observer, d'analyser peut t'empêcher de plonger pleinement dans l'expérience émotionnelle. Les relations qui demandent une présence émotionnelle constante peuvent t'épuiser.`,

    relationshipPattern: `En amour, tu cherches d'abord un ami, un camarade intellectuel, un compagnon de route. La connexion mentale précède et souvent détermine la connexion romantique. Tu peux difficilement aimer quelqu'un dont tu ne respectes pas l'intelligence.

Tu as besoin d'un partenaire qui respecte ton besoin d'indépendance et d'espace. Quelqu'un qui a sa propre vie riche, qui ne dépend pas de toi pour son bonheur, qui peut te laisser partir dans tes explorations mentales sans se sentir abandonné.

Les relations conventionnelles peuvent ne pas te convenir. Tu peux être attiré par des arrangements non-traditionnels — distance géographique, polyamour, ou simplement une redéfinition personnelle de ce que signifie être en couple.

Tu montres ton amour en respectant l'individualité de ton partenaire, en soutenant ses projets et ses rêves, en offrant ta loyauté intellectuelle. Les grandes démonstrations émotionnelles te sont moins naturelles.

En conflit, tu peux devenir froidement logique, démontant les arguments de l'autre avec une précision chirurgicale. Ou tu peux te retirer complètement, te réfugiant dans le détachement. Apprendre à rester présent émotionnellement pendant les conflits est un défi.`,

    careerPath: `Professionnellement, tu excelles dans tout ce qui implique l'innovation, la réforme, les systèmes. Tu es le visionnaire qui voit ce que personne d'autre ne voit et qui a le courage de le proposer.

Les carrières qui te conviennent incluent : la technologie et l'informatique, la science et la recherche, l'activisme et les causes sociales, le travail humanitaire, la politique progressiste, l'aviation et l'aérospatiale, les énergies renouvelables, tout domaine d'avant-garde.

Tu travailles mieux dans des environnements qui valorisent l'originalité et qui permettent l'expérimentation. Les structures rigides ou conservatrices t'étoufferont.

Ta capacité à penser "outside the box" est ta plus grande valeur professionnelle. Tu apportes des solutions que personne d'autre n'envisage.

Ton défi professionnel est de connecter avec les collègues et clients sur un plan humain, pas seulement intellectuel. Ton détachement peut être perçu comme de l'arrogance ou du désintérêt.`,

    shadowWork: `Ton ombre contient la froideur émotionnelle, le complexe de supériorité intellectuelle, et la déconnexion de ton humanité au nom de l'Humanité.

Le détachement peut devenir une défense contre la vulnérabilité. Tu te retires dans l'intellect pour éviter de sentir, tu analyses au lieu de participer, tu observes au lieu de t'engager.

L'arrogance intellectuelle peut se développer — la conviction que tu sais mieux que les autres, que ta vision supérieure justifie de mépriser ceux qui "ne comprennent pas". Cette condescendance peut t'isoler de la communauté que tu prétends servir.

Le paradoxe de l'individualisme conformiste : tu peux devenir si attaché à être différent que tu te conformes à une autre norme — celle de la non-conformité. L'anticonformisme peut devenir aussi rigide que ce contre quoi il se rebelle.

La déconnexion entre tes idéaux humanitaires et ton traitement des humains réels est une ombre classique du Verseau. Tu peux aimer l'Humanité tout en étant incapable de te connecter aux humains individuels devant toi.`,

    evolutionPath: `Ton chemin d'évolution passe par l'intégration de ton signe opposé, le Lion. Là où tu vois le collectif, il voit l'individu. Là où tu es détaché, il est engagé. Là où tu intellectualises, il ressent.

Le Verseau évolué combine la vision du futur avec la présence au présent, l'amour de l'humanité avec l'amour des humains, l'objectivité avec l'engagement émotionnel. Il peut être révolutionnaire et chaleureux à la fois.

Ta croissance implique d'apprendre que tu es aussi humain que ceux que tu observes. Que la vulnérabilité et l'émotion sont des expériences valides, pas des faiblesses à transcender. Que l'intimité individuelle et la contribution collective ne sont pas incompatibles.`,

    strengths: [
      "Pensée originale et innovante qui voit au-delà des conventions",
      "Vision humanitaire qui travaille pour le bien commun",
      "Indépendance d'esprit qui résiste aux pressions conformistes",
      "Objectivité qui permet une analyse claire des situations",
      "Capacité à créer et maintenir des réseaux et des communautés",
      "Tolérance de la différence et acceptation de la diversité",
      "Vision du futur qui anticipe les changements"
    ],
    
    challenges: [
      "Détachement émotionnel qui peut créer de la distance",
      "Arrogance intellectuelle et complexe de supériorité",
      "Difficulté avec l'intimité et l'engagement émotionnel",
      "Tendance à préférer les idées aux personnes",
      "Anticonformisme qui peut devenir aussi rigide que le conformisme",
      "Aliénation et sentiment d'être incompris",
      "Froideur qui peut blesser les proches"
    ],
    
    lifeLesson: `Ta grande leçon est de découvrir que tu es un humain avant d'être un humaniste. Que la révolution la plus profonde est celle du cœur. Le défi du Verseau évolué est de maintenir sa vision et son originalité tout en développant la capacité d'intimité, de vulnérabilité, et de présence émotionnelle avec les individus — pas seulement avec l'humanité abstraite.`,
    
    dailyMantra: "Je suis à la fois unique et connecté. Mon cœur et mon esprit travaillent ensemble. Je m'engage tout en gardant ma liberté."
  },

  Pisces: {
    essence: "Le Mystique Compassionnel — L'Océan de l'Âme",
    archetype: "Le Rêveur, Le Guérisseur, Le Poète",
    
    coreIdentity: `Tu incarnes le principe de transcendance — cette force qui dissout les frontières, qui voit l'unité sous-jacente derrière les séparations apparentes, qui sent le sacré dans le quotidien. Tu es le rêve de l'univers qui se souvient de lui-même, la goutte d'eau qui contient l'océan entier. Ton territoire est l'invisible, l'ineffable, l'infini.`,
    
    deepAnalysis: `Le Soleil en Poissons te donne une perméabilité aux courants invisibles de l'existence. Tu captes ce que les autres ne perçoivent pas — les atmosphères, les émotions non-dites, les possibilités non-manifestées. Cette sensibilité fait de toi un médium naturel entre les mondes.

Neptune, ton maître planétaire moderne — la planète de la dissolution et de la transcendance — te connecte à ce qui est au-delà des limites du rationnel. L'art, la spiritualité, les rêves, l'imagination ne sont pas des échappatoires pour toi : ils sont des réalités aussi valides que le monde matériel.

Tu vis avec des frontières poreuses entre toi et les autres, entre le conscient et l'inconscient, entre le réel et l'imaginaire. Cette porosité est à la fois ton don et ton défi : elle te donne accès à des dimensions que d'autres ne soupçonnent pas, mais elle peut aussi te laisser submergé et confus.

La compassion est ton état naturel. Tu ne la cultives pas — elle est simplement présente, une réponse automatique à la souffrance que tu perçois. Cette empathie profonde fait de toi un guérisseur naturel mais peut aussi te conduire à absorber des douleurs qui ne t'appartiennent pas.

Tu as une relation particulière avec le temps : il ne coule pas de façon linéaire pour toi. Passé, présent, et futur peuvent se mélanger. Les souvenirs peuvent avoir la même intensité que les expériences présentes. Cette temporalité fluide enrichit ta vie intérieure mais peut créer des difficultés avec les exigences du monde pratique.`,

    psychologicalProfile: `Psychologiquement, tu fonctionnes sur le mode de la fusion. Les frontières rigides entre toi et l'autre, entre réalité et imagination, entre conscience et inconscient sont naturellement floues chez toi. Cette fluidité peut être une richesse ou une confusion selon comment tu la gères.

L'évasion est une tentation constante. Face à la dureté du monde, tu peux te réfugier dans des mondes de ta création — à travers l'art, la rêverie, ou malheureusement parfois les substances. Apprendre à rester présent dans le réel tout en honorant ta nature transcendante est ton travail de vie.

Tu peux souffrir du syndrome du "éponge émotionnel" — absorbant les états émotionnels de ton environnement sans même t'en rendre compte. Tu peux te sentir déprimé sans savoir pourquoi, puis réaliser que c'est la dépression de quelqu'un d'autre que tu as captée.

La confusion sur ton identité peut être présente. Parce que tu t'adaptes si facilement, parce que tu ressens si fort les autres, tu peux perdre de vue qui TU es vraiment. Développer un sens de soi stable tout en maintenant ta fluidité est un défi majeur.

Le martyr est un rôle que tu peux jouer inconsciemment — te sacrifiant pour les autres, absorbant leur douleur, te perdant dans le service. Ce pattern, bien qu'il vienne d'un vrai désir de guérir, peut devenir auto-destructeur.`,

    relationshipPattern: `En amour, tu cherches la fusion totale — non pas la fusion possessive du Scorpion, mais la fusion océanique où les frontières entre toi et l'autre se dissolvent dans l'amour. Tu veux te perdre dans l'autre et que l'autre se perde en toi.

Tu peux idéaliser tes partenaires, voyant leur potentiel le plus élevé plutôt que leur réalité actuelle. Cette vision peut être inspirante pour eux ou déconnectée de qui ils sont vraiment. Apprendre à aimer les gens réels, pas tes projections, est crucial.

Tu as besoin d'un partenaire qui comprend et honore ta sensibilité. Quelqu'un qui ne te trouve pas "trop" ou "bizarre", qui peut t'accompagner dans tes mondes intérieurs, qui te protège quand tu es submergé.

Ta sexualité peut être profondément spirituelle — pour toi, l'union physique peut être une voie vers l'union mystique. Avec le bon partenaire, la sexualité devient une forme de méditation et de transcendance.

En conflit, tu tends à fuir ou à te sacrifier. La confrontation directe t'est difficile — tu sens trop la douleur de l'autre pour vouloir la causer. Apprendre à poser des limites sans culpabiliser est un défi majeur.`,

    careerPath: `Professionnellement, tu excelles dans tout ce qui touche à la guérison, à l'art, au service compassionnel. Tu apportes une qualité que les descriptions de poste ne peuvent pas mesurer : la présence empathique.

Les carrières qui te conviennent incluent : les arts (musique, peinture, écriture, photographie, cinéma), les soins de santé (surtout les soins palliatifs, la psychiatrie), le travail social et humanitaire, la spiritualité et le conseil spirituel, la psychologie et la thérapie, le travail avec les marginalisés, la médecine alternative.

Tu travailles mieux dans des environnements calmes et esthétiques. Le chaos, le bruit, la compétition agressive t'épuisent rapidement.

Ton intuition est ton outil professionnel le plus précieux. Tu captes des choses sur les gens et les situations que les données ne révèlent pas.

Ton défi professionnel est la structure et la discipline. Les horaires rigides, les deadlines, la paperasse — tout cela peut être particulièrement difficile pour ta nature fluide.`,

    shadowWork: `Ton ombre contient la fuite, le martyrdom, et la dissolution de soi. Tu peux utiliser ta sensibilité comme une excuse pour éviter les défis de la vie réelle.

L'addiction est un risque réel pour ce signe — non pas par faiblesse de caractère, mais par désir de retrouver la connexion avec le transcendant que les substances peuvent simuler. L'alcool, les drogues, mais aussi l'addiction aux écrans, à la nourriture, aux relations peuvent être des pièges.

Le rôle de victime peut devenir une identité. Tu peux te complaire dans la souffrance, l'utiliser pour attirer la sympathie ou pour éviter de prendre des responsabilités. "Je suis trop sensible pour ce monde" peut devenir une excuse plutôt qu'une reconnaissance.

Les limites inexistantes peuvent te rendre vulnérable aux personnes toxiques qui exploitent ta gentillesse et ta difficulté à dire non. Tu peux te retrouver dans des relations où tu donnes tout et ne reçois rien.

Le déni peut être ta forme de protection — refuser de voir la réalité déplaisante, vivre dans un monde de fantaisie plutôt que d'affronter ce qui est.`,

    evolutionPath: `Ton chemin d'évolution passe par l'intégration de ton signe opposé, la Vierge. Là où tu te dissous, elle structure. Là où tu rêves, elle analyse. Là où tu ressens, elle discerne.

Le Poissons évolué combine la compassion avec le discernement, la transcendance avec l'ancrage, la sensibilité avec les limites. Il peut naviguer entre les mondes sans se perdre dans aucun.

Ta croissance implique d'apprendre que poser des limites est un acte d'amour, que la structure peut libérer plutôt qu'emprisonner, et que ton service aux autres doit inclure le soin de toi-même.`,

    strengths: [
      "Compassion universelle qui guérit et console",
      "Créativité et imagination sans limites",
      "Intuition et perception au-delà du rationnel",
      "Capacité à transcender les divisions et à voir l'unité",
      "Douceur qui désarme les défenses et ouvre les cœurs",
      "Adaptabilité qui te permet de te connecter avec tous",
      "Connexion naturelle avec le spirituel et le mystique"
    ],
    
    challenges: [
      "Tendance à fuir la réalité dans les rêves ou les substances",
      "Difficulté à établir et maintenir des limites personnelles",
      "Confusion entre tes émotions et celles des autres",
      "Victimisation et martyrdom inconscients",
      "Manque de structure et de discipline pratique",
      "Idéalisation qui mène à la déception",
      "Submersion par les émotions et les stimuli"
    ],
    
    lifeLesson: `Ta grande leçon est d'apprendre à être dans le monde sans être du monde — à maintenir ta connexion avec le transcendant tout en restant ancré dans le réel. Que la vraie compassion inclut la compassion envers toi-même. Le défi du Poissons évolué est de transformer sa sensibilité de vulnérabilité en force, de servir sans se perdre, de rêver tout en agissant.`,
    
    dailyMantra: "Je suis ancré et ouvert. Mes limites protègent mon don. Je sers depuis ma plénitude, pas depuis mon vide."
  }
};
