(function registerVerbPrepositions(global) {
  "use strict";

  const sources = Object.freeze({
    inciter: { title: "Larousse · Inciter", url: "https://www.larousse.fr/dictionnaires/francais-anglais/inciter/42166" },
    partager: { title: "Larousse · Partager", url: "https://www.larousse.fr/dictionnaires/francais/partager/58342" },
    affirmer: { title: "CNRTL · Affirmer", url: "https://www.cnrtl.fr/definition/affirmer" },
    exprimer: { title: "Language Portal of Canada · Exprimer", url: "https://nos-langues.canada.ca/fr/le-rouleau-des-prepositions/exprimer" },
    sExprimer: { title: "Académie française · Exprimer / S’exprimer", url: "https://www.dictionnaire-academie.fr/article/A9E3499" },
    elire: { title: "Académie française · Élire", url: "https://www.dictionnaire-academie.fr/article/A9E0787" },
    inscrire: { title: "Larousse · Inscrire / S’inscrire", url: "https://www.larousse.fr/dictionnaires/francais/inscrire/43288" },
    fournir: { title: "Larousse · Fournir", url: "https://www.larousse.fr/dictionnaires/francais/fournir/34862" },
    deposer: { title: "Larousse · Déposer", url: "https://www.larousse.fr/dictionnaires/francais/d%C3%A9poser/23862" },
    laisserADesirer: { title: "Larousse · Laisser à désirer", url: "https://www.larousse.fr/dictionnaires/francais/d%C3%A9sirer/24529" },
    penser: { title: "Académie française · Penser", url: "https://www.dictionnaire-academie.fr/article/A9P1375" },
    evoquer: { title: "Larousse · Évoquer", url: "https://www.larousse.fr/dictionnaires/francais-anglais/%C3%A9voquer/31832" },
    remarquer: { title: "Larousse · Remarquer / Faire remarquer", url: "https://www.larousse.fr/dictionnaires/french-english/remarquer/67191" },
    destiner: { title: "Larousse · Destiner", url: "https://www.larousse.fr/dictionnaires/francais/destiner/24697" },
    empecher: { title: "Académie française · Empêcher", url: "https://www.dictionnaire-academie.fr/article/A9E1137" },
    emmener: { title: "Larousse · Emmener / Emporter", url: "https://www.larousse.fr/dictionnaires/francais/emmener/28788" },
    amener: { title: "Larousse · Amener", url: "https://www.larousse.fr/dictionnaires/francais/amener/2794" },
    apporter: { title: "Larousse · Apporter / Emporter", url: "https://www.larousse.fr/dictionnaires/francais/apporter/4729" },
    emporterTakeaway: { title: "OQLF · À emporter", url: "https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/18069186/a-emporter" },
    decouvrir: { title: "Académie française · Découvrir", url: "https://www.dictionnaire-academie.fr/article/A9D0628" },
    baisser: { title: "Larousse · Baisser", url: "https://www.larousse.fr/dictionnaires/francais/baisser/7556" },
    compter: { title: "Larousse · Compter", url: "https://www.larousse.fr/dictionnaires/francais/compter/17814" },
    seConcentrer: { title: "Larousse · Se concentrer sur", url: "https://www.larousse.fr/dictionnaires/francais-anglais/concentrer/17743" },
    reduire: { title: "Académie française · Réduire", url: "https://www.dictionnaire-academie.fr/article/A9R1135" },
    conduire: { title: "Académie française · Conduire", url: "https://www.dictionnaire-academie.fr/article/A9C3472" },
    decrocher: { title: "Larousse · Décrocher", url: "https://www.larousse.fr/dictionnaires/francais/d%C3%A9crocher/22465" },
    raccrocher: { title: "Larousse · Raccrocher", url: "https://www.larousse.fr/dictionnaires/francais/raccrocher/65893" },
    sArreter: { title: "Larousse · Arrêter / S’arrêter", url: "https://www.larousse.fr/dictionnaires/francais/arr%C3%AAter/5383" },
    manquer: { title: "Académie française · Manquer", url: "https://www.dictionnaire-academie.fr/article/A9M0575" },
    manquerLarousse: { title: "Larousse · Manquer: meanings and constructions", url: "https://www.larousse.fr/dictionnaires/francais/manquer/49234" },
    adapter: { title: "Académie française · Adapter", url: "https://www.dictionnaire-academie.fr/article/A9A0506" },
    dessiner: { title: "Larousse · Dessiner", url: "https://www.larousse.fr/dictionnaires/francais-anglais/dessiner/24539" },
    paraitre: { title: "Académie française · Paraître", url: "https://www.dictionnaire-academie.fr/article/A9P0487" },
    plaire: { title: "Académie française · Plaire", url: "https://www.dictionnaire-academie.fr/article/A9P2680" },
    rire: { title: "Académie française · Rire", url: "https://www.dictionnaire-academie.fr/article/A9R2696" },
    reagir: { title: "Académie française · Réagir", url: "https://www.dictionnaire-academie.fr/article/A9R0708" },
    accueillir: { title: "Académie française · Accueillir", url: "https://www.dictionnaire-academie.fr/article/A9A0333" },
    creer: { title: "Académie française · Créer", url: "https://www.dictionnaire-academie.fr/article/A9C4870" },
    aider: { title: "Larousse · Aider", url: "https://www.larousse.fr/dictionnaires/francais/aider/1846" },
    tuerFatigue: { title: "Larousse · Tuer de fatigue (under crever)", url: "https://www.larousse.fr/dictionnaires/francais/crever/20458" },
    eviter: { title: "Larousse · Éviter", url: "https://www.larousse.fr/dictionnaires/francais/%C3%A9viter/31886" },
    valoir: { title: "Larousse · Valoir", url: "https://www.larousse.fr/dictionnaires/francais/valoir/80995" },
    peine: { title: "Larousse · Valoir la peine de", url: "https://www.larousse.fr/dictionnaires/francais/peine/59016" },
    permettre: { title: "Larousse · Permettre", url: "https://www.larousse.fr/dictionnaires/francais/permettre/59689" },
    recevoir: { title: "Larousse · Recevoir", url: "https://www.larousse.fr/dictionnaires/francais/recevoir/66978" },
    reflechir: { title: "Larousse · Réfléchir", url: "https://www.larousse.fr/dictionnaires/francais/r%C3%A9fl%C3%A9chir/67460" },
    donner: { title: "Larousse · Donner", url: "https://www.larousse.fr/dictionnaires/francais/donner/26437" },
    perdre: { title: "Larousse · Perdre", url: "https://www.larousse.fr/dictionnaires/francais/perdre/59460" },
    bouger: { title: "Larousse · Bouger", url: "https://www.larousse.fr/dictionnaires/francais/bouger/10472" },
    aimer: { title: "OQLF · Aimer suivi d’un infinitif", url: "https://vitrinelinguistique.oqlf.gouv.qc.ca/22165/la-syntaxe/le-complement-du-verbe/aimer-suivi-dun-infinitif" },
    commencer: { title: "OQLF · Commencer : à, de, par", url: "https://vitrinelinguistique.oqlf.gouv.qc.ca/22316/la-syntaxe/les-prepositions/preposition-apres-un-verbe/prepositions-a-employer-apres-le-verbe-commencer" },
    occuper: { title: "OQLF · S’occuper : à, de", url: "https://vitrinelinguistique.oqlf.gouv.qc.ca/22273/la-syntaxe/les-prepositions/preposition-apres-un-verbe/prepositions-a-employer-apres-le-verbe-soccuper" },
    rappeler: { title: "OQLF · Se rappeler et se souvenir", url: "https://vitrinelinguistique.oqlf.gouv.qc.ca/22881/la-syntaxe/les-prepositions/preposition-apres-un-verbe/preposition-a-employer-apres-les-verbes-se-rappeler-et-se-souvenir" },
    rever: { title: "OQLF · Rêver : de, à", url: "https://vitrinelinguistique.oqlf.gouv.qc.ca/22187/la-syntaxe/les-prepositions/preposition-apres-un-verbe/prepositions-a-employer-apres-le-verbe-rever" },
    depenser: { title: "Larousse · Dépenser", url: "https://www.larousse.fr/dictionnaires/francais/d%C3%A9penser/23749" },
    habiller: { title: "Académie française · Habiller", url: "https://www.dictionnaire-academie.fr/article/A9H0015" },
    laver: { title: "Larousse · Se laver de", url: "https://www.larousse.fr/dictionnaires/francais-anglais/laver/46391" },
    ennuyer: { title: "Académie française · Ennuyer", url: "https://www.dictionnaire-academie.fr/article/A9E1713" },
    marier: { title: "Larousse · Se marier à / avec", url: "https://www.larousse.fr/dictionnaires/francais-anglais/marier/49385" },
    souhaiter: { title: "Larousse · Souhaiter", url: "https://www.larousse.fr/dictionnaires/francais/souhaiter/73654" },
    demander: { title: "OQLF · Demander et ses compléments", url: "https://vitrinelinguistique.oqlf.gouv.qc.ca/25220/la-syntaxe/le-complement-du-verbe/demander-et-ses-complements" }
  });

  // IDs describe the construction, never its position or its current wording.
  function usage(id, pattern, meaning, fr, en, note = "", sourceKey = "") {
    return Object.freeze({ id, pattern, meaning, fr, en, note,
      sources: Object.freeze(sourceKey ? [Object.freeze(sources[sourceKey])] : []) });
  }
  const u = usage;

  // Representative current constructions, including useful expressions and
  // destination/origin complements. Partitive articles (boire du café), generic
  // time/manner adjuncts, and archaic constructions are not verb government.
  const byVerb = {
    inciter: [
      u("a-infinitive", "inciter quelqu’un à + infinitive", "encourage someone to do something", "Elle incite les élèves à poser des questions.", "She encourages the students to ask questions.", "The person is direct. Replace les élèves with les: Elle les incite à poser des questions.", "inciter"),
      u("a-noun", "inciter quelqu’un à + noun", "urge someone toward a course of action", "Ce panneau incite les conducteurs à la prudence.", "This sign urges drivers to be cautious.", "À can introduce a noun such as la prudence or an action such as à ralentir.", "inciter")
    ],
    partager: [
      u("avec-person", "partager quelque chose avec quelqu’un", "share something with someone", "Je partage mon repas avec une amie.", "I share my meal with a friend.", "Avec names the person you share with.", "partager"),
      u("entre-recipients", "partager quelque chose entre + recipients", "divide something among recipients", "Nous partageons le travail entre les trois équipes.", "We divide the work among the three teams.", "Entre names the people or groups receiving the shares.", "partager"),
      u("en-portions", "partager quelque chose en + portions", "divide something into portions", "Tu partages le gâteau en quatre.", "You cut the cake into four pieces.", "En introduces the resulting parts.")
    ],
    affirmer: [
      u("a-addressee", "affirmer à quelqu’un que + clause", "state firmly to someone that something is true", "Elle affirme à ses collègues que le dossier est prêt.", "She tells her colleagues firmly that the file is ready.", "À introduces the person addressed. You can replace à ses collègues with leur: Elle leur affirme que le dossier est prêt.", "affirmer")
    ],
    exprimer: [
      u("a-recipient", "exprimer quelque chose à quelqu’un", "express something to someone", "J’exprime ma gratitude à mes collègues.", "I express my gratitude to my colleagues.", "The feeling or idea is direct. À introduces the person you address.", "exprimer")
    ],
    sExprimer: [
      u("a-oral-ecrit", "s’exprimer à l’oral / à l’écrit", "express oneself orally / in writing", "Elle s’exprime facilement à l’oral.", "She expresses herself easily when speaking.", "À l’oral and à l’écrit are fixed expressions for the mode of communication."),
      u("en-language", "s’exprimer en + language", "express oneself in a language", "Elle s’exprime en français.", "She expresses herself in French.", "", "sExprimer"),
      u("sur-topic", "s’exprimer sur + topic", "speak about an issue", "Il s’exprime sur le projet.", "He speaks about the project.", "Sur introduces the topic being discussed."),
      u("par-medium", "s’exprimer par + medium", "express oneself through a medium", "Elle s’exprime par le dessin.", "She expresses herself through drawing.", "", "sExprimer")
    ],
    elire: [
      u("a-office", "élire quelqu’un à + office", "elect someone to a position", "Les membres élisent Marie à la présidence.", "The members elect Marie as president.", "The person elected is direct. À introduces the office. You can also say élire Marie présidente.", "elire")
    ],
    inscrire: [
      u("a-enrollment", "inscrire quelqu’un à + course / activity", "enroll someone in a course or activity", "J’inscris ma fille au cours de natation.", "I enroll my daughter in swimming class.", "The person enrolled is direct. Au is à + le.", "inscrire"),
      u("a-agenda", "inscrire quelque chose à l’ordre du jour", "add something to the agenda", "Nous inscrivons cette question à l’ordre du jour.", "We add this issue to the agenda.", "", "inscrire"),
      u("sur-list", "inscrire quelque chose sur + list / surface", "write or enter something on a list or surface", "J’inscris mon nom sur la liste.", "I write my name on the list.", "", "inscrire")
    ],
    sInscrire: [
      u("a-enrollment", "s’inscrire à + course / activity", "sign up for something", "Je m’inscris au cours du soir.", "I sign up for the evening class.", "Compare inscrire quelqu’un à un cours, to enroll someone else. Here you are signing yourself up.", "inscrire"),
      u("sur-list-site", "s’inscrire sur + list / website", "register on a list or a website", "Je m’inscris sur le site de l’école.", "I register on the school’s website.", "Sur names the platform or list. À names the course or activity."),
      u("dans-framework", "s’inscrire dans + framework", "form part of a larger effort or tradition", "Cette mesure s’inscrit dans un plan plus large.", "This measure is part of a broader plan.", "This figurative sense describes how something fits into a larger whole.", "inscrire")
    ],
    fournir: [
      u("a-recipient", "fournir quelque chose à quelqu’un", "provide someone with something", "Nous fournissons le matériel aux élèves.", "We provide the students with the materials.", "The thing supplied is direct. À introduces the recipient, so you can say Nous leur fournissons le matériel.", "fournir"),
      u("en-supplies", "fournir quelqu’un en + supplies", "supply someone with something", "Ce grossiste fournit le magasin en fruits frais.", "This wholesaler supplies the store with fresh fruit.", "Here the recipient is the direct object. En introduces the supplies.", "fournir"),
      u("a-expenses", "fournir à + needs / expenses", "provide for needs or cover expenses (literary)", "Elle fournit aux dépenses du foyer.", "She covers the household expenses.", "This use has no direct object. In everyday French, payer les dépenses is more usual.", "fournir")
    ],
    evoquer: [
      u("a-experiencer", "évoquer quelque chose à quelqu’un", "bring something to someone’s mind", "Ce nom m’évoque des souvenirs.", "This name brings back memories for me.", "The memory is direct; à introduces the person reminded. Here me stands for à moi. In the mention sense, use a direct object: évoquer un problème, without de.", "evoquer")
    ],
    remarquer: [
      u("faire-a-recipient", "faire remarquer quelque chose à quelqu’un", "point something out to someone", "Je fais remarquer cette erreur à Paul.", "I point this error out to Paul.", "À introduces the person addressed in faire remarquer. Plain remarquer une erreur means notice an error and takes a direct object. With a clause: Je fais remarquer à Paul que le total est faux.", "remarquer")
    ],
    destiner: [
      u("a-recipient-use", "destiner quelque chose à quelqu’un / à un usage", "intend or earmark something for a recipient or use", "Je destine ces livres aux enfants.", "I intend these books for the children.", "The thing is direct; à introduces its recipient or purpose. À + les becomes aux. Passive: Ces livres sont destinés aux enfants.", "destiner"),
      u("a-infinitive", "destiner quelque chose à + infinitive", "intend something to be used to do something", "Elle destine cette salle à accueillir les visiteurs.", "She intends this room to be used for welcoming visitors.", "À introduces the intended function. Compare the common passive Cette salle est destinée à accueillir les visiteurs.", "destiner")
    ],
    empecher: [
      u("person-de-infinitive", "empêcher quelqu’un de + infinitive", "prevent someone from doing something", "J’empêche Paul de partir.", "I prevent Paul from leaving.", "The person is a direct object: Je l’empêche de partir. De introduces the prevented action and elides before a vowel: empêcher d’entrer.", "empecher"),
      u("de-infinitive", "empêcher de + infinitive", "make it impossible to do something", "Ce bruit empêche de dormir.", "This noise makes it impossible to sleep.", "The person affected can be left unstated. Compare Ce bruit m’empêche de dormir, where me is a direct object.", "empecher"),
      u("que-subjunctive", "empêcher que + subjunctive", "prevent something from happening", "Ce verrou empêche que la porte ne s’ouvre.", "This lock prevents the door from opening.", "The optional ne is expletive: it is not a negation and does not mean the door stays open. Ce verrou empêche que la porte s’ouvre has the same meaning.", "empecher")
    ],
    sEmpecher: [
      u("de-infinitive", "s’empêcher de + infinitive", "restrain oneself from doing something", "Je m’empêche de rire pendant le discours.", "I restrain myself from laughing during the speech.", "The reflexive pronoun names the person being stopped. De introduces the action you hold back from.", "empecher"),
      u("ne-pas-pouvoir-de", "ne pas pouvoir s’empêcher de + infinitive", "cannot help doing something", "Je ne peux pas m’empêcher de rire.", "I can’t help laughing.", "The inability comes from ne pas pouvoir. Je ne m’empêche pas de rire means I do not stop myself from laughing, without implying that I cannot stop.", "empecher"),
      u("past-ne-pas-pouvoir-de", "ne pas avoir pu s’empêcher de + infinitive", "could not help doing something", "Elles n’ont pas pu s’empêcher de rire.", "They couldn’t help laughing.", "Here pouvoir is conjugated with avoir and pu; s’empêcher remains infinitive. Compare Elles se sont empêchées de rire, where empêcher itself is conjugated with être and subject agreement.", "empecher")
    ],
    emmener: [
      u("a-destination", "emmener quelqu’un à + place", "take someone along to a place", "J’emmène les enfants au parc avec moi.", "I take the children to the park with me.", "The person is direct; à introduces the destination. The emphasis is on taking them with you. Au = à + le.", "emmener"),
      u("de-a-route", "emmener quelqu’un de + origin + à + destination", "take someone from one place to another", "Nous emmenons les enfants de l’école au parc.", "We take the children from school to the park.", "De introduces the starting point; à introduces the destination.", "emmener")
    ],
    emporter: [
      u("de-origin", "emporter quelque chose de + origin", "take something away from a place", "Elle emporte ses affaires de l’hôtel.", "She takes her belongings away from the hotel.", "The object is direct; de introduces where it is taken from. Emporter can also be used without an origin: J’emporte un parapluie.", "emmener"),
      u("a-emporter", "à emporter", "takeaway / to go", "Un café à emporter, s’il vous plaît.", "A coffee to go, please.", "A fixed expression with à + infinitive, describing something you take away. Contrast sur place, for consumption on the premises.", "emporterTakeaway")
    ],
    amener: [
      u("a-destination", "amener quelqu’un à + place", "bring someone to a place", "Tu amènes ton ami à notre fête.", "You bring your friend to our party.", "À introduces the destination. Compare emmener, taking someone along or away; the distinction reflects viewpoint and emphasis.", "amener"),
      u("a-infinitive", "amener quelqu’un à + infinitive", "lead someone to do something", "Cette discussion m’amène à réfléchir.", "This discussion leads me to reflect.", "A figurative use: the person is direct, while à introduces the resulting action.", "amener")
    ],
    apporter: [
      u("a-recipient", "apporter quelque chose à quelqu’un", "bring something to someone", "J’apporte des fleurs à ma mère.", "I bring flowers to my mother.", "The thing is direct; à introduces the recipient. Replace à ma mère with lui: Je lui apporte des fleurs.", "apporter"),
      u("de-origin", "apporter quelque chose de + origin", "bring something from a place", "J’apporte le pain de la boulangerie.", "I bring the bread from the bakery.", "De introduces the source. Compare emporter, emphasizing departure or taking something away.", "apporter"),
      u("a-abstract-target", "apporter quelque chose à + problem / project", "provide or contribute something to a problem or project", "Elle apporte une solution au problème.", "She provides a solution to the problem.", "A figurative use: apporter une réponse à une question, apporter son aide à quelqu’un.", "apporter")
    ],
    decouvrir: [
      u("a-recipient-reveal", "découvrir quelque chose à quelqu’un", "reveal something to someone (literary)", "Elle découvre ses intentions à ses proches.", "She reveals her intentions to those close to her.", "A literary reveal meaning: the secret or intention is direct; à introduces the recipient. In the ordinary discover meaning, use a direct object: découvrir une erreur.", "decouvrir")
    ],
    seRencontrer: [
      u("a-meeting-place", "se rencontrer à + place", "meet each other at a place", "Nous nous rencontrons à la gare.", "We meet at the station.", "The reciprocal meeting sense normally uses a plural subject. Use Je rencontre Paul, not je me rencontre, for I meet Paul.")
    ],
    seDonner: [
      u("temps-de-infinitive", "se donner le temps de + infinitive", "give oneself time to do something", "Je me donne le temps de réfléchir.", "I give myself time to think.", "Le temps is the direct object; se is the indirect recipient. De introduces what you take time to do."),
      u("rendez-vous-a-place", "se donner rendez-vous à + place", "arrange to meet at a place", "Nous nous donnons rendez-vous à la gare.", "We arrange to meet at the station.", "In the past: Elles se sont donné rendez-vous, with donné invariable.")
    ],
    sOffrir: [
      u("luxe-de-infinitive", "s’offrir le luxe de + infinitive", "treat oneself to the luxury of doing something", "Je m’offre le luxe de prendre une journée de repos.", "I treat myself to the luxury of taking a day off.", "Le luxe is direct; se is indirect. With a following object: Elle s’est offert une pause, without -e on offert.")
    ],
    seReveiller: [
      u("de-sleep-dream", "se réveiller de + sleep / dream", "wake up from a sleep or dream", "Elle se réveille d’un cauchemar.", "She wakes up from a nightmare.", "De introduces the sleep or dream you emerge from. Compare se réveiller, wake up, with se lever, get out of bed.")
    ],
    sEnerver: [
      u("contre-person", "s’énerver contre quelqu’un", "get angry with someone", "Il s’énerve contre son collègue.", "He gets angry with his colleague.", "Contre introduces the person your anger is directed at. Ne t’énerve pas ! means do not get worked up.")
    ],
    sAmuser: [
      u("a-infinitive", "s’amuser à + infinitive", "have fun doing something", "Elle s’amuse à inventer des histoires.", "She has fun making up stories.", "À introduces the enjoyable activity. In a warning, Ne t’amuse pas à… means do not go doing… ."),
      u("de-thing", "s’amuser de quelque chose", "find something amusing", "Nous nous amusons de nos petites erreurs.", "We find our little mistakes amusing.", "With a person as complement, s’amuser de quelqu’un can mean make fun of them.")
    ],
    seDevelopper: [
      u("a-partir-de-origin", "se développer à partir de + origin", "develop from a starting point", "La plante se développe à partir d’une graine.", "The plant develops from a seed.", "À partir de introduces the origin. The thing developing is the subject: la plante s’est développée.")
    ],
    baisser: [
      u("de-amount", "baisser de + amount", "decrease by an amount", "Le prix baisse de cinq euros.", "The price goes down by five euros.", "De gives the size of the decrease. With a direct object: Le magasin baisse le prix de cinq euros.", "baisser"),
      u("a-result", "baisser à + amount / level", "decrease to an amount or level", "Le prix baisse à dix euros.", "The price goes down to ten euros.", "À gives the resulting price; compare baisser de cinq euros, decrease by five euros.", "baisser")
    ],
    compter: [
      u("sur-person-thing", "compter sur quelqu’un / quelque chose", "count / rely on someone or something", "Je compte sur toi pour m’aider.", "I count on you to help me.", "Sur introduces the person or resource relied on. Pour + infinitive can specify the help expected.", "compter"),
      u("de-a-numbers", "compter de + starting number + à + ending number", "count from one number to another", "Les enfants comptent de un à dix.", "The children count from one to ten.", "De gives the starting number; à gives the ending number. Jusqu’à dix means up to ten.", "compter"),
      u("pour-person", "compter pour quelqu’un", "matter to someone", "Tu comptes beaucoup pour moi.", "You mean a lot to me.", "Compare Je compte sur toi, I rely on you. Without a complement: Chaque minute compte, every minute matters.", "compter"),
      u("dans-total", "compter quelque chose dans + total / calculation", "include something in a total or calculation", "Nous comptons les frais de livraison dans le total.", "We include the delivery charges in the total.", "The included item is a direct object; dans introduces the total or calculation.", "compter")
    ],
    seConcentrer: [
      u("sur-topic", "se concentrer sur + topic / task", "concentrate / focus on something", "Je me concentre sur mon travail.", "I focus on my work.", "Sur introduces what you focus on. The reflexive pronoun changes with the subject: je me concentre, nous nous concentrons. The verb can also stand alone: Je me concentre.", "seConcentrer")
    ],
    reduire: [
      u("de-amount", "réduire quelque chose de + amount", "reduce something by an amount", "Nous réduisons le prix de vingt euros.", "We reduce the price by twenty euros.", "De gives the size of the reduction, not the final price.", "reduire"),
      u("a-result", "réduire quelque chose à + result / amount", "reduce something to a result or amount", "Nous réduisons le prix à quatre-vingts euros.", "We reduce the price to eighty euros.", "À gives the resulting price. Compare réduire de vingt euros, by twenty euros.", "reduire"),
      u("a-infinitive", "réduire quelqu’un à + infinitive", "leave someone with no option but to do something", "Cette panne nous réduit à attendre.", "This breakdown leaves us with no option but to wait.", "A more formal use: à introduces the action someone is forced to resort to.", "reduire"),
      u("en-result", "réduire quelque chose en + result", "reduce something to a different form", "Elle réduit les amandes en poudre.", "She grinds the almonds into powder.", "En introduces the resulting form, as in en poudre or en miettes.", "reduire")
    ],
    conduire: [
      u("a-destination", "conduire quelqu’un à + place", "drive / take someone to a place", "Je conduis mes amis à la gare.", "I drive my friends to the station.", "The person is a direct object; à introduces the destination. Other destinations use chez, dans, or vers as appropriate.", "conduire"),
      u("de-a-route", "conduire quelqu’un de + origin + à + destination", "drive / take someone from one place to another", "Elle nous conduit de l’hôtel à l’aéroport.", "She drives us from the hotel to the airport.", "De introduces the starting point; à introduces the destination.", "conduire"),
      u("a-infinitive", "conduire quelqu’un à + infinitive", "lead someone to do something", "Cette expérience nous conduit à changer de méthode.", "This experience leads us to change our approach.", "Figurative use: the subject causes someone to take an action.", "conduire")
    ],
    decrocher: [
      u("de-source", "décrocher quelque chose de + support", "take something down from a support", "Tu décroches le tableau du mur.", "You take the picture down from the wall.", "The item is a direct object; de introduces where it was hanging. Du = de + le. Compare décrocher le téléphone, answer the phone.", "decrocher")
    ],
    raccrocher: [
      u("a-support", "raccrocher quelque chose à + support", "hang something back up on a support", "Je raccroche les clés au crochet.", "I hang the keys back on the hook.", "À introduces where the item is hung again. Au = à + le.", "raccrocher"),
      u("au-nez-de-person", "raccrocher au nez de quelqu’un", "hang up on someone", "Il me raccroche au nez.", "He hangs up on me.", "This means ending the call abruptly and rudely. The person can be expressed with an indirect object pronoun: me, te, lui, nous, vous, leur.", "raccrocher")
    ],
    sArreter: [
      u("de-infinitive", "s’arrêter de + infinitive", "stop doing something", "Je m’arrête de parler.", "I stop talking.", "De introduces the activity that stops. Arrêter de parler, without se, is also common.", "sArreter"),
      u("a-place", "s’arrêter à + place", "stop at a place", "Nous nous arrêtons à la boulangerie.", "We stop at the bakery.", "À introduces a stopping place: au feu rouge, à la gare, aux feux.", "sArreter"),
      u("pour-infinitive", "s’arrêter pour + infinitive", "stop in order to do something", "Je m’arrête pour parler à ma voisine.", "I stop to talk to my neighbor.", "Pour gives the purpose of the pause. Compare je m’arrête de parler, I stop talking.", "sArreter"),
      u("sur-topic", "s’arrêter sur + topic / detail", "dwell on; examine more closely", "Le professeur s’arrête sur un détail du texte.", "The teacher dwells on a detail in the text.", "Figurative use: give a point particular attention.", "sArreter")
    ],
    manquer: [
      u("de-noun", "manquer de + noun", "lack; be short of", "Nous manquons de temps pour terminer ce travail.", "We do not have enough time to finish this work.", "The subject is the person or group lacking something. De elides before a vowel: manquer d’eau.", "manquer"),
      u("a-person-longing", "quelqu’un manque à quelqu’un", "someone is missed by someone", "Tu me manques. Je te manque aussi.", "I miss you. You miss me too.", "The absent person is the subject. Me / te / lui / nous / vous / leur names the person who feels the absence. Paul manque à Marie means Marie misses Paul.", "manquer"),
      u("a-person-resource", "quelque chose manque à quelqu’un", "someone lacks something; something is unavailable to someone", "Le courage lui manque pour parler en public.", "He lacks the courage to speak in public.", "The missing resource is the subject, and lui names the person who lacks it. Compare Il manque de courage, where that person is the subject.", "manquerLarousse"),
      u("a-obligation", "manquer à + obligation", "fail to honor; break", "Elle manque à sa promesse.", "She breaks her promise.", "Use à for an obligation: manquer à sa parole, à ses engagements, à son devoir.", "manquerLarousse"),
      u("de-respect-a-person", "manquer de respect à quelqu’un", "show disrespect to someone", "Il manque de respect à sa collègue.", "He is disrespectful to his colleague.", "De introduces respect; à introduces the person treated disrespectfully.", "manquer"),
      u("de-infinitive-nearly", "manquer (de) + infinitive", "nearly do something; almost", "J’ai manqué de tomber dans l’escalier.", "I nearly fell on the stairs.", "De can be omitted: J’ai manqué tomber. The accident almost happened; this does not mean I forgot to fall.", "manquer"),
      u("ne-pas-de-infinitive", "ne pas manquer de + infinitive", "be sure to; not fail to", "Je ne manquerai pas de vous envoyer le document.", "I will be sure to send you the document.", "With an infinitive, negation changes the usual interpretation: this promises the action, rather than saying it nearly happened. Imperative: Ne manquez pas de nous appeler !", "manquerLarousse"),
      u("ne-pas-de-quality", "ne pas manquer de + noun", "have plenty of; certainly have", "Cette artiste ne manque pas de talent.", "This artist certainly has talent.", "Unlike ne pas manquer de + infinitive, this negates a shortage. Here the complement is a noun.", "manquer"),
      u("ne-de-rien", "ne manquer de rien", "have everything one needs", "Les enfants ne manquent de rien.", "The children have everything they need.", "Rien replaces the thing that could be lacking; do not add pas in this expression.", "manquerLarousse"),
      u("impersonal-missing", "il manque + noun / quantity", "something is missing; there is a shortage of", "Il manque deux chaises dans cette salle.", "Two chairs are missing from this room.", "Impersonal il stays singular, even before a plural quantity. Compare Deux chaises manquent, where the chairs are the grammatical subject.", "manquer"),
      u("impersonal-person-amount", "il manque à quelqu’un + amount", "someone is short by an amount", "Il me manque dix euros pour acheter ce livre.", "I am ten euros short of being able to buy this book.", "Me is an indirect object. This identifies the amount still needed, rather than saying I miss money emotionally.", "manquerLarousse"),
      u("a-appel", "manquer à l’appel", "be absent; be unaccounted for", "Deux élèves manquent à l’appel.", "Two students are absent at roll call.", "This fixed expression can also describe items that are unaccounted for.", "manquer"),
      u("de-peu", "manquer quelque chose de peu", "miss something narrowly", "J’ai manqué le bus de peu.", "I just missed the bus.", "The bus is a direct object; de peu expresses how narrowly it was missed. Compare J’ai manqué de tomber, where de introduces an infinitive.", "manquerLarousse"),
      u("person-de-interval", "manquer quelqu’un de + time interval", "miss meeting someone by a time interval", "J’ai manqué Paul de cinq minutes.", "I missed Paul by five minutes.", "Paul is a direct object: we failed to meet. This differs from Paul m’a manqué, meaning I missed Paul emotionally.", "manquerLarousse"),
      u("ne-plus-que-subjunctive", "il ne manquerait plus que + subjunctive", "that would be the last straw", "Il ne manquerait plus que le train soit annulé !", "Having the train cancelled would be the last straw!", "An idiomatic complaint about an additional unwelcome event. Que introduces a subjunctive clause; the phrase is not about lacking an object.", "manquerLarousse")
    ],
    adapter: [
      u("object-a-target", "adapter quelque chose à quelqu’un / quelque chose", "adapt something to someone / something", "J’adapte mon discours au public.", "I adapt my speech to the audience.", "The thing adapted is direct; à introduces the target. Au = à + le, aux = à + les.", "adapter")
    ],
    sAdapter: [
      u("a-person-thing", "s’adapter à quelqu’un / quelque chose", "adjust to someone / something", "Je m’adapte à mon nouvel emploi.", "I adjust to my new job.", "Keep à before the person or situation. À + thing can become y: Je m’y adapte. Compare adapter quelque chose, which takes a direct object.", "adapter")
    ],
    dessiner: [
      u("a-medium", "dessiner au crayon / à la plume / au fusain", "draw in pencil / pen and ink / charcoal", "Je dessine un paysage au crayon.", "I draw a landscape in pencil.", "À introduces the medium; au is the contraction of à + le. The thing drawn is a direct object.", "dessiner"),
      u("de-memoire", "dessiner de mémoire", "draw from memory", "Elle dessine un visage de mémoire.", "She draws a face from memory.", "De mémoire is a fixed expression describing how you draw; it does not introduce the object.")
    ],
    paraitre: [
      u("a-person", "paraître + adjective + à quelqu’un", "seem a certain way to someone", "Cette solution paraît simple à Paul.", "This solution seems simple to Paul.", "The person can be replaced by an indirect object pronoun: Cette solution lui paraît simple.", "paraitre"),
      u("adjective-de-infinitive", "il paraît + adjective + de + infinitive", "it seems ... to do something", "Il paraît inutile de recommencer.", "It seems pointless to start again.", "De belongs to the adjective construction here. With paraître alone, an infinitive follows directly: Il paraît comprendre.", "paraitre")
    ],
    plaire: [
      u("a-person", "plaire à quelqu’un", "appeal to someone; be liked by someone", "Ce livre plaît à Paul.", "Paul likes this book.", "The book is the subject. À Paul becomes lui: Ce livre lui plaît. Ça me plaît means I like it.", "plaire"),
      u("impersonal-de-infinitive", "il plaît à quelqu’un de + infinitive", "it pleases someone to do something (formal)", "Il me plaît de travailler ici.", "I am pleased to work here.", "Formal impersonal construction: il is a dummy subject, me is an indirect object, and de introduces the action. This is different from se plaire à + infinitive.", "plaire")
    ],
    rire: [
      u("de-person-thing", "rire de quelqu’un / quelque chose", "laugh at someone / something", "Nous rions de nos erreurs.", "We laugh at our mistakes.", "With a person, this often means making fun of them. Compare rire avec quelqu’un, laughing with someone.", "rire"),
      u("aux-eclats", "rire aux éclats", "laugh out loud; laugh heartily", "Elle rit aux éclats.", "She laughs out loud.", "A fixed expression; aux is the contraction of à + les.", "rire")
    ],
    reagir: [
      u("a-stimulus", "réagir à + noun", "react / respond to something", "Je réagis à cette nouvelle.", "I react to this news.", "À introduces the event, comment, or stimulus. Use au and aux with masculine singular and plural definite nouns: réagir au traitement, réagir aux critiques.", "reagir"),
      u("contre-noun", "réagir contre + noun", "push back against; actively oppose", "Nous réagissons contre cette injustice.", "We push back against this injustice.", "Contre emphasizes opposition or resistance.", "reagir")
    ],
    accueillir: [
      u("a-bras-ouverts", "accueillir quelqu’un à bras ouverts", "welcome someone with open arms", "Nous accueillons nos invités à bras ouverts.", "We welcome our guests with open arms.", "À bras ouverts is a fixed expression. The person welcomed is a direct object.", "accueillir")
    ],
    creer: [
      u("de-toutes-pieces", "créer quelque chose de toutes pièces", "create something from scratch", "Elle crée un personnage de toutes pièces.", "She creates a character from scratch.", "De toutes pièces is a fixed expression. The thing created is a direct object.", "creer")
    ],
    aider: [
      u("person-a-infinitive", "aider quelqu’un à + infinitive", "help someone do something", "J’aide Paul à porter sa valise.", "I help Paul carry his suitcase.", "The person is a direct object; à introduces the action. With an object pronoun: Je l’aide à porter sa valise.", "aider"),
      u("a-infinitive", "aider à + infinitive", "help to do something", "Nous aidons à préparer le repas.", "We help prepare the meal.", "No person needs to be named before à.", "aider"),
      u("a-noun", "aider à + noun", "contribute to; facilitate", "La marche aide à la digestion.", "Walking helps digestion.", "Here à introduces the process being facilitated; aider quelqu’un uses a direct object.", "aider")
    ],
    tuer: [
      u("de-fatigue", "tuer quelqu’un de fatigue", "wear someone out; exhaust (figurative)", "Cette longue journée me tue de fatigue.", "This long day wears me out.", "De introduces the cause of exhaustion. The ordinary verb takes a direct object: tuer un moustique.", "tuerFatigue")
    ],
    eviter: [
      u("de-infinitive", "éviter de + infinitive", "avoid doing something; try not to", "J’évite de conduire la nuit.", "I avoid driving at night.", "Keep de before the action; use a direct object with a noun: éviter les embouteillages.", "eviter"),
      u("a-person", "éviter quelque chose à quelqu’un", "spare someone something", "Ce raccourci évite un long détour à Paul.", "This shortcut saves Paul a long detour.", "À introduces the person spared the inconvenience.", "eviter"),
      u("a-person-de-infinitive", "éviter à quelqu’un de + infinitive", "save someone from having to do something", "Ce service évite aux clients de se déplacer.", "This service saves the customers from having to make the trip.", "À introduces the person; de introduces the action they no longer need to do.", "eviter")
    ],
    impersonalValoir: [
      u("mieux-que-de", "il vaut mieux + infinitive + que (de) + infinitive", "it is better to do X than to do Y", "Il vaut mieux attendre que de prendre un risque.", "It is better to wait than to take a risk.", "De follows que in this comparison and can be omitted. After il vaut mieux alone, the infinitive follows directly: Il vaut mieux attendre.", "valoir"),
      u("peine-de", "valoir la peine de + infinitive", "be worth doing", "Ce livre ? Il vaut la peine d’être lu.", "This book? It is worth reading.", "Here il refers to the book. De belongs to the expression valoir la peine de.", "peine")
    ],
    permettre: [
      u("a-person-de-infinitive", "permettre à quelqu’un de + infinitive", "allow someone to do something", "Je permets à Paul de sortir.", "I allow Paul to go out.", "À introduces the person; de introduces the action. With a pronoun: Je lui permets de sortir.", "permettre"),
      u("de-infinitive", "permettre de + infinitive", "make it possible to; enable", "Ce billet permet de visiter le musée.", "This ticket allows entry to the museum.", "The person doing the action can be left unstated.", "permettre"),
      u("a-person", "permettre quelque chose à quelqu’un", "allow someone something", "Le professeur permet une pause aux élèves.", "The teacher allows the students a break.", "The thing allowed is direct; à introduces the recipient."),
      u("etre-permis-de", "il est permis de + infinitive", "it is allowed to", "Il est permis de prendre des photos ici.", "Taking photos is allowed here.", "An impersonal passive construction; de introduces the permitted action.", "permettre")
    ],
    recevoir: [
      u("de-sender", "recevoir quelque chose de quelqu’un", "receive something from someone", "Je reçois une lettre de ma sœur.", "I receive a letter from my sister.", "De introduces the sender; the item received is a direct object."),
      u("a-diner", "recevoir quelqu’un à dîner", "have someone over for dinner", "Nous recevons nos amis à dîner.", "We have our friends over for dinner.", "Here recevoir means host, and à dîner states the occasion.", "recevoir"),
      u("etre-recu-a", "être reçu(e) à + exam / competition", "pass an exam; be admitted after a competitive exam", "Elle est reçue au concours.", "She has passed the competitive exam.", "A passive construction. Reçu agrees with the subject: reçue, reçus, reçues. À + le = au.", "recevoir")
    ],
    reflechir: [
      u("a-topic", "réfléchir à + noun", "think about; consider", "Je réfléchis à ce problème.", "I think about this problem.", "Sur is also possible: réfléchir sur une question. For this meaning, introduce the topic with a preposition.", "reflechir"),
      u("a-contracted", "réfléchir au / aux", "à + le = au; à + les = aux", "Nous réfléchissons aux conséquences de cette décision.", "We think about the consequences of this decision.", "The de here connects conséquences to décision; it is not a réfléchir de construction.")
    ],
    donner: [
      u("a-person", "donner quelque chose à quelqu’un", "give someone something", "Je donne ce livre à Paul.", "I give Paul this book.", "À introduces the recipient: à Paul → lui; aux enfants → leur."),
      u("a-infinitive", "donner à + infinitive", "provide something to do", "Je donne à manger au chat.", "I feed the cat.", "Common with manger / boire; the recipient can also follow à.", "donner"),
      u("a-penser", "donner à penser", "give food for thought", "Cette question donne à penser.", "This question gives food for thought.", "A fixed expression.", "donner"),
      u("envie-de", "donner envie de + infinitive", "make someone want to", "Cette chanson me donne envie de danser.", "This song makes me want to dance.", "De belongs to the whole expression donner envie de."),
      u("etre-donne-de", "il est donné à quelqu’un de + infinitive", "someone is given the opportunity to (formal)", "Il n’est pas donné à tout le monde de voyager autant.", "Not everyone has the opportunity to travel so much.", "A formal impersonal passive construction: à introduces the person, de the action.", "donner")
    ],
    perdre: [
      u("a-game", "perdre à + game / sport", "lose at a game / sport", "Je perds souvent aux échecs.", "I often lose at chess.", "À + les = aux. Compare perdre un match, with a direct object.", "perdre"),
      u("a-infinitive", "perdre à + infinitive", "lose something in quality / appeal by", "Ce film perd à être vu sur un petit écran.", "This film loses some of its appeal when watched on a small screen.", "À introduces an action that puts someone or something at a disadvantage; contrast gagner à.", "perdre"),
      u("temps-a", "perdre du temps à + infinitive", "waste time doing something", "Il perd du temps à chercher ses clés.", "He wastes time looking for his keys.", "À belongs to the expression perdre du temps à; ordinary perdre takes a direct object."),
      u("de-vue", "perdre quelqu’un / quelque chose de vue", "lose sight of", "Je perds mon ami de vue dans la foule.", "I lose sight of my friend in the crowd.", "A fixed expression; it can also mean lose touch with someone.", "perdre")
    ],
    bouger: [
      u("de-place", "bouger de + place", "move / leave from a place", "Il ne bouge pas de sa chaise.", "He does not leave his chair.", "Often used in negatives: ne pas bouger de chez soi. De introduces the place left, not another infinitive.", "bouger")
    ],
    souhaiter: [
      u("a-person", "souhaiter quelque chose à quelqu’un", "wish someone something", "Je souhaite un bon voyage à Léa.", "I wish Léa a good trip."),
      u("a-person-de-infinitive", "souhaiter à quelqu’un de + infinitive", "wish that someone does something", "Je souhaite à Léa de réussir son examen.", "I hope Léa passes her exam.", "De introduces the action wished for someone else; for your own wish, use souhaiter + infinitive directly.", "souhaiter")
    ],
    occuper: [
      u("a-activity", "occuper quelqu’un à + infinitive", "keep someone busy doing something", "Cette activité occupe les enfants à dessiner.", "This activity keeps the children busy drawing.")
    ],
    sAbonner: [
      u("a-subscription", "s’abonner à + noun", "subscribe to", "Je m’abonne à ce magazine.", "I subscribe to this magazine."),
      u("a-contracted", "s’abonner au / aux", "à + le = au; à + les = aux", "Elle s’abonne aux cours en ligne.", "She subscribes to the online courses.")
    ],
    sOccuper: [
      u("de-person-thing", "s’occuper de + person / thing", "look after; take care of", "Je m’occupe du chat de ma voisine.", "I look after my neighbor’s cat."),
      u("de-infinitive", "s’occuper de + infinitive", "take responsibility for doing something", "Elle s’occupe de réserver les billets.", "She takes care of booking the tickets.", "De introduces a task you take responsibility for.", "occuper"),
      u("a-infinitive", "s’occuper à + infinitive", "keep oneself busy doing something", "Il s’occupe à dessiner pendant le trajet.", "He keeps himself busy drawing during the journey.", "À describes how you occupy your time, often a leisure activity.", "occuper")
    ],
    montrer: [
      u("a-person", "montrer quelque chose à quelqu’un", "show someone something", "Je montre cette photo à mes amis.", "I show this photo to my friends.")
    ],
    interesser: [
      u("a-thing", "intéresser quelqu’un à quelque chose", "get someone interested in something", "Ce professeur intéresse ses élèves à la science.", "This teacher gets his students interested in science.")
    ],
    sInteresser: [
      u("a-topic", "s’intéresser à + noun", "be interested in", "Elle s’intéresse à l’histoire.", "She is interested in history.")
    ],
    etreVerb: [
      u("a-owner", "être à quelqu’un", "belong to someone", "Ce livre est à Paul.", "This book belongs to Paul."),
      u("de-origin", "être de + place", "be from", "Je suis de Lyon.", "I am from Lyon."),
      u("a-infinitive", "être à + infinitive", "be to be done; need doing", "Ce formulaire est à remplir.", "This form needs to be filled in.", "A passive meaning: the form is the thing to be filled in.")
    ],
    avoirVerb: [
      u("a-infinitive", "avoir à + infinitive", "have to do something", "J’ai à préparer une présentation.", "I have to prepare a presentation."),
      u("besoin-de", "avoir besoin de + noun / infinitive", "need something; need to do something", "J’ai besoin de dormir.", "I need to sleep.", "De belongs to the expression avoir besoin de."),
      u("envie-de", "avoir envie de + noun / infinitive", "feel like; want", "Elle a envie de voyager.", "She feels like traveling.", "De belongs to the expression avoir envie de.")
    ],
    aller: [
      u("a-destination", "aller à + place", "go to", "Nous allons au cinéma.", "We are going to the cinema.")
    ],
    venir: [
      u("de-origin", "venir de + place", "come from", "Elle vient du Canada.", "She comes from Canada."),
      u("de-infinitive", "venir de + infinitive", "have just done something", "Je viens de finir le travail.", "I have just finished the work.", "Present venir de + infinitive expresses the recent past."),
      u("a-destination", "venir à + place", "come to", "Tu viens à la fête.", "You are coming to the party.")
    ],
    tenir: [
      u("a-noun", "tenir à + noun / person", "care about; be attached to", "Je tiens à cette amitié.", "I value this friendship."),
      u("a-infinitive", "tenir à + infinitive", "be keen to; insist on", "Je tiens à vous remercier.", "I would like to thank you."),
      u("de-person", "tenir de quelqu’un", "take after someone", "Elle tient de sa mère.", "She takes after her mother.")
    ],
    prendre: [
      u("a-person", "prendre quelque chose à quelqu’un", "take something from someone", "Il prend le ballon à son frère.", "He takes the ball from his brother."),
      u("soin-de", "prendre soin de + noun / person", "take care of", "Nous prenons soin de nos plantes.", "We take care of our plants.", "Learn prendre soin de as an expression."),
      u("part-a", "prendre part à + noun", "take part in", "Elle prend part à la réunion.", "She takes part in the meeting.")
    ],
    apprendre: [
      u("a-infinitive", "apprendre à + infinitive", "learn to", "J’apprends à conduire.", "I am learning to drive."),
      u("a-person", "apprendre quelque chose à quelqu’un", "teach someone something", "Il apprend le français aux enfants.", "He teaches the children French."),
      u("de-person", "apprendre de quelqu’un", "learn from someone", "Nous apprenons beaucoup de notre professeur.", "We learn a lot from our teacher.")
    ],
    comprendre: [
      u("rien-a", "ne rien comprendre à + noun", "not understand anything about", "Je ne comprends rien à cette règle.", "I do not understand this rule at all.", "Contrast with the direct object: Je comprends cette règle.")
    ],
    faire: [
      u("attention-a", "faire attention à + noun / infinitive", "pay attention to; take care to", "Je fais attention à bien prononcer les mots.", "I take care to pronounce the words properly."),
      u("part-de", "faire part de quelque chose à quelqu’un", "tell someone about; share", "Elle fait part de son projet à ses collègues.", "She tells her colleagues about her plan.", "De introduces what is shared; à introduces the people receiving the information.")
    ],
    mettre: [
      u("a-place", "mettre quelque chose à + place", "put something somewhere", "Je mets le lait au réfrigérateur.", "I put the milk in the refrigerator."),
      u("temps-a", "mettre du temps à + infinitive", "take time to", "Il met du temps à comprendre.", "He takes time to understand.", "The full expression is mettre du temps à.")
    ],
    devoir: [
      u("a-person", "devoir quelque chose à quelqu’un", "owe someone something", "Je dois dix euros à Paul.", "I owe Paul ten euros.", "For obligation, use devoir + infinitive directly: Je dois partir.")
    ],
    vouloir: [
      u("en-a-person", "en vouloir à quelqu’un", "be angry with; resent", "J’en veux à Paul.", "I am angry with Paul.", "En is part of this expression; ordinary vouloir + infinitive takes no preposition."),
      u("de-noun", "ne pas vouloir de + noun / person", "not want; reject", "Je ne veux pas de cette aide.", "I do not want this help.", "Common in negative sentences. De can precede a demonstrative, as here; it is not simply a partitive article.")
    ],
    savoir: [
      u("de-topic", "savoir quelque chose de + noun / person", "know something about", "Je ne sais rien de ce projet.", "I know nothing about this project.", "To know how to do something, use savoir + infinitive directly: Je sais nager.")
    ],
    connaitre: [
      u("de-vue", "connaître quelqu’un de vue", "know someone by sight", "Je connais cette voisine de vue.", "I know this neighbor by sight.", "De vue is a fixed expression; the person remains a direct object.")
    ],
    boire: [
      u("a-toast", "boire à + noun", "drink to; make a toast to", "Nous buvons à votre réussite.", "We drink to your success.", "This is a toast. In boire du café, du is a partitive article.")
    ],
    dire: [
      u("a-person", "dire quelque chose à quelqu’un", "say something to someone", "Je dis bonjour à Marie.", "I say hello to Marie."),
      u("de-infinitive", "dire à quelqu’un de + infinitive", "tell someone to do something", "Elle dit à Paul de patienter.", "She tells Paul to wait.")
    ],
    offrir: [
      u("a-person", "offrir quelque chose à quelqu’un", "give someone something", "J’offre un livre à mon frère.", "I give my brother a book."),
      u("de-infinitive", "offrir de + infinitive", "offer to do something", "Elle offre de nous aider.", "She offers to help us.")
    ],
    ouvrir: [
      u("a-person", "ouvrir à quelqu’un", "open the door for someone", "J’ouvre au facteur.", "I open the door for the mail carrier.", "The door can be left unstated.")
    ],
    ecrire: [
      u("a-person", "écrire à quelqu’un", "write to someone", "J’écris à ma sœur.", "I write to my sister.")
    ],
    lire: [
      u("a-person", "lire quelque chose à quelqu’un", "read something to someone", "Elle lit une histoire aux enfants.", "She reads a story to the children.")
    ],
    suivre: [
      u("de-pres", "suivre quelqu’un / quelque chose de près", "follow closely", "Je suis ce dossier de près.", "I follow this case closely.", "De près is a fixed expression; ce dossier remains a direct object.")
    ],
    vivre: [
      u("de-income", "vivre de + noun", "live on; earn a living from", "Elle vit de sa musique.", "She earns her living from her music.")
    ],
    courir: [
      u("a-destination", "courir à + place", "run to", "Il court à la gare.", "He runs to the station."),
      u("de-a-route", "courir de X à Y", "run from X to Y", "Elle court de la gare à l’hôtel.", "She runs from the station to the hotel.")
    ],
    partir: [
      u("de-origin", "partir de + place", "leave from; start from", "Le train part de Lyon.", "The train leaves from Lyon."),
      u("a-destination", "partir à + place", "leave for", "Elle part à Paris demain.", "She leaves for Paris tomorrow.")
    ],
    sortir: [
      u("de-origin", "sortir de + place", "come out of; leave", "Je sors du bureau.", "I leave the office.")
    ],
    servir: [
      u("a-infinitive", "servir à + infinitive", "be used to; serve to", "Ce couteau sert à couper le pain.", "This knife is used to cut bread."),
      u("de-role", "servir de + noun", "serve as; act as", "Cette boîte sert de table.", "This box serves as a table."),
      u("a-person", "servir quelque chose à quelqu’un", "serve someone something", "Je sers du thé à mes invités.", "I serve tea to my guests.", "À introduces the recipients; du thé is a partitive object.")
    ],
    parler: [
      u("a-person", "parler à quelqu’un", "speak to someone", "Je parle au professeur.", "I speak to the teacher."),
      u("de-topic", "parler de + noun", "talk about", "Nous parlons de notre voyage.", "We talk about our trip.")
    ],
    expliquer: [
      u("a-person", "expliquer quelque chose à quelqu’un", "explain something to someone", "J’explique la règle aux élèves.", "I explain the rule to the students.")
    ],
    proposer: [
      u("de-infinitive", "proposer de + infinitive", "suggest doing; offer to do", "Je propose de partir tôt.", "I suggest leaving early."),
      u("a-person", "proposer quelque chose à quelqu’un", "suggest / offer something to someone", "Elle propose son aide à Paul.", "She offers Paul her help."),
      u("a-person-de-infinitive", "proposer à quelqu’un de + infinitive", "suggest that someone do something", "Je propose à Léa de venir avec nous.", "I suggest that Léa come with us.")
    ],
    deposer: [
      u("a-place", "déposer quelque chose / quelqu’un à + place", "drop off somewhere", "Je dépose les enfants à l’école.", "I drop the children off at school.", "The thing or person is direct. À introduces the drop-off location.", "deposer"),
      u("aupres-de-authority", "déposer quelque chose auprès de + authority", "file something with an authority", "Elle dépose un brevet auprès de l’administration compétente.", "She files a patent with the relevant authority.", "Auprès de introduces the authority receiving the filing.", "deposer"),
      u("sur-account", "déposer de l’argent sur + account", "deposit money into an account", "Je dépose de l’argent sur mon compte.", "I deposit money into my account.", "Sur introduces the account. De l’ is a partitive article before argent.", "deposer")
    ],
    depenser: [
      u("a-infinitive", "dépenser son énergie à + infinitive", "spend one’s energy doing something", "Elle dépense son énergie à organiser la fête.", "She spends her energy organizing the party.", "With money, pour / en are common. De l’argent is a partitive object.", "depenser")
    ],
    chercher: [
      u("a-infinitive", "chercher à + infinitive", "try to; seek to", "Je cherche à comprendre cette règle.", "I am trying to understand this rule.")
    ],
    changer: [
      u("de-noun", "changer de + noun", "change; switch", "Je change de train à Lyon.", "I change trains in Lyon."),
      u("a-thing", "changer quelque chose à quelque chose", "change something about something", "Je ne change rien à ce texte.", "I do not change anything in this text.")
    ],
    manger: [
      u("a-faim", "manger à sa faim", "eat one’s fill; have enough to eat", "Les enfants mangent à leur faim.", "The children have enough to eat.", "A fixed expression, not a general manger à + infinitive pattern.")
    ],
    inviter: [
      u("a-event", "inviter quelqu’un à + event", "invite someone to", "J’invite Léa au dîner.", "I invite Léa to dinner."),
      u("a-infinitive", "inviter quelqu’un à + infinitive", "invite someone to do something", "Elle nous invite à entrer.", "She invites us to come in.")
    ],
    aimer: [
      u("a-infinitive", "aimer à + infinitive", "like to; be pleased to", "J’aime à penser que tout ira bien.", "I like to think that everything will go well.", "Especially common with penser / croire. With other verbs, à is formal; ordinary speech usually uses aimer + infinitive directly. Aimer de is archaic.", "aimer")
    ],
    preferer: [
      u("a-comparison", "préférer X à Y", "prefer X to Y", "Je préfère le thé au café.", "I prefer tea to coffee.")
    ],
    envoyer: [
      u("a-person", "envoyer quelque chose à quelqu’un", "send something to someone", "J’envoie une photo à ma sœur.", "I send my sister a photo.")
    ],
    payer: [
      u("a-person", "payer quelque chose à quelqu’un", "pay someone for something", "Je paie le loyer au propriétaire.", "I pay the rent to the landlord."),
      u("de-poche", "payer de sa poche", "pay out of one’s own pocket", "Elle paie le billet de sa poche.", "She pays for the ticket out of her own pocket.", "A fixed expression.")
    ],
    essayer: [
      u("de-infinitive", "essayer de + infinitive", "try to", "J’essaie de parler français.", "I try to speak French.")
    ],
    gagner: [
      u("a-infinitive", "gagner à + infinitive", "benefit from doing something", "Tu gagnes à écouter les conseils de ton professeur.", "You benefit from listening to your teacher’s advice.", "This sense means benefit, not win a competition.")
    ],
    penser: [
      u("a-noun", "penser à + noun / person", "think about; have in mind", "Je pense à ce film.", "I am thinking about this film.", "À introduces what is on your mind, without necessarily giving an opinion. Compare penser de, which introduces what you evaluate. For a person: Je pense à mes amis.", "penser"),
      u("a-infinitive", "penser à + infinitive", "remember to; think of doing", "Je pense à fermer la fenêtre.", "I remember to close the window.", "Pense à fermer la fenêtre ! means Remember to close the window!", "penser"),
      u("de-opinion", "penser de + noun / person", "have an opinion of", "Je pense du bien de ce film.", "I have a good opinion of this film.", "De ce film introduces what you evaluate. In du bien, du is a partitive article: penser du bien / du mal de quelqu’un ou de quelque chose.", "penser"),
      u("de-opinion-question", "Que penser de + noun / person ?", "ask for an opinion", "Que penses-tu de ce film ?", "What do you think of this film?", "This asks for your opinion of the film. Penses-tu à ce film ? instead asks whether you are thinking about it. Qu’en penses-tu ? means What do you think of it?", "penser")
    ],
    porter: [
      u("a-destination", "porter quelque chose à quelqu’un / à un lieu", "carry / take something to", "Je porte les valises à la réception.", "I take the suitcases to reception."),
      u("atteinte-a", "porter atteinte à + noun", "harm; damage", "Ce bruit porte atteinte à notre tranquillité.", "This noise disturbs our peace.", "A fixed expression.")
    ],
    supprimer: [
      u("de-source", "supprimer quelque chose de quelque chose", "remove something from", "Je supprime ce nom de la liste.", "I remove this name from the list.")
    ],
    finir: [
      u("de-infinitive", "finir de + infinitive", "finish doing something", "Je finis de préparer le dîner.", "I finish preparing dinner.")
    ],
    agrandir: [
      u("de-amount", "agrandir quelque chose de + amount", "enlarge something by an amount", "Nous agrandissons la terrasse de deux mètres.", "We enlarge the terrace by two meters.", "De introduces the amount of the increase, not another verb.")
    ],
    choisir: [
      u("de-infinitive", "choisir de + infinitive", "choose to", "Je choisis de rester ici.", "I choose to stay here.")
    ],
    reussir: [
      u("a-infinitive", "réussir à + infinitive", "manage to; succeed in", "Je réussis à ouvrir la porte.", "I manage to open the door.")
    ],
    unir: [
      u("a-thing", "unir quelque chose à quelque chose", "join / unite something with something", "Cette passerelle unit le parc au quartier.", "This footbridge connects the park to the neighborhood.")
    ],
    attendre: [
      u("de-person", "attendre quelque chose de quelqu’un", "expect something from someone", "J’attends une réponse de Paul.", "I expect a reply from Paul.", "In this sense, attendre means expect. To wait for a bus: attendre le bus, with no preposition.")
    ],
    arriver: [
      u("a-infinitive", "arriver à + infinitive", "manage to", "J’arrive à comprendre ce texte.", "I manage to understand this text."),
      u("a-destination", "arriver à + place", "arrive at / in", "Nous arrivons à la gare.", "We arrive at the station.")
    ],
    habiter: [
      u("a-place", "habiter à + city / place", "live in", "J’habite à Paris.", "I live in Paris.", "For countries, the preposition varies: en France, au Canada, aux États-Unis.")
    ],
    trouver: [
      u("a-redire", "trouver à redire à quelque chose", "find fault with something", "Il trouve à redire à tout.", "He finds fault with everything.", "A fixed expression; ordinary trouver takes a direct object.")
    ],
    laisser: [
      u("a-person", "laisser quelque chose à quelqu’un", "leave something for / to someone", "Je laisse les clés à Paul.", "I leave the keys with Paul."),
      u("de-cote", "laisser de côté", "set aside; leave out", "Nous laissons ce problème de côté.", "We set this problem aside.", "A fixed expression."),
      u("a-person-le-soin-de", "laisser à quelqu’un le soin de + infinitive", "leave someone in charge of doing something", "Nous laissons à Léa le soin de choisir le lieu.", "We leave it to Léa to choose the location.", "À names the person given the task. De introduces the task after le soin. Compare laisser Léa choisir, to let Léa choose."),
      u("a-desirer", "laisser à désirer", "leave much to be desired", "La qualité du service laisse à désirer.", "The quality of the service leaves much to be desired.", "Use this fixed expression for something unsatisfactory.", "laisserADesirer")
    ],
    reserver: [
      u("a-person", "réserver quelque chose à quelqu’un", "reserve something for someone", "Je réserve cette place à Léa.", "I reserve this seat for Léa.")
    ],
    passer: [
      u("de-a-transition", "passer de X à Y", "switch / move from X to Y", "Nous passons du français à l’anglais.", "We switch from French to English."),
      u("temps-a", "passer du temps à + infinitive", "spend time doing something", "Je passe du temps à lire.", "I spend time reading."),
      u("a-next", "passer à + noun", "move on to", "Nous passons à la question suivante.", "We move on to the next question.")
    ],
    commencer: [
      u("a-infinitive", "commencer à + infinitive", "start to; begin doing", "Je commence à comprendre.", "I begin to understand."),
      u("de-infinitive", "commencer de + infinitive", "begin doing (formal / literary)", "Elle commence de raconter son voyage.", "She begins to tell the story of her trip.", "Both à and de are correct. À is the usual choice; de is formal or literary.", "commencer")
    ],
    voyager: [
      u("de-a-route", "voyager de X à Y", "travel from X to Y", "Nous voyageons de Paris à Rome.", "We travel from Paris to Rome.", "De marks the starting point; à marks the destination.")
    ],
    travailler: [
      u("a-project", "travailler à + noun / infinitive", "work on; work to", "Elle travaille à améliorer le service.", "She works to improve the service.")
    ],
    dejeuner: [
      u("de-food", "déjeuner de + food", "have something for lunch", "Il déjeune d’une salade.", "He has a salad for lunch.", "More formal than manger une salade pour le déjeuner.")
    ],
    acheter: [
      u("a-seller", "acheter quelque chose à quelqu’un", "buy something from someone", "J’achète ce vélo à mon voisin.", "I buy this bicycle from my neighbor.", "Depending on context, à quelqu’un can also identify the person you buy something for.")
    ],
    rentrer: [
      u("a-destination", "rentrer à + place", "go / come back to", "Je rentre à la maison.", "I go home."),
      u("de-origin", "rentrer de + place / activity", "return from", "Elle rentre du travail.", "She returns from work.")
    ],
    demander: [
      u("a-person", "demander quelque chose à quelqu’un", "ask someone for something", "Je demande un conseil au professeur.", "I ask the teacher for advice."),
      u("a-person-de-infinitive", "demander à quelqu’un de + infinitive", "ask someone to do something", "Je demande à Paul de venir.", "I ask Paul to come."),
      u("de-infinitive", "demander de + infinitive", "request that something be done", "Le professeur demande de respecter le silence.", "The teacher asks everyone to remain quiet.", "When the person asked is specified, use demander à quelqu’un de.", "demander"),
      u("a-infinitive", "demander à + infinitive", "ask to do something", "Elle demande à parler au directeur.", "She asks to speak to the manager.", "The subject wants to do the action; with à quelqu’un de, someone else is asked to do it.", "demander")
    ],
    jouer: [
      u("a-game", "jouer à + game / sport", "play a game / sport", "Je joue au tennis.", "I play tennis.", "À + le = au; à + les = aux: jouer aux cartes."),
      u("de-instrument", "jouer de + instrument", "play an instrument", "Elle joue du piano.", "She plays the piano.", "De + le = du; de + les = des: jouer des cymbales.")
    ],
    nager: [
      u("a-contre-courant", "nager à contre-courant", "swim against the current", "Il nage à contre-courant.", "He swims against the current.", "A fixed expression, also used figuratively for opposing the prevailing view.")
    ],
    tourner: [
      u("a-direction", "tourner à gauche / à droite", "turn left / right", "Je tourne à gauche.", "I turn left."),
      u("a-result", "tourner à + noun", "turn into; end in", "La discussion tourne à la dispute.", "The discussion turns into an argument.")
    ],
    couter: [
      u("a-person", "coûter quelque chose à quelqu’un", "cost someone something", "Ce voyage coûte cent euros à Paul.", "This trip costs Paul one hundred euros.")
    ],
    entrer: [
      u("a-institution", "entrer à + institution / place", "enter; join", "Elle entre à l’université cette année.", "She starts university this year.", "For an ordinary room or building, dans is often used: entrer dans la salle.")
    ],
    monter: [
      u("a-destination", "monter à + place", "go up to", "Je monte au deuxième étage.", "I go up to the second floor."),
      u("a-level", "monter à + amount", "rise to; reach", "La température monte à trente degrés.", "The temperature rises to thirty degrees."),
      u("de-amount", "monter de + amount", "rise by", "La température monte de trois degrés.", "The temperature rises by three degrees.", "À gives the final level; de gives the amount of the increase.")
    ],
    retourner: [
      u("a-destination", "retourner à + place", "go back to", "Je retourne au bureau.", "I go back to the office.")
    ],
    rester: [
      u("a-place", "rester à + place", "stay at / in", "Je reste à la maison.", "I stay at home."),
      u("a-infinitive", "rester à + infinitive", "remain to be done", "Il reste à vérifier les dates.", "The dates still need to be checked.", "An impersonal construction with il: something remains to be done.")
    ],
    tomber: [
      u("de-origin", "tomber de + place", "fall from / off", "Le livre tombe de la table.", "The book falls off the table."),
      u("de-cause", "tomber de + cause", "collapse from", "Il tombe de fatigue.", "He collapses from exhaustion."),
      u("a-eau", "tomber à l’eau", "fall through; fail to happen", "Notre projet tombe à l’eau.", "Our plan falls through.", "A fixed expression; literally, fall into the water.")
    ],
    descendre: [
      u("de-origin", "descendre de + place / vehicle", "come down from; get off", "Je descends du bus.", "I get off the bus."),
      u("a-destination", "descendre à + place", "go down to; get off at", "Je descends à la prochaine station.", "I get off at the next station.")
    ],
    revenir: [
      u("de-origin", "revenir de + place", "come back from", "Je reviens de Paris.", "I come back from Paris."),
      u("a-destination", "revenir à + place / topic", "come back to; return to", "Nous revenons à la première question.", "We return to the first question."),
      u("a-person", "revenir à quelqu’un de + infinitive", "be someone’s responsibility to", "Il revient à Paul de décider.", "It is up to Paul to decide.", "An impersonal construction: à names the responsible person, de introduces the action.")
    ],
    naitre: [
      u("de-cause", "naître de + noun", "arise from; be born of", "Cette idée naît de notre discussion.", "This idea arises from our discussion."),
      u("a-place", "naître à + city", "be born in", "Dans ce roman, le héros naît à Lyon.", "In this novel, the hero is born in Lyon.", "Present tense is natural in a story summary; for a real birth, use est né(e) à.")
    ],
    mourir: [
      u("de-cause", "mourir de + noun", "die of / from", "La plante meurt de soif.", "The plant dies from lack of water."),
      u("de-rire", "mourir de rire", "laugh very hard", "Nous mourons de rire.", "We are laughing our heads off.", "A figurative expression.")
    ],
    ilYA: [
      u("a-infinitive", "il y a quelque chose à + infinitive", "there is something to do", "Il y a trois exercices à faire.", "There are three exercises to do.", "À describes what is to be done with the noun: exercices à faire.")
    ],
    impersonalFaire: [
      u("bien-de", "ça fait du bien de + infinitive", "it feels good to", "Ça fait du bien de se reposer.", "It feels good to rest.", "The preposition belongs to the whole expression; weather expressions such as il fait chaud use no à / de complement.")
    ],
    impersonalEtre: [
      u("temps-de", "il est temps de + infinitive", "it is time to", "Il est temps de partir.", "It is time to leave."),
      u("adjective-de", "il est + adjective + de + infinitive", "it is [adjective] to do something", "Il est important de pratiquer.", "It is important to practice.", "Common with important, facile, difficile, utile. The preposition is part of the adjective construction.")
    ],
    sAgir: [
      u("de-noun", "il s’agit de + noun", "it is about; it concerns", "Il s’agit du nouveau projet.", "It is about the new project."),
      u("de-infinitive", "il s’agit de + infinitive", "the task / point is to", "Il s’agit de trouver une solution.", "The task is to find a solution.")
    ],
    seLaver: [
      u("de-accusation", "se laver de + accusation / suspicion", "clear oneself of", "Il se lave de tout soupçon grâce à ces preuves.", "He clears himself of all suspicion with this evidence.", "A figurative use; washing oneself normally has no de complement.", "laver"),
      u("mains-de", "se laver les mains de quelque chose", "wash one’s hands of something", "Elle se lave les mains de cette affaire.", "She washes her hands of this affair.", "An idiom meaning to disclaim responsibility.")
    ],
    seLever: [
      u("de-place", "se lever de + seat / table", "get up from", "Elle se lève de table.", "She gets up from the table.")
    ],
    seReposer: [
      u("de-fatigue", "se reposer de + tiring activity", "rest / recover from", "Je me repose de mon long voyage.", "I rest after my long journey.")
    ],
    sHabiller: [
      u("de-color", "s’habiller de + color / material", "dress in", "Elle s’habille de noir.", "She dresses in black.", "En noir is also common; de can also introduce a fabric: s’habiller de laine.", "habiller")
    ],
    seTrouver: [
      u("a-place", "se trouver à + place", "be located at / in", "Le musée se trouve au centre de la ville.", "The museum is located in the city center.")
    ],
    sePasser: [
      u("de-noun", "se passer de + noun / person", "do without", "Je me passe de sucre dans mon café.", "I do without sugar in my coffee.", "This differs from se passer meaning happen: La réunion se passe bien."),
      u("de-infinitive", "se passer de + infinitive", "do without doing; refrain from", "Tu peux te passer de faire ce commentaire.", "You can refrain from making that comment.")
    ],
    sePromener: [
      u("a-place", "se promener à + place", "go for a walk in / at", "Nous nous promenons au bord de la mer.", "We go for a walk by the sea.", "A place complement; this does not introduce another infinitive.")
    ],
    seRappeler: [
      u("de-infinitive", "se rappeler de + present infinitive", "remember to do something", "Elle se rappelle de fermer la porte avant de sortir.", "She remembers to close the door before leaving.", "Accepted for an action not to forget. With a remembered noun, standard French uses a direct object: se rappeler ce voyage; compare se souvenir de ce voyage.", "rappeler")
    ],
    seConnaitre: [
      u("de-vue", "se connaître de vue", "know each other by sight", "Nous nous connaissons de vue.", "We know each other by sight.", "A fixed expression.")
    ],
    seMarier: [
      u("a-person", "se marier à quelqu’un", "get married to someone", "Elle se marie à Paul.", "She gets married to Paul.", "Se marier avec quelqu’un is also accepted and very common.", "marier")
    ],
    seVendre: [
      u("a-buyer", "se vendre à + buyer", "be sold to", "Ces livres se vendent à des collectionneurs.", "These books are sold to collectors.")
    ],
    seSouvenir: [
      u("de-memory", "se souvenir de + noun / person", "remember", "Je me souviens de ce voyage.", "I remember this trip."),
      u("de-infinitive", "se souvenir de + past infinitive", "remember having done something", "Elle se souvient d’avoir vu ce film.", "She remembers having seen this film.")
    ],
    sEnvoler: [
      u("de-origin", "s’envoler de + place", "fly away from", "L’oiseau s’envole de la branche.", "The bird flies away from the branch.")
    ],
    rever: [
      u("de-noun", "rêver de + noun / person", "dream of / about", "Je rêve d’une maison près de la mer.", "I dream of a house near the sea."),
      u("de-infinitive", "rêver de + infinitive", "dream of doing something", "Je rêve de voyager au Canada.", "I dream of traveling to Canada.", "Before an infinitive, use de, not à.", "rever"),
      u("a-noun", "rêver à + noun", "daydream about; imagine", "Elle rêve à son avenir.", "She daydreams about her future.", "À is used for imagining / daydreaming. For a desired material possession, use de.", "rever")
    ],
    arreter: [
      u("de-infinitive", "arrêter de + infinitive", "stop doing something", "J’arrête de travailler à six heures.", "I stop working at six o’clock.")
    ],
    sEnnuyer: [
      u("a-infinitive", "s’ennuyer à + infinitive", "be bored doing something", "Je m’ennuie à lire ce rapport.", "I am bored reading this report.", "À introduces the boring activity.", "ennuyer"),
      u("de-infinitive", "s’ennuyer de + infinitive", "be tired of doing something", "Il s’ennuie d’attendre.", "He is tired of waiting.", "De can introduce the activity causing boredom.", "ennuyer"),
      u("de-person", "s’ennuyer de quelqu’un", "miss someone", "Elle s’ennuie de sa famille.", "She misses her family.", "Especially common in Canadian French. Compare: Sa famille lui manque.", "ennuyer")
    ],
    croire: [
      u("a-noun", "croire à + noun", "believe in the existence / possibility of", "Je crois aux fantômes.", "I believe in ghosts.", "Compare croire en quelqu’un: have confidence in someone.")
    ],
    fermer: [
      u("a-cle", "fermer à clé", "lock", "Je ferme la porte à clé.", "I lock the door.", "A fixed expression describing how the door is closed.")
    ],
    sInquieter: [
      u("de-cause", "s’inquiéter de + noun", "worry about", "Elle s’inquiète de ce retard.", "She worries about this delay.", "De introduces the cause of concern; pour is also common when worrying about someone.")
    ]
  };

  // Audited verbs without a useful current à/de construction in this scope.
  // A direct infinitive, partitive article, or generic time/place adjunct alone
  // does not warrant inventing a prepositional verb pattern.
  const withoutUsage = [
    "realiser",
    "allumer",
    "completer",
    "seSouhaiter", "controler", "seControler", "pouvoir",
    "voir", "dormir", "sentir", "adorer", "detester", "regarder", "quitter",
    "devenir", "falloir", "pleuvoir", "sAppeler", "sAimer", "seVoir",
    "seRegarder", "seDire", "sAssumer", "seDetendre", "seCalmer", "seBaigner", "eteindre"
  ];

  Object.keys(byVerb).forEach(id => { byVerb[id] = Object.freeze(byVerb[id]); });
  const empty = Object.freeze([]);
  global.FR.data.verbPrepositions = Object.freeze({
    byVerb: Object.freeze(byVerb),
    withoutUsage: Object.freeze(withoutUsage),
    getByVerbId(id) { return byVerb[id] || empty; }
  });
})(window);
