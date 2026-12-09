(function registerImperative(root) {
  "use strict";

  const FR = root.FR = root.FR || {};
  FR.data = FR.data || {};

  const personOrder = Object.freeze(["tu", "nous", "vous"]);
  const errors = [];

  function command(affirmativeFr, affirmativeEn, negativeFr, negativeEn, note) {
    return {
      examples: {
        affirmative: { fr: affirmativeFr, en: affirmativeEn },
        negative: { fr: negativeFr, en: negativeEn }
      },
      note: note || ""
    };
  }

  const curated = Object.freeze({
    inciter: command(
      "Incite les élèves à poser des questions !",
      "Encourage the students to ask questions!",
      "N’incite pas les enfants à prendre des risques !",
      "Do not encourage the children to take risks!",
      "Incite, incitons, incitez. Drop -s in the tu form. Use à before the action encouraged."
    ),
    realiser: command(
      "Réalise ton projet étape par étape !",
      "Carry out your project step by step!",
      "Ne réalise pas ce projet dans la précipitation !",
      "Do not rush through this project!",
      "Réalise, réalisons, réalisez. Drop -s in the tu form."
    ),
    partager: command(
      "Partage le gâteau avec ta sœur !",
      "Share the cake with your sister!",
      "Ne partage pas ton mot de passe !",
      "Do not share your password!",
      "Partage, partageons, partagez. Drop -s in the tu form. Keep e in partageons to preserve /ʒ/."
    ),
    affirmer: command(
      "Affirme ta position avec calme !",
      "State your position calmly!",
      "N’affirme rien sans vérifier les faits !",
      "Do not assert anything without checking the facts!",
      "Affirme, affirmons, affirmez. Drop -s in the tu form."
    ),
    exprimer: command(
      "Exprime ton avis !",
      "Express your opinion!",
      "N’exprime pas tes critiques de cette façon !",
      "Do not express your criticism in that way!",
      "Exprime, exprimons, exprimez. Drop -s in the tu form."
    ),
    elire: command(
      "Élis la personne en qui tu as confiance !",
      "Elect the person you trust!",
      "N’élis pas un candidat sans connaître son programme !",
      "Do not elect a candidate without knowing their platform!",
      "Élis, élisons, élisez. Keep the written -s in the tu form."
    ),
    inscrire: command(
      "Inscris ton nom sur la liste !",
      "Write your name on the list!",
      "N’inscris pas ton adresse sur cette fiche !",
      "Do not write your address on this form!",
      "Inscris, inscrivons, inscrivez. Keep -s with tu and -v- with nous and vous."
    ),
    fournir: command(
      "Fournis les documents demandés !",
      "Provide the requested documents!",
      "Ne fournis pas de renseignements personnels sur ce site !",
      "Do not provide personal information on this site!",
      "Fournis, fournissons, fournissez. Keep -s with tu and -iss- with nous and vous."
    ),
    evoquer: command(
      "Évoque ce problème pendant la réunion !",
      "Mention this problem during the meeting!",
      "N’évoque pas ce sujet maintenant !",
      "Do not bring up this subject now!",
      "Regular -er imperative: évoque, évoquons, évoquez. Drop -s in the tu form and keep é and qu."
    ),
    remarquer: command(
      "Remarque les détails de ce tableau !",
      "Notice the details of this painting!",
      "Ne remarque pas seulement les défauts !",
      "Do not notice only the flaws!",
      "Regular -er imperative: remarque, remarquons, remarquez. Drop -s in the tu form. Compare remarque cette erreur (notice it) with fais remarquer cette erreur à Paul (point it out to Paul)."
    ),
    destiner: command(
      "Destine ces livres aux enfants !",
      "Set these books aside for the children!",
      "Ne destine pas tout le budget à un seul projet !",
      "Do not earmark the whole budget for a single project!",
      "Regular -er imperative: destine, destinons, destinez. Drop -s in the tu form; keep à before the recipient or intended use."
    ),
    empecher: command(
      "Empêche le chien d’entrer !",
      "Stop the dog from coming in!",
      "N’empêche pas tes amis de poser des questions !",
      "Do not stop your friends from asking questions!",
      "Empêche, empêchons, empêchez. Keep ê throughout. The person is direct: empêche-le de partir, not an indirect-object lui."
    ),
    emmener: command(
      "Emmène ton frère au parc !",
      "Take your brother to the park!",
      "N’emmène pas le chien au musée !",
      "Do not take the dog to the museum!",
      "Emmène, emmenons, emmenez. Keep è in the tu form and drop -s. Emmener usually takes a person or animal along; compare emporter for an object."
    ),
    emporter: command(
      "Emporte un parapluie !",
      "Take an umbrella with you!",
      "N’emporte pas trop de bagages !",
      "Do not take too much luggage with you!",
      "Regular -er imperative: emporte, emportons, emportez. Emporter emphasizes taking an object along or away when leaving."
    ),
    amener: command(
      "Amène ton ami à notre fête !",
      "Bring your friend to our party!",
      "N’amène pas le chien ici !",
      "Do not bring the dog here!",
      "Amène, amenons, amenez. Keep è in the tu form and drop -s. Compare amène ton ami (a person) with apporte un dessert (an object)."
    ),
    apporter: command(
      "Apporte les documents à la réunion !",
      "Bring the documents to the meeting!",
      "N’apporte pas de nourriture dans cette salle !",
      "Do not bring food into this room!",
      "Regular -er imperative: apporte, apportons, apportez. Apporter emphasizes bringing something to a destination or recipient."
    ),
    decouvrir: command(
      "Découvre cette ville à pied !",
      "Explore this city on foot!",
      "Ne découvre pas encore le plat !",
      "Do not uncover the dish yet!",
      "Like ouvrir and offrir: découvre, découvrons, découvrez. Drop -s in the tu form, although the infinitive ends in -ir."
    ),
    baisser: command(
      "Baisse le volume, s’il te plaît !",
      "Turn down the volume, please!",
      "Ne baisse pas les bras !",
      "Do not give up!",
      "Regular -er imperative: baisse, baissons, baissez. Drop -s in the tu form. Baisser les bras can mean give up as well as literally lower one’s arms."
    ),
    compter: command(
      "Compte sur moi !",
      "Count on me!",
      "Ne compte pas uniquement sur la chance !",
      "Do not rely only on luck!",
      "Regular -er imperative: compte, comptons, comptez. Drop -s in the tu form. Keep the silent p in the spelling."
    ),
    reduire: command(
      "Réduis le volume de la radio !",
      "Turn down the volume of the radio!",
      "Ne réduis pas tes heures de sommeil !",
      "Do not cut down your hours of sleep!",
      "Réduis, réduisons, réduisez. Keep -s in the tu form. De introduces the amount of a reduction; à introduces the resulting amount."
    ),
    conduire: command(
      "Conduis prudemment !",
      "Drive carefully!",
      "Ne conduis pas trop vite !",
      "Do not drive too fast!",
      "Conduis, conduisons, conduisez. Keep -s in the tu form. Conduire can stand alone for driving or take a direct object: conduire une voiture, conduire quelqu’un à la gare."
    ),
    decrocher: command(
      "Décroche le téléphone, s’il te plaît !",
      "Answer the phone, please!",
      "Ne décroche pas ce tableau !",
      "Do not take down this picture!",
      "Regular -er imperative: décroche, décrochons, décrochez. Drop -s in the tu form. Décroche ! can mean answer the phone; compare raccroche !, hang up."
    ),
    raccrocher: command(
      "Raccroche et rappelle-moi !",
      "Hang up and call me back!",
      "Ne raccroche pas tout de suite !",
      "Do not hang up right away!",
      "Regular -er imperative: raccroche, raccrochons, raccrochez. Drop -s in the tu form and keep cc. Ne quittez pas is another common way to ask a caller to hold on."
    ),
    manquer: command(
      "Manquons ce train et prenons le suivant !",
      "Let’s miss this train and take the next one!",
      "Ne manque pas de me prévenir !",
      "Be sure to let me know!",
      "Regular -er imperative: manque, manquons, manquez. An affirmative command to miss something needs a deliberate-choice context. Ne manque pas le train means do not miss the train; ne manque pas de m’appeler means be sure to call me."
    ),
    adapter: command(
      "Adapte ton discours au public !",
      "Adapt your speech to the audience!",
      "N’adapte pas la recette sans la goûter !",
      "Do not adjust the recipe without tasting it!",
      "Regular -er imperative: adapte, adaptons, adaptez. Drop -s in the tu form. Compare adapte ton discours with adapte-toi au public."
    ),
    dessiner: command(
      "Dessine un paysage au crayon !",
      "Draw a landscape in pencil!",
      "Ne dessine pas sur la table !",
      "Do not draw on the table!",
      "Regular -er imperative: dessine, dessinons, dessinez. Drop -s in the tu form and keep ss in every form."
    ),
    paraitre: command(
      "Parais sur scène au bon moment !",
      "Appear on stage at the right moment!",
      "Ne parais pas sur scène avant le signal !",
      "Do not appear on stage before the signal!",
      "Parais, paraissons, paraissez. The imperative is uncommon; these commands use the meaning appear on stage. Keep -s in the tu form."
    ),
    plaire: command(
      "Plaisez à votre public !",
      "Appeal to your audience!",
      "Ne plaisez pas aux autres au prix de votre liberté !",
      "Do not please others at the cost of your freedom!",
      "Plais, plaisons, plaisez. Direct commands with plaire are uncommon. S’il vous plaît means please, but plaît in that expression is an indicative form, not an imperative."
    ),
    rire: command(
      "Ris de tes erreurs !",
      "Laugh at your mistakes!",
      "Ne ris pas des autres !",
      "Do not laugh at others!",
      "Ris, rions, riez. Keep -s in the tu form. Compare rire de quelque chose with rire avec quelqu’un."
    ),
    reagir: command(
      "Réagis calmement à la critique !",
      "Respond calmly to criticism!",
      "Ne réagis pas sans réfléchir !",
      "Do not react without thinking!",
      "Regular -ir imperative: réagis, réagissons, réagissez. Keep -s in the tu form; use à to introduce what you react to."
    ),
    accueillir: command(
      "Accueille tes invités avec le sourire !",
      "Welcome your guests with a smile!",
      "N’accueille pas tes invités froidement !",
      "Do not give your guests a cold welcome!",
      "Although accueillir ends in -ir, its imperative follows the -er pattern: accueille, accueillons, accueillez. Drop -s in the tu form."
    ),
    creer: command(
      "Crée un nouveau document !",
      "Create a new document!",
      "Ne crée pas de compte en double !",
      "Do not create a duplicate account!",
      "Regular -er imperative: crée, créons, créez. Drop -s in the tu form and keep the acute accent."
    ),
    allumer: command(
      "Allume la lumière, s’il te plaît !",
      "Turn on the light, please!",
      "N’allume pas la télévision pendant le cours !",
      "Do not turn on the television during the lesson!",
      "Regular -er imperative: allume, allumons, allumez. Compare allume la lumière (turn on) with éteins la lumière (turn off)."
    ),
    aider: command(
      "Aide ta sœur à porter sa valise !",
      "Help your sister carry her suitcase!",
      "N’aide pas ton ami à tricher !",
      "Do not help your friend cheat!",
      "Regular -er imperative: aide, aidons, aidez. Drop -s in the tu form. The person is direct: aide-le / aide-la. Use à before the action."
    ),
    tuer: command(
      "Tue le temps avec un livre !",
      "Kill time with a book!",
      "Ne tue pas cette plante !",
      "Do not kill this plant!",
      "Regular -er imperative: tue, tuons, tuez. Drop -s in the tu form. Tuer le temps is figurative: occupy yourself while waiting."
    ),
    eviter: command(
      "Évite de parler trop vite !",
      "Avoid speaking too fast!",
      "N’évite pas cette question !",
      "Do not avoid this question!",
      "Regular -er imperative: évite, évitons, évitez. The tu form drops -s. Use de before an infinitive and no preposition before a noun object."
    ),
    permettre: command(
      "Permettez-moi de vous aider !",
      "Allow me to help you!",
      "Ne permets pas aux enfants de jouer sur la route !",
      "Do not allow the children to play on the road!",
      "Imperative: permets, permettons, permettez. Keep -s in the tu form. Permettez-moi de is a polite way to introduce an offer or remark."
    ),
    recevoir: command(
      "Reçois tes invités avec le sourire !",
      "Welcome your guests with a smile!",
      "Ne reçois pas de visiteurs pendant la réunion !",
      "Do not receive visitors during the meeting!",
      "Imperative: reçois, recevons, recevez. Keep the final -s and the ç in the tu form."
    ),
    completer: command(
      "Complète la phrase avec le mot manquant !",
      "Complete the sentence with the missing word!",
      "Ne complète pas le dossier avec des informations inventées !",
      "Do not add made-up information to the file!",
      "Imperative: complète, complétons, complétez. The tu form drops -s and uses è; nous and vous keep é."
    ),
    reflechir: command(
      "Réfléchis avant de répondre !",
      "Think before answering!",
      "Ne réfléchis pas seulement à toi !",
      "Do not think only about yourself!",
      "Regular -ir imperative: réfléchis, réfléchissons, réfléchissez. Keep the final -s in the tu form."
    ),
    donner: command(
      "Donne ce livre à Marie !",
      "Give this book to Marie!",
      "Ne donne pas ton mot de passe !",
      "Do not give out your password!",
      "Regular -er imperative: donne, donnons, donnez. Drop -s in the tu form. With an indirect object pronoun: donne-lui ce livre."
    ),
    perdre: command(
      "Perds le moins de temps possible !",
      "Waste as little time as possible!",
      "Ne perds pas tes clés !",
      "Do not lose your keys!",
      "Regular -re imperative: perds, perdons, perdez. Keep the final -s in the tu form."
    ),
    bouger: command(
      "Bouge un peu pendant la pause !",
      "Move around a little during the break!",
      "Ne bouge pas pendant la photo !",
      "Do not move while the photo is being taken!",
      "Regular -er imperative: bouge, bougeons, bougez. The tu form drops -s; nous keeps e before -ons to preserve /ʒ/."
    ),
    souhaiter: command(
      "Souhaite bonne chance à Marie !",
      "Wish Marie good luck!",
      "Ne souhaite de mal à personne !",
      "Do not wish harm on anyone!",
      "Regular -er imperative: souhaite, souhaitons, souhaitez. The recipient is indirect: souhaite-lui bonne chance."
    ),
    controler: command(
      "Contrôle la pression des pneus !",
      "Check the tire pressure!",
      "Ne contrôle pas les billets deux fois !",
      "Do not check the tickets twice!",
      "Regular -er imperative: contrôle, contrôlons, contrôlez. The tu form drops its final -s."
    ),
    montrer: command(
      "Montre ton billet au contrôleur !",
      "Show your ticket to the ticket inspector!",
      "Ne montre pas ton billet à tout le monde !",
      "Do not show your ticket to everyone!",
      "Regular -er imperative: montre, montrons, montrez. Pronouns follow an affirmative command: montre-le-moi (show it to me)."
    ),
    occuper: command(
      "Occupe les enfants avec un jeu !",
      "Keep the children busy with a game!",
      "N’occupe pas toute la table !",
      "Do not take up the whole table!",
      "Regular -er imperative: occupe, occupons, occupez. Compare Occupe-toi des enfants ! (Take care of the children!)."
    ),
    interesser: command(
      "Intéresse les élèves à l’histoire locale !",
      "Get the students interested in local history!",
      "N’intéresse pas les élèves seulement aux dates !",
      "Do not get the students interested only in dates!",
      "Intéresser quelqu’un à quelque chose: get someone interested in something. Compare the pronominal command intéresse-toi à l’histoire."
    ),
    etreVerb: command(
      "Sois patient pendant l’exercice !",
      "Be patient during the exercise!",
      "Ne sois pas impatient pendant l’exercice !",
      "Do not be impatient during the exercise!",
      "Être has a fully irregular imperative: sois, soyons, soyez."
    ),
    avoirVerb: command(
      "Aie confiance en toi !",
      "Have confidence in yourself!",
      "N’aie pas peur de poser des questions !",
      "Do not be afraid to ask questions!",
      "Avoir has a fully irregular imperative: aie, ayons, ayez."
    ),
    aller: command(
      "Va directement à la gare !",
      "Go directly to the train station!",
      "Ne va pas à la mauvaise gare !",
      "Do not go to the wrong train station!",
      "The tu form is va, but it regains -s before y or en: vas-y, vas-en."
    ),
    venir: command(
      "Viens dîner avec nous ce soir !",
      "Come have dinner with us tonight!",
      "Ne viens pas trop tard !",
      "Do not come too late!"
    ),
    tenir: command(
      "Tiens la porte, s’il te plaît !",
      "Hold the door, please!",
      "Ne tiens pas la porte ouverte trop longtemps !",
      "Do not hold the door open for too long!"
    ),
    prendre: command(
      "Prends un parapluie !",
      "Take an umbrella!",
      "Ne prends pas la voiture aujourd’hui !",
      "Do not take the car today!"
    ),
    apprendre: command(
      "Apprends ces mots par cœur !",
      "Learn these words by heart!",
      "N’apprends pas toute la liste en une seule fois !",
      "Do not learn the entire list all at once!"
    ),
    comprendre: command(
      "Comprends bien la consigne avant de commencer !",
      "Understand the instruction clearly before starting!",
      "Ne comprends pas ma remarque de travers !",
      "Do not misunderstand my comment!"
    ),
    faire: command(
      "Fais tes devoirs avant le dîner !",
      "Do your homework before dinner!",
      "Ne fais pas tout à la dernière minute !",
      "Do not do everything at the last minute!"
    ),
    mettre: command(
      "Mets les clés sur la table !",
      "Put the keys on the table!",
      "Ne mets pas les clés dans ta poche !",
      "Do not put the keys in your pocket!"
    ),
    devoir: command(
      "Dans ce jeu, dois dix euros à la banque !",
      "In this game, owe ten euros to the bank!",
      "Ne dois pas plus de vingt euros à la banque !",
      "Do not owe more than twenty euros to the bank!",
      "The imperative dois, devons, devez exists but is rare in everyday French. This example uses a game rule, where commanding a fictional debt is natural."
    ),
    vouloir: command(
      "Veuillez patienter ici !",
      "Please wait here!",
      "Veuillez ne pas entrer sans autorisation !",
      "Please do not enter without permission!",
      "Veuillez + infinitive is the common polite form. Veuille and veuillons are formal or rare; a polite negative normally uses veuillez ne pas + infinitive."
    ),
    savoir: command(
      "Sache que tu peux compter sur moi !",
      "Know that you can count on me!",
      "Ne sache pas seulement parler : sache aussi écouter !",
      "Do not merely know how to speak; know how to listen too!",
      "Savoir has the irregular forms sache, sachons, sachez. Its negative imperative is uncommon and is most natural in a contrast like this one."
    ),
    connaitre: command(
      "Connaissez vos droits avant de signer !",
      "Know your rights before signing!",
      "Ne connaissez pas seulement vos droits : connaissez aussi vos devoirs !",
      "Do not know only your rights; know your responsibilities too!",
      "The imperative of connaître is most natural in advice, instructions, and slogans."
    ),
    croire: command(
      "Crois en toi !",
      "Believe in yourself!",
      "Ne crois pas tout ce que tu lis !",
      "Do not believe everything you read!"
    ),
    voir: command(
      "Vois le bon côté des choses !",
      "See the bright side of things!",
      "Ne vois pas seulement les difficultés !",
      "Do not see only the difficulties!"
    ),
    boire: command(
      "Bois un verre d’eau !",
      "Drink a glass of water!",
      "Ne bois pas trop de café !",
      "Do not drink too much coffee!"
    ),
    dire: command(
      "Dis-moi la vérité !",
      "Tell me the truth!",
      "Ne dis rien à personne !",
      "Do not tell anyone anything!"
    ),
    offrir: command(
      "Offre-lui des fleurs !",
      "Give them some flowers!",
      "N’offre pas un cadeau trop cher !",
      "Do not give an overly expensive gift!",
      "Although offrir ends in -ir, its tu imperative is offre without final -s, like an -er verb."
    ),
    ouvrir: command(
      "Ouvre la fenêtre !",
      "Open the window!",
      "N’ouvre pas cette porte !",
      "Do not open this door!",
      "Although ouvrir ends in -ir, its tu imperative is ouvre without final -s, like an -er verb."
    ),
    eteindre: command(
      "Éteins la lumière avant de partir !",
      "Turn off the light before leaving!",
      "N’éteins pas ton téléphone pendant l’appel !",
      "Do not turn off your phone during the call!"
    ),
    ecrire: command(
      "Écris ton nom ici !",
      "Write your name here!",
      "N’écris pas dans ce livre !",
      "Do not write in this book!"
    ),
    lire: command(
      "Lis les instructions avant de commencer !",
      "Read the instructions before starting!",
      "Ne lis pas la réponse tout de suite !",
      "Do not read the answer right away!"
    ),
    suivre: command(
      "Suis-moi jusqu’à la gare !",
      "Follow me to the train station!",
      "Ne suis pas cette route après la tombée de la nuit !",
      "Do not follow this route after nightfall!"
    ),
    vivre: command(
      "Vis pleinement chaque journée !",
      "Live every day fully!",
      "Ne vis pas dans le passé !",
      "Do not live in the past!"
    ),
    courir: command(
      "Cours jusqu’au parc !",
      "Run to the park!",
      "Ne cours pas dans les escaliers !",
      "Do not run on the stairs!",
      "The imperative forms are cours, courons, courez. The tu form keeps its final -s."
    ),
    dormir: command(
      "Dors bien cette nuit !",
      "Sleep well tonight!",
      "Ne dors pas sur le canapé !",
      "Do not sleep on the sofa!"
    ),
    partir: command(
      "Pars avant huit heures !",
      "Leave before eight o’clock!",
      "Ne pars pas sans ton passeport !",
      "Do not leave without your passport!"
    ),
    sortir: command(
      "Sors prendre l’air !",
      "Go outside for some fresh air!",
      "Ne sors pas sans manteau !",
      "Do not go out without a coat!"
    ),
    servir: command(
      "Sers le dîner à huit heures !",
      "Serve dinner at eight o’clock!",
      "Ne sers pas le vin trop chaud !",
      "Do not serve the wine too warm!"
    ),
    sentir: command(
      "Sens ce parfum !",
      "Smell this perfume!",
      "Ne sens pas ce produit de trop près !",
      "Do not smell this product from too close!"
    ),
    parler: command(
      "Parle plus lentement !",
      "Speak more slowly!",
      "Ne parle pas pendant le film !",
      "Do not talk during the movie!"
    ),
    expliquer: command(
      "Explique la règle à Marie !",
      "Explain the rule to Marie!",
      "N’explique pas tout trop vite !",
      "Do not explain everything too quickly!",
      "Regular -er imperative: explique, expliquons, expliquez. The tu form drops its final -s."
    ),
    proposer: command(
      "Propose une autre solution !",
      "Suggest another solution!",
      "Ne propose pas une solution trop compliquée !",
      "Do not suggest an overly complicated solution!",
      "Regular -er imperative: propose, proposons, proposez. Use proposer de + infinitive to suggest an action."
    ),
    deposer: command(
      "Dépose le colis à la réception !",
      "Leave the package at reception!",
      "Ne dépose pas le colis devant la porte !",
      "Do not leave the package in front of the door!",
      "Regular -er imperative: dépose, déposons, déposez. The tu form drops its final -s."
    ),
    depenser: command(
      "Dépense ton argent avec prudence !",
      "Spend your money carefully!",
      "Ne dépense pas toutes tes économies !",
      "Do not spend all your savings!",
      "Regular -er imperative: dépense, dépensons, dépensez. The tu form drops its final -s."
    ),
    chercher: command(
      "Cherche tes clés dans l’entrée !",
      "Look for your keys in the entryway!",
      "Ne cherche pas une solution trop compliquée !",
      "Do not look for an overly complicated solution!"
    ),
    changer: command(
      "Change de train à Lyon !",
      "Change trains in Lyon!",
      "Ne change pas la date sans me prévenir !",
      "Do not change the date without telling me!"
    ),
    manger: command(
      "Mange tes légumes !",
      "Eat your vegetables!",
      "Ne mange pas trop vite !",
      "Do not eat too quickly!"
    ),
    inviter: command(
      "Invite Léa à dîner !",
      "Invite Léa to dinner!",
      "N’invite pas trop de monde !",
      "Do not invite too many people!"
    ),
    aimer: command(
      "Aime les autres comme ils sont !",
      "Love others as they are!",
      "N’aime pas quelqu’un seulement pour son argent !",
      "Do not love someone only for their money!",
      "Regular -er imperative: aime, aimons, aimez. Commands with aimer are most natural in advice or encouragement about love and attitudes."
    ),
    adorer: command(
      "Adore ce que tu fais !",
      "Love what you do!",
      "N’adore pas l’argent au point d’oublier tes proches !",
      "Do not love money so much that you forget those close to you!",
      "Commands with adorer are emotionally strong and are most natural in motivational, rhetorical, or religious language."
    ),
    detester: command(
      "Déteste-moi si tu veux !",
      "Hate me if you want!",
      "Ne déteste pas quelqu’un sans le connaître !",
      "Do not hate someone without knowing them!",
      "Commands with détester are grammatically regular but emotionally marked, so they usually appear in dramatic or moralizing contexts."
    ),
    preferer: command(
      "Préférez le train pour ce trajet !",
      "Choose the train for this trip!",
      "Ne préférez pas le prix à la qualité !",
      "Do not favor price over quality!",
      "The imperative of préférer is most natural when giving a recommendation, especially with vous."
    ),
    envoyer: command(
      "Envoie le document à Marie !",
      "Send the document to Marie!",
      "N’envoie pas le mauvais fichier !",
      "Do not send the wrong file!",
      "The imperative is envoie, envoyons, envoyez. The tu form drops its final -s; nous and vous keep y."
    ),
    payer: command(
      "Paie l’addition !",
      "Pay the bill!",
      "Ne paie pas deux fois !",
      "Do not pay twice!",
      "The imperative is paie, payons, payez. Paye is also correct for tu; neither paie nor paye takes a final -s here."
    ),
    essayer: command(
      "Essaie encore une fois !",
      "Try one more time!",
      "N’essaie pas de tout faire en même temps !",
      "Do not try to do everything at once!",
      "This app uses essaie; essaye is also an accepted spelling."
    ),
    gagner: command(
      "Gagne cette partie sans tricher !",
      "Win this game without cheating!",
      "Ne gagne pas cette partie en trichant !",
      "Do not win this game by cheating!"
    ),
    penser: command(
      "Pense à fermer la porte !",
      "Remember to close the door!",
      "Ne pense pas seulement au travail !",
      "Do not think only about work!"
    ),
    porter: command(
      "Porte ce carton avec les deux mains !",
      "Carry this box with both hands!",
      "Ne porte pas cette valise tout seul !",
      "Do not carry this suitcase by yourself!"
    ),
    supprimer: command(
      "Supprime ce fichier après l’avoir vérifié !",
      "Delete this file after checking it!",
      "Ne supprime pas ce message important !",
      "Do not delete this important message!"
    ),
    finir: command(
      "Finis tes devoirs avant de sortir !",
      "Finish your homework before going out!",
      "Ne finis pas tout le gâteau !",
      "Do not finish the entire cake!"
    ),
    agrandir: command(
      "Agrandis cette image !",
      "Enlarge this image!",
      "N’agrandis pas trop cette image !",
      "Do not enlarge this image too much!",
      "Regular -ir imperative: agrandis, agrandissons, agrandissez. The tu form keeps its final -s."
    ),
    choisir: command(
      "Choisis une réponse !",
      "Choose an answer!",
      "Ne choisis pas au hasard !",
      "Do not choose at random!"
    ),
    reussir: command(
      "Réussis ton examen !",
      "Pass your exam!",
      "Ne réussis pas ton examen en trichant !",
      "Do not pass your exam by cheating!",
      "The affirmative is encouragement. In the negative example, the command rejects the dishonest method rather than success itself."
    ),
    unir: command(
      "Unissons nos forces !",
      "Let us join forces!",
      "N’unissons pas ces deux équipes pour l’instant !",
      "Let us not combine these two teams for now!"
    ),
    attendre: command(
      "Attends-moi devant la gare !",
      "Wait for me in front of the train station!",
      "N’attends pas jusqu’à la dernière minute !",
      "Do not wait until the last minute!"
    ),
    arriver: command(
      "Arrive dix minutes en avance !",
      "Arrive ten minutes early!",
      "N’arrive pas en retard !",
      "Do not arrive late!"
    ),
    habiter: command(
      "Habitez près de votre lieu de travail si possible !",
      "Live near your workplace if possible!",
      "N’habitez pas trop loin des transports !",
      "Do not live too far from public transportation!"
    ),
    trouver: command(
      "Trouve une solution simple !",
      "Find a simple solution!",
      "Ne trouve pas d’excuses !",
      "Do not make excuses!"
    ),
    regarder: command(
      "Regarde cette photo !",
      "Look at this photo!",
      "Ne regarde pas directement le soleil !",
      "Do not look directly at the sun!"
    ),
    laisser: command(
      "Laisse la porte ouverte !",
      "Leave the door open!",
      "Ne laisse pas tes clés dans la voiture !",
      "Do not leave your keys in the car!"
    ),
    reserver: command(
      "Réserve une table pour ce soir !",
      "Reserve a table for tonight!",
      "Ne réserve pas avant de confirmer la date !",
      "Do not make a reservation before confirming the date!"
    ),
    fermer: command(
      "Ferme la porte à clé !",
      "Lock the door!",
      "Ne ferme pas la fenêtre !",
      "Do not close the window!"
    ),
    quitter: command(
      "Quitte le bureau avant dix-huit heures !",
      "Leave the office before six p.m.!",
      "Ne quitte pas la réunion trop tôt !",
      "Do not leave the meeting too early!"
    ),
    passer: command(
      "Passe une bonne journée !",
      "Have a good day!",
      "Ne passe pas toute la journée devant l’écran !",
      "Do not spend the entire day in front of the screen!"
    ),
    commencer: command(
      "Commence par l’exercice le plus facile !",
      "Start with the easiest exercise!",
      "Ne commence pas sans lire les consignes !",
      "Do not start without reading the instructions!"
    ),
    voyager: command(
      "Voyage léger !",
      "Travel light!",
      "Ne voyage pas sans assurance !",
      "Do not travel without insurance!"
    ),
    travailler: command(
      "Travaille à ton rythme !",
      "Work at your own pace!",
      "Ne travaille pas toute la nuit !",
      "Do not work all night!"
    ),
    dejeuner: command(
      "Déjeune avec nous demain !",
      "Have lunch with us tomorrow!",
      "Ne déjeune pas trop tard !",
      "Do not have lunch too late!"
    ),
    acheter: command(
      "Achète du pain en rentrant !",
      "Buy some bread on your way home!",
      "N’achète pas ce produit sans comparer les prix !",
      "Do not buy this product without comparing prices!"
    ),
    rentrer: command(
      "Rentre avant minuit !",
      "Come home before midnight!",
      "Ne rentre pas seul !",
      "Do not come home alone!"
    ),
    demander: command(
      "Demande de l’aide si nécessaire !",
      "Ask for help if necessary!",
      "Ne demande pas la réponse tout de suite !",
      "Do not ask for the answer right away!"
    ),
    jouer: command(
      "Joue cette chanson au piano !",
      "Play this song on the piano!",
      "Ne joue pas avec ton téléphone à table !",
      "Do not play with your phone at the table!"
    ),
    nager: command(
      "Nage près du bord !",
      "Swim near the edge!",
      "Ne nage pas après le coucher du soleil !",
      "Do not swim after sunset!"
    ),
    tourner: command(
      "Tourne à gauche au prochain carrefour !",
      "Turn left at the next intersection!",
      "Ne tourne pas ici !",
      "Do not turn here!"
    ),
    couter: command(
      "Coûte-moi moins de cent euros, s’il te plaît !",
      "Please cost me less than one hundred euros!",
      "Ne me coûte pas une fortune !",
      "Do not cost me a fortune!",
      "Because coûter normally has a non-agent subject, its imperative is unusual and most natural as humorous personification addressed to a purchase, repair, or project."
    ),
    entrer: command(
      "Entrez, s’il vous plaît !",
      "Come in, please!",
      "N’entrez pas sans frapper !",
      "Do not enter without knocking!"
    ),
    monter: command(
      "Monte au deuxième étage !",
      "Go up to the second floor!",
      "Ne monte pas sur cette chaise !",
      "Do not climb onto this chair!"
    ),
    retourner: command(
      "Retourne la carte !",
      "Turn the card over!",
      "Ne retourne pas au bureau ce soir !",
      "Do not go back to the office tonight!"
    ),
    rester: command(
      "Reste ici quelques minutes !",
      "Stay here for a few minutes!",
      "Ne reste pas dehors sous la pluie !",
      "Do not stay outside in the rain!"
    ),
    tomber: command(
      "Tombe sur le tapis pendant la répétition !",
      "Fall onto the mat during rehearsal!",
      "Ne tombe pas en arrière !",
      "Do not fall backward!",
      "The affirmative imperative is mainly natural in staged movement, sports, or physical instructions; the negative is much more common."
    ),
    descendre: command(
      "Descends à la prochaine station !",
      "Get off at the next station!",
      "Ne descends pas avant l’arrêt final !",
      "Do not get off before the final stop!"
    ),
    revenir: command(
      "Reviens demain matin !",
      "Come back tomorrow morning!",
      "Ne reviens pas trop tard !",
      "Do not come back too late!"
    ),
    devenir: command(
      "Deviens la personne que tu veux être !",
      "Become the person you want to be!",
      "Ne deviens pas impatient !",
      "Do not become impatient!"
    ),
    naitre: command(
      "Nais à une vie nouvelle !",
      "Be born into a new life!",
      "Ne nais pas à une vie guidée par la peur !",
      "Do not be born into a life guided by fear!",
      "The imperative nais, naissons, naissez is rare and literary; these examples use metaphorical rebirth rather than literal birth."
    ),
    mourir: command(
      "Meurs de rire devant cette comédie !",
      "Die laughing at this comedy!",
      "Ne meurs pas d’ennui pendant le spectacle !",
      "Do not die of boredom during the show!",
      "The imperative meurs, mourons, mourez is potentially harsh literally, so these examples use harmless figurative expressions."
    ),
    rever: command(
      "Rêve de ton prochain voyage !",
      "Dream about your next trip!",
      "Ne rêve pas seulement de réussite !",
      "Do not dream only of success!"
    ),
    arreter: command(
      "Arrête la voiture ici !",
      "Stop the car here!",
      "N’arrête pas le moteur !",
      "Do not turn off the engine!"
    )
  });

  const excluded = Object.freeze({
    pouvoir: "Pouvoir has no standard modern imperative."
  });

  const explicitRows = Object.freeze({
    etreVerb: Object.freeze([
      Object.freeze({ person: "tu", form: "sois", ipa: "/swa/" }),
      Object.freeze({ person: "nous", form: "soyons", ipa: "/swa.jɔ̃/" }),
      Object.freeze({ person: "vous", form: "soyez", ipa: "/swa.je/" })
    ]),
    avoirVerb: Object.freeze([
      Object.freeze({ person: "tu", form: "aie", ipa: "/ɛ/" }),
      Object.freeze({ person: "nous", form: "ayons", ipa: "/ɛ.jɔ̃/" }),
      Object.freeze({ person: "vous", form: "ayez", ipa: "/ɛ.je/" })
    ]),
    aller: Object.freeze([
      Object.freeze({ person: "tu", form: "va", ipa: "/va/" }),
      Object.freeze({ person: "nous", form: "allons", ipa: "/a.lɔ̃/" }),
      Object.freeze({ person: "vous", form: "allez", ipa: "/a.le/" })
    ]),
    savoir: Object.freeze([
      Object.freeze({ person: "tu", form: "sache", ipa: "/saʃ/" }),
      Object.freeze({ person: "nous", form: "sachons", ipa: "/sa.ʃɔ̃/" }),
      Object.freeze({ person: "vous", form: "sachez", ipa: "/sa.ʃe/" })
    ]),
    vouloir: Object.freeze([
      Object.freeze({ person: "tu", form: "veuille", ipa: "/vœj/" }),
      Object.freeze({ person: "nous", form: "veuillons", ipa: "/vœ.jɔ̃/" }),
      Object.freeze({ person: "vous", form: "veuillez", ipa: "/vœ.je/" })
    ])
  });

  const erLikeTuKeys = new Set(["offrir", "ouvrir", "accueillir", "decouvrir"]);

  function recordError(key, error) {
    errors.push(Object.freeze({
      key: key || "registry",
      message: error instanceof Error ? error.message : String(error)
    }));
  }

  function requireText(value, path) {
    if (typeof value !== "string" || !value.trim()) {
      throw new Error(`${path} must be a non-empty string.`);
    }
    return value.trim();
  }

  function sourceIpa(row) {
    if (row && typeof row.ipa === "string" && row.ipa.trim()) return row.ipa.trim();
    const phraseIpa = FR.data.grammar && FR.data.grammar.verbPhraseIpa;
    if (phraseIpa && row && typeof phraseIpa[row.full] === "string") return phraseIpa[row.full];
    return "";
  }

  function stripSubjectFromIpa(value, person) {
    const ipa = requireText(value, `${person} IPA`);
    if (!/^\/[^/]+\/$/.test(ipa)) throw new Error(`${person} IPA must be wrapped in slashes.`);

    let body = ipa.slice(1, -1).trim();
    if (person === "tu") {
      body = body.replace(/^ty(?:\s+|\.)/, "");
    } else {
      const subject = person === "nous" ? "nu" : "vu";
      const liaisonDot = `${subject}.z`;
      const liaisonSpace = `${subject} z`;
      if (body.startsWith(liaisonDot)) body = body.slice(liaisonDot.length);
      else if (body.startsWith(liaisonSpace)) body = body.slice(liaisonSpace.length);
      else if (body.startsWith(`${subject}.`)) body = body.slice(subject.length + 1);
      else if (body.startsWith(`${subject} `)) body = body.slice(subject.length + 1);
    }

    body = body.replace(/^[.\s‿]+/, "");
    if (!body) throw new Error(`Could not derive a bare ${person} IPA from ${ipa}.`);
    return `/${body}/`;
  }

  function deriveRows(source) {
    if (explicitRows[source.key]) return explicitRows[source.key];
    if (!Array.isArray(source.rows)) throw new Error("Present-tense rows are missing.");

    return Object.freeze(personOrder.map(person => {
      const present = source.rows.find(row => row && row.pronoun === person);
      if (!present) throw new Error(`Present-tense ${person} row is missing.`);

      let form = requireText(present.form, `${person} form`);
      const dropsTuS = person === "tu" && (source.group === "regularEr" || erLikeTuKeys.has(source.key));
      if (dropsTuS) form = form.replace(/s$/, "");

      return Object.freeze({
        person,
        form,
        ipa: stripSubjectFromIpa(sourceIpa(present), person)
      });
    }));
  }

  function freezeExamples(value, key) {
    const affirmative = value && value.affirmative;
    const negative = value && value.negative;
    return Object.freeze({
      affirmative: Object.freeze({
        fr: requireText(affirmative && affirmative.fr, `${key}.examples.affirmative.fr`),
        en: requireText(affirmative && affirmative.en, `${key}.examples.affirmative.en`)
      }),
      negative: Object.freeze({
        fr: requireText(negative && negative.fr, `${key}.examples.negative.fr`),
        en: requireText(negative && negative.en, `${key}.examples.negative.en`)
      })
    });
  }

  function buildItem(source, study) {
    const item = {
      key: requireText(source.key, "item key"),
      label: requireText(source.label, `${source.key}.label`),
      rows: deriveRows(source),
      examples: freezeExamples(study.examples, source.key)
    };
    if (study.note) item.note = requireText(study.note, `${source.key}.note`);
    return Object.freeze(item);
  }

  const verbRegistry = FR.data.verbs;
  const sourceItems = verbRegistry && Array.isArray(verbRegistry.items)
    ? verbRegistry.items
    : [];

  if (!sourceItems.length) {
    recordError("registry", "FR.data.verbs must be registered before js/data/imperative.js.");
  }

  const sourceKeys = new Set(sourceItems.map(item => item && item.key).filter(Boolean));
  const items = [];

  sourceItems.forEach(source => {
    if (!source || !source.key) {
      recordError("unknown", "Encountered a verb entry without a key.");
      return;
    }
    if (source.group === "pronominal" || source.group === "impersonal") return;
    if (excluded[source.key]) return;

    const study = curated[source.key];
    if (!study) {
      recordError(source.key, "No imperative inclusion or exclusion decision is registered.");
      return;
    }

    try {
      items.push(buildItem(source, study));
    } catch (error) {
      recordError(source.key, error);
    }
  });

  Object.keys(curated).forEach(key => {
    if (!sourceKeys.has(key)) recordError(key, "Curated imperative data has no matching FR.data.verbs item.");
  });

  const frozenItems = Object.freeze(items);
  const itemByKey = new Map(frozenItems.map(item => [item.key, item]));

  FR.data.imperative = Object.freeze({
    personOrder,
    items: frozenItems,
    errors: Object.freeze(errors),
    getItem(key) {
      return itemByKey.get(key) || null;
    }
  });
})(window);
