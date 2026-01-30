// ============================================
// AUREA - INTERPRÉTATIONS LUNE PROFESSIONNELLES
// ============================================
// Analyse approfondie de la Lune dans chaque signe
// Le monde émotionnel et les besoins profonds
// ============================================

import { ZodiacSign } from './astro';

export const MOON_IN_SIGNS_DETAILED: Record<ZodiacSign, {
  essence: string;
  emotionalNature: string;
  deepAnalysis: string;
  innerWorld: string;
  emotionalNeeds: string;
  copingMechanisms: string;
  childhoodPatterns: string;
  relationshipEmotions: string;
  healingPath: string;
  needs: string[];
  shadows: string[];
  comfortRituals: string;
  motherArchetype: string;
}> = {

  Aries: {
    essence: "Le Cœur de Feu — L'Émotion en Action",
    emotionalNature: "Émotions vives, directes, instantanées — comme des éclairs qui illuminent et passent",
    
    deepAnalysis: `Ta Lune en Bélier révèle un monde émotionnel qui fonctionne à la vitesse de l'éclair. Tes émotions ne s'installent pas — elles jaillissent, s'expriment, et se dissipent. Cette immédiateté émotionnelle est souvent mal comprise par les signes lunaires plus lents qui interprètent ta rapidité comme de la superficialité. En réalité, tu ressens avec une intensité totale — simplement, tu ne gardes pas.

Tu as développé très tôt un instinct de survie émotionnelle qui passe par l'action. Quand tu te sens mal, ton premier réflexe n'est pas de pleurer ou de parler — c'est de FAIRE quelque chose. Cette approche kinesthésique de l'émotion est ta façon naturelle de traiter. Tu cours, tu nettoies, tu construis, tu détruis parfois — mais tu bouges. L'immobilité émotionnelle t'est insupportable.

La colère est l'émotion que tu connais le mieux — elle arrive vite, brûle fort, et s'éteint rapidement. Tu ne comprends pas les gens qui gardent rancune pendant des années : pour toi, une fois que c'est sorti, c'est fini. Cette capacité d'évacuation instantanée est en fait un mécanisme de santé psychologique remarquable — tu ne accumules pas de ressentiment toxique.

Sous la surface de cette apparente simplicité émotionnelle se cache une vulnérabilité que tu protèges férocement. Ta rapidité à passer à autre chose peut aussi être une façon d'éviter de rester trop longtemps avec des émotions douloureuses. Le défi de ta Lune est d'apprendre à rester présent avec l'inconfort émotionnel quand c'est nécessaire pour une vraie guérison.`,

    innerWorld: `Ton paysage intérieur ressemble à un champ de bataille perpétuel — non pas destructeur, mais dynamique. Il y a toujours quelque chose qui se passe, un défi à relever, une émotion à traverser. Le calme plat t'angoisse plus que le conflit.

Tu as une relation directe avec ton instinct de survie. Dans les situations de crise, tu ne paniques pas — tu agis. Cette capacité à transformer l'adrénaline émotionnelle en action efficace te rend remarquablement résilient face aux chocs de la vie.

Ton monde intérieur a besoin de sens du défi pour se sentir vivant. Sans quelque chose à conquérir, à surmonter, à prouver, tu peux devenir irritable et chercher inconsciemment des conflits pour te sentir engagé émotionnellement.`,

    emotionalNeeds: `Tu as besoin d'espace pour exprimer tes émotions physiquement. Un partenaire qui te demande de "parler de tes sentiments" sans te permettre d'abord de bouger te frustrera. Le sport, le mouvement, l'activité physique ne sont pas des luxes pour toi — ils sont des nécessités émotionnelles.

L'indépendance est un besoin émotionnel fondamental. Tu dois sentir que tu as le contrôle de ta vie émotionnelle, que personne ne peut te forcer à ressentir ou à ne pas ressentir. Les environnements émotionnellement contrôlants te rendent combatif ou te poussent à fuir.

Tu as besoin de défis et de victoires pour te sentir émotionnellement équilibré. Les accomplissements — même petits — nourrissent ton bien-être émotionnel d'une façon que les signes lunaires plus contemplatifs ont du mal à comprendre.`,

    copingMechanisms: `Face au stress, tu passes à l'action — parfois de façon constructive (faire du sport, résoudre le problème), parfois de façon moins constructive (éclater de colère, prendre des risques impulsifs). Ton premier réflexe est toujours de faire quelque chose plutôt que de rester avec l'inconfort.

Tu peux avoir tendance à convertir toutes les émotions difficiles en colère — la tristesse, la peur, la honte peuvent toutes se transformer en rage parce que la colère te donne un sentiment de pouvoir que les autres émotions ne donnent pas.

L'isolement actif peut être ta façon de gérer les débordements — tu pars faire un tour, tu t'enfermes pour t'entraîner, tu entreprends un projet solo. Tu as besoin d'espace pour traiter seul avant de pouvoir revenir vers les autres.`,

    childhoodPatterns: `Tu as probablement grandi dans un environnement où l'indépendance émotionnelle était valorisée — ou nécessaire. Peut-être les adultes autour de toi n'étaient pas disponibles émotionnellement, ou peut-être ils t'ont appris très tôt à "te débrouiller".

Il est possible que tu aies été l'enfant "fort" de la famille, celui sur qui on pouvait compter pour ne pas faire d'histoires, pour rebondir vite. Cette force précoce t'a bien servi, mais elle a peut-être aussi créé une difficulté à demander de l'aide ou à montrer ta vulnérabilité.

Les conflits dans ton environnement d'enfance peuvent avoir été fréquents ou intenses, t'apprenant que les émotions sont des choses vives, explosives, qui passent vite. Ou au contraire, le conflit était tellement évité que tu as développé une relation avec la colère comme tabou fascinant.`,

    relationshipEmotions: `En relation, tu as besoin d'un partenaire qui peut soutenir ton intensité émotionnelle sans s'effondrer ou se fermer. Quelqu'un qui prend personnellement chacune de tes colères s'épuisera, mais quelqu'un qui peut tenir le coup et revenir après la tempête gagnera ta loyauté éternelle.

Tu tombes amoureux vite et intensément — l'excitation de la nouveauté est un carburant émotionnel puissant pour toi. Le défi est de maintenir l'engagement émotionnel une fois que l'excitation initiale s'estompe.

Tu peux être un partenaire incroyablement protecteur — ta loyauté, une fois engagée, est féroce. Mais tu as aussi besoin qu'on te protège parfois, même si tu as du mal à l'admettre ou à l'accepter.`,

    healingPath: `Ta guérison passe par l'apprentissage que la vulnérabilité est une forme de courage — peut-être la plus grande. Rester avec la tristesse, la peur, la douleur sans les convertir immédiatement en action demande une force différente de celle que tu connais, mais elle est à ta portée.

Apprends à distinguer entre l'action constructive et la fuite dans l'action. Parfois, le vrai courage est de rester immobile, de sentir pleinement, de ne pas résoudre immédiatement.

La méditation en mouvement (yoga dynamique, arts martiaux, danse) peut être particulièrement guérissante pour toi — elle honore ton besoin de bouger tout en cultivant la présence consciente aux émotions.`,

    needs: [
      "Liberté d'exprimer les émotions physiquement, à travers le mouvement et l'action",
      "Indépendance émotionnelle et espace personnel non négociables",
      "Défis réguliers pour maintenir l'engagement émotionnel avec la vie",
      "Un partenaire qui peut soutenir ton intensité sans s'effondrer",
      "Permission d'être en colère sans jugement ni conséquences disproportionnées",
      "Activité physique quotidienne comme régulation émotionnelle",
      "Reconnaissance de ta force et de ton courage émotionnels"
    ],
    
    shadows: [
      "Conversion de toutes les émotions en colère pour éviter la vulnérabilité",
      "Impatience avec les processus émotionnels longs ou complexes",
      "Fuite dans l'action pour éviter de ressentir pleinement",
      "Difficulté à demander de l'aide ou à montrer la faiblesse",
      "Tendance à créer des conflits quand la vie émotionnelle devient trop calme",
      "Égocentrisme émotionnel — difficulté à voir au-delà de ta propre expérience",
      "Explosions de colère disproportionnées quand la pression s'accumule"
    ],
    
    comfortRituals: "Activité physique intense, compétition amicale, aventure spontanée, accomplir quelque chose de tangible, être en mouvement dans la nature",
    
    motherArchetype: "Tu as intériorisé une image maternelle qui valorise l'indépendance et la force. Ta figure maternelle était peut-être elle-même combative, ou absente, ou elle t'a appris très tôt à te débrouiller seul. L'amour maternel que tu as connu (ou désiré) était actif plutôt que contemplatif."
  },

  Taurus: {
    essence: "Le Cœur de Velours — L'Émotion Incarnée",
    emotionalNature: "Émotions stables, sensorielles, fidèles — comme la terre qui porte et nourrit",
    
    deepAnalysis: `Ta Lune en Taureau — position d'exaltation, la plus favorable pour la Lune — te donne une stabilité émotionnelle que beaucoup envient. Tes émotions ne fluctuent pas au gré des vents : elles s'ancrent, s'enracinent, durent. Cette constance fait de toi un refuge pour les autres, mais elle peut aussi te rendre lent à t'adapter aux changements émotionnels nécessaires.

Tu ressens le monde à travers ton corps d'une façon profonde et non-duelle. Le toucher, le goût, l'odeur, le son — ce sont tes portes d'entrée vers l'expérience émotionnelle. Un massage peut faire plus pour ton bien-être émotionnel qu'une heure de thérapie verbale. Cette incarnation complète est ton don et ta voie de guérison.

La sécurité émotionnelle est ton besoin le plus fondamental. Tu ne peux pas t'épanouir dans l'incertitude — tu as besoin de savoir que ta base est solide avant de pouvoir explorer. Cette besoin n'est pas de la faiblesse : c'est une sagesse du corps qui sait que les racines doivent être profondes pour que l'arbre puisse monter haut.

Ton rythme émotionnel est lent et délibéré. Tu ne te précipites pas dans les sentiments — tu les laisses mûrir, comme un fruit. Cette patience émotionnelle te permet d'éviter des engagements hâtifs que tu regretterais, mais elle peut aussi te faire manquer des opportunités si tu attends trop longtemps.`,

    innerWorld: `Ton paysage intérieur ressemble à un jardin fertile — riche, luxuriant, soigneusement cultivé. Il y a une beauté tranquille dans ton monde émotionnel, une appréciation pour les plaisirs simples que les signes plus agités manquent complètement.

Tu as une mémoire émotionnelle corporelle : tu te souviens des sensations, des atmosphères, des textures. Un parfum peut te ramener instantanément à un moment d'il y a vingt ans, avec toute son intensité émotionnelle présente.

Ton monde intérieur a besoin de beauté et de confort pour s'épanouir. L'environnement physique affecte directement ton état émotionnel — un espace laid ou chaotique peut littéralement te rendre mal à l'aise.`,

    emotionalNeeds: `Tu as besoin de contact physique régulier — câlins, massages, simplement être touché avec tendresse. Le toucher n'est pas un luxe pour toi : c'est un langage émotionnel primaire. Un partenaire qui n'est pas tactile te laissera émotionnellement affamé.

La stabilité et la prévisibilité nourrissent ta sécurité émotionnelle. Tu as besoin de routines, de rituels, de choses sur lesquelles tu peux compter. Les surprises, même positives, peuvent te déstabiliser temporairement.

Tu as besoin que ton environnement physique soit confortable et beau. Investir dans ton espace de vie, dans des objets de qualité, dans des expériences sensorielles n'est pas du matérialisme — c'est du soin émotionnel de soi.`,

    copingMechanisms: `Face au stress, tu te tournes vers le confort sensoriel — un bon repas, un bain chaud, la nature, la musique apaisante. Ces "réconforts" ne sont pas de la fuite : ils sont ta façon légitime de réguler ton système nerveux.

Tu peux avoir tendance à t'ancrer dans le déni face aux changements émotionnels nécessaires — si tu ne bouges pas, peut-être que le problème disparaîtra. Cette résistance peut te protéger des changements inutiles, mais elle peut aussi te garder coincé dans des situations qui ne te servent plus.

La nourriture peut devenir un mécanisme de coping problématique. Manger tes émotions est une tendance naturelle pour cette Lune — apprendre à distinguer la faim physique de la faim émotionnelle est important.`,

    childhoodPatterns: `Tu as probablement grandi dans un environnement où la stabilité était présente — ou cruellement absente. Si elle était présente, tu as internalisé un sentiment de sécurité de base qui te sert toute ta vie. Si elle manquait, tu passes peut-être ta vie adulte à essayer de créer la sécurité que tu n'as pas eue enfant.

La nourriture et le confort physique étaient probablement liés à l'amour dans ton enfance. Les repas de famille, les rituels de soin, la création d'un foyer chaleureux — ces éléments ont formé ta compréhension de l'amour.

Ta figure maternelle t'a probablement transmis — par présence ou par absence — l'importance de la sécurité matérielle et du confort physique comme expressions de l'amour.`,

    relationshipEmotions: `En relation, tu offres une loyauté et une constance remarquables. Une fois que tu t'es engagé émotionnellement, tu ne pars pas facilement — parfois même quand tu devrais. Cette fidélité fait de toi un partenaire précieux, mais elle peut aussi te garder dans des relations qui ne te nourrissent plus.

Tu montres ton amour par des actes tangibles — préparer un repas, offrir un cadeau choisi avec soin, créer un environnement confortable. Ces démonstrations pratiques sont ta langue d'amour primaire.

La possessivité peut être un défi. Quand tu aimes, tu veux garder — les gens, les moments, les sentiments. Apprendre que l'amour vrai inclut la liberté est un travail émotionnel important.`,

    healingPath: `Ta guérison passe par l'apprentissage que le changement n'est pas une menace mais le terreau de toute croissance. Comme la terre qui doit être retournée pour rester fertile, ton monde émotionnel a besoin de mouvement pour rester vivant.

Apprends à distinguer entre la stabilité saine et l'attachement rigide. La vraie sécurité vient de l'intérieur, pas des circonstances extérieures que tu essaies de contrôler.

Les pratiques d'ancrage (jardinage, poterie, cuisine, yoga doux) peuvent être profondément guérissantes — elles honorent ta nature terrestre tout en cultivant la présence consciente.`,

    needs: [
      "Contact physique régulier et affection tactile",
      "Environnement stable, confortable et esthétiquement plaisant",
      "Routines et rituels qui créent un sentiment de sécurité",
      "Temps pour traiter les changements émotionnels à ton propre rythme",
      "Sécurité matérielle et financière comme base du bien-être émotionnel",
      "Expériences sensorielles de qualité — bonne nourriture, belle musique, nature",
      "Fidélité et constance de la part de tes proches"
    ],
    
    shadows: [
      "Résistance au changement qui peut devenir de l'entêtement destructeur",
      "Possessivité qui étouffe ceux que tu aimes",
      "Utilisation de la nourriture ou du confort matériel pour éviter les émotions difficiles",
      "Stagnation émotionnelle dans la zone de confort",
      "Difficulté à lâcher prise sur les personnes, situations ou objets",
      "Tendance à accumuler (objets, ressentiments, blessures non traitées)",
      "Paresse émotionnelle — éviter le travail intérieur nécessaire"
    ],
    
    comfortRituals: "Bon repas préparé avec soin, temps dans la nature, musique apaisante, massage ou bain, contact avec des textures agréables, jardinage, créer de la beauté dans ton espace",
    
    motherArchetype: "Tu as intériorisé une image maternelle nourricière et terrestre. Ta figure maternelle était peut-être celle qui nourrissait, qui créait le foyer, qui offrait la stabilité. L'amour maternel que tu as connu (ou désiré) était tangible, incarné, exprimé à travers le soin physique."
  },

  Gemini: {
    essence: "Le Cœur de Mercure — L'Émotion Pensante",
    emotionalNature: "Émotions vives, verbales, changeantes — comme le vent qui ne reste jamais immobile",
    
    deepAnalysis: `Ta Lune en Gémeaux révèle un monde émotionnel intimement lié à l'intellect. Tu ne peux pas séparer ce que tu ressens de ce que tu penses — les deux sont entrelacés dans une danse constante. Pour comprendre tes émotions, tu as besoin de les nommer, de les analyser, de les discuter. Ce processus de verbalisation n'est pas une façon d'éviter les sentiments : c'est ta façon de les intégrer.

Tes émotions changent rapidement, suivant le flux de tes pensées. Ce qui te bouleversait ce matin peut être complètement résolu ce soir — non pas parce que tu l'as réprimé, mais parce que ton esprit a traité l'information et est passé à autre chose. Cette agilité émotionnelle peut être perçue comme de l'inconstance, mais c'est en réalité une forme d'adaptation rapide.

Tu as une curiosité émotionnelle qui te pousse à explorer tes sentiments comme un scientifique explore un phénomène. Tu veux comprendre POURQUOI tu ressens ce que tu ressens, d'où ça vient, comment ça fonctionne. Cette approche analytique peut être un outil puissant de connaissance de soi.

La communication est ton oxygène émotionnel. Tu as besoin de parler de ce que tu ressens, d'échanger des idées, de connecter verbalement. Le silence émotionnel prolongé peut te rendre anxieux — tu as besoin de l'échange pour te sentir connecté et équilibré.`,

    innerWorld: `Ton paysage intérieur ressemble à une bibliothèque vivante — plein de conversations, d'idées, de connexions. Il y a toujours quelque chose qui se dit dans ta tête, un dialogue interne qui commente, analyse, questionne.

Tu as une capacité à voir tes émotions avec une certaine distance — comme si tu pouvais observer ce que tu ressens tout en le ressentant. Cette double perspective peut être libératrice (tu n'es pas submergé) ou aliénante (tu te sens détaché de ta propre expérience).

Ton monde intérieur a besoin de stimulation et de variété. L'ennui émotionnel — des sentiments qui stagnent sans nouveauté — t'est particulièrement inconfortable.`,

    emotionalNeeds: `Tu as besoin de communication régulière et stimulante. Un partenaire silencieux ou non-verbal te laissera émotionnellement isolé. Tu as besoin de quelqu'un avec qui tu peux PARLER — des heures, de tout et de rien, des choses profondes et légères.

La stimulation intellectuelle est un besoin émotionnel pour toi. Apprendre quelque chose de nouveau, avoir une conversation intéressante, explorer une idée — ces activités nourrissent ton bien-être émotionnel autant que ton esprit.

Tu as besoin de variété dans ta vie émotionnelle. La routine émotionnelle, les mêmes sentiments jour après jour, t'étouffe. Tu as besoin de nouvelles expériences, de nouvelles perspectives, de nouvelles connexions.`,

    copingMechanisms: `Face au stress, tu parles — à toi-même, à d'autres, à ton journal. Verbaliser ce que tu ressens est ta première ligne de défense émotionnelle. Si tu ne peux pas parler, tu écris, tu listes, tu analyses.

Tu peux avoir tendance à intellectualiser les émotions pour éviter de les sentir pleinement. Analyser pourquoi tu es triste peut devenir une façon de ne pas être triste. Cette défense peut être utile à court terme mais problématique si elle devient chronique.

La distraction est un mécanisme de coping naturel — tu changes de sujet, tu passes à autre chose, tu trouves quelque chose de nouveau à penser. Cette agilité peut être saine ou peut devenir une fuite.`,

    childhoodPatterns: `Tu as probablement grandi dans un environnement où la communication était valorisée — ou cruellement absente. Si les échanges verbaux étaient riches, tu as développé tes capacités naturelles de connexion. S'ils manquaient, tu as peut-être développé une faim de communication jamais vraiment satisfaite.

L'éducation et l'apprentissage étaient probablement liés à l'amour dans ton enfance. Lire ensemble, discuter, apprendre — ces activités ont formé ta compréhension de l'intimité émotionnelle.

Tu as peut-être été l'enfant qui posait toujours des questions, qui voulait comprendre, qui ne se satisfaisait pas des réponses simples. Cette curiosité était (ou aurait dû être) une expression de ton besoin émotionnel de connexion.`,

    relationshipEmotions: `En relation, tu as besoin d'un partenaire qui peut être ton meilleur ami intellectuel. La connexion mentale précède et sustente la connexion émotionnelle pour toi. Sans conversation stimulante, la relation s'étiole.

Tu montres ton amour en partageant tes pensées, tes découvertes, tes idées. Envoyer un article intéressant, initier une discussion fascinante, partager une observation — c'est ta façon de dire "je pense à toi".

L'engagement émotionnel peut être un défi. Ta nature changeante peut te faire hésiter à te fixer, à promettre une constance que tu n'es pas sûr de pouvoir maintenir. Apprendre que l'engagement peut être dynamique plutôt que statique est important.`,

    healingPath: `Ta guérison passe par l'apprentissage que certaines émotions ne peuvent pas être comprises — elles doivent simplement être ressenties. Que le mental n'a pas toujours les réponses. Que parfois, la sagesse est dans le silence.

Apprends à rester avec l'émotion AVANT de l'analyser. Donne-toi quelques respirations, quelques minutes de présence pure avant de passer en mode intellectuel.

La méditation peut être particulièrement guérissante pour toi — elle entraîne ton esprit hyperactif à la présence silencieuse. Commence par des méditations guidées si le silence total te semble impossible.`,

    needs: [
      "Communication régulière, variée et stimulante",
      "Liberté de changer d'avis et d'évoluer émotionnellement",
      "Stimulation intellectuelle comme nourriture émotionnelle",
      "Variété dans la vie émotionnelle et relationnelle",
      "Un partenaire qui peut suivre tes tangentes et apprécier ton esprit",
      "Espace pour verbaliser et analyser tes émotions",
      "Légèreté et humour même dans les moments difficiles"
    ],
    
    shadows: [
      "Intellectualisation des émotions pour éviter de les sentir",
      "Nervosité et anxiété quand l'esprit s'emballe",
      "Superficialité émotionnelle par peur de la profondeur",
      "Inconstance qui peut blesser ceux qui comptent sur toi",
      "Bavardage comme défense contre le silence significatif",
      "Difficulté à s'engager émotionnellement sur le long terme",
      "Dissociation entre ce que tu penses et ce que tu ressens vraiment"
    ],
    
    comfortRituals: "Conversation stimulante avec quelqu'un que tu aimes, lecture absorbante, écriture (journal, textos, lettres), podcasts ou vidéos intéressants, sorties sociales variées, apprendre quelque chose de nouveau",
    
    motherArchetype: "Tu as intériorisé une image maternelle communicative et mentale. Ta figure maternelle était peut-être celle qui parlait, qui expliquait, qui stimulait intellectuellement. L'amour maternel que tu as connu (ou désiré) passait par la parole, l'échange, la connexion mentale."
  },

  Cancer: {
    essence: "Le Cœur d'Eau — L'Émotion Pure",
    emotionalNature: "Émotions profondes, intuitives, protectrices — comme l'océan qui berce et contient tout",
    
    deepAnalysis: `Ta Lune en Cancer — son domicile naturel, sa position de plus grande force — te donne une profondeur émotionnelle que peu d'autres positions lunaires atteignent. Tu ne ressens pas simplement les émotions : tu les habites, tu les vis depuis l'intérieur, tu les laisses te transformer. Cette capacité à sentir pleinement est ton plus grand don et ta plus grande vulnérabilité.

Tu possèdes une intelligence émotionnelle intuitive qui va au-delà des mots. Tu SAIS ce que les autres ressentent, souvent avant qu'ils ne le sachent eux-mêmes. Cette perception peut sembler magique aux autres, mais pour toi c'est aussi naturel que respirer. Tu captes les atmosphères, les non-dits, les courants souterrains émotionnels.

La mémoire émotionnelle est ton trésor et ta malédiction. Tu n'oublies rien de ce que tu as ressenti — chaque joie, chaque blessure reste vivante en toi, prête à être réactivée par un parfum, une musique, un lieu. Cette mémoire crée ta richesse intérieure mais peut aussi te piéger dans le passé.

Ton besoin de sécurité émotionnelle est aussi fondamental que le besoin de nourriture. Tu ne peux tout simplement pas t'épanouir dans l'incertitude relationnelle. Savoir que tu es aimé, que tu as ta place, que tu as un "chez-toi" émotionnel — c'est la base sur laquelle tout le reste de ta vie est construit.`,

    innerWorld: `Ton paysage intérieur ressemble à un océan — profond, changeant avec les marées, plein de courants cachés. Les humeurs vont et viennent comme les vagues, suivant des rythmes que tu peux apprendre à prévoir mais pas toujours à contrôler.

Tu as une vie intérieure extraordinairement riche. Les souvenirs, les émotions, les intuitions forment un monde aussi réel pour toi que le monde extérieur. Tu peux te perdre dans ce monde intérieur, ce qui peut être une ressource ou une fuite.

Ton monde intérieur est peuplé de figures du passé — famille, ancêtres, souvenirs. Tu portes en toi les histoires de ceux qui sont venus avant, que tu les connaisses ou non consciemment.`,

    emotionalNeeds: `Tu as besoin d'un "chez-toi" émotionnel — des personnes, des lieux, des rituels qui te donnent un sentiment d'appartenance et de sécurité. Ce chez-toi n'est pas nécessairement géographique : c'est un état émotionnel de repos et de refuge.

L'intimité profonde est un besoin non-négociable. Les relations superficielles ne te nourrissent pas — tu as besoin de connexions où tu peux être pleinement toi-même, vulnérable et authentique.

Tu as besoin qu'on prenne soin de toi autant que tu prends soin des autres. Cette réciprocité peut être difficile à demander, mais elle est essentielle pour éviter l'épuisement du donneur perpétuel.`,

    copingMechanisms: `Face au stress, tu te replies dans ta coquille — tu as besoin de temps seul, dans un environnement sûr, pour traiter tes émotions. Ce repli n'est pas de la fuite : c'est une nécessité de régulation.

Tu te tournes vers les sources de réconfort familières — la nourriture de l'enfance, les photos de famille, les rituels qui te connectent à tes racines. Ces "objets transitionnels" te rappellent que tu as des fondations, que tu viens de quelque part.

Tu peux avoir tendance à "nourrir" les émotions difficiles littéralement — manger tes sentiments est une tendance naturelle pour cette Lune. Apprendre d'autres formes de réconfort est important.`,

    childhoodPatterns: `Ton enfance a façonné ta vie émotionnelle de façon profonde et durable. Les expériences précoces — surtout avec ta figure maternelle — ont créé des patterns qui continuent à influencer tes relations et ton rapport à toi-même.

Si ton enfance était nourrissante, tu as internalisé un sentiment de sécurité qui te soutient toute ta vie. Si elle était carencée ou chaotique, tu passes peut-être ta vie adulte à essayer de guérir ces blessures premières.

La dynamique familiale de ton enfance tend à se reproduire dans tes relations adultes, que ce soit en répétition ou en réaction contre. Comprendre ces patterns est essentiel pour ta croissance.`,

    relationshipEmotions: `En relation, tu offres une dévotion totale et un instinct nourricier profond. Tu prends soin de tes proches avec une attention qui peut être extraordinairement guérissante — ou étouffante si elle n'est pas équilibrée.

Tu as besoin d'un partenaire qui peut recevoir ton amour ET te nourrir en retour. Un partenaire qui ne fait que recevoir t'épuisera ; un partenaire qui a peur de l'intimité te blessera.

La création d'un foyer — physique ou symbolique — est centrale dans tes relations. Tu veux construire quelque chose ensemble, créer un "nous" qui soit un refuge pour les deux.`,

    healingPath: `Ta guérison passe par l'apprentissage que tu peux être ton propre refuge. Que la sécurité ultime vient de ta relation avec toi-même, pas de ta capacité à garder les autres proches.

Apprends à distinguer entre honorer le passé et être prisonnier du passé. Les souvenirs peuvent être des ressources sans être des chaînes.

Le travail sur l'enfant intérieur est particulièrement puissant pour cette position lunaire. Apprendre à te "materner" toi-même, à te donner la sécurité et le soin que tu mérites, est un chemin de guérison central.`,

    needs: [
      "Sécurité émotionnelle et sentiment d'appartenance",
      "Intimité profonde avec des personnes de confiance",
      "Un 'chez-soi' — physique ou émotionnel — qui soit un refuge",
      "Temps seul pour traiter les émotions et se ressourcer",
      "Rituels et traditions qui créent de la continuité",
      "Réciprocité dans le soin — recevoir autant que donner",
      "Connexion avec les racines, la famille, le passé"
    ],
    
    shadows: [
      "Humeurs changeantes qui peuvent déstabiliser toi et les autres",
      "Attachement au passé qui empêche de vivre le présent",
      "Possessivité émotionnelle et peur de l'abandon",
      "Manipulation par la culpabilité ou le martyrdom",
      "Repli défensif qui devient isolement",
      "Difficultéà lâcher prise sur les blessures anciennes",
      "Tendance à materner les autres au lieu de les laisser grandir"
    ],
    
    comfortRituals: "Temps à la maison dans un environnement cocon, cuisine et nourriture réconfortante, contact avec l'eau (bain, mer, lac), temps avec la famille ou les proches, regarder des photos anciennes, rituels de soin de soi",
    
    motherArchetype: "Tu as intériorisé l'archétype de la Mère de façon très directe. Ta figure maternelle — qu'elle ait été nourrissante, absente, ou quelque part entre les deux — a façonné ton rapport à la sécurité, à l'amour, et à toi-même de façon centrale et durable."
  },

  Leo: {
    essence: "Le Cœur Solaire — L'Émotion Rayonnante",
    emotionalNature: "Émotions généreuses, dramatiques, chaleureuses — comme le soleil qui ne peut faire autrement que briller",
    
    deepAnalysis: `Ta Lune en Lion révèle un cœur qui a besoin d'être vu et apprécié pour s'épanouir. Ce besoin de reconnaissance n'est pas de la vanité superficielle — c'est un besoin émotionnel aussi légitime que le besoin de nourriture ou de sommeil. Tu as besoin que ta lumière intérieure soit reconnue pour te sentir émotionnellement en sécurité.

Tes émotions sont grandes, expressives, parfois théâtrales. Tu ressens avec une intensité qui demande à s'exprimer — la joie éclate en rire, la tristesse peut devenir dramatique, l'amour est déclaré avec panache. Cette expressivité n'est pas de l'exagération : c'est ta façon naturelle d'honorer ce que tu ressens.

Tu as une générosité émotionnelle remarquable. Quand tu aimes, tu aimes complètement, sans réserve. Tu donnes ton cœur avec une largesse qui peut être magnifique — ou épuisante si elle n'est pas réciproquée.

La fierté est intimement liée à ton bien-être émotionnel. Les humiliations, même petites, te blessent profondément. Tu préfères souffrir en silence plutôt que de montrer ta vulnérabilité en public. Cette dignité peut être une force, mais elle peut aussi t'empêcher de demander l'aide dont tu as besoin.`,

    innerWorld: `Ton paysage intérieur ressemble à une scène de théâtre — lumineux, dramatique, fait pour l'expression. Tu vis tes émotions comme des performances, non pas au sens de la fausseté, mais au sens de l'art : chaque sentiment mérite d'être vécu pleinement et magnifiquement.

Tu as un sens inné de ta propre importance — non pas de l'arrogance, mais une conviction que ta vie compte, que tes émotions ont de la valeur, que tu mérites d'être le héros de ta propre histoire.

Ton monde intérieur a besoin de grandeur. Les petitesses, les mesquineries, les limitations étouffent ton âme. Tu as besoin de rêves grands, d'amours grandes, de vies qui valent la peine d'être vécues.`,

    emotionalNeeds: `Tu as besoin d'appréciation verbalisée et régulière. "Je t'aime" dit une fois ne suffit pas — tu as besoin d'entendre et de sentir que tu es apprécié, admiré, valorisé, et ce de façon répétée.

L'expression créative est un besoin émotionnel pour toi. Tu as besoin de créer — de l'art, des expériences, de la beauté, quelque chose qui porte ta marque. Sans cette expression, ton énergie émotionnelle stagne.

Tu as besoin de joie et de célébration dans ta vie. Les ambiances moroses, les gens qui se plaignent constamment, les environnements ternes épuisent ton énergie vitale. Tu as besoin de soleil, même symbolique.`,

    copingMechanisms: `Face au stress, tu peux devenir plus dramatique, cherchant l'attention pour obtenir le soutien dont tu as besoin. Cette stratégie fonctionne si elle est comprise ; elle se retourne contre toi si elle est perçue comme de l'égocentrisme.

Tu te tournes vers les activités créatives ou de plaisir — faire quelque chose qui te fait te sentir vivant et spécial. L'art, la fête, la romance, même le shopping peuvent être des formes de régulation émotionnelle.

Tu peux avoir tendance à cacher ta souffrance derrière une façade de force et de joie. Cette fierté peut te protéger de la vulnérabilité publique, mais elle peut aussi te laisser seul avec ta douleur.`,

    childhoodPatterns: `Tu as probablement été traité comme spécial dans ton enfance — ou tu aurais désespérément voulu l'être. Cette expérience de "l'enfant doré" ou son absence a façonné ton rapport à la reconnaissance et à la valeur personnelle.

L'attention de tes parents — sa présence généreuse ou son absence douloureuse — a créé des patterns autour de ton besoin de reconnaissance. Tu continues peut-être à chercher dans tes relations adultes ce que tu as reçu ou manqué enfant.

La performance était peut-être valorisée dans ta famille — être bon en quelque chose, briller, rendre les parents fiers. Cette association entre performance et amour peut rester active en toi.`,

    relationshipEmotions: `En relation, tu es un partenaire généreux et dévoué — quand tu aimes, tu traites l'autre comme une royauté. Tu veux créer quelque chose de spécial, une relation qui sort de l'ordinaire.

Tu as besoin d'un partenaire qui te voit, qui t'apprécie, qui te célèbre. Un partenaire qui te prend pour acquis perdra ta flamme ; un partenaire qui te traite comme spécial aura ta loyauté éternelle.

La fidélité et la loyauté sont non-négociables. Tu donnes tout et tu attends tout en retour. Une trahison est presque impardonnable — non seulement elle blesse, mais elle insulte ta dignité.`,

    healingPath: `Ta guérison passe par l'apprentissage que ta valeur ne dépend pas de l'admiration des autres. Que tu brilles même dans le silence et l'obscurité. Que la reconnaissance externe est agréable mais non nécessaire à ton existence.

Apprends à distinguer entre le besoin sain de connexion et d'appréciation et la dépendance à la validation externe. La première est humaine ; la seconde est une prison.

Le travail sur l'auto-valorisation est central pour cette Lune. Apprendre à te donner à toi-même l'admiration et l'amour que tu cherches chez les autres est libérateur.`,

    needs: [
      "Reconnaissance et appréciation régulières et verbalisées",
      "Expression créative comme voie émotionnelle",
      "Joie, célébration et plaisir dans la vie quotidienne",
      "Un partenaire qui te voit et te traite comme spécial",
      "Dignité et respect dans toutes les interactions",
      "Occasions de briller et de montrer tes talents",
      "Loyauté absolue de la part de tes proches"
    ],
    
    shadows: [
      "Dépendance excessive à la validation et l'admiration externes",
      "Drama excessif pour attirer l'attention",
      "Orgueil qui empêche de montrer la vulnérabilité",
      "Égocentrisme émotionnel — tout ramener à soi",
      "Difficulté à supporter que d'autres brillent plus que toi",
      "Besoin de contrôle de l'image que les autres ont de toi",
      "Effondrement quand la reconnaissance attendue ne vient pas"
    ],
    
    comfortRituals: "Activités créatives et expressives, temps avec des gens qui t'apprécient, sortir et être vu, faire quelque chose qui te fait te sentir beau/belle, célébrations et fêtes, recevoir des compliments sincères",
    
    motherArchetype: "Tu as intériorisé une image maternelle liée à la fierté et à la reconnaissance. Ta figure maternelle était peut-être elle-même lumineuse et expressive, ou elle t'a placé au centre de son attention comme son 'soleil'. L'amour maternel que tu as connu (ou désiré) était démonstratif, fier, et célébrant."
  },

  Virgo: {
    essence: "Le Cœur Attentif — L'Émotion en Service",
    emotionalNature: "Émotions précises, pratiques, dévouées — comme la main qui soigne et répare",
    
    deepAnalysis: `Ta Lune en Vierge révèle un monde émotionnel qui cherche l'ordre et le sens pratique. Tu ne peux pas simplement ressentir — tu as besoin d'analyser, de comprendre, de trouver ce que tu peux FAIRE avec ce que tu ressens. Cette approche peut sembler froide aux signes lunaires plus émotifs, mais c'est en réalité ta façon de prendre soin de tes émotions.

Tu montres ton amour par des actes de service plutôt que par des grandes déclarations. Préparer un repas sain, remarquer que quelqu'un a besoin de quelque chose, anticiper les problèmes — c'est ta langue d'amour. Ce qui peut être mal compris : beaucoup de gens ont besoin d'entendre "je t'aime" en mots, pas seulement en actes.

L'auto-critique est ton compagnon émotionnel constant. Tu te juges avec une sévérité que tu n'appliquerais jamais aux autres. Cette voix intérieure critique peut te pousser vers l'excellence, mais elle peut aussi miner ton estime de toi et créer une anxiété chronique.

Ton corps et ton bien-être physique sont intimement liés à ton état émotionnel. Le stress se manifeste physiquement chez toi — maux de ventre, tensions, problèmes de peau ou de digestion. Prendre soin de ton corps est une forme de soin émotionnel.`,

    innerWorld: `Ton paysage intérieur ressemble à un atelier bien organisé — chaque émotion a sa place, chaque sentiment est étiqueté et classé. Cette organisation n'est pas de la répression : c'est ta façon de donner sens à ton monde intérieur.

Tu as un dialogue interne constant — souvent critique, parfois anxieux, toujours analytique. Ce commentaire intérieur peut être utile pour la résolution de problèmes, mais il peut aussi devenir une forme de rumination qui t'empêche de simplement être.

Ton monde intérieur cherche le perfectionnement. Tu vois toujours ce qui pourrait être amélioré — en toi, dans les autres, dans les situations. Cette vision peut être une force motrice vers la croissance ou une source d'insatisfaction perpétuelle.`,

    emotionalNeeds: `Tu as besoin d'utilité — de sentir que tu contribues, que tu aides, que ta présence fait une différence pratique. L'oisiveté émotionnelle te rend anxieux ; avoir quelque chose à faire, quelqu'un à aider, te calme.

L'ordre dans ton environnement physique affecte directement ton état émotionnel. Le désordre, le chaos, la saleté peuvent te rendre littéralement mal à l'aise. Ranger est parfois ta façon de réguler tes émotions.

Tu as besoin de reconnaissance pour tes efforts, même si tu as du mal à l'accepter. Un simple "merci" sincère pour ce que tu fais peut nourrir ton bien-être émotionnel plus que tu ne l'admets.`,

    copingMechanisms: `Face au stress, tu passes à l'action pratique — nettoyer, organiser, planifier, résoudre. Faire quelque chose de concret te donne un sentiment de contrôle quand les émotions menacent de déborder.

Tu analyses, décortiques, cherches à comprendre. Cette intellectualisation peut être une façon utile de prendre du recul, ou une façon d'éviter de simplement ressentir.

Tu peux te critiquer intensément quand tu es stressé, te blâmant pour des choses qui ne sont pas de ta faute. Cette auto-attaque est un mécanisme de défense paradoxal — en te punissant, tu crois gagner du contrôle.`,

    childhoodPatterns: `Tu as probablement grandi dans un environnement où être utile était valorisé. Peut-être on attendait de toi que tu sois le "bon" enfant, celui qui aide, qui ne fait pas de vagues, qui s'occupe de lui-même et des autres.

La critique était peut-être présente dans ton environnement d'enfance — directe ou implicite, venant des parents ou absorbée de l'atmosphère familiale. Tu as intériorisé cette voix critique et tu continues à te la donner.

Le perfectionnisme a peut-être été modélisé ou exigé. L'amour conditionnel — basé sur la performance, le comportement, l'utilité — peut avoir créé un sentiment que tu dois FAIRE pour mériter l'amour.`,

    relationshipEmotions: `En relation, tu es un partenaire dévoué et attentif. Tu remarques les petits détails, tu anticipes les besoins, tu es là de façon concrète et fiable. Cette présence pratique est ta façon d'aimer.

Tu peux être critique envers tes partenaires — non par méchanceté, mais parce que tu vois leur potentiel et tu veux les aider à l'atteindre. Cette intention positive peut être mal reçue si elle n'est pas exprimée avec délicatesse.

Tu as besoin d'un partenaire qui apprécie ta nature attentive et qui ne profite pas de ton désir de servir. Un partenaire qui te laisse tout faire sans réciprocité t'épuisera et t'aigrera.`,

    healingPath: `Ta guérison passe par l'apprentissage de l'auto-compassion. Te traiter avec la même gentillesse que tu traites les autres est ton plus grand défi et ta plus grande libération.

Apprends que tu mérites l'amour non pas pour ce que tu fais mais pour qui tu es. Que ton existence a de la valeur indépendamment de ton utilité.

Les pratiques de self-care délibéré sont particulièrement importantes pour cette Lune. Apprends à te servir toi-même avec le même dévouement que tu sers les autres.`,

    needs: [
      "Sentiment d'utilité et de contribution pratique",
      "Ordre et propreté dans l'environnement",
      "Reconnaissance pour tes efforts et ton attention aux détails",
      "Temps pour prendre soin de ta santé physique",
      "Un partenaire qui apprécie ton service sans en abuser",
      "Occasions d'améliorer et de perfectionner",
      "Permission de ne pas être parfait"
    ],
    
    shadows: [
      "Auto-critique excessive qui mine l'estime de soi",
      "Anxiété et rumination mentale",
      "Perfectionnisme paralysant",
      "Tendance à critiquer les autres",
      "Difficulté à recevoir — à se laisser servir et aimer",
      "Inquiétude chronique pour la santé et les détails",
      "Martyrdom silencieux — faire sans reconnaître ses propres besoins"
    ],
    
    comfortRituals: "Ranger et organiser, prendre soin de ta santé (yoga, alimentation saine), aider quelqu'un de façon concrète, accomplir des tâches et cocher des listes, temps seul pour te ressourcer, rituels de self-care",
    
    motherArchetype: "Tu as intériorisé une image maternelle pratique et peut-être critique. Ta figure maternelle était peut-être celle qui gérait, qui organisait, qui s'assurait que tout fonctionnait. L'amour maternel que tu as connu (ou désiré) s'exprimait à travers le soin pratique plutôt que les démonstrations émotionnelles."
  },

  Libra: {
    essence: "Le Cœur Harmonieux — L'Émotion en Relation",
    emotionalNature: "Émotions relationnelles, équilibrées, esthétiques — comme la danse qui a besoin d'un partenaire",
    
    deepAnalysis: `Ta Lune en Balance révèle un monde émotionnel centré sur l'autre. Tu ne te sens émotionnellement complet qu'en relation — non pas par dépendance faible, mais par nature profonde. Tu es conçu pour le "nous", et le "je" isolé te semble incomplet.

L'harmonie n'est pas un luxe pour toi — c'est un besoin émotionnel aussi fondamental que l'air. Le conflit, même nécessaire, te déstabilise physiquement. Tu peux littéralement te sentir malade au milieu d'une dispute ou dans un environnement disharmonieux.

Tu as une sensibilité esthétique qui affecte directement ton bien-être émotionnel. La beauté te nourrit ; la laideur te draine. Un environnement harmonieux et beau n'est pas un luxe pour toi — c'est une nécessité pour ton équilibre émotionnel.

L'équité et la justice sont des valeurs émotionnelles profondes. L'injustice te blesse personnellement, même quand elle ne te concerne pas directement. Tu ressens un besoin viscéral que les choses soient "justes".`,

    innerWorld: `Ton paysage intérieur ressemble à une salle de bal — élégant, équilibré, fait pour la rencontre. Il y a toujours un "autre" présent dans ton monde intérieur, même quand tu es seul — tu te relates à toi-même comme à un partenaire de conversation.

Tu as une capacité naturelle à voir plusieurs perspectives, à peser les arguments, à chercher le point d'équilibre. Cette qualité fait de toi un médiateur naturel mais peut aussi créer de l'indécision paralysante.

Ton monde intérieur cherche l'harmonie — entre des sentiments contradictoires, entre tes besoins et ceux des autres, entre l'idéal et le réel. Cette quête d'équilibre est constante et parfois épuisante.`,

    emotionalNeeds: `Tu as besoin de relation — non pas nécessairement romantique, mais de connexion significative avec un "autre". La solitude prolongée t'est émotionnellement difficile, non par faiblesse mais par nature.

L'harmonie dans tes relations est un besoin fondamental. Les conflits non résolus, les tensions latentes, les atmosphères tendues te drainent. Tu as besoin que les choses soient "bien" entre toi et les autres.

La beauté sous toutes ses formes — visuelle, sonore, relationnelle — est une nourriture émotionnelle pour toi. T'entourer de beauté est une forme de soin de soi.`,

    copingMechanisms: `Face au stress, tu cherches l'autre — quelqu'un à qui parler, avec qui traiter, qui peut t'aider à voir les choses clairement. La décision prise seul te semble toujours incomplète.

Tu peux avoir tendance à éviter le conflit, à lisser les tensions, à dire ce que les autres veulent entendre. Cette "diplomatie" peut préserver la paix à court terme mais créer des problèmes à long terme si tes vrais sentiments ne sont jamais exprimés.

Tu te tournes vers les activités esthétiques et harmonieuses — l'art, la musique, les environnements beaux. La beauté est une forme de régulation émotionnelle pour toi.`,

    childhoodPatterns: `Tu as probablement grandi dans un environnement où l'harmonie était valorisée — ou cruellement absente. Si l'harmonie régnait, tu as internalisé son importance. Si le conflit dominait, tu as peut-être développé une aversion profonde et une détermination à créer la paix que tu n'as pas connue.

Le couple parental — sa dynamique, son harmonie ou son discord — a façonné ta compréhension de la relation. Tu peux chercher à reproduire ce modèle ou à créer son opposé.

On t'a peut-être appris très tôt à plaire, à être "gentil", à ne pas faire de vagues. Cette socialisation t'a donné des compétences relationnelles mais peut aussi avoir créé une difficulté à affirmer tes propres besoins.`,

    relationshipEmotions: `En relation, tu es dans ton élément. Tu apportes une attention exquise à l'autre, une capacité d'écoute rare, un désir sincère de co-créer quelque chose de beau ensemble.

Tu as besoin d'un partenaire qui valorise l'harmonie autant que toi mais qui peut aussi t'aider à être plus authentique. Quelqu'un qui dit toujours oui ne t'aidera pas à grandir.

Le compromis et la négociation sont tes modes naturels de relation. Tu es prêt à donner beaucoup pour maintenir l'harmonie — parfois trop, au point de te perdre.`,

    healingPath: `Ta guérison passe par l'apprentissage que tu existes pleinement même quand tu es seul. Que le "je" est complet sans le "nous", même s'il préfère la compagnie.

Apprends que le conflit sain peut renforcer les relations plutôt que les détruire. Que dire ta vérité, même quand elle déplaît, est une forme d'intimité plus profonde que la fausse harmonie.

Le travail sur l'identité indépendante est central pour cette Lune. Qui es-tu quand personne ne te regarde ? Quels sont TES goûts, TES valeurs, TES désirs, indépendamment de l'autre ?`,

    needs: [
      "Relations significatives et harmonieuses",
      "Environnement beau et esthétiquement plaisant",
      "Équité et justice dans les interactions",
      "Un partenaire avec qui co-créer l'harmonie",
      "Temps pour peser les options avant de décider",
      "Validation de ton sens de l'équilibre et de la beauté",
      "Permission de ne pas toujours plaire à tout le monde"
    ],
    
    shadows: [
      "Indécision paralysante par peur de faire le mauvais choix",
      "Évitement du conflit au détriment de l'authenticité",
      "Dépendance excessive au regard et à l'approbation des autres",
      "Perte de soi dans les relations",
      "Passive-agressivité comme substitut à l'expression directe",
      "Superficialité relationnelle pour éviter la vraie intimité",
      "Dire ce que les autres veulent entendre plutôt que la vérité"
    ],
    
    comfortRituals: "Temps de qualité avec des proches harmonieux, environnements beaux (musées, espaces bien décorés), musique apaisante, soins de beauté et esthétiques, conversations équilibrées, créer de l'harmonie autour de soi",
    
    motherArchetype: "Tu as intériorisé une image maternelle relationnelle et harmonieuse. Ta figure maternelle était peut-être celle qui maintenait la paix, qui créait la beauté, qui gérait les relations familiales. L'amour maternel que tu as connu (ou désiré) était doux, équilibré, et orienté vers l'harmonie."
  },

  Scorpio: {
    essence: "Le Cœur des Profondeurs — L'Émotion Transformatrice",
    emotionalNature: "Émotions intenses, profondes, transformatrices — comme le volcan qui contient une puissance immense",
    
    deepAnalysis: `Ta Lune en Scorpion — position de chute traditionnelle, mais de puissance intense — révèle un monde émotionnel d'une profondeur rare. Tu ne ressens pas à la surface : tes émotions plongent dans les abysses, touchent des couches que la plupart des gens ne soupçonnent même pas. Cette intensité est ton fardeau et ton don.

Tu as une perception émotionnelle qui va au-delà du visible. Tu sens ce que les autres cachent — leurs peurs, leurs désirs, leurs mensonges, leurs vérités non-dites. Cette capacité peut être un pouvoir extraordinaire ou un fardeau écrasant, selon comment tu la gères.

La confiance est le bien le plus précieux et le plus rare dans ton monde émotionnel. Tu ne la donnes pas facilement — tu as été blessé (dans cette vie ou en essence archétypale) et tu sais combien la trahison peut être dévastatrice. Mais une fois que quelqu'un a gagné ta confiance, tu es loyal jusqu'à la mort.

La transformation est ton mode émotionnel naturel. Tu ne fais pas que traverser les émotions — tu les laisses te changer. Chaque expérience émotionnelle profonde te transforme, te fait mourir un peu et renaître différent.`,

    innerWorld: `Ton paysage intérieur ressemble à un océan profond — des surfaces parfois calmes qui cachent des courants puissants, des créatures mystérieuses, des trésors et des dangers. Peu de gens voient ce qui se passe vraiment dans tes profondeurs.

Tu as une relation intime avec ce que la plupart considèrent comme "sombre" — la mort, le sexe, le pouvoir, les tabous, les secrets. Ces territoires ne t'effraient pas ; ils te fascinent et t'habitent naturellement.

Ton monde intérieur est peuplé d'intensités que tu apprends à gérer — passions profondes, rancœurs tenaces, désirs puissants, peurs anciennes. C'est un monde riche mais pas facile à habiter.`,

    emotionalNeeds: `Tu as besoin d'intimité profonde — pas de bavardage superficiel mais de vraie connexion, où les masques tombent et où la vérité peut exister. Les relations de surface te laissent émotionnellement affamé.

Le contrôle est un besoin émotionnel — tu as besoin de sentir que tu as du pouvoir sur ta vie émotionnelle, que tu ne seras pas submergé ou trahi sans défense. Ce besoin peut être sain (limites) ou problématique (manipulation).

Tu as besoin d'espace pour transformer tes émotions — pas de les réprimer, pas de les exploser, mais de les alchimiser en quelque chose de nouveau. Ce processus prend du temps et de l'espace.`,

    copingMechanisms: `Face au stress, tu te replies dans le silence — tu as besoin de temps seul pour traiter dans les profondeurs. Les tentatives de t'obliger à "parler de tes sentiments" avant que tu sois prêt se heurtent à un mur.

Tu peux avoir tendance à t'accrocher aux émotions, surtout négatives — la rancœur, la blessure, le désir de vengeance. Ces émotions te donnent un sentiment de pouvoir mais peuvent aussi t'emprisonner.

La sexualité peut être un mécanisme de coping — non seulement comme plaisir mais comme moyen de connexion profonde, de libération émotionnelle, de transformation.`,

    childhoodPatterns: `Tu as probablement expérimenté l'intensité émotionnelle très tôt — peut-être des secrets de famille, des non-dits lourds, des dynamiques de pouvoir complexes. Cette exposition précoce aux courants souterrains t'a donné ta perception mais a aussi créé tes blessures.

La trahison ou l'abandon — réels ou perçus — ont peut-être marqué ton enfance, créant ta difficulté à faire confiance. Tu as appris que l'ouverture peut être dangereuse.

Une figure parentale intense, contrôlante, ou absente de façon douloureuse a peut-être façonné ton rapport à l'intimité et au pouvoir émotionnel.`,

    relationshipEmotions: `En relation, tu cherches la fusion totale — l'intimité complète, la vérité absolue, la connexion âme à âme. Les relations superficielles ne t'intéressent pas ; tu veux tout ou rien.

La jalousie et la possessivité sont tes défis relationnels. Quand tu aimes, tu veux posséder — et être possédé. Cette dynamique peut être passionnelle et excitante, ou destructrice et étouffante.

Tu es un partenaire d'une loyauté féroce une fois engagé. Mais la trahison — même petite — peut déclencher une réaction disproportionnée. Le pardon est possible mais n'oublie jamais.`,

    healingPath: `Ta guérison passe par l'apprentissage du lâcher-prise. Que tu peux ouvrir tes mains sans tout perdre. Que le contrôle absolu est une illusion et que la vulnérabilité peut être une forme de pouvoir.

Apprends que le pardon est une libération pour toi, pas un cadeau pour l'autre. Que garder la rancœur te lie à celui qui t'a blessé.

Les pratiques de transformation consciente — thérapie profonde, travail sur l'ombre, rituels de libération — sont particulièrement puissantes pour cette Lune.`,

    needs: [
      "Intimité profonde et authentique avec des personnes de confiance absolue",
      "Contrôle sur ton environnement émotionnel et tes limites",
      "Espace pour transformer les émotions à ton propre rythme",
      "Un partenaire capable de soutenir ton intensité",
      "Loyauté absolue de la part de tes proches",
      "Permission d'avoir des secrets et de la profondeur",
      "Sexualité comme voie de connexion et de transformation"
    ],
    
    shadows: [
      "Jalousie et possessivité destructrices",
      "Difficulté à faire confiance qui isole",
      "Rancœur qui emprisonne dans le passé",
      "Manipulation comme mécanisme de contrôle",
      "Intensité qui peut être écrasante pour les autres",
      "Paranoïa qui voit des menaces partout",
      "Obsession qui consume et détruit"
    ],
    
    comfortRituals: "Temps seul dans un espace protégé, intimité profonde avec quelqu'un de confiance, musique intense, écriture cathartique, sexualité transformatrice, recherche psychologique ou spirituelle, rituels de libération",
    
    motherArchetype: "Tu as intériorisé une image maternelle intense et peut-être contrôlante ou absente. Ta figure maternelle était peut-être elle-même profonde et mystérieuse, ou il y avait des secrets non-dits autour d'elle. L'amour maternel que tu as connu (ou désiré) était intense, potentiellement possessif, et certainement transformateur."
  },

  Sagittarius: {
    essence: "Le Cœur Aventurier — L'Émotion en Expansion",
    emotionalNature: "Émotions optimistes, libres, en quête de sens — comme la flèche qui vole vers l'horizon",
    
    deepAnalysis: `Ta Lune en Sagittaire révèle un monde émotionnel qui a besoin d'espace, de sens, et d'aventure. Tu ne peux pas être émotionnellement confiné — la limitation étouffe ton âme. Tu as besoin de sentir que l'horizon est ouvert, que les possibilités sont infinies, que la vie est une aventure.

L'optimisme est ton état émotionnel par défaut. Même dans les moments difficiles, tu trouves une raison d'espérer, une leçon à tirer, un sens à découvrir. Cette foi peut sembler naïve aux signes plus cyniques, mais c'est en réalité une forme de sagesse qui te protège et te propulse.

Tu as besoin de sens dans ta vie émotionnelle. Les émotions pour elles-mêmes ne te suffisent pas — tu veux comprendre POURQUOI tu ressens ce que tu ressens, ce que ça signifie dans le grand schéma des choses. Cette quête de sens transforme les expériences émotionnelles en sagesse.

La liberté émotionnelle est non-négociable. Tu ne peux pas être dans des relations ou des situations qui contrôlent ce que tu dois ressentir ou comment tu dois l'exprimer. Cette indépendance peut être perçue comme du détachement, mais c'est ta façon de rester authentique.`,

    innerWorld: `Ton paysage intérieur ressemble à une carte d'exploration — vastes territoires à découvrir, horizons lointains qui appellent, sens des possibilités infinies. Il y a toujours quelque part où aller, quelque chose à comprendre.

Tu as une philosophie de vie qui colore toutes tes émotions. Tes croyances sur le sens de l'existence, sur ce qui compte vraiment, façonnent ta façon de vivre et de sentir.

Ton monde intérieur a besoin de croissance et d'expansion. La stagnation émotionnelle — les mêmes sentiments, les mêmes situations, encore et encore — t'étouffe.`,

    emotionalNeeds: `Tu as besoin de liberté de mouvement, physique et émotionnel. Les environnements ou relations qui te confinent créent une claustrophobie émotionnelle.

Le sens et le but sont des besoins émotionnels. Tu ne te sens pas bien si ta vie n'a pas de direction, si tes expériences n'ont pas de signification plus large.

L'aventure et la nouveauté nourrissent ton bien-être émotionnel. Voyager, apprendre, explorer de nouvelles idées — ce ne sont pas des luxes mais des nécessités pour ton équilibre.`,

    copingMechanisms: `Face au stress, tu cherches l'échappée — physique (voyage, mouvement) ou mentale (philosophie, apprentissage). Cette fuite peut être une saine prise de recul ou une façon d'éviter les émotions difficiles.

Tu recadres les expériences négatives en termes de sens et de croissance. "Qu'est-ce que j'apprends de ça ?" est ta question réflexe face à la difficulté.

L'humour est ton mécanisme de coping naturel. Tu peux rire de presque tout, y compris de ta propre douleur. Cette légèreté peut être guérisseuse ou défensive selon les cas.`,

    childhoodPatterns: `Tu as probablement grandi dans un environnement qui valorisait l'indépendance, l'exploration, ou les idées. Peut-être une famille où les voyages, l'éducation, ou la philosophie étaient importants.

Ou au contraire, tu as grandi dans un environnement limité et tu as développé ton besoin de liberté comme réaction — une promesse de ne jamais être confiné comme tu l'as été.

La figure paternelle ou une autre figure d'autorité t'a peut-être transmis un amour de la connaissance, une foi dans la vie, ou au contraire un dogmatisme contre lequel tu te rebelles.`,

    relationshipEmotions: `En relation, tu as besoin d'un compagnon d'aventure — quelqu'un qui veut explorer avec toi, physiquement, intellectuellement, spirituellement. Une relation qui devient une routine prévisible te suffoquera.

Tu as besoin d'un partenaire qui respecte ton besoin de liberté et d'espace. Quelqu'un de possessif ou de contrôlant te fera fuir, même si tu l'aimes.

L'honnêteté est fondamentale pour toi — tu dis ce que tu penses, parfois sans filtre, et tu attends la même franchise en retour.`,

    healingPath: `Ta guérison passe par l'apprentissage que l'engagement peut être une aventure, pas une prison. Que rester avec les émotions difficiles — plutôt que de les fuir ou de les recadrer immédiatement — a sa propre sagesse.

Apprends que la liberté intérieure ne dépend pas de la liberté extérieure. Que tu peux être libre même dans l'engagement, même dans les contraintes.

Les pratiques qui combinent le corps et l'esprit — yoga, arts martiaux, randonnée méditative — sont particulièrement guérissantes pour cette Lune.`,

    needs: [
      "Liberté de mouvement et d'exploration",
      "Sens et but dans la vie émotionnelle",
      "Aventure et nouveauté régulières",
      "Un partenaire qui est aussi un compagnon d'exploration",
      "Honnêteté et authenticité dans les relations",
      "Espace pour tes croyances et ta philosophie personnelle",
      "Permission de garder l'optimisme même dans les temps difficiles"
    ],
    
    shadows: [
      "Fuite face aux émotions difficiles ou à l'engagement",
      "Optimisme qui devient du déni des problèmes réels",
      "Promesses excessives et difficulté à tenir les engagements",
      "Franchise blessante sans considération des sentiments des autres",
      "Inconstance émotionnelle qui blesse ceux qui comptent sur toi",
      "Dogmatisme déguisé en ouverture d'esprit",
      "Évitement de la profondeur au profit de l'expansion constante"
    ],
    
    comfortRituals: "Voyage ou exploration (même local), apprentissage de quelque chose de nouveau, conversations philosophiques, temps dans la nature ouverte, activité physique en plein air, lecture inspirante, planification d'aventures futures",
    
    motherArchetype: "Tu as intériorisé une image maternelle libre et peut-être distante. Ta figure maternelle était peut-être elle-même aventurière, intellectuelle, ou absente dans son exploration. L'amour maternel que tu as connu (ou désiré) était expansif, basé sur la liberté, et orienté vers la croissance."
  },

  Capricorn: {
    essence: "Le Cœur de Roche — L'Émotion Endurante",
    emotionalNature: "Émotions contrôlées, profondes, responsables — comme la montagne qui tient bon à travers les âges",
    
    deepAnalysis: `Ta Lune en Capricorne — position de détriment traditionnel — révèle un monde émotionnel que tu as appris très tôt à contrôler et à maîtriser. Tu ressens profondément, mais tu ne montres pas facilement. Cette réserve n'est pas de la froideur : c'est une forme de protection développée face à un monde que tu as perçu comme exigeant ou peu sûr.

Tu as probablement dû être "adulte" avant l'âge — responsable, mature, fiable quand d'autres pouvaient encore être insouciants. Cette maturité précoce t'a donné une force intérieure remarquable, mais elle t'a peut-être aussi privé de l'innocence et de la légèreté de l'enfance.

La sécurité émotionnelle passe pour toi par la sécurité matérielle et structurelle. Tu as du mal à te sentir émotionnellement bien si ta vie pratique n'est pas en ordre. L'argent, le statut, les accomplissements ne sont pas des vanités superficielles pour toi — ils sont des fondations pour ton bien-être émotionnel.

Le temps est ton allié. Contrairement à beaucoup d'autres positions lunaires qui cherchent la satisfaction immédiate, toi tu sais attendre. Cette patience te permet d'accomplir des choses que les natures plus pressées abandonnent. Mais elle peut aussi te faire différer trop longtemps ton propre bonheur.`,

    innerWorld: `Ton paysage intérieur ressemble à une montagne — austère en surface, mais plein de cavernes profondes et de richesses cachées. Il y a des émotions puissantes sous ton extérieur contrôlé, que peu de gens voient jamais.

Tu as un juge intérieur strict qui évalue constamment ta valeur basée sur tes accomplissements. Ce juge peut être un moteur vers l'excellence ou un tyran qui ne te laisse jamais en paix.

Ton monde intérieur a besoin de structure et de sens. Le chaos émotionnel t'angoisse ; tu cherches à comprendre, à organiser, à maîtriser ce que tu ressens.`,

    emotionalNeeds: `Tu as besoin de respect et de reconnaissance de tes accomplissements. Pas de flatterie vide, mais de vraie appréciation pour ce que tu as construit et réalisé.

La structure et la prévisibilité soutiennent ton bien-être émotionnel. Tu as besoin de savoir à quoi t'attendre, d'avoir des plans, des objectifs, un chemin clair.

Tu as besoin de temps seul pour traiter tes émotions en privé. Tu préfères résoudre les choses toi-même avant de les partager — si tu les partages jamais.`,

    copingMechanisms: `Face au stress, tu travailles — le travail est ton refuge, le lieu où tu te sens compétent et en contrôle. Cette stratégie peut être productive ou peut devenir une fuite dans le workaholisme.

Tu réprimes et diffères les émotions difficiles, te promettant d'y faire face "plus tard" quand tu auras le temps. Ce "plus tard" peut ne jamais venir.

Tu peux devenir plus rigide et contrôlant sous pression, essayant de maîtriser l'extérieur quand l'intérieur menace de déborder.`,

    childhoodPatterns: `Tu as probablement eu une enfance qui a demandé une maturité précoce. Peut-être des parents absents, en difficulté, ou qui attendaient beaucoup de toi. Tu as appris très tôt que le monde est sérieux et que tu dois être fort.

La figure paternelle — présente ou absente — a fortement influencé ton rapport à l'autorité, à l'accomplissement, et à la valeur personnelle.

L'amour conditionnel — basé sur la performance, le comportement, les résultats — peut avoir été présent, créant un sentiment que tu dois FAIRE pour mériter l'amour.`,

    relationshipEmotions: `En relation, tu es un partenaire fiable et engagé. Tu ne fais pas de promesses à la légère, mais celles que tu fais, tu les tiens. Cette fiabilité est ta façon de montrer l'amour.

Tu peux avoir du mal à exprimer tes émotions verbalement. Tu préfères montrer ton amour par des actes — assurer la sécurité, résoudre les problèmes, être là de façon constante.

Tu as besoin d'un partenaire qui comprend que ton amour est profond même s'il n'est pas démonstratif. Quelqu'un qui a besoin de déclarations verbales constantes peut se sentir négligé avec toi.`,

    healingPath: `Ta guérison passe par l'apprentissage que la vulnérabilité n'est pas une faiblesse. Que demander de l'aide est un acte de courage. Que tu mérites l'amour pour qui tu es, pas seulement pour ce que tu fais.

Apprends à jouer, à être léger, à te permettre l'imperfection. Le Capricorne qui s'autorise la joie sans l'avoir "méritée" a fait un grand pas de guérison.

Le phénomène de "rajeunissement" est réel pour cette Lune — beaucoup deviennent plus légers et plus joyeux avec l'âge, une fois la sécurité établie. Permets-toi ce soulagement.`,

    needs: [
      "Respect et reconnaissance pour tes accomplissements",
      "Structure, stabilité et prévisibilité",
      "Temps seul pour traiter les émotions en privé",
      "Un partenaire mature qui comprend ta réserve",
      "Objectifs et sens de l'accomplissement",
      "Sécurité matérielle comme base du bien-être émotionnel",
      "Permission de ne pas toujours être fort"
    ],
    
    shadows: [
      "Répression émotionnelle qui peut mener à la dépression",
      "Dureté envers soi-même et parfois envers les autres",
      "Workaholisme comme fuite des émotions",
      "Difficulté à demander de l'aide ou à montrer la vulnérabilité",
      "Pessimisme et mélancolie chroniques",
      "Jugement de la valeur personnelle uniquement par les accomplissements",
      "Isolement émotionnel derrière une façade de compétence"
    ],
    
    comfortRituals: "Travail productif et accomplissement de tâches, temps seul dans un environnement structuré, planification et organisation, temps dans des environnements naturels majestueux (montagnes), reconnaissance sincère de tes efforts",
    
    motherArchetype: "Tu as intériorisé une image maternelle exigeante, absente, ou elle-même accablée de responsabilités. Ta figure maternelle était peut-être distante, ou elle t'a mis très tôt dans un rôle de responsabilité. L'amour maternel que tu as connu (ou désiré) était conditionnel, basé sur la performance ou simplement rare."
  },

  Aquarius: {
    essence: "Le Cœur de l'Humanité — L'Émotion Universelle",
    emotionalNature: "Émotions détachées, humanitaires, non conventionnelles — comme le ciel qui contient tout sans s'attacher à rien",
    
    deepAnalysis: `Ta Lune en Verseau révèle un monde émotionnel qui fonctionne différemment de la plupart. Tu ressens à travers un filtre intellectuel qui crée une certaine distance — tu peux observer tes émotions comme si elles appartenaient à quelqu'un d'autre. Cette objectivité peut être libératrice ou aliénante selon comment tu la vis.

Tu as une sensibilité aux courants collectifs que les émotions personnelles ne satisfont pas. Tu te soucies de l'humanité, des causes, des idées — parfois plus facilement que des personnes individuelles devant toi. Ce n'est pas de l'insensibilité : c'est une forme différente de cœur.

L'indépendance émotionnelle est non-négociable. Tu ne peux pas être dans des relations ou des situations qui demandent de te conformer émotionnellement à des normes que tu n'as pas choisies. Cette liberté peut te rendre difficile à comprendre pour les signes lunaires plus conventionnels.

Tu as des besoins émotionnels non conventionnels. Ce qui te nourrit — intellectuellement, en groupe, de façon non traditionnelle — peut être mal compris par ceux qui attendent des besoins plus "normaux". Tu dois apprendre à honorer ta différence sans pour autant t'isoler.`,

    innerWorld: `Ton paysage intérieur ressemble à un réseau — connecté mais pas fusionné, partie d'un tout plus grand tout en restant distinctement toi. Il y a de l'espace, de l'air, de la perspective dans ton monde émotionnel.

Tu as une capacité à observer tes propres émotions avec détachement — comme un scientifique étudiant un phénomène. Cette objectivité peut être un outil puissant ou une façon d'éviter de vraiment sentir.

Ton monde intérieur est peuplé d'idées autant que d'émotions. Les concepts, les visions, les possibilités font partie de ton paysage émotionnel.`,

    emotionalNeeds: `Tu as besoin de liberté et d'espace pour être différent. Les environnements qui demandent la conformité émotionnelle t'étouffent.

Les connexions basées sur les idées et les causes partagées te nourrissent parfois plus que l'intimité traditionnelle. Tu as besoin de communauté, mais d'une communauté qui célèbre l'individualité.

La stimulation intellectuelle est un besoin émotionnel pour toi. Les idées nouvelles, les perspectives différentes, les conversations qui défient ta pensée nourrissent ton bien-être.`,

    copingMechanisms: `Face au stress, tu prends du recul — tu observes, tu analyses, tu cherches à comprendre objectivement. Cette distance peut être une saine prise de perspective ou une façon d'éviter de sentir.

Tu te tournes vers la communauté et les causes plus grandes que toi. Parfois, s'occuper des problèmes du monde est plus facile que de s'occuper de tes propres émotions.

L'intellectualisation est ton mécanisme de défense principal — tu transformes les émotions en concepts, en théories, en compréhensions abstraites.`,

    childhoodPatterns: `Tu as probablement senti très tôt que tu étais différent — pas meilleur ni pire, juste différent. Cette expérience d'être un outsider a façonné ton rapport à l'appartenance et à l'individualité.

Ta figure maternelle était peut-être elle-même non conventionnelle, ou au contraire très conformiste, te poussant à développer ta différence en réaction.

L'environnement familial a peut-être valorisé l'intellect sur l'émotion, ou il y avait une certaine froideur émotionnelle que tu as intériorisée comme normale.`,

    relationshipEmotions: `En relation, tu as besoin d'un partenaire qui est d'abord un ami, un compagnon intellectuel. La connexion mentale est le fondement sur lequel tout le reste est construit.

Tu as besoin d'espace dans tes relations — plus que la plupart. Un partenaire possessif ou envahissant te fera fuir. Tu as besoin de quelqu'un qui a sa propre vie riche.

L'intimité émotionnelle peut être un défi. Apprendre à descendre de ta tour d'observation pour vraiment rencontrer l'autre dans l'émotion partagée est un travail de vie.`,

    healingPath: `Ta guérison passe par l'apprentissage que les émotions ne sont pas irrationnelles — elles sont une forme d'intelligence. Que tu peux être connecté profondément tout en restant libre.

Apprends que l'intimité individuelle et la contribution collective ne sont pas mutuellement exclusives. Que tu peux aimer intensément une personne tout en aimant l'humanité.

Les pratiques qui connectent le corps et l'émotion sont particulièrement guérissantes — elles te ramènent de la tête vers le cœur et le corps.`,

    needs: [
      "Liberté d'être différent et non conventionnel",
      "Connexions basées sur les idées et les valeurs partagées",
      "Espace dans les relations — physique et émotionnel",
      "Contribution à quelque chose de plus grand que soi",
      "Un partenaire qui est d'abord un ami intellectuel",
      "Communauté qui célèbre l'individualité",
      "Stimulation intellectuelle comme nourriture émotionnelle"
    ],
    
    shadows: [
      "Détachement émotionnel qui crée de la distance",
      "Arrogance intellectuelle et sentiment de supériorité",
      "Préférence pour l'humanité abstraite sur les humains réels",
      "Difficulté avec l'intimité profonde et l'engagement",
      "Froideur qui peut blesser les proches",
      "Aliénation et sentiment chronique d'être incompris",
      "Évitement des émotions par l'intellectualisation"
    ],
    
    comfortRituals: "Temps avec des amis partageant les mêmes idées, engagement dans des causes ou du bénévolat, conversations intellectuelles stimulantes, exploration de nouvelles idées, temps seul pour réfléchir, technologie et innovation",
    
    motherArchetype: "Tu as intériorisé une image maternelle distante ou non conventionnelle. Ta figure maternelle était peut-être elle-même détachée émotionnellement, ou très progressiste et intellectuelle. L'amour maternel que tu as connu (ou désiré) était peut-être présent mais exprimé de façon non traditionnelle."
  },

  Pisces: {
    essence: "Le Cœur Océanique — L'Émotion Sans Frontières",
    emotionalNature: "Émotions infinies, empathiques, mystiques — comme l'océan qui contient tout et se mêle à tout",
    
    deepAnalysis: `Ta Lune en Poissons révèle un monde émotionnel sans frontières. Tu ressens tout — tes propres émotions, celles des autres, l'atmosphère d'une pièce, peut-être même les courants émotionnels collectifs. Cette sensibilité extrême est à la fois ton plus grand don et ton plus grand défi.

Tu vis avec une porosité émotionnelle qui peut être difficile à comprendre pour les signes plus contenus. Les émotions des autres peuvent te traverser comme si c'étaient les tiennes. Cette empathie va au-delà de la compréhension intellectuelle — tu ressens littéralement ce que les autres ressentent.

L'imagination et le rêve sont des réalités aussi valides pour toi que le monde matériel. Tu as accès à des dimensions de l'expérience — intuition, créativité, spiritualité — que d'autres ne perçoivent pas. Ce don peut faire de toi un artiste, un guérisseur, un mystique.

Tu as un besoin de transcendance — de te connecter à quelque chose de plus grand que toi, d'échapper aux limites du moi séparé. Ce besoin peut être satisfait de façon saine (art, spiritualité, service) ou destructrice (addiction, fuite).`,

    innerWorld: `Ton paysage intérieur ressemble à un océan — vaste, profond, sans frontières claires, changeant constamment. Les émotions vont et viennent comme les marées, parfois calmes, parfois tempétueuses.

Tu as un accès naturel à l'inconscient — le tien et le collectif. Les rêves, les intuitions, les impressions font partie de ton expérience quotidienne. Ce monde invisible est aussi réel pour toi que le monde visible.

Ton monde intérieur est peuplé d'images, de musiques, de sensations qui n'ont pas toujours de mots. Tu penses et ressens de façon associative, poétique, plutôt que linéaire.`,

    emotionalNeeds: `Tu as besoin de temps seul pour te ressourcer — pour distinguer tes émotions de celles que tu absorbes des autres. Sans cette solitude régulière, tu peux te perdre dans le bruit émotionnel ambiant.

L'expression créative ou spirituelle est un besoin émotionnel fondamental. Tu as besoin de canaux pour le flux émotionnel constant qui te traverse — l'art, la musique, la méditation, le service.

Tu as besoin d'un environnement paisible et beau. Les atmosphères dures, bruyantes, agressives t'épuisent rapidement.`,

    copingMechanisms: `Face au stress, tu peux te réfugier dans des mondes imaginaires — la rêverie, la fiction, la fantaisie. Cette évasion peut être une saine récupération ou une fuite problématique de la réalité.

Tu absorbes les émotions environnantes comme une éponge, ce qui peut te submerger si tu n'as pas appris à te protéger. Les mécanismes de limite sont cruciaux pour toi.

Tu peux être tenté par des formes d'échappement problématiques — substances, écrans, relations qui te font oublier toi-même. Apprendre des formes saines de transcendance est un travail de vie.`,

    childhoodPatterns: `Tu as probablement été un enfant très sensible, peut-être étiqueté comme "trop sensible" ou "rêveur". Cette sensibilité était peut-être incomprise ou non soutenue par ton environnement.

Il y avait peut-être une figure de souffrance dans ton enfance — un parent malade, addictif, ou émotionnellement absent — dont tu as absorbé la douleur.

Les frontières étaient peut-être floues dans ta famille — confusion des rôles, secrets non-dits, atmosphères chargées non expliquées. Tu as appris à sentir ce qui n'était pas dit.`,

    relationshipEmotions: `En relation, tu offres une compassion et une empathie extraordinaires. Tu sens ton partenaire de l'intérieur, tu comprends sans avoir besoin d'explications.

Tu as besoin d'un partenaire doux qui respecte ta sensibilité. Quelqu'un de dur ou de critique peut te blesser profondément, même sans le vouloir.

Tu peux avoir tendance à te perdre dans les relations — à devenir ce que l'autre a besoin que tu sois, à absorber son identité. Apprendre à maintenir ton sens de toi tout en restant connecté est crucial.`,

    healingPath: `Ta guérison passe par l'apprentissage des limites — non pas comme des murs qui séparent, mais comme des membranes qui filtrent. Tu peux rester ouvert et connecté tout en te protégeant des surcharges.

Apprends à t'ancrer dans ton corps et dans la réalité concrète. Les pratiques d'ancrage — contact avec la terre, routines, exercice physique — sont cruciales pour équilibrer ta nature fluide.

Le service aux autres peut être guérisseur quand il est fait depuis la plénitude plutôt que depuis le vide. Apprends la différence entre donner de ton surplus et donner de ta substance.`,

    needs: [
      "Temps seul régulier pour se ressourcer et distinguer ses émotions",
      "Expression créative ou spirituelle comme canal émotionnel",
      "Environnement paisible, beau et protégé",
      "Un partenaire doux et compréhensif de ta sensibilité",
      "Connexion avec le transcendant (art, nature, spiritualité)",
      "Limites saines pour te protéger de l'absorption excessive",
      "Permission de rêver et d'être différent"
    ],
    
    shadows: [
      "Absorption des émotions des autres au point de se perdre",
      "Fuite dans les rêves, les substances ou les relations fusionnelles",
      "Victimisation et martyrdom inconscients",
      "Limites inexistantes qui permettent aux autres de profiter",
      "Confusion entre ses émotions et celles des autres",
      "Difficulté à rester ancré dans la réalité pratique",
      "Idéalisation suivie de déception dans les relations"
    ],
    
    comfortRituals: "Temps près de l'eau (bain, mer, lac), expression artistique (musique, peinture, écriture), méditation et pratique spirituelle, temps dans la nature apaisante, films et fiction qui permettent l'évasion saine, sommeil et rêves",
    
    motherArchetype: "Tu as intériorisé une image maternelle fluide, peut-être sacrificielle ou absente d'une façon éthérée. Ta figure maternelle était peut-être elle-même très sensible, ou en souffrance, ou mystérieusement insaisissable. L'amour maternel que tu as connu (ou désiré) était doux, peut-être idéalisé, mais manquait peut-être de limites claires et de présence stable."
  }
};
