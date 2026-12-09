    const etreRows = [
      { pronoun: "je", form: "suis", full: "je suis", en: "I am", example: "Je suis étudiant.", exampleEn: "I am a student.", negative: "Je ne suis pas étudiant.", negativeEn: "I am not a student." },
      { pronoun: "tu", form: "es", full: "tu es", en: "you are", example: "Tu es prêt.", exampleEn: "You are ready.", negative: "Tu n’es pas prêt.", negativeEn: "You are not ready." },
      { pronoun: "il", form: "est", full: "il est", en: "he is / it is", example: "Il est français.", exampleEn: "He is French.", negative: "Il n’est pas français.", negativeEn: "He is not French." },
      { pronoun: "elle", form: "est", full: "elle est", en: "she is / it is", example: "Elle est contente.", exampleEn: "She is happy.", negative: "Elle n’est pas contente.", negativeEn: "She is not happy." },
      { pronoun: "nous", form: "sommes", full: "nous sommes", en: "we are", example: "Nous sommes ici.", exampleEn: "We are here.", negative: "Nous ne sommes pas ici.", negativeEn: "We are not here." },
      { pronoun: "on", form: "est", full: "on est", en: "we are / one is", example: "On est prêts.", exampleEn: "We are ready.", negative: "On n’est pas prêts.", negativeEn: "We are not ready." },
      { pronoun: "vous", form: "êtes", full: "vous êtes", en: "you are", example: "Vous êtes en retard.", exampleEn: "You are late.", negative: "Vous n’êtes pas en retard.", negativeEn: "You are not late." },
      { pronoun: "ils", form: "sont", full: "ils sont", en: "they are", example: "Ils sont amis.", exampleEn: "They are friends.", negative: "Ils ne sont pas amis.", negativeEn: "They are not friends." },
      { pronoun: "elles", form: "sont", full: "elles sont", en: "they are", example: "Elles sont prêtes.", exampleEn: "They are ready.", negative: "Elles ne sont pas prêtes.", negativeEn: "They are not ready." }
    ];

    const avoirRows = [
      { pronoun: "j’", form: "ai", full: "j’ai", en: "I have", example: "J’ai un livre.", exampleEn: "I have a book.", negative: "Je n’ai pas de livre.", negativeEn: "I do not have a book." },
      { pronoun: "tu", form: "as", full: "tu as", en: "you have", example: "Tu as un chat.", exampleEn: "You have a cat.", negative: "Tu n’as pas de chat.", negativeEn: "You do not have a cat." },
      { pronoun: "il", form: "a", full: "il a", en: "he has / it has", example: "Il a vingt ans.", exampleEn: "He is twenty years old.", negative: "Il n’a pas vingt ans.", negativeEn: "He is not twenty years old." },
      { pronoun: "elle", form: "a", full: "elle a", en: "she has / it has", example: "Elle a une idée.", exampleEn: "She has an idea.", negative: "Elle n’a pas d’idée.", negativeEn: "She does not have an idea." },
      { pronoun: "nous", form: "avons", full: "nous avons", en: "we have", example: "Nous avons le temps.", exampleEn: "We have time.", negative: "Nous n’avons pas le temps.", negativeEn: "We do not have time." },
      { pronoun: "on", form: "a", full: "on a", en: "we have / one has", example: "On a le temps.", exampleEn: "We have time.", negative: "On n’a pas le temps.", negativeEn: "We do not have time." },
      { pronoun: "vous", form: "avez", full: "vous avez", en: "you have", example: "Vous avez raison.", exampleEn: "You are right.", negative: "Vous n’avez pas raison.", negativeEn: "You are not right." },
      { pronoun: "ils", form: "ont", full: "ils ont", en: "they have", example: "Ils ont une voiture.", exampleEn: "They have a car.", negative: "Ils n’ont pas de voiture.", negativeEn: "They do not have a car." },
      { pronoun: "elles", form: "ont", full: "elles ont", en: "they have", example: "Elles ont faim.", exampleEn: "They are hungry.", negative: "Elles n’ont pas faim.", negativeEn: "They are not hungry." }
    ];

    const etreImperativeRows = [
      { person: "tu", form: "sois", ipa: "/swa/", en: "be", example: "Sois calme.", exampleEn: "Be calm.", negative: "Ne sois pas nerveux.", negativeEn: "Do not be nervous." },
      { person: "nous", form: "soyons", ipa: "/swa.jɔ̃/", en: "let’s be", example: "Soyons prêts.", exampleEn: "Let’s be ready.", negative: "Ne soyons pas en retard.", negativeEn: "Let’s not be late." },
      { person: "vous", form: "soyez", ipa: "/swa.je/", en: "be", example: "Soyez prudents.", exampleEn: "Be careful.", negative: "Ne soyez pas imprudents.", negativeEn: "Do not be careless." }
    ];

    const avoirImperativeRows = [
      { person: "tu", form: "aie", ipa: "/ɛ/", en: "have", example: "Aie confiance.", exampleEn: "Have confidence.", negative: "N’aie pas peur.", negativeEn: "Do not be afraid." },
      { person: "nous", form: "ayons", ipa: "/ɛ.jɔ̃/", en: "let’s have", example: "Ayons du courage.", exampleEn: "Let’s have courage.", negative: "N’ayons pas peur.", negativeEn: "Let’s not be afraid." },
      { person: "vous", form: "ayez", ipa: "/ɛ.je/", en: "have", example: "Ayez confiance en vous.", exampleEn: "Have confidence in yourself.", negative: "N’ayez pas peur de demander.", negativeEn: "Do not be afraid to ask." }
    ];

    const parlerRows = [
      {
        pronoun: "je",
        form: "parle",
        full: "je parle",
        en: "I speak / talk",
        examples: [
          { id: "parler-direct-object", meaning: "parler + direct object", fr: "Je parle français.", en: "I speak French.", negative: "Je ne parle pas français.", negativeEn: "I do not speak French.", question: "Quelle langue est-ce que je parle ?" },
          { id: "parler-a-quelqu-un", meaning: "parler à quelqu’un", fr: "Je parle à mon professeur.", en: "I talk to my teacher.", negative: "Je ne parle pas à mon professeur.", negativeEn: "I do not talk to my teacher.", question: "À qui est-ce que je parle ?" },
          { id: "parler-de-quelque-chose", meaning: "parler de quelque chose", fr: "Je parle de mon travail.", en: "I talk about my work.", negative: "Je ne parle pas de mon travail.", negativeEn: "I do not talk about my work.", question: "De quoi est-ce que je parle ?" }
        ]
      },
      { pronoun: "tu", form: "parles", full: "tu parles", en: "you speak / talk", example: "Tu parles trop vite.", exampleEn: "You speak too fast.", negative: "Tu ne parles pas trop vite.", negativeEn: "You do not speak too fast.", question: "Parles-tu trop vite ?" },
      { pronoun: "il", form: "parle", full: "il parle", en: "he speaks / talks", example: "Il parle au voisin.", exampleEn: "He talks to the neighbor.", negative: "Il ne parle pas au voisin.", negativeEn: "He does not talk to the neighbor." },
      { pronoun: "elle", form: "parle", full: "elle parle", en: "she speaks / talks", example: "Elle parle de son travail.", exampleEn: "She talks about her work.", negative: "Elle ne parle pas de son travail.", negativeEn: "She does not talk about her work." },
      { pronoun: "nous", form: "parlons", full: "nous parlons", en: "we speak / talk", example: "Nous parlons ensemble le matin.", exampleEn: "We talk together in the morning.", negative: "Nous ne parlons pas ensemble le matin.", negativeEn: "We do not talk together in the morning." },
      { pronoun: "vous", form: "parlez", full: "vous parlez", en: "you speak / talk", example: "Vous parlez avec la directrice.", exampleEn: "You speak with the director.", negative: "Vous ne parlez pas avec la directrice.", negativeEn: "You do not speak with the director.", question: "Avec qui parlez-vous ?" },
      { pronoun: "ils", form: "parlent", full: "ils parlent", en: "they speak / talk", example: "Ils parlent de leurs vacances.", exampleEn: "They talk about their vacation.", negative: "Ils ne parlent pas de leurs vacances.", negativeEn: "They do not talk about their vacation." },
      { pronoun: "elles", form: "parlent", full: "elles parlent", en: "they speak / talk", example: "Elles parlent anglais au bureau.", exampleEn: "They speak English at the office.", negative: "Elles ne parlent pas anglais au bureau.", negativeEn: "They do not speak English at the office." }
    ];

    const expliquerRows = [
      { pronoun: "j’", form: "explique", full: "j’explique", ipa: "/ʒɛks.plik/", en: "I explain", example: "J’explique la règle à Marie.", exampleEn: "I explain the rule to Marie.", negative: "Je n’explique pas la règle à Marie.", negativeEn: "I do not explain the rule to Marie.", question: "Est-ce que j’explique la règle à Marie ?" },
      { pronoun: "tu", form: "expliques", full: "tu expliques", ipa: "/ty ɛks.plik/", en: "you explain", example: "Tu expliques le problème.", exampleEn: "You explain the problem.", negative: "Tu n’expliques pas le problème.", negativeEn: "You do not explain the problem.", question: "Quel problème expliques-tu ?" },
      { pronoun: "il", form: "explique", full: "il explique", ipa: "/il ɛks.plik/", en: "he explains", example: "Il explique son choix.", exampleEn: "He explains his choice.", negative: "Il n’explique pas son choix.", negativeEn: "He does not explain his choice.", question: "Pourquoi explique-t-il son choix ?" },
      { pronoun: "elle", form: "explique", full: "elle explique", ipa: "/ɛl ɛks.plik/", en: "she explains", example: "Elle explique comment ouvrir le fichier.", exampleEn: "She explains how to open the file.", negative: "Elle n’explique pas comment ouvrir le fichier.", negativeEn: "She does not explain how to open the file.", question: "Explique-t-elle comment ouvrir le fichier ?" },
      { pronoun: "nous", form: "expliquons", full: "nous expliquons", ipa: "/nu.zɛks.pli.kɔ̃/", en: "we explain", example: "Nous expliquons la leçon aux élèves.", exampleEn: "We explain the lesson to the students.", negative: "Nous n’expliquons pas la leçon aux élèves.", negativeEn: "We do not explain the lesson to the students.", question: "À qui expliquons-nous la leçon ?" },
      { pronoun: "vous", form: "expliquez", full: "vous expliquez", ipa: "/vu.zɛks.pli.ke/", en: "you explain", example: "Vous expliquez les instructions clairement.", exampleEn: "You explain the instructions clearly.", negative: "Vous n’expliquez pas les instructions clairement.", negativeEn: "You do not explain the instructions clearly.", question: "Comment expliquez-vous les instructions ?" },
      { pronoun: "ils", form: "expliquent", full: "ils expliquent", ipa: "/il.zɛks.plik/", en: "they explain", example: "Ils expliquent pourquoi le train est en retard.", exampleEn: "They explain why the train is late.", negative: "Ils n’expliquent pas pourquoi le train est en retard.", negativeEn: "They do not explain why the train is late.", question: "Expliquent-ils pourquoi le train est en retard ?" },
      { pronoun: "elles", form: "expliquent", full: "elles expliquent", ipa: "/ɛl.zɛks.plik/", en: "they explain", example: "Elles expliquent leur méthode.", exampleEn: "They explain their method.", negative: "Elles n’expliquent pas leur méthode.", negativeEn: "They do not explain their method.", question: "Quelle méthode expliquent-elles ?" }
    ];

    const proposerRows = [
      { pronoun: "je", form: "propose", full: "je propose", ipa: "/ʒə pʁɔ.poz/", en: "I suggest / offer", example: "Je propose une idée.", exampleEn: "I suggest an idea.", negative: "Je ne propose pas d’idée.", negativeEn: "I do not suggest an idea.", question: "Quelle idée est-ce que je propose ?" },
      { pronoun: "tu", form: "proposes", full: "tu proposes", ipa: "/ty pʁɔ.poz/", en: "you suggest / offer", example: "Tu proposes de partir tôt.", exampleEn: "You suggest leaving early.", negative: "Tu ne proposes pas de partir tôt.", negativeEn: "You do not suggest leaving early.", question: "Proposes-tu de partir tôt ?" },
      { pronoun: "il", form: "propose", full: "il propose", ipa: "/il pʁɔ.poz/", en: "he suggests / offers", example: "Il propose son aide à Marie.", exampleEn: "He offers his help to Marie.", negative: "Il ne propose pas son aide à Marie.", negativeEn: "He does not offer his help to Marie.", question: "À qui propose-t-il son aide ?" },
      { pronoun: "elle", form: "propose", full: "elle propose", ipa: "/ɛl pʁɔ.poz/", en: "she suggests / offers", example: "Elle propose un autre restaurant.", exampleEn: "She suggests another restaurant.", negative: "Elle ne propose pas d’autre restaurant.", negativeEn: "She does not suggest another restaurant.", question: "Quel restaurant propose-t-elle ?" },
      { pronoun: "nous", form: "proposons", full: "nous proposons", ipa: "/nu pʁɔ.po.zɔ̃/", en: "we suggest / offer", example: "Nous proposons une solution au problème.", exampleEn: "We suggest a solution to the problem.", negative: "Nous ne proposons pas de solution au problème.", negativeEn: "We do not suggest a solution to the problem.", question: "Quelle solution proposons-nous ?" },
      { pronoun: "vous", form: "proposez", full: "vous proposez", ipa: "/vu pʁɔ.po.ze/", en: "you suggest / offer", example: "Vous proposez à Paul de venir.", exampleEn: "You suggest that Paul come.", negative: "Vous ne proposez pas à Paul de venir.", negativeEn: "You do not suggest that Paul come.", question: "À qui proposez-vous de venir ?" },
      { pronoun: "ils", form: "proposent", full: "ils proposent", ipa: "/il pʁɔ.poz/", en: "they suggest / offer", example: "Ils proposent de préparer le dîner.", exampleEn: "They offer to prepare dinner.", negative: "Ils ne proposent pas de préparer le dîner.", negativeEn: "They do not offer to prepare dinner.", question: "Que proposent-ils de préparer ?" },
      { pronoun: "elles", form: "proposent", full: "elles proposent", ipa: "/ɛl pʁɔ.poz/", en: "they suggest / offer", example: "Elles proposent une promenade.", exampleEn: "They suggest a walk.", negative: "Elles ne proposent pas de promenade.", negativeEn: "They do not suggest a walk.", question: "Proposent-elles une promenade ?" }
    ];

    const deposerRows = [
      { pronoun: "je", form: "dépose", full: "je dépose", ipa: "/ʒə de.poz/", en: "I put down / deposit", example: "Je dépose mon sac sur la chaise.", exampleEn: "I put my bag down on the chair.", negative: "Je ne dépose pas mon sac sur la chaise.", negativeEn: "I do not put my bag down on the chair.", question: "Où est-ce que je dépose mon sac ?" },
      { pronoun: "tu", form: "déposes", full: "tu déposes", ipa: "/ty de.poz/", en: "you put down / deposit", example: "Tu déposes une lettre à la poste.", exampleEn: "You drop off a letter at the post office.", negative: "Tu ne déposes pas de lettre à la poste.", negativeEn: "You do not drop off a letter at the post office.", question: "Déposes-tu une lettre à la poste ?" },
      { pronoun: "il", form: "dépose", full: "il dépose", ipa: "/il de.poz/", en: "he puts down / deposits", example: "Il dépose les enfants à l’école.", exampleEn: "He drops the children off at school.", negative: "Il ne dépose pas les enfants à l’école.", negativeEn: "He does not drop the children off at school.", question: "Où dépose-t-il les enfants ?" },
      { pronoun: "elle", form: "dépose", full: "elle dépose", ipa: "/ɛl de.poz/", en: "she puts down / deposits", example: "Elle dépose de l’argent à la banque.", exampleEn: "She deposits money at the bank.", negative: "Elle ne dépose pas d’argent à la banque.", negativeEn: "She does not deposit money at the bank.", question: "Dépose-t-elle de l’argent à la banque ?" },
      { pronoun: "nous", form: "déposons", full: "nous déposons", ipa: "/nu de.po.zɔ̃/", en: "we put down / deposit", example: "Nous déposons notre dossier à la mairie.", exampleEn: "We submit our application at the town hall.", negative: "Nous ne déposons pas notre dossier à la mairie.", negativeEn: "We do not submit our application at the town hall.", question: "Où déposons-nous notre dossier ?" },
      { pronoun: "vous", form: "déposez", full: "vous déposez", ipa: "/vu de.po.ze/", en: "you put down / deposit", example: "Vous déposez les clés à la réception.", exampleEn: "You leave the keys at reception.", negative: "Vous ne déposez pas les clés à la réception.", negativeEn: "You do not leave the keys at reception.", question: "Déposez-vous les clés à la réception ?" },
      { pronoun: "ils", form: "déposent", full: "ils déposent", ipa: "/il de.poz/", en: "they put down / deposit", example: "Ils déposent les colis devant la porte.", exampleEn: "They leave the packages in front of the door.", negative: "Ils ne déposent pas les colis devant la porte.", negativeEn: "They do not leave the packages in front of the door.", question: "Où déposent-ils les colis ?" },
      { pronoun: "elles", form: "déposent", full: "elles déposent", ipa: "/ɛl de.poz/", en: "they put down / deposit", example: "Elles déposent une demande de visa.", exampleEn: "They submit a visa application.", negative: "Elles ne déposent pas de demande de visa.", negativeEn: "They do not submit a visa application.", question: "Quelle demande déposent-elles ?" }
    ];

    const depenserRows = [
      { pronoun: "je", form: "dépense", full: "je dépense", ipa: "/ʒə de.pɑ̃s/", en: "I spend", example: "Je dépense de l’argent au marché.", exampleEn: "I spend money at the market.", negative: "Je ne dépense pas d’argent au marché.", negativeEn: "I do not spend money at the market.", question: "Où est-ce que je dépense de l’argent ?" },
      { pronoun: "tu", form: "dépenses", full: "tu dépenses", ipa: "/ty de.pɑ̃s/", en: "you spend", example: "Tu dépenses vingt euros pour ce livre.", exampleEn: "You spend twenty euros on this book.", negative: "Tu ne dépenses pas vingt euros pour ce livre.", negativeEn: "You do not spend twenty euros on this book.", question: "Combien dépenses-tu pour ce livre ?" },
      { pronoun: "il", form: "dépense", full: "il dépense", ipa: "/il de.pɑ̃s/", en: "he spends", example: "Il dépense trop d’argent en vêtements.", exampleEn: "He spends too much money on clothes.", negative: "Il ne dépense pas trop d’argent en vêtements.", negativeEn: "He does not spend too much money on clothes.", question: "Dépense-t-il trop d’argent en vêtements ?" },
      { pronoun: "elle", form: "dépense", full: "elle dépense", ipa: "/ɛl de.pɑ̃s/", en: "she spends", example: "Elle dépense son énergie pour ce projet.", exampleEn: "She expends her energy on this project.", negative: "Elle ne dépense pas son énergie pour ce projet.", negativeEn: "She does not expend her energy on this project.", question: "Pour quel projet dépense-t-elle son énergie ?" },
      { pronoun: "nous", form: "dépensons", full: "nous dépensons", ipa: "/nu de.pɑ̃.sɔ̃/", en: "we spend", example: "Nous dépensons moins d’argent cette semaine.", exampleEn: "We spend less money this week.", negative: "Nous ne dépensons pas moins d’argent cette semaine.", negativeEn: "We do not spend less money this week.", question: "Dépensons-nous moins d’argent cette semaine ?" },
      { pronoun: "vous", form: "dépensez", full: "vous dépensez", ipa: "/vu de.pɑ̃.se/", en: "you spend", example: "Vous dépensez beaucoup pour les vacances.", exampleEn: "You spend a lot on vacations.", negative: "Vous ne dépensez pas beaucoup pour les vacances.", negativeEn: "You do not spend much on vacations.", question: "Combien dépensez-vous pour les vacances ?" },
      { pronoun: "ils", form: "dépensent", full: "ils dépensent", ipa: "/il de.pɑ̃s/", en: "they spend", example: "Ils dépensent leurs économies pour une voiture.", exampleEn: "They spend their savings on a car.", negative: "Ils ne dépensent pas leurs économies pour une voiture.", negativeEn: "They do not spend their savings on a car.", question: "Pourquoi dépensent-ils leurs économies ?" },
      { pronoun: "elles", form: "dépensent", full: "elles dépensent", ipa: "/ɛl de.pɑ̃s/", en: "they spend", example: "Elles dépensent dix euros chacune.", exampleEn: "They each spend ten euros.", negative: "Elles ne dépensent pas dix euros chacune.", negativeEn: "They do not each spend ten euros.", question: "Combien dépensent-elles chacune ?" }
    ];

    const chercherRows = [
      { pronoun: "je", form: "cherche", full: "je cherche", en: "I look for", example: "Je cherche mes clés.", exampleEn: "I am looking for my keys.", negative: "Je ne cherche pas mes clés.", negativeEn: "I am not looking for my keys." },
      { pronoun: "tu", form: "cherches", full: "tu cherches", en: "you look for", example: "Tu cherches un café.", exampleEn: "You are looking for a café.", negative: "Tu ne cherches pas de café.", negativeEn: "You are not looking for a café.", question: "Que cherches-tu ?" },
      { pronoun: "il", form: "cherche", full: "il cherche", en: "he looks for", example: "Il cherche son téléphone.", exampleEn: "He is looking for his phone.", negative: "Il ne cherche pas son téléphone.", negativeEn: "He is not looking for his phone." },
      { pronoun: "elle", form: "cherche", full: "elle cherche", en: "she looks for", example: "Elle cherche une solution.", exampleEn: "She is looking for a solution.", negative: "Elle ne cherche pas de solution.", negativeEn: "She is not looking for a solution." },
      { pronoun: "nous", form: "cherchons", full: "nous cherchons", en: "we look for", example: "Nous cherchons un appartement.", exampleEn: "We are looking for an apartment.", negative: "Nous ne cherchons pas d’appartement.", negativeEn: "We are not looking for an apartment." },
      { pronoun: "vous", form: "cherchez", full: "vous cherchez", en: "you look for", example: "Vous cherchez la gare.", exampleEn: "You are looking for the train station.", negative: "Vous ne cherchez pas la gare.", negativeEn: "You are not looking for the train station.", question: "Où cherchez-vous la gare ?" },
      { pronoun: "ils", form: "cherchent", full: "ils cherchent", en: "they look for", example: "Ils cherchent du travail.", exampleEn: "They are looking for work.", negative: "Ils ne cherchent pas de travail.", negativeEn: "They are not looking for work." },
      { pronoun: "elles", form: "cherchent", full: "elles cherchent", en: "they look for", example: "Elles cherchent une table libre.", exampleEn: "They are looking for an available table.", negative: "Elles ne cherchent pas de table libre.", negativeEn: "They are not looking for an available table." }
    ];

    const mangerRows = [
      { pronoun: "je", form: "mange", full: "je mange", en: "I eat", example: "Je mange une pomme.", exampleEn: "I eat an apple.", negative: "Je ne mange pas de pomme.", negativeEn: "I do not eat an apple." },
      { pronoun: "tu", form: "manges", full: "tu manges", en: "you eat", example: "Tu manges au restaurant.", exampleEn: "You eat at the restaurant.", negative: "Tu ne manges pas au restaurant.", negativeEn: "You do not eat at the restaurant.", question: "Où manges-tu ?" },
      { pronoun: "il", form: "mange", full: "il mange", en: "he eats", example: "Il mange beaucoup de légumes.", exampleEn: "He eats a lot of vegetables.", negative: "Il ne mange pas beaucoup de légumes.", negativeEn: "He does not eat a lot of vegetables." },
      { pronoun: "elle", form: "mange", full: "elle mange", en: "she eats", example: "Elle mange avec sa famille.", exampleEn: "She eats with her family.", negative: "Elle ne mange pas avec sa famille.", negativeEn: "She does not eat with her family." },
      { pronoun: "nous", form: "mangeons", full: "nous mangeons", en: "we eat", example: "Nous mangeons à midi.", exampleEn: "We eat at noon.", negative: "Nous ne mangeons pas à midi.", negativeEn: "We do not eat at noon." },
      { pronoun: "vous", form: "mangez", full: "vous mangez", en: "you eat", example: "Vous mangez du poisson.", exampleEn: "You eat fish.", negative: "Vous ne mangez pas de poisson.", negativeEn: "You do not eat fish." },
      { pronoun: "ils", form: "mangent", full: "ils mangent", en: "they eat", example: "Ils mangent dehors.", exampleEn: "They eat outside.", negative: "Ils ne mangent pas dehors.", negativeEn: "They do not eat outside." },
      { pronoun: "elles", form: "mangent", full: "elles mangent", en: "they eat", example: "Elles mangent ensemble le dimanche.", exampleEn: "They eat together on Sundays.", negative: "Elles ne mangent pas ensemble le dimanche.", negativeEn: "They do not eat together on Sundays." }
    ];

    const inviterRows = [
      { pronoun: "j’", form: "invite", full: "j’invite", en: "I invite", example: "J’invite mes amis ce soir.", exampleEn: "I am inviting my friends tonight.", negative: "Je n’invite pas mes amis ce soir.", negativeEn: "I am not inviting my friends tonight." },
      { pronoun: "tu", form: "invites", full: "tu invites", en: "you invite", example: "Tu invites ta sœur.", exampleEn: "You invite your sister.", negative: "Tu n’invites pas ta sœur.", negativeEn: "You do not invite your sister.", question: "Qui invites-tu ?" },
      { pronoun: "il", form: "invite", full: "il invite", en: "he invites", example: "Il invite Paul au dîner.", exampleEn: "He invites Paul to dinner.", negative: "Il n’invite pas Paul au dîner.", negativeEn: "He does not invite Paul to dinner." },
      { pronoun: "elle", form: "invite", full: "elle invite", en: "she invites", example: "Elle invite sa collègue.", exampleEn: "She invites her colleague.", negative: "Elle n’invite pas sa collègue.", negativeEn: "She does not invite her colleague." },
      { pronoun: "nous", form: "invitons", full: "nous invitons", en: "we invite", example: "Nous invitons nos voisins.", exampleEn: "We invite our neighbors.", negative: "Nous n’invitons pas nos voisins.", negativeEn: "We do not invite our neighbors." },
      { pronoun: "vous", form: "invitez", full: "vous invitez", en: "you invite", example: "Vous invitez les enfants.", exampleEn: "You invite the children.", negative: "Vous n’invitez pas les enfants.", negativeEn: "You do not invite the children." },
      { pronoun: "ils", form: "invitent", full: "ils invitent", en: "they invite", example: "Ils invitent tout le monde.", exampleEn: "They invite everyone.", negative: "Ils n’invitent pas tout le monde.", negativeEn: "They do not invite everyone." },
      { pronoun: "elles", form: "invitent", full: "elles invitent", en: "they invite", example: "Elles invitent leurs parents.", exampleEn: "They invite their parents.", negative: "Elles n’invitent pas leurs parents.", negativeEn: "They do not invite their parents." }
    ];

    const aimerRows = [
      { pronoun: "j’", form: "aime", full: "j’aime", ipa: "/ʒɛm/", en: "I like / love", example: "J’aime le chocolat.", exampleEn: "I like chocolate.", negative: "Je n’aime pas le chocolat.", negativeEn: "I do not like chocolate.", question: "Est-ce que j’aime le chocolat ?" },
      { pronoun: "tu", form: "aimes", full: "tu aimes", ipa: "/ty ɛm/", en: "you like / love", example: "Tu aimes lire.", exampleEn: "You like reading.", negative: "Tu n’aimes pas lire.", negativeEn: "You do not like reading.", question: "Aimes-tu lire ?" },
      { pronoun: "il", form: "aime", full: "il aime", ipa: "/il ɛm/", en: "he likes / loves", example: "Il aime sa famille.", exampleEn: "He loves his family.", negative: "Il n’aime pas sa famille.", negativeEn: "He does not love his family.", question: "Est-ce qu’il aime sa famille ?" },
      { pronoun: "elle", form: "aime", full: "elle aime", ipa: "/ɛl ɛm/", en: "she likes / loves", example: "Elle aime bien ce voisin.", exampleEn: "She likes this neighbor.", negative: "Elle n’aime pas beaucoup ce voisin.", negativeEn: "She does not like this neighbor very much.", question: "Aime-t-elle bien ce voisin ?" },
      { pronoun: "nous", form: "aimons", full: "nous aimons", ipa: "/nu.ze.mɔ̃/", en: "we like / love", example: "Nous aimons apprendre le français.", exampleEn: "We like learning French.", negative: "Nous n’aimons pas apprendre le français.", negativeEn: "We do not like learning French.", question: "Aimons-nous apprendre le français ?" },
      { pronoun: "vous", form: "aimez", full: "vous aimez", ipa: "/vu.ze.me/", en: "you like / love", example: "Vous aimez la musique.", exampleEn: "You like music.", negative: "Vous n’aimez pas la musique.", negativeEn: "You do not like music.", question: "Quelle musique aimez-vous ?" },
      { pronoun: "ils", form: "aiment", full: "ils aiment", ipa: "/il.zɛm/", en: "they like / love", example: "Ils aiment voyager ensemble.", exampleEn: "They like traveling together.", negative: "Ils n’aiment pas voyager ensemble.", negativeEn: "They do not like traveling together.", question: "Aiment-ils voyager ensemble ?" },
      { pronoun: "elles", form: "aiment", full: "elles aiment", ipa: "/ɛl.zɛm/", en: "they like / love", example: "Elles aiment les films français.", exampleEn: "They like French movies.", negative: "Elles n’aiment pas les films français.", negativeEn: "They do not like French movies.", question: "Quels films aiment-elles ?" }
    ];

    const adorerRows = [
      { pronoun: "j’", form: "adore", full: "j’adore", ipa: "/ʒa.dɔʁ/", en: "I love / really like", example: "J’adore ce film.", exampleEn: "I love this movie.", negative: "Je n’adore pas ce film.", negativeEn: "I do not love this movie.", question: "Est-ce que j’adore ce film ?" },
      { pronoun: "tu", form: "adores", full: "tu adores", ipa: "/ty a.dɔʁ/", en: "you love / really like", example: "Tu adores les films français.", exampleEn: "You love French movies.", negative: "Tu n’adores pas les films français.", negativeEn: "You do not love French movies.", question: "Adores-tu les films français ?" },
      { pronoun: "il", form: "adore", full: "il adore", ipa: "/il a.dɔʁ/", en: "he loves / really likes", example: "Il adore cuisiner.", exampleEn: "He loves cooking.", negative: "Il n’adore pas cuisiner.", negativeEn: "He does not love cooking.", question: "Est-ce qu’il adore cuisiner ?" },
      { pronoun: "elle", form: "adore", full: "elle adore", ipa: "/ɛl a.dɔʁ/", en: "she loves / really likes", example: "Elle adore son chien.", exampleEn: "She loves her dog.", negative: "Elle n’adore pas son chien.", negativeEn: "She does not love her dog.", question: "Adore-t-elle son chien ?" },
      { pronoun: "nous", form: "adorons", full: "nous adorons", ipa: "/nu a.dɔ.ʁɔ̃/", en: "we love / really like", example: "Nous adorons voyager ensemble.", exampleEn: "We love traveling together.", negative: "Nous n’adorons pas voyager ensemble.", negativeEn: "We do not love traveling together.", question: "Adorons-nous voyager ensemble ?" },
      { pronoun: "vous", form: "adorez", full: "vous adorez", ipa: "/vu a.dɔ.ʁe/", en: "you love / really like", example: "Vous adorez ce restaurant.", exampleEn: "You love this restaurant.", negative: "Vous n’adorez pas ce restaurant.", negativeEn: "You do not love this restaurant.", question: "Est-ce que vous adorez ce restaurant ?" },
      { pronoun: "ils", form: "adorent", full: "ils adorent", ipa: "/il a.dɔʁ/", en: "they love / really like", example: "Ils adorent jouer au foot.", exampleEn: "They love playing soccer.", negative: "Ils n’adorent pas jouer au foot.", negativeEn: "They do not love playing soccer.", question: "Adorent-ils jouer au foot ?" },
      { pronoun: "elles", form: "adorent", full: "elles adorent", ipa: "/ɛl a.dɔʁ/", en: "they love / really like", example: "Elles adorent la musique classique.", exampleEn: "They love classical music.", negative: "Elles n’adorent pas la musique classique.", negativeEn: "They do not love classical music.", question: "Quelle musique adorent-elles ?" }
    ];

    const detesterRows = [
      { pronoun: "je", form: "déteste", full: "je déteste", ipa: "/ʒə de.tɛst/", en: "I hate / really dislike", example: "Je déteste attendre.", exampleEn: "I hate waiting.", negative: "Je ne déteste pas attendre.", negativeEn: "I do not hate waiting.", question: "Est-ce que je déteste attendre ?" },
      { pronoun: "tu", form: "détestes", full: "tu détestes", ipa: "/ty de.tɛst/", en: "you hate / really dislike", example: "Tu détestes te lever tôt.", exampleEn: "You hate getting up early.", negative: "Tu ne détestes pas te lever tôt.", negativeEn: "You do not hate getting up early.", question: "Détestes-tu te lever tôt ?" },
      { pronoun: "il", form: "déteste", full: "il déteste", ipa: "/il de.tɛst/", en: "he hates / really dislikes", example: "Il déteste le bruit.", exampleEn: "He hates noise.", negative: "Il ne déteste pas le bruit.", negativeEn: "He does not hate noise.", question: "Est-ce qu’il déteste le bruit ?" },
      { pronoun: "elle", form: "déteste", full: "elle déteste", ipa: "/ɛl de.tɛst/", en: "she hates / really dislikes", example: "Elle déteste faire la queue.", exampleEn: "She hates waiting in line.", negative: "Elle ne déteste pas faire la queue.", negativeEn: "She does not hate waiting in line.", question: "Pourquoi déteste-t-elle faire la queue ?" },
      { pronoun: "nous", form: "détestons", full: "nous détestons", ipa: "/nu de.tɛs.tɔ̃/", en: "we hate / really dislike", example: "Nous détestons être en retard.", exampleEn: "We hate being late.", negative: "Nous ne détestons pas être en retard.", negativeEn: "We do not hate being late.", question: "Détestons-nous être en retard ?" },
      { pronoun: "vous", form: "détestez", full: "vous détestez", ipa: "/vu de.tɛs.te/", en: "you hate / really dislike", example: "Vous détestez les embouteillages.", exampleEn: "You hate traffic jams.", negative: "Vous ne détestez pas les embouteillages.", negativeEn: "You do not hate traffic jams.", question: "Est-ce que vous détestez les embouteillages ?" },
      { pronoun: "ils", form: "détestent", full: "ils détestent", ipa: "/il de.tɛst/", en: "they hate / really dislike", example: "Ils détestent les devoirs.", exampleEn: "They hate homework.", negative: "Ils ne détestent pas les devoirs.", negativeEn: "They do not hate homework.", question: "Détestent-ils les devoirs ?" },
      { pronoun: "elles", form: "détestent", full: "elles détestent", ipa: "/ɛl de.tɛst/", en: "they hate / really dislike", example: "Elles détestent attendre le bus.", exampleEn: "They hate waiting for the bus.", negative: "Elles ne détestent pas attendre le bus.", negativeEn: "They do not hate waiting for the bus.", question: "Pourquoi détestent-elles attendre le bus ?" }
    ];

    const prefererRows = [
      { pronoun: "je", form: "préfère", full: "je préfère", ipa: "/ʒə pʁe.fɛʁ/", en: "I prefer", example: "Je préfère le thé au café.", exampleEn: "I prefer tea to coffee.", negative: "Je ne préfère pas le thé au café.", negativeEn: "I do not prefer tea to coffee.", question: "Est-ce que je préfère le thé au café ?" },
      { pronoun: "tu", form: "préfères", full: "tu préfères", ipa: "/ty pʁe.fɛʁ/", en: "you prefer", example: "Tu préfères le train à l’avion.", exampleEn: "You prefer the train to the plane.", negative: "Tu ne préfères pas le train à l’avion.", negativeEn: "You do not prefer the train to the plane.", question: "Que préfères-tu, le train ou l’avion ?" },
      { pronoun: "il", form: "préfère", full: "il préfère", ipa: "/il pʁe.fɛʁ/", en: "he prefers", example: "Il préfère rester à la maison.", exampleEn: "He prefers to stay home.", negative: "Il ne préfère pas rester à la maison.", negativeEn: "He does not prefer to stay home.", question: "Préfère-t-il rester à la maison ?" },
      { pronoun: "elle", form: "préfère", full: "elle préfère", ipa: "/ɛl pʁe.fɛʁ/", en: "she prefers", example: "Elle préfère le matin.", exampleEn: "She prefers the morning.", negative: "Elle ne préfère pas le matin.", negativeEn: "She does not prefer the morning.", question: "Est-ce qu’elle préfère le matin ?" },
      { pronoun: "nous", form: "préférons", full: "nous préférons", ipa: "/nu pʁe.fe.ʁɔ̃/", en: "we prefer", example: "Nous préférons marcher.", exampleEn: "We prefer to walk.", negative: "Nous ne préférons pas marcher.", negativeEn: "We do not prefer to walk.", question: "Préférons-nous marcher ?" },
      { pronoun: "vous", form: "préférez", full: "vous préférez", ipa: "/vu pʁe.fe.ʁe/", en: "you prefer", example: "Vous préférez cette table.", exampleEn: "You prefer this table.", negative: "Vous ne préférez pas cette table.", negativeEn: "You do not prefer this table.", question: "Quelle table préférez-vous ?" },
      { pronoun: "ils", form: "préfèrent", full: "ils préfèrent", ipa: "/il pʁe.fɛʁ/", en: "they prefer", example: "Ils préfèrent partir tôt.", exampleEn: "They prefer to leave early.", negative: "Ils ne préfèrent pas partir tôt.", negativeEn: "They do not prefer to leave early.", question: "Préfèrent-ils partir tôt ?" },
      { pronoun: "elles", form: "préfèrent", full: "elles préfèrent", ipa: "/ɛl pʁe.fɛʁ/", en: "they prefer", example: "Elles préfèrent la montagne à la plage.", exampleEn: "They prefer the mountains to the beach.", negative: "Elles ne préfèrent pas la montagne à la plage.", negativeEn: "They do not prefer the mountains to the beach.", question: "Est-ce qu’elles préfèrent la montagne à la plage ?" }
    ];

    const envoyerRows = [
      { pronoun: "j’", form: "envoie", full: "j’envoie", ipa: "/ʒɑ̃.vwa/", en: "I send", example: "J’envoie un message à Marie.", exampleEn: "I send a message to Marie.", negative: "Je n’envoie pas de message à Marie.", negativeEn: "I do not send a message to Marie.", question: "Est-ce que j’envoie un message à Marie ?" },
      { pronoun: "tu", form: "envoies", full: "tu envoies", ipa: "/ty ɑ̃.vwa/", en: "you send", example: "Tu envoies une lettre à ton ami.", exampleEn: "You send a letter to your friend.", negative: "Tu n’envoies pas de lettre à ton ami.", negativeEn: "You do not send a letter to your friend.", question: "À qui envoies-tu une lettre ?" },
      { pronoun: "il", form: "envoie", full: "il envoie", ipa: "/il ɑ̃.vwa/", en: "he sends", example: "Il envoie le colis par la poste.", exampleEn: "He sends the parcel by mail.", negative: "Il n’envoie pas le colis par la poste.", negativeEn: "He does not send the parcel by mail.", question: "Comment envoie-t-il le colis ?" },
      { pronoun: "elle", form: "envoie", full: "elle envoie", ipa: "/ɛl ɑ̃.vwa/", en: "she sends", example: "Elle envoie une photo à sa sœur.", exampleEn: "She sends a photo to her sister.", negative: "Elle n’envoie pas de photo à sa sœur.", negativeEn: "She does not send a photo to her sister.", question: "Envoie-t-elle une photo à sa sœur ?" },
      { pronoun: "nous", form: "envoyons", full: "nous envoyons", ipa: "/nu.zɑ̃.vwa.jɔ̃/", en: "we send", example: "Nous envoyons des cartes à nos amis.", exampleEn: "We send cards to our friends.", negative: "Nous n’envoyons pas de cartes à nos amis.", negativeEn: "We do not send cards to our friends.", question: "À qui envoyons-nous des cartes ?" },
      { pronoun: "vous", form: "envoyez", full: "vous envoyez", ipa: "/vu.zɑ̃.vwa.je/", en: "you send", example: "Vous envoyez le document par courriel.", exampleEn: "You send the document by email.", negative: "Vous n’envoyez pas le document par courriel.", negativeEn: "You do not send the document by email.", question: "Quel document envoyez-vous par courriel ?" },
      { pronoun: "ils", form: "envoient", full: "ils envoient", ipa: "/il.zɑ̃.vwa/", en: "they send", example: "Ils envoient les invitations aujourd’hui.", exampleEn: "They send the invitations today.", negative: "Ils n’envoient pas les invitations aujourd’hui.", negativeEn: "They do not send the invitations today.", question: "Quand envoient-ils les invitations ?" },
      { pronoun: "elles", form: "envoient", full: "elles envoient", ipa: "/ɛl.zɑ̃.vwa/", en: "they send", example: "Elles envoient des cadeaux à leurs parents.", exampleEn: "They send gifts to their parents.", negative: "Elles n’envoient pas de cadeaux à leurs parents.", negativeEn: "They do not send gifts to their parents.", question: "Envoient-elles des cadeaux à leurs parents ?" }
    ];

    const payerRows = [
      { pronoun: "je", form: "paie", full: "je paie", ipa: "/ʒə pɛ/", en: "I pay", example: "Je paie l’addition.", exampleEn: "I pay the bill.", negative: "Je ne paie pas l’addition.", negativeEn: "I do not pay the bill.", question: "Est-ce que je paie l’addition ?" },
      { pronoun: "tu", form: "paies", full: "tu paies", ipa: "/ty pɛ/", en: "you pay", example: "Tu paies par carte.", exampleEn: "You pay by card.", negative: "Tu ne paies pas par carte.", negativeEn: "You do not pay by card.", question: "Paies-tu par carte ?" },
      { pronoun: "il", form: "paie", full: "il paie", ipa: "/il pɛ/", en: "he pays", example: "Il paie le loyer à temps.", exampleEn: "He pays the rent on time.", negative: "Il ne paie pas le loyer à temps.", negativeEn: "He does not pay the rent on time.", question: "Quand paie-t-il le loyer ?" },
      { pronoun: "elle", form: "paie", full: "elle paie", ipa: "/ɛl pɛ/", en: "she pays", example: "Elle paie en espèces.", exampleEn: "She pays in cash.", negative: "Elle ne paie pas en espèces.", negativeEn: "She does not pay in cash.", question: "Comment paie-t-elle ?" },
      { pronoun: "nous", form: "payons", full: "nous payons", ipa: "/nu pɛ.jɔ̃/", en: "we pay", example: "Nous payons les billets en ligne.", exampleEn: "We pay for the tickets online.", negative: "Nous ne payons pas les billets en ligne.", negativeEn: "We do not pay for the tickets online.", question: "Payons-nous les billets en ligne ?" },
      { pronoun: "vous", form: "payez", full: "vous payez", ipa: "/vu pɛ.je/", en: "you pay", example: "Vous payez la facture aujourd’hui.", exampleEn: "You pay the invoice today.", negative: "Vous ne payez pas la facture aujourd’hui.", negativeEn: "You do not pay the invoice today.", question: "Quand payez-vous la facture ?" },
      { pronoun: "ils", form: "paient", full: "ils paient", ipa: "/il pɛ/", en: "they pay", example: "Ils paient leurs employés chaque mois.", exampleEn: "They pay their employees every month.", negative: "Ils ne paient pas leurs employés chaque mois.", negativeEn: "They do not pay their employees every month.", question: "Quand paient-ils leurs employés ?" },
      { pronoun: "elles", form: "paient", full: "elles paient", ipa: "/ɛl pɛ/", en: "they pay", example: "Elles paient le repas.", exampleEn: "They pay for the meal.", negative: "Elles ne paient pas le repas.", negativeEn: "They do not pay for the meal.", question: "Paient-elles le repas ?" }
    ];

    const essayerRows = [
      { pronoun: "j’", form: "essaie", full: "j’essaie", ipa: "/ʒe.sɛ/", en: "I try", example: "J’essaie de parler français tous les jours.", exampleEn: "I try to speak French every day.", negative: "Je n’essaie pas de parler français tous les jours.", negativeEn: "I do not try to speak French every day.", question: "Est-ce que j’essaie de parler français tous les jours ?" },
      { pronoun: "tu", form: "essaies", full: "tu essaies", ipa: "/ty e.sɛ/", en: "you try", example: "Tu essaies cette veste.", exampleEn: "You try on this jacket.", negative: "Tu n’essaies pas cette veste.", negativeEn: "You do not try on this jacket.", question: "Essaies-tu cette veste ?" },
      { pronoun: "il", form: "essaie", full: "il essaie", ipa: "/i.le.sɛ/", en: "he tries", example: "Il essaie de réparer son vélo.", exampleEn: "He tries to repair his bicycle.", negative: "Il n’essaie pas de réparer son vélo.", negativeEn: "He does not try to repair his bicycle.", question: "Qu’essaie-t-il de réparer ?" },
      { pronoun: "elle", form: "essaie", full: "elle essaie", ipa: "/ɛ.le.sɛ/", en: "she tries", example: "Elle essaie une nouvelle recette.", exampleEn: "She tries a new recipe.", negative: "Elle n’essaie pas de nouvelle recette.", negativeEn: "She does not try a new recipe.", question: "Quelle recette essaie-t-elle ?" },
      { pronoun: "nous", form: "essayons", full: "nous essayons", ipa: "/nu.z‿e.sɛ.jɔ̃/", en: "we try", example: "Nous essayons de comprendre cette règle.", exampleEn: "We try to understand this rule.", negative: "Nous n’essayons pas de comprendre cette règle.", negativeEn: "We do not try to understand this rule.", question: "Qu’essayons-nous de comprendre ?" },
      { pronoun: "vous", form: "essayez", full: "vous essayez", ipa: "/vu.z‿e.sɛ.je/", en: "you try", example: "Vous essayez ces chaussures.", exampleEn: "You try on these shoes.", negative: "Vous n’essayez pas ces chaussures.", negativeEn: "You do not try on these shoes.", question: "Essayez-vous ces chaussures ?" },
      { pronoun: "ils", form: "essaient", full: "ils essaient", ipa: "/il.z‿e.sɛ/", en: "they try", example: "Ils essaient de venir plus tôt.", exampleEn: "They try to come earlier.", negative: "Ils n’essaient pas de venir plus tôt.", negativeEn: "They do not try to come earlier.", question: "Pourquoi essaient-ils de venir plus tôt ?" },
      { pronoun: "elles", form: "essaient", full: "elles essaient", ipa: "/ɛl.z‿e.sɛ/", en: "they try", example: "Elles essaient le nouveau restaurant.", exampleEn: "They try the new restaurant.", negative: "Elles n’essaient pas le nouveau restaurant.", negativeEn: "They do not try the new restaurant.", question: "Quel restaurant essaient-elles ?" }
    ];

    const arriverRows = [
      { pronoun: "j’", form: "arrive", full: "j’arrive", en: "I arrive / I manage", example: "J’arrive à huit heures.", exampleEn: "I arrive at eight o’clock.", negative: "Je n’arrive pas à huit heures.", negativeEn: "I do not arrive at eight o’clock." },
      { pronoun: "tu", form: "arrives", full: "tu arrives", en: "you arrive / you manage", example: "Tu arrives avant moi.", exampleEn: "You arrive before me.", negative: "Tu n’arrives pas avant moi.", negativeEn: "You do not arrive before me.", question: "Arrives-tu avant moi ?" },
      { pronoun: "il", form: "arrive", full: "il arrive", en: "he arrives / it happens", example: "Il arrive à la gare.", exampleEn: "He arrives at the train station.", negative: "Il n’arrive pas à la gare.", negativeEn: "He does not arrive at the train station.", question: "Où arrive-t-il ?" },
      { pronoun: "elle", form: "arrive", full: "elle arrive", en: "she arrives / she manages", example: "Elle arrive en retard.", exampleEn: "She arrives late.", negative: "Elle n’arrive pas en retard.", negativeEn: "She does not arrive late." },
      { pronoun: "nous", form: "arrivons", full: "nous arrivons", en: "we arrive / we manage", example: "Nous arrivons ensemble.", exampleEn: "We arrive together.", negative: "Nous n’arrivons pas ensemble.", negativeEn: "We do not arrive together.", question: "Quand arrivons-nous ?" },
      { pronoun: "vous", form: "arrivez", full: "vous arrivez", en: "you arrive / you manage", example: "Vous arrivez à l’heure.", exampleEn: "You arrive on time.", negative: "Vous n’arrivez pas à l’heure.", negativeEn: "You do not arrive on time.", question: "Arrivez-vous à l’heure ?" },
      { pronoun: "ils", form: "arrivent", full: "ils arrivent", en: "they arrive / they manage", example: "Ils arrivent demain matin.", exampleEn: "They arrive tomorrow morning.", negative: "Ils n’arrivent pas demain matin.", negativeEn: "They do not arrive tomorrow morning." },
      { pronoun: "elles", form: "arrivent", full: "elles arrivent", en: "they arrive / they manage", example: "Elles arrivent après le cours.", exampleEn: "They arrive after class.", negative: "Elles n’arrivent pas après le cours.", negativeEn: "They do not arrive after class.", question: "Quand arrivent-elles ?" }
    ];

    const finirRows = [
      { pronoun: "je", form: "finis", full: "je finis", en: "I finish", example: "Je finis mes devoirs.", exampleEn: "I finish my homework.", negative: "Je ne finis pas mes devoirs.", negativeEn: "I do not finish my homework." },
      { pronoun: "tu", form: "finis", full: "tu finis", en: "you finish", example: "Tu finis le travail.", exampleEn: "You finish the work.", negative: "Tu ne finis pas le travail.", negativeEn: "You do not finish the work.", question: "Quand finis-tu le travail ?" },
      { pronoun: "il", form: "finit", full: "il finit", en: "he finishes", example: "Il finit son café.", exampleEn: "He finishes his coffee.", negative: "Il ne finit pas son café.", negativeEn: "He does not finish his coffee." },
      { pronoun: "elle", form: "finit", full: "elle finit", en: "she finishes", example: "Elle finit la lettre.", exampleEn: "She finishes the letter.", negative: "Elle ne finit pas la lettre.", negativeEn: "She does not finish the letter." },
      { pronoun: "nous", form: "finissons", full: "nous finissons", en: "we finish", example: "Nous finissons le cours à cinq heures.", exampleEn: "We finish class at five.", negative: "Nous ne finissons pas le cours à cinq heures.", negativeEn: "We do not finish class at five." },
      { pronoun: "vous", form: "finissez", full: "vous finissez", en: "you finish", example: "Vous finissez bientôt.", exampleEn: "You finish soon.", negative: "Vous ne finissez pas bientôt.", negativeEn: "You do not finish soon." },
      { pronoun: "ils", form: "finissent", full: "ils finissent", en: "they finish", example: "Ils finissent le projet.", exampleEn: "They finish the project.", negative: "Ils ne finissent pas le projet.", negativeEn: "They do not finish the project." },
      { pronoun: "elles", form: "finissent", full: "elles finissent", en: "they finish", example: "Elles finissent avant midi.", exampleEn: "They finish before noon.", negative: "Elles ne finissent pas avant midi.", negativeEn: "They do not finish before noon." }
    ];

    const agrandirRows = [
      { pronoun: "j’", form: "agrandis", full: "j’agrandis", ipa: "/ʒa.ɡʁɑ̃.di/", en: "I enlarge / expand", example: "J’agrandis cette photo.", exampleEn: "I enlarge this photo.", negative: "Je n’agrandis pas cette photo.", negativeEn: "I do not enlarge this photo.", question: "Quelle photo est-ce que j’agrandis ?" },
      { pronoun: "tu", form: "agrandis", full: "tu agrandis", ipa: "/ty a.ɡʁɑ̃.di/", en: "you enlarge / expand", example: "Tu agrandis la fenêtre sur l’écran.", exampleEn: "You enlarge the window on the screen.", negative: "Tu n’agrandis pas la fenêtre sur l’écran.", negativeEn: "You do not enlarge the window on the screen.", question: "Agrandis-tu la fenêtre sur l’écran ?" },
      { pronoun: "il", form: "agrandit", full: "il agrandit", ipa: "/il a.ɡʁɑ̃.di/", en: "he enlarges / expands", example: "Il agrandit son bureau.", exampleEn: "He enlarges his office.", negative: "Il n’agrandit pas son bureau.", negativeEn: "He does not enlarge his office.", question: "Agrandit-il son bureau ?" },
      { pronoun: "elle", form: "agrandit", full: "elle agrandit", ipa: "/ɛl a.ɡʁɑ̃.di/", en: "she enlarges / expands", example: "Elle agrandit le jardin.", exampleEn: "She enlarges the garden.", negative: "Elle n’agrandit pas le jardin.", negativeEn: "She does not enlarge the garden.", question: "Qu’agrandit-elle ?" },
      { pronoun: "nous", form: "agrandissons", full: "nous agrandissons", ipa: "/nu.za.ɡʁɑ̃.di.sɔ̃/", en: "we enlarge / expand", example: "Nous agrandissons la maison.", exampleEn: "We enlarge the house.", negative: "Nous n’agrandissons pas la maison.", negativeEn: "We do not enlarge the house.", question: "Agrandissons-nous la maison ?" },
      { pronoun: "vous", form: "agrandissez", full: "vous agrandissez", ipa: "/vu.za.ɡʁɑ̃.di.se/", en: "you enlarge / expand", example: "Vous agrandissez cette image.", exampleEn: "You enlarge this image.", negative: "Vous n’agrandissez pas cette image.", negativeEn: "You do not enlarge this image.", question: "Quelle image agrandissez-vous ?" },
      { pronoun: "ils", form: "agrandissent", full: "ils agrandissent", ipa: "/il.za.ɡʁɑ̃.dis/", en: "they enlarge / expand", example: "Ils agrandissent le magasin.", exampleEn: "They expand the shop.", negative: "Ils n’agrandissent pas le magasin.", negativeEn: "They do not expand the shop.", question: "Quel magasin agrandissent-ils ?" },
      { pronoun: "elles", form: "agrandissent", full: "elles agrandissent", ipa: "/ɛl.za.ɡʁɑ̃.dis/", en: "they enlarge / expand", example: "Elles agrandissent les plans.", exampleEn: "They enlarge the plans.", negative: "Elles n’agrandissent pas les plans.", negativeEn: "They do not enlarge the plans.", question: "Quels plans agrandissent-elles ?" }
    ];

    const choisirRows = [
      { pronoun: "je", form: "choisis", full: "je choisis", en: "I choose", example: "Je choisis une table.", exampleEn: "I choose a table.", negative: "Je ne choisis pas de table.", negativeEn: "I do not choose a table." },
      { pronoun: "tu", form: "choisis", full: "tu choisis", en: "you choose", example: "Tu choisis le dessert.", exampleEn: "You choose dessert.", negative: "Tu ne choisis pas le dessert.", negativeEn: "You do not choose dessert.", question: "Que choisis-tu ?" },
      { pronoun: "il", form: "choisit", full: "il choisit", en: "he chooses", example: "Il choisit un livre.", exampleEn: "He chooses a book.", negative: "Il ne choisit pas de livre.", negativeEn: "He does not choose a book." },
      { pronoun: "elle", form: "choisit", full: "elle choisit", en: "she chooses", example: "Elle choisit une robe.", exampleEn: "She chooses a dress.", negative: "Elle ne choisit pas de robe.", negativeEn: "She does not choose a dress." },
      { pronoun: "nous", form: "choisissons", full: "nous choisissons", en: "we choose", example: "Nous choisissons un film.", exampleEn: "We choose a movie.", negative: "Nous ne choisissons pas de film.", negativeEn: "We do not choose a movie." },
      { pronoun: "vous", form: "choisissez", full: "vous choisissez", en: "you choose", example: "Vous choisissez la date.", exampleEn: "You choose the date.", negative: "Vous ne choisissez pas la date.", negativeEn: "You do not choose the date." },
      { pronoun: "ils", form: "choisissent", full: "ils choisissent", en: "they choose", example: "Ils choisissent leurs places.", exampleEn: "They choose their seats.", negative: "Ils ne choisissent pas leurs places.", negativeEn: "They do not choose their seats." },
      { pronoun: "elles", form: "choisissent", full: "elles choisissent", en: "they choose", example: "Elles choisissent un restaurant.", exampleEn: "They choose a restaurant.", negative: "Elles ne choisissent pas de restaurant.", negativeEn: "They do not choose a restaurant." }
    ];

    const reussirRows = [
      { pronoun: "je", form: "réussis", full: "je réussis", en: "I succeed / pass", example: "Je réussis l’examen.", exampleEn: "I pass the exam.", negative: "Je ne réussis pas l’examen.", negativeEn: "I do not pass the exam." },
      { pronoun: "tu", form: "réussis", full: "tu réussis", en: "you succeed / pass", example: "Tu réussis ce test.", exampleEn: "You pass this test.", negative: "Tu ne réussis pas ce test.", negativeEn: "You do not pass this test.", question: "Réussis-tu ce test ?" },
      { pronoun: "il", form: "réussit", full: "il réussit", en: "he succeeds / passes", example: "Il réussit son entretien.", exampleEn: "He succeeds in his interview.", negative: "Il ne réussit pas son entretien.", negativeEn: "He does not succeed in his interview." },
      { pronoun: "elle", form: "réussit", full: "elle réussit", en: "she succeeds / passes", example: "Elle réussit grâce à son travail.", exampleEn: "She succeeds thanks to her work.", negative: "Elle ne réussit pas grâce à son travail.", negativeEn: "She does not succeed thanks to her work." },
      { pronoun: "nous", form: "réussissons", full: "nous réussissons", en: "we succeed / pass", example: "Nous réussissons ensemble.", exampleEn: "We succeed together.", negative: "Nous ne réussissons pas ensemble.", negativeEn: "We do not succeed together." },
      { pronoun: "vous", form: "réussissez", full: "vous réussissez", en: "you succeed / pass", example: "Vous réussissez souvent.", exampleEn: "You often succeed.", negative: "Vous ne réussissez pas souvent.", negativeEn: "You do not often succeed." },
      { pronoun: "ils", form: "réussissent", full: "ils réussissent", en: "they succeed / pass", example: "Ils réussissent le concours.", exampleEn: "They pass the competition exam.", negative: "Ils ne réussissent pas le concours.", negativeEn: "They do not pass the competition exam." },
      { pronoun: "elles", form: "réussissent", full: "elles réussissent", en: "they succeed / pass", example: "Elles réussissent leur projet.", exampleEn: "They succeed with their project.", negative: "Elles ne réussissent pas leur projet.", negativeEn: "They do not succeed with their project." }
    ];

    const unirRows = [
      { pronoun: "j’", form: "unis", full: "j’unis", en: "I unite / join", example: "J’unis les deux idées.", exampleEn: "I join the two ideas.", negative: "Je n’unis pas les deux idées.", negativeEn: "I do not join the two ideas." },
      { pronoun: "tu", form: "unis", full: "tu unis", en: "you unite / join", example: "Tu unis les équipes.", exampleEn: "You unite the teams.", negative: "Tu n’unis pas les équipes.", negativeEn: "You do not unite the teams.", question: "Quelles équipes unis-tu ?" },
      { pronoun: "il", form: "unit", full: "il unit", en: "he unites / joins", example: "Il unit la famille.", exampleEn: "He unites the family.", negative: "Il n’unit pas la famille.", negativeEn: "He does not unite the family." },
      { pronoun: "elle", form: "unit", full: "elle unit", en: "she unites / joins", example: "Elle unit les deux groupes.", exampleEn: "She unites the two groups.", negative: "Elle n’unit pas les deux groupes.", negativeEn: "She does not unite the two groups." },
      { pronoun: "nous", form: "unissons", full: "nous unissons", en: "we unite / join", example: "Nous unissons nos forces.", exampleEn: "We join forces.", negative: "Nous n’unissons pas nos forces.", negativeEn: "We do not join forces." },
      { pronoun: "vous", form: "unissez", full: "vous unissez", en: "you unite / join", example: "Vous unissez les services.", exampleEn: "You unite the departments.", negative: "Vous n’unissez pas les services.", negativeEn: "You do not unite the departments." },
      { pronoun: "ils", form: "unissent", full: "ils unissent", en: "they unite / join", example: "Ils unissent leurs efforts.", exampleEn: "They join their efforts.", negative: "Ils n’unissent pas leurs efforts.", negativeEn: "They do not join their efforts." },
      { pronoun: "elles", form: "unissent", full: "elles unissent", en: "they unite / join", example: "Elles unissent leurs voix.", exampleEn: "They unite their voices.", negative: "Elles n’unissent pas leurs voix.", negativeEn: "They do not unite their voices." }
    ];

    const tenirRows = [
      { pronoun: "je", form: "tiens", full: "je tiens", en: "I hold / keep", example: "Je tiens la porte.", exampleEn: "I hold the door.", negative: "Je ne tiens pas la porte.", negativeEn: "I do not hold the door." },
      { pronoun: "tu", form: "tiens", full: "tu tiens", en: "you hold / keep", example: "Tu tiens ta promesse.", exampleEn: "You keep your promise.", negative: "Tu ne tiens pas ta promesse.", negativeEn: "You do not keep your promise.", question: "Tiens-tu ta promesse ?" },
      { pronoun: "il", form: "tient", full: "il tient", en: "he holds / keeps", example: "Il tient un sac.", exampleEn: "He is holding a bag.", negative: "Il ne tient pas de sac.", negativeEn: "He is not holding a bag." },
      { pronoun: "elle", form: "tient", full: "elle tient", en: "she holds / keeps", example: "Elle tient à sa famille.", exampleEn: "She cares about her family.", negative: "Elle ne tient pas à sa famille.", negativeEn: "She does not care about her family." },
      { pronoun: "nous", form: "tenons", full: "nous tenons", en: "we hold / keep", example: "Nous tenons la main de l’enfant.", exampleEn: "We hold the child’s hand.", negative: "Nous ne tenons pas la main de l’enfant.", negativeEn: "We do not hold the child’s hand." },
      { pronoun: "vous", form: "tenez", full: "vous tenez", en: "you hold / keep", example: "Vous tenez le plan.", exampleEn: "You are holding the map.", negative: "Vous ne tenez pas le plan.", negativeEn: "You are not holding the map.", question: "Que tenez-vous ?" },
      { pronoun: "ils", form: "tiennent", full: "ils tiennent", en: "they hold / keep", example: "Ils tiennent leurs billets.", exampleEn: "They are holding their tickets.", negative: "Ils ne tiennent pas leurs billets.", negativeEn: "They are not holding their tickets." },
      { pronoun: "elles", form: "tiennent", full: "elles tiennent", en: "they hold / keep", example: "Elles tiennent à cette idée.", exampleEn: "They care about this idea.", negative: "Elles ne tiennent pas à cette idée.", negativeEn: "They do not care about this idea." }
    ];

    const allerRows = [
      { pronoun: "je", form: "vais", full: "je vais", en: "I go / I am going", example: "Je vais au travail.", exampleEn: "I am going to work.", negative: "Je ne vais pas au travail.", negativeEn: "I am not going to work." },
      { pronoun: "tu", form: "vas", full: "tu vas", en: "you go / you are going", example: "Tu vas à l’école.", exampleEn: "You are going to school.", negative: "Tu ne vas pas à l’école.", negativeEn: "You are not going to school.", question: "Vas-tu à l’école ?" },
      { pronoun: "il", form: "va", full: "il va", en: "he goes / he is going", example: "Il va au marché.", exampleEn: "He is going to the market.", negative: "Il ne va pas au marché.", negativeEn: "He is not going to the market.", question: "Où va-t-il ?" },
      { pronoun: "elle", form: "va", full: "elle va", en: "she goes / she is going", example: "Elle va à la maison.", exampleEn: "She is going home.", negative: "Elle ne va pas à la maison.", negativeEn: "She is not going home.", question: "Où va-t-elle ?" },
      { pronoun: "nous", form: "allons", full: "nous allons", en: "we go / we are going", example: "Nous allons au parc.", exampleEn: "We are going to the park.", negative: "Nous n’allons pas au parc.", negativeEn: "We are not going to the park.", question: "Où allons-nous ?" },
      { pronoun: "vous", form: "allez", full: "vous allez", en: "you go / you are going", example: "Vous allez à Paris.", exampleEn: "You are going to Paris.", negative: "Vous n’allez pas à Paris.", negativeEn: "You are not going to Paris.", question: "Où allez-vous ?" },
      { pronoun: "ils", form: "vont", full: "ils vont", en: "they go / they are going", example: "Ils vont au restaurant.", exampleEn: "They are going to the restaurant.", negative: "Ils ne vont pas au restaurant.", negativeEn: "They are not going to the restaurant." },
      { pronoun: "elles", form: "vont", full: "elles vont", en: "they go / they are going", example: "Elles vont à la plage.", exampleEn: "They are going to the beach.", negative: "Elles ne vont pas à la plage.", negativeEn: "They are not going to the beach." }
    ];

    const venirRows = [
      { pronoun: "je", form: "viens", full: "je viens", en: "I come / I am coming", example: "Je viens de la maison.", exampleEn: "I am coming from home.", negative: "Je ne viens pas de la maison.", negativeEn: "I am not coming from home." },
      { pronoun: "tu", form: "viens", full: "tu viens", en: "you come / you are coming", example: "Tu viens avec moi.", exampleEn: "You are coming with me.", negative: "Tu ne viens pas avec moi.", negativeEn: "You are not coming with me.", question: "Viens-tu avec moi ?" },
      { pronoun: "il", form: "vient", full: "il vient", en: "he comes / he is coming", example: "Il vient du bureau.", exampleEn: "He is coming from the office.", negative: "Il ne vient pas du bureau.", negativeEn: "He is not coming from the office.", question: "D’où vient-il ?" },
      { pronoun: "elle", form: "vient", full: "elle vient", en: "she comes / she is coming", example: "Elle vient à la fête.", exampleEn: "She is coming to the party.", negative: "Elle ne vient pas à la fête.", negativeEn: "She is not coming to the party.", question: "À quelle fête vient-elle ?" },
      { pronoun: "nous", form: "venons", full: "nous venons", en: "we come / we are coming", example: "Nous venons de Paris.", exampleEn: "We are coming from Paris.", negative: "Nous ne venons pas de Paris.", negativeEn: "We are not coming from Paris.", question: "D’où venons-nous ?" },
      { pronoun: "vous", form: "venez", full: "vous venez", en: "you come / you are coming", example: "Vous venez ce soir.", exampleEn: "You are coming tonight.", negative: "Vous ne venez pas ce soir.", negativeEn: "You are not coming tonight.", question: "Venez-vous ce soir ?" },
      { pronoun: "ils", form: "viennent", full: "ils viennent", en: "they come / they are coming", example: "Ils viennent en train.", exampleEn: "They are coming by train.", negative: "Ils ne viennent pas en train.", negativeEn: "They are not coming by train." },
      { pronoun: "elles", form: "viennent", full: "elles viennent", en: "they come / they are coming", example: "Elles viennent demain.", exampleEn: "They are coming tomorrow.", negative: "Elles ne viennent pas demain.", negativeEn: "They are not coming tomorrow.", question: "Quand viennent-elles ?" }
    ];

    const prendreRows = [
      {
        pronoun: "je",
        form: "prends",
        full: "je prends",
        en: "I take / have",
        examples: [
          { id: "transport", meaning: "transport", fr: "Je prends le métro tous les matins.", en: "I take the subway every morning.", negative: "Je ne prends pas le métro tous les matins.", negativeEn: "I do not take the subway every morning." },
          { id: "food-drink", meaning: "food / drink", fr: "Je prends un café sans sucre.", en: "I have a coffee without sugar.", negative: "Je ne prends pas de café.", negativeEn: "I do not have coffee." }
        ]
      },
      {
        pronoun: "tu",
        form: "prends",
        full: "tu prends",
        en: "you take",
        examples: [
          { id: "time", meaning: "time", fr: "Tu prends ton temps.", en: "You take your time.", negative: "Tu ne prends pas ton temps.", negativeEn: "You do not take your time.", question: "Prends-tu ton temps ?" },
          { id: "photo", meaning: "photo", fr: "Tu prends une photo du monument.", en: "You take a photo of the monument.", negative: "Tu ne prends pas de photo du monument.", negativeEn: "You do not take a photo of the monument.", question: "Que prends-tu en photo ?" }
        ]
      },
      {
        pronoun: "il",
        form: "prend",
        full: "il prend",
        en: "he takes / has",
        examples: [
          { id: "meal", meaning: "meal", fr: "Il prend son petit-déjeuner à sept heures.", en: "He has breakfast at seven o’clock.", negative: "Il ne prend pas son petit-déjeuner à sept heures.", negativeEn: "He does not have breakfast at seven o’clock.", question: "À quelle heure prend-il son petit-déjeuner ?" },
          { id: "notes", meaning: "notes", fr: "Il prend des notes en classe.", en: "He takes notes in class.", negative: "Il ne prend pas de notes en classe.", negativeEn: "He does not take notes in class." }
        ]
      },
      {
        pronoun: "elle",
        form: "prend",
        full: "elle prend",
        en: "she takes / has",
        examples: [
          { id: "routine", meaning: "routine", fr: "Elle prend une douche le matin.", en: "She takes a shower in the morning.", negative: "Elle ne prend pas de douche le matin.", negativeEn: "She does not take a shower in the morning." },
          { id: "medicine", meaning: "medicine", fr: "Elle prend ce médicament avec de l’eau.", en: "She takes this medicine with water.", negative: "Elle ne prend pas ce médicament.", negativeEn: "She does not take this medicine." }
        ]
      },
      {
        pronoun: "nous",
        form: "prenons",
        full: "nous prenons",
        en: "we take / make",
        examples: [
          { id: "transport", meaning: "transport", fr: "Nous prenons le train pour Paris.", en: "We take the train to Paris.", negative: "Nous ne prenons pas le train pour Paris.", negativeEn: "We do not take the train to Paris." },
          { id: "decision", meaning: "decision", fr: "Nous prenons une décision aujourd’hui.", en: "We make a decision today.", negative: "Nous ne prenons pas de décision aujourd’hui.", negativeEn: "We do not make a decision today.", question: "Quand prenons-nous une décision ?" }
        ]
      },
      {
        pronoun: "vous",
        form: "prenez",
        full: "vous prenez",
        en: "you take / make",
        examples: [
          { id: "transport", meaning: "transport", fr: "Vous prenez un taxi pour l’aéroport.", en: "You take a taxi to the airport.", negative: "Vous ne prenez pas de taxi pour l’aéroport.", negativeEn: "You do not take a taxi to the airport." },
          { id: "appointment", meaning: "appointment", fr: "Vous prenez rendez-vous chez le médecin.", en: "You make an appointment with the doctor.", negative: "Vous ne prenez pas rendez-vous chez le médecin.", negativeEn: "You do not make an appointment with the doctor.", question: "Où prenez-vous rendez-vous ?" }
        ]
      },
      {
        pronoun: "ils",
        form: "prennent",
        full: "ils prennent",
        en: "they take / have",
        examples: [
          { id: "transport", meaning: "transport", fr: "Ils prennent le bus à huit heures.", en: "They take the bus at eight o’clock.", negative: "Ils ne prennent pas le bus à huit heures.", negativeEn: "They do not take the bus at eight o’clock.", question: "Quand prennent-ils le bus ?" },
          { id: "vacation", meaning: "vacation", fr: "Ils prennent des vacances en août.", en: "They take a vacation in August.", negative: "Ils ne prennent pas de vacances en août.", negativeEn: "They do not take a vacation in August." }
        ]
      },
      {
        pronoun: "elles",
        form: "prennent",
        full: "elles prennent",
        en: "they take / have",
        examples: [
          { id: "food-drink", meaning: "food / drink", fr: "Elles prennent un café ensemble.", en: "They have a coffee together.", negative: "Elles ne prennent pas de café ensemble.", negativeEn: "They do not have coffee together." },
          { id: "care", meaning: "care", fr: "Elles prennent soin de leurs enfants.", en: "They take care of their children.", negative: "Elles ne prennent pas soin de leurs enfants.", negativeEn: "They do not take care of their children." }
        ]
      }
    ];

    const apprendreRows = [
      { pronoun: "j’", form: "apprends", full: "j’apprends", en: "I learn / teach", example: "J’apprends le français.", exampleEn: "I am learning French.", negative: "Je n’apprends pas le français.", negativeEn: "I am not learning French.", question: "Qu’est-ce que j’apprends ?" },
      { pronoun: "tu", form: "apprends", full: "tu apprends", en: "you learn / teach", example: "Tu apprends à cuisiner.", exampleEn: "You are learning to cook.", negative: "Tu n’apprends pas à cuisiner.", negativeEn: "You are not learning to cook.", question: "Qu’apprends-tu à faire ?" },
      { pronoun: "il", form: "apprend", full: "il apprend", en: "he learns / teaches", example: "Il apprend cette chanson à son fils.", exampleEn: "He is teaching this song to his son.", negative: "Il n’apprend pas cette chanson à son fils.", negativeEn: "He is not teaching this song to his son.", question: "Quelle chanson apprend-il à son fils ?" },
      { pronoun: "elle", form: "apprend", full: "elle apprend", en: "she learns / teaches", example: "Elle apprend à sa fille à nager.", exampleEn: "She is teaching her daughter to swim.", negative: "Elle n’apprend pas à sa fille à nager.", negativeEn: "She is not teaching her daughter to swim.", question: "À qui apprend-elle à nager ?" },
      { pronoun: "nous", form: "apprenons", full: "nous apprenons", en: "we learn / teach", example: "Nous apprenons les verbes irréguliers.", exampleEn: "We are learning irregular verbs.", negative: "Nous n’apprenons pas les verbes irréguliers.", negativeEn: "We are not learning irregular verbs.", question: "Quels verbes apprenons-nous ?" },
      { pronoun: "vous", form: "apprenez", full: "vous apprenez", en: "you learn / teach", example: "Vous apprenez les nombres aux enfants.", exampleEn: "You are teaching numbers to the children.", negative: "Vous n’apprenez pas les nombres aux enfants.", negativeEn: "You are not teaching numbers to the children.", question: "Qu’apprenez-vous aux enfants ?" },
      { pronoun: "ils", form: "apprennent", full: "ils apprennent", en: "they learn / teach", example: "Ils apprennent à leurs enfants à lire.", exampleEn: "They are teaching their children to read.", negative: "Ils n’apprennent pas à leurs enfants à lire.", negativeEn: "They are not teaching their children to read.", question: "À qui apprennent-ils à lire ?" },
      { pronoun: "elles", form: "apprennent", full: "elles apprennent", en: "they learn / teach", example: "Elles apprennent à conduire.", exampleEn: "They are learning to drive.", negative: "Elles n’apprennent pas à conduire.", negativeEn: "They are not learning to drive.", question: "Qu’apprennent-elles à faire ?" }
    ];

    const habiterRows = [
      { pronoun: "j’", form: "habite", full: "j’habite", en: "I live", example: "J’habite en Californie.", exampleEn: "I live in California.", negative: "Je n’habite pas en Californie.", negativeEn: "I do not live in California." },
      { pronoun: "tu", form: "habites", full: "tu habites", en: "you live", example: "Tu habites ici.", exampleEn: "You live here.", negative: "Tu n’habites pas ici.", negativeEn: "You do not live here." },
      { pronoun: "il", form: "habite", full: "il habite", en: "he lives", example: "Il habite à New York.", exampleEn: "He lives in New York.", negative: "Il n’habite pas à New York.", negativeEn: "He does not live in New York." },
      { pronoun: "elle", form: "habite", full: "elle habite", en: "she lives", example: "Elle habite près d’ici.", exampleEn: "She lives near here.", negative: "Elle n’habite pas près d’ici.", negativeEn: "She does not live near here." },
      { pronoun: "nous", form: "habitons", full: "nous habitons", en: "we live", example: "Nous habitons ensemble.", exampleEn: "We live together.", negative: "Nous n’habitons pas ensemble.", negativeEn: "We do not live together." },
      { pronoun: "vous", form: "habitez", full: "vous habitez", en: "you live", example: "Vous habitez ici.", exampleEn: "You live here.", negative: "Vous n’habitez pas ici.", negativeEn: "You do not live here.", question: "Où habitez-vous ?" },
      { pronoun: "ils", form: "habitent", full: "ils habitent", en: "they live", example: "Ils habitent dans cette rue.", exampleEn: "They live on this street.", negative: "Ils n’habitent pas dans cette rue.", negativeEn: "They do not live on this street." },
      { pronoun: "elles", form: "habitent", full: "elles habitent", en: "they live", example: "Elles habitent à côté.", exampleEn: "They live nearby.", negative: "Elles n’habitent pas à côté.", negativeEn: "They do not live nearby." }
    ];

    const faireRows = [
      { pronoun: "je", form: "fais", full: "je fais", en: "I do / I make", example: "Je fais un gâteau.", exampleEn: "I am making a cake.", negative: "Je ne fais pas de gâteau.", negativeEn: "I am not making a cake." },
      { pronoun: "tu", form: "fais", full: "tu fais", en: "you do / you make", example: "Tu fais tes devoirs.", exampleEn: "You are doing your homework.", negative: "Tu ne fais pas tes devoirs.", negativeEn: "You are not doing your homework.", question: "Que fais-tu ?" },
      { pronoun: "il", form: "fait", full: "il fait", en: "he does / he makes", example: "Il fait un dessin.", exampleEn: "He is making a drawing.", negative: "Il ne fait pas de dessin.", negativeEn: "He is not making a drawing.", question: "Que fait-il ?" },
      { pronoun: "elle", form: "fait", full: "elle fait", en: "she does / she makes", example: "Elle fait une liste.", exampleEn: "She is making a list.", negative: "Elle ne fait pas de liste.", negativeEn: "She is not making a list." },
      { pronoun: "nous", form: "faisons", full: "nous faisons", en: "we do / we make", example: "Nous faisons un projet.", exampleEn: "We are doing a project.", negative: "Nous ne faisons pas de projet.", negativeEn: "We are not doing a project.", question: "Que faisons-nous ?" },
      { pronoun: "vous", form: "faites", full: "vous faites", en: "you do / you make", example: "Vous faites un exercice.", exampleEn: "You are doing an exercise.", negative: "Vous ne faites pas d’exercice.", negativeEn: "You are not doing an exercise.", question: "Quel exercice faites-vous ?" },
      { pronoun: "ils", form: "font", full: "ils font", en: "they do / they make", example: "Ils font un travail difficile.", exampleEn: "They are doing difficult work.", negative: "Ils ne font pas de travail difficile.", negativeEn: "They are not doing difficult work." },
      { pronoun: "elles", form: "font", full: "elles font", en: "they do / they make", example: "Elles font une vidéo.", exampleEn: "They are making a video.", negative: "Elles ne font pas de vidéo.", negativeEn: "They are not making a video." }
    ];

    const devoirRows = [
      {
        pronoun: "je",
        form: "dois",
        full: "je dois",
        en: "I must / have to / owe",
        examples: [
          { id: "obligation", meaning: "obligation", fr: "Je dois partir tôt.", en: "I have to leave early.", negative: "Je ne dois pas partir tôt.", negativeEn: "I must not leave early.", question: "Dois-je partir tôt ?" },
          { id: "owe", meaning: "owe", fr: "Je dois dix euros à Paul.", en: "I owe Paul ten euros.", negative: "Je ne dois pas dix euros à Paul.", negativeEn: "I do not owe Paul ten euros.", question: "Combien est-ce que je dois à Paul ?" }
        ]
      },
      { pronoun: "tu", form: "dois", full: "tu dois", en: "you must / have to / owe", example: "Tu dois finir tes devoirs.", exampleEn: "You have to finish your homework.", negative: "Tu ne dois pas finir tes devoirs maintenant.", negativeEn: "You must not finish your homework now.", question: "Dois-tu finir tes devoirs maintenant ?" },
      { pronoun: "il", form: "doit", full: "il doit", en: "he must / has to / owes", example: "Il doit appeler sa mère.", exampleEn: "He has to call his mother.", negative: "Il ne doit pas appeler sa mère ce soir.", negativeEn: "He must not call his mother tonight.", question: "Doit-il appeler sa mère ce soir ?" },
      { pronoun: "elle", form: "doit", full: "elle doit", en: "she must / has to / owes", example: "Elle doit prendre le train.", exampleEn: "She has to take the train.", negative: "Elle ne doit pas prendre le train.", negativeEn: "She must not take the train.", question: "Quel train doit-elle prendre ?" },
      { pronoun: "nous", form: "devons", full: "nous devons", en: "we must / have to / owe", example: "Nous devons réserver une table.", exampleEn: "We have to reserve a table.", negative: "Nous ne devons pas réserver de table.", negativeEn: "We must not reserve a table.", question: "Devons-nous réserver une table ?" },
      { pronoun: "vous", form: "devez", full: "vous devez", en: "you must / have to / owe", example: "Vous devez remplir ce formulaire.", exampleEn: "You have to fill out this form.", negative: "Vous ne devez pas remplir ce formulaire.", negativeEn: "You must not fill out this form.", question: "Devez-vous remplir ce formulaire ?" },
      { pronoun: "ils", form: "doivent", full: "ils doivent", en: "they must / have to / owe", example: "Ils doivent travailler demain.", exampleEn: "They have to work tomorrow.", negative: "Ils ne doivent pas travailler demain.", negativeEn: "They must not work tomorrow.", question: "Doivent-ils travailler demain ?" },
      { pronoun: "elles", form: "doivent", full: "elles doivent", en: "they must / have to / owe", example: "Elles doivent étudier ce soir.", exampleEn: "They have to study tonight.", negative: "Elles ne doivent pas étudier ce soir.", negativeEn: "They must not study tonight.", question: "Que doivent-elles étudier ce soir ?" }
    ];

    const pouvoirRows = [
      {
        pronoun: "je",
        form: "peux",
        full: "je peux",
        en: "I can / may",
        examples: [
          { id: "ability", meaning: "ability", fr: "Je peux venir demain.", en: "I can come tomorrow.", negative: "Je ne peux pas venir demain.", negativeEn: "I cannot come tomorrow.", question: "Puis-je venir demain ?" },
          { id: "polite-offer", meaning: "polite offer", fr: "Je peux vous aider.", en: "I can help you.", negative: "Je ne peux pas vous aider.", negativeEn: "I cannot help you.", question: "Puis-je vous aider ?" }
        ]
      },
      { pronoun: "tu", form: "peux", full: "tu peux", en: "you can / may", example: "Tu peux ouvrir la fenêtre.", exampleEn: "You can open the window.", negative: "Tu ne peux pas ouvrir la fenêtre.", negativeEn: "You cannot open the window.", question: "Peux-tu ouvrir la fenêtre ?" },
      { pronoun: "il", form: "peut", full: "il peut", en: "he can / may", example: "Il peut entrer maintenant.", exampleEn: "He can come in now.", negative: "Il ne peut pas entrer maintenant.", negativeEn: "He cannot come in now.", question: "Peut-il entrer maintenant ?" },
      { pronoun: "elle", form: "peut", full: "elle peut", en: "she can / may", example: "Elle peut finir ce soir.", exampleEn: "She can finish tonight.", negative: "Elle ne peut pas finir ce soir.", negativeEn: "She cannot finish tonight.", question: "Peut-elle finir ce soir ?" },
      { pronoun: "nous", form: "pouvons", full: "nous pouvons", en: "we can / may", example: "Nous pouvons réserver une table.", exampleEn: "We can reserve a table.", negative: "Nous ne pouvons pas réserver de table.", negativeEn: "We cannot reserve a table.", question: "Pouvons-nous réserver une table ?" },
      { pronoun: "vous", form: "pouvez", full: "vous pouvez", en: "you can / may", example: "Vous pouvez répéter cette phrase.", exampleEn: "You can repeat this sentence.", negative: "Vous ne pouvez pas répéter cette phrase.", negativeEn: "You cannot repeat this sentence.", question: "Pouvez-vous répéter cette phrase ?" },
      { pronoun: "ils", form: "peuvent", full: "ils peuvent", en: "they can / may", example: "Ils peuvent nous aider.", exampleEn: "They can help us.", negative: "Ils ne peuvent pas nous aider.", negativeEn: "They cannot help us.", question: "Peuvent-ils nous aider ?" },
      { pronoun: "elles", form: "peuvent", full: "elles peuvent", en: "they can / may", example: "Elles peuvent venir samedi.", exampleEn: "They can come on Saturday.", negative: "Elles ne peuvent pas venir samedi.", negativeEn: "They cannot come on Saturday.", question: "Peuvent-elles venir samedi ?" }
    ];

    const vouloirRows = [
      { pronoun: "je", form: "veux", full: "je veux", en: "I want", example: "Je veux apprendre le français.", exampleEn: "I want to learn French.", negative: "Je ne veux pas apprendre le français.", negativeEn: "I do not want to learn French.", question: "Qu’est-ce que je veux apprendre ?" },
      { pronoun: "tu", form: "veux", full: "tu veux", en: "you want", example: "Tu veux un café.", exampleEn: "You want a coffee.", negative: "Tu ne veux pas de café.", negativeEn: "You do not want coffee.", question: "Veux-tu un café ?" },
      { pronoun: "il", form: "veut", full: "il veut", en: "he wants", example: "Il veut partir tôt.", exampleEn: "He wants to leave early.", negative: "Il ne veut pas partir tôt.", negativeEn: "He does not want to leave early.", question: "Veut-il partir tôt ?" },
      { pronoun: "elle", form: "veut", full: "elle veut", en: "she wants", example: "Elle veut parler à Marie.", exampleEn: "She wants to talk to Marie.", negative: "Elle ne veut pas parler à Marie.", negativeEn: "She does not want to talk to Marie.", question: "À qui veut-elle parler ?" },
      { pronoun: "nous", form: "voulons", full: "nous voulons", en: "we want", example: "Nous voulons visiter le musée.", exampleEn: "We want to visit the museum.", negative: "Nous ne voulons pas visiter le musée.", negativeEn: "We do not want to visit the museum.", question: "Voulons-nous visiter le musée ?" },
      { pronoun: "vous", form: "voulez", full: "vous voulez", en: "you want", example: "Vous voulez une table près de la fenêtre.", exampleEn: "You want a table near the window.", negative: "Vous ne voulez pas de table près de la fenêtre.", negativeEn: "You do not want a table near the window.", question: "Voulez-vous une table près de la fenêtre ?" },
      { pronoun: "ils", form: "veulent", full: "ils veulent", en: "they want", example: "Ils veulent rester ici.", exampleEn: "They want to stay here.", negative: "Ils ne veulent pas rester ici.", negativeEn: "They do not want to stay here.", question: "Veulent-ils rester ici ?" },
      { pronoun: "elles", form: "veulent", full: "elles veulent", en: "they want", example: "Elles veulent acheter des billets.", exampleEn: "They want to buy tickets.", negative: "Elles ne veulent pas acheter de billets.", negativeEn: "They do not want to buy tickets.", question: "Que veulent-elles acheter ?" }
    ];

    const savoirRows = [
      {
        pronoun: "je",
        form: "sais",
        full: "je sais",
        en: "I know",
        examples: [
          { id: "know-the-answer", meaning: "know the answer", fr: "Je sais la réponse.", en: "I know the answer.", negative: "Je ne sais pas la réponse.", negativeEn: "I do not know the answer.", question: "Est-ce que je sais la réponse ?" },
          { id: "don-t-know", meaning: "don’t know", fr: "Je ne sais pas où il habite.", en: "I do not know where he lives.", negative: "Je ne sais toujours pas où il habite.", negativeEn: "I still do not know where he lives.", question: "Sais-tu où il habite ?" }
        ]
      },
      {
        pronoun: "tu",
        form: "sais",
        full: "tu sais",
        en: "you know",
        examples: [
          { id: "savoir-que", meaning: "savoir + que", fr: "Tu sais que le train part à huit heures.", en: "You know that the train leaves at eight.", negative: "Tu ne sais pas si le train part à huit heures.", negativeEn: "You do not know whether the train leaves at eight.", question: "Sais-tu que le train part à huit heures ?" },
          { id: "know-how-to", meaning: "know how to", fr: "Tu sais nager.", en: "You know how to swim.", negative: "Tu ne sais pas nager.", negativeEn: "You do not know how to swim.", question: "Sais-tu nager ?" }
        ]
      },
      { pronoun: "il", form: "sait", full: "il sait", en: "he knows", example: "Il sait conduire.", exampleEn: "He knows how to drive.", negative: "Il ne sait pas conduire.", negativeEn: "He does not know how to drive.", question: "Sait-il conduire ?" },
      { pronoun: "elle", form: "sait", full: "elle sait", en: "she knows", example: "Elle sait que le magasin ferme tôt.", exampleEn: "She knows that the store closes early.", negative: "Elle ne sait pas si le magasin ferme tôt.", negativeEn: "She does not know whether the store closes early.", question: "Sait-elle que le magasin ferme tôt ?" },
      { pronoun: "nous", form: "savons", full: "nous savons", en: "we know", example: "Nous savons parler français.", exampleEn: "We know how to speak French.", negative: "Nous ne savons pas parler français.", negativeEn: "We do not know how to speak French.", question: "Savons-nous parler français ?" },
      { pronoun: "vous", form: "savez", full: "vous savez", en: "you know", example: "Vous savez utiliser cette application.", exampleEn: "You know how to use this app.", negative: "Vous ne savez pas utiliser cette application.", negativeEn: "You do not know how to use this app.", question: "Savez-vous utiliser cette application ?" },
      { pronoun: "ils", form: "savent", full: "ils savent", en: "they know", example: "Ils savent que le cours commence demain.", exampleEn: "They know that class starts tomorrow.", negative: "Ils ne savent pas si le cours commence demain.", negativeEn: "They do not know whether class starts tomorrow.", question: "Savent-ils que le cours commence demain ?" },
      { pronoun: "elles", form: "savent", full: "elles savent", en: "they know", example: "Elles savent jouer du piano.", exampleEn: "They know how to play piano.", negative: "Elles ne savent pas jouer du piano.", negativeEn: "They do not know how to play piano.", question: "Savent-elles jouer du piano ?" }
    ];

    const connaitreRows = [
      { pronoun: "je", form: "connais", full: "je connais", en: "I know / am familiar with", example: "Je connais Marie.", exampleEn: "I know Marie.", negative: "Je ne connais pas Marie.", negativeEn: "I do not know Marie.", question: "Est-ce que je connais Marie ?" },
      { pronoun: "tu", form: "connais", full: "tu connais", en: "you know / are familiar with", example: "Tu connais ce quartier.", exampleEn: "You know this neighborhood.", negative: "Tu ne connais pas ce quartier.", negativeEn: "You do not know this neighborhood.", question: "Connais-tu ce quartier ?" },
      { pronoun: "il", form: "connaît", full: "il connaît", en: "he knows / is familiar with", example: "Il connaît bien Paris.", exampleEn: "He knows Paris well.", negative: "Il ne connaît pas bien Paris.", negativeEn: "He does not know Paris well.", question: "Connaît-il bien Paris ?" },
      { pronoun: "elle", form: "connaît", full: "elle connaît", en: "she knows / is familiar with", example: "Elle connaît cette chanson.", exampleEn: "She knows this song.", negative: "Elle ne connaît pas cette chanson.", negativeEn: "She does not know this song.", question: "Quelle chanson connaît-elle ?" },
      { pronoun: "nous", form: "connaissons", full: "nous connaissons", en: "we know / are familiar with", example: "Nous connaissons un bon restaurant.", exampleEn: "We know a good restaurant.", negative: "Nous ne connaissons pas de bon restaurant.", negativeEn: "We do not know a good restaurant.", question: "Connaissons-nous un bon restaurant ?" },
      { pronoun: "vous", form: "connaissez", full: "vous connaissez", en: "you know / are familiar with", example: "Vous connaissez la règle.", exampleEn: "You know the rule.", negative: "Vous ne connaissez pas la règle.", negativeEn: "You do not know the rule.", question: "Connaissez-vous la règle ?" },
      { pronoun: "ils", form: "connaissent", full: "ils connaissent", en: "they know / are familiar with", example: "Ils connaissent le professeur.", exampleEn: "They know the teacher.", negative: "Ils ne connaissent pas le professeur.", negativeEn: "They do not know the teacher.", question: "Qui connaissent-ils ?" },
      { pronoun: "elles", form: "connaissent", full: "elles connaissent", en: "they know / are familiar with", example: "Elles connaissent cette adresse.", exampleEn: "They know this address.", negative: "Elles ne connaissent pas cette adresse.", negativeEn: "They do not know this address.", question: "Connaissent-elles cette adresse ?" }
    ];

    const faireExpressionRows = [
      {
        expression: "faire un footing",
        id: "to-go-for-a-jog", meaning: "to go for a jog",
        note: "After negation, un becomes de.",
        example: "Je fais un footing ce matin.",
        exampleEn: "I am going for a jog this morning.",
        negative: "Je ne fais pas de footing ce matin.",
        negativeEn: "I am not going for a jog this morning."
      },
      {
        expression: "faire les courses",
        id: "to-do-the-grocery-shopping", meaning: "to do the grocery shopping",
        note: "Les is definite, so it stays les after negation.",
        example: "Je fais les courses après le travail.",
        exampleEn: "I do the grocery shopping after work.",
        negative: "Je ne fais pas les courses après le travail.",
        negativeEn: "I do not do the grocery shopping after work."
      },
      {
        expression: "faire des courses",
        id: "to-run-errands-do-some-shopping", meaning: "to run errands / do some shopping",
        note: "After negation, des becomes de.",
        example: "Il fait des courses après le travail.",
        exampleEn: "He runs some errands after work.",
        negative: "Il ne fait pas de courses après le travail.",
        negativeEn: "He does not run errands after work."
      },
      {
        expression: "faire mes courses",
        id: "to-do-my-grocery-shopping", meaning: "to do my grocery shopping",
        note: "Mes is possessive, so it stays mes after negation.",
        example: "Je fais mes courses le samedi.",
        exampleEn: "I do my grocery shopping on Saturday.",
        negative: "Je ne fais pas mes courses le samedi.",
        negativeEn: "I do not do my grocery shopping on Saturday."
      },
      {
        expression: "faire de la natation",
        id: "to-go-swimming-do-swimming", meaning: "to go swimming / do swimming",
        note: "After negation, de la becomes de.",
        example: "Nous faisons de la natation.",
        exampleEn: "We go swimming.",
        negative: "Nous ne faisons pas de natation.",
        negativeEn: "We do not go swimming."
      },
      {
        expression: "faire le ménage",
        id: "to-clean-the-house", meaning: "to clean the house",
        note: "Le is definite, so it stays le after negation.",
        example: "Elle fait le ménage.",
        exampleEn: "She is cleaning the house.",
        negative: "Elle ne fait pas le ménage.",
        negativeEn: "She is not cleaning the house."
      },
      {
        expression: "faire du ski",
        id: "to-ski-go-skiing", meaning: "to ski / go skiing",
        note: "After negation, du becomes de.",
        example: "Vous faites du ski en hiver.",
        exampleEn: "You ski in winter.",
        negative: "Vous ne faites pas de ski en hiver.",
        negativeEn: "You do not ski in winter."
      },
      {
        expression: "faire des travaux",
        id: "to-do-have-renovation-work-done", meaning: "to do / have renovation work done",
        note: "Travaux is normally plural here. After negation, des becomes de.",
        example: "Nous faisons des travaux dans la cuisine.",
        exampleEn: "We are having renovation work done in the kitchen.",
        negative: "Nous ne faisons pas de travaux dans la cuisine.",
        negativeEn: "We are not having renovation work done in the kitchen."
      }
    ];

    const voirRows = [
      { pronoun: "je", form: "vois", full: "je vois", en: "I see", example: "Je vois la gare.", exampleEn: "I see the train station.", negative: "Je ne vois pas la gare.", negativeEn: "I do not see the train station." },
      { pronoun: "tu", form: "vois", full: "tu vois", en: "you see", example: "Tu vois le panneau.", exampleEn: "You see the sign.", negative: "Tu ne vois pas le panneau.", negativeEn: "You do not see the sign.", question: "Vois-tu le panneau ?" },
      { pronoun: "il", form: "voit", full: "il voit", en: "he sees", example: "Il voit ses amis.", exampleEn: "He sees his friends.", negative: "Il ne voit pas ses amis.", negativeEn: "He does not see his friends." },
      { pronoun: "elle", form: "voit", full: "elle voit", en: "she sees", example: "Elle voit un médecin.", exampleEn: "She is seeing a doctor.", negative: "Elle ne voit pas de médecin.", negativeEn: "She is not seeing a doctor." },
      { pronoun: "nous", form: "voyons", full: "nous voyons", en: "we see", example: "Nous voyons la mer.", exampleEn: "We see the sea.", negative: "Nous ne voyons pas la mer.", negativeEn: "We do not see the sea." },
      { pronoun: "vous", form: "voyez", full: "vous voyez", en: "you see", example: "Vous voyez la différence.", exampleEn: "You see the difference.", negative: "Vous ne voyez pas la différence.", negativeEn: "You do not see the difference." },
      { pronoun: "ils", form: "voient", full: "ils voient", en: "they see", example: "Ils voient le problème.", exampleEn: "They see the problem.", negative: "Ils ne voient pas le problème.", negativeEn: "They do not see the problem." },
      { pronoun: "elles", form: "voient", full: "elles voient", en: "they see", example: "Elles voient un film ce soir.", exampleEn: "They are seeing a movie tonight.", negative: "Elles ne voient pas de film ce soir.", negativeEn: "They are not seeing a movie tonight." }
    ];

    const croireRows = [
      { pronoun: "je", form: "crois", full: "je crois", ipa: "/ʒə kʁwa/", en: "I believe / think", example: "Je crois en toi.", exampleEn: "I believe in you.", negative: "Je ne crois pas en toi.", negativeEn: "I do not believe in you.", question: "En qui est-ce que je crois ?" },
      { pronoun: "tu", form: "crois", full: "tu crois", ipa: "/ty kʁwa/", en: "you believe / think", example: "Tu crois cette histoire.", exampleEn: "You believe this story.", negative: "Tu ne crois pas cette histoire.", negativeEn: "You do not believe this story.", question: "Crois-tu cette histoire ?" },
      { pronoun: "il", form: "croit", full: "il croit", ipa: "/il kʁwa/", en: "he believes / thinks", example: "Il croit que le train arrive à huit heures.", exampleEn: "He thinks the train arrives at eight o’clock.", negative: "Il ne croit pas que le train arrive à huit heures.", negativeEn: "He does not think the train arrives at eight o’clock.", question: "À quelle heure croit-il que le train arrive ?" },
      { pronoun: "elle", form: "croit", full: "elle croit", ipa: "/ɛl kʁwa/", en: "she believes / thinks", example: "Elle croit sa sœur.", exampleEn: "She believes her sister.", negative: "Elle ne croit pas sa sœur.", negativeEn: "She does not believe her sister.", question: "Qui croit-elle ?" },
      { pronoun: "nous", form: "croyons", full: "nous croyons", ipa: "/nu kʁwa.jɔ̃/", en: "we believe / think", example: "Nous croyons aux fantômes.", exampleEn: "We believe in ghosts.", negative: "Nous ne croyons pas aux fantômes.", negativeEn: "We do not believe in ghosts.", question: "Croyons-nous aux fantômes ?" },
      { pronoun: "vous", form: "croyez", full: "vous croyez", ipa: "/vu kʁwa.je/", en: "you believe / think", example: "Vous croyez en ce projet.", exampleEn: "You believe in this project.", negative: "Vous ne croyez pas en ce projet.", negativeEn: "You do not believe in this project.", question: "Croyez-vous en ce projet ?" },
      { pronoun: "ils", form: "croient", full: "ils croient", ipa: "/il kʁwa/", en: "they believe / think", example: "Ils croient cette version.", exampleEn: "They believe this version.", negative: "Ils ne croient pas cette version.", negativeEn: "They do not believe this version.", question: "Quelle version croient-ils ?" },
      { pronoun: "elles", form: "croient", full: "elles croient", ipa: "/ɛl kʁwa/", en: "they believe / think", example: "Elles croient leurs enfants.", exampleEn: "They believe their children.", negative: "Elles ne croient pas leurs enfants.", negativeEn: "They do not believe their children.", question: "Qui croient-elles ?" }
    ];

    const boireRows = [
      {
        pronoun: "je",
        form: "bois",
        full: "je bois",
        en: "I drink",
        examples: [
          { id: "drink-water-in-general", meaning: "drink water in general", fr: "Je bois de l’eau tous les jours.", en: "I drink water every day.", negative: "Je ne bois pas d’eau tous les jours.", negativeEn: "I do not drink water every day.", question: "Qu’est-ce que je bois tous les jours ?" },
          { id: "drink-one-bottle-of-water", meaning: "drink one bottle of water", fr: "Je bois une bouteille d’eau après le sport.", en: "I drink a bottle of water after sports.", negative: "Je ne bois pas de bouteille d’eau après le sport.", negativeEn: "I do not drink a bottle of water after sports.", question: "Est-ce que je bois une bouteille d’eau après le sport ?" }
        ]
      },
      { pronoun: "tu", form: "bois", full: "tu bois", en: "you drink", example: "Tu bois une bouteille d’eau après le cours.", exampleEn: "You drink a bottle of water after class.", negative: "Tu ne bois pas de bouteille d’eau après le cours.", negativeEn: "You do not drink a bottle of water after class.", question: "Bois-tu une bouteille d’eau après le cours ?" },
      { pronoun: "il", form: "boit", full: "il boit", en: "he drinks", example: "Il boit du jus d’orange.", exampleEn: "He drinks orange juice.", negative: "Il ne boit pas de jus d’orange.", negativeEn: "He does not drink orange juice.", question: "Que boit-il ?" },
      { pronoun: "elle", form: "boit", full: "elle boit", en: "she drinks", example: "Elle boit du thé vert.", exampleEn: "She drinks green tea.", negative: "Elle ne boit pas de thé vert.", negativeEn: "She does not drink green tea.", question: "Quel thé boit-elle ?" },
      { pronoun: "nous", form: "buvons", full: "nous buvons", en: "we drink", example: "Nous buvons de l’eau pendant le repas.", exampleEn: "We drink water during the meal.", negative: "Nous ne buvons pas d’eau pendant le repas.", negativeEn: "We do not drink water during the meal.", question: "Quand buvons-nous de l’eau ?" },
      { pronoun: "vous", form: "buvez", full: "vous buvez", en: "you drink", example: "Vous buvez une bouteille de vin rouge.", exampleEn: "You drink a bottle of red wine.", negative: "Vous ne buvez pas de bouteille de vin rouge.", negativeEn: "You do not drink a bottle of red wine.", question: "Que buvez-vous ?" },
      { pronoun: "ils", form: "boivent", full: "ils boivent", en: "they drink", example: "Ils boivent de la bière au café.", exampleEn: "They drink beer at the café.", negative: "Ils ne boivent pas de bière au café.", negativeEn: "They do not drink beer at the café.", question: "Où boivent-ils de la bière ?" },
      { pronoun: "elles", form: "boivent", full: "elles boivent", en: "they drink", example: "Elles boivent du chocolat chaud.", exampleEn: "They drink hot chocolate.", negative: "Elles ne boivent pas de chocolat chaud.", negativeEn: "They do not drink hot chocolate.", question: "Que boivent-elles ?" }
    ];

    const direRows = [
      {
        pronoun: "je",
        form: "dis",
        full: "je dis",
        en: "I say / tell",
        examples: [
          { id: "dire-quelque-chose-a-quelqu-un", meaning: "dire quelque chose à quelqu’un", fr: "Je dis la vérité à Marie.", en: "I tell Marie the truth.", negative: "Je ne dis pas la vérité à Marie.", negativeEn: "I do not tell Marie the truth.", question: "Qu’est-ce que je dis à Marie ?" },
          { id: "say-hello-to-someone", meaning: "say hello to someone", fr: "Je dis bonjour à mon voisin.", en: "I say hello to my neighbor.", negative: "Je ne dis pas bonjour à mon voisin.", negativeEn: "I do not say hello to my neighbor.", question: "À qui est-ce que je dis bonjour ?" }
        ]
      },
      { pronoun: "tu", form: "dis", full: "tu dis", en: "you say / tell", example: "Tu dis merci au professeur.", exampleEn: "You say thank you to the teacher.", negative: "Tu ne dis pas merci au professeur.", negativeEn: "You do not say thank you to the teacher.", question: "Dis-tu merci au professeur ?" },
      { pronoun: "il", form: "dit", full: "il dit", en: "he says / tells", example: "Il dit que le train arrive bientôt.", exampleEn: "He says that the train is arriving soon.", negative: "Il ne dit pas que le train arrive bientôt.", negativeEn: "He does not say that the train is arriving soon.", question: "Que dit-il ?" },
      { pronoun: "elle", form: "dit", full: "elle dit", en: "she says / tells", example: "Elle dit son nom à la réceptionniste.", exampleEn: "She tells the receptionist her name.", negative: "Elle ne dit pas son nom à la réceptionniste.", negativeEn: "She does not tell the receptionist her name.", question: "À qui dit-elle son nom ?" },
      { pronoun: "nous", form: "disons", full: "nous disons", en: "we say / tell", example: "Nous disons la réponse au professeur.", exampleEn: "We tell the teacher the answer.", negative: "Nous ne disons pas la réponse au professeur.", negativeEn: "We do not tell the teacher the answer.", question: "Que disons-nous au professeur ?" },
      { pronoun: "vous", form: "dites", full: "vous dites", en: "you say / tell", example: "Vous dites votre adresse au chauffeur.", exampleEn: "You tell the driver your address.", negative: "Vous ne dites pas votre adresse au chauffeur.", negativeEn: "You do not tell the driver your address.", question: "Dites-vous votre adresse au chauffeur ?" },
      { pronoun: "ils", form: "disent", full: "ils disent", en: "they say / tell", example: "Ils disent la nouvelle à leurs amis.", exampleEn: "They tell their friends the news.", negative: "Ils ne disent pas la nouvelle à leurs amis.", negativeEn: "They do not tell their friends the news.", question: "À qui disent-ils la nouvelle ?" },
      { pronoun: "elles", form: "disent", full: "elles disent", en: "they say / tell", example: "Elles disent qu’elles arrivent demain.", exampleEn: "They say that they are arriving tomorrow.", negative: "Elles ne disent pas qu’elles arrivent demain.", negativeEn: "They do not say that they are arriving tomorrow.", question: "Que disent-elles ?" }
    ];

    const offrirRows = [
      { pronoun: "j’", form: "offre", full: "j’offre", en: "I offer / give", example: "J’offre un cadeau à ma mère.", exampleEn: "I give my mother a gift.", negative: "Je n’offre pas de cadeau à ma mère.", negativeEn: "I do not give my mother a gift.", question: "Qu’est-ce que j’offre à ma mère ?" },
      { pronoun: "tu", form: "offres", full: "tu offres", en: "you offer / give", example: "Tu offres des fleurs à ton amie.", exampleEn: "You give flowers to your friend.", negative: "Tu n’offres pas de fleurs à ton amie.", negativeEn: "You do not give flowers to your friend.", question: "À qui offres-tu des fleurs ?" },
      { pronoun: "il", form: "offre", full: "il offre", en: "he offers", example: "Il offre son aide.", exampleEn: "He offers his help.", negative: "Il n’offre pas son aide.", negativeEn: "He does not offer his help.", question: "Offre-t-il son aide ?" },
      { pronoun: "elle", form: "offre", full: "elle offre", en: "she offers / gives", example: "Elle offre un café à Paul.", exampleEn: "She buys Paul a coffee.", negative: "Elle n’offre pas de café à Paul.", negativeEn: "She does not buy Paul a coffee.", question: "Qu’offre-t-elle à Paul ?" },
      { pronoun: "nous", form: "offrons", full: "nous offrons", en: "we offer / treat", example: "Nous offrons le dîner.", exampleEn: "We are treating dinner.", negative: "Nous n’offrons pas le dîner.", negativeEn: "We are not treating dinner.", question: "Offrons-nous le dîner ?" },
      { pronoun: "vous", form: "offrez", full: "vous offrez", en: "you offer / give", example: "Vous offrez une place à Julie.", exampleEn: "You give Julie a seat.", negative: "Vous n’offrez pas de place à Julie.", negativeEn: "You do not give Julie a seat.", question: "Offrez-vous une place à Julie ?" },
      { pronoun: "ils", form: "offrent", full: "ils offrent", en: "they offer / give", example: "Ils offrent des billets.", exampleEn: "They give tickets.", negative: "Ils n’offrent pas de billets.", negativeEn: "They do not give tickets.", question: "Combien de billets offrent-ils ?" },
      { pronoun: "elles", form: "offrent", full: "elles offrent", en: "they offer", example: "Elles offrent leur soutien.", exampleEn: "They offer their support.", negative: "Elles n’offrent pas leur soutien.", negativeEn: "They do not offer their support.", question: "Offrent-elles leur soutien ?" }
    ];

    const ouvrirRows = [
      { pronoun: "j’", form: "ouvre", full: "j’ouvre", en: "I open", example: "J’ouvre la porte.", exampleEn: "I open the door.", negative: "Je n’ouvre pas la porte.", negativeEn: "I do not open the door.", question: "Quelle porte est-ce que j’ouvre ?" },
      { pronoun: "tu", form: "ouvres", full: "tu ouvres", en: "you open", example: "Tu ouvres la fenêtre.", exampleEn: "You open the window.", negative: "Tu n’ouvres pas la fenêtre.", negativeEn: "You do not open the window.", question: "Ouvres-tu la fenêtre ?" },
      { pronoun: "il", form: "ouvre", full: "il ouvre", en: "he opens", example: "Il ouvre son livre.", exampleEn: "He opens his book.", negative: "Il n’ouvre pas son livre.", negativeEn: "He does not open his book.", question: "Quel livre ouvre-t-il ?" },
      { pronoun: "elle", form: "ouvre", full: "elle ouvre", en: "she opens", example: "Elle ouvre un compte bancaire.", exampleEn: "She opens a bank account.", negative: "Elle n’ouvre pas de compte bancaire.", negativeEn: "She does not open a bank account.", question: "Ouvre-t-elle un compte bancaire ?" },
      { pronoun: "nous", form: "ouvrons", full: "nous ouvrons", en: "we open", example: "Nous ouvrons le magasin à neuf heures.", exampleEn: "We open the store at nine o’clock.", negative: "Nous n’ouvrons pas le magasin à neuf heures.", negativeEn: "We do not open the store at nine o’clock.", question: "À quelle heure ouvrons-nous le magasin ?" },
      { pronoun: "vous", form: "ouvrez", full: "vous ouvrez", en: "you open", example: "Vous ouvrez le document.", exampleEn: "You open the document.", negative: "Vous n’ouvrez pas le document.", negativeEn: "You do not open the document.", question: "Ouvrez-vous le document ?" },
      { pronoun: "ils", form: "ouvrent", full: "ils ouvrent", en: "they open", example: "Ils ouvrent les cadeaux.", exampleEn: "They open the gifts.", negative: "Ils n’ouvrent pas les cadeaux.", negativeEn: "They do not open the gifts.", question: "Quand ouvrent-ils les cadeaux ?" },
      { pronoun: "elles", form: "ouvrent", full: "elles ouvrent", en: "they open", example: "Elles ouvrent la réunion.", exampleEn: "They open the meeting.", negative: "Elles n’ouvrent pas la réunion.", negativeEn: "They do not open the meeting.", question: "Ouvrent-elles la réunion ?" }
    ];

    const eteindreRows = [
      { pronoun: "j’", form: "éteins", full: "j’éteins", ipa: "/ʒe.tɛ̃/", en: "I turn off / extinguish", example: "J’éteins la lumière avant de sortir.", exampleEn: "I turn off the light before leaving.", negative: "Je n’éteins pas la lumière avant de sortir.", negativeEn: "I do not turn off the light before leaving.", question: "Qu’est-ce que j’éteins avant de sortir ?" },
      { pronoun: "tu", form: "éteins", full: "tu éteins", ipa: "/ty e.tɛ̃/", en: "you turn off / extinguish", example: "Tu éteins ton téléphone pendant le film.", exampleEn: "You turn off your phone during the movie.", negative: "Tu n’éteins pas ton téléphone pendant le film.", negativeEn: "You do not turn off your phone during the movie.", question: "Éteins-tu ton téléphone pendant le film ?" },
      { pronoun: "il", form: "éteint", full: "il éteint", ipa: "/il e.tɛ̃/", en: "he turns off / extinguishes", example: "Il éteint la télévision à minuit.", exampleEn: "He turns off the television at midnight.", negative: "Il n’éteint pas la télévision à minuit.", negativeEn: "He does not turn off the television at midnight.", question: "Quand éteint-il la télévision ?" },
      { pronoun: "elle", form: "éteint", full: "elle éteint", ipa: "/ɛl e.tɛ̃/", en: "she turns off / extinguishes", example: "Elle éteint son ordinateur après le travail.", exampleEn: "She turns off her computer after work.", negative: "Elle n’éteint pas son ordinateur après le travail.", negativeEn: "She does not turn off her computer after work.", question: "Éteint-elle son ordinateur après le travail ?" },
      { pronoun: "nous", form: "éteignons", full: "nous éteignons", ipa: "/nu.ze.tɛ.ɲɔ̃/", en: "we turn off / extinguish", example: "Nous éteignons les lumières à dix heures.", exampleEn: "We turn off the lights at ten o’clock.", negative: "Nous n’éteignons pas les lumières à dix heures.", negativeEn: "We do not turn off the lights at ten o’clock.", question: "À quelle heure éteignons-nous les lumières ?" },
      { pronoun: "vous", form: "éteignez", full: "vous éteignez", ipa: "/vu.ze.tɛ.ɲe/", en: "you turn off / extinguish", example: "Vous éteignez le chauffage au printemps.", exampleEn: "You turn off the heating in spring.", negative: "Vous n’éteignez pas le chauffage au printemps.", negativeEn: "You do not turn off the heating in spring.", question: "Est-ce que vous éteignez le chauffage au printemps ?" },
      { pronoun: "ils", form: "éteignent", full: "ils éteignent", ipa: "/il.ze.tɛɲ/", en: "they turn off / extinguish", example: "Ils éteignent les bougies après le dîner.", exampleEn: "They put out the candles after dinner.", negative: "Ils n’éteignent pas les bougies après le dîner.", negativeEn: "They do not put out the candles after dinner.", question: "Quand éteignent-ils les bougies ?" },
      { pronoun: "elles", form: "éteignent", full: "elles éteignent", ipa: "/ɛl.ze.tɛɲ/", en: "they turn off / extinguish", example: "Elles éteignent le feu avec de l’eau.", exampleEn: "They put out the fire with water.", negative: "Elles n’éteignent pas le feu avec de l’eau.", negativeEn: "They do not put out the fire with water.", question: "Comment éteignent-elles le feu ?" }
    ];

    const ecrireRows = [
      { pronoun: "j’", form: "écris", full: "j’écris", en: "I write", example: "J’écris un message.", exampleEn: "I am writing a message.", negative: "Je n’écris pas de message.", negativeEn: "I am not writing a message." },
      { pronoun: "tu", form: "écris", full: "tu écris", en: "you write", example: "Tu écris ton nom ici.", exampleEn: "You write your name here.", negative: "Tu n’écris pas ton nom ici.", negativeEn: "You do not write your name here." },
      { pronoun: "il", form: "écrit", full: "il écrit", en: "he writes", example: "Il écrit une lettre.", exampleEn: "He is writing a letter.", negative: "Il n’écrit pas de lettre.", negativeEn: "He is not writing a letter." },
      { pronoun: "elle", form: "écrit", full: "elle écrit", en: "she writes", example: "Elle écrit dans son cahier.", exampleEn: "She writes in her notebook.", negative: "Elle n’écrit pas dans son cahier.", negativeEn: "She does not write in her notebook." },
      { pronoun: "nous", form: "écrivons", full: "nous écrivons", en: "we write", example: "Nous écrivons au professeur.", exampleEn: "We are writing to the teacher.", negative: "Nous n’écrivons pas au professeur.", negativeEn: "We are not writing to the teacher." },
      { pronoun: "vous", form: "écrivez", full: "vous écrivez", en: "you write", example: "Vous écrivez l’adresse.", exampleEn: "You write the address.", negative: "Vous n’écrivez pas l’adresse.", negativeEn: "You do not write the address." },
      { pronoun: "ils", form: "écrivent", full: "ils écrivent", en: "they write", example: "Ils écrivent des phrases.", exampleEn: "They are writing sentences.", negative: "Ils n’écrivent pas de phrases.", negativeEn: "They are not writing sentences." },
      { pronoun: "elles", form: "écrivent", full: "elles écrivent", en: "they write", example: "Elles écrivent souvent.", exampleEn: "They write often.", negative: "Elles n’écrivent pas souvent.", negativeEn: "They do not write often." }
    ];

    const lireRows = [
      { pronoun: "je", form: "lis", full: "je lis", en: "I read", example: "Je lis un livre.", exampleEn: "I am reading a book.", negative: "Je ne lis pas de livre.", negativeEn: "I am not reading a book." },
      { pronoun: "tu", form: "lis", full: "tu lis", en: "you read", example: "Tu lis le menu.", exampleEn: "You are reading the menu.", negative: "Tu ne lis pas le menu.", negativeEn: "You are not reading the menu.", question: "Lis-tu le menu ?" },
      { pronoun: "il", form: "lit", full: "il lit", en: "he reads", example: "Il lit le journal.", exampleEn: "He reads the newspaper.", negative: "Il ne lit pas le journal.", negativeEn: "He does not read the newspaper." },
      { pronoun: "elle", form: "lit", full: "elle lit", en: "she reads", example: "Elle lit une histoire.", exampleEn: "She is reading a story.", negative: "Elle ne lit pas d’histoire.", negativeEn: "She is not reading a story." },
      { pronoun: "nous", form: "lisons", full: "nous lisons", en: "we read", example: "Nous lisons en français.", exampleEn: "We read in French.", negative: "Nous ne lisons pas en français.", negativeEn: "We do not read in French." },
      { pronoun: "vous", form: "lisez", full: "vous lisez", en: "you read", example: "Vous lisez la consigne.", exampleEn: "You read the instruction.", negative: "Vous ne lisez pas la consigne.", negativeEn: "You do not read the instruction." },
      { pronoun: "ils", form: "lisent", full: "ils lisent", en: "they read", example: "Ils lisent ensemble.", exampleEn: "They read together.", negative: "Ils ne lisent pas ensemble.", negativeEn: "They do not read together." },
      { pronoun: "elles", form: "lisent", full: "elles lisent", en: "they read", example: "Elles lisent des romans.", exampleEn: "They read novels.", negative: "Elles ne lisent pas de romans.", negativeEn: "They do not read novels." }
    ];

    const partirRows = [
      { pronoun: "je", form: "pars", full: "je pars", en: "I leave", example: "Je pars demain matin.", exampleEn: "I leave tomorrow morning.", negative: "Je ne pars pas demain matin.", negativeEn: "I am not leaving tomorrow morning." },
      { pronoun: "tu", form: "pars", full: "tu pars", en: "you leave", example: "Tu pars à huit heures.", exampleEn: "You are leaving at eight o’clock.", negative: "Tu ne pars pas à huit heures.", negativeEn: "You are not leaving at eight o’clock.", question: "À quelle heure pars-tu ?" },
      { pronoun: "il", form: "part", full: "il part", en: "he leaves", example: "Il part pour Lyon.", exampleEn: "He leaves for Lyon.", negative: "Il ne part pas pour Lyon.", negativeEn: "He is not leaving for Lyon." },
      { pronoun: "elle", form: "part", full: "elle part", en: "she leaves", example: "Elle part en vacances.", exampleEn: "She is leaving on vacation.", negative: "Elle ne part pas en vacances.", negativeEn: "She is not leaving on vacation." },
      { pronoun: "nous", form: "partons", full: "nous partons", en: "we leave", example: "Nous partons à midi.", exampleEn: "We leave at noon.", negative: "Nous ne partons pas à midi.", negativeEn: "We are not leaving at noon." },
      { pronoun: "vous", form: "partez", full: "vous partez", en: "you leave", example: "Vous partez ce soir.", exampleEn: "You are leaving tonight.", negative: "Vous ne partez pas ce soir.", negativeEn: "You are not leaving tonight.", question: "Partez-vous ce soir ?" },
      { pronoun: "ils", form: "partent", full: "ils partent", en: "they leave", example: "Ils partent tôt.", exampleEn: "They leave early.", negative: "Ils ne partent pas tôt.", negativeEn: "They do not leave early." },
      { pronoun: "elles", form: "partent", full: "elles partent", en: "they leave", example: "Elles partent ensemble.", exampleEn: "They leave together.", negative: "Elles ne partent pas ensemble.", negativeEn: "They do not leave together." }
    ];

    const courirRows = [
      { pronoun: "je", form: "cours", full: "je cours", ipa: "/ʒə kuʁ/", en: "I run", example: "Je cours dans le parc.", exampleEn: "I run in the park.", negative: "Je ne cours pas dans le parc.", negativeEn: "I do not run in the park.", question: "Où est-ce que je cours ?" },
      { pronoun: "tu", form: "cours", full: "tu cours", ipa: "/ty kuʁ/", en: "you run", example: "Tu cours tous les matins.", exampleEn: "You run every morning.", negative: "Tu ne cours pas tous les matins.", negativeEn: "You do not run every morning.", question: "Cours-tu tous les matins ?" },
      { pronoun: "il", form: "court", full: "il court", ipa: "/il kuʁ/", en: "he runs", example: "Il court pour attraper le bus.", exampleEn: "He runs to catch the bus.", negative: "Il ne court pas pour attraper le bus.", negativeEn: "He does not run to catch the bus.", question: "Pourquoi court-il ?" },
      { pronoun: "elle", form: "court", full: "elle court", ipa: "/ɛl kuʁ/", en: "she runs", example: "Elle court cinq kilomètres.", exampleEn: "She runs five kilometers.", negative: "Elle ne court pas cinq kilomètres.", negativeEn: "She does not run five kilometers.", question: "Combien de kilomètres court-elle ?" },
      { pronoun: "nous", form: "courons", full: "nous courons", ipa: "/nu ku.ʁɔ̃/", en: "we run", example: "Nous courons ensemble.", exampleEn: "We run together.", negative: "Nous ne courons pas ensemble.", negativeEn: "We do not run together.", question: "Courons-nous ensemble ?" },
      { pronoun: "vous", form: "courez", full: "vous courez", ipa: "/vu ku.ʁe/", en: "you run", example: "Vous courez très vite.", exampleEn: "You run very fast.", negative: "Vous ne courez pas très vite.", negativeEn: "You do not run very fast.", question: "Courez-vous très vite ?" },
      { pronoun: "ils", form: "courent", full: "ils courent", ipa: "/il kuʁ/", en: "they run", example: "Ils courent sur la plage.", exampleEn: "They run on the beach.", negative: "Ils ne courent pas sur la plage.", negativeEn: "They do not run on the beach.", question: "Où courent-ils ?" },
      { pronoun: "elles", form: "courent", full: "elles courent", ipa: "/ɛl kuʁ/", en: "they run", example: "Elles courent après leur chien.", exampleEn: "They run after their dog.", negative: "Elles ne courent pas après leur chien.", negativeEn: "They do not run after their dog.", question: "Pourquoi courent-elles après leur chien ?" }
    ];

    const dormirRows = [
      { pronoun: "je", form: "dors", full: "je dors", en: "I sleep", example: "Je dors bien.", exampleEn: "I sleep well.", negative: "Je ne dors pas bien.", negativeEn: "I do not sleep well." },
      { pronoun: "tu", form: "dors", full: "tu dors", en: "you sleep", example: "Tu dors déjà.", exampleEn: "You are already sleeping.", negative: "Tu ne dors pas encore.", negativeEn: "You are not sleeping yet.", question: "Dors-tu déjà ?" },
      { pronoun: "il", form: "dort", full: "il dort", en: "he sleeps", example: "Il dort huit heures.", exampleEn: "He sleeps eight hours.", negative: "Il ne dort pas huit heures.", negativeEn: "He does not sleep eight hours." },
      { pronoun: "elle", form: "dort", full: "elle dort", en: "she sleeps", example: "Elle dort chez sa sœur.", exampleEn: "She sleeps at her sister’s place.", negative: "Elle ne dort pas chez sa sœur.", negativeEn: "She does not sleep at her sister’s place." },
      { pronoun: "nous", form: "dormons", full: "nous dormons", en: "we sleep", example: "Nous dormons tôt.", exampleEn: "We sleep early.", negative: "Nous ne dormons pas tôt.", negativeEn: "We do not sleep early." },
      { pronoun: "vous", form: "dormez", full: "vous dormez", en: "you sleep", example: "Vous dormez ici.", exampleEn: "You sleep here.", negative: "Vous ne dormez pas ici.", negativeEn: "You do not sleep here." },
      { pronoun: "ils", form: "dorment", full: "ils dorment", en: "they sleep", example: "Ils dorment dans le train.", exampleEn: "They sleep on the train.", negative: "Ils ne dorment pas dans le train.", negativeEn: "They do not sleep on the train." },
      { pronoun: "elles", form: "dorment", full: "elles dorment", en: "they sleep", example: "Elles dorment longtemps.", exampleEn: "They sleep for a long time.", negative: "Elles ne dorment pas longtemps.", negativeEn: "They do not sleep for a long time." }
    ];

    const sortirRows = [
      { pronoun: "je", form: "sors", full: "je sors", en: "I go out / leave", example: "Je sors ce soir.", exampleEn: "I am going out tonight.", negative: "Je ne sors pas ce soir.", negativeEn: "I am not going out tonight." },
      { pronoun: "tu", form: "sors", full: "tu sors", en: "you go out / leave", example: "Tu sors avec tes amis.", exampleEn: "You are going out with your friends.", negative: "Tu ne sors pas avec tes amis.", negativeEn: "You are not going out with your friends.", question: "Sors-tu avec tes amis ?" },
      { pronoun: "il", form: "sort", full: "il sort", en: "he goes out / leaves", example: "Il sort de la maison.", exampleEn: "He is leaving the house.", negative: "Il ne sort pas de la maison.", negativeEn: "He is not leaving the house." },
      { pronoun: "elle", form: "sort", full: "elle sort", en: "she goes out / leaves", example: "Elle sort du bureau.", exampleEn: "She is leaving the office.", negative: "Elle ne sort pas du bureau.", negativeEn: "She is not leaving the office." },
      { pronoun: "nous", form: "sortons", full: "nous sortons", en: "we go out / leave", example: "Nous sortons après le dîner.", exampleEn: "We are going out after dinner.", negative: "Nous ne sortons pas après le dîner.", negativeEn: "We are not going out after dinner." },
      { pronoun: "vous", form: "sortez", full: "vous sortez", en: "you go out / leave", example: "Vous sortez à midi.", exampleEn: "You leave at noon.", negative: "Vous ne sortez pas à midi.", negativeEn: "You do not leave at noon." },
      { pronoun: "ils", form: "sortent", full: "ils sortent", en: "they go out / leave", example: "Ils sortent ensemble.", exampleEn: "They are going out together.", negative: "Ils ne sortent pas ensemble.", negativeEn: "They are not going out together." },
      { pronoun: "elles", form: "sortent", full: "elles sortent", en: "they go out / leave", example: "Elles sortent du cours.", exampleEn: "They are leaving class.", negative: "Elles ne sortent pas du cours.", negativeEn: "They are not leaving class." }
    ];

    const servirRows = [
      { pronoun: "je", form: "sers", full: "je sers", en: "I serve", example: "Je sers le café.", exampleEn: "I serve the coffee.", negative: "Je ne sers pas le café.", negativeEn: "I do not serve the coffee." },
      { pronoun: "tu", form: "sers", full: "tu sers", en: "you serve", example: "Tu sers le dessert.", exampleEn: "You are serving dessert.", negative: "Tu ne sers pas le dessert.", negativeEn: "You are not serving dessert.", question: "Sers-tu le dessert ?" },
      { pronoun: "il", form: "sert", full: "il sert", en: "he serves / it is useful", example: "Il sert les clients.", exampleEn: "He serves the customers.", negative: "Il ne sert pas les clients.", negativeEn: "He does not serve the customers." },
      { pronoun: "elle", form: "sert", full: "elle sert", en: "she serves / it is useful", example: "Elle sert de l’eau.", exampleEn: "She serves water.", negative: "Elle ne sert pas d’eau.", negativeEn: "She does not serve water." },
      { pronoun: "nous", form: "servons", full: "nous servons", en: "we serve", example: "Nous servons le dîner.", exampleEn: "We serve dinner.", negative: "Nous ne servons pas le dîner.", negativeEn: "We do not serve dinner." },
      { pronoun: "vous", form: "servez", full: "vous servez", en: "you serve", example: "Vous servez le vin.", exampleEn: "You serve the wine.", negative: "Vous ne servez pas le vin.", negativeEn: "You do not serve the wine." },
      { pronoun: "ils", form: "servent", full: "ils servent", en: "they serve", example: "Ils servent les repas.", exampleEn: "They serve the meals.", negative: "Ils ne servent pas les repas.", negativeEn: "They do not serve the meals." },
      { pronoun: "elles", form: "servent", full: "elles servent", en: "they serve", example: "Elles servent les clients.", exampleEn: "They serve the customers.", negative: "Elles ne servent pas les clients.", negativeEn: "They do not serve the customers." }
    ];

    const sentirRows = [
      { pronoun: "je", form: "sens", full: "je sens", en: "I smell / feel", example: "Je sens le café.", exampleEn: "I smell the coffee.", negative: "Je ne sens pas le café.", negativeEn: "I do not smell the coffee." },
      { pronoun: "tu", form: "sens", full: "tu sens", en: "you smell / feel", example: "Tu sens le parfum.", exampleEn: "You smell the perfume.", negative: "Tu ne sens pas le parfum.", negativeEn: "You do not smell the perfume.", question: "Sens-tu le parfum ?" },
      { pronoun: "il", form: "sent", full: "il sent", en: "he smells / feels", example: "Il sent la fumée.", exampleEn: "He smells smoke.", negative: "Il ne sent pas la fumée.", negativeEn: "He does not smell smoke." },
      { pronoun: "elle", form: "sent", full: "elle sent", en: "she smells / feels", example: "Elle sent le froid.", exampleEn: "She feels the cold.", negative: "Elle ne sent pas le froid.", negativeEn: "She does not feel the cold." },
      { pronoun: "nous", form: "sentons", full: "nous sentons", en: "we smell / feel", example: "Nous sentons le vent.", exampleEn: "We feel the wind.", negative: "Nous ne sentons pas le vent.", negativeEn: "We do not feel the wind." },
      { pronoun: "vous", form: "sentez", full: "vous sentez", en: "you smell / feel", example: "Vous sentez cette odeur.", exampleEn: "You smell that odor.", negative: "Vous ne sentez pas cette odeur.", negativeEn: "You do not smell that odor.", question: "Sentez-vous cette odeur ?" },
      { pronoun: "ils", form: "sentent", full: "ils sentent", en: "they smell / feel", example: "Ils sentent la fatigue.", exampleEn: "They feel tiredness.", negative: "Ils ne sentent pas la fatigue.", negativeEn: "They do not feel tiredness." },
      { pronoun: "elles", form: "sentent", full: "elles sentent", en: "they smell / feel", example: "Elles sentent la pluie.", exampleEn: "They smell the rain.", negative: "Elles ne sentent pas la pluie.", negativeEn: "They do not smell the rain." }
    ];

    const trouverRows = [
      { pronoun: "je", form: "trouve", full: "je trouve", en: "I find / I think", example: "Je trouve la clé.", exampleEn: "I find the key.", negative: "Je ne trouve pas la clé.", negativeEn: "I do not find the key." },
      { pronoun: "tu", form: "trouves", full: "tu trouves", en: "you find / you think", example: "Tu trouves ce livre intéressant.", exampleEn: "You find this book interesting.", negative: "Tu ne trouves pas ce livre intéressant.", negativeEn: "You do not find this book interesting.", question: "Trouves-tu ce livre intéressant ?" },
      {
        pronoun: "il",
        form: "trouve",
        full: "il trouve",
        en: "he finds / he thinks",
        examples: [
          { id: "find", meaning: "find", fr: "Il trouve une solution.", en: "He finds a solution.", negative: "Il ne trouve pas de solution.", negativeEn: "He does not find a solution." },
          { id: "se-trouver-to-be-located", meaning: "se trouver = to be located", fr: "Le musée se trouve au coin de la rue.", en: "The museum is located at the corner of the street.", negative: "Le musée ne se trouve pas au coin de la rue.", negativeEn: "The museum is not located at the corner of the street." }
        ]
      },
      { pronoun: "elle", form: "trouve", full: "elle trouve", en: "she finds / she thinks", example: "Elle trouve le film drôle.", exampleEn: "She finds the movie funny.", negative: "Elle ne trouve pas le film drôle.", negativeEn: "She does not find the movie funny." },
      { pronoun: "nous", form: "trouvons", full: "nous trouvons", en: "we find / we think", example: "Nous trouvons une place.", exampleEn: "We find a seat.", negative: "Nous ne trouvons pas de place.", negativeEn: "We do not find a seat." },
      { pronoun: "vous", form: "trouvez", full: "vous trouvez", en: "you find / you think", example: "Vous trouvez la réponse.", exampleEn: "You find the answer.", negative: "Vous ne trouvez pas la réponse.", negativeEn: "You do not find the answer." },
      { pronoun: "ils", form: "trouvent", full: "ils trouvent", en: "they find / they think", example: "Ils trouvent un restaurant.", exampleEn: "They find a restaurant.", negative: "Ils ne trouvent pas de restaurant.", negativeEn: "They do not find a restaurant." },
      { pronoun: "elles", form: "trouvent", full: "elles trouvent", en: "they find / they think", example: "Elles trouvent cette ville belle.", exampleEn: "They find this city beautiful.", negative: "Elles ne trouvent pas cette ville belle.", negativeEn: "They do not find this city beautiful." }
    ];

    const regarderRows = [
      { pronoun: "je", form: "regarde", full: "je regarde", en: "I watch / look at", example: "Je regarde un film.", exampleEn: "I am watching a movie.", negative: "Je ne regarde pas de film.", negativeEn: "I am not watching a movie." },
      { pronoun: "tu", form: "regardes", full: "tu regardes", en: "you watch / look at", example: "Tu regardes la télé.", exampleEn: "You are watching TV.", negative: "Tu ne regardes pas la télé.", negativeEn: "You are not watching TV." },
      { pronoun: "il", form: "regarde", full: "il regarde", en: "he watches / looks at", example: "Il regarde son téléphone.", exampleEn: "He is looking at his phone.", negative: "Il ne regarde pas son téléphone.", negativeEn: "He is not looking at his phone." },
      { pronoun: "elle", form: "regarde", full: "elle regarde", en: "she watches / looks at", example: "Elle regarde les photos.", exampleEn: "She is looking at the photos.", negative: "Elle ne regarde pas les photos.", negativeEn: "She is not looking at the photos." },
      { pronoun: "nous", form: "regardons", full: "nous regardons", en: "we watch / look at", example: "Nous regardons le menu.", exampleEn: "We are looking at the menu.", negative: "Nous ne regardons pas le menu.", negativeEn: "We are not looking at the menu.", question: "Que regardons-nous ?" },
      { pronoun: "vous", form: "regardez", full: "vous regardez", en: "you watch / look at", example: "Vous regardez la carte.", exampleEn: "You are looking at the map.", negative: "Vous ne regardez pas la carte.", negativeEn: "You are not looking at the map.", question: "Regardez-vous la carte ?" },
      { pronoun: "ils", form: "regardent", full: "ils regardent", en: "they watch / look at", example: "Ils regardent le match.", exampleEn: "They are watching the game.", negative: "Ils ne regardent pas le match.", negativeEn: "They are not watching the game." },
      { pronoun: "elles", form: "regardent", full: "elles regardent", en: "they watch / look at", example: "Elles regardent la vidéo.", exampleEn: "They are watching the video.", negative: "Elles ne regardent pas la vidéo.", negativeEn: "They are not watching the video." }
    ];

    const laisserRows = [
      { pronoun: "je", form: "laisse", full: "je laisse", en: "I let / leave", example: "Je laisse mon frère utiliser mon ordinateur.", exampleEn: "I let my brother use my computer.", negative: "Je ne laisse pas mon frère utiliser mon ordinateur.", negativeEn: "I do not let my brother use my computer.", question: "Est-ce que je laisse mon frère utiliser mon ordinateur ?" },
      { pronoun: "tu", form: "laisses", full: "tu laisses", en: "you let / leave", example: "Tu laisses les enfants jouer dehors.", exampleEn: "You let the children play outside.", negative: "Tu ne laisses pas les enfants jouer dehors.", negativeEn: "You do not let the children play outside.", question: "Laisses-tu les enfants jouer dehors ?" },
      { pronoun: "il", form: "laisse", full: "il laisse", en: "he lets / leaves", example: "Il laisse sa sœur conduire la voiture.", exampleEn: "He lets his sister drive the car.", negative: "Il ne laisse pas sa sœur conduire la voiture.", negativeEn: "He does not let his sister drive the car.", question: "Qui laisse-t-il conduire la voiture ?" },
      { pronoun: "elle", form: "laisse", full: "elle laisse", en: "she lets / leaves", example: "Elle laisse Paul finir le travail.", exampleEn: "She lets Paul finish the work.", negative: "Elle ne laisse pas Paul finir le travail.", negativeEn: "She does not let Paul finish the work.", question: "Que laisse-t-elle Paul finir ?" },
      { pronoun: "nous", form: "laissons", full: "nous laissons", en: "we let / leave", example: "Nous laissons le chien dormir ici.", exampleEn: "We let the dog sleep here.", negative: "Nous ne laissons pas le chien dormir ici.", negativeEn: "We do not let the dog sleep here.", question: "Laissons-nous le chien dormir ici ?" },
      { pronoun: "vous", form: "laissez", full: "vous laissez", en: "you let / leave", example: "Vous laissez vos amis entrer.", exampleEn: "You let your friends come in.", negative: "Vous ne laissez pas vos amis entrer.", negativeEn: "You do not let your friends come in.", question: "Qui laissez-vous entrer ?" },
      { pronoun: "ils", form: "laissent", full: "ils laissent", en: "they let / leave", example: "Ils laissent leur fille choisir le dessert.", exampleEn: "They let their daughter choose dessert.", negative: "Ils ne laissent pas leur fille choisir le dessert.", negativeEn: "They do not let their daughter choose dessert.", question: "Que laissent-ils leur fille choisir ?" },
      { pronoun: "elles", form: "laissent", full: "elles laissent", en: "they let / leave", example: "Elles laissent les étudiants poser des questions.", exampleEn: "They let the students ask questions.", negative: "Elles ne laissent pas les étudiants poser de questions.", negativeEn: "They do not let the students ask questions.", question: "Laissent-elles les étudiants poser des questions ?" }
    ];

    const reserverRows = [
      { pronoun: "je", form: "réserve", full: "je réserve", en: "I reserve / book", example: "Je réserve une table pour ce soir.", exampleEn: "I reserve a table for tonight.", negative: "Je ne réserve pas de table pour ce soir.", negativeEn: "I do not reserve a table for tonight.", question: "Qu’est-ce que je réserve pour ce soir ?" },
      { pronoun: "tu", form: "réserves", full: "tu réserves", en: "you reserve / book", example: "Tu réserves une chambre en ligne.", exampleEn: "You book a room online.", negative: "Tu ne réserves pas de chambre en ligne.", negativeEn: "You do not book a room online.", question: "Réserves-tu une chambre en ligne ?" },
      { pronoun: "il", form: "réserve", full: "il réserve", en: "he reserves / books", example: "Il réserve deux billets de train.", exampleEn: "He books two train tickets.", negative: "Il ne réserve pas de billets de train.", negativeEn: "He does not book train tickets.", question: "Combien de billets réserve-t-il ?" },
      { pronoun: "elle", form: "réserve", full: "elle réserve", en: "she reserves / books", example: "Elle réserve une place près de la fenêtre.", exampleEn: "She reserves a seat near the window.", negative: "Elle ne réserve pas de place près de la fenêtre.", negativeEn: "She does not reserve a seat near the window.", question: "Quelle place réserve-t-elle ?" },
      { pronoun: "nous", form: "réservons", full: "nous réservons", en: "we reserve / book", example: "Nous réservons un hôtel à Paris.", exampleEn: "We book a hotel in Paris.", negative: "Nous ne réservons pas d’hôtel à Paris.", negativeEn: "We do not book a hotel in Paris.", question: "Où réservons-nous un hôtel ?" },
      { pronoun: "vous", form: "réservez", full: "vous réservez", en: "you reserve / book", example: "Vous réservez par téléphone.", exampleEn: "You book by phone.", negative: "Vous ne réservez pas par téléphone.", negativeEn: "You do not book by phone.", question: "Comment réservez-vous ?" },
      { pronoun: "ils", form: "réservent", full: "ils réservent", en: "they reserve / book", example: "Ils réservent une voiture pour le week-end.", exampleEn: "They book a car for the weekend.", negative: "Ils ne réservent pas de voiture pour le week-end.", negativeEn: "They do not book a car for the weekend.", question: "Que réservent-ils pour le week-end ?" },
      { pronoun: "elles", form: "réservent", full: "elles réservent", en: "they reserve / book", example: "Elles réservent une salle pour la réunion.", exampleEn: "They reserve a room for the meeting.", negative: "Elles ne réservent pas de salle pour la réunion.", negativeEn: "They do not reserve a room for the meeting.", question: "Pourquoi réservent-elles une salle ?" }
    ];

    const fermerRows = [
      { pronoun: "je", form: "ferme", full: "je ferme", ipa: "/ʒə fɛʁm/", en: "I close / shut", example: "Je ferme la porte à clé.", exampleEn: "I lock the door.", negative: "Je ne ferme pas la porte à clé.", negativeEn: "I do not lock the door.", question: "Quelle porte est-ce que je ferme à clé ?" },
      { pronoun: "tu", form: "fermes", full: "tu fermes", ipa: "/ty fɛʁm/", en: "you close / shut", example: "Tu fermes la fenêtre avant de partir.", exampleEn: "You close the window before leaving.", negative: "Tu ne fermes pas la fenêtre avant de partir.", negativeEn: "You do not close the window before leaving.", question: "Fermes-tu la fenêtre avant de partir ?" },
      { pronoun: "il", form: "ferme", full: "il ferme", ipa: "/il fɛʁm/", en: "he closes / shuts", example: "Il ferme le magasin à dix-neuf heures.", exampleEn: "He closes the store at seven p.m.", negative: "Il ne ferme pas le magasin à dix-neuf heures.", negativeEn: "He does not close the store at seven p.m.", question: "À quelle heure ferme-t-il le magasin ?" },
      { pronoun: "elle", form: "ferme", full: "elle ferme", ipa: "/ɛl fɛʁm/", en: "she closes / shuts", example: "Elle ferme les rideaux le soir.", exampleEn: "She closes the curtains in the evening.", negative: "Elle ne ferme pas les rideaux le soir.", negativeEn: "She does not close the curtains in the evening.", question: "Quand ferme-t-elle les rideaux ?" },
      { pronoun: "nous", form: "fermons", full: "nous fermons", ipa: "/nu fɛʁ.mɔ̃/", en: "we close / shut", example: "Nous fermons le bureau à six heures.", exampleEn: "We close the office at six o’clock.", negative: "Nous ne fermons pas le bureau à six heures.", negativeEn: "We do not close the office at six o’clock.", question: "Fermons-nous le bureau à six heures ?" },
      { pronoun: "vous", form: "fermez", full: "vous fermez", ipa: "/vu fɛʁ.me/", en: "you close / shut", example: "Vous fermez votre valise.", exampleEn: "You close your suitcase.", negative: "Vous ne fermez pas votre valise.", negativeEn: "You do not close your suitcase.", question: "Est-ce que vous fermez votre valise ?" },
      { pronoun: "ils", form: "ferment", full: "ils ferment", ipa: "/il fɛʁm/", en: "they close / shut", example: "Ils ferment les portes du musée.", exampleEn: "They close the museum doors.", negative: "Ils ne ferment pas les portes du musée.", negativeEn: "They do not close the museum doors.", question: "Quelles portes ferment-ils ?" },
      { pronoun: "elles", form: "ferment", full: "elles ferment", ipa: "/ɛl fɛʁm/", en: "they close / shut", example: "Elles ferment leurs livres.", exampleEn: "They close their books.", negative: "Elles ne ferment pas leurs livres.", negativeEn: "They do not close their books.", question: "Que ferment-elles ?" }
    ];

    const quitterRows = [
      { pronoun: "je", form: "quitte", full: "je quitte", en: "I leave / quit", example: "Je quitte la maison à huit heures.", exampleEn: "I leave the house at eight o’clock.", negative: "Je ne quitte pas la maison à huit heures.", negativeEn: "I do not leave the house at eight o’clock.", question: "À quelle heure est-ce que je quitte la maison ?" },
      { pronoun: "tu", form: "quittes", full: "tu quittes", en: "you leave / quit", example: "Tu quittes le bureau tard.", exampleEn: "You leave the office late.", negative: "Tu ne quittes pas le bureau tard.", negativeEn: "You do not leave the office late.", question: "Quittes-tu le bureau tard ?" },
      { pronoun: "il", form: "quitte", full: "il quitte", en: "he leaves / quits", example: "Il quitte Paris demain.", exampleEn: "He leaves Paris tomorrow.", negative: "Il ne quitte pas Paris demain.", negativeEn: "He does not leave Paris tomorrow.", question: "Quand quitte-t-il Paris ?" },
      { pronoun: "elle", form: "quitte", full: "elle quitte", en: "she leaves / quits", example: "Elle quitte son travail.", exampleEn: "She quits her job.", negative: "Elle ne quitte pas son travail.", negativeEn: "She does not quit her job.", question: "Pourquoi quitte-t-elle son travail ?" },
      { pronoun: "nous", form: "quittons", full: "nous quittons", en: "we leave / quit", example: "Nous quittons le restaurant.", exampleEn: "We leave the restaurant.", negative: "Nous ne quittons pas le restaurant.", negativeEn: "We do not leave the restaurant.", question: "Quittons-nous le restaurant ?" },
      { pronoun: "vous", form: "quittez", full: "vous quittez", en: "you leave / quit", example: "Vous quittez la réunion maintenant.", exampleEn: "You are leaving the meeting now.", negative: "Vous ne quittez pas la réunion maintenant.", negativeEn: "You are not leaving the meeting now.", question: "Quand quittez-vous la réunion ?" },
      { pronoun: "ils", form: "quittent", full: "ils quittent", en: "they leave / quit", example: "Ils quittent l’école à midi.", exampleEn: "They leave school at noon.", negative: "Ils ne quittent pas l’école à midi.", negativeEn: "They do not leave school at noon.", question: "À quelle heure quittent-ils l’école ?" },
      { pronoun: "elles", form: "quittent", full: "elles quittent", en: "they leave / quit", example: "Elles quittent la ville ce soir.", exampleEn: "They leave town tonight.", negative: "Elles ne quittent pas la ville ce soir.", negativeEn: "They do not leave town tonight.", question: "Quittent-elles la ville ce soir ?" }
    ];

    const passerRows = [
      { pronoun: "je", form: "passe", full: "je passe", en: "I pass / stop by / spend", example: "Je passe par le parc.", exampleEn: "I pass through the park.", negative: "Je ne passe pas par le parc.", negativeEn: "I do not pass through the park." },
      { pronoun: "tu", form: "passes", full: "tu passes", en: "you pass / stop by / spend", example: "Tu passes chez moi ce soir.", exampleEn: "You are stopping by my place tonight.", negative: "Tu ne passes pas chez moi ce soir.", negativeEn: "You are not stopping by my place tonight.", question: "Passes-tu chez moi ce soir ?" },
      { pronoun: "il", form: "passe", full: "il passe", en: "he passes / takes", example: "Il passe l’examen demain.", exampleEn: "He takes the exam tomorrow.", negative: "Il ne passe pas l’examen demain.", negativeEn: "He is not taking the exam tomorrow." },
      { pronoun: "elle", form: "passe", full: "elle passe", en: "she spends / passes", example: "Elle passe du temps avec sa famille.", exampleEn: "She spends time with her family.", negative: "Elle ne passe pas de temps avec sa famille.", negativeEn: "She does not spend time with her family." },
      { pronoun: "nous", form: "passons", full: "nous passons", en: "we pass / stop by / spend", example: "Nous passons devant la gare.", exampleEn: "We pass in front of the train station.", negative: "Nous ne passons pas devant la gare.", negativeEn: "We do not pass in front of the train station." },
      { pronoun: "vous", form: "passez", full: "vous passez", en: "you pass / stop by / spend", example: "Vous passez devant la banque.", exampleEn: "You pass in front of the bank.", negative: "Vous ne passez pas devant la banque.", negativeEn: "You do not pass in front of the bank." },
      { pronoun: "ils", form: "passent", full: "ils passent", en: "they pass / stop by / spend", example: "Ils passent par Paris.", exampleEn: "They pass through Paris.", negative: "Ils ne passent pas par Paris.", negativeEn: "They do not pass through Paris." },
      { pronoun: "elles", form: "passent", full: "elles passent", en: "they spend / pass", example: "Elles passent l’après-midi au café.", exampleEn: "They spend the afternoon at the café.", negative: "Elles ne passent pas l’après-midi au café.", negativeEn: "They do not spend the afternoon at the café." }
    ];

    const commencerRows = [
      { pronoun: "je", form: "commence", full: "je commence", en: "I begin / start", example: "Je commence le travail à neuf heures.", exampleEn: "I start work at nine o’clock.", negative: "Je ne commence pas le travail à neuf heures.", negativeEn: "I do not start work at nine o’clock." },
      { pronoun: "tu", form: "commences", full: "tu commences", en: "you begin / start", example: "Tu commences la leçon.", exampleEn: "You start the lesson.", negative: "Tu ne commences pas la leçon.", negativeEn: "You do not start the lesson." },
      { pronoun: "il", form: "commence", full: "il commence", en: "he begins / starts", example: "Il commence à pleuvoir.", exampleEn: "It is starting to rain.", negative: "Il ne commence pas à pleuvoir.", negativeEn: "It is not starting to rain." },
      { pronoun: "elle", form: "commence", full: "elle commence", en: "she begins / starts", example: "Elle commence un nouveau livre.", exampleEn: "She is starting a new book.", negative: "Elle ne commence pas de nouveau livre.", negativeEn: "She is not starting a new book." },
      { pronoun: "nous", form: "commençons", full: "nous commençons", en: "we begin / start", example: "Nous commençons le cours.", exampleEn: "We are starting the class.", negative: "Nous ne commençons pas le cours.", negativeEn: "We are not starting the class." },
      { pronoun: "vous", form: "commencez", full: "vous commencez", en: "you begin / start", example: "Vous commencez maintenant.", exampleEn: "You start now.", negative: "Vous ne commencez pas maintenant.", negativeEn: "You are not starting now." },
      { pronoun: "ils", form: "commencent", full: "ils commencent", en: "they begin / start", example: "Ils commencent tôt.", exampleEn: "They start early.", negative: "Ils ne commencent pas tôt.", negativeEn: "They do not start early.", question: "Quand commencent-ils ?" },
      { pronoun: "elles", form: "commencent", full: "elles commencent", en: "they begin / start", example: "Elles commencent à comprendre.", exampleEn: "They are beginning to understand.", negative: "Elles ne commencent pas à comprendre.", negativeEn: "They are not beginning to understand." }
    ];

    const voyagerRows = [
      { pronoun: "je", form: "voyage", full: "je voyage", en: "I travel", example: "Je voyage souvent.", exampleEn: "I travel often.", negative: "Je ne voyage pas souvent.", negativeEn: "I do not travel often." },
      { pronoun: "tu", form: "voyages", full: "tu voyages", en: "you travel", example: "Tu voyages en train.", exampleEn: "You travel by train.", negative: "Tu ne voyages pas en train.", negativeEn: "You do not travel by train." },
      { pronoun: "il", form: "voyage", full: "il voyage", en: "he travels", example: "Il voyage pour le travail.", exampleEn: "He travels for work.", negative: "Il ne voyage pas pour le travail.", negativeEn: "He does not travel for work." },
      { pronoun: "elle", form: "voyage", full: "elle voyage", en: "she travels", example: "Elle voyage avec sa sœur.", exampleEn: "She travels with her sister.", negative: "Elle ne voyage pas avec sa sœur.", negativeEn: "She does not travel with her sister." },
      { pronoun: "nous", form: "voyageons", full: "nous voyageons", en: "we travel", example: "Nous voyageons en été.", exampleEn: "We travel in summer.", negative: "Nous ne voyageons pas en été.", negativeEn: "We do not travel in summer." },
      { pronoun: "vous", form: "voyagez", full: "vous voyagez", en: "you travel", example: "Vous voyagez beaucoup.", exampleEn: "You travel a lot.", negative: "Vous ne voyagez pas beaucoup.", negativeEn: "You do not travel a lot." },
      { pronoun: "ils", form: "voyagent", full: "ils voyagent", en: "they travel", example: "Ils voyagent en Europe.", exampleEn: "They travel in Europe.", negative: "Ils ne voyagent pas en Europe.", negativeEn: "They do not travel in Europe." },
      { pronoun: "elles", form: "voyagent", full: "elles voyagent", en: "they travel", example: "Elles voyagent ensemble.", exampleEn: "They travel together.", negative: "Elles ne voyagent pas ensemble.", negativeEn: "They do not travel together." }
    ];

    const travaillerRows = [
      { pronoun: "je", form: "travaille", full: "je travaille", en: "I work", example: "Je travaille aujourd’hui.", exampleEn: "I am working today.", negative: "Je ne travaille pas aujourd’hui.", negativeEn: "I am not working today." },
      { pronoun: "tu", form: "travailles", full: "tu travailles", en: "you work", example: "Tu travailles à la maison.", exampleEn: "You work at home.", negative: "Tu ne travailles pas à la maison.", negativeEn: "You do not work at home.", question: "Où travailles-tu ?" },
      { pronoun: "il", form: "travaille", full: "il travaille", en: "he works", example: "Il travaille dans un bureau.", exampleEn: "He works in an office.", negative: "Il ne travaille pas dans un bureau.", negativeEn: "He does not work in an office." },
      { pronoun: "elle", form: "travaille", full: "elle travaille", en: "she works", example: "Elle travaille le lundi.", exampleEn: "She works on Mondays.", negative: "Elle ne travaille pas le lundi.", negativeEn: "She does not work on Mondays." },
      { pronoun: "nous", form: "travaillons", full: "nous travaillons", en: "we work", example: "Nous travaillons ensemble.", exampleEn: "We work together.", negative: "Nous ne travaillons pas ensemble.", negativeEn: "We do not work together." },
      { pronoun: "vous", form: "travaillez", full: "vous travaillez", en: "you work", example: "Vous travaillez beaucoup.", exampleEn: "You work a lot.", negative: "Vous ne travaillez pas beaucoup.", negativeEn: "You do not work a lot." },
      { pronoun: "ils", form: "travaillent", full: "ils travaillent", en: "they work", example: "Ils travaillent tard.", exampleEn: "They work late.", negative: "Ils ne travaillent pas tard.", negativeEn: "They do not work late." },
      { pronoun: "elles", form: "travaillent", full: "elles travaillent", en: "they work", example: "Elles travaillent en équipe.", exampleEn: "They work as a team.", negative: "Elles ne travaillent pas en équipe.", negativeEn: "They do not work as a team." }
    ];

    const dejeunerRows = [
      { pronoun: "je", form: "déjeune", full: "je déjeune", en: "I have lunch", example: "Je déjeune à midi.", exampleEn: "I have lunch at noon.", negative: "Je ne déjeune pas à midi.", negativeEn: "I do not have lunch at noon." },
      { pronoun: "tu", form: "déjeunes", full: "tu déjeunes", en: "you have lunch", example: "Tu déjeunes avec nous.", exampleEn: "You are having lunch with us.", negative: "Tu ne déjeunes pas avec nous.", negativeEn: "You are not having lunch with us.", question: "Déjeunes-tu avec nous ?" },
      { pronoun: "il", form: "déjeune", full: "il déjeune", en: "he has lunch", example: "Il déjeune au bureau.", exampleEn: "He has lunch at the office.", negative: "Il ne déjeune pas au bureau.", negativeEn: "He does not have lunch at the office." },
      { pronoun: "elle", form: "déjeune", full: "elle déjeune", en: "she has lunch", example: "Elle déjeune avec ses collègues.", exampleEn: "She has lunch with her coworkers.", negative: "Elle ne déjeune pas avec ses collègues.", negativeEn: "She does not have lunch with her coworkers." },
      { pronoun: "nous", form: "déjeunons", full: "nous déjeunons", en: "we have lunch", example: "Nous déjeunons ensemble.", exampleEn: "We have lunch together.", negative: "Nous ne déjeunons pas ensemble.", negativeEn: "We do not have lunch together." },
      { pronoun: "vous", form: "déjeunez", full: "vous déjeunez", en: "you have lunch", example: "Vous déjeunez ici aujourd’hui.", exampleEn: "You are having lunch here today.", negative: "Vous ne déjeunez pas ici aujourd’hui.", negativeEn: "You are not having lunch here today.", question: "Où déjeunez-vous aujourd’hui ?" },
      { pronoun: "ils", form: "déjeunent", full: "ils déjeunent", en: "they have lunch", example: "Ils déjeunent au restaurant.", exampleEn: "They have lunch at the restaurant.", negative: "Ils ne déjeunent pas au restaurant.", negativeEn: "They do not have lunch at the restaurant." },
      { pronoun: "elles", form: "déjeunent", full: "elles déjeunent", en: "they have lunch", example: "Elles déjeunent tard le dimanche.", exampleEn: "They have lunch late on Sundays.", negative: "Elles ne déjeunent pas tard le dimanche.", negativeEn: "They do not have lunch late on Sundays." }
    ];

    const acheterRows = [
      { pronoun: "j’", form: "achète", full: "j’achète", en: "I buy", example: "J’achète du pain.", exampleEn: "I buy bread.", negative: "Je n’achète pas de pain.", negativeEn: "I do not buy bread.", question: "Qu’est-ce que j’achète ?" },
      { pronoun: "tu", form: "achètes", full: "tu achètes", en: "you buy", example: "Tu achètes un billet en ligne.", exampleEn: "You buy a ticket online.", negative: "Tu n’achètes pas de billet en ligne.", negativeEn: "You do not buy a ticket online.", question: "Où achètes-tu un billet ?" },
      { pronoun: "il", form: "achète", full: "il achète", en: "he buys", example: "Il achète une voiture d’occasion.", exampleEn: "He buys a used car.", negative: "Il n’achète pas de voiture d’occasion.", negativeEn: "He does not buy a used car.", question: "Quelle voiture achète-t-il ?" },
      { pronoun: "elle", form: "achète", full: "elle achète", en: "she buys", example: "Elle achète des légumes au marché.", exampleEn: "She buys vegetables at the market.", negative: "Elle n’achète pas de légumes au marché.", negativeEn: "She does not buy vegetables at the market.", question: "Où achète-t-elle des légumes ?" },
      { pronoun: "nous", form: "achetons", full: "nous achetons", en: "we buy", example: "Nous achetons des cadeaux.", exampleEn: "We buy gifts.", negative: "Nous n’achetons pas de cadeaux.", negativeEn: "We do not buy gifts.", question: "Qu’achetons-nous ?" },
      { pronoun: "vous", form: "achetez", full: "vous achetez", en: "you buy", example: "Vous achetez le billet maintenant.", exampleEn: "You buy the ticket now.", negative: "Vous n’achetez pas le billet maintenant.", negativeEn: "You do not buy the ticket now.", question: "Quand achetez-vous le billet ?" },
      { pronoun: "ils", form: "achètent", full: "ils achètent", en: "they buy", example: "Ils achètent des fleurs.", exampleEn: "They buy flowers.", negative: "Ils n’achètent pas de fleurs.", negativeEn: "They do not buy flowers.", question: "Combien de fleurs achètent-ils ?" },
      { pronoun: "elles", form: "achètent", full: "elles achètent", en: "they buy", example: "Elles achètent des livres pour le cours.", exampleEn: "They buy books for class.", negative: "Elles n’achètent pas de livres pour le cours.", negativeEn: "They do not buy books for class.", question: "Pourquoi achètent-elles des livres ?" }
    ];

    const rentrerRows = [
      { pronoun: "je", form: "rentre", full: "je rentre", en: "I return / go home", example: "Je rentre à la maison.", exampleEn: "I am going home.", negative: "Je ne rentre pas à la maison.", negativeEn: "I am not going home." },
      { pronoun: "tu", form: "rentres", full: "tu rentres", en: "you return / go home", example: "Tu rentres tard ce soir.", exampleEn: "You are coming home late tonight.", negative: "Tu ne rentres pas tard ce soir.", negativeEn: "You are not coming home late tonight." },
      { pronoun: "il", form: "rentre", full: "il rentre", en: "he returns / goes home", example: "Il rentre du travail.", exampleEn: "He is coming back from work.", negative: "Il ne rentre pas du travail.", negativeEn: "He is not coming back from work." },
      { pronoun: "elle", form: "rentre", full: "elle rentre", en: "she returns / goes home", example: "Elle rentre chez elle.", exampleEn: "She is going back to her place.", negative: "Elle ne rentre pas chez elle.", negativeEn: "She is not going back to her place." },
      { pronoun: "nous", form: "rentrons", full: "nous rentrons", en: "we return / go home", example: "Nous rentrons avant le dîner.", exampleEn: "We are coming home before dinner.", negative: "Nous ne rentrons pas avant le dîner.", negativeEn: "We are not coming home before dinner." },
      { pronoun: "vous", form: "rentrez", full: "vous rentrez", en: "you return / go home", example: "Vous rentrez demain matin.", exampleEn: "You are returning tomorrow morning.", negative: "Vous ne rentrez pas demain matin.", negativeEn: "You are not returning tomorrow morning." },
      { pronoun: "ils", form: "rentrent", full: "ils rentrent", en: "they return / go home", example: "Ils rentrent en bus.", exampleEn: "They are going home by bus.", negative: "Ils ne rentrent pas en bus.", negativeEn: "They are not going home by bus." },
      { pronoun: "elles", form: "rentrent", full: "elles rentrent", en: "they return / go home", example: "Elles rentrent après le cours.", exampleEn: "They are going home after class.", negative: "Elles ne rentrent pas après le cours.", negativeEn: "They are not going home after class." }
    ];

    const demanderRows = [
      { pronoun: "je", form: "demande", full: "je demande", en: "I ask", example: "Je demande de l’aide.", exampleEn: "I ask for help.", negative: "Je ne demande pas d’aide.", negativeEn: "I do not ask for help." },
      { pronoun: "tu", form: "demandes", full: "tu demandes", en: "you ask", example: "Tu demandes l’adresse.", exampleEn: "You are asking for the address.", negative: "Tu ne demandes pas l’adresse.", negativeEn: "You are not asking for the address.", question: "Demandes-tu l’adresse ?" },
      {
        pronoun: "il",
        form: "demande",
        full: "il demande",
        en: "he asks",
        examples: [
          { id: "ask-for", meaning: "ask for", fr: "Il demande une information.", en: "He asks for information.", negative: "Il ne demande pas d’information.", negativeEn: "He does not ask for information." },
          { id: "demander-a-de", meaning: "demander à ... de ...", fr: "Il demande à Marie de venir.", en: "He asks Marie to come.", negative: "Il ne demande pas à Marie de venir.", negativeEn: "He does not ask Marie to come." }
        ]
      },
      { pronoun: "elle", form: "demande", full: "elle demande", en: "she asks", example: "Elle demande à son ami de l’aider.", exampleEn: "She asks her friend to help her.", negative: "Elle ne demande pas à son ami de l’aider.", negativeEn: "She does not ask her friend to help her." },
      { pronoun: "nous", form: "demandons", full: "nous demandons", en: "we ask", example: "Nous demandons le prix.", exampleEn: "We ask the price.", negative: "Nous ne demandons pas le prix.", negativeEn: "We do not ask the price." },
      { pronoun: "vous", form: "demandez", full: "vous demandez", en: "you ask", example: "Vous demandez au professeur de répéter.", exampleEn: "You ask the teacher to repeat.", negative: "Vous ne demandez pas au professeur de répéter.", negativeEn: "You do not ask the teacher to repeat." },
      { pronoun: "ils", form: "demandent", full: "ils demandent", en: "they ask", example: "Ils demandent à leurs parents de venir.", exampleEn: "They ask their parents to come.", negative: "Ils ne demandent pas à leurs parents de venir.", negativeEn: "They do not ask their parents to come." },
      { pronoun: "elles", form: "demandent", full: "elles demandent", en: "they ask", example: "Elles demandent une réponse.", exampleEn: "They ask for an answer.", negative: "Elles ne demandent pas de réponse.", negativeEn: "They do not ask for an answer." }
    ];

    const jouerRows = [
      {
        pronoun: "je",
        form: "joue",
        full: "je joue",
        en: "I play",
        examples: [
          { id: "jouer-a-au-play-a-sport-or-game", meaning: "jouer à / au = play a sport or game", fr: "Je joue au tennis.", en: "I play tennis.", negative: "Je ne joue pas au tennis.", negativeEn: "I do not play tennis." },
          { id: "jouer-de-play-an-instrument", meaning: "jouer de = play an instrument", fr: "Je joue de la guitare.", en: "I play guitar.", negative: "Je ne joue pas de guitare.", negativeEn: "I do not play guitar." }
        ]
      },
      { pronoun: "tu", form: "joues", full: "tu joues", en: "you play", example: "Tu joues aux cartes.", exampleEn: "You are playing cards.", negative: "Tu ne joues pas aux cartes.", negativeEn: "You are not playing cards.", question: "À quoi joues-tu ?" },
      { pronoun: "il", form: "joue", full: "il joue", en: "he plays", example: "Il joue au foot.", exampleEn: "He plays soccer.", negative: "Il ne joue pas au foot.", negativeEn: "He does not play soccer." },
      { pronoun: "elle", form: "joue", full: "elle joue", en: "she plays", example: "Elle joue du piano.", exampleEn: "She plays piano.", negative: "Elle ne joue pas de piano.", negativeEn: "She does not play piano." },
      { pronoun: "nous", form: "jouons", full: "nous jouons", en: "we play", example: "Nous jouons ensemble.", exampleEn: "We play together.", negative: "Nous ne jouons pas ensemble.", negativeEn: "We do not play together." },
      { pronoun: "vous", form: "jouez", full: "vous jouez", en: "you play", example: "Vous jouez au basket.", exampleEn: "You play basketball.", negative: "Vous ne jouez pas au basket.", negativeEn: "You do not play basketball." },
      { pronoun: "ils", form: "jouent", full: "ils jouent", en: "they play", example: "Ils jouent de la trompette.", exampleEn: "They play trumpet.", negative: "Ils ne jouent pas de trompette.", negativeEn: "They do not play trumpet." },
      { pronoun: "elles", form: "jouent", full: "elles jouent", en: "they play", example: "Elles jouent aux échecs.", exampleEn: "They play chess.", negative: "Elles ne jouent pas aux échecs.", negativeEn: "They do not play chess." }
    ];

    const nagerRows = [
      { pronoun: "je", form: "nage", full: "je nage", en: "I swim", example: "Je nage le matin.", exampleEn: "I swim in the morning.", negative: "Je ne nage pas le matin.", negativeEn: "I do not swim in the morning." },
      { pronoun: "tu", form: "nages", full: "tu nages", en: "you swim", example: "Tu nages souvent.", exampleEn: "You swim often.", negative: "Tu ne nages pas souvent.", negativeEn: "You do not swim often.", question: "Quand nages-tu ?" },
      { pronoun: "il", form: "nage", full: "il nage", en: "he swims", example: "Il nage dans la piscine.", exampleEn: "He swims in the pool.", negative: "Il ne nage pas dans la piscine.", negativeEn: "He does not swim in the pool." },
      { pronoun: "elle", form: "nage", full: "elle nage", en: "she swims", example: "Elle nage très bien.", exampleEn: "She swims very well.", negative: "Elle ne nage pas très bien.", negativeEn: "She does not swim very well." },
      { pronoun: "nous", form: "nageons", full: "nous nageons", en: "we swim", example: "Nous nageons à la plage.", exampleEn: "We swim at the beach.", negative: "Nous ne nageons pas à la plage.", negativeEn: "We do not swim at the beach." },
      { pronoun: "vous", form: "nagez", full: "vous nagez", en: "you swim", example: "Vous nagez tous les jours.", exampleEn: "You swim every day.", negative: "Vous ne nagez pas tous les jours.", negativeEn: "You do not swim every day." },
      { pronoun: "ils", form: "nagent", full: "ils nagent", en: "they swim", example: "Ils nagent dans le lac.", exampleEn: "They swim in the lake.", negative: "Ils ne nagent pas dans le lac.", negativeEn: "They do not swim in the lake." },
      { pronoun: "elles", form: "nagent", full: "elles nagent", en: "they swim", example: "Elles nagent après le travail.", exampleEn: "They swim after work.", negative: "Elles ne nagent pas après le travail.", negativeEn: "They do not swim after work." }
    ];

    const seLaverRows = [
      { pronoun: "je", form: "me lave", full: "je me lave", en: "I wash myself", example: "Je me lave le matin.", exampleEn: "I wash myself in the morning.", negative: "Je ne me lave pas le matin.", negativeEn: "I do not wash myself in the morning." },
      { pronoun: "tu", form: "te laves", full: "tu te laves", en: "you wash yourself", example: "Tu te laves avant le dîner.", exampleEn: "You wash yourself before dinner.", negative: "Tu ne te laves pas avant le dîner.", negativeEn: "You do not wash yourself before dinner.", question: "Te laves-tu avant le dîner ?" },
      { pronoun: "il", form: "se lave", full: "il se lave", en: "he washes himself", example: "Il se lave les mains.", exampleEn: "He washes his hands.", negative: "Il ne se lave pas les mains.", negativeEn: "He does not wash his hands." },
      { pronoun: "elle", form: "se lave", full: "elle se lave", en: "she washes herself", example: "Elle se lave le visage.", exampleEn: "She washes her face.", negative: "Elle ne se lave pas le visage.", negativeEn: "She does not wash her face." },
      { pronoun: "nous", form: "nous lavons", full: "nous nous lavons", en: "we wash ourselves", example: "Nous nous lavons après le sport.", exampleEn: "We wash ourselves after sports.", negative: "Nous ne nous lavons pas après le sport.", negativeEn: "We do not wash ourselves after sports." },
      { pronoun: "vous", form: "vous lavez", full: "vous vous lavez", en: "you wash yourself / yourselves", example: "Vous vous lavez ici.", exampleEn: "You wash yourself here.", negative: "Vous ne vous lavez pas ici.", negativeEn: "You do not wash yourself here." },
      { pronoun: "ils", form: "se lavent", full: "ils se lavent", en: "they wash themselves", example: "Ils se lavent vite.", exampleEn: "They wash quickly.", negative: "Ils ne se lavent pas vite.", negativeEn: "They do not wash quickly." },
      { pronoun: "elles", form: "se lavent", full: "elles se lavent", en: "they wash themselves", example: "Elles se lavent avant de sortir.", exampleEn: "They wash before going out.", negative: "Elles ne se lavent pas avant de sortir.", negativeEn: "They do not wash before going out." }
    ];

    const seLeverRows = [
      { pronoun: "je", form: "me lève", full: "je me lève", en: "I get up", example: "Je me lève tôt.", exampleEn: "I get up early.", negative: "Je ne me lève pas tôt.", negativeEn: "I do not get up early." },
      { pronoun: "tu", form: "te lèves", full: "tu te lèves", en: "you get up", example: "Tu te lèves à sept heures.", exampleEn: "You get up at seven.", negative: "Tu ne te lèves pas à sept heures.", negativeEn: "You do not get up at seven.", question: "À quelle heure te lèves-tu ?" },
      { pronoun: "il", form: "se lève", full: "il se lève", en: "he gets up", example: "Il se lève l’après-midi.", exampleEn: "He gets up in the afternoon.", negative: "Il ne se lève pas l’après-midi.", negativeEn: "He does not get up in the afternoon." },
      { pronoun: "elle", form: "se lève", full: "elle se lève", en: "she gets up", example: "Elle se lève avant moi.", exampleEn: "She gets up before me.", negative: "Elle ne se lève pas avant moi.", negativeEn: "She does not get up before me." },
      { pronoun: "nous", form: "nous levons", full: "nous nous levons", en: "we get up", example: "Nous nous levons ensemble.", exampleEn: "We get up together.", negative: "Nous ne nous levons pas ensemble.", negativeEn: "We do not get up together." },
      { pronoun: "vous", form: "vous levez", full: "vous vous levez", en: "you get up", example: "Vous vous levez tard le dimanche.", exampleEn: "You get up late on Sundays.", negative: "Vous ne vous levez pas tard le dimanche.", negativeEn: "You do not get up late on Sundays." },
      { pronoun: "ils", form: "se lèvent", full: "ils se lèvent", en: "they get up", example: "Ils se lèvent à huit heures.", exampleEn: "They get up at eight o’clock.", negative: "Ils ne se lèvent pas à huit heures.", negativeEn: "They do not get up at eight o’clock." },
      { pronoun: "elles", form: "se lèvent", full: "elles se lèvent", en: "they get up", example: "Elles se lèvent tôt pour travailler.", exampleEn: "They get up early to work.", negative: "Elles ne se lèvent pas tôt pour travailler.", negativeEn: "They do not get up early to work." }
    ];

    const seReposerRows = [
      { pronoun: "je", form: "me repose", full: "je me repose", en: "I rest", example: "Je me repose après le travail.", exampleEn: "I rest after work.", negative: "Je ne me repose pas après le travail.", negativeEn: "I do not rest after work." },
      { pronoun: "tu", form: "te reposes", full: "tu te reposes", en: "you rest", example: "Tu te reposes ce week-end.", exampleEn: "You are resting this weekend.", negative: "Tu ne te reposes pas ce week-end.", negativeEn: "You are not resting this weekend.", question: "Te reposes-tu ce week-end ?" },
      { pronoun: "il", form: "se repose", full: "il se repose", en: "he rests", example: "Il se repose dans sa chambre.", exampleEn: "He rests in his room.", negative: "Il ne se repose pas dans sa chambre.", negativeEn: "He does not rest in his room." },
      { pronoun: "elle", form: "se repose", full: "elle se repose", en: "she rests", example: "Elle se repose un peu.", exampleEn: "She rests a little.", negative: "Elle ne se repose pas beaucoup.", negativeEn: "She does not rest much." },
      { pronoun: "nous", form: "nous reposons", full: "nous nous reposons", en: "we rest", example: "Nous nous reposons à midi.", exampleEn: "We rest at noon.", negative: "Nous ne nous reposons pas à midi.", negativeEn: "We do not rest at noon." },
      { pronoun: "vous", form: "vous reposez", full: "vous vous reposez", en: "you rest", example: "Vous vous reposez ici.", exampleEn: "You rest here.", negative: "Vous ne vous reposez pas ici.", negativeEn: "You do not rest here." },
      { pronoun: "ils", form: "se reposent", full: "ils se reposent", en: "they rest", example: "Ils se reposent après le cours.", exampleEn: "They rest after class.", negative: "Ils ne se reposent pas après le cours.", negativeEn: "They do not rest after class." },
      { pronoun: "elles", form: "se reposent", full: "elles se reposent", en: "they rest", example: "Elles se reposent le dimanche.", exampleEn: "They rest on Sundays.", negative: "Elles ne se reposent pas le dimanche.", negativeEn: "They do not rest on Sundays." }
    ];

    const sAppelerRows = [
      { pronoun: "je", form: "m’appelle", full: "je m’appelle", en: "my name is", example: "Je m’appelle Chen.", exampleEn: "My name is Chen.", negative: "Je ne m’appelle pas Chen.", negativeEn: "My name is not Chen." },
      { pronoun: "tu", form: "t’appelles", full: "tu t’appelles", en: "your name is", example: "Tu t’appelles Marie.", exampleEn: "Your name is Marie.", negative: "Tu ne t’appelles pas Marie.", negativeEn: "Your name is not Marie.", question: "Comment t’appelles-tu ?" },
      { pronoun: "il", form: "s’appelle", full: "il s’appelle", en: "his name is", example: "Il s’appelle Paul.", exampleEn: "His name is Paul.", negative: "Il ne s’appelle pas Paul.", negativeEn: "His name is not Paul." },
      { pronoun: "elle", form: "s’appelle", full: "elle s’appelle", en: "her name is", example: "Elle s’appelle Julie.", exampleEn: "Her name is Julie.", negative: "Elle ne s’appelle pas Julie.", negativeEn: "Her name is not Julie." },
      { pronoun: "nous", form: "nous appelons", full: "nous nous appelons", en: "we are called", example: "Nous nous appelons Paul et Marie.", exampleEn: "We are called Paul and Marie.", negative: "Nous ne nous appelons pas Paul et Marie.", negativeEn: "We are not called Paul and Marie." },
      { pronoun: "vous", form: "vous appelez", full: "vous vous appelez", en: "your name is / you call yourselves", example: "Vous vous appelez Martin.", exampleEn: "Your name is Martin.", negative: "Vous ne vous appelez pas Martin.", negativeEn: "Your name is not Martin.", question: "Comment vous appelez-vous ?" },
      { pronoun: "ils", form: "s’appellent", full: "ils s’appellent", en: "their names are", example: "Ils s’appellent Marc et Luc.", exampleEn: "Their names are Marc and Luc.", negative: "Ils ne s’appellent pas Marc et Luc.", negativeEn: "Their names are not Marc and Luc." },
      { pronoun: "elles", form: "s’appellent", full: "elles s’appellent", en: "their names are", example: "Elles s’appellent Anna et Léa.", exampleEn: "Their names are Anna and Lea.", negative: "Elles ne s’appellent pas Anna et Léa.", negativeEn: "Their names are not Anna and Lea." }
    ];

    const sHabillerRows = [
      { pronoun: "je", form: "m’habille", full: "je m’habille", en: "I get dressed", example: "Je m’habille vite.", exampleEn: "I get dressed quickly.", negative: "Je ne m’habille pas vite.", negativeEn: "I do not get dressed quickly." },
      { pronoun: "tu", form: "t’habilles", full: "tu t’habilles", en: "you get dressed", example: "Tu t’habilles pour sortir.", exampleEn: "You are getting dressed to go out.", negative: "Tu ne t’habilles pas pour sortir.", negativeEn: "You are not getting dressed to go out.", question: "T’habilles-tu pour sortir ?" },
      { pronoun: "il", form: "s’habille", full: "il s’habille", en: "he gets dressed", example: "Il s’habille en noir.", exampleEn: "He dresses in black.", negative: "Il ne s’habille pas en noir.", negativeEn: "He does not dress in black." },
      { pronoun: "elle", form: "s’habille", full: "elle s’habille", en: "she gets dressed", example: "Elle s’habille pour le travail.", exampleEn: "She gets dressed for work.", negative: "Elle ne s’habille pas pour le travail.", negativeEn: "She does not get dressed for work." },
      { pronoun: "nous", form: "nous habillons", full: "nous nous habillons", en: "we get dressed", example: "Nous nous habillons avant le petit-déjeuner.", exampleEn: "We get dressed before breakfast.", negative: "Nous ne nous habillons pas avant le petit-déjeuner.", negativeEn: "We do not get dressed before breakfast." },
      { pronoun: "vous", form: "vous habillez", full: "vous vous habillez", en: "you get dressed", example: "Vous vous habillez maintenant.", exampleEn: "You get dressed now.", negative: "Vous ne vous habillez pas maintenant.", negativeEn: "You do not get dressed now." },
      { pronoun: "ils", form: "s’habillent", full: "ils s’habillent", en: "they get dressed", example: "Ils s’habillent seuls.", exampleEn: "They get dressed by themselves.", negative: "Ils ne s’habillent pas seuls.", negativeEn: "They do not get dressed by themselves." },
      { pronoun: "elles", form: "s’habillent", full: "elles s’habillent", en: "they get dressed", example: "Elles s’habillent pour la fête.", exampleEn: "They get dressed for the party.", negative: "Elles ne s’habillent pas pour la fête.", negativeEn: "They do not get dressed for the party." }
    ];

    const seTrouverRows = [
      { pronoun: "je", form: "me trouve", full: "je me trouve", en: "I am located / find myself", example: "Je me trouve devant la gare.", exampleEn: "I am in front of the train station.", negative: "Je ne me trouve pas devant la gare.", negativeEn: "I am not in front of the train station.", question: "Où est-ce que je me trouve ?" },
      { pronoun: "tu", form: "te trouves", full: "tu te trouves", en: "you are located / find yourself", example: "Tu te trouves près du métro.", exampleEn: "You are near the metro.", negative: "Tu ne te trouves pas près du métro.", negativeEn: "You are not near the metro.", question: "Te trouves-tu près du métro ?" },
      { pronoun: "il", form: "se trouve", full: "il se trouve", en: "he / it is located", example: "Le musée se trouve au centre-ville.", exampleEn: "The museum is located downtown.", negative: "Le musée ne se trouve pas au centre-ville.", negativeEn: "The museum is not located downtown.", question: "Où se trouve le musée ?" },
      { pronoun: "elle", form: "se trouve", full: "elle se trouve", en: "she / it is located", example: "La banque se trouve en face de l’école.", exampleEn: "The bank is located across from the school.", negative: "La banque ne se trouve pas en face de l’école.", negativeEn: "The bank is not located across from the school.", question: "La banque se trouve-t-elle en face de l’école ?" },
      { pronoun: "nous", form: "nous trouvons", full: "nous nous trouvons", en: "we are located / find ourselves", example: "Nous nous trouvons dans une petite rue.", exampleEn: "We are on a small street.", negative: "Nous ne nous trouvons pas dans une petite rue.", negativeEn: "We are not on a small street.", question: "Nous trouvons-nous dans une petite rue ?" },
      { pronoun: "vous", form: "vous trouvez", full: "vous vous trouvez", en: "you are located / find yourself", example: "Vous vous trouvez au coin de la rue.", exampleEn: "You are at the street corner.", negative: "Vous ne vous trouvez pas au coin de la rue.", negativeEn: "You are not at the street corner.", question: "Où vous trouvez-vous ?" },
      { pronoun: "ils", form: "se trouvent", full: "ils se trouvent", en: "they are located", example: "Les toilettes se trouvent au fond du couloir.", exampleEn: "The restrooms are at the end of the hallway.", negative: "Les toilettes ne se trouvent pas au fond du couloir.", negativeEn: "The restrooms are not at the end of the hallway.", question: "Où se trouvent les toilettes ?" },
      { pronoun: "elles", form: "se trouvent", full: "elles se trouvent", en: "they are located", example: "Les clés se trouvent sur la table.", exampleEn: "The keys are on the table.", negative: "Les clés ne se trouvent pas sur la table.", negativeEn: "The keys are not on the table.", question: "Les clés se trouvent-elles sur la table ?" }
    ];

    const sePasserRows = [
      { pronoun: "je", form: "me passe", full: "je me passe", ipa: "/ʒə mə pas/", en: "I do without", example: "Je me passe de sucre dans mon café.", exampleEn: "I do without sugar in my coffee.", negative: "Je ne me passe pas de sucre dans mon café.", negativeEn: "I do not do without sugar in my coffee.", question: "De quoi est-ce que je me passe dans mon café ?" },
      { pronoun: "tu", form: "te passes", full: "tu te passes", ipa: "/ty tə pas/", en: "you do without", example: "Tu te passes de voiture en ville.", exampleEn: "You manage without a car in the city.", negative: "Tu ne te passes pas de voiture en ville.", negativeEn: "You do not manage without a car in the city.", question: "Te passes-tu de voiture en ville ?" },
      { pronoun: "il", form: "se passe", full: "il se passe", ipa: "/il sə pas/", en: "something happens / is happening", example: "Il se passe quelque chose d’étrange ici.", exampleEn: "Something strange is happening here.", negative: "Il ne se passe rien d’étrange ici.", negativeEn: "Nothing strange is happening here.", question: "Que se passe-t-il ici ?" },
      { pronoun: "elle", form: "se passe", full: "elle se passe", ipa: "/ɛl sə pas/", en: "it happens / goes", example: "La soirée se passe bien.", exampleEn: "The evening is going well.", negative: "La soirée ne se passe pas bien.", negativeEn: "The evening is not going well.", question: "Comment se passe la soirée ?" },
      { pronoun: "nous", form: "nous passons", full: "nous nous passons", ipa: "/nu nu pa.sɔ̃/", en: "we do without", example: "Nous nous passons de télévision pendant la semaine.", exampleEn: "We do without television during the week.", negative: "Nous ne nous passons pas de télévision pendant la semaine.", negativeEn: "We do not do without television during the week.", question: "Est-ce que nous nous passons de télévision pendant la semaine ?" },
      { pronoun: "vous", form: "vous passez", full: "vous vous passez", ipa: "/vu vu pa.se/", en: "you do without", example: "Vous vous passez d’aide pour ce projet.", exampleEn: "You manage without help for this project.", negative: "Vous ne vous passez pas d’aide pour ce projet.", negativeEn: "You do not manage without help for this project.", question: "Vous passez-vous d’aide pour ce projet ?" },
      { pronoun: "ils", form: "se passent", full: "ils se passent", ipa: "/il sə pas/", en: "they do without", example: "Ils se passent de chauffage au printemps.", exampleEn: "They do without heating in spring.", negative: "Ils ne se passent pas de chauffage au printemps.", negativeEn: "They do not do without heating in spring.", question: "Se passent-ils de chauffage au printemps ?" },
      { pronoun: "elles", form: "se passent", full: "elles se passent", ipa: "/ɛl sə pas/", en: "they do without", example: "Elles se passent de dessert.", exampleEn: "They do without dessert.", negative: "Elles ne se passent pas de dessert.", negativeEn: "They do not do without dessert.", question: "De quoi se passent-elles après le dîner ?" }
    ];

    const sePromenerRows = [
      { pronoun: "je", form: "me promène", full: "je me promène", en: "I take a walk / stroll", example: "Je me promène dans le parc.", exampleEn: "I take a walk in the park.", negative: "Je ne me promène pas dans le parc.", negativeEn: "I do not take a walk in the park.", question: "Où est-ce que je me promène ?" },
      { pronoun: "tu", form: "te promènes", full: "tu te promènes", en: "you take a walk / stroll", example: "Tu te promènes après le déjeuner.", exampleEn: "You take a walk after lunch.", negative: "Tu ne te promènes pas après le déjeuner.", negativeEn: "You do not take a walk after lunch.", question: "Te promènes-tu après le déjeuner ?" },
      { pronoun: "il", form: "se promène", full: "il se promène", en: "he takes a walk / strolls", example: "Il se promène avec son chien.", exampleEn: "He takes a walk with his dog.", negative: "Il ne se promène pas avec son chien.", negativeEn: "He does not take a walk with his dog.", question: "Avec qui se promène-t-il ?" },
      { pronoun: "elle", form: "se promène", full: "elle se promène", en: "she takes a walk / strolls", example: "Elle se promène près de la rivière.", exampleEn: "She takes a walk near the river.", negative: "Elle ne se promène pas près de la rivière.", negativeEn: "She does not take a walk near the river.", question: "Où se promène-t-elle ?" },
      { pronoun: "nous", form: "nous promenons", full: "nous nous promenons", en: "we take a walk / stroll", example: "Nous nous promenons le soir.", exampleEn: "We take a walk in the evening.", negative: "Nous ne nous promenons pas le soir.", negativeEn: "We do not take a walk in the evening.", question: "Quand nous promenons-nous ?" },
      { pronoun: "vous", form: "vous promenez", full: "vous vous promenez", en: "you take a walk / stroll", example: "Vous vous promenez en ville.", exampleEn: "You take a walk downtown.", negative: "Vous ne vous promenez pas en ville.", negativeEn: "You do not take a walk downtown.", question: "Vous promenez-vous en ville ?" },
      { pronoun: "ils", form: "se promènent", full: "ils se promènent", en: "they take a walk / stroll", example: "Ils se promènent tous les matins.", exampleEn: "They take a walk every morning.", negative: "Ils ne se promènent pas tous les matins.", negativeEn: "They do not take a walk every morning.", question: "Quand se promènent-ils ?" },
      { pronoun: "elles", form: "se promènent", full: "elles se promènent", en: "they take a walk / stroll", example: "Elles se promènent au bord de la mer.", exampleEn: "They take a walk by the sea.", negative: "Elles ne se promènent pas au bord de la mer.", negativeEn: "They do not take a walk by the sea.", question: "Où se promènent-elles ?" }
    ];

    const seRappelerRows = [
      { pronoun: "je", form: "me rappelle", full: "je me rappelle", ipa: "/ʒə mə ʁa.pɛl/", en: "I remember", example: "Je me rappelle cette adresse.", exampleEn: "I remember this address.", negative: "Je ne me rappelle pas cette adresse.", negativeEn: "I do not remember this address.", question: "Quelle adresse est-ce que je me rappelle ?" },
      { pronoun: "tu", form: "te rappelles", full: "tu te rappelles", ipa: "/ty tə ʁa.pɛl/", en: "you remember", example: "Tu te rappelles notre premier cours.", exampleEn: "You remember our first class.", negative: "Tu ne te rappelles pas notre premier cours.", negativeEn: "You do not remember our first class.", question: "Te rappelles-tu notre premier cours ?" },
      { pronoun: "il", form: "se rappelle", full: "il se rappelle", ipa: "/il sə ʁa.pɛl/", en: "he remembers", example: "Il se rappelle le nom du restaurant.", exampleEn: "He remembers the restaurant’s name.", negative: "Il ne se rappelle pas le nom du restaurant.", negativeEn: "He does not remember the restaurant’s name.", question: "Quel nom se rappelle-t-il ?" },
      { pronoun: "elle", form: "se rappelle", full: "elle se rappelle", ipa: "/ɛl sə ʁa.pɛl/", en: "she remembers", example: "Elle se rappelle avoir fermé la porte.", exampleEn: "She remembers closing the door.", negative: "Elle ne se rappelle pas avoir fermé la porte.", negativeEn: "She does not remember closing the door.", question: "Que se rappelle-t-elle avoir fait ?" },
      { pronoun: "nous", form: "nous rappelons", full: "nous nous rappelons", ipa: "/nu nu ʁa.pə.lɔ̃/", en: "we remember", example: "Nous nous rappelons cette chanson.", exampleEn: "We remember this song.", negative: "Nous ne nous rappelons pas cette chanson.", negativeEn: "We do not remember this song.", question: "Quelle chanson nous rappelons-nous ?" },
      { pronoun: "vous", form: "vous rappelez", full: "vous vous rappelez", ipa: "/vu vu ʁa.pə.le/", en: "you remember", example: "Vous vous rappelez ce quartier.", exampleEn: "You remember this neighborhood.", negative: "Vous ne vous rappelez pas ce quartier.", negativeEn: "You do not remember this neighborhood.", question: "Vous rappelez-vous ce quartier ?" },
      { pronoun: "ils", form: "se rappellent", full: "ils se rappellent", ipa: "/il sə ʁa.pɛl/", en: "they remember", example: "Ils se rappellent leur professeur de français.", exampleEn: "They remember their French teacher.", negative: "Ils ne se rappellent pas leur professeur de français.", negativeEn: "They do not remember their French teacher.", question: "Quel professeur se rappellent-ils ?" },
      { pronoun: "elles", form: "se rappellent", full: "elles se rappellent", ipa: "/ɛl sə ʁa.pɛl/", en: "they remember", example: "Elles se rappellent ces vacances.", exampleEn: "They remember that vacation.", negative: "Elles ne se rappellent pas ces vacances.", negativeEn: "They do not remember that vacation.", question: "Quelles vacances se rappellent-elles ?" }
    ];

    const sAimerRows = [
      { pronoun: "je", form: "m’aime", full: "je m’aime", ipa: "/ʒə mɛm/", en: "I love myself", example: "Je m’aime comme je suis.", exampleEn: "I love myself as I am.", negative: "Je ne m’aime pas comme je suis.", negativeEn: "I do not love myself as I am.", question: "Est-ce que je m’aime comme je suis ?" },
      { pronoun: "tu", form: "t’aimes", full: "tu t’aimes", ipa: "/ty tɛm/", en: "you love yourself", example: "Tu t’aimes beaucoup.", exampleEn: "You love yourself a lot.", negative: "Tu ne t’aimes pas beaucoup.", negativeEn: "You do not love yourself very much.", question: "Est-ce que tu t’aimes beaucoup ?" },
      { pronoun: "il", form: "s’aime", full: "il s’aime", ipa: "/il sɛm/", en: "he loves himself", example: "Il s’aime tel qu’il est.", exampleEn: "He loves himself as he is.", negative: "Il ne s’aime pas tel qu’il est.", negativeEn: "He does not love himself as he is.", question: "S’aime-t-il tel qu’il est ?" },
      { pronoun: "elle", form: "s’aime", full: "elle s’aime", ipa: "/ɛl sɛm/", en: "she loves herself", example: "Elle s’aime comme elle est.", exampleEn: "She loves herself as she is.", negative: "Elle ne s’aime pas comme elle est.", negativeEn: "She does not love herself as she is.", question: "Est-ce qu’elle s’aime comme elle est ?" },
      { pronoun: "nous", form: "nous aimons", full: "nous nous aimons", ipa: "/nu nu.z‿ɛ.mɔ̃/", en: "we love each other", example: "Nous nous aimons depuis longtemps.", exampleEn: "We have loved each other for a long time.", negative: "Nous ne nous aimons pas depuis longtemps.", negativeEn: "We have not loved each other for a long time.", question: "Est-ce que nous nous aimons depuis longtemps ?" },
      { pronoun: "vous", form: "vous aimez", full: "vous vous aimez", ipa: "/vu vu.z‿ɛ.me/", en: "you love each other / yourself", example: "Vous vous aimez beaucoup.", exampleEn: "You love each other a lot.", negative: "Vous ne vous aimez pas beaucoup.", negativeEn: "You do not love each other very much.", question: "Est-ce que vous vous aimez beaucoup ?" },
      { pronoun: "ils", form: "s’aiment", full: "ils s’aiment", ipa: "/il sɛm/", en: "they love each other", example: "Ils s’aiment vraiment.", exampleEn: "They truly love each other.", negative: "Ils ne s’aiment pas vraiment.", negativeEn: "They do not truly love each other.", question: "S’aiment-ils vraiment ?" },
      { pronoun: "elles", form: "s’aiment", full: "elles s’aiment", ipa: "/ɛl sɛm/", en: "they love each other", example: "Elles s’aiment depuis l’enfance.", exampleEn: "They have loved each other since childhood.", negative: "Elles ne s’aiment pas depuis l’enfance.", negativeEn: "They have not loved each other since childhood.", question: "Depuis quand s’aiment-elles ?" }
    ];

    const seConnaitreRows = [
      { pronoun: "je", form: "me connais", full: "je me connais", ipa: "/ʒə mə kɔ.nɛ/", en: "I know myself", example: "Je me connais bien.", exampleEn: "I know myself well.", negative: "Je ne me connais pas bien.", negativeEn: "I do not know myself well.", question: "Est-ce que je me connais bien ?" },
      { pronoun: "tu", form: "te connais", full: "tu te connais", ipa: "/ty tə kɔ.nɛ/", en: "you know yourself", example: "Tu te connais mieux maintenant.", exampleEn: "You know yourself better now.", negative: "Tu ne te connais pas mieux maintenant.", negativeEn: "You do not know yourself better now.", question: "Est-ce que tu te connais mieux maintenant ?" },
      { pronoun: "il", form: "se connaît", full: "il se connaît", ipa: "/il sə kɔ.nɛ/", en: "he knows himself", example: "Il se connaît très bien.", exampleEn: "He knows himself very well.", negative: "Il ne se connaît pas très bien.", negativeEn: "He does not know himself very well.", question: "Se connaît-il très bien ?" },
      { pronoun: "elle", form: "se connaît", full: "elle se connaît", ipa: "/ɛl sə kɔ.nɛ/", en: "she knows herself", example: "Elle se connaît bien.", exampleEn: "She knows herself well.", negative: "Elle ne se connaît pas bien.", negativeEn: "She does not know herself well.", question: "Est-ce qu’elle se connaît bien ?" },
      { pronoun: "nous", form: "nous connaissons", full: "nous nous connaissons", ipa: "/nu nu kɔ.nɛ.sɔ̃/", en: "we know each other", example: "Nous nous connaissons depuis l’école.", exampleEn: "We have known each other since school.", negative: "Nous ne nous connaissons pas depuis l’école.", negativeEn: "We have not known each other since school.", question: "Est-ce que nous nous connaissons depuis l’école ?" },
      { pronoun: "vous", form: "vous connaissez", full: "vous vous connaissez", ipa: "/vu vu kɔ.nɛ.se/", en: "you know each other / yourself", example: "Vous vous connaissez bien.", exampleEn: "You know each other well.", negative: "Vous ne vous connaissez pas bien.", negativeEn: "You do not know each other well.", question: "Est-ce que vous vous connaissez bien ?" },
      { pronoun: "ils", form: "se connaissent", full: "ils se connaissent", ipa: "/il sə kɔ.nɛs/", en: "they know each other", example: "Ils se connaissent bien.", exampleEn: "They know each other well.", negative: "Ils ne se connaissent pas bien.", negativeEn: "They do not know each other well.", question: "Se connaissent-ils bien ?" },
      { pronoun: "elles", form: "se connaissent", full: "elles se connaissent", ipa: "/ɛl sə kɔ.nɛs/", en: "they know each other", example: "Elles se connaissent depuis longtemps.", exampleEn: "They have known each other for a long time.", negative: "Elles ne se connaissent pas depuis longtemps.", negativeEn: "They have not known each other for a long time.", question: "Depuis quand se connaissent-elles ?" }
    ];

    const seMarierRows = [
      { pronoun: "je", form: "me marie", full: "je me marie", ipa: "/ʒə mə ma.ʁi/", en: "I am getting married", example: "Je me marie en juin.", exampleEn: "I am getting married in June.", negative: "Je ne me marie pas en juin.", negativeEn: "I am not getting married in June.", question: "Est-ce que je me marie en juin ?" },
      { pronoun: "tu", form: "te maries", full: "tu te maries", ipa: "/ty tə ma.ʁi/", en: "you are getting married", example: "Tu te maries avec Paul.", exampleEn: "You are getting married to Paul.", negative: "Tu ne te maries pas avec Paul.", negativeEn: "You are not getting married to Paul.", question: "Avec qui te maries-tu ?" },
      { pronoun: "il", form: "se marie", full: "il se marie", ipa: "/il sə ma.ʁi/", en: "he is getting married", example: "Il se marie cet été.", exampleEn: "He is getting married this summer.", negative: "Il ne se marie pas cet été.", negativeEn: "He is not getting married this summer.", question: "Quand se marie-t-il ?" },
      { pronoun: "elle", form: "se marie", full: "elle se marie", ipa: "/ɛl sə ma.ʁi/", en: "she is getting married", example: "Elle se marie à la mairie.", exampleEn: "She is getting married at city hall.", negative: "Elle ne se marie pas à la mairie.", negativeEn: "She is not getting married at city hall.", question: "Où se marie-t-elle ?" },
      { pronoun: "nous", form: "nous marions", full: "nous nous marions", ipa: "/nu nu ma.ʁjɔ̃/", en: "we are getting married", example: "Nous nous marions en septembre.", exampleEn: "We are getting married in September.", negative: "Nous ne nous marions pas en septembre.", negativeEn: "We are not getting married in September.", question: "Est-ce que nous nous marions en septembre ?" },
      { pronoun: "vous", form: "vous mariez", full: "vous vous mariez", ipa: "/vu vu ma.ʁje/", en: "you are getting married", example: "Vous vous mariez bientôt.", exampleEn: "You are getting married soon.", negative: "Vous ne vous mariez pas bientôt.", negativeEn: "You are not getting married soon.", question: "Vous mariez-vous bientôt ?" },
      { pronoun: "ils", form: "se marient", full: "ils se marient", ipa: "/il sə ma.ʁi/", en: "they are getting married", example: "Ils se marient samedi.", exampleEn: "They are getting married on Saturday.", negative: "Ils ne se marient pas samedi.", negativeEn: "They are not getting married on Saturday.", question: "Se marient-ils samedi ?" },
      { pronoun: "elles", form: "se marient", full: "elles se marient", ipa: "/ɛl sə ma.ʁi/", en: "they are getting married", example: "Elles se marient après leurs études.", exampleEn: "They are getting married after their studies.", negative: "Elles ne se marient pas après leurs études.", negativeEn: "They are not getting married after their studies.", question: "Quand se marient-elles ?" }
    ];

    const seVoirRows = [
      { pronoun: "je", form: "me vois", full: "je me vois", ipa: "/ʒə mə vwa/", en: "I see myself", example: "Je me vois dans le miroir.", exampleEn: "I see myself in the mirror.", negative: "Je ne me vois pas dans le miroir.", negativeEn: "I do not see myself in the mirror.", question: "Est-ce que je me vois dans le miroir ?" },
      { pronoun: "tu", form: "te vois", full: "tu te vois", ipa: "/ty tə vwa/", en: "you see yourself", example: "Tu te vois dans la photo.", exampleEn: "You see yourself in the photo.", negative: "Tu ne te vois pas dans la photo.", negativeEn: "You do not see yourself in the photo.", question: "Te vois-tu dans la photo ?" },
      { pronoun: "il", form: "se voit", full: "il se voit", ipa: "/il sə vwa/", en: "he sees himself", example: "Il se voit dans le miroir.", exampleEn: "He sees himself in the mirror.", negative: "Il ne se voit pas dans le miroir.", negativeEn: "He does not see himself in the mirror.", question: "Se voit-il dans le miroir ?" },
      { pronoun: "elle", form: "se voit", full: "elle se voit", ipa: "/ɛl sə vwa/", en: "she sees herself", example: "Elle se voit sur l’écran.", exampleEn: "She sees herself on the screen.", negative: "Elle ne se voit pas sur l’écran.", negativeEn: "She does not see herself on the screen.", question: "Est-ce qu’elle se voit sur l’écran ?" },
      { pronoun: "nous", form: "nous voyons", full: "nous nous voyons", ipa: "/nu nu vwa.jɔ̃/", en: "we see each other", example: "Nous nous voyons chaque semaine.", exampleEn: "We see each other every week.", negative: "Nous ne nous voyons pas chaque semaine.", negativeEn: "We do not see each other every week.", question: "Est-ce que nous nous voyons chaque semaine ?" },
      { pronoun: "vous", form: "vous voyez", full: "vous vous voyez", ipa: "/vu vu vwa.je/", en: "you see each other / yourself", example: "Vous vous voyez souvent.", exampleEn: "You see each other often.", negative: "Vous ne vous voyez pas souvent.", negativeEn: "You do not see each other often.", question: "Vous voyez-vous souvent ?" },
      { pronoun: "ils", form: "se voient", full: "ils se voient", ipa: "/il sə vwa/", en: "they see each other", example: "Ils se voient souvent.", exampleEn: "They see each other often.", negative: "Ils ne se voient pas souvent.", negativeEn: "They do not see each other often.", question: "Se voient-ils souvent ?" },
      { pronoun: "elles", form: "se voient", full: "elles se voient", ipa: "/ɛl sə vwa/", en: "they see each other", example: "Elles se voient le week-end.", exampleEn: "They see each other on weekends.", negative: "Elles ne se voient pas le week-end.", negativeEn: "They do not see each other on weekends.", question: "Quand se voient-elles ?" }
    ];

    const seRegarderRows = [
      { pronoun: "je", form: "me regarde", full: "je me regarde", ipa: "/ʒə mə ʁə.ɡaʁd/", en: "I look at myself", example: "Je me regarde dans le miroir.", exampleEn: "I look at myself in the mirror.", negative: "Je ne me regarde pas dans le miroir.", negativeEn: "I do not look at myself in the mirror.", question: "Est-ce que je me regarde dans le miroir ?" },
      { pronoun: "tu", form: "te regardes", full: "tu te regardes", ipa: "/ty tə ʁə.ɡaʁd/", en: "you look at yourself", example: "Tu te regardes dans la vitre.", exampleEn: "You look at yourself in the window.", negative: "Tu ne te regardes pas dans la vitre.", negativeEn: "You do not look at yourself in the window.", question: "Te regardes-tu dans la vitre ?" },
      { pronoun: "il", form: "se regarde", full: "il se regarde", ipa: "/il sə ʁə.ɡaʁd/", en: "he looks at himself", example: "Il se regarde dans le miroir.", exampleEn: "He looks at himself in the mirror.", negative: "Il ne se regarde pas dans le miroir.", negativeEn: "He does not look at himself in the mirror.", question: "Se regarde-t-il dans le miroir ?" },
      { pronoun: "elle", form: "se regarde", full: "elle se regarde", ipa: "/ɛl sə ʁə.ɡaʁd/", en: "she looks at herself", example: "Elle se regarde dans la glace.", exampleEn: "She looks at herself in the mirror.", negative: "Elle ne se regarde pas dans la glace.", negativeEn: "She does not look at herself in the mirror.", question: "Est-ce qu’elle se regarde dans la glace ?" },
      { pronoun: "nous", form: "nous regardons", full: "nous nous regardons", ipa: "/nu nu ʁə.ɡaʁ.dɔ̃/", en: "we look at each other", example: "Nous nous regardons dans les yeux.", exampleEn: "We look into each other’s eyes.", negative: "Nous ne nous regardons pas dans les yeux.", negativeEn: "We do not look into each other’s eyes.", question: "Est-ce que nous nous regardons dans les yeux ?" },
      { pronoun: "vous", form: "vous regardez", full: "vous vous regardez", ipa: "/vu vu ʁə.ɡaʁ.de/", en: "you look at each other / yourself", example: "Vous vous regardez dans le miroir.", exampleEn: "You look at yourselves in the mirror.", negative: "Vous ne vous regardez pas dans le miroir.", negativeEn: "You do not look at yourselves in the mirror.", question: "Vous regardez-vous dans le miroir ?" },
      { pronoun: "ils", form: "se regardent", full: "ils se regardent", ipa: "/il sə ʁə.ɡaʁd/", en: "they look at each other", example: "Ils se regardent en silence.", exampleEn: "They look at each other silently.", negative: "Ils ne se regardent pas en silence.", negativeEn: "They do not look at each other silently.", question: "Se regardent-ils en silence ?" },
      { pronoun: "elles", form: "se regardent", full: "elles se regardent", ipa: "/ɛl sə ʁə.ɡaʁd/", en: "they look at each other", example: "Elles se regardent et sourient.", exampleEn: "They look at each other and smile.", negative: "Elles ne se regardent pas et ne sourient pas.", negativeEn: "They do not look at each other or smile.", question: "Pourquoi se regardent-elles ?" }
    ];

    const seDireRows = [
      { pronoun: "je", form: "me dis", full: "je me dis", ipa: "/ʒə mə di/", en: "I say to myself", example: "Je me dis que tout va bien.", exampleEn: "I tell myself that everything is fine.", negative: "Je ne me dis pas que tout va bien.", negativeEn: "I do not tell myself that everything is fine.", question: "Est-ce que je me dis que tout va bien ?" },
      { pronoun: "tu", form: "te dis", full: "tu te dis", ipa: "/ty tə di/", en: "you say to yourself", example: "Tu te dis qu’il faut essayer.", exampleEn: "You tell yourself that you have to try.", negative: "Tu ne te dis pas qu’il faut essayer.", negativeEn: "You do not tell yourself that you have to try.", question: "Que te dis-tu avant l’examen ?" },
      { pronoun: "il", form: "se dit", full: "il se dit", ipa: "/il sə di/", en: "he says to himself", example: "Il se dit qu’il est prêt.", exampleEn: "He tells himself that he is ready.", negative: "Il ne se dit pas qu’il est prêt.", negativeEn: "He does not tell himself that he is ready.", question: "Se dit-il qu’il est prêt ?" },
      { pronoun: "elle", form: "se dit", full: "elle se dit", ipa: "/ɛl sə di/", en: "she says to herself", example: "Elle se dit la vérité.", exampleEn: "She tells herself the truth.", negative: "Elle ne se dit pas la vérité.", negativeEn: "She does not tell herself the truth.", question: "Est-ce qu’elle se dit la vérité ?" },
      { pronoun: "nous", form: "nous disons", full: "nous nous disons", ipa: "/nu nu di.zɔ̃/", en: "we say to each other", example: "Nous nous disons bonjour en arrivant.", exampleEn: "We say hello to each other when we arrive.", negative: "Nous ne nous disons pas bonjour en arrivant.", negativeEn: "We do not say hello to each other when we arrive.", question: "Est-ce que nous nous disons bonjour en arrivant ?" },
      { pronoun: "vous", form: "vous dites", full: "vous vous dites", ipa: "/vu vu dit/", en: "you say to each other", example: "Vous vous dites la vérité.", exampleEn: "You tell each other the truth.", negative: "Vous ne vous dites pas la vérité.", negativeEn: "You do not tell each other the truth.", question: "Vous dites-vous la vérité ?" },
      { pronoun: "ils", form: "se disent", full: "ils se disent", ipa: "/il sə diz/", en: "they say to each other", example: "Ils se disent tout.", exampleEn: "They tell each other everything.", negative: "Ils ne se disent pas tout.", negativeEn: "They do not tell each other everything.", question: "Se disent-ils tout ?" },
      { pronoun: "elles", form: "se disent", full: "elles se disent", ipa: "/ɛl sə diz/", en: "they say to each other", example: "Elles se disent au revoir le soir.", exampleEn: "They say goodbye to each other in the evening.", negative: "Elles ne se disent pas au revoir le soir.", negativeEn: "They do not say goodbye to each other in the evening.", question: "Quand se disent-elles au revoir ?" }
    ];

    const seVendreRows = [
      { pronoun: "je", form: "me vends", full: "je me vends", ipa: "/ʒə mə vɑ̃/", en: "I market myself", example: "Je me vends bien en entretien.", exampleEn: "I market myself well in an interview.", negative: "Je ne me vends pas bien en entretien.", negativeEn: "I do not market myself well in an interview.", question: "Est-ce que je me vends bien en entretien ?" },
      { pronoun: "tu", form: "te vends", full: "tu te vends", ipa: "/ty tə vɑ̃/", en: "you market yourself", example: "Tu te vends bien auprès des clients.", exampleEn: "You market yourself well to clients.", negative: "Tu ne te vends pas bien auprès des clients.", negativeEn: "You do not market yourself well to clients.", question: "Comment te vends-tu auprès des clients ?" },
      { pronoun: "il", form: "se vend", full: "il se vend", ipa: "/il sə vɑ̃/", en: "it sells / is sold", example: "Ce livre se vend bien.", exampleEn: "This book sells well.", negative: "Ce livre ne se vend pas bien.", negativeEn: "This book does not sell well.", question: "Ce livre se vend-il bien ?" },
      { pronoun: "elle", form: "se vend", full: "elle se vend", ipa: "/ɛl sə vɑ̃/", en: "it sells / is sold", example: "Cette robe se vend bien en ligne.", exampleEn: "This dress sells well online.", negative: "Cette robe ne se vend pas bien en ligne.", negativeEn: "This dress does not sell well online.", question: "Cette robe se vend-elle bien en ligne ?" },
      { pronoun: "nous", form: "nous vendons", full: "nous nous vendons", ipa: "/nu nu vɑ̃.dɔ̃/", en: "we market ourselves", example: "Nous nous vendons bien comme équipe.", exampleEn: "We market ourselves well as a team.", negative: "Nous ne nous vendons pas bien comme équipe.", negativeEn: "We do not market ourselves well as a team.", question: "Est-ce que nous nous vendons bien comme équipe ?" },
      { pronoun: "vous", form: "vous vendez", full: "vous vous vendez", ipa: "/vu vu vɑ̃.de/", en: "you market yourself / yourselves", example: "Vous vous vendez bien en entretien.", exampleEn: "You market yourselves well in interviews.", negative: "Vous ne vous vendez pas bien en entretien.", negativeEn: "You do not market yourselves well in interviews.", question: "Vous vendez-vous bien en entretien ?" },
      { pronoun: "ils", form: "se vendent", full: "ils se vendent", ipa: "/il sə vɑ̃d/", en: "they sell / are sold", example: "Ces billets se vendent vite.", exampleEn: "These tickets sell quickly.", negative: "Ces billets ne se vendent pas vite.", negativeEn: "These tickets do not sell quickly.", question: "Ces billets se vendent-ils vite ?" },
      { pronoun: "elles", form: "se vendent", full: "elles se vendent", ipa: "/ɛl sə vɑ̃d/", en: "they sell / are sold", example: "Ces places se vendent rapidement.", exampleEn: "These seats sell quickly.", negative: "Ces places ne se vendent pas rapidement.", negativeEn: "These seats do not sell quickly.", question: "Ces places se vendent-elles rapidement ?" }
    ];

    const seSouvenirRows = [
      { pronoun: "je", form: "me souviens", full: "je me souviens", ipa: "/ʒə mə su.vjɛ̃/", en: "I remember", example: "Je me souviens de son nom.", exampleEn: "I remember his or her name.", negative: "Je ne me souviens pas de son nom.", negativeEn: "I do not remember his or her name.", question: "Est-ce que je me souviens de son nom ?" },
      { pronoun: "tu", form: "te souviens", full: "tu te souviens", ipa: "/ty tə su.vjɛ̃/", en: "you remember", example: "Tu te souviens de cette chanson.", exampleEn: "You remember this song.", negative: "Tu ne te souviens pas de cette chanson.", negativeEn: "You do not remember this song.", question: "De quoi te souviens-tu ?" },
      { pronoun: "il", form: "se souvient", full: "il se souvient", ipa: "/il sə su.vjɛ̃/", en: "he remembers", example: "Il se souvient de l’adresse.", exampleEn: "He remembers the address.", negative: "Il ne se souvient pas de l’adresse.", negativeEn: "He does not remember the address.", question: "Se souvient-il de l’adresse ?" },
      { pronoun: "elle", form: "se souvient", full: "elle se souvient", ipa: "/ɛl sə su.vjɛ̃/", en: "she remembers", example: "Elle se souvient de ce jour.", exampleEn: "She remembers that day.", negative: "Elle ne se souvient pas de ce jour.", negativeEn: "She does not remember that day.", question: "Est-ce qu’elle se souvient de ce jour ?" },
      { pronoun: "nous", form: "nous souvenons", full: "nous nous souvenons", ipa: "/nu nu su.və.nɔ̃/", en: "we remember", example: "Nous nous souvenons de ce voyage.", exampleEn: "We remember that trip.", negative: "Nous ne nous souvenons pas de ce voyage.", negativeEn: "We do not remember that trip.", question: "Est-ce que nous nous souvenons de ce voyage ?" },
      { pronoun: "vous", form: "vous souvenez", full: "vous vous souvenez", ipa: "/vu vu su.və.ne/", en: "you remember", example: "Vous vous souvenez de la règle.", exampleEn: "You remember the rule.", negative: "Vous ne vous souvenez pas de la règle.", negativeEn: "You do not remember the rule.", question: "Vous souvenez-vous de la règle ?" },
      { pronoun: "ils", form: "se souviennent", full: "ils se souviennent", ipa: "/il sə su.vjɛn/", en: "they remember", example: "Ils se souviennent du chemin.", exampleEn: "They remember the way.", negative: "Ils ne se souviennent pas du chemin.", negativeEn: "They do not remember the way.", question: "De quoi se souviennent-ils ?" },
      { pronoun: "elles", form: "se souviennent", full: "elles se souviennent", ipa: "/ɛl sə su.vjɛn/", en: "they remember", example: "Elles se souviennent de leur voyage.", exampleEn: "They remember their trip.", negative: "Elles ne se souviennent pas de leur voyage.", negativeEn: "They do not remember their trip.", question: "Se souviennent-elles de leur voyage ?" }
    ];

    const sEnvolerRows = [
      { pronoun: "je", form: "m’envole", full: "je m’envole", ipa: "/ʒə mɑ̃.vɔl/", en: "I fly away / take off", example: "Je m’envole demain matin.", exampleEn: "I fly out tomorrow morning.", negative: "Je ne m’envole pas demain matin.", negativeEn: "I am not flying out tomorrow morning.", question: "Est-ce que je m’envole demain matin ?" },
      { pronoun: "tu", form: "t’envoles", full: "tu t’envoles", ipa: "/ty tɑ̃.vɔl/", en: "you fly away / take off", example: "Tu t’envoles pour Paris.", exampleEn: "You are flying to Paris.", negative: "Tu ne t’envoles pas pour Paris.", negativeEn: "You are not flying to Paris.", question: "Quand t’envoles-tu pour Paris ?" },
      { pronoun: "il", form: "s’envole", full: "il s’envole", ipa: "/il sɑ̃.vɔl/", en: "it flies away / takes off", example: "L’avion s’envole à midi.", exampleEn: "The plane takes off at noon.", negative: "L’avion ne s’envole pas à midi.", negativeEn: "The plane does not take off at noon.", question: "À quelle heure s’envole l’avion ?" },
      { pronoun: "elle", form: "s’envole", full: "elle s’envole", ipa: "/ɛl sɑ̃.vɔl/", en: "she flies away / takes off", example: "Elle s’envole pour Montréal.", exampleEn: "She is flying to Montreal.", negative: "Elle ne s’envole pas pour Montréal.", negativeEn: "She is not flying to Montreal.", question: "Est-ce qu’elle s’envole pour Montréal ?" },
      { pronoun: "nous", form: "nous envolons", full: "nous nous envolons", ipa: "/nu nu.zɑ̃.vɔ.lɔ̃/", en: "we fly away / take off", example: "Nous nous envolons après le déjeuner.", exampleEn: "We fly out after lunch.", negative: "Nous ne nous envolons pas après le déjeuner.", negativeEn: "We do not fly out after lunch.", question: "Est-ce que nous nous envolons après le déjeuner ?" },
      { pronoun: "vous", form: "vous envolez", full: "vous vous envolez", ipa: "/vu vu.zɑ̃.vɔ.le/", en: "you fly away / take off", example: "Vous vous envolez bientôt.", exampleEn: "You are flying out soon.", negative: "Vous ne vous envolez pas bientôt.", negativeEn: "You are not flying out soon.", question: "Vous envolez-vous bientôt ?" },
      { pronoun: "ils", form: "s’envolent", full: "ils s’envolent", ipa: "/il sɑ̃.vɔl/", en: "they fly away / take off", example: "Les oiseaux s’envolent au coucher du soleil.", exampleEn: "The birds fly away at sunset.", negative: "Les oiseaux ne s’envolent pas au coucher du soleil.", negativeEn: "The birds do not fly away at sunset.", question: "Quand s’envolent les oiseaux ?" },
      { pronoun: "elles", form: "s’envolent", full: "elles s’envolent", ipa: "/ɛl sɑ̃.vɔl/", en: "they fly away / take off", example: "Elles s’envolent dès l’aube.", exampleEn: "They fly away at dawn.", negative: "Elles ne s’envolent pas dès l’aube.", negativeEn: "They do not fly away at dawn.", question: "Quand s’envolent-elles ?" }
    ];

    const reverRows = [
      { pronoun: "je", form: "rêve", full: "je rêve", ipa: "/ʒə ʁɛv/", en: "I dream", example: "Je rêve de vacances.", exampleEn: "I dream of a vacation.", negative: "Je ne rêve pas de vacances.", negativeEn: "I do not dream of a vacation.", question: "De quoi est-ce que je rêve ?" },
      { pronoun: "tu", form: "rêves", full: "tu rêves", ipa: "/ty ʁɛv/", en: "you dream", example: "Tu rêves souvent de voyages.", exampleEn: "You often dream of traveling.", negative: "Tu ne rêves pas souvent de voyages.", negativeEn: "You do not often dream of traveling.", question: "De quoi rêves-tu souvent ?" },
      { pronoun: "il", form: "rêve", full: "il rêve", ipa: "/il ʁɛv/", en: "he dreams", example: "Il rêve de devenir musicien.", exampleEn: "He dreams of becoming a musician.", negative: "Il ne rêve pas de devenir musicien.", negativeEn: "He does not dream of becoming a musician.", question: "De quoi rêve-t-il ?" },
      { pronoun: "elle", form: "rêve", full: "elle rêve", ipa: "/ɛl ʁɛv/", en: "she dreams", example: "Elle rêve en regardant les nuages.", exampleEn: "She dreams while looking at the clouds.", negative: "Elle ne rêve pas en regardant les nuages.", negativeEn: "She does not dream while looking at the clouds.", question: "Est-ce qu’elle rêve en regardant les nuages ?" },
      { pronoun: "nous", form: "rêvons", full: "nous rêvons", ipa: "/nu ʁɛ.vɔ̃/", en: "we dream", example: "Nous rêvons de vivre près de la mer.", exampleEn: "We dream of living near the sea.", negative: "Nous ne rêvons pas de vivre près de la mer.", negativeEn: "We do not dream of living near the sea.", question: "Est-ce que nous rêvons de vivre près de la mer ?" },
      { pronoun: "vous", form: "rêvez", full: "vous rêvez", ipa: "/vu ʁɛ.ve/", en: "you dream", example: "Vous rêvez d’un nouveau travail.", exampleEn: "You dream of a new job.", negative: "Vous ne rêvez pas d’un nouveau travail.", negativeEn: "You do not dream of a new job.", question: "Rêvez-vous d’un nouveau travail ?" },
      { pronoun: "ils", form: "rêvent", full: "ils rêvent", ipa: "/il ʁɛv/", en: "they dream", example: "Ils rêvent de voyager ensemble.", exampleEn: "They dream of traveling together.", negative: "Ils ne rêvent pas de voyager ensemble.", negativeEn: "They do not dream of traveling together.", question: "De quoi rêvent-ils ?" },
      { pronoun: "elles", form: "rêvent", full: "elles rêvent", ipa: "/ɛl ʁɛv/", en: "they dream", example: "Elles rêvent d’une grande maison.", exampleEn: "They dream of a big house.", negative: "Elles ne rêvent pas d’une grande maison.", negativeEn: "They do not dream of a big house.", question: "De quoi rêvent-elles ?" }
    ];

    const arreterRows = [
      { pronoun: "je", form: "arrête", full: "j’arrête", ipa: "/ʒa.ʁɛt/", en: "I stop", example: "J’arrête de travailler à six heures.", exampleEn: "I stop working at six o’clock.", negative: "Je n’arrête pas de travailler à six heures.", negativeEn: "I do not stop working at six o’clock.", question: "À quelle heure est-ce que j’arrête de travailler ?" },
      { pronoun: "tu", form: "arrêtes", full: "tu arrêtes", ipa: "/ty a.ʁɛt/", en: "you stop", example: "Tu arrêtes de parler pendant le film.", exampleEn: "You stop talking during the movie.", negative: "Tu n’arrêtes pas de parler pendant le film.", negativeEn: "You do not stop talking during the movie.", question: "Pourquoi arrêtes-tu de parler ?" },
      { pronoun: "il", form: "arrête", full: "il arrête", ipa: "/i.la.ʁɛt/", en: "he stops", example: "Il arrête la voiture devant l’école.", exampleEn: "He stops the car in front of the school.", negative: "Il n’arrête pas la voiture devant l’école.", negativeEn: "He does not stop the car in front of the school.", question: "Où arrête-t-il la voiture ?" },
      { pronoun: "elle", form: "arrête", full: "elle arrête", ipa: "/ɛ.la.ʁɛt/", en: "she stops", example: "Elle arrête de fumer.", exampleEn: "She stops smoking.", negative: "Elle n’arrête pas de fumer.", negativeEn: "She does not stop smoking.", question: "Est-ce qu’elle arrête de fumer ?" },
      { pronoun: "nous", form: "arrêtons", full: "nous arrêtons", ipa: "/nu.za.ʁɛ.tɔ̃/", en: "we stop", example: "Nous arrêtons le film ici.", exampleEn: "We stop the movie here.", negative: "Nous n’arrêtons pas le film ici.", negativeEn: "We do not stop the movie here.", question: "Est-ce que nous arrêtons le film ici ?" },
      { pronoun: "vous", form: "arrêtez", full: "vous arrêtez", ipa: "/vu.za.ʁɛ.te/", en: "you stop", example: "Vous arrêtez la musique.", exampleEn: "You stop the music.", negative: "Vous n’arrêtez pas la musique.", negativeEn: "You do not stop the music.", question: "Qu’est-ce que vous arrêtez ?" },
      { pronoun: "ils", form: "arrêtent", full: "ils arrêtent", ipa: "/il.za.ʁɛt/", en: "they stop", example: "Ils arrêtent de jouer à midi.", exampleEn: "They stop playing at noon.", negative: "Ils n’arrêtent pas de jouer à midi.", negativeEn: "They do not stop playing at noon.", question: "Quand arrêtent-ils de jouer ?" },
      { pronoun: "elles", form: "arrêtent", full: "elles arrêtent", ipa: "/ɛl.za.ʁɛt/", en: "they stop", example: "Elles arrêtent leur voiture devant la gare.", exampleEn: "They stop their car in front of the train station.", negative: "Elles n’arrêtent pas leur voiture devant la gare.", negativeEn: "They do not stop their car in front of the train station.", question: "Où arrêtent-elles leur voiture ?" }
    ];

    const sAssumerRows = [
      { pronoun: "je", form: "m’assume", full: "je m’assume", ipa: "/ʒə ma.sym/", en: "I accept myself", example: "Je m’assume comme je suis.", exampleEn: "I accept myself as I am.", negative: "Je ne m’assume pas comme je suis.", negativeEn: "I do not accept myself as I am.", question: "Est-ce que je m’assume comme je suis ?" },
      { pronoun: "tu", form: "t’assumes", full: "tu t’assumes", ipa: "/ty ta.sym/", en: "you accept yourself", example: "Tu t’assumes davantage maintenant.", exampleEn: "You accept yourself more now.", negative: "Tu ne t’assumes pas davantage maintenant.", negativeEn: "You do not accept yourself more now.", question: "Est-ce que tu t’assumes davantage maintenant ?" },
      { pronoun: "il", form: "s’assume", full: "il s’assume", ipa: "/il sa.sym/", en: "he accepts himself", example: "Il s’assume sans honte.", exampleEn: "He accepts himself without shame.", negative: "Il ne s’assume pas sans honte.", negativeEn: "He does not accept himself without shame.", question: "S’assume-t-il sans honte ?" },
      { pronoun: "elle", form: "s’assume", full: "elle s’assume", ipa: "/ɛl sa.sym/", en: "she accepts herself", example: "Elle s’assume complètement.", exampleEn: "She fully accepts herself.", negative: "Elle ne s’assume pas complètement.", negativeEn: "She does not fully accept herself.", question: "Est-ce qu’elle s’assume complètement ?" },
      { pronoun: "nous", form: "nous assumons", full: "nous nous assumons", ipa: "/nu nu.za.sy.mɔ̃/", en: "we accept ourselves", example: "Nous nous assumons tels que nous sommes.", exampleEn: "We accept ourselves as we are.", negative: "Nous ne nous assumons pas tels que nous sommes.", negativeEn: "We do not accept ourselves as we are.", question: "Est-ce que nous nous assumons tels que nous sommes ?" },
      { pronoun: "vous", form: "vous assumez", full: "vous vous assumez", ipa: "/vu vu.za.sy.me/", en: "you accept yourself / yourselves", example: "Vous vous assumez davantage.", exampleEn: "You accept yourselves more.", negative: "Vous ne vous assumez pas davantage.", negativeEn: "You do not accept yourselves more.", question: "Vous assumez-vous davantage ?" },
      { pronoun: "ils", form: "s’assument", full: "ils s’assument", ipa: "/il sa.sym/", en: "they accept themselves", example: "Ils s’assument malgré leurs défauts.", exampleEn: "They accept themselves despite their flaws.", negative: "Ils ne s’assument pas malgré leurs défauts.", negativeEn: "They do not accept themselves despite their flaws.", question: "S’assument-ils malgré leurs défauts ?" },
      { pronoun: "elles", form: "s’assument", full: "elles s’assument", ipa: "/ɛl sa.sym/", en: "they accept themselves", example: "Elles s’assument enfin.", exampleEn: "They finally accept themselves.", negative: "Elles ne s’assument pas encore.", negativeEn: "They do not accept themselves yet.", question: "Quand s’assument-elles enfin ?" }
    ];

    const sEnnuyerRows = [
      { pronoun: "je", form: "m’ennuie", full: "je m’ennuie", ipa: "/ʒə mɑ̃.nɥi/", en: "I am bored", example: "Je m’ennuie quand j’attends.", exampleEn: "I get bored when I wait.", negative: "Je ne m’ennuie pas quand j’attends.", negativeEn: "I do not get bored when I wait.", question: "Pourquoi est-ce que je m’ennuie quand j’attends ?" },
      { pronoun: "tu", form: "t’ennuies", full: "tu t’ennuies", ipa: "/ty tɑ̃.nɥi/", en: "you are bored", example: "Tu t’ennuies en classe.", exampleEn: "You are bored in class.", negative: "Tu ne t’ennuies pas en classe.", negativeEn: "You are not bored in class.", question: "Est-ce que tu t’ennuies en classe ?" },
      { pronoun: "il", form: "s’ennuie", full: "il s’ennuie", ipa: "/il sɑ̃.nɥi/", en: "he is bored", example: "Il s’ennuie le dimanche.", exampleEn: "He gets bored on Sundays.", negative: "Il ne s’ennuie pas le dimanche.", negativeEn: "He does not get bored on Sundays.", question: "Pourquoi s’ennuie-t-il le dimanche ?" },
      { pronoun: "elle", form: "s’ennuie", full: "elle s’ennuie", ipa: "/ɛl sɑ̃.nɥi/", en: "she is bored", example: "Elle s’ennuie sans ses amis.", exampleEn: "She is bored without her friends.", negative: "Elle ne s’ennuie pas sans ses amis.", negativeEn: "She is not bored without her friends.", question: "Est-ce qu’elle s’ennuie sans ses amis ?" },
      { pronoun: "nous", form: "nous ennuyons", full: "nous nous ennuyons", ipa: "/nu nu.zɑ̃.nɥi.jɔ̃/", en: "we are bored", example: "Nous nous ennuyons parfois au bureau.", exampleEn: "We are sometimes bored at the office.", negative: "Nous ne nous ennuyons pas au bureau.", negativeEn: "We are not bored at the office.", question: "Est-ce que nous nous ennuyons parfois au bureau ?" },
      { pronoun: "vous", form: "vous ennuyez", full: "vous vous ennuyez", ipa: "/vu vu.zɑ̃.nɥi.je/", en: "you are bored", example: "Vous vous ennuyez pendant le trajet.", exampleEn: "You get bored during the trip.", negative: "Vous ne vous ennuyez pas pendant le trajet.", negativeEn: "You do not get bored during the trip.", question: "Vous ennuyez-vous pendant le trajet ?" },
      { pronoun: "ils", form: "s’ennuient", full: "ils s’ennuient", ipa: "/il sɑ̃.nɥi/", en: "they are bored", example: "Ils s’ennuient pendant le film.", exampleEn: "They are bored during the movie.", negative: "Ils ne s’ennuient pas pendant le film.", negativeEn: "They are not bored during the movie.", question: "Pourquoi s’ennuient-ils pendant le film ?" },
      { pronoun: "elles", form: "s’ennuient", full: "elles s’ennuient", ipa: "/ɛl sɑ̃.nɥi/", en: "they are bored", example: "Elles s’ennuient quand il pleut.", exampleEn: "They get bored when it rains.", negative: "Elles ne s’ennuient pas quand il pleut.", negativeEn: "They do not get bored when it rains.", question: "Quand s’ennuient-elles ?" }
    ];

    const sInquieterRows = [
      { pronoun: "je", form: "m’inquiète", full: "je m’inquiète", ipa: "/ʒə mɛ̃.kjɛt/", en: "I worry / am worried", example: "Je m’inquiète pour ma famille.", exampleEn: "I worry about my family.", negative: "Je ne m’inquiète pas pour ma famille.", negativeEn: "I do not worry about my family.", question: "Pourquoi est-ce que je m’inquiète pour ma famille ?" },
      { pronoun: "tu", form: "t’inquiètes", full: "tu t’inquiètes", ipa: "/ty tɛ̃.kjɛt/", en: "you worry / are worried", example: "Tu t’inquiètes pour ton examen.", exampleEn: "You worry about your exam.", negative: "Tu ne t’inquiètes pas pour ton examen.", negativeEn: "You do not worry about your exam.", question: "Pourquoi t’inquiètes-tu pour ton examen ?" },
      { pronoun: "il", form: "s’inquiète", full: "il s’inquiète", ipa: "/il sɛ̃.kjɛt/", en: "he worries / is worried", example: "Il s’inquiète de son retard.", exampleEn: "He is worried about being late.", negative: "Il ne s’inquiète pas de son retard.", negativeEn: "He is not worried about being late.", question: "De quoi s’inquiète-t-il ?" },
      { pronoun: "elle", form: "s’inquiète", full: "elle s’inquiète", ipa: "/ɛl sɛ̃.kjɛt/", en: "she worries / is worried", example: "Elle s’inquiète pour son fils.", exampleEn: "She worries about her son.", negative: "Elle ne s’inquiète pas pour son fils.", negativeEn: "She does not worry about her son.", question: "Pour qui s’inquiète-t-elle ?" },
      { pronoun: "nous", form: "nous inquiétons", full: "nous nous inquiétons", ipa: "/nu nu.zɛ̃.kje.tɔ̃/", en: "we worry / are worried", example: "Nous nous inquiétons de la météo.", exampleEn: "We are worried about the weather.", negative: "Nous ne nous inquiétons pas de la météo.", negativeEn: "We are not worried about the weather.", question: "De quoi nous inquiétons-nous ?" },
      { pronoun: "vous", form: "vous inquiétez", full: "vous vous inquiétez", ipa: "/vu vu.zɛ̃.kje.te/", en: "you worry / are worried", example: "Vous vous inquiétez sans raison.", exampleEn: "You worry for no reason.", negative: "Vous ne vous inquiétez pas sans raison.", negativeEn: "You do not worry for no reason.", question: "Est-ce que vous vous inquiétez sans raison ?" },
      { pronoun: "ils", form: "s’inquiètent", full: "ils s’inquiètent", ipa: "/il sɛ̃.kjɛt/", en: "they worry / are worried", example: "Ils s’inquiètent pour leur avenir.", exampleEn: "They worry about their future.", negative: "Ils ne s’inquiètent pas pour leur avenir.", negativeEn: "They do not worry about their future.", question: "Pourquoi s’inquiètent-ils pour leur avenir ?" },
      { pronoun: "elles", form: "s’inquiètent", full: "elles s’inquiètent", ipa: "/ɛl sɛ̃.kjɛt/", en: "they worry / are worried", example: "Elles s’inquiètent du résultat.", exampleEn: "They are worried about the result.", negative: "Elles ne s’inquiètent pas du résultat.", negativeEn: "They are not worried about the result.", question: "De quel résultat s’inquiètent-elles ?" }
    ];

    const seDetendreRows = [
      { pronoun: "je", form: "me détends", full: "je me détends", ipa: "/ʒə mə de.tɑ̃/", en: "I relax", example: "Je me détends en lisant.", exampleEn: "I relax by reading.", negative: "Je ne me détends pas en lisant.", negativeEn: "I do not relax by reading.", question: "Est-ce que je me détends en lisant ?" },
      { pronoun: "tu", form: "te détends", full: "tu te détends", ipa: "/ty tə de.tɑ̃/", en: "you relax", example: "Tu te détends après le travail.", exampleEn: "You relax after work.", negative: "Tu ne te détends pas après le travail.", negativeEn: "You do not relax after work.", question: "Comment te détends-tu après le travail ?" },
      { pronoun: "il", form: "se détend", full: "il se détend", ipa: "/il sə de.tɑ̃/", en: "he relaxes", example: "Il se détend en écoutant de la musique.", exampleEn: "He relaxes by listening to music.", negative: "Il ne se détend pas en écoutant de la musique.", negativeEn: "He does not relax by listening to music.", question: "Comment se détend-il ?" },
      { pronoun: "elle", form: "se détend", full: "elle se détend", ipa: "/ɛl sə de.tɑ̃/", en: "she relaxes", example: "Elle se détend au bord de la mer.", exampleEn: "She relaxes by the sea.", negative: "Elle ne se détend pas au bord de la mer.", negativeEn: "She does not relax by the sea.", question: "Est-ce qu’elle se détend au bord de la mer ?" },
      { pronoun: "nous", form: "nous détendons", full: "nous nous détendons", ipa: "/nu nu de.tɑ̃.dɔ̃/", en: "we relax", example: "Nous nous détendons le week-end.", exampleEn: "We relax on weekends.", negative: "Nous ne nous détendons pas le week-end.", negativeEn: "We do not relax on weekends.", question: "Est-ce que nous nous détendons le week-end ?" },
      { pronoun: "vous", form: "vous détendez", full: "vous vous détendez", ipa: "/vu vu de.tɑ̃.de/", en: "you relax", example: "Vous vous détendez après le sport.", exampleEn: "You relax after sports.", negative: "Vous ne vous détendez pas après le sport.", negativeEn: "You do not relax after sports.", question: "Vous détendez-vous après le sport ?" },
      { pronoun: "ils", form: "se détendent", full: "ils se détendent", ipa: "/il sə de.tɑ̃d/", en: "they relax", example: "Ils se détendent à la maison.", exampleEn: "They relax at home.", negative: "Ils ne se détendent pas à la maison.", negativeEn: "They do not relax at home.", question: "Où se détendent-ils ?" },
      { pronoun: "elles", form: "se détendent", full: "elles se détendent", ipa: "/ɛl sə de.tɑ̃d/", en: "they relax", example: "Elles se détendent avant de dormir.", exampleEn: "They relax before sleeping.", negative: "Elles ne se détendent pas avant de dormir.", negativeEn: "They do not relax before sleeping.", question: "Quand se détendent-elles ?" }
    ];

    const seCalmerRows = [
      { pronoun: "je", form: "me calme", full: "je me calme", ipa: "/ʒə mə kalm/", en: "I calm down", example: "Je me calme en respirant profondément.", exampleEn: "I calm down by breathing deeply.", negative: "Je ne me calme pas en respirant profondément.", negativeEn: "I do not calm down by breathing deeply.", question: "Est-ce que je me calme en respirant profondément ?" },
      { pronoun: "tu", form: "te calmes", full: "tu te calmes", ipa: "/ty tə kalm/", en: "you calm down", example: "Tu te calmes vite.", exampleEn: "You calm down quickly.", negative: "Tu ne te calmes pas vite.", negativeEn: "You do not calm down quickly.", question: "Est-ce que tu te calmes vite ?" },
      { pronoun: "il", form: "se calme", full: "il se calme", ipa: "/il sə kalm/", en: "he calms down", example: "Il se calme après quelques minutes.", exampleEn: "He calms down after a few minutes.", negative: "Il ne se calme pas après quelques minutes.", negativeEn: "He does not calm down after a few minutes.", question: "Quand se calme-t-il ?" },
      { pronoun: "elle", form: "se calme", full: "elle se calme", ipa: "/ɛl sə kalm/", en: "she calms down", example: "Elle se calme avec de la musique.", exampleEn: "She calms down with music.", negative: "Elle ne se calme pas avec de la musique.", negativeEn: "She does not calm down with music.", question: "Est-ce qu’elle se calme avec de la musique ?" },
      { pronoun: "nous", form: "nous calmons", full: "nous nous calmons", ipa: "/nu nu kal.mɔ̃/", en: "we calm down", example: "Nous nous calmons avant de répondre.", exampleEn: "We calm down before answering.", negative: "Nous ne nous calmons pas avant de répondre.", negativeEn: "We do not calm down before answering.", question: "Est-ce que nous nous calmons avant de répondre ?" },
      { pronoun: "vous", form: "vous calmez", full: "vous vous calmez", ipa: "/vu vu kal.me/", en: "you calm down", example: "Vous vous calmez après la dispute.", exampleEn: "You calm down after the argument.", negative: "Vous ne vous calmez pas après la dispute.", negativeEn: "You do not calm down after the argument.", question: "Vous calmez-vous après la dispute ?" },
      { pronoun: "ils", form: "se calment", full: "ils se calment", ipa: "/il sə kalm/", en: "they calm down", example: "Ils se calment quand le professeur arrive.", exampleEn: "They calm down when the teacher arrives.", negative: "Ils ne se calment pas quand le professeur arrive.", negativeEn: "They do not calm down when the teacher arrives.", question: "Quand se calment-ils ?" },
      { pronoun: "elles", form: "se calment", full: "elles se calment", ipa: "/ɛl sə kalm/", en: "they calm down", example: "Elles se calment peu à peu.", exampleEn: "They calm down little by little.", negative: "Elles ne se calment pas tout de suite.", negativeEn: "They do not calm down right away.", question: "Comment se calment-elles ?" }
    ];

    const seBaignerRows = [
      { pronoun: "je", form: "me baigne", full: "je me baigne", ipa: "/ʒə mə bɛɲ/", en: "I swim / bathe", example: "Je me baigne dans la mer en été.", exampleEn: "I swim in the sea in summer.", negative: "Je ne me baigne pas dans la mer en été.", negativeEn: "I do not swim in the sea in summer.", question: "Est-ce que je me baigne dans la mer en été ?" },
      { pronoun: "tu", form: "te baignes", full: "tu te baignes", ipa: "/ty tə bɛɲ/", en: "you swim / bathe", example: "Tu te baignes à la piscine.", exampleEn: "You swim at the pool.", negative: "Tu ne te baignes pas à la piscine.", negativeEn: "You do not swim at the pool.", question: "Où te baignes-tu ?" },
      { pronoun: "il", form: "se baigne", full: "il se baigne", ipa: "/il sə bɛɲ/", en: "he swims / bathes", example: "Il se baigne tous les matins.", exampleEn: "He swims every morning.", negative: "Il ne se baigne pas tous les matins.", negativeEn: "He does not swim every morning.", question: "Quand se baigne-t-il ?" },
      { pronoun: "elle", form: "se baigne", full: "elle se baigne", ipa: "/ɛl sə bɛɲ/", en: "she swims / bathes", example: "Elle se baigne dans le lac.", exampleEn: "She swims in the lake.", negative: "Elle ne se baigne pas dans le lac.", negativeEn: "She does not swim in the lake.", question: "Est-ce qu’elle se baigne dans le lac ?" },
      { pronoun: "nous", form: "nous baignons", full: "nous nous baignons", ipa: "/nu nu bɛ.ɲɔ̃/", en: "we swim / bathe", example: "Nous nous baignons après le déjeuner.", exampleEn: "We swim after lunch.", negative: "Nous ne nous baignons pas après le déjeuner.", negativeEn: "We do not swim after lunch.", question: "Est-ce que nous nous baignons après le déjeuner ?" },
      { pronoun: "vous", form: "vous baignez", full: "vous vous baignez", ipa: "/vu vu bɛ.ɲe/", en: "you swim / bathe", example: "Vous vous baignez à la plage.", exampleEn: "You swim at the beach.", negative: "Vous ne vous baignez pas à la plage.", negativeEn: "You do not swim at the beach.", question: "Vous baignez-vous à la plage ?" },
      { pronoun: "ils", form: "se baignent", full: "ils se baignent", ipa: "/il sə bɛɲ/", en: "they swim / bathe", example: "Ils se baignent dans la rivière.", exampleEn: "They swim in the river.", negative: "Ils ne se baignent pas dans la rivière.", negativeEn: "They do not swim in the river.", question: "Où se baignent-ils ?" },
      { pronoun: "elles", form: "se baignent", full: "elles se baignent", ipa: "/ɛl sə bɛɲ/", en: "they swim / bathe", example: "Elles se baignent quand il fait chaud.", exampleEn: "They swim when it is hot.", negative: "Elles ne se baignent pas quand il fait chaud.", negativeEn: "They do not swim when it is hot.", question: "Quand se baignent-elles ?" }
    ];

    const tournerRows = [
      { pronoun: "je", form: "tourne", full: "je tourne", en: "I turn", example: "Je tourne à gauche au prochain carrefour.", exampleEn: "I turn left at the next intersection.", negative: "Je ne tourne pas à gauche au prochain carrefour.", negativeEn: "I do not turn left at the next intersection." },
      { pronoun: "tu", form: "tournes", full: "tu tournes", en: "you turn", example: "Tu tournes la clé dans la serrure.", exampleEn: "You turn the key in the lock.", negative: "Tu ne tournes pas la clé dans la serrure.", negativeEn: "You do not turn the key in the lock.", question: "Que tournes-tu ?" },
      { pronoun: "il", form: "tourne", full: "il tourne", en: "he turns", example: "Il tourne à droite après la banque.", exampleEn: "He turns right after the bank.", negative: "Il ne tourne pas à droite après la banque.", negativeEn: "He does not turn right after the bank." },
      { pronoun: "elle", form: "tourne", full: "elle tourne", en: "she turns", example: "Elle tourne la page.", exampleEn: "She turns the page.", negative: "Elle ne tourne pas la page.", negativeEn: "She does not turn the page." },
      { pronoun: "nous", form: "tournons", full: "nous tournons", en: "we turn", example: "Nous tournons dans cette rue.", exampleEn: "We turn onto this street.", negative: "Nous ne tournons pas dans cette rue.", negativeEn: "We do not turn onto this street." },
      { pronoun: "vous", form: "tournez", full: "vous tournez", en: "you turn", example: "Vous tournez le bouton vers la droite.", exampleEn: "You turn the knob to the right.", negative: "Vous ne tournez pas le bouton vers la droite.", negativeEn: "You do not turn the knob to the right." },
      { pronoun: "ils", form: "tournent", full: "ils tournent", en: "they turn", example: "Ils tournent autour du parc.", exampleEn: "They go around the park.", negative: "Ils ne tournent pas autour du parc.", negativeEn: "They do not go around the park." },
      { pronoun: "elles", form: "tournent", full: "elles tournent", en: "they turn / film", example: "Elles tournent un film à Paris.", exampleEn: "They are filming a movie in Paris.", negative: "Elles ne tournent pas de film à Paris.", negativeEn: "They are not filming a movie in Paris." }
    ];

    const couterRows = [
      { pronoun: "je", form: "coûte", full: "je coûte", en: "I cost", example: "Je coûte cher à l’entreprise.", exampleEn: "I cost the company a lot.", negative: "Je ne coûte pas cher à l’entreprise.", negativeEn: "I do not cost the company much." },
      { pronoun: "tu", form: "coûtes", full: "tu coûtes", en: "you cost", example: "Tu coûtes beaucoup d’argent à tes parents.", exampleEn: "You cost your parents a lot of money.", negative: "Tu ne coûtes pas beaucoup d’argent à tes parents.", negativeEn: "You do not cost your parents much money." },
      { pronoun: "il", form: "coûte", full: "il coûte", en: "it costs", example: "Il coûte cinq euros.", exampleEn: "It costs five euros.", negative: "Il ne coûte pas cinq euros.", negativeEn: "It does not cost five euros.", question: "Combien coûte-t-il ?" },
      { pronoun: "elle", form: "coûte", full: "elle coûte", en: "it costs", example: "Elle coûte trop cher.", exampleEn: "It costs too much.", negative: "Elle ne coûte pas trop cher.", negativeEn: "It does not cost too much." },
      { pronoun: "nous", form: "coûtons", full: "nous coûtons", en: "we cost", example: "Nous coûtons trop cher à l’équipe.", exampleEn: "We cost the team too much.", negative: "Nous ne coûtons pas trop cher à l’équipe.", negativeEn: "We do not cost the team too much." },
      { pronoun: "vous", form: "coûtez", full: "vous coûtez", en: "you cost", example: "Vous coûtez moins cher que d’autres prestataires.", exampleEn: "You cost less than other service providers.", negative: "Vous ne coûtez pas moins cher que d’autres prestataires.", negativeEn: "You do not cost less than other service providers." },
      { pronoun: "ils", form: "coûtent", full: "ils coûtent", en: "they cost", example: "Ils coûtent trois euros.", exampleEn: "They cost three euros.", negative: "Ils ne coûtent pas trois euros.", negativeEn: "They do not cost three euros." },
      { pronoun: "elles", form: "coûtent", full: "elles coûtent", en: "they cost", example: "Elles coûtent cher.", exampleEn: "They cost a lot.", negative: "Elles ne coûtent pas cher.", negativeEn: "They do not cost a lot." }
    ];

    const entrerRows = [
      { pronoun: "je", form: "entre", full: "j’entre", ipa: "/ʒɑ̃tʁ/", en: "I enter / go in", example: "J’entre dans la salle.", exampleEn: "I enter the room.", negative: "Je n’entre pas dans la salle.", negativeEn: "I do not enter the room." },
      { pronoun: "tu", form: "entres", full: "tu entres", ipa: "/ty ɑ̃tʁ/", en: "you enter / go in", example: "Tu entres par cette porte.", exampleEn: "You enter through this door.", negative: "Tu n’entres pas par cette porte.", negativeEn: "You do not enter through this door." },
      { pronoun: "il", form: "entre", full: "il entre", ipa: "/il ɑ̃tʁ/", en: "he enters / goes in", example: "Il entre au bureau à neuf heures.", exampleEn: "He enters the office at nine.", negative: "Il n’entre pas au bureau à neuf heures.", negativeEn: "He does not enter the office at nine." },
      { pronoun: "elle", form: "entre", full: "elle entre", ipa: "/ɛl ɑ̃tʁ/", en: "she enters / goes in", example: "Elle entre dans la cuisine.", exampleEn: "She goes into the kitchen.", negative: "Elle n’entre pas dans la cuisine.", negativeEn: "She does not go into the kitchen." },
      { pronoun: "nous", form: "entrons", full: "nous entrons", ipa: "/nu.zɑ̃.tʁɔ̃/", en: "we enter / go in", example: "Nous entrons dans le musée.", exampleEn: "We enter the museum.", negative: "Nous n’entrons pas dans le musée.", negativeEn: "We do not enter the museum." },
      { pronoun: "vous", form: "entrez", full: "vous entrez", ipa: "/vu.zɑ̃.tʁe/", en: "you enter / go in", example: "Vous entrez sans bruit.", exampleEn: "You enter quietly.", negative: "Vous n’entrez pas sans bruit.", negativeEn: "You do not enter quietly." },
      { pronoun: "ils", form: "entrent", full: "ils entrent", ipa: "/il.zɑ̃tʁ/", en: "they enter / go in", example: "Ils entrent en classe.", exampleEn: "They enter the classroom.", negative: "Ils n’entrent pas en classe.", negativeEn: "They do not enter the classroom." },
      { pronoun: "elles", form: "entrent", full: "elles entrent", ipa: "/ɛl.zɑ̃tʁ/", en: "they enter / go in", example: "Elles entrent dans le magasin.", exampleEn: "They enter the store.", negative: "Elles n’entrent pas dans le magasin.", negativeEn: "They do not enter the store." }
    ];

    const monterRows = [
      { pronoun: "je", form: "monte", full: "je monte", ipa: "/ʒə mɔ̃t/", en: "I go up / take up", example: "Je monte au deuxième étage.", exampleEn: "I go up to the second floor.", negative: "Je ne monte pas au deuxième étage.", negativeEn: "I do not go up to the second floor." },
      { pronoun: "tu", form: "montes", full: "tu montes", ipa: "/ty mɔ̃t/", en: "you go up / take up", example: "Tu montes dans le bus.", exampleEn: "You get on the bus.", negative: "Tu ne montes pas dans le bus.", negativeEn: "You do not get on the bus." },
      { pronoun: "il", form: "monte", full: "il monte", ipa: "/il mɔ̃t/", en: "he goes up / takes up", example: "Il monte l’escalier.", exampleEn: "He goes up the stairs.", negative: "Il ne monte pas l’escalier.", negativeEn: "He does not go up the stairs." },
      { pronoun: "elle", form: "monte", full: "elle monte", ipa: "/ɛl mɔ̃t/", en: "she goes up / takes up", example: "Elle monte à cheval.", exampleEn: "She rides a horse.", negative: "Elle ne monte pas à cheval.", negativeEn: "She does not ride a horse." },
      { pronoun: "nous", form: "montons", full: "nous montons", ipa: "/nu mɔ̃.tɔ̃/", en: "we go up / take up", example: "Nous montons sur la colline.", exampleEn: "We climb the hill.", negative: "Nous ne montons pas sur la colline.", negativeEn: "We do not climb the hill." },
      { pronoun: "vous", form: "montez", full: "vous montez", ipa: "/vu mɔ̃.te/", en: "you go up / take up", example: "Vous montez dans le train.", exampleEn: "You get on the train.", negative: "Vous ne montez pas dans le train.", negativeEn: "You do not get on the train." },
      { pronoun: "ils", form: "montent", full: "ils montent", ipa: "/il mɔ̃t/", en: "they go up / take up", example: "Ils montent les valises.", exampleEn: "They take the suitcases upstairs.", negative: "Ils ne montent pas les valises.", negativeEn: "They do not take the suitcases upstairs." },
      { pronoun: "elles", form: "montent", full: "elles montent", ipa: "/ɛl mɔ̃t/", en: "they go up / take up", example: "Elles montent sur scène.", exampleEn: "They go onstage.", negative: "Elles ne montent pas sur scène.", negativeEn: "They do not go onstage." }
    ];

    const descendreRows = [
      { pronoun: "je", form: "descends", full: "je descends", ipa: "/ʒə de.sɑ̃/", en: "I go down / get off", example: "Je descends à la prochaine station.", exampleEn: "I get off at the next station.", negative: "Je ne descends pas à la prochaine station.", negativeEn: "I do not get off at the next station." },
      { pronoun: "tu", form: "descends", full: "tu descends", ipa: "/ty de.sɑ̃/", en: "you go down / get off", example: "Tu descends l’escalier.", exampleEn: "You go down the stairs.", negative: "Tu ne descends pas l’escalier.", negativeEn: "You do not go down the stairs." },
      { pronoun: "il", form: "descend", full: "il descend", ipa: "/il de.sɑ̃/", en: "he goes down / gets off", example: "Il descend du train.", exampleEn: "He gets off the train.", negative: "Il ne descend pas du train.", negativeEn: "He does not get off the train." },
      { pronoun: "elle", form: "descend", full: "elle descend", ipa: "/ɛl de.sɑ̃/", en: "she goes down / takes down", example: "Elle descend les cartons à la cave.", exampleEn: "She takes the boxes down to the cellar.", negative: "Elle ne descend pas les cartons à la cave.", negativeEn: "She does not take the boxes down to the cellar." },
      { pronoun: "nous", form: "descendons", full: "nous descendons", ipa: "/nu de.sɑ̃.dɔ̃/", en: "we go down / get off", example: "Nous descendons au rez-de-chaussée.", exampleEn: "We go down to the ground floor.", negative: "Nous ne descendons pas au rez-de-chaussée.", negativeEn: "We do not go down to the ground floor." },
      { pronoun: "vous", form: "descendez", full: "vous descendez", ipa: "/vu de.sɑ̃.de/", en: "you go down / get off", example: "Vous descendez du bus ici.", exampleEn: "You get off the bus here.", negative: "Vous ne descendez pas du bus ici.", negativeEn: "You do not get off the bus here." },
      { pronoun: "ils", form: "descendent", full: "ils descendent", ipa: "/il de.sɑ̃d/", en: "they go down / take down", example: "Ils descendent la rue à pied.", exampleEn: "They walk down the street.", negative: "Ils ne descendent pas la rue à pied.", negativeEn: "They do not walk down the street." },
      { pronoun: "elles", form: "descendent", full: "elles descendent", ipa: "/ɛl de.sɑ̃d/", en: "they go down / get off", example: "Elles descendent à la cave.", exampleEn: "They go down to the cellar.", negative: "Elles ne descendent pas à la cave.", negativeEn: "They do not go down to the cellar." }
    ];

    const revenirRows = [
      { pronoun: "je", form: "reviens", full: "je reviens", ipa: "/ʒə ʁə.vjɛ̃/", en: "I come back", example: "Je reviens demain matin.", exampleEn: "I am coming back tomorrow morning.", negative: "Je ne reviens pas demain matin.", negativeEn: "I am not coming back tomorrow morning." },
      { pronoun: "tu", form: "reviens", full: "tu reviens", ipa: "/ty ʁə.vjɛ̃/", en: "you come back", example: "Tu reviens de Paris ce soir.", exampleEn: "You are coming back from Paris tonight.", negative: "Tu ne reviens pas de Paris ce soir.", negativeEn: "You are not coming back from Paris tonight." },
      { pronoun: "il", form: "revient", full: "il revient", ipa: "/il ʁə.vjɛ̃/", en: "he comes back", example: "Il revient du travail à six heures.", exampleEn: "He comes back from work at six.", negative: "Il ne revient pas du travail à six heures.", negativeEn: "He does not come back from work at six." },
      { pronoun: "elle", form: "revient", full: "elle revient", ipa: "/ɛl ʁə.vjɛ̃/", en: "she comes back", example: "Elle revient dans une heure.", exampleEn: "She is coming back in an hour.", negative: "Elle ne revient pas dans une heure.", negativeEn: "She is not coming back in an hour." },
      { pronoun: "nous", form: "revenons", full: "nous revenons", ipa: "/nu ʁə.və.nɔ̃/", en: "we come back", example: "Nous revenons ensemble.", exampleEn: "We are coming back together.", negative: "Nous ne revenons pas ensemble.", negativeEn: "We are not coming back together." },
      { pronoun: "vous", form: "revenez", full: "vous revenez", ipa: "/vu ʁə.və.ne/", en: "you come back", example: "Vous revenez souvent ici.", exampleEn: "You often come back here.", negative: "Vous ne revenez pas souvent ici.", negativeEn: "You do not often come back here." },
      { pronoun: "ils", form: "reviennent", full: "ils reviennent", ipa: "/il ʁə.vjɛn/", en: "they come back", example: "Ils reviennent pour le dîner.", exampleEn: "They are coming back for dinner.", negative: "Ils ne reviennent pas pour le dîner.", negativeEn: "They are not coming back for dinner." },
      { pronoun: "elles", form: "reviennent", full: "elles reviennent", ipa: "/ɛl ʁə.vjɛn/", en: "they come back", example: "Elles reviennent de vacances.", exampleEn: "They are coming back from vacation.", negative: "Elles ne reviennent pas de vacances.", negativeEn: "They are not coming back from vacation." }
    ];

    const retournerRows = [
      { pronoun: "je", form: "retourne", full: "je retourne", ipa: "/ʒə ʁə.tuʁn/", en: "I return / turn over", example: "Je retourne au travail lundi.", exampleEn: "I return to work on Monday.", negative: "Je ne retourne pas au travail lundi.", negativeEn: "I do not return to work on Monday." },
      { pronoun: "tu", form: "retournes", full: "tu retournes", ipa: "/ty ʁə.tuʁn/", en: "you return / turn over", example: "Tu retournes la crêpe.", exampleEn: "You flip the crepe.", negative: "Tu ne retournes pas la crêpe.", negativeEn: "You do not flip the crepe." },
      { pronoun: "il", form: "retourne", full: "il retourne", ipa: "/il ʁə.tuʁn/", en: "he returns / turns over", example: "Il retourne en France cet été.", exampleEn: "He returns to France this summer.", negative: "Il ne retourne pas en France cet été.", negativeEn: "He does not return to France this summer." },
      { pronoun: "elle", form: "retourne", full: "elle retourne", ipa: "/ɛl ʁə.tuʁn/", en: "she returns / turns over", example: "Elle retourne chez elle.", exampleEn: "She returns home.", negative: "Elle ne retourne pas chez elle.", negativeEn: "She does not return home." },
      { pronoun: "nous", form: "retournons", full: "nous retournons", ipa: "/nu ʁə.tuʁ.nɔ̃/", en: "we return / turn over", example: "Nous retournons au même restaurant.", exampleEn: "We return to the same restaurant.", negative: "Nous ne retournons pas au même restaurant.", negativeEn: "We do not return to the same restaurant." },
      { pronoun: "vous", form: "retournez", full: "vous retournez", ipa: "/vu ʁə.tuʁ.ne/", en: "you return / turn over", example: "Vous retournez le document signé.", exampleEn: "You return the signed document.", negative: "Vous ne retournez pas le document signé.", negativeEn: "You do not return the signed document." },
      { pronoun: "ils", form: "retournent", full: "ils retournent", ipa: "/il ʁə.tuʁn/", en: "they return / turn over", example: "Ils retournent à l’hôtel.", exampleEn: "They return to the hotel.", negative: "Ils ne retournent pas à l’hôtel.", negativeEn: "They do not return to the hotel." },
      { pronoun: "elles", form: "retournent", full: "elles retournent", ipa: "/ɛl ʁə.tuʁn/", en: "they return / turn over", example: "Elles retournent les cartes.", exampleEn: "They turn over the cards.", negative: "Elles ne retournent pas les cartes.", negativeEn: "They do not turn over the cards." }
    ];

    const resterRows = [
      { pronoun: "je", form: "reste", full: "je reste", ipa: "/ʒə ʁɛst/", en: "I stay / remain", example: "Je reste à la maison ce soir.", exampleEn: "I am staying home tonight.", negative: "Je ne reste pas à la maison ce soir.", negativeEn: "I am not staying home tonight." },
      { pronoun: "tu", form: "restes", full: "tu restes", ipa: "/ty ʁɛst/", en: "you stay / remain", example: "Tu restes ici une semaine.", exampleEn: "You are staying here for a week.", negative: "Tu ne restes pas ici une semaine.", negativeEn: "You are not staying here for a week." },
      { pronoun: "il", form: "reste", full: "il reste", ipa: "/il ʁɛst/", en: "he stays / remains", example: "Il reste calme.", exampleEn: "He remains calm.", negative: "Il ne reste pas calme.", negativeEn: "He does not remain calm." },
      { pronoun: "elle", form: "reste", full: "elle reste", ipa: "/ɛl ʁɛst/", en: "she stays / remains", example: "Elle reste avec ses amis.", exampleEn: "She stays with her friends.", negative: "Elle ne reste pas avec ses amis.", negativeEn: "She does not stay with her friends." },
      { pronoun: "nous", form: "restons", full: "nous restons", ipa: "/nu ʁɛs.tɔ̃/", en: "we stay / remain", example: "Nous restons deux jours à Lyon.", exampleEn: "We are staying in Lyon for two days.", negative: "Nous ne restons pas deux jours à Lyon.", negativeEn: "We are not staying in Lyon for two days." },
      { pronoun: "vous", form: "restez", full: "vous restez", ipa: "/vu ʁɛs.te/", en: "you stay / remain", example: "Vous restez près de la porte.", exampleEn: "You stay near the door.", negative: "Vous ne restez pas près de la porte.", negativeEn: "You do not stay near the door." },
      { pronoun: "ils", form: "restent", full: "ils restent", ipa: "/il ʁɛst/", en: "they stay / remain", example: "Ils restent au bureau tard.", exampleEn: "They stay at the office late.", negative: "Ils ne restent pas au bureau tard.", negativeEn: "They do not stay at the office late." },
      { pronoun: "elles", form: "restent", full: "elles restent", ipa: "/ɛl ʁɛst/", en: "they stay / remain", example: "Elles restent en contact.", exampleEn: "They stay in touch.", negative: "Elles ne restent pas en contact.", negativeEn: "They do not stay in touch." }
    ];

    const tomberRows = [
      { pronoun: "je", form: "tombe", full: "je tombe", ipa: "/ʒə tɔ̃b/", en: "I fall", example: "Je tombe souvent sur ce mot.", exampleEn: "I often come across this word.", negative: "Je ne tombe pas souvent sur ce mot.", negativeEn: "I do not often come across this word." },
      { pronoun: "tu", form: "tombes", full: "tu tombes", ipa: "/ty tɔ̃b/", en: "you fall", example: "Tu tombes dans l’escalier.", exampleEn: "You fall on the stairs.", negative: "Tu ne tombes pas dans l’escalier.", negativeEn: "You do not fall on the stairs." },
      { pronoun: "il", form: "tombe", full: "il tombe", ipa: "/il tɔ̃b/", en: "he / it falls", example: "Il tombe à la fin de la course.", exampleEn: "He falls at the end of the race.", negative: "Il ne tombe pas à la fin de la course.", negativeEn: "He does not fall at the end of the race." },
      { pronoun: "elle", form: "tombe", full: "elle tombe", ipa: "/ɛl tɔ̃b/", en: "she / it falls", example: "La pluie tombe doucement.", exampleEn: "The rain falls gently.", negative: "La pluie ne tombe pas doucement.", negativeEn: "The rain does not fall gently." },
      { pronoun: "nous", form: "tombons", full: "nous tombons", ipa: "/nu tɔ̃.bɔ̃/", en: "we fall", example: "Nous tombons d’accord sur ce point.", exampleEn: "We agree on this point.", negative: "Nous ne tombons pas d’accord sur ce point.", negativeEn: "We do not agree on this point." },
      { pronoun: "vous", form: "tombez", full: "vous tombez", ipa: "/vu tɔ̃.be/", en: "you fall", example: "Vous tombez au bon moment.", exampleEn: "You arrive at just the right time.", negative: "Vous ne tombez pas au bon moment.", negativeEn: "You do not arrive at the right time." },
      { pronoun: "ils", form: "tombent", full: "ils tombent", ipa: "/il tɔ̃b/", en: "they fall", example: "Ils tombent de fatigue.", exampleEn: "They are exhausted.", negative: "Ils ne tombent pas de fatigue.", negativeEn: "They are not exhausted." },
      { pronoun: "elles", form: "tombent", full: "elles tombent", ipa: "/ɛl tɔ̃b/", en: "they fall", example: "Les feuilles tombent en automne.", exampleEn: "The leaves fall in autumn.", negative: "Les feuilles ne tombent pas en automne.", negativeEn: "The leaves do not fall in autumn." }
    ];

    const naitreRows = [
      { pronoun: "je", form: "nais", full: "je nais", ipa: "/ʒə nɛ/", en: "I am born", example: "Je nais dans un petit village dans ce roman.", exampleEn: "I am born in a small village in this novel.", negative: "Je ne nais pas dans un petit village dans ce roman.", negativeEn: "I am not born in a small village in this novel." },
      { pronoun: "tu", form: "nais", full: "tu nais", ipa: "/ty nɛ/", en: "you are born", example: "Tu nais libre dans cette histoire.", exampleEn: "You are born free in this story.", negative: "Tu ne nais pas libre dans cette histoire.", negativeEn: "You are not born free in this story." },
      { pronoun: "il", form: "naît", full: "il naît", ipa: "/il nɛ/", en: "he / it is born", example: "Il naît en hiver dans le récit.", exampleEn: "He is born in winter in the story.", negative: "Il ne naît pas en hiver dans le récit.", negativeEn: "He is not born in winter in the story." },
      { pronoun: "elle", form: "naît", full: "elle naît", ipa: "/ɛl nɛ/", en: "she / it is born", example: "Une idée naît pendant la réunion.", exampleEn: "An idea is born during the meeting.", negative: "Aucune idée ne naît pendant la réunion.", negativeEn: "No idea is born during the meeting." },
      { pronoun: "nous", form: "naissons", full: "nous naissons", ipa: "/nu nɛ.sɔ̃/", en: "we are born", example: "Nous naissons tous égaux.", exampleEn: "We are all born equal.", negative: "Nous ne naissons pas tous égaux dans ce monde imaginaire.", negativeEn: "We are not all born equal in this imaginary world." },
      { pronoun: "vous", form: "naissez", full: "vous naissez", ipa: "/vu nɛ.se/", en: "you are born", example: "Vous naissez sous une bonne étoile dans ce conte.", exampleEn: "You are born under a lucky star in this tale.", negative: "Vous ne naissez pas sous une bonne étoile dans ce conte.", negativeEn: "You are not born under a lucky star in this tale." },
      { pronoun: "ils", form: "naissent", full: "ils naissent", ipa: "/il nɛs/", en: "they are born", example: "Ils naissent au printemps.", exampleEn: "They are born in spring.", negative: "Ils ne naissent pas au printemps.", negativeEn: "They are not born in spring." },
      { pronoun: "elles", form: "naissent", full: "elles naissent", ipa: "/ɛl nɛs/", en: "they are born", example: "Elles naissent en bonne santé.", exampleEn: "They are born healthy.", negative: "Elles ne naissent pas en bonne santé.", negativeEn: "They are not born healthy." }
    ];

    const mourirRows = [
      { pronoun: "je", form: "meurs", full: "je meurs", ipa: "/ʒə mœʁ/", en: "I die / am dying", example: "Je meurs de faim.", exampleEn: "I am starving.", negative: "Je ne meurs pas de faim.", negativeEn: "I am not starving." },
      { pronoun: "tu", form: "meurs", full: "tu meurs", ipa: "/ty mœʁ/", en: "you die / are dying", example: "Tu meurs de rire.", exampleEn: "You are dying of laughter.", negative: "Tu ne meurs pas de rire.", negativeEn: "You are not dying of laughter." },
      { pronoun: "il", form: "meurt", full: "il meurt", ipa: "/il mœʁ/", en: "he / it dies", example: "Il meurt à la fin du film.", exampleEn: "He dies at the end of the movie.", negative: "Il ne meurt pas à la fin du film.", negativeEn: "He does not die at the end of the movie." },
      { pronoun: "elle", form: "meurt", full: "elle meurt", ipa: "/ɛl mœʁ/", en: "she / it dies", example: "La plante meurt sans eau.", exampleEn: "The plant dies without water.", negative: "La plante ne meurt pas sans eau.", negativeEn: "The plant does not die without water." },
      { pronoun: "nous", form: "mourons", full: "nous mourons", ipa: "/nu mu.ʁɔ̃/", en: "we die / are dying", example: "Nous mourons d’envie de partir.", exampleEn: "We are dying to leave.", negative: "Nous ne mourons pas d’envie de partir.", negativeEn: "We are not dying to leave." },
      { pronoun: "vous", form: "mourez", full: "vous mourez", ipa: "/vu mu.ʁe/", en: "you die / are dying", example: "Vous mourez de curiosité.", exampleEn: "You are dying of curiosity.", negative: "Vous ne mourez pas de curiosité.", negativeEn: "You are not dying of curiosity." },
      { pronoun: "ils", form: "meurent", full: "ils meurent", ipa: "/il mœʁ/", en: "they die / are dying", example: "Ils meurent de soif dans le désert.", exampleEn: "They are dying of thirst in the desert.", negative: "Ils ne meurent pas de soif dans le désert.", negativeEn: "They are not dying of thirst in the desert." },
      { pronoun: "elles", form: "meurent", full: "elles meurent", ipa: "/ɛl mœʁ/", en: "they die / are dying", example: "Elles meurent de peur.", exampleEn: "They are scared to death.", negative: "Elles ne meurent pas de peur.", negativeEn: "They are not scared to death." }
    ];

    const devenirRows = [
      { pronoun: "je", form: "deviens", full: "je deviens", ipa: "/ʒə də.vjɛ̃/", en: "I become", example: "Je deviens plus patient.", exampleEn: "I am becoming more patient.", negative: "Je ne deviens pas plus patient.", negativeEn: "I am not becoming more patient." },
      { pronoun: "tu", form: "deviens", full: "tu deviens", ipa: "/ty də.vjɛ̃/", en: "you become", example: "Tu deviens très bon en français.", exampleEn: "You are becoming very good at French.", negative: "Tu ne deviens pas très bon en français.", negativeEn: "You are not becoming very good at French." },
      { pronoun: "il", form: "devient", full: "il devient", ipa: "/il də.vjɛ̃/", en: "he / it becomes", example: "Il devient médecin.", exampleEn: "He becomes a doctor.", negative: "Il ne devient pas médecin.", negativeEn: "He does not become a doctor." },
      { pronoun: "elle", form: "devient", full: "elle devient", ipa: "/ɛl də.vjɛ̃/", en: "she / it becomes", example: "Elle devient célèbre.", exampleEn: "She becomes famous.", negative: "Elle ne devient pas célèbre.", negativeEn: "She does not become famous." },
      { pronoun: "nous", form: "devenons", full: "nous devenons", ipa: "/nu də.və.nɔ̃/", en: "we become", example: "Nous devenons amis.", exampleEn: "We become friends.", negative: "Nous ne devenons pas amis.", negativeEn: "We do not become friends." },
      { pronoun: "vous", form: "devenez", full: "vous devenez", ipa: "/vu də.və.ne/", en: "you become", example: "Vous devenez plus confiants.", exampleEn: "You are becoming more confident.", negative: "Vous ne devenez pas plus confiants.", negativeEn: "You are not becoming more confident." },
      { pronoun: "ils", form: "deviennent", full: "ils deviennent", ipa: "/il də.vjɛn/", en: "they become", example: "Ils deviennent voisins.", exampleEn: "They become neighbors.", negative: "Ils ne deviennent pas voisins.", negativeEn: "They do not become neighbors." },
      { pronoun: "elles", form: "deviennent", full: "elles deviennent", ipa: "/ɛl də.vjɛn/", en: "they become", example: "Elles deviennent indépendantes.", exampleEn: "They become independent.", negative: "Elles ne deviennent pas indépendantes.", negativeEn: "They do not become independent." }
    ];

    const mettreRows = [
      { pronoun: "je", form: "mets", full: "je mets", ipa: "/ʒə mɛ/", en: "I put / put on", example: "Je mets les clés sur la table.", exampleEn: "I put the keys on the table.", negative: "Je ne mets pas les clés sur la table.", negativeEn: "I do not put the keys on the table.", question: "Où est-ce que je mets les clés ?" },
      { pronoun: "tu", form: "mets", full: "tu mets", ipa: "/ty mɛ/", en: "you put / put on", example: "Tu mets ton manteau avant de sortir.", exampleEn: "You put on your coat before going out.", negative: "Tu ne mets pas ton manteau avant de sortir.", negativeEn: "You do not put on your coat before going out.", question: "Mets-tu ton manteau avant de sortir ?" },
      { pronoun: "il", form: "met", full: "il met", ipa: "/il mɛ/", en: "he puts / sets", example: "Il met la table avant le dîner.", exampleEn: "He sets the table before dinner.", negative: "Il ne met pas la table avant le dîner.", negativeEn: "He does not set the table before dinner.", question: "Met-il la table avant le dîner ?" },
      { pronoun: "elle", form: "met", full: "elle met", ipa: "/ɛl mɛ/", en: "she puts", example: "Elle met du lait dans son café.", exampleEn: "She puts milk in her coffee.", negative: "Elle ne met pas de lait dans son café.", negativeEn: "She does not put milk in her coffee.", question: "Que met-elle dans son café ?" },
      { pronoun: "nous", form: "mettons", full: "nous mettons", ipa: "/nu mɛ.tɔ̃/", en: "we put / take time", example: "Nous mettons vingt minutes pour aller à la gare.", exampleEn: "We take twenty minutes to get to the train station.", negative: "Nous ne mettons pas vingt minutes pour aller à la gare.", negativeEn: "We do not take twenty minutes to get to the train station.", question: "Combien de temps mettons-nous pour aller à la gare ?" },
      { pronoun: "vous", form: "mettez", full: "vous mettez", ipa: "/vu mɛ.te/", en: "you put", example: "Vous mettez le document dans ce dossier.", exampleEn: "You put the document in this folder.", negative: "Vous ne mettez pas le document dans ce dossier.", negativeEn: "You do not put the document in this folder.", question: "Dans quel dossier mettez-vous le document ?" },
      { pronoun: "ils", form: "mettent", full: "ils mettent", ipa: "/il mɛt/", en: "they put", example: "Ils mettent la musique trop fort.", exampleEn: "They play the music too loudly.", negative: "Ils ne mettent pas la musique trop fort.", negativeEn: "They do not play the music too loudly.", question: "Pourquoi mettent-ils la musique si fort ?" },
      { pronoun: "elles", form: "mettent", full: "elles mettent", ipa: "/ɛl mɛt/", en: "they put", example: "Elles mettent leurs chaussures dans l’entrée.", exampleEn: "They put their shoes in the entryway.", negative: "Elles ne mettent pas leurs chaussures dans l’entrée.", negativeEn: "They do not put their shoes in the entryway.", question: "Où mettent-elles leurs chaussures ?" }
    ];

    const changerRows = [
      {
        pronoun: "je",
        form: "change",
        full: "je change",
        ipa: "/ʒə ʃɑ̃ʒ/",
        en: "I change",
        examples: [
          { id: "changer-direct-object", meaning: "changer + direct object", fr: "Je change le mot dans cette phrase.", en: "I change the word in this sentence.", negative: "Je ne change pas le mot dans cette phrase.", negativeEn: "I do not change the word in this sentence.", question: "Quel mot est-ce que je change dans cette phrase ?" },
          { id: "changer-de-noun", meaning: "changer de + noun", fr: "Je change de train à Lyon.", en: "I change trains in Lyon.", negative: "Je ne change pas de train à Lyon.", negativeEn: "I do not change trains in Lyon.", question: "Où est-ce que je change de train ?" }
        ]
      },
      { pronoun: "tu", form: "changes", full: "tu changes", ipa: "/ty ʃɑ̃ʒ/", en: "you change", example: "Tu changes d’avis après la réunion.", exampleEn: "You change your mind after the meeting.", negative: "Tu ne changes pas d’avis après la réunion.", negativeEn: "You do not change your mind after the meeting.", question: "Pourquoi changes-tu d’avis ?" },
      { pronoun: "il", form: "change", full: "il change", ipa: "/il ʃɑ̃ʒ/", en: "he changes", example: "Il change la date du rendez-vous.", exampleEn: "He changes the appointment date.", negative: "Il ne change pas la date du rendez-vous.", negativeEn: "He does not change the appointment date.", question: "Quand change-t-il la date du rendez-vous ?" },
      { pronoun: "elle", form: "change", full: "elle change", ipa: "/ɛl ʃɑ̃ʒ/", en: "she changes", example: "Elle change de travail en septembre.", exampleEn: "She changes jobs in September.", negative: "Elle ne change pas de travail en septembre.", negativeEn: "She does not change jobs in September.", question: "Quand change-t-elle de travail ?" },
      { pronoun: "nous", form: "changeons", full: "nous changeons", ipa: "/nu ʃɑ̃.ʒɔ̃/", en: "we change", example: "Nous changeons la couleur du mur.", exampleEn: "We change the color of the wall.", negative: "Nous ne changeons pas la couleur du mur.", negativeEn: "We do not change the color of the wall.", question: "Que changeons-nous dans la pièce ?" },
      { pronoun: "vous", form: "changez", full: "vous changez", ipa: "/vu ʃɑ̃.ʒe/", en: "you change", example: "Vous changez de sujet.", exampleEn: "You change the subject.", negative: "Vous ne changez pas de sujet.", negativeEn: "You do not change the subject.", question: "Pourquoi changez-vous de sujet ?" },
      { pronoun: "ils", form: "changent", full: "ils changent", ipa: "/il ʃɑ̃ʒ/", en: "they change", example: "Ils changent le plan du voyage.", exampleEn: "They change the travel plan.", negative: "Ils ne changent pas le plan du voyage.", negativeEn: "They do not change the travel plan.", question: "Que changent-ils dans le plan du voyage ?" },
      { pronoun: "elles", form: "changent", full: "elles changent", ipa: "/ɛl ʃɑ̃ʒ/", en: "they change", example: "Elles changent de place après la pause.", exampleEn: "They change seats after the break.", negative: "Elles ne changent pas de place après la pause.", negativeEn: "They do not change seats after the break.", question: "Quand changent-elles de place ?" }
    ];

    const supprimerRows = [
      { pronoun: "je", form: "supprime", full: "je supprime", ipa: "/ʒə sy.pʁim/", en: "I delete / remove", example: "Je supprime un ancien message.", exampleEn: "I delete an old message.", negative: "Je ne supprime pas d’ancien message.", negativeEn: "I do not delete an old message.", question: "Quel message est-ce que je supprime ?" },
      { pronoun: "tu", form: "supprimes", full: "tu supprimes", ipa: "/ty sy.pʁim/", en: "you delete / remove", example: "Tu supprimes cette application.", exampleEn: "You delete this app.", negative: "Tu ne supprimes pas cette application.", negativeEn: "You do not delete this app.", question: "Pourquoi supprimes-tu cette application ?" },
      { pronoun: "il", form: "supprime", full: "il supprime", ipa: "/il sy.pʁim/", en: "he deletes / removes", example: "Il supprime le fichier par erreur.", exampleEn: "He deletes the file by mistake.", negative: "Il ne supprime pas le fichier par erreur.", negativeEn: "He does not delete the file by mistake.", question: "Quel fichier supprime-t-il par erreur ?" },
      { pronoun: "elle", form: "supprime", full: "elle supprime", ipa: "/ɛl sy.pʁim/", en: "she removes", example: "Elle supprime le sucre de son café.", exampleEn: "She removes sugar from her coffee.", negative: "Elle ne supprime pas le sucre de son café.", negativeEn: "She does not remove sugar from her coffee.", question: "Pourquoi supprime-t-elle le sucre de son café ?" },
      { pronoun: "nous", form: "supprimons", full: "nous supprimons", ipa: "/nu sy.pʁi.mɔ̃/", en: "we delete / remove", example: "Nous supprimons les photos floues.", exampleEn: "We delete the blurry photos.", negative: "Nous ne supprimons pas les photos floues.", negativeEn: "We do not delete the blurry photos.", question: "Quelles photos supprimons-nous ?" },
      { pronoun: "vous", form: "supprimez", full: "vous supprimez", ipa: "/vu sy.pʁi.me/", en: "you delete / remove", example: "Vous supprimez un paragraphe du texte.", exampleEn: "You remove a paragraph from the text.", negative: "Vous ne supprimez pas de paragraphe du texte.", negativeEn: "You do not remove a paragraph from the text.", question: "Quel paragraphe supprimez-vous du texte ?" },
      { pronoun: "ils", form: "suppriment", full: "ils suppriment", ipa: "/il sy.pʁim/", en: "they delete / remove", example: "Ils suppriment les informations personnelles du document.", exampleEn: "They remove the personal information from the document.", negative: "Ils ne suppriment pas les informations personnelles du document.", negativeEn: "They do not remove the personal information from the document.", question: "Quelles informations suppriment-ils du document ?" },
      { pronoun: "elles", form: "suppriment", full: "elles suppriment", ipa: "/ɛl sy.pʁim/", en: "they delete / remove", example: "Elles suppriment leurs anciens comptes.", exampleEn: "They delete their old accounts.", negative: "Elles ne suppriment pas leurs anciens comptes.", negativeEn: "They do not delete their old accounts.", question: "Quels comptes suppriment-elles ?" }
    ];

    const impersonalValoirRows = [
      {
        pronoun: "il", form: "vaut", full: "il vaut", ipa: "/il vo/", en: "it is worth; with mieux: it is better",
        examples: [
          { id: "mieux-infinitive", meaning: "il vaut mieux + infinitive — it is better to", fr: "Il vaut mieux réserver à l’avance.", en: "It is better to book in advance.", negative: "Il vaut mieux ne pas attendre le dernier moment.", negativeEn: "It is better not to wait until the last moment.", question: "Vaut-il mieux réserver à l’avance ?" },
          { id: "mieux-subjunctive", meaning: "il vaut mieux que + subjunctive", fr: "Il vaut mieux que tu partes tôt.", en: "It is better for you to leave early.", negative: "Il vaut mieux que tu ne partes pas seul.", negativeEn: "It is better for you not to leave alone.", question: "Vaut-il mieux que tu partes tôt ?" },
          { id: "worth-referential-il", meaning: "il vaut — it is worth (il refers to an object)", fr: "Ce vélo est ancien, mais il vaut encore cent euros.", en: "This bicycle is old, but it is still worth one hundred euros.", negative: "Il ne vaut pas cent euros.", negativeEn: "It is not worth one hundred euros.", question: "Combien vaut ce vélo ?" }
        ]
      }
    ];

    const falloirRows = [
      { pronoun: "il", form: "faut", full: "il faut", en: "one must / needs to", example: "Il faut réserver une table.", exampleEn: "We need to reserve a table.", negative: "Il ne faut pas réserver de table.", negativeEn: "We must not reserve a table.", question: "Faut-il réserver une table ?" }
    ];

    const ilYARows = [
      { pronoun: "il", form: "y a", full: "il y a", en: "there is / there are", example: "Il y a une pharmacie près de la gare.", exampleEn: "There is a pharmacy near the train station.", negative: "Il n’y a pas de pharmacie près de la gare.", negativeEn: "There is no pharmacy near the train station.", question: "Y a-t-il une pharmacie près de la gare ?" }
    ];

    const impersonalFaireRows = [
      { pronoun: "il", form: "fait", full: "il fait", ipa: "/il fɛ/", en: "it is / weather expression", example: "Il fait chaud aujourd’hui.", exampleEn: "It is hot today.", negative: "Il ne fait pas chaud aujourd’hui.", negativeEn: "It is not hot today.", question: "Fait-il chaud aujourd’hui ?" },
      {
        pronoun: "ça",
        form: "fait",
        full: "ça fait",
        ipa: "/sa fɛ/",
        en: "it has been / it makes / it feels",
        examples: [
          {
            id: "elapsed-duration-ca-fait-que", meaning: "elapsed duration: ça fait ... que",
            fr: "Ça fait deux ans que j’habite ici.",
            en: "I have lived here for two years.",
            negative: "Ça ne fait pas deux ans que j’habite ici.",
            question: "Ça fait combien de temps que vous habitez ici ?"
          },
          {
            id: "effect-or-feeling-ca-fait", meaning: "effect or feeling: ça fait ...",
            fr: "Ça fait du bien de se reposer.",
            en: "Resting feels good.",
            negative: "Ça ne fait pas de bien de travailler sans pause.",
            question: "Est-ce que ça fait du bien de marcher un peu ?"
          }
        ]
      }
    ];

    const impersonalEtreRows = [
      { pronoun: "il", form: "est", full: "il est", en: "it is / time expression", example: "Il est huit heures.", exampleEn: "It is eight o’clock.", negative: "Il n’est pas huit heures.", negativeEn: "It is not eight o’clock.", question: "Est-il huit heures ?" }
    ];

    const pleuvoirRows = [
      { pronoun: "il", form: "pleut", full: "il pleut", ipa: "/il plø/", en: "it rains / is raining", example: "Il pleut ce matin.", exampleEn: "It is raining this morning.", negative: "Il ne pleut pas ce matin.", negativeEn: "It is not raining this morning.", question: "Pleut-il ce matin ?" }
    ];

    const sAgirRows = [
      {
        pronoun: "il", form: "s’agit", full: "il s’agit", ipa: "/il sa.ʒi/", en: "it is about / it is a matter of",
        examples: [
          { id: "il-s-agit-de-noun-it-is-about", meaning: "il s’agit de + noun — it is about", fr: "Il s’agit du nouveau projet.", en: "It is about the new project.", negative: "Il ne s’agit pas du nouveau projet.", negativeEn: "It is not about the new project.", question: "De quoi s’agit-il ?" },
          { id: "de-becomes-d-before-a-vowel", meaning: "de becomes d’ before a vowel", fr: "Il s’agit d’un problème technique.", en: "It is a technical problem.", negative: "Il ne s’agit pas d’un problème technique.", negativeEn: "It is not a technical problem.", question: "S’agit-il d’un problème technique ?" },
          { id: "il-s-agit-de-infinitive-the-aim-is-to", meaning: "il s’agit de + infinitive — the aim is to", fr: "Il s’agit de trouver une solution.", en: "The aim is to find a solution.", negative: "Il ne s’agit pas de trouver une solution.", negativeEn: "The aim is not to find a solution.", question: "S’agit-il de trouver une solution ?" }
        ]
      }
    ];

    const vivreRows = [
      { pronoun: "je", form: "vis", full: "je vis", ipa: "/ʒə vi/", en: "I live / experience", example: "Je vis à Lyon.", exampleEn: "I live in Lyon.", negative: "Je ne vis pas à Lyon.", negativeEn: "I do not live in Lyon.", question: "Où est-ce que je vis ?" },
      { pronoun: "tu", form: "vis", full: "tu vis", ipa: "/ty vi/", en: "you live / experience", example: "Tu vis avec tes parents.", exampleEn: "You live with your parents.", negative: "Tu ne vis pas avec tes parents.", negativeEn: "You do not live with your parents.", question: "Avec qui vis-tu ?" },
      { pronoun: "il", form: "vit", full: "il vit", ipa: "/il vi/", en: "he lives / experiences", example: "Il vit en France.", exampleEn: "He lives in France.", negative: "Il ne vit pas en France.", negativeEn: "He does not live in France.", question: "Où vit-il ?" },
      { pronoun: "elle", form: "vit", full: "elle vit", ipa: "/ɛl vi/", en: "she lives / experiences", example: "Elle vit seule.", exampleEn: "She lives alone.", negative: "Elle ne vit pas seule.", negativeEn: "She does not live alone.", question: "Vit-elle seule ?" },
      { pronoun: "nous", form: "vivons", full: "nous vivons", ipa: "/nu vi.vɔ̃/", en: "we live / experience", example: "Nous vivons près de la mer.", exampleEn: "We live near the sea.", negative: "Nous ne vivons pas près de la mer.", negativeEn: "We do not live near the sea.", question: "Où vivons-nous ?" },
      { pronoun: "vous", form: "vivez", full: "vous vivez", ipa: "/vu vi.ve/", en: "you live / experience", example: "Vous vivez en ville.", exampleEn: "You live in the city.", negative: "Vous ne vivez pas en ville.", negativeEn: "You do not live in the city.", question: "Est-ce que vous vivez en ville ?" },
      { pronoun: "ils", form: "vivent", full: "ils vivent", ipa: "/il viv/", en: "they live / experience", example: "Ils vivent dans le même quartier.", exampleEn: "They live in the same neighborhood.", negative: "Ils ne vivent pas dans le même quartier.", negativeEn: "They do not live in the same neighborhood.", question: "Où vivent-ils ?" },
      { pronoun: "elles", form: "vivent", full: "elles vivent", ipa: "/ɛl viv/", en: "they live / experience", example: "Elles vivent une grande aventure.", exampleEn: "They are experiencing a great adventure.", negative: "Elles ne vivent pas de grande aventure.", negativeEn: "They are not experiencing a great adventure.", question: "Quelle aventure vivent-elles ?" }
    ];

    const suivreRows = [
      { pronoun: "je", form: "suis", full: "je suis", ipa: "/ʒə sɥi/", en: "I follow / take", example: "Je suis un cours de français le lundi.", exampleEn: "I take a French class on Mondays.", negative: "Je ne suis pas de cours de français le lundi.", negativeEn: "I do not take a French class on Mondays.", question: "Quel cours est-ce que je suis le lundi ?" },
      { pronoun: "tu", form: "suis", full: "tu suis", ipa: "/ty sɥi/", en: "you follow", example: "Tu suis ton guide dans la foule.", exampleEn: "You follow your guide through the crowd.", negative: "Tu ne suis pas ton guide dans la foule.", negativeEn: "You do not follow your guide through the crowd.", question: "Qui suis-tu dans la foule ?" },
      { pronoun: "il", form: "suit", full: "il suit", ipa: "/il sɥi/", en: "he follows", example: "Il suit les instructions du médecin.", exampleEn: "He follows the doctor’s instructions.", negative: "Il ne suit pas les instructions du médecin.", negativeEn: "He does not follow the doctor’s instructions.", question: "Suit-il les instructions du médecin ?" },
      { pronoun: "elle", form: "suit", full: "elle suit", ipa: "/ɛl sɥi/", en: "she follows / keeps up with", example: "Elle suit une série française en ce moment.", exampleEn: "She is following a French series right now.", negative: "Elle ne suit pas de série française en ce moment.", negativeEn: "She is not following a French series right now.", question: "Quelle série suit-elle en ce moment ?" },
      { pronoun: "nous", form: "suivons", full: "nous suivons", ipa: "/nu sɥi.vɔ̃/", en: "we follow", example: "Nous suivons ce chemin jusqu’à la gare.", exampleEn: "We follow this path to the train station.", negative: "Nous ne suivons pas ce chemin jusqu’à la gare.", negativeEn: "We do not follow this path to the train station.", question: "Quel chemin suivons-nous jusqu’à la gare ?" },
      { pronoun: "vous", form: "suivez", full: "vous suivez", ipa: "/vu sɥi.ve/", en: "you follow / keep up with", example: "Vous suivez les actualités chaque matin.", exampleEn: "You follow the news every morning.", negative: "Vous ne suivez pas les actualités chaque matin.", negativeEn: "You do not follow the news every morning.", question: "Est-ce que vous suivez les actualités chaque matin ?" },
      { pronoun: "ils", form: "suivent", full: "ils suivent", ipa: "/il sɥiv/", en: "they follow", example: "Ils suivent leurs amis sur les réseaux sociaux.", exampleEn: "They follow their friends on social media.", negative: "Ils ne suivent pas leurs amis sur les réseaux sociaux.", negativeEn: "They do not follow their friends on social media.", question: "Qui suivent-ils sur les réseaux sociaux ?" },
      { pronoun: "elles", form: "suivent", full: "elles suivent", ipa: "/ɛl sɥiv/", en: "they follow", example: "Elles suivent un régime végétarien.", exampleEn: "They follow a vegetarian diet.", negative: "Elles ne suivent pas de régime végétarien.", negativeEn: "They do not follow a vegetarian diet.", question: "Suivent-elles un régime végétarien ?" }
    ];

    const comprendreRows = [
      { pronoun: "je", form: "comprends", full: "je comprends", ipa: "/ʒə kɔ̃.pʁɑ̃/", en: "I understand", example: "Je comprends cette règle.", exampleEn: "I understand this rule.", negative: "Je ne comprends pas cette règle.", negativeEn: "I do not understand this rule.", question: "Est-ce que je comprends cette règle ?" },
      { pronoun: "tu", form: "comprends", full: "tu comprends", ipa: "/ty kɔ̃.pʁɑ̃/", en: "you understand", example: "Tu comprends le message.", exampleEn: "You understand the message.", negative: "Tu ne comprends pas le message.", negativeEn: "You do not understand the message.", question: "Comprends-tu le message ?" },
      { pronoun: "il", form: "comprend", full: "il comprend", ipa: "/il kɔ̃.pʁɑ̃/", en: "he understands", example: "Il comprend bien le problème.", exampleEn: "He understands the problem well.", negative: "Il ne comprend pas bien le problème.", negativeEn: "He does not understand the problem well.", question: "Comprend-il bien le problème ?" },
      { pronoun: "elle", form: "comprend", full: "elle comprend", ipa: "/ɛl kɔ̃.pʁɑ̃/", en: "she understands", example: "Elle comprend le français.", exampleEn: "She understands French.", negative: "Elle ne comprend pas le français.", negativeEn: "She does not understand French.", question: "Est-ce qu’elle comprend le français ?" },
      { pronoun: "nous", form: "comprenons", full: "nous comprenons", ipa: "/nu kɔ̃.pʁə.nɔ̃/", en: "we understand", example: "Nous comprenons la leçon.", exampleEn: "We understand the lesson.", negative: "Nous ne comprenons pas la leçon.", negativeEn: "We do not understand the lesson.", question: "Comprenons-nous la leçon ?" },
      { pronoun: "vous", form: "comprenez", full: "vous comprenez", ipa: "/vu kɔ̃.pʁə.ne/", en: "you understand", example: "Vous comprenez la consigne.", exampleEn: "You understand the instruction.", negative: "Vous ne comprenez pas la consigne.", negativeEn: "You do not understand the instruction.", question: "Que comprenez-vous ?" },
      { pronoun: "ils", form: "comprennent", full: "ils comprennent", ipa: "/il kɔ̃.pʁɛn/", en: "they understand", example: "Ils comprennent le plan.", exampleEn: "They understand the plan.", negative: "Ils ne comprennent pas le plan.", negativeEn: "They do not understand the plan.", question: "Comprennent-ils le plan ?" },
      { pronoun: "elles", form: "comprennent", full: "elles comprennent", ipa: "/ɛl kɔ̃.pʁɛn/", en: "they understand", example: "Elles comprennent les explications.", exampleEn: "They understand the explanations.", negative: "Elles ne comprennent pas les explications.", negativeEn: "They do not understand the explanations.", question: "Comprennent-elles les explications ?" }
    ];

    const attendreRows = [
      { pronoun: "j’", form: "attends", full: "j’attends", ipa: "/ʒa.tɑ̃/", en: "I wait / expect", example: "J’attends le bus.", exampleEn: "I am waiting for the bus.", negative: "Je n’attends pas le bus.", negativeEn: "I am not waiting for the bus.", question: "Est-ce que j’attends le bus ?" },
      {
        pronoun: "tu",
        form: "attends",
        full: "tu attends",
        ipa: "/ty a.tɑ̃/",
        en: "you wait / expect",
        examples: [
          { id: "wait-for-someone", meaning: "Wait for someone", fr: "Tu attends ta sœur.", en: "You are waiting for your sister.", negative: "Tu n’attends pas ta sœur.", negativeEn: "You are not waiting for your sister.", question: "Qui attends-tu ?" },
          { id: "imperative-direct-object", meaning: "Imperative + direct object", statementLabel: "Imperative", fr: "Attends-moi !", en: "Wait for me!", negative: "Ne m’attends pas !", negativeEn: "Do not wait for me!", question: "Peux-tu m’attendre ?" }
        ]
      },
      { pronoun: "il", form: "attend", full: "il attend", ipa: "/il a.tɑ̃/", en: "he waits / expects", example: "Il attend son ami devant le café.", exampleEn: "He is waiting for his friend in front of the café.", negative: "Il n’attend pas son ami devant le café.", negativeEn: "He is not waiting for his friend in front of the café.", question: "Qui attend-il devant le café ?" },
      { pronoun: "elle", form: "attend", full: "elle attend", ipa: "/ɛl a.tɑ̃/", en: "she waits / expects", example: "Elle attend le train.", exampleEn: "She is waiting for the train.", negative: "Elle n’attend pas le train.", negativeEn: "She is not waiting for the train.", question: "Quel train attend-elle ?" },
      { pronoun: "nous", form: "attendons", full: "nous attendons", ipa: "/nu za.tɑ̃.dɔ̃/", en: "we wait / expect", example: "Nous attendons devant le cinéma.", exampleEn: "We are waiting in front of the cinema.", negative: "Nous n’attendons pas devant le cinéma.", negativeEn: "We are not waiting in front of the cinema.", question: "Où attendons-nous ?" },
      { pronoun: "vous", form: "attendez", full: "vous attendez", ipa: "/vu za.tɑ̃.de/", en: "you wait / expect", example: "Vous attendez le médecin.", exampleEn: "You are waiting for the doctor.", negative: "Vous n’attendez pas le médecin.", negativeEn: "You are not waiting for the doctor.", question: "Attendez-vous le médecin ?" },
      { pronoun: "ils", form: "attendent", full: "ils attendent", ipa: "/il za.tɑ̃d/", en: "they wait / expect", example: "Ils attendent le début du cours.", exampleEn: "They are waiting for the start of class.", negative: "Ils n’attendent pas le début du cours.", negativeEn: "They are not waiting for the start of class.", question: "Attendent-ils le début du cours ?" },
      { pronoun: "elles", form: "attendent", full: "elles attendent", ipa: "/ɛl za.tɑ̃d/", en: "they wait / expect", example: "Elles attendent une réponse.", exampleEn: "They are waiting for an answer.", negative: "Elles n’attendent pas de réponse.", negativeEn: "They are not waiting for an answer.", question: "Qu’attendent-elles ?" }
    ];

    const penserRows = [
      { pronoun: "je", form: "pense", full: "je pense", ipa: "/ʒə pɑ̃s/", en: "I think", example: "Je pense à mes amis.", exampleEn: "I am thinking about my friends.", negative: "Je ne pense pas à mes amis.", negativeEn: "I am not thinking about my friends.", question: "À qui est-ce que je pense ?" },
      {
        pronoun: "tu",
        form: "penses",
        full: "tu penses",
        ipa: "/ty pɑ̃s/",
        en: "you think",
        examples: [
          { id: "penser-a-think-about", meaning: "penser à (think about; have in mind)", fr: "Tu penses à ce film.", en: "You are thinking about this film.", negative: "Tu ne penses pas à ce film.", negativeEn: "You are not thinking about this film.", question: "Penses-tu à ce film ?", questionEn: "Are you thinking about this film?" },
          { id: "penser-de-have-an-opinion", meaning: "penser de (have an opinion)", fr: "Tu penses du bien de ce film.", en: "You think highly of this movie.", negative: "Tu ne penses pas du bien de ce film.", negativeEn: "You do not think highly of this movie.", question: "Que penses-tu de ce film ?", questionEn: "What do you think of this film?" },
          { id: "penser-que-think-that", meaning: "penser que (think that)", fr: "Tu penses que c’est une bonne idée.", en: "You think that it is a good idea.", negative: "Tu ne penses pas que ce soit une bonne idée.", negativeEn: "You do not think that it is a good idea.", question: "Est-ce que tu penses que c’est une bonne idée ?" },
          { id: "en-penser-think-of-it", meaning: "en penser (think of it)", fr: "Tu en penses du bien.", en: "You think highly of it.", negative: "Tu n’en penses pas beaucoup de bien.", negativeEn: "You do not think very highly of it.", question: "Qu’en penses-tu ?" }
        ]
      },
      { pronoun: "il", form: "pense", full: "il pense", ipa: "/il pɑ̃s/", en: "he thinks", example: "Il pense à son voyage.", exampleEn: "He is thinking about his trip.", negative: "Il ne pense pas à son voyage.", negativeEn: "He is not thinking about his trip.", question: "À quoi pense-t-il ?" },
      { pronoun: "elle", form: "pense", full: "elle pense", ipa: "/ɛl pɑ̃s/", en: "she thinks", example: "Elle pense à appeler sa mère.", exampleEn: "She is thinking about calling her mother.", negative: "Elle ne pense pas à appeler sa mère.", negativeEn: "She is not thinking about calling her mother.", question: "Est-ce qu’elle pense à appeler sa mère ?" },
      { pronoun: "nous", form: "pensons", full: "nous pensons", ipa: "/nu pɑ̃.sɔ̃/", en: "we think", example: "Nous pensons à nos vacances.", exampleEn: "We are thinking about our vacation.", negative: "Nous ne pensons pas à nos vacances.", negativeEn: "We are not thinking about our vacation.", question: "À quoi pensons-nous ?" },
      { pronoun: "vous", form: "pensez", full: "vous pensez", ipa: "/vu pɑ̃.se/", en: "you think", example: "Vous pensez à demain.", exampleEn: "You are thinking about tomorrow.", negative: "Vous ne pensez pas à demain.", negativeEn: "You are not thinking about tomorrow.", question: "À quoi pensez-vous ?" },
      { pronoun: "ils", form: "pensent", full: "ils pensent", ipa: "/il pɑ̃s/", en: "they think", example: "Ils pensent à leur projet.", exampleEn: "They are thinking about their project.", negative: "Ils ne pensent pas à leur projet.", negativeEn: "They are not thinking about their project.", question: "À quoi pensent-ils ?" },
      { pronoun: "elles", form: "pensent", full: "elles pensent", ipa: "/ɛl pɑ̃s/", en: "they think", example: "Elles pensent à leurs amis.", exampleEn: "They are thinking about their friends.", negative: "Elles ne pensent pas à leurs amis.", negativeEn: "They are not thinking about their friends.", question: "À qui pensent-elles ?" }
    ];

    const porterRows = [
      { pronoun: "je", form: "porte", full: "je porte", ipa: "/ʒə pɔʁt/", en: "I wear / carry", example: "Je porte un manteau noir.", exampleEn: "I am wearing a black coat.", negative: "Je ne porte pas de manteau noir.", negativeEn: "I am not wearing a black coat.", question: "Qu’est-ce que je porte aujourd’hui ?" },
      { pronoun: "tu", form: "portes", full: "tu portes", ipa: "/ty pɔʁt/", en: "you wear / carry", example: "Tu portes cette valise.", exampleEn: "You are carrying this suitcase.", negative: "Tu ne portes pas cette valise.", negativeEn: "You are not carrying this suitcase.", question: "Portes-tu cette valise ?" },
      { pronoun: "il", form: "porte", full: "il porte", ipa: "/il pɔʁt/", en: "he wears / carries", example: "Il porte des lunettes.", exampleEn: "He wears glasses.", negative: "Il ne porte pas de lunettes.", negativeEn: "He does not wear glasses.", question: "Porte-t-il des lunettes ?" },
      { pronoun: "elle", form: "porte", full: "elle porte", ipa: "/ɛl pɔʁt/", en: "she wears / carries", example: "Elle porte une robe rouge.", exampleEn: "She is wearing a red dress.", negative: "Elle ne porte pas de robe rouge.", negativeEn: "She is not wearing a red dress.", question: "Quelle robe porte-t-elle ?" },
      { pronoun: "nous", form: "portons", full: "nous portons", ipa: "/nu pɔʁ.tɔ̃/", en: "we wear / carry", example: "Nous portons ces cartons ensemble.", exampleEn: "We are carrying these boxes together.", negative: "Nous ne portons pas ces cartons ensemble.", negativeEn: "We are not carrying these boxes together.", question: "Que portons-nous ensemble ?" },
      { pronoun: "vous", form: "portez", full: "vous portez", ipa: "/vu pɔʁ.te/", en: "you wear / carry", example: "Vous portez un chapeau.", exampleEn: "You are wearing a hat.", negative: "Vous ne portez pas de chapeau.", negativeEn: "You are not wearing a hat.", question: "Portez-vous un chapeau ?" },
      { pronoun: "ils", form: "portent", full: "ils portent", ipa: "/il pɔʁt/", en: "they wear / carry", example: "Ils portent leurs sacs à dos.", exampleEn: "They are carrying their backpacks.", negative: "Ils ne portent pas leurs sacs à dos.", negativeEn: "They are not carrying their backpacks.", question: "Quels sacs portent-ils ?" },
      { pronoun: "elles", form: "portent", full: "elles portent", ipa: "/ɛl pɔʁt/", en: "they wear / carry", example: "Elles portent des chaussures confortables.", exampleEn: "They are wearing comfortable shoes.", negative: "Elles ne portent pas de chaussures confortables.", negativeEn: "They are not wearing comfortable shoes.", question: "Quelles chaussures portent-elles ?" }
    ];

    const gagnerRows = [
      { pronoun: "je", form: "gagne", full: "je gagne", ipa: "/ʒə ɡaɲ/", en: "I win / earn", example: "Je gagne du temps en prenant le métro.", exampleEn: "I save time by taking the metro.", negative: "Je ne gagne pas de temps en prenant le métro.", negativeEn: "I do not save time by taking the metro.", question: "Est-ce que je gagne du temps en prenant le métro ?" },
      { pronoun: "tu", form: "gagnes", full: "tu gagnes", ipa: "/ty ɡaɲ/", en: "you win / earn", example: "Tu gagnes le match.", exampleEn: "You win the match.", negative: "Tu ne gagnes pas le match.", negativeEn: "You do not win the match.", question: "Gagnes-tu le match ?" },
      { pronoun: "il", form: "gagne", full: "il gagne", ipa: "/il ɡaɲ/", en: "he wins / earns", example: "Il gagne sa vie comme professeur.", exampleEn: "He earns a living as a teacher.", negative: "Il ne gagne pas sa vie comme professeur.", negativeEn: "He does not earn a living as a teacher.", question: "Comment gagne-t-il sa vie ?" },
      { pronoun: "elle", form: "gagne", full: "elle gagne", ipa: "/ɛl ɡaɲ/", en: "she wins / earns", example: "Elle gagne la course.", exampleEn: "She wins the race.", negative: "Elle ne gagne pas la course.", negativeEn: "She does not win the race.", question: "Gagne-t-elle la course ?" },
      { pronoun: "nous", form: "gagnons", full: "nous gagnons", ipa: "/nu ɡa.ɲɔ̃/", en: "we win / earn", example: "Nous gagnons le concours.", exampleEn: "We win the competition.", negative: "Nous ne gagnons pas le concours.", negativeEn: "We do not win the competition.", question: "Gagnons-nous le concours ?" },
      { pronoun: "vous", form: "gagnez", full: "vous gagnez", ipa: "/vu ɡa.ɲe/", en: "you win / earn", example: "Vous gagnez beaucoup d’argent.", exampleEn: "You earn a lot of money.", negative: "Vous ne gagnez pas beaucoup d’argent.", negativeEn: "You do not earn a lot of money.", question: "Est-ce que vous gagnez beaucoup d’argent ?" },
      { pronoun: "ils", form: "gagnent", full: "ils gagnent", ipa: "/il ɡaɲ/", en: "they win / earn", example: "Ils gagnent du temps.", exampleEn: "They save time.", negative: "Ils ne gagnent pas de temps.", negativeEn: "They do not save time.", question: "Comment gagnent-ils du temps ?" },
      { pronoun: "elles", form: "gagnent", full: "elles gagnent", ipa: "/ɛl ɡaɲ/", en: "they win / earn", example: "Elles gagnent le premier prix.", exampleEn: "They win first prize.", negative: "Elles ne gagnent pas le premier prix.", negativeEn: "They do not win first prize.", question: "Quel prix gagnent-elles ?" }
    ];

    const montrerRows = [
      { pronoun: "je", form: "montre", full: "je montre", ipa: "/ʒə mɔ̃tʁ/", en: "I show", example: "Je montre les photos à Marie.", exampleEn: "I show the photos to Marie.", negative: "Je ne montre pas les photos à Marie.", negativeEn: "I do not show the photos to Marie.", question: "Quelles photos est-ce que je montre à Marie ?" },
      { pronoun: "tu", form: "montres", full: "tu montres", ipa: "/ty mɔ̃tʁ/", en: "you show", example: "Tu montres ton dessin au professeur.", exampleEn: "You show your drawing to the teacher.", negative: "Tu ne montres pas ton dessin au professeur.", negativeEn: "You do not show your drawing to the teacher.", question: "À qui montres-tu ton dessin ?" },
      { pronoun: "il", form: "montre", full: "il montre", ipa: "/il mɔ̃tʁ/", en: "he shows", example: "Il montre le chemin aux touristes.", exampleEn: "He shows the tourists the way.", negative: "Il ne montre pas le chemin aux touristes.", negativeEn: "He does not show the tourists the way.", question: "À qui montre-t-il le chemin ?" },
      { pronoun: "elle", form: "montre", full: "elle montre", ipa: "/ɛl mɔ̃tʁ/", en: "she shows", example: "Elle montre comment préparer la soupe.", exampleEn: "She shows how to prepare the soup.", negative: "Elle ne montre pas comment préparer la soupe.", negativeEn: "She does not show how to prepare the soup.", question: "Montre-t-elle comment préparer la soupe ?" },
      { pronoun: "nous", form: "montrons", full: "nous montrons", ipa: "/nu mɔ̃.tʁɔ̃/", en: "we show", example: "Nous montrons notre maison à nos amis.", exampleEn: "We show our house to our friends.", negative: "Nous ne montrons pas notre maison à nos amis.", negativeEn: "We do not show our house to our friends.", question: "À qui montrons-nous notre maison ?" },
      { pronoun: "vous", form: "montrez", full: "vous montrez", ipa: "/vu mɔ̃.tʁe/", en: "you show", example: "Vous montrez votre billet au contrôleur.", exampleEn: "You show your ticket to the ticket inspector.", negative: "Vous ne montrez pas votre billet au contrôleur.", negativeEn: "You do not show your ticket to the ticket inspector.", question: "À qui montrez-vous votre billet ?" },
      { pronoun: "ils", form: "montrent", full: "ils montrent", ipa: "/il mɔ̃tʁ/", en: "they show", example: "Ils montrent leurs résultats à la classe.", exampleEn: "They show their results to the class.", negative: "Ils ne montrent pas leurs résultats à la classe.", negativeEn: "They do not show their results to the class.", question: "Quels résultats montrent-ils à la classe ?" },
      { pronoun: "elles", form: "montrent", full: "elles montrent", ipa: "/ɛl mɔ̃tʁ/", en: "they show", example: "Elles montrent leurs photos de voyage.", exampleEn: "They show their travel photos.", negative: "Elles ne montrent pas leurs photos de voyage.", negativeEn: "They do not show their travel photos.", question: "Quelles photos montrent-elles ?" }
    ];

    const interesserRows = [
      { pronoun: "je", form: "intéresse", full: "j’intéresse", ipa: "/ʒɛ̃.te.ʁɛs/", en: "I interest", example: "J’intéresse les élèves à l’histoire.", exampleEn: "I get the students interested in history.", negative: "Je n’intéresse pas les élèves à l’histoire.", negativeEn: "I do not get the students interested in history.", question: "Comment est-ce que j’intéresse les élèves à l’histoire ?" },
      { pronoun: "tu", form: "intéresses", full: "tu intéresses", ipa: "/ty ɛ̃.te.ʁɛs/", en: "you interest", example: "Tu intéresses les enfants à la lecture.", exampleEn: "You get the children interested in reading.", negative: "Tu n’intéresses pas les enfants à la lecture.", negativeEn: "You do not get the children interested in reading.", question: "Comment intéresses-tu les enfants à la lecture ?" },
      { pronoun: "il", form: "intéresse", full: "il intéresse", ipa: "/il ɛ̃.te.ʁɛs/", en: "he / it interests", example: "Ce livre, il intéresse Marie.", exampleEn: "This book interests Marie.", negative: "Ce livre, il n’intéresse pas Marie.", negativeEn: "This book does not interest Marie.", question: "Ce livre intéresse-t-il Marie ?" },
      { pronoun: "elle", form: "intéresse", full: "elle intéresse", ipa: "/ɛl ɛ̃.te.ʁɛs/", en: "she / it interests", example: "Cette exposition, elle intéresse Paul.", exampleEn: "This exhibition interests Paul.", negative: "Cette exposition, elle n’intéresse pas Paul.", negativeEn: "This exhibition does not interest Paul.", question: "Cette exposition intéresse-t-elle Paul ?" },
      { pronoun: "nous", form: "intéressons", full: "nous intéressons", ipa: "/nu.zɛ̃.te.ʁe.sɔ̃/", en: "we interest", example: "Nous intéressons les élèves aux sciences.", exampleEn: "We get the students interested in science.", negative: "Nous n’intéressons pas les élèves aux sciences.", negativeEn: "We do not get the students interested in science.", question: "Comment intéressons-nous les élèves aux sciences ?" },
      { pronoun: "vous", form: "intéressez", full: "vous intéressez", ipa: "/vu.zɛ̃.te.ʁe.se/", en: "you interest", example: "Vous intéressez le public à votre projet.", exampleEn: "You get the public interested in your project.", negative: "Vous n’intéressez pas le public à votre projet.", negativeEn: "You do not get the public interested in your project.", question: "Comment intéressez-vous le public à votre projet ?" },
      { pronoun: "ils", form: "intéressent", full: "ils intéressent", ipa: "/il.zɛ̃.te.ʁɛs/", en: "they interest", example: "Ces cours, ils intéressent les étudiants.", exampleEn: "These classes interest the students.", negative: "Ces cours, ils n’intéressent pas les étudiants.", negativeEn: "These classes do not interest the students.", question: "Quels étudiants ces cours intéressent-ils ?" },
      { pronoun: "elles", form: "intéressent", full: "elles intéressent", ipa: "/ɛl.zɛ̃.te.ʁɛs/", en: "they interest", example: "Ces activités, elles intéressent les enfants.", exampleEn: "These activities interest the children.", negative: "Ces activités, elles n’intéressent pas les enfants.", negativeEn: "These activities do not interest the children.", question: "Quels enfants ces activités intéressent-elles ?" }
    ];

    const sInteresserRows = [
      { pronoun: "je", form: "m’intéresse", full: "je m’intéresse", ipa: "/ʒə mɛ̃.te.ʁɛs/", en: "I am interested", example: "Je m’intéresse à l’histoire.", exampleEn: "I am interested in history.", negative: "Je ne m’intéresse pas à l’histoire.", negativeEn: "I am not interested in history.", question: "À quoi est-ce que je m’intéresse ?" },
      { pronoun: "tu", form: "t’intéresses", full: "tu t’intéresses", ipa: "/ty tɛ̃.te.ʁɛs/", en: "you are interested", example: "Tu t’intéresses à la musique.", exampleEn: "You are interested in music.", negative: "Tu ne t’intéresses pas à la musique.", negativeEn: "You are not interested in music.", question: "À quoi t’intéresses-tu ?" },
      { pronoun: "il", form: "s’intéresse", full: "il s’intéresse", ipa: "/il sɛ̃.te.ʁɛs/", en: "he is interested", example: "Il s’intéresse au cinéma.", exampleEn: "He is interested in cinema.", negative: "Il ne s’intéresse pas au cinéma.", negativeEn: "He is not interested in cinema.", question: "À quoi s’intéresse-t-il ?" },
      { pronoun: "elle", form: "s’intéresse", full: "elle s’intéresse", ipa: "/ɛl sɛ̃.te.ʁɛs/", en: "she is interested", example: "Elle s’intéresse à ce cours.", exampleEn: "She is interested in this class.", negative: "Elle ne s’intéresse pas à ce cours.", negativeEn: "She is not interested in this class.", question: "À quoi s’intéresse-t-elle ?" },
      { pronoun: "nous", form: "nous intéressons", full: "nous nous intéressons", ipa: "/nu nu.zɛ̃.te.ʁe.sɔ̃/", en: "we are interested", example: "Nous nous intéressons à l’art.", exampleEn: "We are interested in art.", negative: "Nous ne nous intéressons pas à l’art.", negativeEn: "We are not interested in art.", question: "À quoi nous intéressons-nous ?" },
      { pronoun: "vous", form: "vous intéressez", full: "vous vous intéressez", ipa: "/vu vu.zɛ̃.te.ʁe.se/", en: "you are interested", example: "Vous vous intéressez aux langues.", exampleEn: "You are interested in languages.", negative: "Vous ne vous intéressez pas aux langues.", negativeEn: "You are not interested in languages.", question: "À quoi vous intéressez-vous ?" },
      { pronoun: "ils", form: "s’intéressent", full: "ils s’intéressent", ipa: "/il sɛ̃.te.ʁɛs/", en: "they are interested", example: "Ils s’intéressent au sport.", exampleEn: "They are interested in sports.", negative: "Ils ne s’intéressent pas au sport.", negativeEn: "They are not interested in sports.", question: "À quoi s’intéressent-ils ?" },
      { pronoun: "elles", form: "s’intéressent", full: "elles s’intéressent", ipa: "/ɛl sɛ̃.te.ʁɛs/", en: "they are interested", example: "Elles s’intéressent à l’histoire.", exampleEn: "They are interested in history.", negative: "Elles ne s’intéressent pas à l’histoire.", negativeEn: "They are not interested in history.", question: "À quoi s’intéressent-elles ?" }
    ];

    const occuperRows = [
      { pronoun: "j’", form: "occupe", full: "j’occupe", ipa: "/ʒɔ.kyp/", en: "I occupy / keep busy", example: "J’occupe cette chambre.", exampleEn: "I occupy this room.", negative: "Je n’occupe pas cette chambre.", negativeEn: "I do not occupy this room.", question: "Quelle chambre est-ce que j’occupe ?" },
      { pronoun: "tu", form: "occupes", full: "tu occupes", ipa: "/ty ɔ.kyp/", en: "you occupy / keep busy", example: "Tu occupes la première place.", exampleEn: "You hold first place.", negative: "Tu n’occupes pas la première place.", negativeEn: "You do not hold first place.", question: "Occupes-tu la première place ?" },
      { pronoun: "il", form: "occupe", full: "il occupe", ipa: "/il ɔ.kyp/", en: "he occupies / keeps busy", example: "Il occupe les enfants avec un jeu.", exampleEn: "He keeps the children busy with a game.", negative: "Il n’occupe pas les enfants avec un jeu.", negativeEn: "He does not keep the children busy with a game.", question: "Comment occupe-t-il les enfants ?" },
      { pronoun: "elle", form: "occupe", full: "elle occupe", ipa: "/ɛl ɔ.kyp/", en: "she occupies / keeps busy", example: "Elle occupe un poste important.", exampleEn: "She holds an important position.", negative: "Elle n’occupe pas de poste important.", negativeEn: "She does not hold an important position.", question: "Quel poste occupe-t-elle ?" },
      { pronoun: "nous", form: "occupons", full: "nous occupons", ipa: "/nu.zɔ.ky.pɔ̃/", en: "we occupy / keep busy", example: "Nous occupons cet appartement.", exampleEn: "We occupy this apartment.", negative: "Nous n’occupons pas cet appartement.", negativeEn: "We do not occupy this apartment.", question: "Occupons-nous cet appartement ?" },
      { pronoun: "vous", form: "occupez", full: "vous occupez", ipa: "/vu.zɔ.ky.pe/", en: "you occupy / keep busy", example: "Vous occupez toute la table.", exampleEn: "You take up the whole table.", negative: "Vous n’occupez pas toute la table.", negativeEn: "You do not take up the whole table.", question: "Occupez-vous toute la table ?" },
      { pronoun: "ils", form: "occupent", full: "ils occupent", ipa: "/il.zɔ.kyp/", en: "they occupy / keep busy", example: "Ils occupent les bureaux du premier étage.", exampleEn: "They occupy the offices on the first floor.", negative: "Ils n’occupent pas les bureaux du premier étage.", negativeEn: "They do not occupy the offices on the first floor.", question: "Quels bureaux occupent-ils ?" },
      { pronoun: "elles", form: "occupent", full: "elles occupent", ipa: "/ɛl.zɔ.kyp/", en: "they occupy / keep busy", example: "Elles occupent les enfants pendant le trajet.", exampleEn: "They keep the children busy during the journey.", negative: "Elles n’occupent pas les enfants pendant le trajet.", negativeEn: "They do not keep the children busy during the journey.", question: "Qui occupent-elles pendant le trajet ?" }
    ];

    const sAbonnerRows = [
      { pronoun: "je", form: "m’abonne", full: "je m’abonne", ipa: "/ʒə ma.bɔn/", en: "I subscribe", example: "Je m’abonne à cette revue.", exampleEn: "I subscribe to this magazine.", negative: "Je ne m’abonne pas à cette revue.", negativeEn: "I do not subscribe to this magazine.", question: "À quelle revue est-ce que je m’abonne ?" },
      { pronoun: "tu", form: "t’abonnes", full: "tu t’abonnes", ipa: "/ty ta.bɔn/", en: "you subscribe", example: "Tu t’abonnes à une chaîne de cuisine.", exampleEn: "You subscribe to a cooking channel.", negative: "Tu ne t’abonnes pas à une chaîne de cuisine.", negativeEn: "You do not subscribe to a cooking channel.", question: "À quelle chaîne t’abonnes-tu ?" },
      { pronoun: "il", form: "s’abonne", full: "il s’abonne", ipa: "/il sa.bɔn/", en: "he subscribes", example: "Il s’abonne au journal local.", exampleEn: "He subscribes to the local newspaper.", negative: "Il ne s’abonne pas au journal local.", negativeEn: "He does not subscribe to the local newspaper.", question: "S’abonne-t-il au journal local ?" },
      { pronoun: "elle", form: "s’abonne", full: "elle s’abonne", ipa: "/ɛl sa.bɔn/", en: "she subscribes", example: "Elle s’abonne à la newsletter.", exampleEn: "She subscribes to the newsletter.", negative: "Elle ne s’abonne pas à la newsletter.", negativeEn: "She does not subscribe to the newsletter.", question: "À quoi s’abonne-t-elle ?" },
      { pronoun: "nous", form: "nous abonnons", full: "nous nous abonnons", ipa: "/nu nu.za.bɔ.nɔ̃/", en: "we subscribe", example: "Nous nous abonnons à ce service.", exampleEn: "We subscribe to this service.", negative: "Nous ne nous abonnons pas à ce service.", negativeEn: "We do not subscribe to this service.", question: "Nous abonnons-nous à ce service ?" },
      { pronoun: "vous", form: "vous abonnez", full: "vous vous abonnez", ipa: "/vu vu.za.bɔ.ne/", en: "you subscribe", example: "Vous vous abonnez aux alertes.", exampleEn: "You subscribe to the alerts.", negative: "Vous ne vous abonnez pas aux alertes.", negativeEn: "You do not subscribe to the alerts.", question: "À quelles alertes vous abonnez-vous ?" },
      { pronoun: "ils", form: "s’abonnent", full: "ils s’abonnent", ipa: "/il sa.bɔn/", en: "they subscribe", example: "Ils s’abonnent à un magazine de sport.", exampleEn: "They subscribe to a sports magazine.", negative: "Ils ne s’abonnent pas à un magazine de sport.", negativeEn: "They do not subscribe to a sports magazine.", question: "À quel magazine s’abonnent-ils ?" },
      { pronoun: "elles", form: "s’abonnent", full: "elles s’abonnent", ipa: "/ɛl sa.bɔn/", en: "they subscribe", example: "Elles s’abonnent à cette chaîne.", exampleEn: "They subscribe to this channel.", negative: "Elles ne s’abonnent pas à cette chaîne.", negativeEn: "They do not subscribe to this channel.", question: "S’abonnent-elles à cette chaîne ?" }
    ];

    const sOccuperRows = [
      { pronoun: "je", form: "m’occupe", full: "je m’occupe", ipa: "/ʒə mɔ.kyp/", en: "I take care of / deal with", example: "Je m’occupe de mon petit frère.", exampleEn: "I take care of my little brother.", negative: "Je ne m’occupe pas de mon petit frère.", negativeEn: "I do not take care of my little brother.", question: "De qui est-ce que je m’occupe ?" },
      { pronoun: "tu", form: "t’occupes", full: "tu t’occupes", ipa: "/ty tɔ.kyp/", en: "you take care of / deal with", example: "Tu t’occupes du jardin.", exampleEn: "You take care of the garden.", negative: "Tu ne t’occupes pas du jardin.", negativeEn: "You do not take care of the garden.", question: "De quoi t’occupes-tu ?" },
      { pronoun: "il", form: "s’occupe", full: "il s’occupe", ipa: "/il sɔ.kyp/", en: "he takes care of / deals with", example: "Il s’occupe du dîner.", exampleEn: "He takes care of dinner.", negative: "Il ne s’occupe pas du dîner.", negativeEn: "He does not take care of dinner.", question: "S’occupe-t-il du dîner ?" },
      { pronoun: "elle", form: "s’occupe", full: "elle s’occupe", ipa: "/ɛl sɔ.kyp/", en: "she takes care of / deals with", example: "Elle s’occupe des réservations.", exampleEn: "She handles the reservations.", negative: "Elle ne s’occupe pas des réservations.", negativeEn: "She does not handle the reservations.", question: "De quoi s’occupe-t-elle ?" },
      { pronoun: "nous", form: "nous occupons", full: "nous nous occupons", ipa: "/nu nu.zɔ.ky.pɔ̃/", en: "we take care of / deal with", example: "Nous nous occupons de préparer le repas.", exampleEn: "We take care of preparing the meal.", negative: "Nous ne nous occupons pas de préparer le repas.", negativeEn: "We do not take care of preparing the meal.", question: "Nous occupons-nous de préparer le repas ?" },
      { pronoun: "vous", form: "vous occupez", full: "vous vous occupez", ipa: "/vu vu.zɔ.ky.pe/", en: "you take care of / deal with", example: "Vous vous occupez d’un client.", exampleEn: "You take care of a customer.", negative: "Vous ne vous occupez pas d’un client.", negativeEn: "You are not taking care of a customer.", question: "De qui vous occupez-vous ?" },
      { pronoun: "ils", form: "s’occupent", full: "ils s’occupent", ipa: "/il sɔ.kyp/", en: "they take care of / deal with", example: "Ils s’occupent des enfants.", exampleEn: "They take care of the children.", negative: "Ils ne s’occupent pas des enfants.", negativeEn: "They do not take care of the children.", question: "De qui s’occupent-ils ?" },
      { pronoun: "elles", form: "s’occupent", full: "elles s’occupent", ipa: "/ɛl sɔ.kyp/", en: "they take care of / deal with", example: "Elles s’occupent de ce projet.", exampleEn: "They handle this project.", negative: "Elles ne s’occupent pas de ce projet.", negativeEn: "They do not handle this project.", question: "De quel projet s’occupent-elles ?" }
    ];

    const controlerRows = [
      { pronoun: "je", form: "contrôle", full: "je contrôle", ipa: "/ʒə kɔ̃.tʁol/", en: "I check / control", example: "Je contrôle les billets à l’entrée.", exampleEn: "I check the tickets at the entrance.", negative: "Je ne contrôle pas les billets à l’entrée.", negativeEn: "I do not check the tickets at the entrance.", question: "Où est-ce que je contrôle les billets ?" },
      { pronoun: "tu", form: "contrôles", full: "tu contrôles", ipa: "/ty kɔ̃.tʁol/", en: "you check / control", example: "Tu contrôles la pression des pneus.", exampleEn: "You check the tire pressure.", negative: "Tu ne contrôles pas la pression des pneus.", negativeEn: "You do not check the tire pressure.", question: "Contrôles-tu la pression des pneus ?" },
      { pronoun: "il", form: "contrôle", full: "il contrôle", ipa: "/il kɔ̃.tʁol/", en: "he checks / controls", example: "Il contrôle la qualité des produits.", exampleEn: "He checks the quality of the products.", negative: "Il ne contrôle pas la qualité des produits.", negativeEn: "He does not check the quality of the products.", question: "Que contrôle-t-il ?" },
      { pronoun: "elle", form: "contrôle", full: "elle contrôle", ipa: "/ɛl kɔ̃.tʁol/", en: "she checks / controls", example: "Elle contrôle ses dépenses.", exampleEn: "She controls her spending.", negative: "Elle ne contrôle pas ses dépenses.", negativeEn: "She does not control her spending.", question: "Contrôle-t-elle ses dépenses ?" },
      { pronoun: "nous", form: "contrôlons", full: "nous contrôlons", ipa: "/nu kɔ̃.tʁo.lɔ̃/", en: "we check / control", example: "Nous contrôlons les résultats.", exampleEn: "We check the results.", negative: "Nous ne contrôlons pas les résultats.", negativeEn: "We do not check the results.", question: "Quels résultats contrôlons-nous ?" },
      { pronoun: "vous", form: "contrôlez", full: "vous contrôlez", ipa: "/vu kɔ̃.tʁo.le/", en: "you check / control", example: "Vous contrôlez la température.", exampleEn: "You monitor the temperature.", negative: "Vous ne contrôlez pas la température.", negativeEn: "You do not monitor the temperature.", question: "Contrôlez-vous la température ?" },
      { pronoun: "ils", form: "contrôlent", full: "ils contrôlent", ipa: "/il kɔ̃.tʁol/", en: "they check / control", example: "Ils contrôlent les passeports.", exampleEn: "They check the passports.", negative: "Ils ne contrôlent pas les passeports.", negativeEn: "They do not check the passports.", question: "Quels documents contrôlent-ils ?" },
      { pronoun: "elles", form: "contrôlent", full: "elles contrôlent", ipa: "/ɛl kɔ̃.tʁol/", en: "they check / control", example: "Elles contrôlent le bon fonctionnement des machines.", exampleEn: "They check that the machines work properly.", negative: "Elles ne contrôlent pas le bon fonctionnement des machines.", negativeEn: "They do not check that the machines work properly.", question: "Comment contrôlent-elles le bon fonctionnement des machines ?" }
    ];

    const seControlerRows = [
      { pronoun: "je", form: "me contrôle", full: "je me contrôle", ipa: "/ʒə mə kɔ̃.tʁol/", en: "I control myself", example: "Je me contrôle quand je suis en colère.", exampleEn: "I control myself when I am angry.", negative: "Je ne me contrôle pas quand je suis en colère.", negativeEn: "I do not control myself when I am angry.", question: "Est-ce que je me contrôle quand je suis en colère ?" },
      { pronoun: "tu", form: "te contrôles", full: "tu te contrôles", ipa: "/ty tə kɔ̃.tʁol/", en: "you control yourself", example: "Tu te contrôles pendant la discussion.", exampleEn: "You control yourself during the discussion.", negative: "Tu ne te contrôles pas pendant la discussion.", negativeEn: "You do not control yourself during the discussion.", question: "Te contrôles-tu pendant la discussion ?" },
      { pronoun: "il", form: "se contrôle", full: "il se contrôle", ipa: "/il sə kɔ̃.tʁol/", en: "he controls himself", example: "Il se contrôle quand il est stressé.", exampleEn: "He controls himself when he is stressed.", negative: "Il ne se contrôle pas quand il est stressé.", negativeEn: "He does not control himself when he is stressed.", question: "Se contrôle-t-il quand il est stressé ?" },
      { pronoun: "elle", form: "se contrôle", full: "elle se contrôle", ipa: "/ɛl sə kɔ̃.tʁol/", en: "she controls herself", example: "Elle se contrôle avant de répondre.", exampleEn: "She controls herself before answering.", negative: "Elle ne se contrôle pas avant de répondre.", negativeEn: "She does not control herself before answering.", question: "Se contrôle-t-elle avant de répondre ?" },
      { pronoun: "nous", form: "nous contrôlons", full: "nous nous contrôlons", ipa: "/nu nu kɔ̃.tʁo.lɔ̃/", en: "we control ourselves", example: "Nous nous contrôlons dans les situations difficiles.", exampleEn: "We control ourselves in difficult situations.", negative: "Nous ne nous contrôlons pas dans les situations difficiles.", negativeEn: "We do not control ourselves in difficult situations.", question: "Nous contrôlons-nous dans les situations difficiles ?" },
      { pronoun: "vous", form: "vous contrôlez", full: "vous vous contrôlez", ipa: "/vu vu kɔ̃.tʁo.le/", en: "you control yourself / yourselves", example: "Vous vous contrôlez même sous pression.", exampleEn: "You control yourself even under pressure.", negative: "Vous ne vous contrôlez pas sous pression.", negativeEn: "You do not control yourself under pressure.", question: "Vous contrôlez-vous même sous pression ?" },
      { pronoun: "ils", form: "se contrôlent", full: "ils se contrôlent", ipa: "/il sə kɔ̃.tʁol/", en: "they control themselves", example: "Ils se contrôlent pour ne pas crier.", exampleEn: "They control themselves so they do not shout.", negative: "Ils ne se contrôlent pas et ils crient.", negativeEn: "They do not control themselves and they shout.", question: "Pourquoi se contrôlent-ils ?" },
      { pronoun: "elles", form: "se contrôlent", full: "elles se contrôlent", ipa: "/ɛl sə kɔ̃.tʁol/", en: "they control themselves", example: "Elles se contrôlent pendant le débat.", exampleEn: "They control themselves during the debate.", negative: "Elles ne se contrôlent pas pendant le débat.", negativeEn: "They do not control themselves during the debate.", question: "Se contrôlent-elles pendant le débat ?" }
    ];

    const inciterRows = [
      { pronoun: "j’", form: "incite", full: "j’incite", ipa: "/ʒɛ̃.sit/", en: "I encourage", example: "J’incite mes amis à lire davantage.", exampleEn: "I encourage my friends to read more.", negative: "Je n’incite pas mes amis à lire davantage.", negativeEn: "I do not encourage my friends to read more.", question: "Est-ce que j’incite mes amis à lire davantage ?" },
      { pronoun: "tu", form: "incites", full: "tu incites", ipa: "/ty ɛ̃.sit/", en: "you encourage", example: "Tu incites les enfants à jouer dehors.", exampleEn: "You encourage the children to play outside.", negative: "Tu n’incites pas les enfants à jouer dehors.", negativeEn: "You do not encourage the children to play outside.", question: "Incites-tu les enfants à jouer dehors ?" },
      { pronoun: "il", form: "incite", full: "il incite", ipa: "/il ɛ̃.sit/", en: "he encourages", example: "Il incite ses collègues à proposer des idées.", exampleEn: "He encourages his colleagues to suggest ideas.", negative: "Il n’incite pas ses collègues à proposer des idées.", negativeEn: "He does not encourage his colleagues to suggest ideas.", question: "Incite-t-il ses collègues à proposer des idées ?" },
      { pronoun: "elle", form: "incite", full: "elle incite", ipa: "/ɛl ɛ̃.sit/", en: "she encourages", example: "Elle incite les élèves à poser des questions.", exampleEn: "She encourages the students to ask questions.", negative: "Elle n’incite pas les élèves à poser des questions.", negativeEn: "She does not encourage the students to ask questions.", question: "Incite-t-elle les élèves à poser des questions ?" },
      { pronoun: "nous", form: "incitons", full: "nous incitons", ipa: "/nu.z‿ɛ̃.si.tɔ̃/", en: "we encourage", example: "Nous incitons les élèves à participer.", exampleEn: "We encourage the students to take part.", negative: "Nous n’incitons pas les élèves à participer.", negativeEn: "We do not encourage the students to take part.", question: "Incitons-nous les élèves à participer ?" },
      { pronoun: "vous", form: "incitez", full: "vous incitez", ipa: "/vu.z‿ɛ̃.si.te/", en: "you urge", example: "Vous incitez les conducteurs à la prudence.", exampleEn: "You urge drivers to be cautious.", negative: "Vous n’incitez pas les conducteurs à la prudence.", negativeEn: "You do not urge drivers to be cautious.", question: "Incitez-vous les conducteurs à la prudence ?" },
      { pronoun: "ils", form: "incitent", full: "ils incitent", ipa: "/il.z‿ɛ̃.sit/", en: "they encourage", example: "Ils incitent les habitants à recycler.", exampleEn: "They encourage residents to recycle.", negative: "Ils n’incitent pas les habitants à recycler.", negativeEn: "They do not encourage residents to recycle.", question: "Incitent-ils les habitants à recycler ?" },
      { pronoun: "elles", form: "incitent", full: "elles incitent", ipa: "/ɛl.z‿ɛ̃.sit/", en: "they encourage", example: "Elles incitent leurs amis à voter.", exampleEn: "They encourage their friends to vote.", negative: "Elles n’incitent pas leurs amis à voter.", negativeEn: "They do not encourage their friends to vote.", question: "Incitent-elles leurs amis à voter ?" }
    ];

    const realiserRows = [
      { pronoun: "je", form: "réalise", full: "je réalise", ipa: "/ʒə ʁe.a.liz/", en: "I fulfill", example: "Je réalise mon rêve de vivre à l’étranger.", exampleEn: "I fulfill my dream of living abroad.", negative: "Je ne réalise pas mon rêve de vivre à l’étranger.", negativeEn: "I do not fulfill my dream of living abroad.", question: "Est-ce que je réalise mon rêve de vivre à l’étranger ?" },
      { pronoun: "tu", form: "réalises", full: "tu réalises", ipa: "/ty ʁe.a.liz/", en: "you realize", example: "Tu réalises que tu as oublié tes clés.", exampleEn: "You realize that you forgot your keys.", negative: "Tu ne réalises pas que tu as oublié tes clés.", negativeEn: "You do not realize that you forgot your keys.", question: "Réalises-tu que tu as oublié tes clés ?" },
      { pronoun: "il", form: "réalise", full: "il réalise", ipa: "/il ʁe.a.liz/", en: "he directs", example: "Il réalise son premier documentaire.", exampleEn: "He directs his first documentary.", negative: "Il ne réalise pas son premier documentaire.", negativeEn: "He does not direct his first documentary.", question: "Réalise-t-il son premier documentaire ?" },
      { pronoun: "elle", form: "réalise", full: "elle réalise", ipa: "/ɛl ʁe.a.liz/", en: "she carries out", example: "Elle réalise une étude sur le bruit.", exampleEn: "She carries out a study on noise.", negative: "Elle ne réalise pas d’étude sur le bruit.", negativeEn: "She does not carry out a study on noise.", question: "Réalise-t-elle une étude sur le bruit ?" },
      { pronoun: "nous", form: "réalisons", full: "nous réalisons", ipa: "/nu ʁe.a.li.zɔ̃/", en: "we carry out", example: "Nous réalisons ce projet ensemble.", exampleEn: "We carry out this project together.", negative: "Nous ne réalisons pas ce projet ensemble.", negativeEn: "We do not carry out this project together.", question: "Réalisons-nous ce projet ensemble ?" },
      { pronoun: "vous", form: "réalisez", full: "vous réalisez", ipa: "/vu ʁe.a.li.ze/", en: "you realize", example: "Vous réalisez que le train est déjà parti.", exampleEn: "You realize that the train has already left.", negative: "Vous ne réalisez pas que le train est déjà parti.", negativeEn: "You do not realize that the train has already left.", question: "Réalisez-vous que le train est déjà parti ?" },
      { pronoun: "ils", form: "réalisent", full: "ils réalisent", ipa: "/il ʁe.a.liz/", en: "they make", example: "Ils réalisent leurs propres vidéos.", exampleEn: "They make their own videos.", negative: "Ils ne réalisent pas leurs propres vidéos.", negativeEn: "They do not make their own videos.", question: "Réalisent-ils leurs propres vidéos ?" },
      { pronoun: "elles", form: "réalisent", full: "elles réalisent", ipa: "/ɛl ʁe.a.liz/", en: "they produce", example: "Elles réalisent un reportage pour la télévision.", exampleEn: "They produce a report for television.", negative: "Elles ne réalisent pas de reportage pour la télévision.", negativeEn: "They do not produce a report for television.", question: "Réalisent-elles un reportage pour la télévision ?" }
    ];

    const partagerRows = [
      { pronoun: "je", form: "partage", full: "je partage", ipa: "/ʒə paʁ.taʒ/", en: "I share", example: "Je partage mon repas avec une amie.", exampleEn: "I share my meal with a friend.", negative: "Je ne partage pas mon repas avec une amie.", negativeEn: "I do not share my meal with a friend.", question: "Est-ce que je partage mon repas avec une amie ?" },
      { pronoun: "tu", form: "partages", full: "tu partages", ipa: "/ty paʁ.taʒ/", en: "you divide", example: "Tu partages le gâteau en quatre.", exampleEn: "You divide the cake into four pieces.", negative: "Tu ne partages pas le gâteau en quatre.", negativeEn: "You do not divide the cake into four pieces.", question: "Partages-tu le gâteau en quatre ?" },
      { pronoun: "il", form: "partage", full: "il partage", ipa: "/il paʁ.taʒ/", en: "he divides", example: "Il partage le travail entre les deux équipes.", exampleEn: "He divides the work between the two teams.", negative: "Il ne partage pas le travail entre les deux équipes.", negativeEn: "He does not divide the work between the two teams.", question: "Partage-t-il le travail entre les deux équipes ?" },
      { pronoun: "elle", form: "partage", full: "elle partage", ipa: "/ɛl paʁ.taʒ/", en: "she shares", example: "Elle partage l’avis de sa collègue.", exampleEn: "She shares her colleague’s opinion.", negative: "Elle ne partage pas l’avis de sa collègue.", negativeEn: "She does not share her colleague’s opinion.", question: "Partage-t-elle l’avis de sa collègue ?" },
      { pronoun: "nous", form: "partageons", full: "nous partageons", ipa: "/nu paʁ.ta.ʒɔ̃/", en: "we share", example: "Nous partageons nos idées avec le groupe.", exampleEn: "We share our ideas with the group.", negative: "Nous ne partageons pas nos idées avec le groupe.", negativeEn: "We do not share our ideas with the group.", question: "Partageons-nous nos idées avec le groupe ?" },
      { pronoun: "vous", form: "partagez", full: "vous partagez", ipa: "/vu paʁ.ta.ʒe/", en: "you share", example: "Vous partagez votre écran avec le groupe.", exampleEn: "You share your screen with the group.", negative: "Vous ne partagez pas votre écran avec le groupe.", negativeEn: "You do not share your screen with the group.", question: "Partagez-vous votre écran avec le groupe ?" },
      { pronoun: "ils", form: "partagent", full: "ils partagent", ipa: "/il paʁ.taʒ/", en: "they split", example: "Ils partagent les frais de transport.", exampleEn: "They split the travel costs.", negative: "Ils ne partagent pas les frais de transport.", negativeEn: "They do not split the travel costs.", question: "Partagent-ils les frais de transport ?" },
      { pronoun: "elles", form: "partagent", full: "elles partagent", ipa: "/ɛl paʁ.taʒ/", en: "they share", example: "Elles partagent leur expérience avec les nouveaux élèves.", exampleEn: "They share their experience with the new students.", negative: "Elles ne partagent pas leur expérience avec les nouveaux élèves.", negativeEn: "They do not share their experience with the new students.", question: "Partagent-elles leur expérience avec les nouveaux élèves ?" }
    ];

    const affirmerRows = [
      { pronoun: "j’", form: "affirme", full: "j’affirme", ipa: "/ʒa.fiʁm/", en: "I maintain", example: "J’affirme que le rapport est exact.", exampleEn: "I maintain that the report is accurate.", negative: "Je n’affirme pas que le rapport est exact.", negativeEn: "I do not maintain that the report is accurate.", question: "Est-ce que j’affirme que le rapport est exact ?" },
      { pronoun: "tu", form: "affirmes", full: "tu affirmes", ipa: "/ty a.fiʁm/", en: "you claim", example: "Tu affirmes avoir vérifié le total.", exampleEn: "You claim to have checked the total.", negative: "Tu n’affirmes pas avoir vérifié le total.", negativeEn: "You do not claim to have checked the total.", question: "Affirmes-tu avoir vérifié le total ?" },
      { pronoun: "il", form: "affirme", full: "il affirme", ipa: "/il a.fiʁm/", en: "he asserts", example: "Il affirme son indépendance.", exampleEn: "He asserts his independence.", negative: "Il n’affirme pas son indépendance.", negativeEn: "He does not assert his independence.", question: "Affirme-t-il son indépendance ?" },
      { pronoun: "elle", form: "affirme", full: "elle affirme", ipa: "/ɛl a.fiʁm/", en: "she states", example: "Elle affirme à ses collègues que le dossier est prêt.", exampleEn: "She states to her colleagues that the file is ready.", negative: "Elle n’affirme pas à ses collègues que le dossier est prêt.", negativeEn: "She does not state to her colleagues that the file is ready.", question: "Affirme-t-elle à ses collègues que le dossier est prêt ?" },
      { pronoun: "nous", form: "affirmons", full: "nous affirmons", ipa: "/nu.z‿a.fiʁ.mɔ̃/", en: "we state", example: "Nous affirmons clairement notre position.", exampleEn: "We state our position clearly.", negative: "Nous n’affirmons pas clairement notre position.", negativeEn: "We do not state our position clearly.", question: "Affirmons-nous clairement notre position ?" },
      { pronoun: "vous", form: "affirmez", full: "vous affirmez", ipa: "/vu.z‿a.fiʁ.me/", en: "you affirm", example: "Vous affirmez votre soutien au projet.", exampleEn: "You affirm your support for the project.", negative: "Vous n’affirmez pas votre soutien au projet.", negativeEn: "You do not affirm your support for the project.", question: "Affirmez-vous votre soutien au projet ?" },
      { pronoun: "ils", form: "affirment", full: "ils affirment", ipa: "/il.z‿a.fiʁm/", en: "they claim", example: "Ils affirment avoir respecté le délai.", exampleEn: "They claim to have met the deadline.", negative: "Ils n’affirment pas avoir respecté le délai.", negativeEn: "They do not claim to have met the deadline.", question: "Affirment-ils avoir respecté le délai ?" },
      { pronoun: "elles", form: "affirment", full: "elles affirment", ipa: "/ɛl.z‿a.fiʁm/", en: "they maintain", example: "Elles affirment que les chiffres sont exacts.", exampleEn: "They maintain that the figures are accurate.", negative: "Elles n’affirment pas que les chiffres sont exacts.", negativeEn: "They do not maintain that the figures are accurate.", question: "Affirment-elles que les chiffres sont exacts ?" }
    ];


    const exprimerRows = [
      { pronoun: "j’", form: "exprime", full: "j’exprime", ipa: "/ʒɛk.spʁim/", en: "I express", example: "J’exprime mon avis.", exampleEn: "I express my opinion.", negative: "Je n’exprime pas mon avis.", negativeEn: "I do not express my opinion.", question: "Est-ce que j’exprime mon avis ?" },
      { pronoun: "tu", form: "exprimes", full: "tu exprimes", ipa: "/ty ɛk.spʁim/", en: "you express", example: "Tu exprimes ta joie.", exampleEn: "You express your joy.", negative: "Tu n’exprimes pas ta joie.", negativeEn: "You do not express your joy.", question: "Exprimes-tu ta joie ?" },
      { pronoun: "il", form: "exprime", full: "il exprime", ipa: "/il ɛk.spʁim/", en: "he expresses", example: "Il exprime sa colère.", exampleEn: "He expresses his anger.", negative: "Il n’exprime pas sa colère.", negativeEn: "He does not express his anger.", question: "Exprime-t-il sa colère ?" },
      { pronoun: "elle", form: "exprime", full: "elle exprime", ipa: "/ɛl ɛk.spʁim/", en: "she expresses", example: "Elle exprime son désaccord.", exampleEn: "She expresses her disagreement.", negative: "Elle n’exprime pas son désaccord.", negativeEn: "She does not express her disagreement.", question: "Exprime-t-elle son désaccord ?" },
      { pronoun: "nous", form: "exprimons", full: "nous exprimons", ipa: "/nu.z‿ɛk.spʁi.mɔ̃/", en: "we express", example: "Nous exprimons nos inquiétudes.", exampleEn: "We express our concerns.", negative: "Nous n’exprimons pas nos inquiétudes.", negativeEn: "We do not express our concerns.", question: "Exprimons-nous nos inquiétudes ?" },
      { pronoun: "vous", form: "exprimez", full: "vous exprimez", ipa: "/vu.z‿ɛk.spʁi.me/", en: "you express", example: "Vous exprimez vos besoins.", exampleEn: "You express your needs.", negative: "Vous n’exprimez pas vos besoins.", negativeEn: "You do not express your needs.", question: "Exprimez-vous vos besoins ?" },
      { pronoun: "ils", form: "expriment", full: "ils expriment", ipa: "/il.z‿ɛk.spʁim/", en: "they express", example: "Ils expriment leur soutien.", exampleEn: "They express their support.", negative: "Ils n’expriment pas leur soutien.", negativeEn: "They do not express their support.", question: "Expriment-ils leur soutien ?" },
      { pronoun: "elles", form: "expriment", full: "elles expriment", ipa: "/ɛl.z‿ɛk.spʁim/", en: "they express", example: "Elles expriment leur gratitude à leurs collègues.", exampleEn: "They express their gratitude to their colleagues.", negative: "Elles n’expriment pas leur gratitude à leurs collègues.", negativeEn: "They do not express their gratitude to their colleagues.", question: "Expriment-elles leur gratitude à leurs collègues ?" }
    ];

    const sExprimerRows = [
      { pronoun: "je", form: "m’exprime", full: "je m’exprime", ipa: "/ʒə mɛk.spʁim/", en: "I express myself", example: "Je m’exprime par le dessin.", exampleEn: "I express myself through drawing.", negative: "Je ne m’exprime pas par le dessin.", negativeEn: "I do not express myself through drawing.", question: "Est-ce que je m’exprime par le dessin ?" },
      { pronoun: "tu", form: "t’exprimes", full: "tu t’exprimes", ipa: "/ty tɛk.spʁim/", en: "you express yourself", example: "Tu t’exprimes à l’oral.", exampleEn: "You express yourself orally.", negative: "Tu ne t’exprimes pas à l’oral.", negativeEn: "You do not express yourself orally.", question: "T’exprimes-tu à l’oral ?" },
      { pronoun: "il", form: "s’exprime", full: "il s’exprime", ipa: "/il sɛk.spʁim/", en: "he expresses himself", example: "Il s’exprime en français.", exampleEn: "He expresses himself in French.", negative: "Il ne s’exprime pas en français.", negativeEn: "He does not express himself in French.", question: "S’exprime-t-il en français ?" },
      { pronoun: "elle", form: "s’exprime", full: "elle s’exprime", ipa: "/ɛl sɛk.spʁim/", en: "she speaks", example: "Elle s’exprime sur ce sujet.", exampleEn: "She speaks on this subject.", negative: "Elle ne s’exprime pas sur ce sujet.", negativeEn: "She does not speak on this subject.", question: "S’exprime-t-elle sur ce sujet ?" },
      { pronoun: "nous", form: "nous exprimons", full: "nous nous exprimons", ipa: "/nu nu.z‿ɛk.spʁi.mɔ̃/", en: "we express ourselves", example: "Nous nous exprimons avec clarté.", exampleEn: "We express ourselves clearly.", negative: "Nous ne nous exprimons pas avec clarté.", negativeEn: "We do not express ourselves clearly.", question: "Nous exprimons-nous avec clarté ?" },
      { pronoun: "vous", form: "vous exprimez", full: "vous vous exprimez", ipa: "/vu vu.z‿ɛk.spʁi.me/", en: "you express yourselves", example: "Vous vous exprimez de façon concise.", exampleEn: "You express yourselves concisely.", negative: "Vous ne vous exprimez pas de façon concise.", negativeEn: "You do not express yourselves concisely.", question: "Vous exprimez-vous de façon concise ?" },
      { pronoun: "ils", form: "s’expriment", full: "ils s’expriment", ipa: "/il sɛk.spʁim/", en: "they express themselves", example: "Ils s’expriment dans leur langue maternelle.", exampleEn: "They express themselves in their native language.", negative: "Ils ne s’expriment pas dans leur langue maternelle.", negativeEn: "They do not express themselves in their native language.", question: "S’expriment-ils dans leur langue maternelle ?" },
      { pronoun: "elles", form: "s’expriment", full: "elles s’expriment", ipa: "/ɛl sɛk.spʁim/", en: "they express themselves", example: "Elles s’expriment librement.", exampleEn: "They express themselves freely.", negative: "Elles ne s’expriment pas librement.", negativeEn: "They do not express themselves freely.", question: "S’expriment-elles librement ?" }
    ];

    const elireRows = [
      { pronoun: "j’", form: "élis", full: "j’élis", ipa: "/ʒe.li/", en: "I elect", example: "J’élis les représentants de mon quartier.", exampleEn: "I elect the representatives for my neighborhood.", negative: "Je n’élis pas les représentants de mon quartier.", negativeEn: "I do not elect the representatives for my neighborhood.", question: "Est-ce que j’élis les représentants de mon quartier ?" },
      { pronoun: "tu", form: "élis", full: "tu élis", ipa: "/ty e.li/", en: "you elect", example: "Tu élis ton délégué de classe.", exampleEn: "You elect your class representative.", negative: "Tu n’élis pas ton délégué de classe.", negativeEn: "You do not elect your class representative.", question: "Élis-tu ton délégué de classe ?" },
      { pronoun: "il", form: "élit", full: "il élit", ipa: "/il e.li/", en: "he elects", example: "Il élit le président de son club.", exampleEn: "He elects the president of his club.", negative: "Il n’élit pas le président de son club.", negativeEn: "He does not elect the president of his club.", question: "Élit-il le président de son club ?" },
      { pronoun: "elle", form: "élit", full: "elle élit", ipa: "/ɛl e.li/", en: "she elects", example: "Elle élit sa représentante au conseil.", exampleEn: "She elects her representative on the council.", negative: "Elle n’élit pas sa représentante au conseil.", negativeEn: "She does not elect her representative on the council.", question: "Élit-elle sa représentante au conseil ?" },
      { pronoun: "nous", form: "élisons", full: "nous élisons", ipa: "/nu.z‿e.li.zɔ̃/", en: "we elect", example: "Nous élisons nos représentants.", exampleEn: "We elect our representatives.", negative: "Nous n’élisons pas nos représentants.", negativeEn: "We do not elect our representatives.", question: "Élisons-nous nos représentants ?" },
      { pronoun: "vous", form: "élisez", full: "vous élisez", ipa: "/vu.z‿e.li.ze/", en: "you elect", example: "Vous élisez la présidente de l’association.", exampleEn: "You elect the president of the association.", negative: "Vous n’élisez pas la présidente de l’association.", negativeEn: "You do not elect the president of the association.", question: "Élisez-vous la présidente de l’association ?" },
      { pronoun: "ils", form: "élisent", full: "ils élisent", ipa: "/il.z‿e.liz/", en: "they elect", example: "Ils élisent leur nouveau maire.", exampleEn: "They elect their new mayor.", negative: "Ils n’élisent pas leur nouveau maire.", negativeEn: "They do not elect their new mayor.", question: "Élisent-ils leur nouveau maire ?" },
      { pronoun: "elles", form: "élisent", full: "elles élisent", ipa: "/ɛl.z‿e.liz/", en: "they elect", example: "Elles élisent Marie à la présidence.", exampleEn: "They elect Marie as president.", negative: "Elles n’élisent pas Marie à la présidence.", negativeEn: "They do not elect Marie as president.", question: "Élisent-elles Marie à la présidence ?" }
    ];

    const inscrireRows = [
      { pronoun: "j’", form: "inscris", full: "j’inscris", ipa: "/ʒɛ̃s.kʁi/", en: "I write", example: "J’inscris mon nom sur la liste.", exampleEn: "I write my name on the list.", negative: "Je n’inscris pas mon nom sur la liste.", negativeEn: "I do not write my name on the list.", question: "Est-ce que j’inscris mon nom sur la liste ?" },
      { pronoun: "tu", form: "inscris", full: "tu inscris", ipa: "/ty ɛ̃s.kʁi/", en: "you enroll", example: "Tu inscris ton fils au cours de natation.", exampleEn: "You enroll your son in swimming class.", negative: "Tu n’inscris pas ton fils au cours de natation.", negativeEn: "You do not enroll your son in swimming class.", question: "Inscris-tu ton fils au cours de natation ?" },
      { pronoun: "il", form: "inscrit", full: "il inscrit", ipa: "/il ɛ̃s.kʁi/", en: "he writes", example: "Il inscrit la date en haut de la page.", exampleEn: "He writes the date at the top of the page.", negative: "Il n’inscrit pas la date en haut de la page.", negativeEn: "He does not write the date at the top of the page.", question: "Inscrit-il la date en haut de la page ?" },
      { pronoun: "elle", form: "inscrit", full: "elle inscrit", ipa: "/ɛl ɛ̃s.kʁi/", en: "she enrolls", example: "Elle inscrit sa fille à l’école.", exampleEn: "She enrolls her daughter in school.", negative: "Elle n’inscrit pas sa fille à l’école.", negativeEn: "She does not enroll her daughter in school.", question: "Inscrit-elle sa fille à l’école ?" },
      { pronoun: "nous", form: "inscrivons", full: "nous inscrivons", ipa: "/nu.z‿ɛ̃s.kʁi.vɔ̃/", en: "we enroll", example: "Nous inscrivons les enfants au cours de dessin.", exampleEn: "We enroll the children in art class.", negative: "Nous n’inscrivons pas les enfants au cours de dessin.", negativeEn: "We do not enroll the children in art class.", question: "Inscrivons-nous les enfants au cours de dessin ?" },
      { pronoun: "vous", form: "inscrivez", full: "vous inscrivez", ipa: "/vu.z‿ɛ̃s.kʁi.ve/", en: "you enter", example: "Vous inscrivez votre adresse dans le registre.", exampleEn: "You enter your address in the register.", negative: "Vous n’inscrivez pas votre adresse dans le registre.", negativeEn: "You do not enter your address in the register.", question: "Inscrivez-vous votre adresse dans le registre ?" },
      { pronoun: "ils", form: "inscrivent", full: "ils inscrivent", ipa: "/il.z‿ɛ̃s.kʁiv/", en: "they add", example: "Ils inscrivent la question à l’ordre du jour.", exampleEn: "They add the issue to the agenda.", negative: "Ils n’inscrivent pas la question à l’ordre du jour.", negativeEn: "They do not add the issue to the agenda.", question: "Inscrivent-ils la question à l’ordre du jour ?" },
      { pronoun: "elles", form: "inscrivent", full: "elles inscrivent", ipa: "/ɛl.z‿ɛ̃s.kʁiv/", en: "they put", example: "Elles inscrivent les candidats sur la liste d’attente.", exampleEn: "They put the applicants on the waiting list.", negative: "Elles n’inscrivent pas les candidats sur la liste d’attente.", negativeEn: "They do not put the applicants on the waiting list.", question: "Inscrivent-elles les candidats sur la liste d’attente ?" }
    ];

    const sInscrireRows = [
      { pronoun: "je", form: "m’inscris", full: "je m’inscris", ipa: "/ʒə mɛ̃s.kʁi/", en: "I sign up", example: "Je m’inscris au cours du soir.", exampleEn: "I sign up for the evening class.", negative: "Je ne m’inscris pas au cours du soir.", negativeEn: "I do not sign up for the evening class.", question: "Est-ce que je m’inscris au cours du soir ?" },
      { pronoun: "tu", form: "t’inscris", full: "tu t’inscris", ipa: "/ty tɛ̃s.kʁi/", en: "you sign up", example: "Tu t’inscris à l’atelier de photo.", exampleEn: "You sign up for the photography workshop.", negative: "Tu ne t’inscris pas à l’atelier de photo.", negativeEn: "You do not sign up for the photography workshop.", question: "T’inscris-tu à l’atelier de photo ?" },
      { pronoun: "il", form: "s’inscrit", full: "il s’inscrit", ipa: "/il sɛ̃s.kʁi/", en: "he signs up", example: "Il s’inscrit à la course.", exampleEn: "He signs up for the race.", negative: "Il ne s’inscrit pas à la course.", negativeEn: "He does not sign up for the race.", question: "S’inscrit-il à la course ?" },
      { pronoun: "elle", form: "s’inscrit", full: "elle s’inscrit", ipa: "/ɛl sɛ̃s.kʁi/", en: "she signs up", example: "Elle s’inscrit sur la liste d’attente.", exampleEn: "She signs up for the waiting list.", negative: "Elle ne s’inscrit pas sur la liste d’attente.", negativeEn: "She does not sign up for the waiting list.", question: "S’inscrit-elle sur la liste d’attente ?" },
      { pronoun: "nous", form: "nous inscrivons", full: "nous nous inscrivons", ipa: "/nu nu.z‿ɛ̃s.kʁi.vɔ̃/", en: "we sign up", example: "Nous nous inscrivons au cours de français.", exampleEn: "We sign up for French class.", negative: "Nous ne nous inscrivons pas au cours de français.", negativeEn: "We do not sign up for French class.", question: "Nous inscrivons-nous au cours de français ?" },
      { pronoun: "vous", form: "vous inscrivez", full: "vous vous inscrivez", ipa: "/vu vu.z‿ɛ̃s.kʁi.ve/", en: "you register", example: "Vous vous inscrivez sur le site de l’école.", exampleEn: "You register on the school’s website.", negative: "Vous ne vous inscrivez pas sur le site de l’école.", negativeEn: "You do not register on the school’s website.", question: "Vous inscrivez-vous sur le site de l’école ?" },
      { pronoun: "ils", form: "s’inscrivent", full: "ils s’inscrivent", ipa: "/il sɛ̃s.kʁiv/", en: "they sign up", example: "Ils s’inscrivent au tournoi.", exampleEn: "They sign up for the tournament.", negative: "Ils ne s’inscrivent pas au tournoi.", negativeEn: "They do not sign up for the tournament.", question: "S’inscrivent-ils au tournoi ?" },
      { pronoun: "elles", form: "s’inscrivent", full: "elles s’inscrivent", ipa: "/ɛl sɛ̃s.kʁiv/", en: "they register", example: "Elles s’inscrivent à la bibliothèque.", exampleEn: "They register at the library.", negative: "Elles ne s’inscrivent pas à la bibliothèque.", negativeEn: "They do not register at the library.", question: "S’inscrivent-elles à la bibliothèque ?" }
    ];

    const fournirRows = [
      { pronoun: "je", form: "fournis", full: "je fournis", ipa: "/ʒə fuʁ.ni/", en: "I provide", example: "Je fournis les documents demandés.", exampleEn: "I provide the requested documents.", negative: "Je ne fournis pas les documents demandés.", negativeEn: "I do not provide the requested documents.", question: "Est-ce que je fournis les documents demandés ?" },
      { pronoun: "tu", form: "fournis", full: "tu fournis", ipa: "/ty fuʁ.ni/", en: "you provide", example: "Tu fournis une preuve de ton adresse.", exampleEn: "You provide proof of your address.", negative: "Tu ne fournis pas de preuve de ton adresse.", negativeEn: "You do not provide proof of your address.", question: "Fournis-tu une preuve de ton adresse ?" },
      { pronoun: "il", form: "fournit", full: "il fournit", ipa: "/il fuʁ.ni/", en: "he provides", example: "Il fournit les renseignements nécessaires.", exampleEn: "He provides the necessary information.", negative: "Il ne fournit pas les renseignements nécessaires.", negativeEn: "He does not provide the necessary information.", question: "Fournit-il les renseignements nécessaires ?" },
      { pronoun: "elle", form: "fournit", full: "elle fournit", ipa: "/ɛl fuʁ.ni/", en: "she provides", example: "Elle fournit les repas aux bénévoles.", exampleEn: "She provides the meals to the volunteers.", negative: "Elle ne fournit pas les repas aux bénévoles.", negativeEn: "She does not provide the meals to the volunteers.", question: "Fournit-elle les repas aux bénévoles ?" },
      { pronoun: "nous", form: "fournissons", full: "nous fournissons", ipa: "/nu fuʁ.ni.sɔ̃/", en: "we provide", example: "Nous fournissons le matériel aux élèves.", exampleEn: "We provide the materials to the students.", negative: "Nous ne fournissons pas le matériel aux élèves.", negativeEn: "We do not provide the materials to the students.", question: "Fournissons-nous le matériel aux élèves ?" },
      { pronoun: "vous", form: "fournissez", full: "vous fournissez", ipa: "/vu fuʁ.ni.se/", en: "you make", example: "Vous fournissez un effort supplémentaire.", exampleEn: "You make an extra effort.", negative: "Vous ne fournissez pas d’effort supplémentaire.", negativeEn: "You do not make an extra effort.", question: "Fournissez-vous un effort supplémentaire ?" },
      { pronoun: "ils", form: "fournissent", full: "ils fournissent", ipa: "/il fuʁ.nis/", en: "they supply", example: "Ils fournissent cette usine en pièces détachées.", exampleEn: "They supply this factory with spare parts.", negative: "Ils ne fournissent pas cette usine en pièces détachées.", negativeEn: "They do not supply this factory with spare parts.", question: "Fournissent-ils cette usine en pièces détachées ?" },
      { pronoun: "elles", form: "fournissent", full: "elles fournissent", ipa: "/ɛl fuʁ.nis/", en: "they provide", example: "Elles fournissent les preuves au juge.", exampleEn: "They provide the evidence to the judge.", negative: "Elles ne fournissent pas les preuves au juge.", negativeEn: "They do not provide the evidence to the judge.", question: "Fournissent-elles les preuves au juge ?" }
    ];


    const evoquerRows = [
      { pronoun: "j’", form: "évoque", full: "j’évoque", ipa: "/ʒe.vɔk/", en: "I mention / evoke", example: "J’évoque ce problème pendant la réunion.", exampleEn: "I mention this problem during the meeting.", negative: "Je n’évoque pas ce problème pendant la réunion.", negativeEn: "I do not mention this problem during the meeting.", question: "Est-ce que j’évoque ce problème pendant la réunion ?" },
      { pronoun: "tu", form: "évoques", full: "tu évoques", ipa: "/ty e.vɔk/", en: "you mention / recall", example: "Tu évoques tes souvenirs d’enfance.", exampleEn: "You recall your childhood memories.", negative: "Tu n’évoques pas tes souvenirs d’enfance.", negativeEn: "You do not recall your childhood memories.", question: "Quels souvenirs évoques-tu ?" },
      { pronoun: "il", form: "évoque", full: "il évoque", ipa: "/il e.vɔk/", en: "he mentions / evokes", example: "Il évoque la mer dans son tableau.", exampleEn: "He evokes the sea in his painting.", negative: "Il n’évoque pas la mer dans son tableau.", negativeEn: "He does not evoke the sea in his painting.", question: "Évoque-t-il la mer dans son tableau ?" },
      { pronoun: "elle", form: "évoque", full: "elle évoque", ipa: "/ɛl e.vɔk/", en: "she mentions / evokes", example: "Elle évoque une autre solution.", exampleEn: "She mentions another solution.", negative: "Elle n’évoque pas d’autre solution.", negativeEn: "She does not mention another solution.", question: "Quelle solution évoque-t-elle ?" },
      { pronoun: "nous", form: "évoquons", full: "nous évoquons", ipa: "/nu.z‿e.vɔ.kɔ̃/", en: "we mention / recall", example: "Nous évoquons nos souvenirs de voyage.", exampleEn: "We recall our travel memories.", negative: "Nous n’évoquons pas nos souvenirs de voyage.", negativeEn: "We do not recall our travel memories.", question: "Quels souvenirs évoquons-nous ?" },
      { pronoun: "vous", form: "évoquez", full: "vous évoquez", ipa: "/vu.z‿e.vɔ.ke/", en: "you mention / evoke", example: "Vous évoquez les risques de ce projet.", exampleEn: "You mention the risks of this project.", negative: "Vous n’évoquez pas les risques de ce projet.", negativeEn: "You do not mention the risks of this project.", question: "Quels risques évoquez-vous ?" },
      { pronoun: "ils", form: "évoquent", full: "ils évoquent", ipa: "/il.z‿e.vɔk/", en: "they mention / recall", example: "Ils évoquent leur enfance avec émotion.", exampleEn: "They recall their childhood with emotion.", negative: "Ils n’évoquent pas leur enfance avec émotion.", negativeEn: "They do not recall their childhood with emotion.", question: "Évoquent-ils leur enfance avec émotion ?" },
      { pronoun: "elles", form: "évoquent", full: "elles évoquent", ipa: "/ɛl.z‿e.vɔk/", en: "they mention / evoke", example: "Elles évoquent leurs projets pour l’été.", exampleEn: "They mention their plans for the summer.", negative: "Elles n’évoquent pas leurs projets pour l’été.", negativeEn: "They do not mention their plans for the summer.", question: "Quels projets évoquent-elles ?" }
    ];

    const remarquerRows = [
      { pronoun: "je", form: "remarque", full: "je remarque", ipa: "/ʒə ʁə.maʁk/", en: "I notice / observe", example: "Je remarque une erreur dans le texte.", exampleEn: "I notice an error in the text.", negative: "Je ne remarque pas d’erreur dans le texte.", negativeEn: "I do not notice an error in the text.", question: "Est-ce que je remarque une erreur dans le texte ?" },
      { pronoun: "tu", form: "remarques", full: "tu remarques", ipa: "/ty ʁə.maʁk/", en: "you notice / observe", example: "Tu remarques que la porte est ouverte.", exampleEn: "You notice that the door is open.", negative: "Tu ne remarques pas que la porte est ouverte.", negativeEn: "You do not notice that the door is open.", question: "Remarques-tu que la porte est ouverte ?" },
      { pronoun: "il", form: "remarque", full: "il remarque", ipa: "/il ʁə.maʁk/", en: "he notices / remarks", example: "Il remarque à voix basse que la salle est vide.", exampleEn: "He remarks quietly that the room is empty.", negative: "Il ne remarque pas à voix basse que la salle est vide.", negativeEn: "He does not remark quietly that the room is empty.", question: "Que remarque-t-il à voix basse ?" },
      { pronoun: "elle", form: "remarque", full: "elle remarque", ipa: "/ɛl ʁə.maʁk/", en: "she notices / observes", example: "Elle remarque un tableau parmi les autres.", exampleEn: "She notices one painting among the others.", negative: "Elle ne remarque aucun tableau en particulier.", negativeEn: "She does not notice any particular painting.", question: "Quel tableau remarque-t-elle ?" },
      { pronoun: "nous", form: "remarquons", full: "nous remarquons", ipa: "/nu ʁə.maʁ.kɔ̃/", en: "we notice / observe", example: "Nous remarquons les détails du tableau.", exampleEn: "We notice the details of the painting.", negative: "Nous ne remarquons pas les détails du tableau.", negativeEn: "We do not notice the details of the painting.", question: "Quels détails remarquons-nous ?" },
      { pronoun: "vous", form: "remarquez", full: "vous remarquez", ipa: "/vu ʁə.maʁ.ke/", en: "you notice / observe", example: "Vous remarquez un changement dans le quartier.", exampleEn: "You notice a change in the neighborhood.", negative: "Vous ne remarquez pas de changement dans le quartier.", negativeEn: "You do not notice a change in the neighborhood.", question: "Quel changement remarquez-vous ?" },
      { pronoun: "ils", form: "remarquent", full: "ils remarquent", ipa: "/il ʁə.maʁk/", en: "they notice / observe", example: "Ils remarquent que le prix augmente.", exampleEn: "They notice that the price is rising.", negative: "Ils ne remarquent pas que le prix augmente.", negativeEn: "They do not notice that the price is rising.", question: "Remarquent-ils que le prix augmente ?" },
      { pronoun: "elles", form: "remarquent", full: "elles remarquent", ipa: "/ɛl ʁə.maʁk/", en: "they notice / observe", example: "Elles remarquent les efforts des élèves.", exampleEn: "They notice the students’ efforts.", negative: "Elles ne remarquent pas les efforts des élèves.", negativeEn: "They do not notice the students’ efforts.", question: "Remarquent-elles les efforts des élèves ?" }
    ];

    const destinerRows = [
      { pronoun: "je", form: "destine", full: "je destine", ipa: "/ʒə dɛs.tin/", en: "I intend / earmark", example: "Je destine ces livres aux enfants.", exampleEn: "I intend these books for the children.", negative: "Je ne destine pas ces livres aux enfants.", negativeEn: "I do not intend these books for the children.", question: "À qui est-ce que je destine ces livres ?" },
      { pronoun: "tu", form: "destines", full: "tu destines", ipa: "/ty dɛs.tin/", en: "you intend / earmark", example: "Tu destines cet argent à l’achat d’un vélo.", exampleEn: "You earmark this money for buying a bike.", negative: "Tu ne destines pas cet argent à l’achat d’un vélo.", negativeEn: "You do not earmark this money for buying a bike.", question: "À quel achat destines-tu cet argent ?" },
      { pronoun: "il", form: "destine", full: "il destine", ipa: "/il dɛs.tin/", en: "he intends / earmarks", example: "Il destine ce paquet à sa sœur.", exampleEn: "He intends this package for his sister.", negative: "Il ne destine pas ce paquet à sa sœur.", negativeEn: "He does not intend this package for his sister.", question: "À qui destine-t-il ce paquet ?" },
      { pronoun: "elle", form: "destine", full: "elle destine", ipa: "/ɛl dɛs.tin/", en: "she intends / earmarks", example: "Elle destine cette salle à accueillir les visiteurs.", exampleEn: "She intends this room to be used for welcoming visitors.", negative: "Elle ne destine pas cette salle à accueillir les visiteurs.", negativeEn: "She does not intend this room to be used for welcoming visitors.", question: "À quel usage destine-t-elle cette salle ?" },
      { pronoun: "nous", form: "destinons", full: "nous destinons", ipa: "/nu dɛs.ti.nɔ̃/", en: "we intend / earmark", example: "Nous destinons les bénéfices à une association.", exampleEn: "We earmark the profits for an association.", negative: "Nous ne destinons pas les bénéfices à une association.", negativeEn: "We do not earmark the profits for an association.", question: "À quelle association destinons-nous les bénéfices ?" },
      { pronoun: "vous", form: "destinez", full: "vous destinez", ipa: "/vu dɛs.ti.ne/", en: "you intend / earmark", example: "Vous destinez ce matériel aux écoles.", exampleEn: "You earmark this equipment for the schools.", negative: "Vous ne destinez pas ce matériel aux écoles.", negativeEn: "You do not earmark this equipment for the schools.", question: "À quelles écoles destinez-vous ce matériel ?" },
      { pronoun: "ils", form: "destinent", full: "ils destinent", ipa: "/il dɛs.tin/", en: "they intend / earmark", example: "Ils destinent cet appartement à la location.", exampleEn: "They intend this apartment for rental.", negative: "Ils ne destinent pas cet appartement à la location.", negativeEn: "They do not intend this apartment for rental.", question: "À quel usage destinent-ils cet appartement ?" },
      { pronoun: "elles", form: "destinent", full: "elles destinent", ipa: "/ɛl dɛs.tin/", en: "they intend / earmark", example: "Elles destinent une partie des dons à la bibliothèque.", exampleEn: "They earmark part of the donations for the library.", negative: "Elles ne destinent aucune partie des dons à la bibliothèque.", negativeEn: "They earmark none of the donations for the library.", question: "Que destinent-elles à la bibliothèque ?" }
    ];

    const empecherRows = [
      { pronoun: "j’", form: "empêche", full: "j’empêche", ipa: "/ʒɑ̃.pɛʃ/", en: "I prevent / stop", example: "J’empêche le chien d’entrer dans la cuisine.", exampleEn: "I stop the dog from entering the kitchen.", negative: "Je n’empêche pas le chien d’entrer dans la cuisine.", negativeEn: "I do not stop the dog from entering the kitchen.", question: "Qui est-ce que j’empêche d’entrer dans la cuisine ?" },
      { pronoun: "tu", form: "empêches", full: "tu empêches", ipa: "/ty ɑ̃.pɛʃ/", en: "you prevent / stop", example: "Tu empêches Paul de partir.", exampleEn: "You prevent Paul from leaving.", negative: "Tu n’empêches pas Paul de partir.", negativeEn: "You do not prevent Paul from leaving.", question: "Empêches-tu Paul de partir ?" },
      { pronoun: "il", form: "empêche", full: "il empêche", ipa: "/il ɑ̃.pɛʃ/", en: "he / it prevents", example: "Ce bruit ? Il m’empêche de dormir.", exampleEn: "This noise? It keeps me from sleeping.", negative: "Ce bruit ? Il ne m’empêche pas de dormir.", negativeEn: "This noise? It does not keep me from sleeping.", question: "Ce bruit t’empêche-t-il de dormir ?" },
      { pronoun: "elle", form: "empêche", full: "elle empêche", ipa: "/ɛl ɑ̃.pɛʃ/", en: "she prevents / stops", example: "Elle empêche un accident.", exampleEn: "She prevents an accident.", negative: "Elle n’empêche pas d’accident.", negativeEn: "She does not prevent an accident.", question: "Quel accident empêche-t-elle ?" },
      { pronoun: "nous", form: "empêchons", full: "nous empêchons", ipa: "/nu.z‿ɑ̃.pɛ.ʃɔ̃/", en: "we prevent / stop", example: "Nous empêchons les enfants de traverser seuls.", exampleEn: "We stop the children from crossing alone.", negative: "Nous n’empêchons pas les enfants de traverser seuls.", negativeEn: "We do not stop the children from crossing alone.", question: "Qui empêchons-nous de traverser seuls ?" },
      { pronoun: "vous", form: "empêchez", full: "vous empêchez", ipa: "/vu.z‿ɑ̃.pɛ.ʃe/", en: "you prevent / stop", example: "Vous empêchez les visiteurs de toucher les œuvres.", exampleEn: "You stop the visitors from touching the artworks.", negative: "Vous n’empêchez pas les visiteurs de toucher les œuvres.", negativeEn: "You do not stop the visitors from touching the artworks.", question: "Qu’empêchez-vous les visiteurs de faire ?" },
      { pronoun: "ils", form: "empêchent", full: "ils empêchent", ipa: "/il.z‿ɑ̃.pɛʃ/", en: "they prevent / stop", example: "Ils empêchent l’eau de pénétrer dans le bâtiment.", exampleEn: "They prevent water from entering the building.", negative: "Ils n’empêchent pas l’eau de pénétrer dans le bâtiment.", negativeEn: "They do not prevent water from entering the building.", question: "Qu’empêchent-ils de pénétrer dans le bâtiment ?" },
      { pronoun: "elles", form: "empêchent", full: "elles empêchent", ipa: "/ɛl.z‿ɑ̃.pɛʃ/", en: "they prevent / stop", example: "Ces barrières ? Elles empêchent les voitures de passer.", exampleEn: "These barriers? They stop cars from passing through.", negative: "Ces barrières ? Elles n’empêchent pas les voitures de passer.", negativeEn: "These barriers? They do not stop cars from passing through.", question: "Ces barrières empêchent-elles les voitures de passer ?" }
    ];

    const sEmpecherRows = [
      { pronoun: "je", form: "m’empêche", full: "je m’empêche", ipa: "/ʒə mɑ̃.pɛʃ/", en: "I restrain myself", example: "Je m’empêche de rire pendant le discours.", exampleEn: "I restrain myself from laughing during the speech.", negative: "Je ne m’empêche pas de rire.", negativeEn: "I do not restrain myself from laughing.", question: "Est-ce que je m’empêche de rire ?" },
      { pronoun: "tu", form: "t’empêches", full: "tu t’empêches", ipa: "/ty tɑ̃.pɛʃ/", en: "you restrain yourself", example: "Tu t’empêches de répondre trop vite.", exampleEn: "You stop yourself from answering too quickly.", negative: "Tu ne t’empêches pas de répondre trop vite.", negativeEn: "You do not stop yourself from answering too quickly.", question: "T’empêches-tu de répondre trop vite ?" },
      { pronoun: "il", form: "s’empêche", full: "il s’empêche", ipa: "/il sɑ̃.pɛʃ/", en: "he restrains himself", example: "Il s’empêche de regarder son téléphone pendant le cours.", exampleEn: "He stops himself from looking at his phone during class.", negative: "Il ne s’empêche pas de regarder son téléphone pendant le cours.", negativeEn: "He does not stop himself from looking at his phone during class.", question: "Que s’empêche-t-il de faire pendant le cours ?" },
      { pronoun: "elle", form: "s’empêche", full: "elle s’empêche", ipa: "/ɛl sɑ̃.pɛʃ/", en: "she restrains herself", example: "Elle s’empêche de poser cette question.", exampleEn: "She holds herself back from asking this question.", negative: "Elle ne s’empêche pas de poser cette question.", negativeEn: "She does not hold herself back from asking this question.", question: "S’empêche-t-elle de poser cette question ?" },
      { pronoun: "nous", form: "nous empêchons", full: "nous nous empêchons", ipa: "/nu nu.z‿ɑ̃.pɛ.ʃɔ̃/", en: "we restrain ourselves", example: "Nous nous empêchons de rire pendant le discours.", exampleEn: "We restrain ourselves from laughing during the speech.", negative: "Nous ne nous empêchons pas de rire pendant le discours.", negativeEn: "We do not restrain ourselves from laughing during the speech.", question: "Nous empêchons-nous de rire pendant le discours ?" },
      { pronoun: "vous", form: "vous empêchez", full: "vous vous empêchez", ipa: "/vu vu.z‿ɑ̃.pɛ.ʃe/", en: "you restrain yourself / yourselves", example: "Vous vous empêchez de réagir immédiatement.", exampleEn: "You stop yourself from reacting immediately.", negative: "Vous ne vous empêchez pas de réagir immédiatement.", negativeEn: "You do not stop yourself from reacting immediately.", question: "Vous empêchez-vous de réagir immédiatement ?" },
      { pronoun: "ils", form: "s’empêchent", full: "ils s’empêchent", ipa: "/il sɑ̃.pɛʃ/", en: "they restrain themselves", example: "Ils s’empêchent de critiquer sans réfléchir.", exampleEn: "They stop themselves from criticizing without thinking.", negative: "Ils ne s’empêchent pas de critiquer sans réfléchir.", negativeEn: "They do not stop themselves from criticizing without thinking.", question: "S’empêchent-ils de critiquer sans réfléchir ?" },
      { pronoun: "elles", form: "s’empêchent", full: "elles s’empêchent", ipa: "/ɛl sɑ̃.pɛʃ/", en: "they restrain themselves", example: "Elles s’empêchent de rire pendant le discours.", exampleEn: "They restrain themselves from laughing during the speech.", negative: "Elles ne s’empêchent pas de rire pendant le discours.", negativeEn: "They do not restrain themselves from laughing during the speech.", question: "S’empêchent-elles de rire pendant le discours ?" }
    ];

    const emmenerRows = [
      { pronoun: "j’", form: "emmène", full: "j’emmène", ipa: "/ʒɑ̃.mɛn/", en: "I take along / away", example: "J’emmène les enfants au parc avec moi.", exampleEn: "I take the children to the park with me.", negative: "Je n’emmène pas les enfants au parc avec moi.", negativeEn: "I do not take the children to the park with me.", question: "Qui est-ce que j’emmène au parc ?" },
      { pronoun: "tu", form: "emmènes", full: "tu emmènes", ipa: "/ty ɑ̃.mɛn/", en: "you take along / away", example: "Tu emmènes ton chien en promenade.", exampleEn: "You take your dog for a walk.", negative: "Tu n’emmènes pas ton chien en promenade.", negativeEn: "You do not take your dog for a walk.", question: "Emmènes-tu ton chien en promenade ?" },
      { pronoun: "il", form: "emmène", full: "il emmène", ipa: "/il ɑ̃.mɛn/", en: "he takes along / away", example: "Il emmène sa famille en vacances.", exampleEn: "He takes his family on vacation.", negative: "Il n’emmène pas sa famille en vacances.", negativeEn: "He does not take his family on vacation.", question: "Qui emmène-t-il en vacances ?" },
      { pronoun: "elle", form: "emmène", full: "elle emmène", ipa: "/ɛl ɑ̃.mɛn/", en: "she takes along / away", example: "Elle emmène son frère au cinéma.", exampleEn: "She takes her brother to the cinema.", negative: "Elle n’emmène pas son frère au cinéma.", negativeEn: "She does not take her brother to the cinema.", question: "Où emmène-t-elle son frère ?" },
      { pronoun: "nous", form: "emmenons", full: "nous emmenons", ipa: "/nu.z‿ɑ̃.mə.nɔ̃/", en: "we take along / away", example: "Nous emmenons les enfants au parc.", exampleEn: "We take the children to the park.", negative: "Nous n’emmenons pas les enfants au parc.", negativeEn: "We do not take the children to the park.", question: "Où emmenons-nous les enfants ?" },
      { pronoun: "vous", form: "emmenez", full: "vous emmenez", ipa: "/vu.z‿ɑ̃.mə.ne/", en: "you take along / away", example: "Vous emmenez vos amis au restaurant.", exampleEn: "You take your friends to the restaurant.", negative: "Vous n’emmenez pas vos amis au restaurant.", negativeEn: "You do not take your friends to the restaurant.", question: "Qui emmenez-vous au restaurant ?" },
      { pronoun: "ils", form: "emmènent", full: "ils emmènent", ipa: "/il.z‿ɑ̃.mɛn/", en: "they take along / away", example: "Ils emmènent leur fille en voyage.", exampleEn: "They take their daughter on a trip.", negative: "Ils n’emmènent pas leur fille en voyage.", negativeEn: "They do not take their daughter on a trip.", question: "Emmènent-ils leur fille en voyage ?" },
      { pronoun: "elles", form: "emmènent", full: "elles emmènent", ipa: "/ɛl.z‿ɑ̃.mɛn/", en: "they take along / away", example: "Elles emmènent leur équipe à la compétition.", exampleEn: "They take their team to the competition.", negative: "Elles n’emmènent pas leur équipe à la compétition.", negativeEn: "They do not take their team to the competition.", question: "Où emmènent-elles leur équipe ?" }
    ];

    const emporterRows = [
      { pronoun: "j’", form: "emporte", full: "j’emporte", ipa: "/ʒɑ̃.pɔʁt/", en: "I take along / away", example: "J’emporte un parapluie en partant.", exampleEn: "I take an umbrella with me when I leave.", negative: "Je n’emporte pas de parapluie en partant.", negativeEn: "I do not take an umbrella with me when I leave.", question: "Qu’est-ce que j’emporte en partant ?" },
      { pronoun: "tu", form: "emportes", full: "tu emportes", ipa: "/ty ɑ̃.pɔʁt/", en: "you take along / away", example: "Tu emportes ton ordinateur en voyage.", exampleEn: "You take your computer with you on your trip.", negative: "Tu n’emportes pas ton ordinateur en voyage.", negativeEn: "You do not take your computer with you on your trip.", question: "Emportes-tu ton ordinateur en voyage ?" },
      { pronoun: "il", form: "emporte", full: "il emporte", ipa: "/il ɑ̃.pɔʁt/", en: "he takes along / away", example: "Il emporte son déjeuner au travail.", exampleEn: "He takes his lunch to work.", negative: "Il n’emporte pas son déjeuner au travail.", negativeEn: "He does not take his lunch to work.", question: "Qu’emporte-t-il au travail ?" },
      { pronoun: "elle", form: "emporte", full: "elle emporte", ipa: "/ɛl ɑ̃.pɔʁt/", en: "she takes along / away", example: "Elle emporte les restes du repas.", exampleEn: "She takes the leftovers away with her.", negative: "Elle n’emporte pas les restes du repas.", negativeEn: "She does not take the leftovers away with her.", question: "Emporte-t-elle les restes du repas ?" },
      { pronoun: "nous", form: "emportons", full: "nous emportons", ipa: "/nu.z‿ɑ̃.pɔʁ.tɔ̃/", en: "we take along / away", example: "Nous emportons nos valises en partant.", exampleEn: "We take our suitcases with us when we leave.", negative: "Nous n’emportons pas nos valises en partant.", negativeEn: "We do not take our suitcases with us when we leave.", question: "Qu’emportons-nous en partant ?" },
      { pronoun: "vous", form: "emportez", full: "vous emportez", ipa: "/vu.z‿ɑ̃.pɔʁ.te/", en: "you take along / away", example: "Vous emportez des vêtements chauds.", exampleEn: "You take warm clothes with you.", negative: "Vous n’emportez pas de vêtements chauds.", negativeEn: "You do not take warm clothes with you.", question: "Quels vêtements emportez-vous ?" },
      { pronoun: "ils", form: "emportent", full: "ils emportent", ipa: "/il.z‿ɑ̃.pɔʁt/", en: "they take along / away", example: "Ils emportent une bouteille d’eau pour la randonnée.", exampleEn: "They take a bottle of water with them for the hike.", negative: "Ils n’emportent pas de bouteille d’eau pour la randonnée.", negativeEn: "They do not take a bottle of water with them for the hike.", question: "Qu’emportent-ils pour la randonnée ?" },
      { pronoun: "elles", form: "emportent", full: "elles emportent", ipa: "/ɛl.z‿ɑ̃.pɔʁt/", en: "they take along / away", example: "Elles emportent leurs affaires en quittant l’hôtel.", exampleEn: "They take their belongings with them when leaving the hotel.", negative: "Elles n’emportent pas leurs affaires en quittant l’hôtel.", negativeEn: "They do not take their belongings with them when leaving the hotel.", question: "Qu’emportent-elles en quittant l’hôtel ?" }
    ];

    const amenerRows = [
      { pronoun: "j’", form: "amène", full: "j’amène", ipa: "/ʒa.mɛn/", en: "I bring / lead to", example: "J’amène ma sœur chez toi.", exampleEn: "I bring my sister to your place.", negative: "Je n’amène pas ma sœur chez toi.", negativeEn: "I do not bring my sister to your place.", question: "Qui est-ce que j’amène chez toi ?" },
      { pronoun: "tu", form: "amènes", full: "tu amènes", ipa: "/ty a.mɛn/", en: "you bring / lead to", example: "Tu amènes ton ami à notre fête.", exampleEn: "You bring your friend to our party.", negative: "Tu n’amènes pas ton ami à notre fête.", negativeEn: "You do not bring your friend to our party.", question: "Amènes-tu ton ami à notre fête ?" },
      { pronoun: "il", form: "amène", full: "il amène", ipa: "/il a.mɛn/", en: "he brings / leads to", example: "Il amène son chien chez le vétérinaire.", exampleEn: "He brings his dog to the vet.", negative: "Il n’amène pas son chien chez le vétérinaire.", negativeEn: "He does not bring his dog to the vet.", question: "Où amène-t-il son chien ?" },
      { pronoun: "elle", form: "amène", full: "elle amène", ipa: "/ɛl a.mɛn/", en: "she brings / leads to", example: "Elle amène les enfants à l’école.", exampleEn: "She brings the children to school.", negative: "Elle n’amène pas les enfants à l’école.", negativeEn: "She does not bring the children to school.", question: "Qui amène-t-elle à l’école ?" },
      { pronoun: "nous", form: "amenons", full: "nous amenons", ipa: "/nu.z‿a.mə.nɔ̃/", en: "we bring / lead to", example: "Nous amenons nos amis à la fête.", exampleEn: "We bring our friends to the party.", negative: "Nous n’amenons pas nos amis à la fête.", negativeEn: "We do not bring our friends to the party.", question: "Qui amenons-nous à la fête ?" },
      { pronoun: "vous", form: "amenez", full: "vous amenez", ipa: "/vu.z‿a.mə.ne/", en: "you bring / lead to", example: "Vous amenez votre équipe ici.", exampleEn: "You bring your team here.", negative: "Vous n’amenez pas votre équipe ici.", negativeEn: "You do not bring your team here.", question: "Quelle équipe amenez-vous ici ?" },
      { pronoun: "ils", form: "amènent", full: "ils amènent", ipa: "/il.z‿a.mɛn/", en: "they bring / lead to", example: "Ils amènent leurs parents chez nous.", exampleEn: "They bring their parents to our place.", negative: "Ils n’amènent pas leurs parents chez nous.", negativeEn: "They do not bring their parents to our place.", question: "Qui amènent-ils chez nous ?" },
      { pronoun: "elles", form: "amènent", full: "elles amènent", ipa: "/ɛl.z‿a.mɛn/", en: "they bring / lead to", example: "Elles amènent les visiteurs dans la salle.", exampleEn: "They bring the visitors into the room.", negative: "Elles n’amènent pas les visiteurs dans la salle.", negativeEn: "They do not bring the visitors into the room.", question: "Où amènent-elles les visiteurs ?" }
    ];

    const apporterRows = [
      { pronoun: "j’", form: "apporte", full: "j’apporte", ipa: "/ʒa.pɔʁt/", en: "I bring / provide", example: "J’apporte un dessert à votre fête.", exampleEn: "I bring a dessert to your party.", negative: "Je n’apporte pas de dessert à votre fête.", negativeEn: "I do not bring a dessert to your party.", question: "Qu’est-ce que j’apporte à votre fête ?" },
      { pronoun: "tu", form: "apportes", full: "tu apportes", ipa: "/ty a.pɔʁt/", en: "you bring / provide", example: "Tu apportes les documents à la réunion.", exampleEn: "You bring the documents to the meeting.", negative: "Tu n’apportes pas les documents à la réunion.", negativeEn: "You do not bring the documents to the meeting.", question: "Quels documents apportes-tu à la réunion ?" },
      { pronoun: "il", form: "apporte", full: "il apporte", ipa: "/il a.pɔʁt/", en: "he brings / provides", example: "Il apporte des fleurs à sa mère.", exampleEn: "He brings flowers to his mother.", negative: "Il n’apporte pas de fleurs à sa mère.", negativeEn: "He does not bring flowers to his mother.", question: "À qui apporte-t-il des fleurs ?" },
      { pronoun: "elle", form: "apporte", full: "elle apporte", ipa: "/ɛl a.pɔʁt/", en: "she brings / provides", example: "Elle apporte une solution au problème.", exampleEn: "She provides a solution to the problem.", negative: "Elle n’apporte pas de solution au problème.", negativeEn: "She does not provide a solution to the problem.", question: "Quelle solution apporte-t-elle au problème ?" },
      { pronoun: "nous", form: "apportons", full: "nous apportons", ipa: "/nu.z‿a.pɔʁ.tɔ̃/", en: "we bring / provide", example: "Nous apportons les documents à la réunion.", exampleEn: "We bring the documents to the meeting.", negative: "Nous n’apportons pas les documents à la réunion.", negativeEn: "We do not bring the documents to the meeting.", question: "Qu’apportons-nous à la réunion ?" },
      { pronoun: "vous", form: "apportez", full: "vous apportez", ipa: "/vu.z‿a.pɔʁ.te/", en: "you bring / provide", example: "Vous apportez votre aide aux voisins.", exampleEn: "You offer your help to the neighbors.", negative: "Vous n’apportez pas votre aide aux voisins.", negativeEn: "You do not offer your help to the neighbors.", question: "À qui apportez-vous votre aide ?" },
      { pronoun: "ils", form: "apportent", full: "ils apportent", ipa: "/il.z‿a.pɔʁt/", en: "they bring / provide", example: "Ils apportent le pain de la boulangerie.", exampleEn: "They bring the bread from the bakery.", negative: "Ils n’apportent pas le pain de la boulangerie.", negativeEn: "They do not bring the bread from the bakery.", question: "D’où apportent-ils le pain ?" },
      { pronoun: "elles", form: "apportent", full: "elles apportent", ipa: "/ɛl.z‿a.pɔʁt/", en: "they bring / provide", example: "Elles apportent de nouvelles idées au projet.", exampleEn: "They contribute new ideas to the project.", negative: "Elles n’apportent pas de nouvelles idées au projet.", negativeEn: "They do not contribute new ideas to the project.", question: "Quelles idées apportent-elles au projet ?" }
    ];

    const decouvrirRows = [
      { pronoun: "je", form: "découvre", full: "je découvre", ipa: "/ʒə de.kuvʁ/", en: "I discover / uncover", example: "Je découvre un nouveau musée.", exampleEn: "I discover a new museum.", negative: "Je ne découvre pas de nouveau musée.", negativeEn: "I do not discover a new museum.", question: "Quel musée est-ce que je découvre ?" },
      { pronoun: "tu", form: "découvres", full: "tu découvres", ipa: "/ty de.kuvʁ/", en: "you discover / uncover", example: "Tu découvres une autre culture.", exampleEn: "You discover another culture.", negative: "Tu ne découvres pas d’autre culture.", negativeEn: "You do not discover another culture.", question: "Quelle culture découvres-tu ?" },
      { pronoun: "il", form: "découvre", full: "il découvre", ipa: "/il de.kuvʁ/", en: "he discovers / uncovers", example: "Il découvre une erreur dans le document.", exampleEn: "He finds an error in the document.", negative: "Il ne découvre pas d’erreur dans le document.", negativeEn: "He does not find an error in the document.", question: "Quelle erreur découvre-t-il ?" },
      { pronoun: "elle", form: "découvre", full: "elle découvre", ipa: "/ɛl de.kuvʁ/", en: "she discovers / uncovers", example: "Elle découvre que le magasin est fermé.", exampleEn: "She finds out that the shop is closed.", negative: "Elle ne découvre pas que le magasin est fermé.", negativeEn: "She does not find out that the shop is closed.", question: "Que découvre-t-elle ?" },
      { pronoun: "nous", form: "découvrons", full: "nous découvrons", ipa: "/nu de.ku.vʁɔ̃/", en: "we discover / uncover", example: "Nous découvrons de nouveaux paysages pendant nos voyages.", exampleEn: "We discover new landscapes during our travels.", negative: "Nous ne découvrons pas de nouveaux paysages pendant nos voyages.", negativeEn: "We do not discover new landscapes during our travels.", question: "Quels paysages découvrons-nous ?" },
      { pronoun: "vous", form: "découvrez", full: "vous découvrez", ipa: "/vu de.ku.vʁe/", en: "you discover / uncover", example: "Vous découvrez une île à pied.", exampleEn: "You explore an island on foot.", negative: "Vous ne découvrez pas d’île à pied.", negativeEn: "You do not explore an island on foot.", question: "Quelle île découvrez-vous ?" },
      { pronoun: "ils", form: "découvrent", full: "ils découvrent", ipa: "/il de.kuvʁ/", en: "they discover / uncover", example: "Ils découvrent le pot aux roses.", exampleEn: "They uncover the secret.", negative: "Ils ne découvrent pas le pot aux roses.", negativeEn: "They do not uncover the secret.", question: "Découvrent-ils le pot aux roses ?" },
      { pronoun: "elles", form: "découvrent", full: "elles découvrent", ipa: "/ɛl de.kuvʁ/", en: "they discover / uncover", example: "Elles découvrent le plat avant de le servir.", exampleEn: "They uncover the dish before serving it.", negative: "Elles ne découvrent pas le plat avant de le servir.", negativeEn: "They do not uncover the dish before serving it.", question: "Quand découvrent-elles le plat ?" }
    ];

    const seRencontrerRows = [
      {"pronoun":"je","form":"me rencontre","full":"je me rencontre","ipa":"/ʒə mə ʁɑ̃.kɔ̃tʁ/","en":"I meet myself through writing","example":"Je me rencontre moi-même en écrivant.","exampleEn":"I meet myself through writing.","negative":"Je ne me rencontre pas moi-même en écrivant.","negativeEn":"I do not meet myself through writing.","question":"Est-ce que je me rencontre moi-même en écrivant ?"},
      {"pronoun":"tu","form":"te rencontres","full":"tu te rencontres","ipa":"/ty tə ʁɑ̃.kɔ̃tʁ/","en":"you meet yourself through writing","example":"Tu te rencontres toi-même en écrivant.","exampleEn":"You meet yourself through writing.","negative":"Tu ne te rencontres pas toi-même en écrivant.","negativeEn":"You do not meet yourself through writing.","question":"Est-ce que tu te rencontres toi-même en écrivant ?"},
      {"pronoun":"il","form":"se rencontre","full":"il se rencontre","ipa":"/il sə ʁɑ̃.kɔ̃tʁ/","en":"he meets himself through writing","example":"Il se rencontre lui-même en écrivant.","exampleEn":"He meets himself through writing.","negative":"Il ne se rencontre pas lui-même en écrivant.","negativeEn":"He does not meet himself through writing.","question":"Est-ce qu’il se rencontre lui-même en écrivant ?"},
      {"pronoun":"elle","form":"se rencontre","full":"elle se rencontre","ipa":"/ɛl sə ʁɑ̃.kɔ̃tʁ/","en":"she meets herself through writing","example":"Elle se rencontre elle-même en écrivant.","exampleEn":"She meets herself through writing.","negative":"Elle ne se rencontre pas elle-même en écrivant.","negativeEn":"She does not meet herself through writing.","question":"Est-ce qu’elle se rencontre elle-même en écrivant ?"},
      {"pronoun":"nous","form":"nous rencontrons","full":"nous nous rencontrons","ipa":"/nu nu ʁɑ̃.kɔ̃.tʁɔ̃/","en":"we meet each other at the station","example":"Nous nous rencontrons à la gare.","exampleEn":"We meet each other at the station.","negative":"Nous ne nous rencontrons pas à la gare.","negativeEn":"We do not meet each other at the station.","question":"Est-ce que nous nous rencontrons à la gare ?"},
      {"pronoun":"vous","form":"vous rencontrez","full":"vous vous rencontrez","ipa":"/vu vu ʁɑ̃.kɔ̃.tʁe/","en":"you meet each other at the station","example":"Vous vous rencontrez à la gare.","exampleEn":"You meet each other at the station.","negative":"Vous ne vous rencontrez pas à la gare.","negativeEn":"You do not meet each other at the station.","question":"Est-ce que vous vous rencontrez à la gare ?"},
      {"pronoun":"ils","form":"se rencontrent","full":"ils se rencontrent","ipa":"/il sə ʁɑ̃.kɔ̃tʁ/","en":"they meet each other at the station","example":"Ils se rencontrent à la gare.","exampleEn":"They meet each other at the station.","negative":"Ils ne se rencontrent pas à la gare.","negativeEn":"They do not meet each other at the station.","question":"Est-ce qu’ils se rencontrent à la gare ?"},
      {"pronoun":"elles","form":"se rencontrent","full":"elles se rencontrent","ipa":"/ɛl sə ʁɑ̃.kɔ̃tʁ/","en":"they meet each other at the station","example":"Elles se rencontrent à la gare.","exampleEn":"They meet each other at the station.","negative":"Elles ne se rencontrent pas à la gare.","negativeEn":"They do not meet each other at the station.","question":"Est-ce qu’elles se rencontrent à la gare ?"}
    ];

    const seDonnerRows = [
      {"pronoun":"je","form":"me donne","full":"je me donne","ipa":"/ʒə mə dɔn/","en":"I give myself time to think","example":"Je me donne du temps pour réfléchir.","exampleEn":"I give myself time to think.","negative":"Je ne me donne pas de temps pour réfléchir.","negativeEn":"I do not give myself time to think.","question":"Est-ce que je me donne du temps pour réfléchir ?"},
      {"pronoun":"tu","form":"te donnes","full":"tu te donnes","ipa":"/ty tə dɔn/","en":"you give yourself time to think","example":"Tu te donnes du temps pour réfléchir.","exampleEn":"You give yourself time to think.","negative":"Tu ne te donnes pas de temps pour réfléchir.","negativeEn":"You do not give yourself time to think.","question":"Est-ce que tu te donnes du temps pour réfléchir ?"},
      {"pronoun":"il","form":"se donne","full":"il se donne","ipa":"/il sə dɔn/","en":"he gives himself time to think","example":"Il se donne du temps pour réfléchir.","exampleEn":"He gives himself time to think.","negative":"Il ne se donne pas de temps pour réfléchir.","negativeEn":"He does not give himself time to think.","question":"Est-ce qu’il se donne du temps pour réfléchir ?"},
      {"pronoun":"elle","form":"se donne","full":"elle se donne","ipa":"/ɛl sə dɔn/","en":"she gives herself time to think","example":"Elle se donne du temps pour réfléchir.","exampleEn":"She gives herself time to think.","negative":"Elle ne se donne pas de temps pour réfléchir.","negativeEn":"She does not give herself time to think.","question":"Est-ce qu’elle se donne du temps pour réfléchir ?"},
      {"pronoun":"nous","form":"nous donnons","full":"nous nous donnons","ipa":"/nu nu dɔ.nɔ̃/","en":"we give each other advice","example":"Nous nous donnons des conseils.","exampleEn":"We give each other advice.","negative":"Nous ne nous donnons pas de conseils.","negativeEn":"We do not give each other advice.","question":"Est-ce que nous nous donnons des conseils ?"},
      {"pronoun":"vous","form":"vous donnez","full":"vous vous donnez","ipa":"/vu vu dɔ.ne/","en":"you give each other advice","example":"Vous vous donnez des conseils.","exampleEn":"You give each other advice.","negative":"Vous ne vous donnez pas de conseils.","negativeEn":"You do not give each other advice.","question":"Est-ce que vous vous donnez des conseils ?"},
      {"pronoun":"ils","form":"se donnent","full":"ils se donnent","ipa":"/il sə dɔn/","en":"they give each other advice","example":"Ils se donnent des conseils.","exampleEn":"They give each other advice.","negative":"Ils ne se donnent pas de conseils.","negativeEn":"They do not give each other advice.","question":"Est-ce qu’ils se donnent des conseils ?"},
      {"pronoun":"elles","form":"se donnent","full":"elles se donnent","ipa":"/ɛl sə dɔn/","en":"they give each other advice","example":"Elles se donnent des conseils.","exampleEn":"They give each other advice.","negative":"Elles ne se donnent pas de conseils.","negativeEn":"They do not give each other advice.","question":"Est-ce qu’elles se donnent des conseils ?"}
    ];

    const sOffrirRows = [
      {"pronoun":"je","form":"m’offre","full":"je m’offre","ipa":"/ʒə mɔfʁ/","en":"I give myself a break","example":"Je m’offre une pause.","exampleEn":"I give myself a break.","negative":"Je ne m’offre pas de pause.","negativeEn":"I do not give myself a break.","question":"Est-ce que je m’offre une pause ?"},
      {"pronoun":"tu","form":"t’offres","full":"tu t’offres","ipa":"/ty tɔfʁ/","en":"you give yourself a break","example":"Tu t’offres une pause.","exampleEn":"You give yourself a break.","negative":"Tu ne t’offres pas de pause.","negativeEn":"You do not give yourself a break.","question":"Est-ce que tu t’offres une pause ?"},
      {"pronoun":"il","form":"s’offre","full":"il s’offre","ipa":"/il sɔfʁ/","en":"he gives himself a break","example":"Il s’offre une pause.","exampleEn":"He gives himself a break.","negative":"Il ne s’offre pas de pause.","negativeEn":"He does not give himself a break.","question":"Est-ce qu’il s’offre une pause ?"},
      {"pronoun":"elle","form":"s’offre","full":"elle s’offre","ipa":"/ɛl sɔfʁ/","en":"she gives herself a break","example":"Elle s’offre une pause.","exampleEn":"She gives herself a break.","negative":"Elle ne s’offre pas de pause.","negativeEn":"She does not give herself a break.","question":"Est-ce qu’elle s’offre une pause ?"},
      {"pronoun":"nous","form":"nous offrons","full":"nous nous offrons","ipa":"/nu nu.z‿ɔ.fʁɔ̃/","en":"we give each other flowers","example":"Nous nous offrons des fleurs.","exampleEn":"We give each other flowers.","negative":"Nous ne nous offrons pas de fleurs.","negativeEn":"We do not give each other flowers.","question":"Est-ce que nous nous offrons des fleurs ?"},
      {"pronoun":"vous","form":"vous offrez","full":"vous vous offrez","ipa":"/vu vu.z‿ɔ.fʁe/","en":"you give each other flowers","example":"Vous vous offrez des fleurs.","exampleEn":"You give each other flowers.","negative":"Vous ne vous offrez pas de fleurs.","negativeEn":"You do not give each other flowers.","question":"Est-ce que vous vous offrez des fleurs ?"},
      {"pronoun":"ils","form":"s’offrent","full":"ils s’offrent","ipa":"/il sɔfʁ/","en":"they give each other flowers","example":"Ils s’offrent des fleurs.","exampleEn":"They give each other flowers.","negative":"Ils ne s’offrent pas de fleurs.","negativeEn":"They do not give each other flowers.","question":"Est-ce qu’ils s’offrent des fleurs ?"},
      {"pronoun":"elles","form":"s’offrent","full":"elles s’offrent","ipa":"/ɛl sɔfʁ/","en":"they give each other flowers","example":"Elles s’offrent des fleurs.","exampleEn":"They give each other flowers.","negative":"Elles ne s’offrent pas de fleurs.","negativeEn":"They do not give each other flowers.","question":"Est-ce qu’elles s’offrent des fleurs ?"}
    ];

    const seReveillerRows = [
      {"pronoun":"je","form":"me réveille","full":"je me réveille","ipa":"/ʒə mə ʁe.vɛj/","en":"I wake up at seven","example":"Je me réveille à sept heures.","exampleEn":"I wake up at seven.","negative":"Je ne me réveille pas à sept heures.","negativeEn":"I do not wake up at seven.","question":"Est-ce que je me réveille à sept heures ?"},
      {"pronoun":"tu","form":"te réveilles","full":"tu te réveilles","ipa":"/ty tə ʁe.vɛj/","en":"you wake up at seven","example":"Tu te réveilles à sept heures.","exampleEn":"You wake up at seven.","negative":"Tu ne te réveilles pas à sept heures.","negativeEn":"You do not wake up at seven.","question":"Est-ce que tu te réveilles à sept heures ?"},
      {"pronoun":"il","form":"se réveille","full":"il se réveille","ipa":"/il sə ʁe.vɛj/","en":"he wakes up at seven","example":"Il se réveille à sept heures.","exampleEn":"He wakes up at seven.","negative":"Il ne se réveille pas à sept heures.","negativeEn":"He does not wake up at seven.","question":"Est-ce qu’il se réveille à sept heures ?"},
      {"pronoun":"elle","form":"se réveille","full":"elle se réveille","ipa":"/ɛl sə ʁe.vɛj/","en":"she wakes up at seven","example":"Elle se réveille à sept heures.","exampleEn":"She wakes up at seven.","negative":"Elle ne se réveille pas à sept heures.","negativeEn":"She does not wake up at seven.","question":"Est-ce qu’elle se réveille à sept heures ?"},
      {"pronoun":"nous","form":"nous réveillons","full":"nous nous réveillons","ipa":"/nu nu ʁe.ve.jɔ̃/","en":"we wake up at seven","example":"Nous nous réveillons à sept heures.","exampleEn":"We wake up at seven.","negative":"Nous ne nous réveillons pas à sept heures.","negativeEn":"We do not wake up at seven.","question":"Est-ce que nous nous réveillons à sept heures ?"},
      {"pronoun":"vous","form":"vous réveillez","full":"vous vous réveillez","ipa":"/vu vu ʁe.ve.je/","en":"you wake up at seven","example":"Vous vous réveillez à sept heures.","exampleEn":"You wake up at seven.","negative":"Vous ne vous réveillez pas à sept heures.","negativeEn":"You do not wake up at seven.","question":"Est-ce que vous vous réveillez à sept heures ?"},
      {"pronoun":"ils","form":"se réveillent","full":"ils se réveillent","ipa":"/il sə ʁe.vɛj/","en":"they wake up at seven","example":"Ils se réveillent à sept heures.","exampleEn":"They wake up at seven.","negative":"Ils ne se réveillent pas à sept heures.","negativeEn":"They do not wake up at seven.","question":"Est-ce qu’ils se réveillent à sept heures ?"},
      {"pronoun":"elles","form":"se réveillent","full":"elles se réveillent","ipa":"/ɛl sə ʁe.vɛj/","en":"they wake up at seven","example":"Elles se réveillent à sept heures.","exampleEn":"They wake up at seven.","negative":"Elles ne se réveillent pas à sept heures.","negativeEn":"They do not wake up at seven.","question":"Est-ce qu’elles se réveillent à sept heures ?"}
    ];

    const sEnerverRows = [
      {"pronoun":"je","form":"m’énerve","full":"je m’énerve","ipa":"/ʒə me.nɛʁv/","en":"I get annoyed because of the noise","example":"Je m’énerve à cause du bruit.","exampleEn":"I get annoyed because of the noise.","negative":"Je ne m’énerve pas à cause du bruit.","negativeEn":"I do not get annoyed because of the noise.","question":"Est-ce que je m’énerve à cause du bruit ?"},
      {"pronoun":"tu","form":"t’énerves","full":"tu t’énerves","ipa":"/ty te.nɛʁv/","en":"you get annoyed because of the noise","example":"Tu t’énerves à cause du bruit.","exampleEn":"You get annoyed because of the noise.","negative":"Tu ne t’énerves pas à cause du bruit.","negativeEn":"You do not get annoyed because of the noise.","question":"Est-ce que tu t’énerves à cause du bruit ?"},
      {"pronoun":"il","form":"s’énerve","full":"il s’énerve","ipa":"/il se.nɛʁv/","en":"he gets annoyed because of the noise","example":"Il s’énerve à cause du bruit.","exampleEn":"He gets annoyed because of the noise.","negative":"Il ne s’énerve pas à cause du bruit.","negativeEn":"He does not get annoyed because of the noise.","question":"Est-ce qu’il s’énerve à cause du bruit ?"},
      {"pronoun":"elle","form":"s’énerve","full":"elle s’énerve","ipa":"/ɛl se.nɛʁv/","en":"she gets annoyed because of the noise","example":"Elle s’énerve à cause du bruit.","exampleEn":"She gets annoyed because of the noise.","negative":"Elle ne s’énerve pas à cause du bruit.","negativeEn":"She does not get annoyed because of the noise.","question":"Est-ce qu’elle s’énerve à cause du bruit ?"},
      {"pronoun":"nous","form":"nous énervons","full":"nous nous énervons","ipa":"/nu nu.z‿e.nɛʁ.vɔ̃/","en":"we get annoyed because of the noise","example":"Nous nous énervons à cause du bruit.","exampleEn":"We get annoyed because of the noise.","negative":"Nous ne nous énervons pas à cause du bruit.","negativeEn":"We do not get annoyed because of the noise.","question":"Est-ce que nous nous énervons à cause du bruit ?"},
      {"pronoun":"vous","form":"vous énervez","full":"vous vous énervez","ipa":"/vu vu.z‿e.nɛʁ.ve/","en":"you get annoyed because of the noise","example":"Vous vous énervez à cause du bruit.","exampleEn":"You get annoyed because of the noise.","negative":"Vous ne vous énervez pas à cause du bruit.","negativeEn":"You do not get annoyed because of the noise.","question":"Est-ce que vous vous énervez à cause du bruit ?"},
      {"pronoun":"ils","form":"s’énervent","full":"ils s’énervent","ipa":"/il se.nɛʁv/","en":"they get annoyed because of the noise","example":"Ils s’énervent à cause du bruit.","exampleEn":"They get annoyed because of the noise.","negative":"Ils ne s’énervent pas à cause du bruit.","negativeEn":"They do not get annoyed because of the noise.","question":"Est-ce qu’ils s’énervent à cause du bruit ?"},
      {"pronoun":"elles","form":"s’énervent","full":"elles s’énervent","ipa":"/ɛl se.nɛʁv/","en":"they get annoyed because of the noise","example":"Elles s’énervent à cause du bruit.","exampleEn":"They get annoyed because of the noise.","negative":"Elles ne s’énervent pas à cause du bruit.","negativeEn":"They do not get annoyed because of the noise.","question":"Est-ce qu’elles s’énervent à cause du bruit ?"}
    ];

    const sAmuserRows = [
      {"pronoun":"je","form":"m’amuse","full":"je m’amuse","ipa":"/ʒə ma.myz/","en":"I have fun during the party","example":"Je m’amuse pendant la fête.","exampleEn":"I have fun during the party.","negative":"Je ne m’amuse pas pendant la fête.","negativeEn":"I do not have fun during the party.","question":"Est-ce que je m’amuse pendant la fête ?"},
      {"pronoun":"tu","form":"t’amuses","full":"tu t’amuses","ipa":"/ty ta.myz/","en":"you have fun during the party","example":"Tu t’amuses pendant la fête.","exampleEn":"You have fun during the party.","negative":"Tu ne t’amuses pas pendant la fête.","negativeEn":"You do not have fun during the party.","question":"Est-ce que tu t’amuses pendant la fête ?"},
      {"pronoun":"il","form":"s’amuse","full":"il s’amuse","ipa":"/il sa.myz/","en":"he has fun during the party","example":"Il s’amuse pendant la fête.","exampleEn":"He has fun during the party.","negative":"Il ne s’amuse pas pendant la fête.","negativeEn":"He does not have fun during the party.","question":"Est-ce qu’il s’amuse pendant la fête ?"},
      {"pronoun":"elle","form":"s’amuse","full":"elle s’amuse","ipa":"/ɛl sa.myz/","en":"she has fun during the party","example":"Elle s’amuse pendant la fête.","exampleEn":"She has fun during the party.","negative":"Elle ne s’amuse pas pendant la fête.","negativeEn":"She does not have fun during the party.","question":"Est-ce qu’elle s’amuse pendant la fête ?"},
      {"pronoun":"nous","form":"nous amusons","full":"nous nous amusons","ipa":"/nu nu.z‿a.my.zɔ̃/","en":"we have fun during the party","example":"Nous nous amusons pendant la fête.","exampleEn":"We have fun during the party.","negative":"Nous ne nous amusons pas pendant la fête.","negativeEn":"We do not have fun during the party.","question":"Est-ce que nous nous amusons pendant la fête ?"},
      {"pronoun":"vous","form":"vous amusez","full":"vous vous amusez","ipa":"/vu vu.z‿a.my.ze/","en":"you have fun during the party","example":"Vous vous amusez pendant la fête.","exampleEn":"You have fun during the party.","negative":"Vous ne vous amusez pas pendant la fête.","negativeEn":"You do not have fun during the party.","question":"Est-ce que vous vous amusez pendant la fête ?"},
      {"pronoun":"ils","form":"s’amusent","full":"ils s’amusent","ipa":"/il sa.myz/","en":"they have fun during the party","example":"Ils s’amusent pendant la fête.","exampleEn":"They have fun during the party.","negative":"Ils ne s’amusent pas pendant la fête.","negativeEn":"They do not have fun during the party.","question":"Est-ce qu’ils s’amusent pendant la fête ?"},
      {"pronoun":"elles","form":"s’amusent","full":"elles s’amusent","ipa":"/ɛl sa.myz/","en":"they have fun during the party","example":"Elles s’amusent pendant la fête.","exampleEn":"They have fun during the party.","negative":"Elles ne s’amusent pas pendant la fête.","negativeEn":"They do not have fun during the party.","question":"Est-ce qu’elles s’amusent pendant la fête ?"}
    ];

    const seDevelopperRows = [
      {"pronoun":"je","form":"me développe","full":"je me développe","ipa":"/ʒə mə de.və.lɔp/","en":"I develop through practice","example":"Je me développe grâce à la pratique.","exampleEn":"I develop through practice.","negative":"Je ne me développe pas grâce à la pratique.","negativeEn":"I do not develop through practice.","question":"Est-ce que je me développe grâce à la pratique ?"},
      {"pronoun":"tu","form":"te développes","full":"tu te développes","ipa":"/ty tə de.və.lɔp/","en":"you develop through practice","example":"Tu te développes grâce à la pratique.","exampleEn":"You develop through practice.","negative":"Tu ne te développes pas grâce à la pratique.","negativeEn":"You do not develop through practice.","question":"Est-ce que tu te développes grâce à la pratique ?"},
      {"pronoun":"il","form":"se développe","full":"il se développe","ipa":"/il sə de.və.lɔp/","en":"he develops through practice","example":"Il se développe grâce à la pratique.","exampleEn":"He develops through practice.","negative":"Il ne se développe pas grâce à la pratique.","negativeEn":"He does not develop through practice.","question":"Est-ce qu’il se développe grâce à la pratique ?"},
      {"pronoun":"elle","form":"se développe","full":"elle se développe","ipa":"/ɛl sə de.və.lɔp/","en":"she develops through practice","example":"Elle se développe grâce à la pratique.","exampleEn":"She develops through practice.","negative":"Elle ne se développe pas grâce à la pratique.","negativeEn":"She does not develop through practice.","question":"Est-ce qu’elle se développe grâce à la pratique ?"},
      {"pronoun":"nous","form":"nous développons","full":"nous nous développons","ipa":"/nu nu de.və.lɔ.pɔ̃/","en":"we develop through practice","example":"Nous nous développons grâce à la pratique.","exampleEn":"We develop through practice.","negative":"Nous ne nous développons pas grâce à la pratique.","negativeEn":"We do not develop through practice.","question":"Est-ce que nous nous développons grâce à la pratique ?"},
      {"pronoun":"vous","form":"vous développez","full":"vous vous développez","ipa":"/vu vu de.və.lɔ.pe/","en":"you develop through practice","example":"Vous vous développez grâce à la pratique.","exampleEn":"You develop through practice.","negative":"Vous ne vous développez pas grâce à la pratique.","negativeEn":"You do not develop through practice.","question":"Est-ce que vous vous développez grâce à la pratique ?"},
      {"pronoun":"ils","form":"se développent","full":"ils se développent","ipa":"/il sə de.və.lɔp/","en":"they develop through practice","example":"Ils se développent grâce à la pratique.","exampleEn":"They develop through practice.","negative":"Ils ne se développent pas grâce à la pratique.","negativeEn":"They do not develop through practice.","question":"Est-ce qu’ils se développent grâce à la pratique ?"},
      {"pronoun":"elles","form":"se développent","full":"elles se développent","ipa":"/ɛl sə de.və.lɔp/","en":"they develop through practice","example":"Elles se développent grâce à la pratique.","exampleEn":"They develop through practice.","negative":"Elles ne se développent pas grâce à la pratique.","negativeEn":"They do not develop through practice.","question":"Est-ce qu’elles se développent grâce à la pratique ?"}
    ];

    const baisserRows = [
      { pronoun: "je", form: "baisse", full: "je baisse", ipa: "/ʒə bɛs/", en: "I lower / turn down", example: "Je baisse le volume de la radio.", exampleEn: "I turn down the volume of the radio.", negative: "Je ne baisse pas le volume de la radio.", negativeEn: "I do not turn down the volume of the radio.", question: "Quel volume est-ce que je baisse ?" },
      { pronoun: "tu", form: "baisses", full: "tu baisses", ipa: "/ty bɛs/", en: "you lower / turn down", example: "Tu baisses les yeux.", exampleEn: "You lower your eyes.", negative: "Tu ne baisses pas les yeux.", negativeEn: "You do not lower your eyes.", question: "Baisses-tu les yeux ?" },
      { pronoun: "il", form: "baisse", full: "il baisse", ipa: "/il bɛs/", en: "he lowers / turns down", example: "Il baisse le prix du billet de cinq euros.", exampleEn: "He lowers the ticket price by five euros.", negative: "Il ne baisse pas le prix du billet de cinq euros.", negativeEn: "He does not lower the ticket price by five euros.", question: "De combien baisse-t-il le prix du billet ?" },
      { pronoun: "elle", form: "baisse", full: "elle baisse", ipa: "/ɛl bɛs/", en: "she lowers / turns down", example: "Elle baisse les stores avant de dormir.", exampleEn: "She lowers the blinds before going to sleep.", negative: "Elle ne baisse pas les stores avant de dormir.", negativeEn: "She does not lower the blinds before going to sleep.", question: "Quand baisse-t-elle les stores ?" },
      { pronoun: "nous", form: "baissons", full: "nous baissons", ipa: "/nu be.sɔ̃/", en: "we lower / turn down", example: "Nous baissons le chauffage la nuit.", exampleEn: "We turn down the heating at night.", negative: "Nous ne baissons pas le chauffage la nuit.", negativeEn: "We do not turn down the heating at night.", question: "Quand baissons-nous le chauffage ?" },
      { pronoun: "vous", form: "baissez", full: "vous baissez", ipa: "/vu be.se/", en: "you lower / turn down", example: "Vous baissez la tête pour passer sous la branche.", exampleEn: "You lower your head to pass under the branch.", negative: "Vous ne baissez pas la tête.", negativeEn: "You do not lower your head.", question: "Pourquoi baissez-vous la tête ?" },
      { pronoun: "ils", form: "baissent", full: "ils baissent", ipa: "/il bɛs/", en: "they lower / go down", example: "Ils baissent les bras devant la difficulté.", exampleEn: "They give up in the face of difficulty.", negative: "Ils ne baissent pas les bras devant la difficulté.", negativeEn: "They do not give up in the face of difficulty.", question: "Baissent-ils les bras devant la difficulté ?" },
      { pronoun: "elles", form: "baissent", full: "elles baissent", ipa: "/ɛl bɛs/", en: "they lower / go down", example: "Les températures ? Elles baissent en hiver.", exampleEn: "Temperatures? They fall in winter.", negative: "Les températures ? Elles ne baissent pas aujourd’hui.", negativeEn: "Temperatures? They are not falling today.", question: "Les températures baissent-elles en hiver ?" }
    ];

    const compterRows = [
      { pronoun: "je", form: "compte", full: "je compte", ipa: "/ʒə kɔ̃t/", en: "I count / plan", example: "Je compte les invités.", exampleEn: "I count the guests.", negative: "Je ne compte pas les invités.", negativeEn: "I do not count the guests.", question: "Qui est-ce que je compte ?" },
      { pronoun: "tu", form: "comptes", full: "tu comptes", ipa: "/ty kɔ̃t/", en: "you count / plan", example: "Tu comptes jusqu’à dix.", exampleEn: "You count to ten.", negative: "Tu ne comptes pas jusqu’à dix.", negativeEn: "You do not count to ten.", question: "Jusqu’à combien comptes-tu ?" },
      { pronoun: "il", form: "compte", full: "il compte", ipa: "/il kɔ̃t/", en: "he counts / plans", example: "Il compte sur ses amis.", exampleEn: "He relies on his friends.", negative: "Il ne compte pas sur ses amis.", negativeEn: "He does not rely on his friends.", question: "Sur qui compte-t-il ?" },
      { pronoun: "elle", form: "compte", full: "elle compte", ipa: "/ɛl kɔ̃t/", en: "she counts / plans", example: "Elle compte partir demain.", exampleEn: "She plans to leave tomorrow.", negative: "Elle ne compte pas partir demain.", negativeEn: "She does not plan to leave tomorrow.", question: "Quand compte-t-elle partir ?" },
      { pronoun: "nous", form: "comptons", full: "nous comptons", ipa: "/nu kɔ̃.tɔ̃/", en: "we count / plan", example: "Nous comptons les pièces dans la caisse.", exampleEn: "We count the coins in the till.", negative: "Nous ne comptons pas les pièces dans la caisse.", negativeEn: "We do not count the coins in the till.", question: "Que comptons-nous ?" },
      { pronoun: "vous", form: "comptez", full: "vous comptez", ipa: "/vu kɔ̃.te/", en: "you count / plan", example: "Vous comptez deux heures pour le trajet.", exampleEn: "You allow two hours for the journey.", negative: "Vous ne comptez pas deux heures pour le trajet.", negativeEn: "You do not allow two hours for the journey.", question: "Combien de temps comptez-vous pour le trajet ?" },
      { pronoun: "ils", form: "comptent", full: "ils comptent", ipa: "/il kɔ̃t/", en: "they count / plan", example: "Ils comptent les frais de livraison dans le total.", exampleEn: "They include the delivery charges in the total.", negative: "Ils ne comptent pas les frais de livraison dans le total.", negativeEn: "They do not include the delivery charges in the total.", question: "Quels frais comptent-ils dans le total ?" },
      { pronoun: "elles", form: "comptent", full: "elles comptent", ipa: "/ɛl kɔ̃t/", en: "they count / matter", example: "Elles comptent beaucoup pour leur famille.", exampleEn: "They mean a lot to their family.", negative: "Elles ne comptent pas pour lui.", negativeEn: "They do not matter to him.", question: "Pour qui comptent-elles ?" }
    ];

    const seConcentrerRows = [
      { pronoun: "je", form: "me concentre", full: "je me concentre", ipa: "/ʒə mə kɔ̃.sɑ̃tʁ/", en: "I concentrate / focus", example: "Je me concentre sur mon travail.", exampleEn: "I focus on my work.", negative: "Je ne me concentre pas sur mon travail.", negativeEn: "I do not focus on my work.", question: "Sur quoi est-ce que je me concentre ?" },
      { pronoun: "tu", form: "te concentres", full: "tu te concentres", ipa: "/ty tə kɔ̃.sɑ̃tʁ/", en: "you concentrate / focus", example: "Tu te concentres sur ta respiration.", exampleEn: "You focus on your breathing.", negative: "Tu ne te concentres pas sur ta respiration.", negativeEn: "You do not focus on your breathing.", question: "Te concentres-tu sur ta respiration ?" },
      { pronoun: "il", form: "se concentre", full: "il se concentre", ipa: "/il sə kɔ̃.sɑ̃tʁ/", en: "he concentrates / focuses", example: "Il se concentre avant de répondre.", exampleEn: "He concentrates before answering.", negative: "Il ne se concentre pas avant de répondre.", negativeEn: "He does not concentrate before answering.", question: "Quand se concentre-t-il ?" },
      { pronoun: "elle", form: "se concentre", full: "elle se concentre", ipa: "/ɛl sə kɔ̃.sɑ̃tʁ/", en: "she concentrates / focuses", example: "Elle se concentre sur un problème difficile.", exampleEn: "She concentrates on a difficult problem.", negative: "Elle ne se concentre pas sur ce problème.", negativeEn: "She does not concentrate on this problem.", question: "Sur quel problème se concentre-t-elle ?" },
      { pronoun: "nous", form: "nous concentrons", full: "nous nous concentrons", ipa: "/nu nu kɔ̃.sɑ̃.tʁɔ̃/", en: "we concentrate / focus", example: "Nous nous concentrons sur les points essentiels.", exampleEn: "We focus on the essential points.", negative: "Nous ne nous concentrons pas sur les points essentiels.", negativeEn: "We do not focus on the essential points.", question: "Sur quels points nous concentrons-nous ?" },
      { pronoun: "vous", form: "vous concentrez", full: "vous vous concentrez", ipa: "/vu vu kɔ̃.sɑ̃.tʁe/", en: "you concentrate / focus", example: "Vous vous concentrez sur la prononciation.", exampleEn: "You focus on pronunciation.", negative: "Vous ne vous concentrez pas sur la prononciation.", negativeEn: "You do not focus on pronunciation.", question: "Vous concentrez-vous sur la prononciation ?" },
      { pronoun: "ils", form: "se concentrent", full: "ils se concentrent", ipa: "/il sə kɔ̃.sɑ̃tʁ/", en: "they concentrate / focus", example: "Ils se concentrent pour terminer le projet.", exampleEn: "They concentrate in order to finish the project.", negative: "Ils ne se concentrent pas sur le projet.", negativeEn: "They do not focus on the project.", question: "Pourquoi se concentrent-ils ?" },
      { pronoun: "elles", form: "se concentrent", full: "elles se concentrent", ipa: "/ɛl sə kɔ̃.sɑ̃tʁ/", en: "they concentrate / focus", example: "Elles se concentrent sur les consignes.", exampleEn: "They focus on the instructions.", negative: "Elles ne se concentrent pas sur les consignes.", negativeEn: "They do not focus on the instructions.", question: "Sur quoi se concentrent-elles ?" }
    ];

    const reduireRows = [
      { pronoun: "je", form: "réduis", full: "je réduis", ipa: "/ʒə ʁe.dɥi/", en: "I reduce / cut down", example: "Je réduis mes dépenses.", exampleEn: "I reduce my spending.", negative: "Je ne réduis pas mes dépenses.", negativeEn: "I do not reduce my spending.", question: "Quelles dépenses est-ce que je réduis ?" },
      { pronoun: "tu", form: "réduis", full: "tu réduis", ipa: "/ty ʁe.dɥi/", en: "you reduce / cut down", example: "Tu réduis le volume de la radio.", exampleEn: "You turn down the volume of the radio.", negative: "Tu ne réduis pas le volume de la radio.", negativeEn: "You do not turn down the volume of the radio.", question: "Réduis-tu le volume de la radio ?" },
      { pronoun: "il", form: "réduit", full: "il réduit", ipa: "/il ʁe.dɥi/", en: "he reduces / cuts down", example: "Il réduit les prix de dix pour cent.", exampleEn: "He reduces the prices by ten percent.", negative: "Il ne réduit pas les prix de dix pour cent.", negativeEn: "He does not reduce the prices by ten percent.", question: "De combien réduit-il les prix ?" },
      { pronoun: "elle", form: "réduit", full: "elle réduit", ipa: "/ɛl ʁe.dɥi/", en: "she reduces / cuts down", example: "Elle réduit la sauce à feu doux.", exampleEn: "She reduces the sauce over low heat.", negative: "Elle ne réduit pas la sauce à feu doux.", negativeEn: "She does not reduce the sauce over low heat.", question: "Comment réduit-elle la sauce ?" },
      { pronoun: "nous", form: "réduisons", full: "nous réduisons", ipa: "/nu ʁe.dɥi.zɔ̃/", en: "we reduce / cut down", example: "Nous réduisons notre consommation d’énergie.", exampleEn: "We reduce our energy consumption.", negative: "Nous ne réduisons pas notre consommation d’énergie.", negativeEn: "We do not reduce our energy consumption.", question: "Que réduisons-nous ?" },
      { pronoun: "vous", form: "réduisez", full: "vous réduisez", ipa: "/vu ʁe.dɥi.ze/", en: "you reduce / cut down", example: "Vous réduisez le texte à cent mots.", exampleEn: "You shorten the text to one hundred words.", negative: "Vous ne réduisez pas le texte à cent mots.", negativeEn: "You do not shorten the text to one hundred words.", question: "À combien de mots réduisez-vous le texte ?" },
      { pronoun: "ils", form: "réduisent", full: "ils réduisent", ipa: "/il ʁe.dɥiz/", en: "they reduce / cut down", example: "Ils réduisent les déchets dans leur quartier.", exampleEn: "They reduce waste in their neighborhood.", negative: "Ils ne réduisent pas les déchets dans leur quartier.", negativeEn: "They do not reduce waste in their neighborhood.", question: "Où réduisent-ils les déchets ?" },
      { pronoun: "elles", form: "réduisent", full: "elles réduisent", ipa: "/ɛl ʁe.dɥiz/", en: "they reduce / cut down", example: "Elles réduisent le temps de trajet.", exampleEn: "They reduce the travel time.", negative: "Elles ne réduisent pas le temps de trajet.", negativeEn: "They do not reduce the travel time.", question: "Réduisent-elles le temps de trajet ?" }
    ];

    const conduireRows = [
      { pronoun: "je", form: "conduis", full: "je conduis", ipa: "/ʒə kɔ̃.dɥi/", en: "I drive / lead", example: "Je conduis une voiture électrique.", exampleEn: "I drive an electric car.", negative: "Je ne conduis pas de voiture électrique.", negativeEn: "I do not drive an electric car.", question: "Quelle voiture est-ce que je conduis ?" },
      { pronoun: "tu", form: "conduis", full: "tu conduis", ipa: "/ty kɔ̃.dɥi/", en: "you drive / lead", example: "Tu conduis tes enfants à l’école.", exampleEn: "You drive your children to school.", negative: "Tu ne conduis pas tes enfants à l’école.", negativeEn: "You do not drive your children to school.", question: "Où conduis-tu tes enfants ?" },
      { pronoun: "il", form: "conduit", full: "il conduit", ipa: "/il kɔ̃.dɥi/", en: "he drives / leads", example: "Il conduit un projet important.", exampleEn: "He leads an important project.", negative: "Il ne conduit pas de projet important.", negativeEn: "He does not lead an important project.", question: "Quel projet conduit-il ?" },
      { pronoun: "elle", form: "conduit", full: "elle conduit", ipa: "/ɛl kɔ̃.dɥi/", en: "she drives / leads", example: "Elle conduit prudemment sous la pluie.", exampleEn: "She drives carefully in the rain.", negative: "Elle ne conduit pas sous la pluie.", negativeEn: "She does not drive in the rain.", question: "Comment conduit-elle sous la pluie ?" },
      { pronoun: "nous", form: "conduisons", full: "nous conduisons", ipa: "/nu kɔ̃.dɥi.zɔ̃/", en: "we drive / lead", example: "Nous conduisons nos amis à la gare.", exampleEn: "We drive our friends to the station.", negative: "Nous ne conduisons pas nos amis à la gare.", negativeEn: "We do not drive our friends to the station.", question: "Qui conduisons-nous à la gare ?" },
      { pronoun: "vous", form: "conduisez", full: "vous conduisez", ipa: "/vu kɔ̃.dɥi.ze/", en: "you drive / lead", example: "Vous conduisez ce groupe au musée.", exampleEn: "You lead this group to the museum.", negative: "Vous ne conduisez pas ce groupe au musée.", negativeEn: "You do not lead this group to the museum.", question: "Quel groupe conduisez-vous au musée ?" },
      { pronoun: "ils", form: "conduisent", full: "ils conduisent", ipa: "/il kɔ̃.dɥiz/", en: "they drive / lead", example: "Ils conduisent les visiteurs vers la sortie.", exampleEn: "They lead the visitors toward the exit.", negative: "Ils ne conduisent pas les visiteurs vers la sortie.", negativeEn: "They do not lead the visitors toward the exit.", question: "Vers où conduisent-ils les visiteurs ?" },
      { pronoun: "elles", form: "conduisent", full: "elles conduisent", ipa: "/ɛl kɔ̃.dɥiz/", en: "they drive / lead", example: "Elles conduisent une enquête.", exampleEn: "They conduct an investigation.", negative: "Elles ne conduisent pas d’enquête.", negativeEn: "They do not conduct an investigation.", question: "Quelle enquête conduisent-elles ?" }
    ];

    const decrocherRows = [
      { pronoun: "je", form: "décroche", full: "je décroche", ipa: "/ʒə de.kʁɔʃ/", en: "I answer / take down / obtain", example: "Je décroche quand le téléphone sonne.", exampleEn: "I answer when the phone rings.", negative: "Je ne décroche pas quand le téléphone sonne.", negativeEn: "I do not answer when the phone rings.", question: "Quand est-ce que je décroche ?" },
      { pronoun: "tu", form: "décroches", full: "tu décroches", ipa: "/ty de.kʁɔʃ/", en: "you answer / take down / obtain", example: "Tu décroches le tableau du mur.", exampleEn: "You take the picture down from the wall.", negative: "Tu ne décroches pas le tableau du mur.", negativeEn: "You do not take the picture down from the wall.", question: "Quel tableau décroches-tu du mur ?" },
      { pronoun: "il", form: "décroche", full: "il décroche", ipa: "/il de.kʁɔʃ/", en: "he answers / takes down / obtains", example: "Il décroche un emploi après ses études.", exampleEn: "He lands a job after his studies.", negative: "Il ne décroche pas d’emploi après ses études.", negativeEn: "He does not land a job after his studies.", question: "Quel emploi décroche-t-il ?" },
      { pronoun: "elle", form: "décroche", full: "elle décroche", ipa: "/ɛl de.kʁɔʃ/", en: "she answers / takes down / obtains", example: "Elle décroche une médaille.", exampleEn: "She wins a medal.", negative: "Elle ne décroche pas de médaille.", negativeEn: "She does not win a medal.", question: "Quelle médaille décroche-t-elle ?" },
      { pronoun: "nous", form: "décrochons", full: "nous décrochons", ipa: "/nu de.kʁɔ.ʃɔ̃/", en: "we answer / take down / obtain", example: "Nous décrochons le téléphone dès qu’il sonne.", exampleEn: "We answer the phone as soon as it rings.", negative: "Nous ne décrochons pas le téléphone pendant la réunion.", negativeEn: "We do not answer the phone during the meeting.", question: "Quand décrochons-nous le téléphone ?" },
      { pronoun: "vous", form: "décrochez", full: "vous décrochez", ipa: "/vu de.kʁɔ.ʃe/", en: "you answer / take down / obtain", example: "Vous décrochez les rideaux pour les laver.", exampleEn: "You take down the curtains to wash them.", negative: "Vous ne décrochez pas les rideaux pour les laver.", negativeEn: "You do not take down the curtains to wash them.", question: "Pourquoi décrochez-vous les rideaux ?" },
      { pronoun: "ils", form: "décrochent", full: "ils décrochent", ipa: "/il de.kʁɔʃ/", en: "they answer / take down / lose focus", example: "Ils décrochent après une heure de cours.", exampleEn: "They lose focus after an hour of class.", negative: "Ils ne décrochent pas pendant le cours.", negativeEn: "They do not lose focus during class.", question: "Quand décrochent-ils pendant le cours ?" },
      { pronoun: "elles", form: "décrochent", full: "elles décrochent", ipa: "/ɛl de.kʁɔʃ/", en: "they answer / take down / obtain", example: "Elles décrochent un nouveau contrat.", exampleEn: "They land a new contract.", negative: "Elles ne décrochent pas de nouveau contrat.", negativeEn: "They do not land a new contract.", question: "Quel contrat décrochent-elles ?" }
    ];

    const raccrocherRows = [
      { pronoun: "je", form: "raccroche", full: "je raccroche", ipa: "/ʒə ʁa.kʁɔʃ/", en: "I hang up / hang back up", example: "Je raccroche après avoir dit au revoir.", exampleEn: "I hang up after saying goodbye.", negative: "Je ne raccroche pas avant de dire au revoir.", negativeEn: "I do not hang up before saying goodbye.", question: "Quand est-ce que je raccroche ?" },
      { pronoun: "tu", form: "raccroches", full: "tu raccroches", ipa: "/ty ʁa.kʁɔʃ/", en: "you hang up / hang back up", example: "Tu raccroches le tableau au mur.", exampleEn: "You hang the picture back on the wall.", negative: "Tu ne raccroches pas le tableau au mur.", negativeEn: "You do not hang the picture back on the wall.", question: "Où raccroches-tu le tableau ?" },
      { pronoun: "il", form: "raccroche", full: "il raccroche", ipa: "/il ʁa.kʁɔʃ/", en: "he hangs up / hangs back up", example: "Il raccroche le téléphone.", exampleEn: "He hangs up the phone.", negative: "Il ne raccroche pas le téléphone.", negativeEn: "He does not hang up the phone.", question: "Raccroche-t-il le téléphone ?" },
      { pronoun: "elle", form: "raccroche", full: "elle raccroche", ipa: "/ɛl ʁa.kʁɔʃ/", en: "she hangs up / hangs back up", example: "Elle raccroche sa veste au portemanteau.", exampleEn: "She hangs her jacket back on the coat rack.", negative: "Elle ne raccroche pas sa veste au portemanteau.", negativeEn: "She does not hang her jacket back on the coat rack.", question: "Où raccroche-t-elle sa veste ?" },
      { pronoun: "nous", form: "raccrochons", full: "nous raccrochons", ipa: "/nu ʁa.kʁɔ.ʃɔ̃/", en: "we hang up / hang back up", example: "Nous raccrochons après la conversation.", exampleEn: "We hang up after the conversation.", negative: "Nous ne raccrochons pas pendant que notre ami parle.", negativeEn: "We do not hang up while our friend is speaking.", question: "Quand raccrochons-nous ?" },
      { pronoun: "vous", form: "raccrochez", full: "vous raccrochez", ipa: "/vu ʁa.kʁɔ.ʃe/", en: "you hang up / hang back up", example: "Vous raccrochez les clés au crochet.", exampleEn: "You hang the keys back on the hook.", negative: "Vous ne raccrochez pas les clés au crochet.", negativeEn: "You do not hang the keys back on the hook.", question: "Où raccrochez-vous les clés ?" },
      { pronoun: "ils", form: "raccrochent", full: "ils raccrochent", ipa: "/il ʁa.kʁɔʃ/", en: "they hang up / hang back up", example: "Ils raccrochent les décorations après les travaux.", exampleEn: "They hang the decorations back up after the renovation.", negative: "Ils ne raccrochent pas les décorations après les travaux.", negativeEn: "They do not hang the decorations back up after the renovation.", question: "Quand raccrochent-ils les décorations ?" },
      { pronoun: "elles", form: "raccrochent", full: "elles raccrochent", ipa: "/ɛl ʁa.kʁɔʃ/", en: "they hang up / hang back up", example: "Elles raccrochent sans laisser de message.", exampleEn: "They hang up without leaving a message.", negative: "Elles ne raccrochent pas sans laisser de message.", negativeEn: "They do not hang up without leaving a message.", question: "Raccrochent-elles sans laisser de message ?" }
    ];

    const sArreterRows = [
      { pronoun: "je", form: "m’arrête", full: "je m’arrête", ipa: "/ʒə ma.ʁɛt/", en: "I stop / pause", example: "Je m’arrête au feu rouge.", exampleEn: "I stop at the red light.", negative: "Je ne m’arrête pas au feu vert.", negativeEn: "I do not stop at the green light.", question: "Où est-ce que je m’arrête ?" },
      { pronoun: "tu", form: "t’arrêtes", full: "tu t’arrêtes", ipa: "/ty ta.ʁɛt/", en: "you stop / pause", example: "Tu t’arrêtes de parler pour écouter.", exampleEn: "You stop talking to listen.", negative: "Tu ne t’arrêtes pas de parler.", negativeEn: "You do not stop talking.", question: "Pourquoi t’arrêtes-tu de parler ?" },
      { pronoun: "il", form: "s’arrête", full: "il s’arrête", ipa: "/il sa.ʁɛt/", en: "he / it stops", example: "Le train ? Il s’arrête à chaque gare.", exampleEn: "The train? It stops at every station.", negative: "Le train ? Il ne s’arrête pas à chaque gare.", negativeEn: "The train? It does not stop at every station.", question: "Ce train s’arrête-t-il à chaque gare ?" },
      { pronoun: "elle", form: "s’arrête", full: "elle s’arrête", ipa: "/ɛl sa.ʁɛt/", en: "she stops / pauses", example: "Elle s’arrête pour reprendre son souffle.", exampleEn: "She stops to catch her breath.", negative: "Elle ne s’arrête pas pour reprendre son souffle.", negativeEn: "She does not stop to catch her breath.", question: "Pourquoi s’arrête-t-elle ?" },
      { pronoun: "nous", form: "nous arrêtons", full: "nous nous arrêtons", ipa: "/nu nu.z‿a.ʁɛ.tɔ̃/", en: "we stop / pause", example: "Nous nous arrêtons à la boulangerie.", exampleEn: "We stop at the bakery.", negative: "Nous ne nous arrêtons pas à la boulangerie.", negativeEn: "We do not stop at the bakery.", question: "Où nous arrêtons-nous ?" },
      { pronoun: "vous", form: "vous arrêtez", full: "vous vous arrêtez", ipa: "/vu vu.z‿a.ʁɛ.te/", en: "you stop / pause", example: "Vous vous arrêtez sur ce détail.", exampleEn: "You dwell on this detail.", negative: "Vous ne vous arrêtez pas sur ce détail.", negativeEn: "You do not dwell on this detail.", question: "Sur quel détail vous arrêtez-vous ?" },
      { pronoun: "ils", form: "s’arrêtent", full: "ils s’arrêtent", ipa: "/il sa.ʁɛt/", en: "they stop / pause", example: "Ils s’arrêtent de courir après dix minutes.", exampleEn: "They stop running after ten minutes.", negative: "Ils ne s’arrêtent pas de courir après dix minutes.", negativeEn: "They do not stop running after ten minutes.", question: "Quand s’arrêtent-ils de courir ?" },
      { pronoun: "elles", form: "s’arrêtent", full: "elles s’arrêtent", ipa: "/ɛl sa.ʁɛt/", en: "they stop / pause", example: "Elles s’arrêtent avant le passage piéton.", exampleEn: "They stop before the pedestrian crossing.", negative: "Elles ne s’arrêtent pas sur le passage piéton.", negativeEn: "They do not stop on the pedestrian crossing.", question: "Où s’arrêtent-elles ?" }
    ];

    const manquerRows = [
      { pronoun: "je", form: "manque", full: "je manque", ipa: "/ʒə mɑ̃k/", en: "I miss / lack; I am missed", example: "Je manque le train quand je pars trop tard.", exampleEn: "I miss the train when I leave too late.", negative: "Je ne manque pas le train quand je pars à l’heure.", negativeEn: "I do not miss the train when I leave on time.", question: "Quel train est-ce que je manque ?" },
      { pronoun: "tu", form: "manques", full: "tu manques", ipa: "/ty mɑ̃k/", en: "you miss / lack; you are missed", example: "Tu me manques quand tu es loin.", exampleEn: "I miss you when you are far away.", negative: "Tu ne me manques pas quand nous nous voyons chaque jour.", negativeEn: "I do not miss you when we see each other every day.", question: "Est-ce que tu me manques quand tu es loin ?" },
      { pronoun: "il", form: "manque", full: "il manque", ipa: "/il mɑ̃k/", en: "he / it misses or lacks; is missing", example: "Il manque de patience avec les enfants.", exampleEn: "He lacks patience with the children.", negative: "Il ne manque pas de patience avec les enfants.", negativeEn: "He does not lack patience with the children.", question: "De quoi manque-t-il ?" },
      { pronoun: "elle", form: "manque", full: "elle manque", ipa: "/ɛl mɑ̃k/", en: "she misses / lacks; she is missed", example: "Elle manque à sa parole.", exampleEn: "She breaks her word.", negative: "Elle ne manque pas à sa parole.", negativeEn: "She does not break her word.", question: "Manque-t-elle à sa parole ?" },
      { pronoun: "nous", form: "manquons", full: "nous manquons", ipa: "/nu mɑ̃.kɔ̃/", en: "we miss / lack; we are missed", example: "Nous manquons d’eau pendant le trajet.", exampleEn: "We are short of water during the journey.", negative: "Nous ne manquons pas d’eau pendant le trajet.", negativeEn: "We are not short of water during the journey.", question: "De quoi manquons-nous pendant le trajet ?" },
      { pronoun: "vous", form: "manquez", full: "vous manquez", ipa: "/vu mɑ̃.ke/", en: "you miss / lack; you are missed", example: "Vous manquez une occasion de pratiquer le français.", exampleEn: "You miss an opportunity to practice French.", negative: "Vous ne manquez aucune occasion de pratiquer le français.", negativeEn: "You miss no opportunity to practice French.", question: "Quelle occasion manquez-vous ?" },
      {
        pronoun: "ils", form: "manquent", full: "ils manquent", ipa: "/il mɑ̃k/", en: "they miss / lack; they are missed",
        examples: [
          { id: "default", fr: "Ils manquent la cible pendant l’entraînement.", en: "They miss the target during practice.", negative: "Ils ne manquent pas la cible pendant l’entraînement.", negativeEn: "They do not miss the target during practice.", question: "Manquent-ils la cible pendant l’entraînement ?" },
          { id: "unsuccessful-result", fr: "Ils manquent leurs photos quand la lumière est mauvaise.", en: "Their photos turn out badly when the light is poor.", negative: "Ils ne manquent pas leurs photos quand la lumière est bonne.", negativeEn: "Their photos do not turn out badly when the light is good.", question: "Pourquoi manquent-ils leurs photos ?" }
        ]
      },
      { pronoun: "elles", form: "manquent", full: "elles manquent", ipa: "/ɛl mɑ̃k/", en: "they miss / lack; they are missed", example: "Elles manquent souvent le début du cours.", exampleEn: "They often miss the beginning of class.", negative: "Elles ne manquent jamais le début du cours.", negativeEn: "They never miss the beginning of class.", question: "Quelle partie du cours manquent-elles ?" }
    ];

    const adapterRows = [
      { pronoun: "j’", form: "adapte", full: "j’adapte", ipa: "/ʒa.dapt/", en: "I adapt / adjust", example: "J’adapte mon discours au public.", exampleEn: "I adapt my speech to the audience.", negative: "Je n’adapte pas mon discours au public.", negativeEn: "I do not adapt my speech to the audience.", question: "À quel public est-ce que j’adapte mon discours ?" },
      { pronoun: "tu", form: "adaptes", full: "tu adaptes", ipa: "/ty a.dapt/", en: "you adapt / adjust", example: "Tu adaptes la recette à tes goûts.", exampleEn: "You adapt the recipe to your tastes.", negative: "Tu n’adaptes pas la recette à tes goûts.", negativeEn: "You do not adapt the recipe to your tastes.", question: "Adaptes-tu la recette à tes goûts ?" },
      { pronoun: "il", form: "adapte", full: "il adapte", ipa: "/il a.dapt/", en: "he adapts / adjusts", example: "Il adapte un roman pour le cinéma.", exampleEn: "He adapts a novel for the cinema.", negative: "Il n’adapte pas de roman pour le cinéma.", negativeEn: "He does not adapt a novel for the cinema.", question: "Quel roman adapte-t-il pour le cinéma ?" },
      { pronoun: "elle", form: "adapte", full: "elle adapte", ipa: "/ɛl a.dapt/", en: "she adapts / adjusts", example: "Elle adapte les exercices au niveau des élèves.", exampleEn: "She adapts the exercises to the students’ level.", negative: "Elle n’adapte pas les exercices au niveau des élèves.", negativeEn: "She does not adapt the exercises to the students’ level.", question: "À quel niveau adapte-t-elle les exercices ?" },
      { pronoun: "nous", form: "adaptons", full: "nous adaptons", ipa: "/nu.z‿a.dap.tɔ̃/", en: "we adapt / adjust", example: "Nous adaptons nos horaires aux besoins des clients.", exampleEn: "We adjust our hours to the customers’ needs.", negative: "Nous n’adaptons pas nos horaires aux besoins des clients.", negativeEn: "We do not adjust our hours to the customers’ needs.", question: "À quels besoins adaptons-nous nos horaires ?" },
      { pronoun: "vous", form: "adaptez", full: "vous adaptez", ipa: "/vu.z‿a.dap.te/", en: "you adapt / adjust", example: "Vous adaptez votre méthode à chaque élève.", exampleEn: "You adapt your method to each student.", negative: "Vous n’adaptez pas votre méthode à chaque élève.", negativeEn: "You do not adapt your method to each student.", question: "Adaptez-vous votre méthode à chaque élève ?" },
      { pronoun: "ils", form: "adaptent", full: "ils adaptent", ipa: "/il.z‿a.dapt/", en: "they adapt / adjust", example: "Ils adaptent le logiciel aux besoins de l’équipe.", exampleEn: "They adapt the software to the team’s needs.", negative: "Ils n’adaptent pas le logiciel aux besoins de l’équipe.", negativeEn: "They do not adapt the software to the team’s needs.", question: "Comment adaptent-ils le logiciel ?" },
      { pronoun: "elles", form: "adaptent", full: "elles adaptent", ipa: "/ɛl.z‿a.dapt/", en: "they adapt / adjust", example: "Elles adaptent les activités aux enfants.", exampleEn: "They adapt the activities to the children.", negative: "Elles n’adaptent pas les activités aux enfants.", negativeEn: "They do not adapt the activities to the children.", question: "Quelles activités adaptent-elles aux enfants ?" }
    ];

    const sAdapterRows = [
      { pronoun: "je", form: "m’adapte", full: "je m’adapte", ipa: "/ʒə ma.dapt/", en: "I adapt / adjust", example: "Je m’adapte à mon nouvel emploi.", exampleEn: "I adjust to my new job.", negative: "Je ne m’adapte pas à mon nouvel emploi.", negativeEn: "I do not adjust to my new job.", question: "À quoi est-ce que je m’adapte ?" },
      { pronoun: "tu", form: "t’adaptes", full: "tu t’adaptes", ipa: "/ty ta.dapt/", en: "you adapt / adjust", example: "Tu t’adaptes au rythme de la ville.", exampleEn: "You adjust to the pace of the city.", negative: "Tu ne t’adaptes pas au rythme de la ville.", negativeEn: "You do not adjust to the pace of the city.", question: "T’adaptes-tu au rythme de la ville ?" },
      { pronoun: "il", form: "s’adapte", full: "il s’adapte", ipa: "/il sa.dapt/", en: "he adapts / adjusts", example: "Il s’adapte aux changements.", exampleEn: "He adapts to changes.", negative: "Il ne s’adapte pas aux changements.", negativeEn: "He does not adapt to changes.", question: "Comment s’adapte-t-il aux changements ?" },
      { pronoun: "elle", form: "s’adapte", full: "elle s’adapte", ipa: "/ɛl sa.dapt/", en: "she adapts / adjusts", example: "Elle s’adapte à sa nouvelle équipe.", exampleEn: "She adjusts to her new team.", negative: "Elle ne s’adapte pas à sa nouvelle équipe.", negativeEn: "She does not adjust to her new team.", question: "S’adapte-t-elle à sa nouvelle équipe ?" },
      { pronoun: "nous", form: "nous adaptons", full: "nous nous adaptons", ipa: "/nu nu.z‿a.dap.tɔ̃/", en: "we adapt / adjust", example: "Nous nous adaptons à cette situation.", exampleEn: "We adapt to this situation.", negative: "Nous ne nous adaptons pas à cette situation.", negativeEn: "We do not adapt to this situation.", question: "À quelle situation nous adaptons-nous ?" },
      { pronoun: "vous", form: "vous adaptez", full: "vous vous adaptez", ipa: "/vu vu.z‿a.dap.te/", en: "you adapt / adjust", example: "Vous vous adaptez aux nouvelles règles.", exampleEn: "You adjust to the new rules.", negative: "Vous ne vous adaptez pas aux nouvelles règles.", negativeEn: "You do not adjust to the new rules.", question: "Vous adaptez-vous aux nouvelles règles ?" },
      { pronoun: "ils", form: "s’adaptent", full: "ils s’adaptent", ipa: "/il sa.dapt/", en: "they adapt / adjust", example: "Ils s’adaptent au climat.", exampleEn: "They adjust to the climate.", negative: "Ils ne s’adaptent pas au climat.", negativeEn: "They do not adjust to the climate.", question: "S’adaptent-ils au climat ?" },
      { pronoun: "elles", form: "s’adaptent", full: "elles s’adaptent", ipa: "/ɛl sa.dapt/", en: "they adapt / adjust", example: "Elles s’adaptent à leur nouvel environnement.", exampleEn: "They adjust to their new surroundings.", negative: "Elles ne s’adaptent pas à leur nouvel environnement.", negativeEn: "They do not adjust to their new surroundings.", question: "Comment s’adaptent-elles à leur nouvel environnement ?" }
    ];

    const dessinerRows = [
      { pronoun: "je", form: "dessine", full: "je dessine", ipa: "/ʒə de.sin/", en: "I draw", example: "Je dessine un paysage au crayon.", exampleEn: "I draw a landscape in pencil.", negative: "Je ne dessine pas de paysage au crayon.", negativeEn: "I do not draw a landscape in pencil.", question: "Qu’est-ce que je dessine au crayon ?" },
      { pronoun: "tu", form: "dessines", full: "tu dessines", ipa: "/ty de.sin/", en: "you draw", example: "Tu dessines ton chat.", exampleEn: "You draw your cat.", negative: "Tu ne dessines pas ton chat.", negativeEn: "You do not draw your cat.", question: "Dessines-tu ton chat ?" },
      { pronoun: "il", form: "dessine", full: "il dessine", ipa: "/il de.sin/", en: "he draws", example: "Il dessine à la plume.", exampleEn: "He draws in pen and ink.", negative: "Il ne dessine pas à la plume.", negativeEn: "He does not draw in pen and ink.", question: "Dessine-t-il à la plume ?" },
      { pronoun: "elle", form: "dessine", full: "elle dessine", ipa: "/ɛl de.sin/", en: "she draws", example: "Elle dessine un visage de mémoire.", exampleEn: "She draws a face from memory.", negative: "Elle ne dessine pas de visage de mémoire.", negativeEn: "She does not draw a face from memory.", question: "Que dessine-t-elle de mémoire ?" },
      { pronoun: "nous", form: "dessinons", full: "nous dessinons", ipa: "/nu de.si.nɔ̃/", en: "we draw", example: "Nous dessinons les plans de la maison.", exampleEn: "We draw the plans for the house.", negative: "Nous ne dessinons pas les plans de la maison.", negativeEn: "We do not draw the plans for the house.", question: "Quels plans dessinons-nous ?" },
      { pronoun: "vous", form: "dessinez", full: "vous dessinez", ipa: "/vu de.si.ne/", en: "you draw", example: "Vous dessinez dans votre carnet.", exampleEn: "You draw in your sketchbook.", negative: "Vous ne dessinez pas dans votre carnet.", negativeEn: "You do not draw in your sketchbook.", question: "Où dessinez-vous ?" },
      { pronoun: "ils", form: "dessinent", full: "ils dessinent", ipa: "/il de.sin/", en: "they draw", example: "Ils dessinent des animaux.", exampleEn: "They draw animals.", negative: "Ils ne dessinent pas d’animaux.", negativeEn: "They do not draw animals.", question: "Quels animaux dessinent-ils ?" },
      { pronoun: "elles", form: "dessinent", full: "elles dessinent", ipa: "/ɛl de.sin/", en: "they draw", example: "Elles dessinent au fusain.", exampleEn: "They draw in charcoal.", negative: "Elles ne dessinent pas au fusain.", negativeEn: "They do not draw in charcoal.", question: "Dessinent-elles au fusain ?" }
    ];

    const paraitreRows = [
      { pronoun: "je", form: "parais", full: "je parais", ipa: "/ʒə pa.ʁɛ/", en: "I seem / appear", example: "Je parais plus jeune que mon âge.", exampleEn: "I look younger than my age.", negative: "Je ne parais pas plus jeune que mon âge.", negativeEn: "I do not look younger than my age.", question: "Est-ce que je parais plus jeune que mon âge ?" },
      { pronoun: "tu", form: "parais", full: "tu parais", ipa: "/ty pa.ʁɛ/", en: "you seem / appear", example: "Tu parais en forme aujourd’hui.", exampleEn: "You look well today.", negative: "Tu ne parais pas en forme aujourd’hui.", negativeEn: "You do not look well today.", question: "Parais-tu en forme aujourd’hui ?" },
      { pronoun: "il", form: "paraît", full: "il paraît", ipa: "/il pa.ʁɛ/", en: "he seems / appears", example: "Il paraît connaître le quartier.", exampleEn: "He seems to know the neighborhood.", negative: "Il ne paraît pas connaître le quartier.", negativeEn: "He does not seem to know the neighborhood.", question: "Paraît-il connaître le quartier ?" },
      { pronoun: "elle", form: "paraît", full: "elle paraît", ipa: "/ɛl pa.ʁɛ/", en: "she seems / appears", example: "Elle paraît sûre de sa réponse.", exampleEn: "She seems sure of her answer.", negative: "Elle ne paraît pas sûre de sa réponse.", negativeEn: "She does not seem sure of her answer.", question: "Paraît-elle sûre de sa réponse ?" },
      { pronoun: "nous", form: "paraissons", full: "nous paraissons", ipa: "/nu pa.ʁɛ.sɔ̃/", en: "we seem / appear", example: "Nous paraissons à l’écran pendant le générique.", exampleEn: "We appear on screen during the credits.", negative: "Nous ne paraissons pas à l’écran pendant le générique.", negativeEn: "We do not appear on screen during the credits.", question: "Quand paraissons-nous à l’écran ?" },
      { pronoun: "vous", form: "paraissez", full: "vous paraissez", ipa: "/vu pa.ʁɛ.se/", en: "you seem / appear", example: "Vous paraissez très calmes.", exampleEn: "You seem very calm.", negative: "Vous ne paraissez pas très calmes.", negativeEn: "You do not seem very calm.", question: "Paraissez-vous très calmes ?" },
      { pronoun: "ils", form: "paraissent", full: "ils paraissent", ipa: "/il pa.ʁɛs/", en: "they seem / appear", example: "Ils paraissent contents du résultat.", exampleEn: "They seem happy with the result.", negative: "Ils ne paraissent pas contents du résultat.", negativeEn: "They do not seem happy with the result.", question: "Paraissent-ils contents du résultat ?" },
      { pronoun: "elles", form: "paraissent", full: "elles paraissent", ipa: "/ɛl pa.ʁɛs/", en: "they seem / appear", example: "Elles paraissent avoir compris.", exampleEn: "They seem to have understood.", negative: "Elles ne paraissent pas avoir compris.", negativeEn: "They do not seem to have understood.", question: "Paraissent-elles avoir compris ?" }
    ];

    const plaireRows = [
      { pronoun: "je", form: "plais", full: "je plais", ipa: "/ʒə plɛ/", en: "I please / appeal to", example: "Je plais à ce public.", exampleEn: "This audience likes me.", negative: "Je ne plais pas à ce public.", negativeEn: "This audience does not like me.", question: "À quel public est-ce que je plais ?" },
      { pronoun: "tu", form: "plais", full: "tu plais", ipa: "/ty plɛ/", en: "you please / appeal to", example: "Tu plais à mes amis.", exampleEn: "My friends like you.", negative: "Tu ne plais pas à mes amis.", negativeEn: "My friends do not like you.", question: "Plais-tu à mes amis ?" },
      { pronoun: "il", form: "plaît", full: "il plaît", ipa: "/il plɛ/", en: "he / it pleases; appeals to", example: "Ce livre ? Il me plaît beaucoup.", exampleEn: "This book? I like it a lot.", negative: "Ce livre ? Il ne me plaît pas beaucoup.", negativeEn: "This book? I do not like it much.", question: "Ce livre te plaît-il ?" },
      { pronoun: "elle", form: "plaît", full: "elle plaît", ipa: "/ɛl plɛ/", en: "she / it pleases; appeals to", example: "Cette chanson ? Elle plaît aux enfants.", exampleEn: "This song? The children like it.", negative: "Cette chanson ? Elle ne plaît pas aux enfants.", negativeEn: "This song? The children do not like it.", question: "Cette chanson plaît-elle aux enfants ?" },
      { pronoun: "nous", form: "plaisons", full: "nous plaisons", ipa: "/nu plɛ.zɔ̃/", en: "we please / appeal to", example: "Nous plaisons au public.", exampleEn: "The audience likes us.", negative: "Nous ne plaisons pas au public.", negativeEn: "The audience does not like us.", question: "À qui plaisons-nous ?" },
      { pronoun: "vous", form: "plaisez", full: "vous plaisez", ipa: "/vu plɛ.ze/", en: "you please / appeal to", example: "Vous plaisez aux spectateurs.", exampleEn: "The spectators like you.", negative: "Vous ne plaisez pas aux spectateurs.", negativeEn: "The spectators do not like you.", question: "Plaisez-vous aux spectateurs ?" },
      { pronoun: "ils", form: "plaisent", full: "ils plaisent", ipa: "/il plɛz/", en: "they please / appeal to", example: "Ces romans ? Ils plaisent à ma sœur.", exampleEn: "These novels? My sister likes them.", negative: "Ces romans ? Ils ne plaisent pas à ma sœur.", negativeEn: "These novels? My sister does not like them.", question: "Ces romans plaisent-ils à ta sœur ?" },
      { pronoun: "elles", form: "plaisent", full: "elles plaisent", ipa: "/ɛl plɛz/", en: "they please / appeal to", example: "Ces couleurs ? Elles nous plaisent.", exampleEn: "These colors? We like them.", negative: "Ces couleurs ? Elles ne nous plaisent pas.", negativeEn: "These colors? We do not like them.", question: "Ces couleurs vous plaisent-elles ?" }
    ];

    const rireRows = [
      { pronoun: "je", form: "ris", full: "je ris", ipa: "/ʒə ʁi/", en: "I laugh", example: "Je ris de cette blague.", exampleEn: "I laugh at this joke.", negative: "Je ne ris pas de cette blague.", negativeEn: "I do not laugh at this joke.", question: "De quoi est-ce que je ris ?" },
      { pronoun: "tu", form: "ris", full: "tu ris", ipa: "/ty ʁi/", en: "you laugh", example: "Tu ris avec tes amis.", exampleEn: "You laugh with your friends.", negative: "Tu ne ris pas avec tes amis.", negativeEn: "You do not laugh with your friends.", question: "Avec qui ris-tu ?" },
      { pronoun: "il", form: "rit", full: "il rit", ipa: "/il ʁi/", en: "he laughs", example: "Il rit aux éclats.", exampleEn: "He laughs out loud.", negative: "Il ne rit pas aux éclats.", negativeEn: "He does not laugh out loud.", question: "Rit-il aux éclats ?" },
      { pronoun: "elle", form: "rit", full: "elle rit", ipa: "/ɛl ʁi/", en: "she laughs", example: "Elle rit en regardant cette comédie.", exampleEn: "She laughs while watching this comedy.", negative: "Elle ne rit pas en regardant cette comédie.", negativeEn: "She does not laugh while watching this comedy.", question: "Rit-elle en regardant cette comédie ?" },
      { pronoun: "nous", form: "rions", full: "nous rions", ipa: "/nu ʁi.jɔ̃/", en: "we laugh", example: "Nous rions de nos erreurs.", exampleEn: "We laugh at our mistakes.", negative: "Nous ne rions pas de nos erreurs.", negativeEn: "We do not laugh at our mistakes.", question: "De quoi rions-nous ?" },
      { pronoun: "vous", form: "riez", full: "vous riez", ipa: "/vu ʁi.je/", en: "you laugh", example: "Vous riez de bon cœur.", exampleEn: "You laugh heartily.", negative: "Vous ne riez pas de bon cœur.", negativeEn: "You do not laugh heartily.", question: "Riez-vous de bon cœur ?" },
      { pronoun: "ils", form: "rient", full: "ils rient", ipa: "/il ʁi/", en: "they laugh", example: "Ils rient ensemble pendant la pause.", exampleEn: "They laugh together during the break.", negative: "Ils ne rient pas ensemble pendant la pause.", negativeEn: "They do not laugh together during the break.", question: "Quand rient-ils ensemble ?" },
      { pronoun: "elles", form: "rient", full: "elles rient", ipa: "/ɛl ʁi/", en: "they laugh", example: "Elles rient sans se moquer de personne.", exampleEn: "They laugh without making fun of anyone.", negative: "Elles ne rient pas pendant la réunion.", negativeEn: "They do not laugh during the meeting.", question: "Rient-elles sans se moquer de personne ?" }
    ];

    const reagirRows = [
      { pronoun: "je", form: "réagis", full: "je réagis", ipa: "/ʒə ʁe.a.ʒi/", en: "I react / respond", example: "Je réagis à cette nouvelle.", exampleEn: "I react to this news.", negative: "Je ne réagis pas à cette nouvelle.", negativeEn: "I do not react to this news.", question: "Comment est-ce que je réagis à cette nouvelle ?" },
      { pronoun: "tu", form: "réagis", full: "tu réagis", ipa: "/ty ʁe.a.ʒi/", en: "you react / respond", example: "Tu réagis vite en cas de problème.", exampleEn: "You react quickly when there is a problem.", negative: "Tu ne réagis pas vite en cas de problème.", negativeEn: "You do not react quickly when there is a problem.", question: "Réagis-tu vite en cas de problème ?" },
      { pronoun: "il", form: "réagit", full: "il réagit", ipa: "/il ʁe.a.ʒi/", en: "he reacts / responds", example: "Il réagit calmement à la critique.", exampleEn: "He responds calmly to criticism.", negative: "Il ne réagit pas calmement à la critique.", negativeEn: "He does not respond calmly to criticism.", question: "Comment réagit-il à la critique ?" },
      { pronoun: "elle", form: "réagit", full: "elle réagit", ipa: "/ɛl ʁe.a.ʒi/", en: "she reacts / responds", example: "Elle réagit avec humour.", exampleEn: "She responds with humor.", negative: "Elle ne réagit pas avec humour.", negativeEn: "She does not respond with humor.", question: "Réagit-elle avec humour ?" },
      { pronoun: "nous", form: "réagissons", full: "nous réagissons", ipa: "/nu ʁe.a.ʒi.sɔ̃/", en: "we react / respond", example: "Nous réagissons contre cette injustice.", exampleEn: "We push back against this injustice.", negative: "Nous ne réagissons pas contre cette injustice.", negativeEn: "We do not push back against this injustice.", question: "Contre quoi réagissons-nous ?" },
      { pronoun: "vous", form: "réagissez", full: "vous réagissez", ipa: "/vu ʁe.a.ʒi.se/", en: "you react / respond", example: "Vous réagissez aux commentaires des clients.", exampleEn: "You respond to the customers’ comments.", negative: "Vous ne réagissez pas aux commentaires des clients.", negativeEn: "You do not respond to the customers’ comments.", question: "À quels commentaires réagissez-vous ?" },
      { pronoun: "ils", form: "réagissent", full: "ils réagissent", ipa: "/il ʁe.a.ʒis/", en: "they react / respond", example: "Ils réagissent bien au traitement.", exampleEn: "They respond well to the treatment.", negative: "Ils ne réagissent pas bien au traitement.", negativeEn: "They do not respond well to the treatment.", question: "Comment réagissent-ils au traitement ?" },
      { pronoun: "elles", form: "réagissent", full: "elles réagissent", ipa: "/ɛl ʁe.a.ʒis/", en: "they react / respond", example: "Elles réagissent immédiatement à l’alarme.", exampleEn: "They react immediately to the alarm.", negative: "Elles ne réagissent pas immédiatement à l’alarme.", negativeEn: "They do not react immediately to the alarm.", question: "Réagissent-elles immédiatement à l’alarme ?" }
    ];

    const accueillirRows = [
      { pronoun: "j’", form: "accueille", full: "j’accueille", ipa: "/ʒa.kœj/", en: "I welcome / receive", example: "J’accueille les visiteurs à l’entrée.", exampleEn: "I welcome the visitors at the entrance.", negative: "Je n’accueille pas les visiteurs à l’entrée.", negativeEn: "I do not welcome the visitors at the entrance.", question: "Où est-ce que j’accueille les visiteurs ?" },
      { pronoun: "tu", form: "accueilles", full: "tu accueilles", ipa: "/ty a.kœj/", en: "you welcome / receive", example: "Tu accueilles ta famille chez toi.", exampleEn: "You welcome your family into your home.", negative: "Tu n’accueilles pas ta famille chez toi.", negativeEn: "You do not welcome your family into your home.", question: "Accueilles-tu ta famille chez toi ?" },
      { pronoun: "il", form: "accueille", full: "il accueille", ipa: "/il a.kœj/", en: "he welcomes / receives", example: "Il accueille les clients avec le sourire.", exampleEn: "He welcomes the customers with a smile.", negative: "Il n’accueille pas les clients avec le sourire.", negativeEn: "He does not welcome the customers with a smile.", question: "Comment accueille-t-il les clients ?" },
      { pronoun: "elle", form: "accueille", full: "elle accueille", ipa: "/ɛl a.kœj/", en: "she welcomes / receives", example: "Elle accueille une nouvelle collègue.", exampleEn: "She welcomes a new colleague.", negative: "Elle n’accueille pas de nouvelle collègue.", negativeEn: "She does not welcome a new colleague.", question: "Accueille-t-elle une nouvelle collègue ?" },
      { pronoun: "nous", form: "accueillons", full: "nous accueillons", ipa: "/nu.z‿a.kœ.jɔ̃/", en: "we welcome / receive", example: "Nous accueillons nos invités à bras ouverts.", exampleEn: "We welcome our guests with open arms.", negative: "Nous n’accueillons pas nos invités à bras ouverts.", negativeEn: "We do not welcome our guests with open arms.", question: "Comment accueillons-nous nos invités ?" },
      { pronoun: "vous", form: "accueillez", full: "vous accueillez", ipa: "/vu.z‿a.kœ.je/", en: "you welcome / receive", example: "Vous accueillez les élèves chaque matin.", exampleEn: "You welcome the students every morning.", negative: "Vous n’accueillez pas les élèves chaque matin.", negativeEn: "You do not welcome the students every morning.", question: "Quand accueillez-vous les élèves ?" },
      { pronoun: "ils", form: "accueillent", full: "ils accueillent", ipa: "/il.z‿a.kœj/", en: "they welcome / receive", example: "Ils accueillent cette nouvelle avec joie.", exampleEn: "They welcome this news with joy.", negative: "Ils n’accueillent pas cette nouvelle avec joie.", negativeEn: "They do not welcome this news with joy.", question: "Comment accueillent-ils cette nouvelle ?" },
      { pronoun: "elles", form: "accueillent", full: "elles accueillent", ipa: "/ɛl.z‿a.kœj/", en: "they welcome / receive", example: "Elles accueillent les nouveaux voisins.", exampleEn: "They welcome the new neighbors.", negative: "Elles n’accueillent pas les nouveaux voisins.", negativeEn: "They do not welcome the new neighbors.", question: "Qui accueillent-elles ?" }
    ];

    const creerRows = [
      { pronoun: "je", form: "crée", full: "je crée", ipa: "/ʒə kʁe/", en: "I create", example: "Je crée un nouveau dossier.", exampleEn: "I create a new folder.", negative: "Je ne crée pas de nouveau dossier.", negativeEn: "I do not create a new folder.", question: "Quel dossier est-ce que je crée ?" },
      { pronoun: "tu", form: "crées", full: "tu crées", ipa: "/ty kʁe/", en: "you create", example: "Tu crées un compte.", exampleEn: "You create an account.", negative: "Tu ne crées pas de compte.", negativeEn: "You do not create an account.", question: "Crées-tu un compte ?" },
      { pronoun: "il", form: "crée", full: "il crée", ipa: "/il kʁe/", en: "he creates", example: "Il crée un personnage pour son roman.", exampleEn: "He creates a character for his novel.", negative: "Il ne crée pas de personnage pour son roman.", negativeEn: "He does not create a character for his novel.", question: "Quel personnage crée-t-il pour son roman ?" },
      { pronoun: "elle", form: "crée", full: "elle crée", ipa: "/ɛl kʁe/", en: "she creates", example: "Elle crée une entreprise.", exampleEn: "She starts a business.", negative: "Elle ne crée pas d’entreprise.", negativeEn: "She does not start a business.", question: "Crée-t-elle une entreprise ?" },
      { pronoun: "nous", form: "créons", full: "nous créons", ipa: "/nu kʁe.ɔ̃/", en: "we create", example: "Nous créons des exercices pour les élèves.", exampleEn: "We create exercises for the students.", negative: "Nous ne créons pas d’exercices pour les élèves.", negativeEn: "We do not create exercises for the students.", question: "Pour qui créons-nous des exercices ?" },
      { pronoun: "vous", form: "créez", full: "vous créez", ipa: "/vu kʁe.e/", en: "you create", example: "Vous créez un document.", exampleEn: "You create a document.", negative: "Vous ne créez pas de document.", negativeEn: "You do not create a document.", question: "Quel document créez-vous ?" },
      { pronoun: "ils", form: "créent", full: "ils créent", ipa: "/il kʁe/", en: "they create", example: "Ils créent des emplois.", exampleEn: "They create jobs.", negative: "Ils ne créent pas d’emplois.", negativeEn: "They do not create jobs.", question: "Combien d’emplois créent-ils ?" },
      { pronoun: "elles", form: "créent", full: "elles créent", ipa: "/ɛl kʁe/", en: "they create", example: "Elles créent des bijoux.", exampleEn: "They create jewelry.", negative: "Elles ne créent pas de bijoux.", negativeEn: "They do not create jewelry.", question: "Quels bijoux créent-elles ?" }
    ];

    const allumerRows = [
      { pronoun: "j’", form: "allume", full: "j’allume", ipa: "/ʒa.lym/", en: "I turn on / light", example: "J’allume la lumière.", exampleEn: "I turn on the light.", negative: "Je n’allume pas la lumière.", negativeEn: "I do not turn on the light.", question: "Quelle lumière est-ce que j’allume ?" },
      { pronoun: "tu", form: "allumes", full: "tu allumes", ipa: "/ty a.lym/", en: "you turn on / light", example: "Tu allumes une bougie.", exampleEn: "You light a candle.", negative: "Tu n’allumes pas de bougie.", negativeEn: "You do not light a candle.", question: "Allumes-tu une bougie ?" },
      { pronoun: "il", form: "allume", full: "il allume", ipa: "/il a.lym/", en: "he turns on / lights", example: "Il allume son ordinateur.", exampleEn: "He turns on his computer.", negative: "Il n’allume pas son ordinateur.", negativeEn: "He does not turn on his computer.", question: "Quel ordinateur allume-t-il ?" },
      { pronoun: "elle", form: "allume", full: "elle allume", ipa: "/ɛl a.lym/", en: "she turns on / lights", example: "Elle allume la lampe.", exampleEn: "She turns on the lamp.", negative: "Elle n’allume pas la lampe.", negativeEn: "She does not turn on the lamp.", question: "Allume-t-elle la lampe ?" },
      { pronoun: "nous", form: "allumons", full: "nous allumons", ipa: "/nu.z‿a.ly.mɔ̃/", en: "we turn on / light", example: "Nous allumons le chauffage.", exampleEn: "We turn on the heating.", negative: "Nous n’allumons pas le chauffage.", negativeEn: "We do not turn on the heating.", question: "Quand allumons-nous le chauffage ?" },
      { pronoun: "vous", form: "allumez", full: "vous allumez", ipa: "/vu.z‿a.ly.me/", en: "you turn on / light", example: "Vous allumez la télévision.", exampleEn: "You turn on the television.", negative: "Vous n’allumez pas la télévision.", negativeEn: "You do not turn on the television.", question: "Allumez-vous la télévision ?" },
      { pronoun: "ils", form: "allument", full: "ils allument", ipa: "/il.z‿a.lym/", en: "they turn on / light", example: "Ils allument les phares.", exampleEn: "They turn on the headlights.", negative: "Ils n’allument pas les phares.", negativeEn: "They do not turn on the headlights.", question: "Quels phares allument-ils ?" },
      { pronoun: "elles", form: "allument", full: "elles allument", ipa: "/ɛl.z‿a.lym/", en: "they turn on / light", example: "Elles allument la radio.", exampleEn: "They turn on the radio.", negative: "Elles n’allument pas la radio.", negativeEn: "They do not turn on the radio.", question: "Allument-elles la radio ?" }
    ];

    const aiderRows = [
      { pronoun: "j’", form: "aide", full: "j’aide", ipa: "/ʒɛd/", en: "I help", example: "J’aide Paul à porter sa valise.", exampleEn: "I help Paul carry his suitcase.", negative: "Je n’aide pas Paul à porter sa valise.", negativeEn: "I do not help Paul carry his suitcase.", question: "Qui est-ce que j’aide à porter sa valise ?" },
      { pronoun: "tu", form: "aides", full: "tu aides", ipa: "/ty ɛd/", en: "you help", example: "Tu aides ta sœur à faire ses devoirs.", exampleEn: "You help your sister do her homework.", negative: "Tu n’aides pas ta sœur à faire ses devoirs.", negativeEn: "You do not help your sister do her homework.", question: "Aides-tu ta sœur à faire ses devoirs ?" },
      { pronoun: "il", form: "aide", full: "il aide", ipa: "/il ɛd/", en: "he helps", example: "Il aide son voisin.", exampleEn: "He helps his neighbor.", negative: "Il n’aide pas son voisin.", negativeEn: "He does not help his neighbor.", question: "Qui aide-t-il ?" },
      { pronoun: "elle", form: "aide", full: "elle aide", ipa: "/ɛl ɛd/", en: "she helps", example: "Elle aide les enfants à lire.", exampleEn: "She helps the children read.", negative: "Elle n’aide pas les enfants à lire.", negativeEn: "She does not help the children read.", question: "Aide-t-elle les enfants à lire ?" },
      { pronoun: "nous", form: "aidons", full: "nous aidons", ipa: "/nu.z‿e.dɔ̃/", en: "we help", example: "Nous aidons nos amis à déménager.", exampleEn: "We help our friends move.", negative: "Nous n’aidons pas nos amis à déménager.", negativeEn: "We do not help our friends move.", question: "Qui aidons-nous à déménager ?" },
      { pronoun: "vous", form: "aidez", full: "vous aidez", ipa: "/vu.z‿e.de/", en: "you help", example: "Vous aidez les élèves à comprendre cette règle.", exampleEn: "You help the students understand this rule.", negative: "Vous n’aidez pas les élèves à comprendre cette règle.", negativeEn: "You do not help the students understand this rule.", question: "Quelle règle aidez-vous les élèves à comprendre ?" },
      { pronoun: "ils", form: "aident", full: "ils aident", ipa: "/il.z‿ɛd/", en: "they help", example: "Ils aident leurs parents dans le jardin.", exampleEn: "They help their parents in the garden.", negative: "Ils n’aident pas leurs parents dans le jardin.", negativeEn: "They do not help their parents in the garden.", question: "Où aident-ils leurs parents ?" },
      { pronoun: "elles", form: "aident", full: "elles aident", ipa: "/ɛl.z‿ɛd/", en: "they help", example: "Elles aident à préparer le repas.", exampleEn: "They help prepare the meal.", negative: "Elles n’aident pas à préparer le repas.", negativeEn: "They do not help prepare the meal.", question: "Aident-elles à préparer le repas ?" }
    ];

    const tuerRows = [
      { pronoun: "je", form: "tue", full: "je tue", ipa: "/ʒə ty/", en: "I kill", example: "Je tue le temps en attendant le train.", exampleEn: "I kill time while waiting for the train.", negative: "Je ne tue pas le temps en attendant le train.", negativeEn: "I do not kill time while waiting for the train.", question: "Comment est-ce que je tue le temps ?" },
      { pronoun: "tu", form: "tues", full: "tu tues", ipa: "/ty ty/", en: "you kill", example: "Tu tues cette plante en oubliant de l’arroser.", exampleEn: "You kill this plant by forgetting to water it.", negative: "Tu ne tues pas cette plante en oubliant de l’arroser.", negativeEn: "You do not kill this plant by forgetting to water it.", question: "Tues-tu cette plante en oubliant de l’arroser ?" },
      { pronoun: "il", form: "tue", full: "il tue", ipa: "/il ty/", en: "he kills", example: "Il tue le monstre dans le jeu.", exampleEn: "He kills the monster in the game.", negative: "Il ne tue pas le monstre dans le jeu.", negativeEn: "He does not kill the monster in the game.", question: "Quel monstre tue-t-il dans le jeu ?" },
      { pronoun: "elle", form: "tue", full: "elle tue", ipa: "/ɛl ty/", en: "she kills", example: "Elle tue un moustique.", exampleEn: "She kills a mosquito.", negative: "Elle ne tue pas de moustique.", negativeEn: "She does not kill a mosquito.", question: "Tue-t-elle un moustique ?" },
      { pronoun: "nous", form: "tuons", full: "nous tuons", ipa: "/nu tɥɔ̃/", en: "we kill", example: "Nous tuons le temps en jouant aux cartes.", exampleEn: "We kill time by playing cards.", negative: "Nous ne tuons pas le temps en jouant aux cartes.", negativeEn: "We do not kill time by playing cards.", question: "Comment tuons-nous le temps ?" },
      { pronoun: "vous", form: "tuez", full: "vous tuez", ipa: "/vu tɥe/", en: "you kill", example: "Vous tuez les bactéries avec ce produit.", exampleEn: "You kill bacteria with this product.", negative: "Vous ne tuez pas les bactéries avec ce produit.", negativeEn: "You do not kill bacteria with this product.", question: "Avec quel produit tuez-vous les bactéries ?" },
      { pronoun: "ils", form: "tuent", full: "ils tuent", ipa: "/il ty/", en: "they kill", example: "Ils tuent le suspense en racontant la fin.", exampleEn: "They kill the suspense by telling the ending.", negative: "Ils ne tuent pas le suspense en racontant la fin.", negativeEn: "They do not kill the suspense by telling the ending.", question: "Comment tuent-ils le suspense ?" },
      { pronoun: "elles", form: "tuent", full: "elles tuent", ipa: "/ɛl ty/", en: "they kill", example: "Elles tuent les mauvaises herbes dans le jardin.", exampleEn: "They kill the weeds in the garden.", negative: "Elles ne tuent pas les mauvaises herbes dans le jardin.", negativeEn: "They do not kill the weeds in the garden.", question: "Tuent-elles les mauvaises herbes dans le jardin ?" }
    ];

    const eviterRows = [
      { pronoun: "j’", form: "évite", full: "j’évite", ipa: "/ʒe.vit/", en: "I avoid", example: "J’évite de conduire la nuit.", exampleEn: "I avoid driving at night.", negative: "Je n’évite pas de conduire la nuit.", negativeEn: "I do not avoid driving at night.", question: "Qu’est-ce que j’évite de faire ?" },
      { pronoun: "tu", form: "évites", full: "tu évites", ipa: "/ty e.vit/", en: "you avoid", example: "Tu évites les embouteillages.", exampleEn: "You avoid traffic jams.", negative: "Tu n’évites pas les embouteillages.", negativeEn: "You do not avoid traffic jams.", question: "Évites-tu les embouteillages ?" },
      { pronoun: "il", form: "évite", full: "il évite", ipa: "/il e.vit/", en: "he avoids", example: "Il évite de parler trop vite.", exampleEn: "He avoids speaking too fast.", negative: "Il n’évite pas de parler trop vite.", negativeEn: "He does not avoid speaking too fast.", question: "Évite-t-il de parler trop vite ?" },
      { pronoun: "elle", form: "évite", full: "elle évite", ipa: "/ɛl e.vit/", en: "she avoids", example: "Elle évite de faire du bruit.", exampleEn: "She avoids making noise.", negative: "Elle n’évite pas de faire du bruit.", negativeEn: "She does not avoid making noise.", question: "Évite-t-elle de faire du bruit ?" },
      { pronoun: "nous", form: "évitons", full: "nous évitons", ipa: "/nu.z‿e.vi.tɔ̃/", en: "we avoid", example: "Nous évitons de faire les mêmes erreurs.", exampleEn: "We avoid making the same mistakes.", negative: "Nous n’évitons pas de faire les mêmes erreurs.", negativeEn: "We do not avoid making the same mistakes.", question: "Évitons-nous de faire les mêmes erreurs ?" },
      { pronoun: "vous", form: "évitez", full: "vous évitez", ipa: "/vu.z‿e.vi.te/", en: "you avoid", example: "Vous évitez ce quartier le soir.", exampleEn: "You avoid this neighborhood in the evening.", negative: "Vous n’évitez pas ce quartier le soir.", negativeEn: "You do not avoid this neighborhood in the evening.", question: "Quel quartier évitez-vous le soir ?" },
      { pronoun: "ils", form: "évitent", full: "ils évitent", ipa: "/il.z‿e.vit/", en: "they avoid", example: "Ils évitent de répondre tout de suite.", exampleEn: "They avoid answering right away.", negative: "Ils n’évitent pas de répondre tout de suite.", negativeEn: "They do not avoid answering right away.", question: "Évitent-ils de répondre tout de suite ?" },
      { pronoun: "elles", form: "évitent", full: "elles évitent", ipa: "/ɛl.z‿e.vit/", en: "they avoid", example: "Elles évitent les disputes.", exampleEn: "They avoid arguments.", negative: "Elles n’évitent pas les disputes.", negativeEn: "They do not avoid arguments.", question: "Qu’évitent-elles ?" }
    ];

    const permettreRows = [
      { pronoun: "je", form: "permets", full: "je permets", ipa: "/ʒə pɛʁ.mɛ/", en: "I allow / permit", example: "Je permets à Paul de sortir.", exampleEn: "I allow Paul to go out.", negative: "Je ne permets pas à Paul de sortir.", negativeEn: "I do not allow Paul to go out.", question: "À qui est-ce que je permets de sortir ?" },
      { pronoun: "tu", form: "permets", full: "tu permets", ipa: "/ty pɛʁ.mɛ/", en: "you allow / permit", example: "Tu permets aux enfants de jouer dehors.", exampleEn: "You allow the children to play outside.", negative: "Tu ne permets pas aux enfants de jouer dehors.", negativeEn: "You do not allow the children to play outside.", question: "Permets-tu aux enfants de jouer dehors ?" },
      { pronoun: "il", form: "permet", full: "il permet", ipa: "/il pɛʁ.mɛ/", en: "he allows / permits", example: "Il permet le stationnement devant sa maison.", exampleEn: "He allows parking in front of his house.", negative: "Il ne permet pas le stationnement devant sa maison.", negativeEn: "He does not allow parking in front of his house.", question: "Permet-il le stationnement devant sa maison ?" },
      { pronoun: "elle", form: "permet", full: "elle permet", ipa: "/ɛl pɛʁ.mɛ/", en: "she allows / permits", example: "Elle permet à sa fille de rentrer plus tard.", exampleEn: "She allows her daughter to come home later.", negative: "Elle ne permet pas à sa fille de rentrer plus tard.", negativeEn: "She does not allow her daughter to come home later.", question: "Que permet-elle à sa fille de faire ?" },
      { pronoun: "nous", form: "permettons", full: "nous permettons", ipa: "/nu pɛʁ.mɛ.tɔ̃/", en: "we allow / permit", example: "Nous permettons aux élèves d’utiliser un dictionnaire.", exampleEn: "We allow the students to use a dictionary.", negative: "Nous ne permettons pas aux élèves d’utiliser un dictionnaire.", negativeEn: "We do not allow the students to use a dictionary.", question: "Permettons-nous aux élèves d’utiliser un dictionnaire ?" },
      { pronoun: "vous", form: "permettez", full: "vous permettez", ipa: "/vu pɛʁ.mɛ.te/", en: "you allow / permit", example: "Vous permettez aux visiteurs de prendre des photos.", exampleEn: "You allow the visitors to take photos.", negative: "Vous ne permettez pas aux visiteurs de prendre des photos.", negativeEn: "You do not allow the visitors to take photos.", question: "Que permettez-vous aux visiteurs de faire ?" },
      { pronoun: "ils", form: "permettent", full: "ils permettent", ipa: "/il pɛʁ.mɛt/", en: "they allow / permit", example: "Ils permettent à leurs amis de rester.", exampleEn: "They allow their friends to stay.", negative: "Ils ne permettent pas à leurs amis de rester.", negativeEn: "They do not allow their friends to stay.", question: "À qui permettent-ils de rester ?" },
      { pronoun: "elles", form: "permettent", full: "elles permettent", ipa: "/ɛl pɛʁ.mɛt/", en: "they allow / permit", example: "Elles permettent une pause après l’exercice.", exampleEn: "They allow a break after the exercise.", negative: "Elles ne permettent pas de pause après l’exercice.", negativeEn: "They do not allow a break after the exercise.", question: "Permettent-elles une pause après l’exercice ?" }
    ];

    const recevoirRows = [
      { pronoun: "je", form: "reçois", full: "je reçois", ipa: "/ʒə ʁə.swa/", en: "I receive", example: "Je reçois une lettre de Marie.", exampleEn: "I receive a letter from Marie.", negative: "Je ne reçois pas de lettre de Marie.", negativeEn: "I do not receive a letter from Marie.", question: "De qui est-ce que je reçois une lettre ?" },
      { pronoun: "tu", form: "reçois", full: "tu reçois", ipa: "/ty ʁə.swa/", en: "you receive", example: "Tu reçois une invitation.", exampleEn: "You receive an invitation.", negative: "Tu ne reçois pas d’invitation.", negativeEn: "You do not receive an invitation.", question: "Reçois-tu une invitation ?" },
      { pronoun: "il", form: "reçoit", full: "il reçoit", ipa: "/il ʁə.swa/", en: "he receives", example: "Il reçoit un colis.", exampleEn: "He receives a package.", negative: "Il ne reçoit pas de colis.", negativeEn: "He does not receive a package.", question: "Reçoit-il un colis ?" },
      { pronoun: "elle", form: "reçoit", full: "elle reçoit", ipa: "/ɛl ʁə.swa/", en: "she receives / hosts", example: "Elle reçoit ses amis ce soir.", exampleEn: "She hosts her friends this evening.", negative: "Elle ne reçoit pas ses amis ce soir.", negativeEn: "She does not host her friends this evening.", question: "Qui reçoit-elle ce soir ?" },
      { pronoun: "nous", form: "recevons", full: "nous recevons", ipa: "/nu ʁə.sə.vɔ̃/", en: "we receive", example: "Nous recevons des nouvelles de nos amis.", exampleEn: "We receive news from our friends.", negative: "Nous ne recevons pas de nouvelles de nos amis.", negativeEn: "We do not receive news from our friends.", question: "De qui recevons-nous des nouvelles ?" },
      { pronoun: "vous", form: "recevez", full: "vous recevez", ipa: "/vu ʁə.sə.ve/", en: "you receive", example: "Vous recevez un message important.", exampleEn: "You receive an important message.", negative: "Vous ne recevez pas de message important.", negativeEn: "You do not receive an important message.", question: "Quel message recevez-vous ?" },
      { pronoun: "ils", form: "reçoivent", full: "ils reçoivent", ipa: "/il ʁə.swav/", en: "they receive", example: "Ils reçoivent des cadeaux.", exampleEn: "They receive gifts.", negative: "Ils ne reçoivent pas de cadeaux.", negativeEn: "They do not receive any gifts.", question: "Quels cadeaux reçoivent-ils ?" },
      { pronoun: "elles", form: "reçoivent", full: "elles reçoivent", ipa: "/ɛl ʁə.swav/", en: "they receive / welcome", example: "Elles reçoivent les clients au bureau.", exampleEn: "They welcome the clients at the office.", negative: "Elles ne reçoivent pas les clients au bureau.", negativeEn: "They do not welcome the clients at the office.", question: "Où reçoivent-elles les clients ?" }
    ];

    const completerRows = [
      { pronoun: "je", form: "complète", full: "je complète", ipa: "/ʒə kɔ̃.plɛt/", en: "I complete / supplement", example: "Je complète la série avec le dernier volume.", exampleEn: "I complete the series with the final volume.", negative: "Je ne complète pas la série avec le dernier volume.", negativeEn: "I do not complete the series with the final volume.", question: "Avec quel volume est-ce que je complète la série ?" },
      { pronoun: "tu", form: "complètes", full: "tu complètes", ipa: "/ty kɔ̃.plɛt/", en: "you complete / supplement", example: "Tu complètes cette phrase avec un mot.", exampleEn: "You complete this sentence with a word.", negative: "Tu ne complètes pas cette phrase avec un mot.", negativeEn: "You do not complete this sentence with a word.", question: "Complètes-tu cette phrase avec un mot ?" },
      { pronoun: "il", form: "complète", full: "il complète", ipa: "/il kɔ̃.plɛt/", en: "he completes / supplements", example: "Il complète sa collection.", exampleEn: "He completes his collection.", negative: "Il ne complète pas sa collection.", negativeEn: "He does not complete his collection.", question: "Quelle collection complète-t-il ?" },
      { pronoun: "elle", form: "complète", full: "elle complète", ipa: "/ɛl kɔ̃.plɛt/", en: "she completes / supplements", example: "Elle complète la liste avec les noms manquants.", exampleEn: "She adds the missing names to the list.", negative: "Elle ne complète pas la liste avec les noms manquants.", negativeEn: "She does not add the missing names to the list.", question: "Complète-t-elle la liste avec les noms manquants ?" },
      { pronoun: "nous", form: "complétons", full: "nous complétons", ipa: "/nu kɔ̃.ple.tɔ̃/", en: "we complete / supplement", example: "Nous complétons le dossier avec les pièces manquantes.", exampleEn: "We complete the file with the missing documents.", negative: "Nous ne complétons pas le dossier avec les pièces manquantes.", negativeEn: "We do not complete the file with the missing documents.", question: "Complétons-nous le dossier avec les pièces manquantes ?" },
      { pronoun: "vous", form: "complétez", full: "vous complétez", ipa: "/vu kɔ̃.ple.te/", en: "you complete / supplement", example: "Vous complétez le tableau avec les données manquantes.", exampleEn: "You complete the table with the missing data.", negative: "Vous ne complétez pas le tableau avec les données manquantes.", negativeEn: "You do not complete the table with the missing data.", question: "Quel tableau complétez-vous ?" },
      { pronoun: "ils", form: "complètent", full: "ils complètent", ipa: "/il kɔ̃.plɛt/", en: "they complete / supplement", example: "Ils complètent leur formation par un stage.", exampleEn: "They supplement their training with an internship.", negative: "Ils ne complètent pas leur formation par un stage.", negativeEn: "They do not supplement their training with an internship.", question: "Comment complètent-ils leur formation ?" },
      { pronoun: "elles", form: "complètent", full: "elles complètent", ipa: "/ɛl kɔ̃.plɛt/", en: "they complete / supplement", example: "Elles complètent le texte par une conclusion.", exampleEn: "They complete the text by adding a conclusion.", negative: "Elles ne complètent pas le texte par une conclusion.", negativeEn: "They do not complete the text by adding a conclusion.", question: "Complètent-elles le texte par une conclusion ?" }
    ];

    const reflechirRows = [
      { pronoun: "je", form: "réfléchis", full: "je réfléchis", ipa: "/ʒə ʁe.fle.ʃi/", en: "I think / reflect", example: "Je réfléchis à ce problème.", exampleEn: "I think about this problem.", negative: "Je ne réfléchis pas à ce problème.", negativeEn: "I do not think about this problem.", question: "À quoi est-ce que je réfléchis ?" },
      { pronoun: "tu", form: "réfléchis", full: "tu réfléchis", ipa: "/ty ʁe.fle.ʃi/", en: "you think / reflect", example: "Tu réfléchis avant de répondre.", exampleEn: "You think before answering.", negative: "Tu ne réfléchis pas avant de répondre.", negativeEn: "You do not think before answering.", question: "Réfléchis-tu avant de répondre ?" },
      { pronoun: "il", form: "réfléchit", full: "il réfléchit", ipa: "/il ʁe.fle.ʃi/", en: "he thinks / reflects", example: "Il réfléchit aux conséquences.", exampleEn: "He thinks about the consequences.", negative: "Il ne réfléchit pas aux conséquences.", negativeEn: "He does not think about the consequences.", question: "À quoi réfléchit-il ?" },
      { pronoun: "elle", form: "réfléchit", full: "elle réfléchit", ipa: "/ɛl ʁe.fle.ʃi/", en: "she thinks / reflects", example: "Elle réfléchit à son avenir.", exampleEn: "She thinks about her future.", negative: "Elle ne réfléchit pas à son avenir.", negativeEn: "She does not think about her future.", question: "Réfléchit-elle à son avenir ?" },
      { pronoun: "nous", form: "réfléchissons", full: "nous réfléchissons", ipa: "/nu ʁe.fle.ʃi.sɔ̃/", en: "we think / reflect", example: "Nous réfléchissons ensemble à une solution.", exampleEn: "We think about a solution together.", negative: "Nous ne réfléchissons pas ensemble à une solution.", negativeEn: "We do not think about a solution together.", question: "Réfléchissons-nous ensemble à une solution ?" },
      { pronoun: "vous", form: "réfléchissez", full: "vous réfléchissez", ipa: "/vu ʁe.fle.ʃi.se/", en: "you think / reflect", example: "Vous réfléchissez sur cette question.", exampleEn: "You reflect on this question.", negative: "Vous ne réfléchissez pas sur cette question.", negativeEn: "You do not reflect on this question.", question: "Sur quelle question réfléchissez-vous ?" },
      { pronoun: "ils", form: "réfléchissent", full: "ils réfléchissent", ipa: "/il ʁe.fle.ʃis/", en: "they think / reflect", example: "Ils réfléchissent avant d’agir.", exampleEn: "They think before acting.", negative: "Ils ne réfléchissent pas avant d’agir.", negativeEn: "They do not think before acting.", question: "Réfléchissent-ils avant d’agir ?" },
      { pronoun: "elles", form: "réfléchissent", full: "elles réfléchissent", ipa: "/ɛl ʁe.fle.ʃis/", en: "they think / reflect", example: "Elles réfléchissent à la proposition.", exampleEn: "They think about the proposal.", negative: "Elles ne réfléchissent pas à la proposition.", negativeEn: "They do not think about the proposal.", question: "À quelle proposition réfléchissent-elles ?" }
    ];

    const donnerRows = [
      { pronoun: "je", form: "donne", full: "je donne", ipa: "/ʒə dɔn/", en: "I give", example: "Je donne un livre à Marie.", exampleEn: "I give Marie a book.", negative: "Je ne donne pas de livre à Marie.", negativeEn: "I do not give Marie a book.", question: "À qui est-ce que je donne un livre ?" },
      { pronoun: "tu", form: "donnes", full: "tu donnes", ipa: "/ty dɔn/", en: "you give", example: "Tu donnes ton adresse à Paul.", exampleEn: "You give Paul your address.", negative: "Tu ne donnes pas ton adresse à Paul.", negativeEn: "You do not give Paul your address.", question: "Donnes-tu ton adresse à Paul ?" },
      { pronoun: "il", form: "donne", full: "il donne", ipa: "/il dɔn/", en: "he gives", example: "Il donne du pain aux oiseaux.", exampleEn: "He gives bread to the birds.", negative: "Il ne donne pas de pain aux oiseaux.", negativeEn: "He does not give bread to the birds.", question: "Que donne-t-il aux oiseaux ?" },
      { pronoun: "elle", form: "donne", full: "elle donne", ipa: "/ɛl dɔn/", en: "she gives", example: "Elle donne un cours de français.", exampleEn: "She teaches a French class.", negative: "Elle ne donne pas de cours de français.", negativeEn: "She does not teach a French class.", question: "Quel cours donne-t-elle ?" },
      { pronoun: "nous", form: "donnons", full: "nous donnons", ipa: "/nu dɔ.nɔ̃/", en: "we give", example: "Nous donnons des conseils aux enfants.", exampleEn: "We give advice to the children.", negative: "Nous ne donnons pas de conseils aux enfants.", negativeEn: "We do not give advice to the children.", question: "À qui donnons-nous des conseils ?" },
      { pronoun: "vous", form: "donnez", full: "vous donnez", ipa: "/vu dɔ.ne/", en: "you give", example: "Vous donnez votre avis.", exampleEn: "You give your opinion.", negative: "Vous ne donnez pas votre avis.", negativeEn: "You do not give your opinion.", question: "Donnez-vous votre avis ?" },
      { pronoun: "ils", form: "donnent", full: "ils donnent", ipa: "/il dɔn/", en: "they give", example: "Ils donnent leurs anciens vêtements à une association.", exampleEn: "They give their old clothes to a charity.", negative: "Ils ne donnent pas leurs anciens vêtements à une association.", negativeEn: "They do not give their old clothes to a charity.", question: "À qui donnent-ils leurs anciens vêtements ?" },
      { pronoun: "elles", form: "donnent", full: "elles donnent", ipa: "/ɛl dɔn/", en: "they give", example: "Elles donnent à manger au chat.", exampleEn: "They feed the cat.", negative: "Elles ne donnent pas à manger au chat.", negativeEn: "They do not feed the cat.", question: "Donnent-elles à manger au chat ?" }
    ];

    const perdreRows = [
      { pronoun: "je", form: "perds", full: "je perds", ipa: "/ʒə pɛʁ/", en: "I lose", example: "Je perds souvent mes clés.", exampleEn: "I often lose my keys.", negative: "Je ne perds pas souvent mes clés.", negativeEn: "I do not often lose my keys.", question: "Qu’est-ce que je perds souvent ?" },
      { pronoun: "tu", form: "perds", full: "tu perds", ipa: "/ty pɛʁ/", en: "you lose", example: "Tu perds ton portefeuille.", exampleEn: "You lose your wallet.", negative: "Tu ne perds pas ton portefeuille.", negativeEn: "You do not lose your wallet.", question: "Perds-tu ton portefeuille ?" },
      { pronoun: "il", form: "perd", full: "il perd", ipa: "/il pɛʁ/", en: "he loses", example: "Il perd le match.", exampleEn: "He loses the match.", negative: "Il ne perd pas le match.", negativeEn: "He does not lose the match.", question: "Perd-il le match ?" },
      { pronoun: "elle", form: "perd", full: "elle perd", ipa: "/ɛl pɛʁ/", en: "she loses", example: "Elle perd du temps dans les embouteillages.", exampleEn: "She loses time in traffic.", negative: "Elle ne perd pas de temps dans les embouteillages.", negativeEn: "She does not lose time in traffic.", question: "Où perd-elle du temps ?" },
      { pronoun: "nous", form: "perdons", full: "nous perdons", ipa: "/nu pɛʁ.dɔ̃/", en: "we lose", example: "Nous perdons notre chemin.", exampleEn: "We lose our way.", negative: "Nous ne perdons pas notre chemin.", negativeEn: "We do not lose our way.", question: "Perdons-nous notre chemin ?" },
      { pronoun: "vous", form: "perdez", full: "vous perdez", ipa: "/vu pɛʁ.de/", en: "you lose", example: "Vous perdez patience.", exampleEn: "You lose patience.", negative: "Vous ne perdez pas patience.", negativeEn: "You do not lose patience.", question: "Perdez-vous patience ?" },
      { pronoun: "ils", form: "perdent", full: "ils perdent", ipa: "/il pɛʁd/", en: "they lose", example: "Ils perdent des points.", exampleEn: "They lose points.", negative: "Ils ne perdent pas de points.", negativeEn: "They do not lose any points.", question: "Combien de points perdent-ils ?" },
      { pronoun: "elles", form: "perdent", full: "elles perdent", ipa: "/ɛl pɛʁd/", en: "they lose", example: "Elles perdent leurs billets.", exampleEn: "They lose their tickets.", negative: "Elles ne perdent pas leurs billets.", negativeEn: "They do not lose their tickets.", question: "Quels billets perdent-elles ?" }
    ];

    const bougerRows = [
      { pronoun: "je", form: "bouge", full: "je bouge", ipa: "/ʒə buʒ/", en: "I move", example: "Je bouge un peu chaque matin.", exampleEn: "I move around a little every morning.", negative: "Je ne bouge pas chaque matin.", negativeEn: "I do not move around every morning.", question: "Quand est-ce que je bouge un peu ?" },
      { pronoun: "tu", form: "bouges", full: "tu bouges", ipa: "/ty buʒ/", en: "you move", example: "Tu bouges les bras pendant l’exercice.", exampleEn: "You move your arms during the exercise.", negative: "Tu ne bouges pas les bras pendant l’exercice.", negativeEn: "You do not move your arms during the exercise.", question: "Bouges-tu les bras pendant l’exercice ?" },
      { pronoun: "il", form: "bouge", full: "il bouge", ipa: "/il buʒ/", en: "he moves", example: "Il bouge sur sa chaise.", exampleEn: "He fidgets in his chair.", negative: "Il ne bouge pas sur sa chaise.", negativeEn: "He does not fidget in his chair.", question: "Bouge-t-il sur sa chaise ?" },
      { pronoun: "elle", form: "bouge", full: "elle bouge", ipa: "/ɛl buʒ/", en: "she moves", example: "Elle bouge la tête.", exampleEn: "She moves her head.", negative: "Elle ne bouge pas la tête.", negativeEn: "She does not move her head.", question: "Que bouge-t-elle ?" },
      { pronoun: "nous", form: "bougeons", full: "nous bougeons", ipa: "/nu bu.ʒɔ̃/", en: "we move", example: "Nous bougeons un peu pendant la pause.", exampleEn: "We move around a little during the break.", negative: "Nous ne bougeons pas pendant la pause.", negativeEn: "We do not move during the break.", question: "Bougeons-nous pendant la pause ?" },
      { pronoun: "vous", form: "bougez", full: "vous bougez", ipa: "/vu bu.ʒe/", en: "you move", example: "Vous bougez trop vite.", exampleEn: "You move too fast.", negative: "Vous ne bougez pas trop vite.", negativeEn: "You do not move too fast.", question: "Bougez-vous trop vite ?" },
      { pronoun: "ils", form: "bougent", full: "ils bougent", ipa: "/il buʒ/", en: "they move", example: "Ils bougent les meubles.", exampleEn: "They move the furniture.", negative: "Ils ne bougent pas les meubles.", negativeEn: "They do not move the furniture.", question: "Quels meubles bougent-ils ?" },
      { pronoun: "elles", form: "bougent", full: "elles bougent", ipa: "/ɛl buʒ/", en: "they move", example: "Elles bougent au rythme de la musique.", exampleEn: "They move to the rhythm of the music.", negative: "Elles ne bougent pas au rythme de la musique.", negativeEn: "They do not move to the rhythm of the music.", question: "Bougent-elles au rythme de la musique ?" }
    ];

    const souhaiterRows = [
      { pronoun: "je", form: "souhaite", full: "je souhaite", ipa: "/ʒə swɛt/", en: "I wish / would like", example: "Je souhaite apprendre le français.", exampleEn: "I would like to learn French.", negative: "Je ne souhaite pas apprendre le français.", negativeEn: "I do not wish to learn French.", question: "Qu’est-ce que je souhaite apprendre ?" },
      { pronoun: "tu", form: "souhaites", full: "tu souhaites", ipa: "/ty swɛt/", en: "you wish / would like", example: "Tu souhaites bonne chance à Marie.", exampleEn: "You wish Marie good luck.", negative: "Tu ne souhaites pas bonne chance à Marie.", negativeEn: "You do not wish Marie good luck.", question: "À qui souhaites-tu bonne chance ?" },
      { pronoun: "il", form: "souhaite", full: "il souhaite", ipa: "/il swɛt/", en: "he wishes / would like", example: "Il souhaite partir tôt.", exampleEn: "He would like to leave early.", negative: "Il ne souhaite pas partir tôt.", negativeEn: "He does not wish to leave early.", question: "Souhaite-t-il partir tôt ?" },
      { pronoun: "elle", form: "souhaite", full: "elle souhaite", ipa: "/ɛl swɛt/", en: "she wishes / would like", example: "Elle souhaite bon voyage à Paul.", exampleEn: "She wishes Paul a good trip.", negative: "Elle ne souhaite pas bon voyage à Paul.", negativeEn: "She does not wish Paul a good trip.", question: "À qui souhaite-t-elle bon voyage ?" },
      { pronoun: "nous", form: "souhaitons", full: "nous souhaitons", ipa: "/nu swe.tɔ̃/", en: "we wish / would like", example: "Nous souhaitons la bienvenue aux invités.", exampleEn: "We welcome the guests.", negative: "Nous ne souhaitons pas la bienvenue aux invités.", negativeEn: "We do not welcome the guests.", question: "À qui souhaitons-nous la bienvenue ?" },
      { pronoun: "vous", form: "souhaitez", full: "vous souhaitez", ipa: "/vu swe.te/", en: "you wish / would like", example: "Vous souhaitez recevoir plus d’informations.", exampleEn: "You would like to receive more information.", negative: "Vous ne souhaitez pas recevoir plus d’informations.", negativeEn: "You do not wish to receive more information.", question: "Souhaitez-vous recevoir plus d’informations ?" },
      { pronoun: "ils", form: "souhaitent", full: "ils souhaitent", ipa: "/il swɛt/", en: "they wish / would like", example: "Ils souhaitent que tout se passe bien.", exampleEn: "They hope everything goes well.", negative: "Ils ne souhaitent pas que tout se passe bien.", negativeEn: "They do not wish for everything to go well.", question: "Que souhaitent-ils ?" },
      { pronoun: "elles", form: "souhaitent", full: "elles souhaitent", ipa: "/ɛl swɛt/", en: "they wish / would like", example: "Elles souhaitent beaucoup de bonheur à leurs amis.", exampleEn: "They wish their friends much happiness.", negative: "Elles ne souhaitent pas beaucoup de bonheur à leurs amis.", negativeEn: "They do not wish their friends much happiness.", question: "Que souhaitent-elles à leurs amis ?" }
    ];

    const seSouhaiterRows = [
      { pronoun: "je", form: "me souhaite", full: "je me souhaite", ipa: "/ʒə mə swɛt/", en: "I wish myself", example: "Je me souhaite bonne chance.", exampleEn: "I wish myself good luck.", negative: "Je ne me souhaite pas bonne chance.", negativeEn: "I do not wish myself good luck.", question: "Qu’est-ce que je me souhaite ?" },
      { pronoun: "tu", form: "te souhaites", full: "tu te souhaites", ipa: "/ty tə swɛt/", en: "you wish yourself", example: "Tu te souhaites bonne année.", exampleEn: "You wish yourself a happy New Year.", negative: "Tu ne te souhaites pas bonne année.", negativeEn: "You do not wish yourself a happy New Year.", question: "Te souhaites-tu bonne année ?" },
      { pronoun: "il", form: "se souhaite", full: "il se souhaite", ipa: "/il sə swɛt/", en: "he wishes himself", example: "Il se souhaite du succès.", exampleEn: "He wishes himself success.", negative: "Il ne se souhaite pas de succès.", negativeEn: "He does not wish himself success.", question: "Que se souhaite-t-il ?" },
      { pronoun: "elle", form: "se souhaite", full: "elle se souhaite", ipa: "/ɛl sə swɛt/", en: "she wishes herself", example: "Elle se souhaite de belles vacances.", exampleEn: "She wishes herself a lovely vacation.", negative: "Elle ne se souhaite pas de belles vacances.", negativeEn: "She does not wish herself a lovely vacation.", question: "Que se souhaite-t-elle ?" },
      { pronoun: "nous", form: "nous souhaitons", full: "nous nous souhaitons", ipa: "/nu nu swe.tɔ̃/", en: "we wish each other", example: "Nous nous souhaitons bonne chance avant le départ.", exampleEn: "We wish each other good luck before leaving.", negative: "Nous ne nous souhaitons pas bonne chance avant le départ.", negativeEn: "We do not wish each other good luck before leaving.", question: "Quand nous souhaitons-nous bonne chance ?" },
      { pronoun: "vous", form: "vous souhaitez", full: "vous vous souhaitez", ipa: "/vu vu swe.te/", en: "you wish each other / yourself", example: "Vous vous souhaitez bonne journée.", exampleEn: "You wish each other a good day.", negative: "Vous ne vous souhaitez pas bonne journée.", negativeEn: "You do not wish each other a good day.", question: "Vous souhaitez-vous bonne journée ?" },
      { pronoun: "ils", form: "se souhaitent", full: "ils se souhaitent", ipa: "/il sə swɛt/", en: "they wish each other", example: "Ils se souhaitent bonne nuit.", exampleEn: "They wish each other good night.", negative: "Ils ne se souhaitent pas bonne nuit.", negativeEn: "They do not wish each other good night.", question: "Se souhaitent-ils bonne nuit ?" },
      { pronoun: "elles", form: "se souhaitent", full: "elles se souhaitent", ipa: "/ɛl sə swɛt/", en: "they wish each other", example: "Elles se souhaitent bonne année.", exampleEn: "They wish each other a happy New Year.", negative: "Elles ne se souhaitent pas bonne année.", negativeEn: "They do not wish each other a happy New Year.", question: "Que se souhaitent-elles ?" }
    ];

    const grammarVerbConfigs = [
      { tab: "grammar", tableId: "etreTable", rows: etreRows },
      { tab: "grammar", tableId: "avoirTable", rows: avoirRows }
    ];

    const verbStudyGroups = [
      {
        key: "irregular",
        title: "Irregular Verbs",
        indexTitle: "Irregular",
        descriptionHtml: "These high-frequency verbs do not follow the regular present-tense patterns, so it helps to learn each full present-tense set."
      },
      {
        key: "modal",
        title: "Modal Verbs",
        indexTitle: "Modal",
        descriptionHtml: "Modal verbs usually pair with another infinitive to express obligation, ability, desire, permission, or intention: <strong>je dois partir</strong>, <strong>je peux venir</strong>, <strong>tu veux rester</strong>. They are irregular, but grouping them separately makes their sentence pattern easier to spot."
      },
      {
        key: "similar",
        title: "Similar Irregular Verbs",
        indexTitle: "Same pattern",
        descriptionHtml: "<strong>Dormir, partir, sortir, servir,</strong> and <strong>sentir</strong> share a useful pattern: singular forms drop part of the stem, while plural forms bring it back. Hear the final consonant return in <strong>dors /dɔʁ/ → dormons /dɔʁ.mɔ̃/</strong> and <strong>pars /paʁ/ → partons /paʁ.tɔ̃/</strong>."
      },
      {
        key: "regularEr",
        title: "Regular -er Verbs",
        indexTitle: "Regular -er",
        descriptionHtml: "These verbs follow <strong>-e, -es, -e, -ons, -ez, -ent</strong>. The je/tu/il/elle/ils/elles endings are normally silent and often sound alike; <strong>-ons</strong> and <strong>-ez</strong> are pronounced. Some verbs still change spelling to preserve a sound: <strong>nous mangeons</strong>, <strong>nous commençons</strong>, <strong>nous voyageons</strong>."
      },
      {
        key: "regularIr",
        title: "Regular -ir Verbs",
        indexTitle: "Regular -ir",
        descriptionHtml: "These verbs follow the <strong>finir</strong> pattern: <strong>-is, -is, -it, -issons, -issez, -issent</strong>. The singular endings are silent and sound alike; the plural forms pronounce the <strong>-iss-</strong> stem: <strong>finit /fi.ni/ → finissons /fi.ni.sɔ̃/ → finissent /fi.nis/</strong>. This differs from irregular <strong>-ir</strong> verbs like <strong>venir</strong>, <strong>tenir</strong>, <strong>dormir</strong>, and <strong>partir</strong>."
      },
      {
        key: "regularRe",
        title: "Regular -re Verbs",
        indexTitle: "Regular -re",
        descriptionHtml: "These verbs follow <strong>-s, -s, -, -ons, -ez, -ent</strong>. The singular forms <strong>j’attends / tu attends / il attend</strong> sound alike because their final consonants are silent. In <strong>ils attendent</strong>, however, the stem-final <strong>d</strong> is pronounced: singular <strong>/atɑ̃/</strong> versus plural <strong>/atɑ̃d/</strong>."
      },
      {
        key: "impersonal",
        title: "Verbes impersonnels",
        indexTitle: "Impersonal",
        descriptionHtml: "Most impersonal verbs keep the fixed subject <strong>il</strong>, which does not point to a person: <strong>il faut</strong>, <strong>il vaut mieux</strong>, <strong>il y a</strong>, <strong>il fait</strong>, <strong>il est</strong>, <strong>il pleut</strong>, and <strong>il s’agit de</strong>. Spoken French also uses the fixed expression <strong>ça fait</strong> for elapsed time and effects. Learn these patterns as chunks."
      },
      {
        key: "pronominal",
        title: "Le Verbe Pronominal",
        indexTitle: "Pronominal",
        descriptionHtml: "Pronominal verbs use a reflexive pronoun: <strong>me, te, se, nous, vous, se</strong>. In negation, the reflexive pronoun stays with the verb: <strong>Je ne me lave pas.</strong> Questions can use inversion or <strong>est-ce que</strong>: <strong>À quelle heure te lèves-tu ?</strong>"
      }
    ];

    const verbStudyItems = [
      {
        key: "inciter",
        group: "regularEr",
        label: "inciter",
        title: "Inciter — to encourage / prompt / incite",
        tag: "regular -er / à + action",
        descriptionHtml: "<strong>Inciter</strong> means to encourage, prompt, or urge. Use <strong>inciter quelqu’un à faire quelque chose</strong> or <strong>inciter quelqu’un à + noun</strong>, as in <strong>inciter les conducteurs à la prudence</strong>. The person is a direct object: <strong>Elle incite les élèves à lire</strong> → <strong>Elle les incite à lire.</strong> For serious or objectionable actions, English “incite” can be appropriate. The passé composé uses <strong>avoir + incité</strong>.",
        rows: inciterRows
      },
      {
        key: "realiser",
        group: "regularEr",
        label: "réaliser",
        title: "Réaliser — to carry out / direct / realize",
        tag: "regular -er",
        descriptionHtml: "<strong>Réaliser</strong> means to carry out or make something a reality, as in <strong>réaliser un projet</strong> or <strong>réaliser un rêve</strong>. In film, <strong>réaliser un documentaire</strong> means to direct it. <strong>Réaliser que</strong> means to realize that something is true. Another common way to express awareness is <strong>se rendre compte que</strong>. Use a direct object or a clause after réaliser. The passé composé uses <strong>avoir + réalisé</strong>.",
        rows: realiserRows
      },
      {
        key: "partager",
        group: "regularEr",
        label: "partager",
        title: "Partager — to share / divide",
        tag: "regular -er / -ger spelling",
        descriptionHtml: "<strong>Partager</strong> means to share with someone (<strong>partager un repas avec des amis</strong>), divide among people (<strong>partager le travail entre les équipes</strong>) or split into portions (<strong>partager un gâteau en quatre</strong>). <strong>Partager l’avis de quelqu’un</strong> means to agree with that person. Write <strong>nous partageons</strong> and <strong>en partageant</strong> with e to keep the soft g. Before i, write <strong>nous partagions</strong>. The passé composé uses <strong>avoir + partagé</strong>.",
        rows: partagerRows
      },
      {
        key: "affirmer",
        group: "regularEr",
        label: "affirmer",
        title: "Affirmer — to state firmly / assert / maintain",
        tag: "regular -er",
        descriptionHtml: "<strong>Affirmer</strong> means to state something firmly or maintain that it is true. Use <strong>affirmer que + clause</strong>, or follow the verb directly with an infinitive when the person making the claim also performed the action: <strong>Elle affirme avoir envoyé le dossier.</strong> With an addressee, say <strong>Elle affirme à ses collègues que le dossier est prêt.</strong> A direct noun can name what someone asserts: <strong>affirmer son indépendance</strong>. The passé composé uses <strong>avoir + affirmé</strong>.",
        rows: affirmerRows
      },
      {
        key: "exprimer",
        group: "regularEr",
        label: "exprimer",
        title: "Exprimer — to express / convey",
        tag: "regular -er",
        descriptionHtml: "<strong>Exprimer</strong> takes a direct object: <strong>exprimer son avis</strong> (express an opinion), <strong>exprimer sa joie</strong> (express joy). Add <strong>à</strong> for the person you address: <strong>J’exprime ma gratitude à mes collègues.</strong> Use <strong>s’exprimer</strong> to talk about expressing yourself or speaking up. The passé composé uses <strong>avoir + exprimé</strong>.",
        rows: exprimerRows
      },
      {
        key: "sExprimer",
        group: "pronominal",
        label: "s’exprimer",
        title: "S’exprimer — to express oneself / speak up",
        descriptionHtml: "<strong>S’exprimer</strong> means to express oneself or speak up. Use <strong>en + language</strong> (s’exprimer en français), <strong>sur + topic</strong> (s’exprimer sur le projet), or <strong>par + medium</strong> (s’exprimer par le dessin). <strong>À l’oral / à l’écrit</strong> specify spoken or written expression. The passé composé uses <strong>être</strong>: <strong>elles se sont exprimées</strong>.",
        rows: sExprimerRows
      },
      {
        key: "elire",
        group: "irregular",
        label: "élire",
        title: "Élire — to elect",
        tag: "like lire",
        descriptionHtml: "<strong>Élire</strong> means to elect by voting. The person is a direct object: <strong>élire une déléguée</strong>. To name the office, say <strong>élire Marie présidente</strong> or <strong>élire Marie à la présidence</strong>. It follows <strong>lire</strong>: <strong>j’élis, nous élisons, ils élisent</strong>, with <strong>avoir + élu</strong> in the passé composé.",
        rows: elireRows
      },
      {
        key: "inscrire",
        group: "irregular",
        label: "inscrire",
        title: "Inscrire — to write down / register / enroll",
        tag: "like écrire",
        descriptionHtml: "<strong>Inscrire</strong> means to write or enter something, or to register someone. Use <strong>inscrire son nom sur la liste</strong> or <strong>inscrire quelqu’un à un cours</strong>. To sign yourself up, use <strong>s’inscrire</strong>. It follows <strong>écrire</strong>: <strong>j’inscris, nous inscrivons, ils inscrivent</strong>. The passé composé uses <strong>avoir + inscrit</strong>.",
        rows: inscrireRows
      },
      {
        key: "sInscrire",
        group: "pronominal",
        label: "s’inscrire",
        title: "S’inscrire — to sign up / register / enroll",
        descriptionHtml: "<strong>S’inscrire à</strong> means to sign up for an activity or enroll in a course: <strong>Je m’inscris au cours du soir.</strong> Use <strong>sur</strong> with a list or website. In the figurative <strong>s’inscrire dans</strong>, something forms part of a broader plan or tradition. The passé composé uses <strong>être</strong> with agreement: <strong>elles se sont inscrites</strong>.",
        rows: sInscrireRows
      },
      {
        key: "fournir",
        group: "regularIr",
        label: "fournir",
        title: "Fournir — to supply / provide / submit",
        tag: "regular -ir",
        descriptionHtml: "<strong>Fournir</strong> means to supply or provide: <strong>fournir du matériel aux élèves</strong>, <strong>fournir un justificatif</strong>. In <strong>fournir quelque chose à quelqu’un</strong>, à marks the recipient. You can also put the recipient first as a direct object: <strong>fournir une école en matériel</strong>. <strong>Fournir un effort</strong> means to make an effort. It follows <strong>finir</strong>: <strong>nous fournissons</strong>, with <strong>avoir + fourni</strong>.",
        rows: fournirRows
      },
      {
        key: "evoquer",
        group: "regularEr",
        label: "évoquer",
        title: "Évoquer — to mention / recall / evoke",
        tag: "regular -er",
        descriptionHtml: "<strong>Évoquer</strong> can mean to mention or raise a subject (<strong>évoquer un problème</strong>), recall memories (<strong>évoquer son enfance</strong>), or bring an image or feeling to mind (<strong>Ce parfum m’évoque l’été.</strong>). The subject or memory is a direct object. In <strong>évoquer quelque chose à quelqu’un</strong>, <strong>à</strong> introduces the person reminded: <strong>Ce nom m’évoque des souvenirs.</strong> Do not automatically add de before the direct object or confuse évoquer with <strong>invoquer</strong>, to invoke or cite in support. It follows the regular -er pattern and uses <strong>avoir + évoqué</strong> in the passé composé.",
        rows: evoquerRows
      },
      {
        key: "remarquer",
        group: "regularEr",
        label: "remarquer",
        title: "Remarquer — to notice / observe / remark",
        tag: "regular -er",
        descriptionHtml: "<strong>Remarquer</strong> usually means to notice or observe: <strong>remarquer une erreur</strong>, <strong>remarquer que la porte est ouverte</strong>. It can also mean to remark or comment: <strong>Il remarque à voix basse que la salle est vide.</strong> Use a direct object or <strong>que + clause</strong>. To point something out to someone, use <strong>faire remarquer quelque chose à quelqu’un</strong>: <strong>Je fais remarquer cette erreur à Paul.</strong> Here à belongs to the faire remarquer construction; ordinary remarquer une erreur needs no preposition. It follows the regular -er pattern and uses <strong>avoir + remarqué</strong> in the passé composé.",
        rows: remarquerRows
      },
      {
        key: "destiner",
        group: "regularEr",
        label: "destiner",
        title: "Destiner — to intend / earmark / destine",
        tag: "regular -er / à + recipient or use",
        descriptionHtml: "<strong>Destiner</strong> means to intend or reserve something for a recipient or purpose: <strong>destiner ces livres aux enfants</strong>, <strong>destiner cet argent à l’achat d’un vélo</strong>. The thing intended is a direct object; use <strong>à</strong> for its recipient or use, including <strong>à + infinitive</strong>: <strong>destiner une salle à accueillir des visiteurs</strong>. The common passive <strong>être destiné à</strong> means to be intended for: <strong>Ce livre est destiné aux débutants.</strong> Destiner follows the regular -er pattern and uses <strong>avoir + destiné</strong> in the passé composé. Compare active <strong>nous avons destiné ces livres aux enfants</strong> with passive <strong>ces livres sont destinés aux enfants</strong>.",
        rows: destinerRows
      },
      {
        key: "empecher",
        group: "regularEr",
        label: "empêcher",
        title: "Empêcher — to prevent / stop from",
        tag: "regular -er / de + infinitive",
        descriptionHtml: "Use <strong>empêcher quelqu’un de + infinitive</strong> to prevent someone from doing something: <strong>J’empêche Paul de partir</strong> → <strong>Je l’empêche de partir.</strong> The person is a direct object, so use <strong>le / la / les</strong>, rather than lui / leur. With a noun, <strong>empêcher un accident</strong> means to prevent an accident. The person can remain unstated: <strong>Ce bruit empêche de dormir.</strong> In <strong>empêcher que + subjunctive</strong>, an optional <strong>ne</strong> can be expletive and does not mean not. This regular -er verb keeps <strong>ê</strong> throughout; its passé composé uses <strong>avoir + empêché</strong>.",
        rows: empecherRows
      },
      {
        key: "sEmpecher",
        group: "pronominal",
        label: "s’empêcher",
        title: "S’empêcher — to restrain oneself / stop oneself from",
        descriptionHtml: "Use <strong>s’empêcher de + infinitive</strong> for restraining yourself from doing something: <strong>Je m’empêche de rire.</strong> It is especially common in <strong>ne pas pouvoir s’empêcher de</strong>: <strong>Je ne peux pas m’empêcher de rire</strong> means “I can’t help laughing.” <strong>Je ne m’empêche pas de rire</strong> instead means “I don’t stop myself from laughing.” Compare <strong>empêcher quelqu’un de</strong> with <strong>s’empêcher de</strong>. The passé composé uses <strong>être</strong>, with agreement in this direct-reflexive use: <strong>elles se sont empêchées de rire</strong>. In <strong>elles n’ont pas pu s’empêcher de rire</strong>, it is pouvoir that is conjugated; s’empêcher stays infinitive.",
        rows: sEmpecherRows
      },
      {
        key: "emmener",
        group: "regularEr",
        label: "emmener",
        title: "Emmener — to take someone along / away",
        tag: "-er / e → è",
        descriptionHtml: "<strong>Emmener</strong> usually means to take a person or animal with you, emphasizing departure or accompanying them: <strong>J’emmène les enfants au parc.</strong> Compare <strong>emporter un sac</strong>, taking an object along. <strong>Amener</strong> emphasizes arrival at a destination or bringing someone to a person. These are viewpoint distinctions, and usage can overlap; mener verbs can also describe leading or moving a vehicle. Change e to <strong>è</strong> before silent present endings: <strong>j’emmène</strong>, <strong>ils emmènent</strong>, but <strong>nous emmenons</strong>, <strong>vous emmenez</strong>. The future and conditional keep <strong>emmèner-</strong>: <strong>j’emmènerai</strong>, <strong>j’emmènerais</strong>. Use <strong>avoir + emmené</strong> in the passé composé, despite the movement meaning.",
        rows: emmenerRows
      },
      {
        key: "emporter",
        group: "regularEr",
        label: "emporter",
        title: "Emporter — to take something along / away",
        tag: "regular -er",
        descriptionHtml: "<strong>Emporter</strong> usually means to carry an object away or take it with you when leaving: <strong>J’emporte un parapluie en partant.</strong> It emphasizes departure or taking something along. Compare <strong>apporter</strong>, bringing an object to a destination or recipient, and <strong>emmener</strong>, usually taking a person or animal along. The distinction depends on viewpoint rather than a simple translation of English bring or take. <strong>À emporter</strong> means takeaway / to go: <strong>un café à emporter</strong>. Emporter is regular: <strong>j’emporte</strong>, <strong>nous emportons</strong>, <strong>j’emporterai</strong>. The passé composé uses <strong>avoir + emporté</strong>.",
        rows: emporterRows
      },
      {
        key: "amener",
        group: "regularEr",
        label: "amener",
        title: "Amener — to bring someone / lead to",
        tag: "-er / e → è",
        descriptionHtml: "<strong>Amener</strong> usually means to bring a person or animal to a place or person: <strong>Tu amènes ton ami à notre fête.</strong> It emphasizes arrival. Compare <strong>apporter un dessert</strong>, bringing an object, with <strong>emmener quelqu’un</strong>, taking someone with you. Amener can also apply to something led, rolled, or moved to a destination, such as a vehicle; the people / objects distinction is a useful starting point rather than an absolute rule. Figuratively, <strong>amener quelqu’un à + infinitive</strong> means to lead someone to do something. Use <strong>j’amène</strong> but <strong>nous amenons</strong>; the future and conditional use <strong>amèner-</strong>: <strong>j’amènerai</strong>, <strong>j’amènerais</strong>. The past uses <strong>avoir + amené</strong>.",
        rows: amenerRows
      },
      {
        key: "apporter",
        group: "regularEr",
        label: "apporter",
        title: "Apporter — to bring something / provide",
        tag: "regular -er",
        descriptionHtml: "<strong>Apporter</strong> usually means to bring an object to a destination or recipient: <strong>J’apporte un dessert à votre fête.</strong> Compare <strong>emporter</strong>, taking an object away or along when leaving, and <strong>amener</strong>, usually bringing a person or animal. Figuratively, it means to provide or contribute: <strong>apporter une solution</strong>, <strong>apporter son aide à quelqu’un</strong>. The thing brought is a direct object; <strong>à</strong> introduces the recipient or destination. It is regular: <strong>j’apporte</strong>, <strong>nous apportons</strong>, <strong>j’apporterai</strong>. The passé composé uses <strong>avoir + apporté</strong>.",
        rows: apporterRows
      },
      {
        key: "decouvrir",
        group: "irregular",
        label: "découvrir",
        title: "Découvrir — to discover / find out / uncover",
        tag: "irregular -ir / ouvrir family",
        descriptionHtml: "<strong>Découvrir</strong> follows the ouvrir / offrir pattern with -er-like present endings: <strong>je découvre</strong>, <strong>tu découvres</strong>, <strong>nous découvrons</strong>. It means to discover or explore something, find out information, or uncover something covered: <strong>découvrir un pays</strong>, <strong>découvrir une erreur</strong>, <strong>découvrir un plat</strong>. The object follows directly. <strong>Découvrir que + clause</strong> means to find out that something is the case. <strong>Découvrir le pot aux roses</strong> means to uncover a secret. Use <strong>avoir + découvert</strong> in the passé composé; feminine agreement gives <strong>découverte</strong>. The future is <strong>je découvrirai</strong>, and the imperative is <strong>découvre</strong>, without -s.",
        rows: decouvrirRows
      },
      {"key":"seRencontrer","group":"pronominal","label":"se rencontrer","title":"se rencontrer — to meet each other","descriptionHtml":"<strong>se rencontrer</strong> means meet each other. Reciprocal meeting normally uses a plural subject: nous nous rencontrons. Singular reflexive forms such as je me rencontre are unusual and introspective; use je rencontre Paul for I meet Paul. Compare se voir, see each other, with se rencontrer, meet or first get acquainted. The passé composé uses <strong>être + rencontré</strong>. See the pronominal card for agreement examples.","rows":seRencontrerRows},
      {"key":"seDonner","group":"pronominal","label":"se donner","title":"se donner — to give oneself / each other","descriptionHtml":"<strong>se donner</strong> means give oneself / each other. This entry teaches se donner quelque chose: donner quelque chose à quelqu’un makes se indirect. Elles se sont donné des conseils has no subject agreement. A preceding direct object does agree: les idées qu’elles se sont données. The different se donner à une cause means devote oneself and can take subject agreement. The passé composé uses <strong>être + donné</strong>. See the pronominal card for agreement examples.","rows":seDonnerRows},
      {"key":"sOffrir","group":"pronominal","label":"s’offrir","title":"s’offrir — to treat oneself / give each other","descriptionHtml":"<strong>s’offrir</strong> means treat oneself / give each other. Offrir takes -er-like present endings: je m’offre, nous nous offrons. This entry teaches s’offrir quelque chose: se is indirect, so elles se sont offert des fleurs has no subject agreement. A preceding direct object agrees: les fleurs qu’elles se sont offertes. S’offrir à quelqu’un is a different construction. The passé composé uses <strong>être + offert</strong>. See the pronominal card for agreement examples.","rows":sOffrirRows},
      {"key":"seReveiller","group":"pronominal","label":"se réveiller","title":"se réveiller — to wake up","descriptionHtml":"<strong>se réveiller</strong> means wake up. Se réveiller means wake up; se lever means get up or leave the bed. Compare réveiller quelqu’un, wake someone, with se réveiller, wake up. Keep é and ill; nous nous réveillions and vous vous réveilliez retain the imperfect/subjunctive i. The passé composé uses <strong>être + réveillé</strong>. See the pronominal card for agreement examples.","rows":seReveillerRows},
      {"key":"sEnerver","group":"pronominal","label":"s’énerver","title":"s’énerver — to get annoyed / worked up","descriptionHtml":"<strong>s’énerver</strong> means get annoyed / worked up. Compare ce bruit m’énerve, this noise annoys me, with je m’énerve, I get worked up. Keep é. Ne t’énerve pas ! is a common reassuring command. Affirmative commands such as énerve-toi need a special context. The passé composé uses <strong>être + énervé</strong>. See the pronominal card for agreement examples.","rows":sEnerverRows},
      {"key":"sAmuser","group":"pronominal","label":"s’amuser","title":"s’amuser — to have fun / enjoy oneself","descriptionHtml":"<strong>s’amuser</strong> means have fun / enjoy oneself. Compare amuser quelqu’un, entertain someone, with s’amuser, have fun. Use s’amuser à + infinitive for an enjoyable activity and s’amuser de quelque chose for finding something amusing. Its opposite is s’ennuyer, be bored. The passé composé uses <strong>être + amusé</strong>. See the pronominal card for agreement examples.","rows":sAmuserRows},
      {"key":"seDevelopper","group":"pronominal","label":"se développer","title":"se développer — to develop / grow","descriptionHtml":"<strong>se développer</strong> means develop / grow. Se développer describes growth or development: une entreprise se développe, des compétences se développent. Compare développer une idée, develop an idea, with l’idée se développe, the idea develops. Keep é and both p letters. The passé composé uses <strong>être + développé</strong>. See the pronominal card for agreement examples.","rows":seDevelopperRows},
      {
        key: "baisser",
        group: "regularEr",
        label: "baisser",
        title: "Baisser — to lower / turn down / decrease",
        tag: "regular -er",
        descriptionHtml: "<strong>Baisser</strong> follows the regular -er pattern: <strong>je baisse</strong>, <strong>nous baissons</strong>. With a direct object, it means to lower or turn down something: <strong>baisser le volume</strong>, <strong>baisser les prix</strong>, <strong>baisser les yeux</strong>. Without an object, it means to fall or decrease: <strong>les températures baissent</strong>. Distinguish <strong>baisser de cinq euros</strong> (decrease by five euros) from <strong>baisser à dix euros</strong> (decrease to ten euros). <strong>Baisser les bras</strong> means to give up, especially in <strong>Ne baisse pas les bras !</strong> The passé composé uses <strong>avoir + baissé</strong>, including the intransitive meaning: <strong>les prix ont baissé</strong>.",
        rows: baisserRows
      },
      {
        key: "compter",
        group: "regularEr",
        label: "compter",
        title: "Compter — to count / rely on / intend / matter",
        tag: "regular -er / silent p",
        descriptionHtml: "<strong>Compter</strong> is regular: <strong>je compte</strong>, <strong>nous comptons</strong>. It means to count (<strong>compter les invités</strong>), allow or estimate an amount (<strong>compter deux heures</strong>), or include something in a total. <strong>Compter sur quelqu’un / quelque chose</strong> means to rely on someone or something: <strong>Je compte sur toi.</strong> For an intention, an infinitive follows directly: <strong>Je compte partir demain.</strong> <strong>Compter pour quelqu’un</strong> means to matter to someone: <strong>Tu comptes pour moi.</strong> It can stand alone: <strong>Chaque minute compte.</strong> The passé composé uses <strong>avoir + compté</strong>. The written p is silent in every form.",
        rows: compterRows
      },
      {
        key: "seConcentrer",
        group: "pronominal",
        label: "se concentrer",
        title: "Se concentrer — to concentrate / focus",
        descriptionHtml: "<strong>Se concentrer</strong> follows the regular -er pattern with a reflexive pronoun: <strong>je me concentre</strong>, <strong>nous nous concentrons</strong>. Use <strong>sur + topic / task</strong> to say what you focus on: <strong>se concentrer sur son travail</strong>, <strong>sur la prononciation</strong>. It can also stand alone: <strong>J’ai besoin de me concentrer.</strong> <strong>Pour + infinitive</strong> gives a purpose: <strong>se concentrer pour réussir</strong>. Compare <strong>concentrer son attention sur quelque chose</strong> with <strong>se concentrer sur quelque chose</strong>. The passé composé uses <strong>être</strong> with subject agreement: <strong>elle s’est concentrée</strong>, <strong>elles se sont concentrées</strong>. The imperative is <strong>concentre-toi</strong>; the negative is <strong>ne te concentre pas</strong>.",
        rows: seConcentrerRows
      },
      {
        key: "reduire",
        group: "irregular",
        label: "réduire",
        title: "Réduire — to reduce / cut down",
        tag: "irregular -uire",
        descriptionHtml: "<strong>Réduire</strong> follows the conduire pattern: <strong>je réduis</strong>, <strong>il réduit</strong>, <strong>nous réduisons</strong>, <strong>ils réduisent</strong>. It takes a direct object: <strong>réduire les dépenses</strong>. Distinguish <strong>réduire de dix pour cent</strong> (reduce by ten percent) from <strong>réduire à cent euros</strong> (reduce to one hundred euros). <strong>Réduire en poudre</strong> means to grind into powder. Use <strong>avoir + réduit</strong> in the passé composé; the feminine participle, when agreement applies, is <strong>réduite</strong>. The future is <strong>je réduirai</strong> and the imperative is <strong>réduis</strong>.",
        rows: reduireRows
      },
      {
        key: "conduire",
        group: "irregular",
        label: "conduire",
        title: "Conduire — to drive / lead / conduct",
        tag: "irregular -uire",
        descriptionHtml: "<strong>Conduire</strong> means to drive a vehicle, take someone somewhere, lead a group, or conduct an investigation. Compare <strong>je conduis</strong>, <strong>il conduit</strong>, <strong>nous conduisons</strong>, and <strong>ils conduisent</strong>. Use <strong>conduire quelqu’un à la gare</strong> for a destination. Figuratively, <strong>conduire quelqu’un à + infinitive</strong> means to lead someone to do something. The passé composé uses <strong>avoir + conduit</strong>; with agreement, the feminine is <strong>conduite</strong>. The future is <strong>je conduirai</strong>; the imperative keeps -s: <strong>conduis</strong>.",
        rows: conduireRows
      },
      {
        key: "decrocher",
        group: "regularEr",
        label: "décrocher",
        title: "Décrocher — to answer the phone / take down / land",
        tag: "regular -er",
        descriptionHtml: "<strong>Décrocher</strong> follows the regular -er pattern: <strong>je décroche</strong>, <strong>nous décrochons</strong>. It means to answer or pick up the phone (<strong>décrocher le téléphone</strong>, or simply <strong>décrocher</strong>), take down something hanging (<strong>décrocher un tableau du mur</strong>), or obtain something sought (<strong>décrocher un emploi / un contrat</strong>). Informally, <strong>décrocher pendant un cours</strong> means to lose focus. Compare <strong>raccrocher</strong> for hanging up the phone or hanging something back up. Use <strong>avoir + décroché</strong>; the imperative is <strong>décroche</strong>, without -s.",
        rows: decrocherRows
      },
      {
        key: "raccrocher",
        group: "regularEr",
        label: "raccrocher",
        title: "Raccrocher — to hang up / hang back up",
        tag: "regular -er",
        descriptionHtml: "<strong>Raccrocher</strong> means to end a phone call (<strong>raccrocher le téléphone</strong>, or simply <strong>raccrocher</strong>) or hang something back up (<strong>raccrocher un tableau au mur</strong>). It follows the regular -er pattern: <strong>je raccroche</strong>, <strong>nous raccrochons</strong>. Keep both written c letters. <strong>Raccrocher au nez de quelqu’un</strong> means to hang up on someone abruptly. Informally, it can also mean to retire or give up a career. Its opposite in phone use is <strong>décrocher</strong>. The passé composé uses <strong>avoir + raccroché</strong>; the imperative is <strong>raccroche</strong>.",
        rows: raccrocherRows
      },
      {
        key: "sArreter",
        group: "pronominal",
        label: "s’arrêter",
        title: "S’arrêter — to stop / pause",
        descriptionHtml: "<strong>S’arrêter</strong> describes stopping oneself or coming to a stop: <strong>je m’arrête</strong>, <strong>le train s’arrête</strong>. Compare <strong>arrêter la voiture</strong> (stop the car) with <strong>la voiture s’arrête</strong> (the car stops). Use <strong>s’arrêter de + infinitive</strong> for ceasing an activity, <strong>s’arrêter à + place</strong> for a stopping place, and <strong>s’arrêter pour + infinitive</strong> for the purpose of the pause. Contrast <strong>je m’arrête de parler</strong> (I stop talking) with <strong>je m’arrête pour parler</strong> (I stop to talk). Keep ê in every form. The passé composé uses <strong>être</strong> with subject agreement: <strong>elle s’est arrêtée</strong>. The imperative is <strong>arrête-toi</strong>; the negative is <strong>ne t’arrête pas</strong>.",
        rows: sArreterRows
      },
      {
        key: "manquer",
        group: "regularEr",
        label: "manquer",
        title: "Manquer — to miss / lack / be missing / nearly do",
        tag: "regular -er / meaning changes with à and de",
        descriptionHtml: "<strong>Manquer</strong> is regular: <strong>je manque</strong>, <strong>nous manquons</strong>, <strong>j’ai manqué</strong>. With a direct object, it means to miss: <strong>manquer le train</strong>, <strong>manquer un cours</strong>, <strong>manquer une occasion</strong>, <strong>manquer la cible</strong>. <strong>Manquer de + noun</strong> means to lack: <strong>manquer de temps</strong>. For missing someone emotionally, reverse the English roles: <strong>Tu me manques</strong> = “I miss you”; <strong>Je te manque</strong> = “You miss me.” The absent person is the subject. <strong>Manquer à sa parole</strong> means to break one’s word. <strong>J’ai manqué de tomber</strong> means “I nearly fell”; <strong>Je ne manquerai pas de t’appeler</strong> means “I’ll be sure to call you.” <strong>Il manque une page</strong> means “A page is missing.” The examples below distinguish these constructions, including <strong>manquer de respect à quelqu’un</strong> and <strong>ne manquer de rien</strong>.",
        rows: manquerRows
      },
      {
        key: "adapter",
        group: "regularEr",
        label: "adapter",
        title: "Adapter — to adapt / adjust",
        tag: "regular -er / à + target",
        descriptionHtml: "<strong>Adapter</strong> follows the regular -er pattern: <strong>j’adapte</strong>, <strong>nous adaptons</strong>. Use <strong>adapter quelque chose à quelque chose / quelqu’un</strong>: <strong>adapter les exercices au niveau des élèves</strong>. The thing changed is a direct object; <strong>à</strong> introduces what it is made suitable for. It can also mean adapting a work: <strong>adapter un roman pour le cinéma</strong>. Compare <strong>adapter ses horaires</strong> (adjust one’s hours) with <strong>s’adapter aux horaires</strong> (adjust to the hours). The passé composé uses <strong>avoir + adapté</strong>; the imperative is <strong>adapte</strong>, without -s.",
        rows: adapterRows
      },
      {
        key: "sAdapter",
        group: "pronominal",
        label: "s’adapter",
        title: "S’adapter — to adapt / adjust to",
        descriptionHtml: "Use <strong>s’adapter à quelqu’un / quelque chose</strong> for adjusting to a person or situation: <strong>Je m’adapte à mon nouvel emploi.</strong> Keep <strong>à</strong>, with contractions <strong>au</strong> and <strong>aux</strong>: <strong>s’adapter au climat</strong>, <strong>s’adapter aux changements</strong>. Replace à + thing with <strong>y</strong>: <strong>Je m’y adapte.</strong> Elide me / te / se before the vowel: <strong>m’adapte</strong>, <strong>t’adaptes</strong>, <strong>s’adapte</strong>. The passé composé uses <strong>être</strong> with subject agreement: <strong>elle s’est adaptée</strong>, <strong>elles se sont adaptées</strong>. The imperative is <strong>adapte-toi</strong>; the negative is <strong>ne t’adapte pas</strong>.",
        rows: sAdapterRows
      },
      {
        key: "dessiner",
        group: "regularEr",
        label: "dessiner",
        title: "Dessiner — to draw / design",
        tag: "regular -er",
        descriptionHtml: "<strong>Dessiner</strong> means to draw or design something: <strong>dessiner un paysage</strong>, <strong>dessiner les plans d’une maison</strong>. It takes a direct object and can also stand alone: <strong>J’aime dessiner.</strong> It follows the regular -er pattern: <strong>je dessine</strong>, <strong>nous dessinons</strong>. Use <strong>au crayon</strong>, <strong>à la plume</strong>, or <strong>au fusain</strong> for the medium; <strong>dessiner de mémoire</strong> means to draw from memory. The passé composé uses <strong>avoir + dessiné</strong>. The imperative is <strong>dessine</strong>, without -s.",
        rows: dessinerRows
      },
      {
        key: "paraitre",
        group: "irregular",
        label: "paraître",
        title: "Paraître — to seem / appear / be published",
        tag: "irregular -aître",
        descriptionHtml: "<strong>Paraître</strong> follows the connaître pattern: <strong>je parais</strong>, <strong>il paraît</strong>, <strong>nous paraissons</strong>. It means to seem (<strong>elle paraît calme</strong>), appear, or be published (<strong>ce roman paraît demain</strong>). An infinitive follows directly: <strong>il paraît comprendre</strong>. <strong>Il paraît que…</strong> means “apparently…” or “people say that…”. The future is <strong>je paraîtrai</strong>; the past uses <strong>avoir + paru</strong>. In the publication sense, <strong>être</strong> can emphasize the result: <strong>le livre est paru</strong>. The app uses traditional spelling; <strong>paraitre</strong>, <strong>il parait</strong>, and <strong>je paraitrai</strong> are also accepted under the 1990 spelling reform.",
        rows: paraitreRows
      },
      {
        key: "plaire",
        group: "irregular",
        label: "plaire",
        title: "Plaire — to please / appeal to",
        tag: "irregular -re / à + person",
        descriptionHtml: "Use <strong>plaire à quelqu’un</strong>: the thing or person liked is the subject, and the person who likes it is introduced by <strong>à</strong> or an indirect object pronoun. <strong>Ce livre plaît à Paul</strong> → <strong>Ce livre lui plaît</strong> (“Paul likes this book”). <strong>Ça me plaît</strong> means “I like it.” Compare <strong>je plais / il plaît</strong> with <strong>nous plaisons / ils plaisent</strong>. The future is <strong>je plairai</strong>; the past uses <strong>avoir + plu</strong>, with <strong>plu</strong> invariable. <strong>S’il vous plaît / s’il te plaît</strong> means “please.” The traditional <strong>il plaît</strong> and rectified <strong>il plait</strong> are both accepted.",
        rows: plaireRows
      },
      {
        key: "rire",
        group: "irregular",
        label: "rire",
        title: "Rire — to laugh",
        tag: "irregular -re",
        descriptionHtml: "<strong>Rire</strong> changes from <strong>je ris / il rit</strong> to <strong>nous rions / vous riez / ils rient</strong>. Use <strong>rire de quelque chose</strong> for laughing at something; with a person, it can mean making fun of them. <strong>Rire aux éclats</strong> means to laugh out loud. The passé composé uses <strong>avoir + ri</strong>, with <strong>ri</strong> invariable: <strong>nous avons ri</strong>. Keep both written i letters in the imparfait and subjunctive plural: <strong>nous riions</strong>, <strong>que vous riiez</strong>. The future is <strong>je rirai</strong>; the imperative keeps -s: <strong>ris</strong>.",
        rows: rireRows
      },
      {
        key: "reagir",
        group: "regularIr",
        label: "réagir",
        title: "Réagir — to react / respond",
        tag: "regular -ir / à + noun",
        descriptionHtml: "<strong>Réagir</strong> follows the regular -ir pattern: <strong>je réagis</strong>, <strong>nous réagissons</strong>, <strong>ils réagissent</strong>. Use <strong>réagir à quelque chose</strong> for responding to an event, comment, or treatment: <strong>réagir à une nouvelle</strong>, <strong>réagir aux critiques</strong>. Use <strong>réagir contre quelque chose</strong> for actively opposing it: <strong>réagir contre une injustice</strong>. It can also stand alone: <strong>Il faut réagir !</strong> The passé composé uses <strong>avoir + réagi</strong>; the imperative keeps -s: <strong>réagis</strong>.",
        rows: reagirRows
      },
      {
        key: "accueillir",
        group: "irregular",
        label: "accueillir",
        title: "Accueillir — to welcome / receive",
        tag: "irregular -ir / -er-like present",
        descriptionHtml: "<strong>Accueillir</strong> means to welcome or receive someone, or to react to news: <strong>accueillir des invités</strong>, <strong>accueillir une nouvelle avec joie</strong>. The person welcomed is a direct object: <strong>accueillir quelqu’un</strong>. This third-group verb takes -er-like present endings: <strong>j’accueille</strong>, <strong>tu accueilles</strong>, <strong>nous accueillons</strong>. The future stem is <strong>accueiller-</strong>: <strong>j’accueillerai</strong>. Use <strong>avoir + accueilli</strong> in the passé composé. The imperative is <strong>accueille</strong>, without -s. <strong>Accueillir quelqu’un à bras ouverts</strong> means to welcome someone with open arms.",
        rows: accueillirRows
      },
      {
        key: "creer",
        group: "regularEr",
        label: "créer",
        title: "Créer — to create / establish",
        tag: "regular -er / -éer spelling",
        descriptionHtml: "<strong>Créer</strong> means to create, invent, or establish something: <strong>créer un personnage</strong>, <strong>créer une entreprise</strong>. Keep <strong>é</strong> in every form: <strong>je crée</strong>, <strong>nous créons</strong>, <strong>vous créez</strong>. The imparfait and subjunctive plural add <strong>i</strong>: <strong>nous créions</strong>, <strong>vous créiez</strong>. The future is <strong>je créerai</strong>, with the written <strong>e</strong> retained. The passé composé uses <strong>avoir + créé</strong>; the feminine participle, when agreement applies, is <strong>créée</strong>.",
        rows: creerRows
      },
      {
        key: "allumer",
        group: "regularEr",
        label: "allumer",
        title: "Allumer — to turn on / light",
        tag: "regular -er",
        descriptionHtml: "<strong>Allumer</strong> means to turn on a light or appliance (<strong>allumer la lumière</strong>, <strong>allumer un ordinateur</strong>) or to light something (<strong>allumer une bougie</strong>). It takes a direct object and follows the regular -er pattern: <strong>j’allume</strong>, <strong>nous allumons</strong>. Its opposite is <strong>éteindre</strong> (turn off / put out). For a door or window, use <strong>ouvrir / fermer</strong>. The passé composé uses <strong>avoir + allumé</strong>.",
        rows: allumerRows
      },
      {
        key: "aider",
        group: "regularEr",
        label: "aider",
        title: "Aider — to help / assist",
        tag: "regular -er / à + infinitive",
        descriptionHtml: "<strong>Aider</strong> follows the regular -er pattern. The person helped is a direct object: <strong>aider quelqu’un</strong>, <strong>J’aide Paul</strong> → <strong>Je l’aide.</strong> Use <strong>à + infinitive</strong> for the action: <strong>aider quelqu’un à porter une valise</strong>. Without naming a person, <strong>aider à préparer le repas</strong> means “help prepare the meal.” Elide <strong>je</strong> before the vowel: <strong>j’aide</strong>. The passé composé uses <strong>avoir + aidé</strong>: <strong>j’ai aidé</strong>.",
        rows: aiderRows
      },
      {
        key: "tuer",
        group: "regularEr",
        label: "tuer",
        title: "Tuer — to kill",
        tag: "regular -er",
        descriptionHtml: "<strong>Tuer</strong> takes a direct object: <strong>tuer un moustique</strong>, <strong>tuer les bactéries</strong>. It also appears in figurative expressions: <strong>tuer le temps</strong> (kill time), <strong>tuer le suspense</strong> (kill the suspense). Its written endings are regular, but listen to <strong>je tue /ty/</strong>, <strong>nous tuons /tɥɔ̃/</strong>, and <strong>vous tuez /tɥe/</strong>. Keep the written <strong>i</strong> in the imparfait and subjunctive plural: <strong>nous tuions</strong>, <strong>vous tuiez</strong>. The past uses <strong>avoir + tué</strong>.",
        rows: tuerRows
      },
      {
        key: "eviter",
        group: "regularEr",
        label: "éviter",
        title: "Éviter — to avoid / spare",
        tag: "regular -er / de + infinitive",
        descriptionHtml: "Use <strong>éviter de + infinitive</strong> for avoiding an action: <strong>J’évite de conduire la nuit.</strong> With a noun, use a direct object: <strong>éviter les embouteillages</strong>, <strong>éviter un accident</strong>. <strong>Éviter quelque chose à quelqu’un</strong> means to spare someone something: <strong>Ce raccourci évite un détour à Paul.</strong> Compare <strong>arrêter de parler</strong> (stop talking) with <strong>éviter de parler</strong> (avoid talking). Keep the initial <strong>é</strong> throughout the regular -er conjugation: <strong>j’évite</strong>, <strong>nous évitons</strong>, <strong>j’ai évité</strong>.",
        rows: eviterRows
      },
      {
        key: "permettre",
        group: "irregular",
        label: "permettre",
        title: "Permettre — to allow / permit / enable",
        tag: "irregular, mettre family",
        descriptionHtml: "<strong>Permettre</strong> follows the <strong>mettre</strong> family: <strong>je permets</strong>, <strong>il permet</strong>, <strong>nous permettons</strong>, <strong>ils permettent</strong>. Use <strong>permettre à quelqu’un de + infinitive</strong> for allowing someone to do something: <strong>Je permets à Paul de sortir</strong> → <strong>Je lui permets de sortir.</strong> It also means to make something possible: <strong>Ce billet permet de visiter le musée.</strong> The passé composé uses <strong>avoir + permis</strong>; the future and conditional use <strong>permettr-</strong>: <strong>je permettrai</strong>, <strong>je permettrais</strong>.",
        rows: permettreRows
      },
      {
        key: "recevoir",
        group: "irregular",
        label: "recevoir",
        title: "Recevoir — to receive / welcome / host",
        tag: "irregular -oir",
        descriptionHtml: "<strong>Recevoir</strong> means to receive something or welcome people: <strong>recevoir une lettre</strong>, <strong>recevoir des amis</strong>. Learn its three present stems: <strong>je reçois / il reçoit</strong>, <strong>nous recevons / vous recevez</strong>, and <strong>ils reçoivent</strong>. Use <strong>de</strong> for the sender: <strong>recevoir une lettre de Marie</strong>. The passé composé uses <strong>avoir + reçu</strong>: <strong>j’ai reçu</strong>. The future and conditional use <strong>recevr-</strong>: <strong>je recevrai</strong>, <strong>je recevrais</strong>.",
        rows: recevoirRows
      },
      {
        key: "completer",
        group: "regularEr",
        label: "compléter",
        title: "Compléter — to complete / supplement",
        tag: "-er, é → è",
        descriptionHtml: "<strong>Compléter</strong> means to add what is missing or supplement something: <strong>compléter une collection</strong>, <strong>compléter un texte avec les mots manquants</strong>, <strong>compléter sa formation par un stage</strong>. It takes a direct object and changes <strong>é</strong> to <strong>è</strong> before silent present endings: <strong>je complète</strong>, <strong>ils complètent</strong>, but <strong>nous complétons</strong>, <strong>vous complétez</strong>. The passé composé uses <strong>avoir + complété</strong>. This app uses <strong>je compléterai / je compléterais</strong>; <strong>je complèterai / je complèterais</strong> are also accepted.",
        rows: completerRows
      },
      {
        key: "reflechir",
        group: "regularIr",
        label: "réfléchir",
        title: "Réfléchir — to think / reflect / consider",
        tag: "regular -ir",
        descriptionHtml: "<strong>Réfléchir</strong> follows the regular -ir pattern: <strong>je réfléchis</strong>, <strong>nous réfléchissons</strong>, <strong>ils réfléchissent</strong>. For thinking about something, use <strong>réfléchir à quelque chose</strong>: <strong>réfléchir à ce problème</strong>, <strong>réfléchir aux conséquences</strong>. <strong>Réfléchir sur une question</strong> is also possible. In its optical sense, it takes a direct object: <strong>Un miroir réfléchit la lumière.</strong> The passé composé uses <strong>avoir + réfléchi</strong>: <strong>j’ai réfléchi</strong>.",
        rows: reflechirRows
      },
      {
        key: "donner",
        group: "regularEr",
        label: "donner",
        title: "Donner — to give",
        tag: "regular -er",
        descriptionHtml: "<strong>Donner</strong> follows the regular -er pattern. Use <strong>donner quelque chose à quelqu’un</strong> to give someone something: <strong>Je donne un livre à Marie</strong> → <strong>Je lui donne un livre.</strong> Learn common expressions such as <strong>donner un cours</strong> (teach a class), <strong>donner son avis</strong> (give one’s opinion), and <strong>donner à manger</strong> (feed). The passé composé uses <strong>avoir + donné</strong>: <strong>j’ai donné</strong>.",
        rows: donnerRows
      },
      {
        key: "perdre",
        group: "regularRe",
        label: "perdre",
        title: "Perdre — to lose",
        tag: "regular -re",
        descriptionHtml: "<strong>Perdre</strong> follows the regular -re pattern: <strong>je perds, tu perds, il perd, nous perdons, vous perdez, ils perdent</strong>. It takes a direct object: <strong>perdre ses clés</strong>, <strong>perdre un match</strong>, <strong>perdre du temps</strong>. Use <strong>avoir + perdu</strong> in the passé composé: <strong>j’ai perdu mes clés</strong>. In the future and conditional, drop the final <strong>e</strong>: <strong>je perdrai</strong>, <strong>je perdrais</strong>.",
        rows: perdreRows
      },
      {
        key: "bouger",
        group: "regularEr",
        label: "bouger",
        title: "Bouger — to move / stir",
        tag: "regular -er, spelling change",
        descriptionHtml: "<strong>Bouger</strong> means to move, stir, or shift position: <strong>Il bouge sur sa chaise.</strong> It can also take a direct object: <strong>bouger la tête</strong>, <strong>bouger les meubles</strong>. Like other <strong>-ger</strong> verbs, it keeps an extra <strong>e</strong> before <strong>-ons</strong>: <strong>nous bougeons</strong>. In the imparfait, write <strong>je bougeais</strong> but <strong>nous bougions</strong> and <strong>vous bougiez</strong>. The passé composé uses <strong>avoir</strong>: <strong>j’ai bougé</strong>.",
        rows: bougerRows
      },
      {
        key: "souhaiter",
        group: "regularEr",
        label: "souhaiter",
        title: "Souhaiter — to wish / would like",
        tag: "regular -er",
        descriptionHtml: "Use <strong>souhaiter + infinitive</strong> to express what you would like to do: <strong>Je souhaite partir.</strong> Use <strong>souhaiter quelque chose à quelqu’un</strong> to wish someone something: <strong>Je souhaite bonne chance à Marie</strong> → <strong>Je lui souhaite bonne chance.</strong> With a recipient and an infinitive, use <strong>de</strong>: <strong>Je lui souhaite de réussir.</strong> <strong>Souhaiter que</strong> takes the subjunctive: <strong>Je souhaite qu’il réussisse.</strong>",
        rows: souhaiterRows
      },
      {
        key: "seSouhaiter",
        group: "pronominal",
        label: "se souhaiter",
        title: "Se souhaiter — to wish each other / oneself",
        descriptionHtml: "<strong>Se souhaiter</strong> is commonly reciprocal: <strong>Ils se souhaitent bonne nuit.</strong> Singular forms can mean wishing something to oneself, but are less common. In <strong>souhaiter quelque chose à quelqu’un</strong>, the recipient is indirect, so <strong>se</strong> does not trigger agreement: <strong>elles se sont souhaité bonne chance</strong>. A separate preceding direct object can trigger agreement: <strong>les bonnes choses qu’elles se sont souhaitées</strong>.",
        rows: seSouhaiterRows
      },
      {
        key: "controler",
        group: "regularEr",
        label: "contrôler",
        title: "Contrôler — to check / monitor / control",
        tag: "regular -er / direct object",
        descriptionHtml: "<strong>Contrôler + direct object</strong> can mean to check or verify (<strong>contrôler les billets</strong>), monitor (<strong>contrôler la température</strong>), or control (<strong>contrôler ses dépenses</strong>). It follows the regular -er pattern and keeps <strong>ô</strong> in every form: <strong>je contrôle</strong>, <strong>nous contrôlons</strong>. Compare <strong>se contrôler</strong> (“to control oneself”). The past uses <strong>avoir + contrôlé</strong>.",
        rows: controlerRows
      },
      {
        key: "seControler",
        group: "pronominal",
        label: "se contrôler",
        title: "Se contrôler — to control oneself / keep one’s composure",
        descriptionHtml: "<strong>Se contrôler</strong> means to control oneself or keep one’s composure: <strong>Je me contrôle quand je suis en colère.</strong> Keep the reflexive pronoun before the verb: <strong>nous nous contrôlons</strong>, <strong>je ne me contrôle pas</strong>. Compare <strong>contrôler ses émotions</strong>, which takes a direct object. The past uses <strong>être</strong> with agreement: <strong>elle s’est contrôlée</strong>, <strong>elles se sont contrôlées</strong>.",
        rows: seControlerRows
      },
      {
        key: "occuper",
        group: "regularEr",
        label: "occuper",
        title: "Occuper — to occupy / keep busy",
        tag: "regular -er / direct object",
        descriptionHtml: "<strong>Occuper + direct object</strong> means to occupy a place, hold a position, or keep someone busy: <strong>occuper une chambre</strong>, <strong>occuper un poste</strong>, <strong>occuper les enfants</strong>. Compare <strong>s’occuper de quelqu’un / quelque chose</strong> (“to take care of someone / something”). <strong>Être occupé(e)</strong> means “to be busy”; <strong>je m’occupe des enfants</strong> means “I take care of the children.”",
        rows: occuperRows
      },
      {
        key: "sAbonner",
        group: "pronominal",
        label: "s’abonner",
        title: "S’abonner à — to subscribe to",
        descriptionHtml: "Use <strong>s’abonner à + publication / service / channel</strong>: <strong>Je m’abonne à cette revue.</strong> The verb follows the regular -er pattern with a reflexive pronoun: <strong>je m’abonne</strong>, <strong>nous nous abonnons</strong>. Keep <strong>à</strong>; <strong>à + le / les</strong> becomes <strong>au / aux</strong>. Replace <strong>à + thing</strong> with <strong>y</strong>: <strong>Je m’y abonne.</strong> (“I subscribe to it.”) Passé composé uses <strong>être</strong> and agreement: <strong>elle s’est abonnée</strong>, <strong>elles se sont abonnées</strong>.",
        rows: sAbonnerRows
      },
      {
        key: "sOccuper",
        group: "pronominal",
        label: "s’occuper",
        title: "S’occuper de — to take care of / deal with",
        descriptionHtml: "Use <strong>s’occuper de + person / thing</strong> or <strong>de + infinitive</strong>: <strong>Je m’occupe des enfants.</strong> <strong>Nous nous occupons de préparer le repas.</strong> Before a vowel, <strong>se</strong> becomes <strong>s’</strong>, and <strong>me / te</strong> become <strong>m’ / t’</strong>. Replace <strong>de + thing</strong> with <strong>en</strong>: <strong>Je m’en occupe.</strong> (“I’ll take care of it.”) Passé composé uses <strong>être</strong> with subject agreement: <strong>elles se sont occupées du jardin</strong>.",
        rows: sOccuperRows
      },
      {
        key: "montrer",
        group: "regularEr",
        label: "montrer",
        title: "Montrer — to show",
        tag: "regular -er",
        descriptionHtml: "<strong>Montrer quelque chose à quelqu’un</strong> means “to show someone something”: <strong>Je montre les photos à Marie.</strong> The thing shown is the direct object; the person is introduced by <strong>à</strong>. With pronouns: <strong>Je les lui montre.</strong> (“I show them to her.”) Use <strong>montrer comment + infinitive</strong> to show how to do something. Do not confuse <strong>montrer</strong> (“to show”) with <strong>monter</strong> (“to go up”).",
        rows: montrerRows
      },
      {
        key: "interesser",
        group: "regularEr",
        label: "intéresser",
        title: "Intéresser — to interest",
        tag: "regular -er / direct object",
        descriptionHtml: "<strong>Intéresser quelqu’un</strong> means “to interest someone”: <strong>Ce cours m’intéresse.</strong> (“This class interests me.”) The person interested is the direct object. <strong>Intéresser quelqu’un à quelque chose</strong> means “to get someone interested in something.” Compare <strong>Je m’intéresse à ce cours.</strong> (“I am interested in this class.”)",
        rows: interesserRows
      },
      {
        key: "sInteresser",
        group: "pronominal",
        label: "s’intéresser",
        title: "S’intéresser à — to be interested in / take an interest in",
        descriptionHtml: "Use <strong>s’intéresser à + topic</strong>: <strong>Je m’intéresse à l’histoire.</strong> The reflexive pronoun changes with the subject, and <strong>à</strong> introduces the topic. Replace <strong>à + thing</strong> with <strong>y</strong>: <strong>Je m’y intéresse.</strong> Compare <strong>L’histoire m’intéresse.</strong> (“History interests me.”) Passé composé uses <strong>être</strong> with subject agreement: <strong>elles se sont intéressées</strong>.",
        rows: sInteresserRows
      },
      {
        key: "etreVerb",
        group: "irregular",
        label: "être",
        title: "Être — to be",
        tag: "core irregular / helper",
        tableId: "verbEtreTable",
        panelId: "verbEtrePanel",
        descriptionHtml: "<strong>Être</strong> is a core irregular verb and also a helper verb for many passé composé forms such as <strong>elle est allée</strong>.",
        rows: etreRows
      },
      {
        key: "avoirVerb",
        group: "irregular",
        label: "avoir",
        title: "Avoir — to have",
        tag: "core irregular / helper",
        tableId: "verbAvoirTable",
        panelId: "verbAvoirPanel",
        descriptionHtml: "<strong>Avoir</strong> is a core irregular verb and the most common helper verb in passé composé: <strong>j’ai parlé</strong>, <strong>tu as fini</strong>.",
        rows: avoirRows
      },
      {
        key: "aller",
        group: "irregular",
        label: "aller",
        title: "Aller — to go",
        tag: "irregular",
        descriptionHtml: "<strong>Aller</strong> changes a lot in the present tense, so it is best memorized as a core pattern.",
        rows: allerRows
      },
      {
        key: "venir",
        group: "irregular",
        label: "venir",
        title: "Venir — to come",
        tag: "irregular",
        descriptionHtml: "<strong>Venir</strong> is another common irregular verb. Notice the stem changes: <strong>viens / vient</strong>, <strong>venons</strong>, <strong>venez</strong>, <strong>viennent</strong>.",
        rows: venirRows
      },
      {
        key: "tenir",
        group: "irregular",
        label: "tenir",
        title: "Tenir — to hold / keep",
        tag: "irregular",
        descriptionHtml: "<strong>Tenir</strong> follows a pattern similar to <strong>venir</strong>: <strong>tiens / tient</strong>, <strong>tenons</strong>, <strong>tenez</strong>, <strong>tiennent</strong>. Its past participle is irregular: <strong>tenu</strong>.",
        rows: tenirRows
      },
      {
        key: "prendre",
        group: "irregular",
        label: "prendre",
        title: "Prendre — to take / to have",
        tag: "irregular",
        descriptionHtml: "<strong>Prendre</strong> is highly versatile. It is used for transport, food and drinks, time, photos, medicine, decisions, appointments, and expressions such as <strong>prendre soin de</strong>. Pronunciation changes noticeably: <strong>prends / prend</strong> use <strong>/pʁɑ̃/</strong>, while <strong>prenons</strong> uses <strong>/pʁə.nɔ̃/</strong>, <strong>prenez</strong> uses <strong>/pʁə.ne/</strong>, and <strong>prennent</strong> uses <strong>/pʁɛn/</strong>.",
        rows: prendreRows
      },
      {
        key: "apprendre",
        group: "irregular",
        label: "apprendre",
        title: "Apprendre — to learn / to teach",
        tag: "irregular",
        descriptionHtml: "<strong>Apprendre</strong> follows the same family as <strong>prendre</strong>: <strong>apprends / apprend</strong>, <strong>apprenons</strong>, <strong>apprenez</strong>, <strong>apprennent</strong>. Learn these four patterns: <strong>apprendre quelque chose</strong> (learn something), <strong>apprendre à + infinitif</strong> (learn to do something), <strong>apprendre quelque chose à quelqu’un</strong> (teach someone something), and <strong>apprendre à quelqu’un à + infinitif</strong> (teach someone to do something). The two uses of <strong>à</strong> in the final pattern are both required.",
        rows: apprendreRows
      },
      {
        key: "comprendre",
        group: "irregular",
        label: "comprendre",
        title: "Comprendre — to understand",
        tag: "prendre family",
        descriptionHtml: "<strong>Comprendre</strong> follows the <strong>prendre</strong> family: <strong>comprends / comprend</strong>, <strong>comprenons</strong>, <strong>comprenez</strong>, <strong>comprennent</strong>. Its past participle is <strong>compris</strong>.",
        rows: comprendreRows
      },
      {
        key: "faire",
        group: "irregular",
        label: "faire",
        title: "Faire — to do / to make",
        tag: "irregular",
        descriptionHtml: "<strong>Faire</strong> is very common and irregular. Compare <strong>fais / fait</strong> <strong>/fɛ/</strong>, <strong>faisons</strong> <strong>/fə.zɔ̃/</strong>, <strong>faites</strong> <strong>/fɛt/</strong>, and <strong>font</strong> <strong>/fɔ̃/</strong>.",
        rows: faireRows,
        extras: ["faireExpressions"]
      },
      {
        key: "mettre",
        group: "irregular",
        label: "mettre",
        title: "Mettre — to put / put on",
        tag: "irregular",
        descriptionHtml: "<strong>Mettre</strong> commonly means “to put,” but it also appears in <strong>mettre un manteau</strong> (put on a coat), <strong>mettre la table</strong> (set the table), and <strong>mettre du temps</strong> (take time). Its past participle is <strong>mis</strong>.",
        rows: mettreRows
      },
      {
        key: "devoir",
        group: "modal",
        label: "devoir",
        title: "Devoir — must / to have to / to owe",
        tag: "irregular modal verb",
        descriptionHtml: "<strong>Devoir</strong> is often followed by an infinitive for obligation: <strong>je dois partir</strong>, <strong>nous devons réserver</strong>. With a noun or amount, it can also mean “to owe”: <strong>je dois dix euros</strong>. In the present tense, <strong>ne dois pas</strong> often means “must not / should not”; “don’t have to” is often clearer as <strong>ne pas être obligé de</strong>.",
        rows: devoirRows
      },
      {
        key: "pouvoir",
        group: "modal",
        label: "pouvoir",
        title: "Pouvoir — can / to be able to",
        tag: "irregular modal verb",
        descriptionHtml: "<strong>Pouvoir</strong> is a common modal verb before another infinitive: <strong>je peux venir</strong>, <strong>tu peux aider</strong>. In first-person inversion, <strong>je peux</strong> usually becomes <strong>puis-je</strong>: <strong>Puis-je vous aider ?</strong> Unlike the other verbs in this group, <strong>pouvoir has no standard modern imperative</strong>.",
        rows: pouvoirRows
      },
      {
        key: "vouloir",
        group: "modal",
        label: "vouloir",
        title: "Vouloir — to want",
        tag: "irregular modal verb",
        descriptionHtml: "<strong>Vouloir</strong> is often followed by an infinitive: <strong>je veux partir</strong>, <strong>nous voulons visiter</strong>. It is also useful in polite requests with <strong>vous voulez</strong> and <strong>voulez-vous</strong>.",
        rows: vouloirRows
      },
      {
        key: "savoir",
        group: "irregular",
        label: "savoir",
        title: "Savoir — to know / to know how to",
        tag: "irregular",
        descriptionHtml: "<strong>Savoir</strong> means “to know” facts or information, and <strong>savoir + infinitive</strong> means “to know how to do something”: <strong>je sais nager</strong>. For “I don’t know whether...,” French often uses <strong>je ne sais pas si...</strong>.",
        rows: savoirRows
      },
      {
        key: "connaitre",
        group: "irregular",
        label: "connaître",
        title: "Connaître — to know / be familiar with",
        tag: "irregular",
        descriptionHtml: "<strong>Connaître</strong> is for knowing a person, place, or being familiar with something: <strong>je connais Marie</strong>, <strong>tu connais Paris</strong>. Use <strong>savoir</strong> for facts or knowing how to do something.",
        rows: connaitreRows
      },
      {
        key: "voir",
        group: "irregular",
        label: "voir",
        title: "Voir — to see",
        tag: "irregular",
        descriptionHtml: "<strong>Voir</strong> changes to <strong>voyons</strong> and <strong>voyez</strong> in the nous/vous forms, while <strong>vois / voit / voient</strong> are all pronounced like <strong>vwa</strong>.",
        rows: voirRows
      },
      {
        key: "boire",
        group: "irregular",
        label: "boire",
        title: "Boire — to drink",
        tag: "irregular",
        descriptionHtml: "<strong>Boire</strong> changes stem across the present tense: <strong>bois / boit</strong>, <strong>buvons / buvez</strong>, and <strong>boivent</strong>. Notice the sound change from <strong>/bwa/</strong> to <strong>/by/</strong> and <strong>/bwav/</strong>.",
        rows: boireRows
      },
      {
        key: "dire",
        group: "irregular",
        label: "dire",
        title: "Dire — to say / to tell",
        tag: "irregular",
        descriptionHtml: "<strong>Dire</strong> means “to say” or “to tell.” To say or tell something to someone, use <strong>dire quelque chose à quelqu’un</strong>: <strong>je dis la vérité à Marie</strong>. Watch the irregular <strong>vous dites</strong> form.",
        rows: direRows
      },
      {
        key: "offrir",
        group: "irregular",
        label: "offrir",
        title: "Offrir — to offer / give",
        tag: "irregular -ir",
        descriptionHtml: "<strong>Offrir</strong> is an <strong>-ir</strong> verb, but in the present tense it behaves like an <strong>-er</strong> verb: <strong>j’offre</strong>, <strong>tu offres</strong>, <strong>nous offrons</strong>. Its past participle is irregular: <strong>offert</strong>.",
        rows: offrirRows
      },
      {
        key: "ouvrir",
        group: "irregular",
        label: "ouvrir",
        title: "Ouvrir — to open",
        tag: "irregular -ir",
        descriptionHtml: "<strong>Ouvrir</strong> follows the same present-tense pattern as <strong>offrir</strong>: <strong>j’ouvre</strong>, <strong>tu ouvres</strong>, <strong>nous ouvrons</strong>. Its past participle is irregular: <strong>ouvert</strong>.",
        rows: ouvrirRows
      },
      {
        key: "ecrire",
        group: "irregular",
        label: "écrire",
        title: "Écrire — to write",
        tag: "irregular",
        descriptionHtml: "<strong>Écrire</strong> changes from <strong>écris / écrit</strong> to <strong>écrivons</strong>, <strong>écrivez</strong>, and <strong>écrivent</strong>.",
        rows: ecrireRows
      },
      {
        key: "lire",
        group: "irregular",
        label: "lire",
        title: "Lire — to read",
        tag: "irregular",
        descriptionHtml: "<strong>Lire</strong> has short singular forms <strong>lis / lit</strong>, then <strong>lisons</strong>, <strong>lisez</strong>, and <strong>lisent</strong>.",
        rows: lireRows
      },
      {
        key: "suivre",
        group: "irregular",
        label: "suivre",
        title: "Suivre — to follow / attend / keep up with",
        tag: "irregular",
        descriptionHtml: "<strong>Suivre</strong> is used for following a person, route, course, instructions, news, or a series. Its present forms are <strong>suis / suit</strong>, <strong>suivons</strong>, <strong>suivez</strong>, and <strong>suivent</strong>. <strong>Je suis</strong> is spelled exactly like “I am” from <strong>être</strong>, so the surrounding words reveal which verb it is.",
        rows: suivreRows
      },
      {
        key: "vivre",
        group: "irregular",
        label: "vivre",
        title: "Vivre — to live / experience",
        tag: "irregular",
        descriptionHtml: "<strong>Vivre</strong> changes across the present tense: <strong>vis / vit</strong>, <strong>vivons</strong>, <strong>vivez</strong>, <strong>vivent</strong>. Its past participle is <strong>vécu</strong>.",
        rows: vivreRows
      },
      {
        key: "courir",
        group: "irregular",
        label: "courir",
        title: "Courir — to run",
        tag: "irregular -ir",
        descriptionHtml: "<strong>Courir</strong> means “to run”: <strong>je cours</strong>, <strong>tu cours</strong>, <strong>il / elle court</strong>, <strong>nous courons</strong>, <strong>vous courez</strong>, <strong>ils / elles courent</strong>. It does not use the regular -ir ending <strong>-issons</strong>. Use <strong>courir après quelqu’un</strong> to run after someone. Passé composé uses <strong>avoir + couru</strong>: <strong>j’ai couru</strong>. The future and conditional use two written r’s: <strong>je courrai</strong>, <strong>je courrais</strong>.",
        rows: courirRows
      },
      {
        key: "dormir",
        group: "similar",
        label: "dormir",
        title: "Dormir — to sleep",
        tag: "irregular pattern",
        descriptionHtml: "<strong>Dormir</strong>: <strong>dors / dort</strong>, then <strong>dormons</strong>, <strong>dormez</strong>, <strong>dorment</strong>.",
        rows: dormirRows
      },
      {
        key: "partir",
        group: "similar",
        label: "partir",
        title: "Partir — to leave",
        tag: "irregular pattern",
        descriptionHtml: "<strong>Partir</strong> has silent final consonants in the singular: <strong>pars / part</strong> sound like <strong>/paʁ/</strong>, but <strong>partent</strong> pronounces the <strong>t</strong>.",
        rows: partirRows
      },
      {
        key: "sortir",
        group: "similar",
        label: "sortir",
        title: "Sortir — to go out / leave",
        tag: "irregular pattern",
        descriptionHtml: "<strong>Sortir</strong> follows the same family pattern: <strong>sors / sort</strong>, then <strong>sortons</strong>, <strong>sortez</strong>, <strong>sortent</strong>.",
        rows: sortirRows
      },
      {
        key: "servir",
        group: "similar",
        label: "servir",
        title: "Servir — to serve",
        tag: "irregular pattern",
        descriptionHtml: "<strong>Servir</strong> changes from <strong>sers / sert</strong> to <strong>servons</strong>, <strong>servez</strong>, and <strong>servent</strong>.",
        rows: servirRows
      },
      {
        key: "sentir",
        group: "similar",
        label: "sentir",
        title: "Sentir — to smell / feel",
        tag: "irregular pattern",
        descriptionHtml: "<strong>Sentir</strong> changes from <strong>sens / sent</strong> to <strong>sentons</strong>, <strong>sentez</strong>, and <strong>sentent</strong>.",
        rows: sentirRows
      },
      {
        key: "parler",
        group: "regularEr",
        label: "parler",
        title: "Parler — to speak / talk",
        tag: "regular -er",
        descriptionHtml: "<strong>Parler</strong> follows the regular -er present-tense pattern. Learn its three common patterns: <strong>parler français</strong> (speak French), <strong>parler à quelqu’un</strong> (talk to someone), and <strong>parler de quelque chose / quelqu’un</strong> (talk about something/someone).",
        rows: parlerRows
      },
      {
        key: "expliquer",
        group: "regularEr",
        label: "expliquer",
        title: "Expliquer — to explain",
        tag: "regular -er",
        descriptionHtml: "<strong>Expliquer</strong> follows the regular -er pattern. Use <strong>expliquer quelque chose à quelqu’un</strong> to explain something to someone: <strong>J’explique la règle à Marie.</strong> Keep <strong>qu</strong> in every form, including <strong>nous expliquons</strong>. You can also explain how or why: <strong>Elle explique comment ouvrir le fichier.</strong>",
        rows: expliquerRows
      },
      {
        key: "proposer",
        group: "regularEr",
        label: "proposer",
        title: "Proposer — to suggest / offer",
        tag: "regular -er",
        descriptionHtml: "<strong>Proposer</strong> follows the regular -er pattern. Use <strong>proposer quelque chose à quelqu’un</strong> to suggest or offer something to someone, and <strong>proposer de + infinitive</strong> to suggest or offer to do something: <strong>Je propose de partir tôt.</strong> Use <strong>proposer à quelqu’un de + infinitive</strong> to suggest that someone do something: <strong>Je propose à Paul de venir.</strong>",
        rows: proposerRows
      },
      {
        key: "deposer",
        group: "regularEr",
        label: "déposer",
        title: "Déposer — to put down / drop off / deposit / submit",
        tag: "regular -er / direct object",
        descriptionHtml: "<strong>Déposer</strong> follows the regular -er pattern and keeps its accent: <strong>je dépose</strong>, <strong>nous déposons</strong>. Use it to put something down (<strong>déposer un sac</strong>), drop someone off (<strong>déposer les enfants à l’école</strong>), deposit money (<strong>déposer de l’argent</strong>), or submit documents (<strong>déposer un dossier / une demande</strong>). <strong>Mettre</strong> is the more general verb for “to put”; <strong>déposer</strong> often emphasizes leaving something or someone at a destination. The past uses <strong>avoir + déposé</strong>.",
        rows: deposerRows
      },
      {
        key: "depenser",
        group: "regularEr",
        label: "dépenser",
        title: "Dépenser — to spend / expend",
        tag: "regular -er / direct object",
        descriptionHtml: "<strong>Dépenser</strong> means to spend money or expend energy: <strong>dépenser de l’argent</strong>, <strong>dépenser vingt euros pour un livre</strong>, <strong>dépenser son énergie</strong>. It follows the regular -er pattern and keeps <strong>é</strong>: <strong>je dépense</strong>, <strong>nous dépensons</strong>. In an ordinary negative, <strong>de l’argent</strong> becomes <strong>d’argent</strong>: <strong>Je ne dépense pas d’argent.</strong> For the everyday meaning “spend time,” use <strong>passer du temps</strong>. The past uses <strong>avoir + dépensé</strong>.",
        rows: depenserRows
      },
      {
        key: "chercher",
        group: "regularEr",
        label: "chercher",
        title: "Chercher — to look for",
        tag: "regular -er",
        descriptionHtml: "<strong>Chercher</strong> follows the regular -er pattern. It means “to look for”; French does not need an extra word for “for.”",
        rows: chercherRows
      },
      {
        key: "changer",
        group: "regularEr",
        label: "changer",
        title: "Changer — to change / switch",
        tag: "regular -er with spelling change",
        descriptionHtml: "Use <strong>changer + direct object</strong> to alter or replace a specific thing: <strong>changer la date</strong>, <strong>changer une ampoule</strong>. Use <strong>changer de + noun</strong>, normally without an article, to switch from one item or category to another: <strong>changer de train</strong>, <strong>changer de travail</strong>, <strong>changer d’avis</strong>. The nous form keeps a soft <strong>g</strong> with an added <strong>e</strong>: <strong>nous changeons</strong>.",
        rows: changerRows
      },
      {
        key: "manger",
        group: "regularEr",
        label: "manger",
        title: "Manger — to eat",
        tag: "regular -er with spelling change",
        descriptionHtml: "<strong>Manger</strong> keeps the soft <strong>g</strong> sound in the nous form by adding <strong>e</strong>: <strong>nous mangeons</strong>.",
        rows: mangerRows
      },
      {
        key: "inviter",
        group: "regularEr",
        label: "inviter",
        title: "Inviter — to invite",
        tag: "regular -er",
        descriptionHtml: "<strong>Inviter</strong> follows the regular -er pattern. The <strong>je</strong> form becomes <strong>j’invite</strong>.",
        rows: inviterRows
      },
      {
        key: "aimer",
        group: "regularEr",
        label: "aimer",
        title: "Aimer — to like / love",
        tag: "regular -er",
        descriptionHtml: "<strong>Aimer</strong> follows the regular -er pattern: <strong>j’aime</strong>, <strong>nous aimons</strong>. Use <strong>aimer + noun</strong> to like a thing or love a person, and <strong>aimer + infinitive</strong> to enjoy an activity: <strong>J’aime lire.</strong> With a person, <strong>aimer bien</strong> usually means “to like.” Keep the definite article in general preferences, including negatives: <strong>J’aime le chocolat</strong> → <strong>Je n’aime pas le chocolat</strong>.",
        rows: aimerRows
      },
      {
        key: "adorer",
        group: "regularEr",
        label: "adorer",
        title: "Adorer — to love / really like",
        tag: "regular -er",
        descriptionHtml: "<strong>Adorer</strong> follows the regular -er pattern and means “to love / really like.” It is stronger than <strong>aimer</strong>: <strong>j’adore ce film</strong>.",
        rows: adorerRows
      },
      {
        key: "detester",
        group: "regularEr",
        label: "détester",
        title: "Détester — to hate / really dislike",
        tag: "regular -er",
        descriptionHtml: "<strong>Détester</strong> follows the regular -er pattern and expresses strong dislike: <strong>je déteste attendre</strong>.",
        rows: detesterRows
      },
      {
        key: "preferer",
        group: "regularEr",
        label: "préférer",
        title: "Préférer — to prefer",
        tag: "regular -er with accent change",
        descriptionHtml: "<strong>Préférer</strong> uses regular -er endings, but the second <strong>é</strong> becomes <strong>è</strong> in the singular and ils/elles forms: <strong>je préfère</strong>, <strong>ils préfèrent</strong>. <strong>Nous préférons</strong> and <strong>vous préférez</strong> keep <strong>é</strong>. Use <strong>préférer A à B</strong> for “to prefer A to B.”",
        rows: prefererRows
      },
      {
        key: "envoyer",
        group: "regularEr",
        label: "envoyer",
        title: "Envoyer — to send",
        tag: "-er with y → i; irregular future",
        descriptionHtml: "Use <strong>envoyer quelque chose à quelqu’un</strong> to send something to someone. Change <strong>y → i</strong> before silent endings: <strong>j’envoie, tu envoies, il / elle envoie, ils / elles envoient</strong>. Keep <strong>y</strong> in <strong>nous envoyons</strong> and <strong>vous envoyez</strong>. The past participle is <strong>envoyé</strong> with <strong>avoir</strong>; the future uses <strong>enverr-</strong>: <strong>j’enverrai</strong>.",
        rows: envoyerRows
      },
      {
        key: "payer",
        group: "regularEr",
        label: "payer",
        title: "Payer — to pay",
        tag: "-ayer: paie / paye",
        descriptionHtml: "<strong>Payer</strong> means “to pay.” Use a direct object: <strong>payer l’addition</strong> (pay the bill), <strong>payer le repas</strong> (pay for the meal), or <strong>payer quelqu’un</strong> (pay someone). Pay <strong>par carte</strong> (by card) or <strong>en espèces</strong> (in cash). This app uses <strong>je paie, tu paies, il/elle paie, ils/elles paient</strong>; <strong>je paye, tu payes, il/elle paye, ils/elles payent</strong> are also correct. Keep y in <strong>nous payons</strong> and <strong>vous payez</strong>. Both <strong>je paierai</strong> and <strong>je payerai</strong> are accepted in the future.",
        rows: payerRows
      },
      {
        key: "essayer",
        group: "regularEr",
        label: "essayer",
        title: "Essayer — to try / try on",
        tag: "regular -er with optional spelling change",
        descriptionHtml: "<strong>Essayer de + infinitive</strong> means “to try to do something,” while <strong>essayer + noun</strong> means “to try / test” something and can mean “to try on” clothing. This app uses <strong>j’essaie</strong> and <strong>j’essaierai</strong>; the spellings <strong>j’essaye</strong> and <strong>j’essayerai</strong> are also accepted.",
        rows: essayerRows
      },
      {
        key: "gagner",
        group: "regularEr",
        label: "gagner",
        title: "Gagner — to win / earn",
        tag: "regular -er",
        descriptionHtml: "<strong>Gagner</strong> follows the regular -er pattern. Use it to win a game or prize, earn money, or save time: <strong>gagner le match</strong>, <strong>gagner de l’argent</strong>, <strong>gagner du temps</strong>.",
        rows: gagnerRows
      },
      {
        key: "penser",
        group: "regularEr",
        label: "penser",
        title: "Penser — to think",
        tag: "regular -er",
        descriptionHtml: "<strong>Penser à</strong> means to think about or have in mind: <strong>Tu penses à ce film.</strong> (“You are thinking about this film.”). <strong>Penser de</strong> introduces what you ask or give an opinion about: <strong>Que penses-tu de ce film ?</strong> (“What do you think of this film?”), <strong>Tu penses du bien de ce film.</strong> (“You think highly of this film.”). <strong>Penser à + infinitive</strong> can mean to remember to do something: <strong>Pense à fermer la fenêtre.</strong> (“Remember to close the window.”). <strong>Penser que</strong> means “to think that.” Use <strong>en</strong> for “what one thinks of it”: <strong>Qu’en penses-tu ?</strong> In a negative sentence, <strong>ne pas penser que</strong> often introduces the subjunctive, as in <strong>je ne pense pas que ce soit...</strong>.",
        rows: penserRows
      },
      {
        key: "porter",
        group: "regularEr",
        label: "porter",
        title: "Porter — to wear / carry",
        tag: "regular -er",
        descriptionHtml: "<strong>Porter</strong> follows the regular -er pattern. It means both “to wear” clothing or accessories (<strong>porter un manteau</strong>) and “to carry” something (<strong>porter une valise</strong>).",
        rows: porterRows
      },
      {
        key: "supprimer",
        group: "regularEr",
        label: "supprimer",
        title: "Supprimer — to delete / remove",
        tag: "regular -er",
        descriptionHtml: "<strong>Supprimer</strong> means “to delete, remove, or eliminate.” It is useful for digital items (<strong>supprimer un fichier</strong>) and for removing something from a text, plan, or routine. The double <strong>pp</strong> is pronounced as a single <strong>/p/</strong>.",
        rows: supprimerRows
      },
      {
        key: "finir",
        group: "regularIr",
        label: "finir",
        title: "Finir — to finish",
        tag: "regular -ir",
        descriptionHtml: "<strong>Finir</strong> follows the regular -ir pattern: <strong>finis, finis, finit, finissons, finissez, finissent</strong>.",
        rows: finirRows
      },
      {
        key: "agrandir",
        group: "regularIr",
        label: "agrandir",
        title: "Agrandir — to enlarge / expand",
        tag: "regular -ir / direct object",
        descriptionHtml: "<strong>Agrandir</strong> means “to enlarge / make bigger / expand” and takes a direct object: <strong>agrandir une photo</strong>, <strong>agrandir une maison</strong>. It follows the regular -ir pattern of <strong>finir</strong>: <strong>j’agrandis</strong>, <strong>nous agrandissons</strong>, <strong>ils agrandissent</strong>. Compare <strong>grandir</strong> (“to grow / grow up”). The past participle is <strong>agrandi</strong>, used with <strong>avoir</strong>.",
        rows: agrandirRows
      },
      {
        key: "choisir",
        group: "regularIr",
        label: "choisir",
        title: "Choisir — to choose",
        tag: "regular -ir",
        descriptionHtml: "<strong>Choisir</strong> follows the regular -ir pattern and is useful for menus, plans, and options.",
        rows: choisirRows
      },
      {
        key: "reussir",
        group: "regularIr",
        label: "réussir",
        title: "Réussir — to succeed / pass",
        tag: "regular -ir",
        descriptionHtml: "<strong>Réussir</strong> follows the regular -ir pattern. It can mean “to succeed” or “to pass” an exam.",
        rows: reussirRows
      },
      {
        key: "unir",
        group: "regularIr",
        label: "unir",
        title: "Unir — to unite / join",
        tag: "regular -ir",
        descriptionHtml: "<strong>Unir</strong> follows the regular -ir pattern and is useful for phrases like <strong>unir nos forces</strong>.",
        rows: unirRows
      },
      {
        key: "attendre",
        group: "regularRe",
        label: "attendre",
        title: "Attendre — to wait / expect",
        tag: "regular -re",
        descriptionHtml: "<strong>Attendre</strong> takes a direct object: <strong>attendre quelqu’un / quelque chose</strong>, with no equivalent of English “for.” In the imperative, say <strong>Attends-moi !</strong> for “Wait for me!” Its past participle is <strong>attendu</strong>.",
        rows: attendreRows
      },
      {
        key: "arriver",
        group: "regularEr",
        label: "arriver",
        title: "Arriver — to arrive / to manage",
        tag: "regular -er / être in passé composé",
        descriptionHtml: "<strong>Arriver</strong> follows the regular -er pattern in the present tense. In passé composé, it usually uses <strong>être</strong>: <strong>je suis arrivé</strong>.",
        rows: arriverRows
      },
      {
        key: "habiter",
        group: "regularEr",
        label: "habiter",
        title: "Habiter — to live",
        tag: "regular -er",
        descriptionHtml: "<strong>Habiter</strong> follows the regular -er pattern. The <strong>je</strong> form becomes <strong>j’habite</strong>.",
        rows: habiterRows
      },
      {
        key: "trouver",
        group: "regularEr",
        label: "trouver",
        title: "Trouver — to find / to think",
        tag: "regular -er",
        descriptionHtml: "<strong>Trouver</strong> follows the regular -er pattern and is useful for both “find” and “think/find something to be.” The reflexive form <strong>se trouver</strong> commonly means “to be located.”",
        rows: trouverRows
      },
      {
        key: "regarder",
        group: "regularEr",
        label: "regarder",
        title: "Regarder — to watch / to look at",
        tag: "regular -er",
        descriptionHtml: "<strong>Regarder</strong> follows the regular -er pattern and is used for watching something or looking at something directly.",
        rows: regarderRows
      },
      {
        key: "laisser",
        group: "regularEr",
        label: "laisser",
        title: "Laisser — to let / to leave",
        tag: "regular -er",
        descriptionHtml: "<strong>Laisser</strong> means to leave something (<strong>laisser la porte ouverte</strong>) or to let someone do something (<strong>laisser les enfants jouer</strong>). The action follows directly as an infinitive. In <strong>laisser les clés à Paul</strong>, à introduces the person who receives them. <strong>Laisser à quelqu’un le soin de + infinitive</strong> means to leave someone in charge of doing something.",
        rows: laisserRows
      },
      {
        key: "reserver",
        group: "regularEr",
        label: "réserver",
        title: "Réserver — to reserve / to book",
        tag: "regular -er",
        descriptionHtml: "<strong>Réserver</strong> keeps the same spelling pattern across its regular -er forms: <strong>je réserve</strong>, <strong>nous réservons</strong>, <strong>vous réservez</strong>, <strong>ils réservent</strong>. It is useful for restaurants, hotels, tickets, seats, and appointments.",
        rows: reserverRows
      },
      {
        key: "quitter",
        group: "regularEr",
        label: "quitter",
        title: "Quitter — to leave / quit",
        tag: "regular -er",
        descriptionHtml: "<strong>Quitter</strong> follows the regular -er pattern. It usually takes a direct object: <strong>quitter la maison</strong>, <strong>quitter Paris</strong>, <strong>quitter son travail</strong>.",
        rows: quitterRows
      },
      {
        key: "passer",
        group: "regularEr",
        label: "passer",
        title: "Passer — to pass / stop by / spend",
        tag: "regular -er",
        descriptionHtml: "<strong>Passer</strong> is flexible: use it for passing through a place, stopping by, taking an exam, or spending time.",
        rows: passerRows
      },
      {
        key: "commencer",
        group: "regularEr",
        label: "commencer",
        title: "Commencer — to begin / to start",
        tag: "regular -er with spelling change",
        descriptionHtml: "<strong>Commencer</strong> keeps the soft <strong>c</strong> sound in the nous form by changing <strong>c</strong> to <strong>ç</strong>: <strong>nous commençons</strong>.",
        rows: commencerRows
      },
      {
        key: "voyager",
        group: "regularEr",
        label: "voyager",
        title: "Voyager — to travel",
        tag: "regular -er with spelling change",
        descriptionHtml: "<strong>Voyager</strong> keeps the soft <strong>g</strong> sound in the nous form by adding <strong>e</strong>: <strong>nous voyageons</strong>.",
        rows: voyagerRows
      },
      {
        key: "travailler",
        group: "regularEr",
        label: "travailler",
        title: "Travailler — to work",
        tag: "regular -er",
        descriptionHtml: "<strong>Travailler</strong> follows the regular -er pattern and is useful for work, study, and schedule sentences.",
        rows: travaillerRows
      },
      {
        key: "dejeuner",
        group: "regularEr",
        label: "déjeuner",
        title: "Déjeuner — to have lunch",
        tag: "regular -er",
        descriptionHtml: "<strong>Déjeuner</strong> follows the regular -er pattern. In France, it usually means “to have lunch.”",
        rows: dejeunerRows
      },
      {
        key: "acheter",
        group: "regularEr",
        label: "acheter",
        title: "Acheter — to buy",
        tag: "regular -er with spelling change",
        descriptionHtml: "<strong>Acheter</strong> follows the regular -er endings, but the stem changes for pronunciation: <strong>j’achète</strong>, <strong>tu achètes</strong>, <strong>il/elle achète</strong>, <strong>ils/elles achètent</strong>, while <strong>nous achetons</strong> and <strong>vous achetez</strong> keep <strong>e</strong>.",
        rows: acheterRows
      },
      {
        key: "rentrer",
        group: "regularEr",
        label: "rentrer",
        title: "Rentrer — to return / go home",
        tag: "regular -er / auxiliary changes by use",
        descriptionHtml: "<strong>Rentrer</strong> follows the regular -er pattern. In passé composé, an intransitive return or going home normally uses <strong>être</strong> (<strong>je suis rentré</strong>); a transitive use with a direct object uses <strong>avoir</strong> (<strong>j’ai rentré la voiture</strong>).",
        rows: rentrerRows
      },
      {
        key: "demander",
        group: "regularEr",
        label: "demander",
        title: "Demander — to ask",
        tag: "regular -er",
        descriptionHtml: "<strong>Demander</strong> can mean “ask for” something, and <strong>demander à quelqu’un de faire quelque chose</strong> means “ask someone to do something.”",
        rows: demanderRows
      },
      {
        key: "jouer",
        group: "regularEr",
        label: "jouer",
        title: "Jouer — to play",
        tag: "regular -er",
        descriptionHtml: "Use <strong>jouer à / au / aux</strong> for sports and games, and <strong>jouer de / du / de la</strong> for instruments.",
        rows: jouerRows
      },
      {
        key: "nager",
        group: "regularEr",
        label: "nager",
        title: "Nager — to swim",
        tag: "regular -er with spelling change",
        descriptionHtml: "<strong>Nager</strong> keeps the soft <strong>g</strong> sound in the nous form by adding <strong>e</strong>: <strong>nous nageons</strong>.",
        rows: nagerRows
      },
      {
        key: "tourner",
        group: "regularEr",
        label: "tourner",
        title: "Tourner — to turn",
        tag: "regular -er",
        descriptionHtml: "<strong>Tourner</strong> follows the regular -er pattern. Use it for turning left or right, rotating an object, going around something, and filming a movie.",
        rows: tournerRows
      },
      {
        key: "couter",
        group: "regularEr",
        label: "coûter",
        title: "Coûter — to cost",
        tag: "regular -er",
        descriptionHtml: "<strong>Coûter</strong> follows the regular -er pattern. In everyday French it is used mostly in the third person with a product, service, trip, or other price: <strong>Le billet coûte vingt euros.</strong> First- and second-person forms are possible when discussing the cost a person creates for someone or an organization.",
        rows: couterRows
      },
      {
        key: "entrer",
        group: "regularEr",
        label: "entrer",
        title: "Entrer — to enter / go in",
        tag: "regular -er / être in passé composé",
        descriptionHtml: "<strong>Entrer</strong> follows the regular -er present pattern. It normally uses <strong>être</strong> when the subject goes in: <strong>elle est entrée</strong>. A transitive technical use such as <strong>entrer un code</strong> uses <strong>avoir</strong>.",
        rows: entrerRows
      },
      {
        key: "monter",
        group: "regularEr",
        label: "monter",
        title: "Monter — to go up / take up",
        tag: "regular -er / auxiliary changes by use",
        descriptionHtml: "<strong>Monter</strong> follows the regular -er present pattern. In passé composé, movement without a direct object commonly uses <strong>être</strong>; taking something upstairs uses <strong>avoir</strong>.",
        rows: monterRows
      },
      {
        key: "retourner",
        group: "regularEr",
        label: "retourner",
        title: "Retourner — to return / turn over",
        tag: "regular -er / auxiliary changes by use",
        descriptionHtml: "<strong>Retourner</strong> follows the regular -er pattern. Returning to a place commonly uses <strong>être</strong> in passé composé; turning or returning an object uses <strong>avoir</strong>.",
        rows: retournerRows
      },
      {
        key: "rester",
        group: "regularEr",
        label: "rester",
        title: "Rester — to stay / remain",
        tag: "regular -er / être in passé composé",
        descriptionHtml: "<strong>Rester</strong> follows the regular -er present pattern and uses <strong>être</strong> in passé composé: <strong>nous sommes restés</strong>.",
        rows: resterRows
      },
      {
        key: "tomber",
        group: "regularEr",
        label: "tomber",
        title: "Tomber — to fall",
        tag: "regular -er / être in passé composé",
        descriptionHtml: "<strong>Tomber</strong> follows the regular -er present pattern and uses <strong>être</strong> in passé composé: <strong>elle est tombée</strong>. It also appears in expressions such as <strong>tomber d’accord</strong>.",
        rows: tomberRows
      },
      {
        key: "descendre",
        group: "regularRe",
        label: "descendre",
        title: "Descendre — to go down / take down",
        tag: "regular -re / auxiliary changes by use",
        descriptionHtml: "<strong>Descendre</strong> has silent singular endings: <strong>descends / descend</strong> sound like <strong>/desɑ̃/</strong>. In passé composé, going down uses <strong>être</strong>; taking something down uses <strong>avoir</strong>.",
        rows: descendreRows
      },
      {
        key: "revenir",
        group: "irregular",
        label: "revenir",
        title: "Revenir — to come back",
        tag: "venir family / être in passé composé",
        descriptionHtml: "<strong>Revenir</strong> follows the same stem pattern as <strong>venir</strong>: <strong>reviens / revient</strong>, <strong>revenons</strong>, <strong>revenez</strong>, <strong>reviennent</strong>. It uses <strong>être</strong> in passé composé.",
        rows: revenirRows
      },
      {
        key: "devenir",
        group: "irregular",
        label: "devenir",
        title: "Devenir — to become",
        tag: "venir family / être in passé composé",
        descriptionHtml: "<strong>Devenir</strong> follows the <strong>venir</strong> family pattern and means “to become.” It uses <strong>être</strong> in passé composé: <strong>ils sont devenus amis</strong>.",
        rows: devenirRows
      },
      {
        key: "naitre",
        group: "irregular",
        label: "naître",
        title: "Naître — to be born / arise",
        tag: "irregular / être in passé composé",
        descriptionHtml: "<strong>Naître</strong> changes to <strong>nais / naît</strong>, <strong>naissons</strong>, <strong>naissez</strong>, and <strong>naissent</strong>. Present-tense first- and second-person uses are uncommon outside narration; everyday personal history normally uses passé composé: <strong>je suis né(e)</strong>.",
        rows: naitreRows
      },
      {
        key: "mourir",
        group: "irregular",
        label: "mourir",
        title: "Mourir — to die",
        tag: "irregular / être in passé composé",
        descriptionHtml: "<strong>Mourir</strong> changes to <strong>meurs / meurt</strong>, <strong>mourons</strong>, <strong>mourez</strong>, and <strong>meurent</strong>. It uses <strong>être</strong> in passé composé and appears in common figurative expressions such as <strong>mourir de rire</strong>.",
        rows: mourirRows
      },
      {
        key: "falloir",
        group: "impersonal",
        label: "il faut",
        title: "Il faut — falloir",
        tag: "impersonal",
        descriptionHtml: "<strong>Falloir</strong> is only used impersonally in the present tense: <strong>il faut</strong>. It means “it is necessary / one must.” In the negative, <strong>il ne faut pas</strong> often means “must not / should not.”",
        rows: falloirRows
      },
      {
        key: "impersonalValoir",
        group: "impersonal",
        label: "il vaut / il vaut mieux",
        syncInfinitive: "valoir",
        title: "Il vaut / Il vaut mieux — valoir",
        tag: "worth / impersonal recommendation",
        descriptionHtml: "<strong>Il vaut</strong> means “it is worth” when <strong>il</strong> refers to a masculine object: <strong>Ce vélo ? Il vaut cent euros.</strong> The impersonal expression <strong>il vaut mieux</strong> means “it is better / preferable”: use an infinitive directly (<strong>il vaut mieux partir</strong>) or <strong>que + subjunctive</strong> (<strong>il vaut mieux que tu partes</strong>). <strong>Il vaut mieux ne pas partir seul</strong> means “It is better not to leave alone.” Compare <strong>il faut</strong> (necessity) with <strong>il vaut mieux</strong> (preference). This card focuses on the <strong>il</strong> expressions; <strong>valoir</strong> also has personal forms. Learn <strong>il valait mieux</strong>, <strong>il vaudra mieux</strong>, <strong>il vaudrait mieux</strong>, and <strong>il a mieux valu</strong>. No imperative is taught for this expression.",
        rows: impersonalValoirRows
      },
      {
        key: "ilYA",
        group: "impersonal",
        label: "il y a",
        title: "Il y a — there is / there are",
        tag: "impersonal",
        descriptionHtml: "<strong>Il y a</strong> is a fixed expression meaning “there is / there are.” In inversion questions, it becomes <strong>Y a-t-il ... ?</strong>",
        rows: ilYARows
      },
      {
        key: "impersonalFaire",
        group: "impersonal",
        label: "il fait / ça fait",
        syncInfinitive: "faire",
        title: "Il fait / Ça fait — impersonal faire",
        tag: "weather / duration / effect",
        descriptionHtml: "Use <strong>il fait</strong> for weather and temperature: <strong>Il fait chaud.</strong> Use <strong>ça fait + duration + que</strong> for elapsed time and <strong>ça fait + expression</strong> for an effect or feeling: <strong>Ça fait deux ans que...</strong>, <strong>Ça fait du bien.</strong>",
        rows: impersonalFaireRows
      },
      {
        key: "impersonalEtre",
        group: "impersonal",
        label: "il est",
        title: "Il est — être",
        tag: "impersonal",
        descriptionHtml: "Use <strong>il est</strong> for time and some fixed impersonal descriptions. For time, the question form can use inversion: <strong>Est-il huit heures ?</strong>",
        rows: impersonalEtreRows
      },
      {
        key: "pleuvoir",
        group: "impersonal",
        label: "il pleut",
        syncInfinitive: "pleuvoir",
        title: "Il pleut — pleuvoir",
        tag: "weather / impersonal",
        descriptionHtml: "<strong>Pleuvoir</strong> is normally impersonal: use the fixed subject <strong>il</strong> for weather. Learn its common tense forms together: <strong>il pleut</strong> (present), <strong>il pleuvait</strong> (imparfait), and <strong>il a plu</strong> (passé composé). Its imperative is not used.",
        rows: pleuvoirRows
      },
      {
        key: "sAgir",
        group: "impersonal",
        label: "il s’agit de",
        syncInfinitive: "s’agir",
        syncTenseGroup: "ir",
        title: "Il s’agit de — to be about / be a matter of",
        tag: "impersonal / pronominal",
        descriptionHtml: "<strong>Il s’agit de</strong> introduces what something concerns: “it is about / it is a matter of.” This pronominal expression is impersonal: always use <strong>il</strong>, even before a plural noun. Use <strong>de + noun</strong> or <strong>de + infinitive</strong>; before an infinitive it can express what needs to be done. <strong>De</strong> becomes <strong>d’</strong> before a vowel, and <strong>de + le / les</strong> becomes <strong>du / des</strong>. Learn <strong>il ne s’agit pas de</strong> and <strong>De quoi s’agit-il ?</strong> (“What is it about?”). The past uses <strong>être</strong>: <strong>il s’est agi de</strong>. There is no imperative.",
        rows: sAgirRows
      },
      {
        key: "seLaver",
        group: "pronominal",
        label: "se laver",
        title: "Se laver — to wash oneself",
        descriptionHtml: "<strong>Se laver</strong> is useful for daily routines. With body parts, French often says <strong>se laver les mains</strong>. The base verb <strong>laver</strong> means “to wash” something or someone: <strong>Je lave la voiture.</strong>",
        rows: seLaverRows
      },
      {
        key: "seLever",
        group: "pronominal",
        label: "se lever",
        title: "Se lever — to get up",
        descriptionHtml: "<strong>Se lever</strong> changes spelling in the singular and third-person plural: <strong>lève</strong>, but <strong>levons</strong> and <strong>levez</strong>. The base verb <strong>lever</strong> means “to lift / raise”: <strong>Je lève la main.</strong>",
        rows: seLeverRows
      },
      {
        key: "seReposer",
        group: "pronominal",
        label: "se reposer",
        title: "Se reposer — to rest",
        descriptionHtml: "<strong>Se reposer</strong> follows the regular -er pattern after the reflexive pronoun. The base verb <strong>reposer</strong> can mean “to put back / set down” something: <strong>Je repose le livre sur la table.</strong>",
        rows: seReposerRows
      },
      {
        key: "sAppeler",
        group: "pronominal",
        label: "s’appeler",
        title: "S’appeler — to be called / be named",
        descriptionHtml: "<strong>S’appeler</strong> is the correct spelling. Notice <strong>je m’appelle</strong>, <strong>nous nous appelons</strong>, and <strong>ils s’appellent</strong>. The base verb <strong>appeler</strong> means “to call” someone: <strong>J’appelle ma mère.</strong>",
        rows: sAppelerRows
      },
      {
        key: "sHabiller",
        group: "pronominal",
        label: "s’habiller",
        title: "S’habiller — to get dressed",
        descriptionHtml: "<strong>S’habiller</strong> elides before the mute h: <strong>je m’habille</strong>, <strong>tu t’habilles</strong>, <strong>il s’habille</strong>. The base verb <strong>habiller</strong> means “to dress” someone: <strong>J’habille mon enfant.</strong>",
        rows: sHabillerRows
      },
      {
        key: "seTrouver",
        group: "pronominal",
        label: "se trouver",
        title: "Se trouver — to be located / find oneself",
        descriptionHtml: "<strong>Se trouver</strong> often means “to be located” for places and things: <strong>Le musée se trouve au centre-ville.</strong> The base verb <strong>trouver</strong> means “to find” or “to think/find something to be”: <strong>Je trouve la clé.</strong>",
        rows: seTrouverRows
      },
      {
        key: "sePasser",
        group: "pronominal",
        label: "se passer",
        title: "Se passer — to happen / go / do without",
        descriptionHtml: "<strong>Se passer</strong> means “to happen” (<strong>Que se passe-t-il ?</strong>) or describes how something goes (<strong>La réunion se passe bien.</strong>). With <strong>de</strong>, it means “to do / manage without”: <strong>Je me passe de voiture.</strong> The base verb <strong>passer</strong> has several other meanings, including “to pass,” “to spend,” and “to stop by.”",
        rows: sePasserRows
      },
      {
        key: "sePromener",
        group: "pronominal",
        label: "se promener",
        title: "Se promener — to take a walk / stroll",
        descriptionHtml: "<strong>Se promener</strong> means “to take a walk / stroll.” It changes spelling in the singular and third-person plural: <strong>je me promène</strong>, <strong>nous nous promenons</strong>, <strong>ils se promènent</strong>. The base verb <strong>promener</strong> means “to walk / take someone or something out”: <strong>Je promène le chien.</strong>",
        rows: sePromenerRows
      },
      {
        key: "seRappeler",
        group: "pronominal",
        label: "se rappeler",
        title: "Se rappeler — to remember",
        descriptionHtml: "<strong>Se rappeler</strong> takes a direct object: <strong>se rappeler quelque chose / quelqu’un</strong>, without <strong>de</strong>. Compare <strong>se souvenir de quelque chose</strong>. Use <strong>je me le rappelle</strong>, not <strong><em>je m’en rappelle</em></strong>, in careful standard French. The base verb <strong>rappeler</strong> means “to call back / remind”: <strong>Je rappelle ma mère ce soir.</strong>",
        rows: seRappelerRows
      },
      {
        key: "sAimer",
        group: "pronominal",
        label: "s’aimer",
        title: "S’aimer — to love oneself / each other",
        descriptionHtml: "<strong>S’aimer</strong> can mean “to love oneself,” but with a plural subject it often means “to love each other.” The base verb <strong>aimer</strong> means “to love / like” someone or something: <strong>J’aime ce film.</strong>",
        rows: sAimerRows
      },
      {
        key: "seConnaitre",
        group: "pronominal",
        label: "se connaître",
        title: "Se connaître — to know oneself / each other",
        descriptionHtml: "<strong>Se connaître</strong> means “to know oneself,” and with a plural subject it often means “to know each other / be acquainted.” The base verb <strong>connaître</strong> means “to know / be familiar with” a person, place, or thing: <strong>Je connais Marie.</strong>",
        rows: seConnaitreRows
      },
      {
        key: "seMarier",
        group: "pronominal",
        label: "se marier",
        title: "Se marier — to get married",
        descriptionHtml: "<strong>Se marier</strong> means “to get married”; use <strong>se marier avec quelqu’un</strong> to name the partner. The base verb <strong>marier</strong> means “to marry” someone in the sense of performing or arranging a marriage: <strong>Le maire marie les deux personnes.</strong>",
        rows: seMarierRows
      },
      {
        key: "seVoir",
        group: "pronominal",
        label: "se voir",
        title: "Se voir — to see oneself / each other",
        descriptionHtml: "<strong>Se voir</strong> means “to see oneself” or, with a plural subject, “to see each other / meet.” The base verb <strong>voir</strong> means “to see”: <strong>Je vois la gare.</strong>",
        rows: seVoirRows
      },
      {
        key: "seRegarder",
        group: "pronominal",
        label: "se regarder",
        title: "Se regarder — to look at oneself / each other",
        descriptionHtml: "<strong>Se regarder</strong> means “to look at oneself” or “to look at each other.” The base verb <strong>regarder</strong> means “to watch / look at”: <strong>Je regarde un film.</strong>",
        rows: seRegarderRows
      },
      {
        key: "seDire",
        group: "pronominal",
        label: "se dire",
        title: "Se dire — to say to oneself / each other",
        descriptionHtml: "<strong>Se dire</strong> means “to say to oneself” or “to say to each other.” The base verb <strong>dire</strong> means “to say / tell”: <strong>Je dis bonjour à mon voisin.</strong> In passé composé, <strong>se</strong> is normally indirect in <strong>dire quelque chose à quelqu’un</strong>, so use <strong>ils se sont dit bonjour</strong> (no agreement).",
        rows: seDireRows
      },
      {
        key: "seVendre",
        group: "pronominal",
        label: "se vendre",
        title: "Se vendre — to market oneself / sell",
        descriptionHtml: "<strong>Se vendre</strong> can literally mean “to sell oneself,” but it is also a common middle/passive structure: <strong>Ce livre se vend bien.</strong> (“This book sells well.”) The base verb <strong>vendre</strong> means “to sell” something: <strong>Je vends mon vélo.</strong>",
        rows: seVendreRows
      },
      {
        key: "seSouvenir",
        group: "pronominal",
        label: "se souvenir",
        title: "Se souvenir de — to remember",
        descriptionHtml: "<strong>Se souvenir de</strong> means “to remember.” It is a fixed pronominal verb; modern French does not use a standalone verb <strong><em>souvenir</em></strong>. Always keep <strong>de</strong>: <strong>Je me souviens de son nom.</strong>",
        rows: seSouvenirRows
      },
      {
        key: "sEnvoler",
        group: "pronominal",
        label: "s’envoler",
        title: "S’envoler — to fly away / take off",
        descriptionHtml: "<strong>S’envoler</strong> means “to fly away / take off,” for birds, planes, or figurative hopes. The base verb <strong>voler</strong> means “to fly” and can also mean “to steal”: <strong>L’oiseau vole au-dessus du parc.</strong>",
        rows: sEnvolerRows
      },
      {
        key: "rever",
        group: "regularEr",
        label: "rêver",
        title: "Rêver — to dream",
        tag: "regular -er",
        descriptionHtml: "<strong>Rêver de</strong> means “to dream of.” The written circumflex stays in every present form: <strong>je rêve</strong>, <strong>nous rêvons</strong>, <strong>vous rêvez</strong>.",
        rows: reverRows
      },
      {
        key: "arreter",
        group: "regularEr",
        label: "arrêter",
        title: "Arrêter — to stop",
        tag: "regular -er",
        descriptionHtml: "<strong>Arrêter</strong> can take a direct object (<strong>arrêter la voiture</strong>) or use <strong>arrêter de + infinitive</strong> to mean “to stop doing.” The written circumflex stays in every present form: <strong>j’arrête</strong>, <strong>nous arrêtons</strong>, <strong>vous arrêtez</strong>.",
        rows: arreterRows
      },
      {
        key: "sAssumer",
        group: "pronominal",
        label: "s’assumer",
        title: "S’assumer — to accept / own oneself",
        descriptionHtml: "<strong>S’assumer</strong> means “to accept / own oneself,” often in the sense of being comfortable with who one is. The base verb <strong>assumer</strong> means “to accept responsibility for / take on”: <strong>J’assume mes choix.</strong>",
        rows: sAssumerRows
      },
      {
        key: "sEnnuyer",
        group: "pronominal",
        label: "s’ennuyer",
        title: "S’ennuyer — to be bored",
        descriptionHtml: "<strong>S’ennuyer</strong> means “to be bored.” The base verb <strong>ennuyer</strong> means “to bore” someone: <strong>Ce film m’ennuie.</strong> Notice the spelling: <strong>je m’ennuie</strong>, but <strong>nous nous ennuyons</strong>.",
        rows: sEnnuyerRows
      },
      {
        key: "seDetendre",
        group: "pronominal",
        label: "se détendre",
        title: "Se détendre — to relax",
        descriptionHtml: "<strong>Se détendre</strong> means “to relax.” The base verb <strong>détendre</strong> means “to loosen / relax” something: <strong>Je détends mes épaules.</strong>",
        rows: seDetendreRows
      },
      {
        key: "seCalmer",
        group: "pronominal",
        label: "se calmer",
        title: "Se calmer — to calm down",
        descriptionHtml: "<strong>Se calmer</strong> means “to calm down.” The base verb <strong>calmer</strong> means “to calm” someone or something: <strong>Je calme le bébé.</strong>",
        rows: seCalmerRows
      },
      {
        key: "seBaigner",
        group: "pronominal",
        label: "se baigner",
        title: "Se baigner — to swim / bathe",
        descriptionHtml: "<strong>Se baigner</strong> means “to swim / bathe,” usually with <strong>dans</strong> for the body of water. The base verb <strong>baigner</strong> means “to bathe” someone or something: <strong>Je baigne le bébé.</strong>",
        rows: seBaignerRows
      },
      {
        key: "croire",
        group: "irregular",
        label: "croire",
        title: "Croire — to believe / think",
        tag: "irregular",
        descriptionHtml: "<strong>Croire que + clause</strong> means “to believe / think that,” and <strong>croire quelqu’un</strong> means “to believe someone.” Use <strong>croire à</strong> for accepting that something exists or is possible (<strong>croire aux fantômes</strong>), and <strong>croire en</strong> for trust or faith in a person, project, or idea (<strong>croire en toi</strong>).",
        rows: croireRows
      },
      {
        key: "eteindre",
        group: "irregular",
        label: "éteindre",
        title: "Éteindre — to turn off / extinguish",
        tag: "irregular",
        descriptionHtml: "<strong>Éteindre</strong> means “to turn off” a light, device, or appliance and “to extinguish / put out” a candle or fire. Watch the stem change: <strong>éteins / éteint</strong>, <strong>éteignons / éteignez</strong>, and <strong>éteignent</strong>. Its past participle is <strong>éteint</strong>.",
        rows: eteindreRows
      },
      {
        key: "fermer",
        group: "regularEr",
        label: "fermer",
        title: "Fermer — to close / shut",
        tag: "regular -er",
        descriptionHtml: "<strong>Fermer</strong> follows the regular -er pattern. Use it for closing doors, windows, shops, books, or devices. <strong>Fermer à clé</strong> means “to lock.”",
        rows: fermerRows
      },
      {
        key: "sInquieter",
        group: "pronominal",
        label: "s’inquiéter",
        title: "S’inquiéter — to worry / be worried",
        descriptionHtml: "<strong>S’inquiéter pour quelqu’un</strong> means “to worry about someone,” while <strong>s’inquiéter de quelque chose</strong> means “to be concerned about something.” The non-pronominal verb <strong>inquiéter</strong> means “to worry” someone: <strong>Cette nouvelle inquiète Marie.</strong> Notice the accent change: <strong>je m’inquiète</strong>, but <strong>nous nous inquiétons</strong>.",
        rows: sInquieterRows
      }
    ];

    const presentVerbHighlights = {
      inciter: ["The initial vowel is nasal <strong>/ɛ̃/</strong> and c before i sounds like <strong>/s/</strong>. Compare <strong>j’incite /ʒɛ̃.sit/</strong>, <strong>nous incitons /nu.z‿ɛ̃.si.tɔ̃/</strong>, and <strong>vous incitez /vu.z‿ɛ̃.si.te/</strong>."],
      realiser: ["Pronounce <strong>é</strong> and <strong>a</strong> separately. The s between vowels sounds like <strong>/z/</strong> in <strong>réalise /ʁe.a.liz/</strong> and <strong>réalisons /ʁe.a.li.zɔ̃/</strong>."],
      partager: ["Hear <strong>/ʒ/</strong> in <strong>partage /paʁ.taʒ/</strong> and <strong>partageons /paʁ.ta.ʒɔ̃/</strong>. The added e in <strong>partageons</strong> keeps g soft and adds no separate sound."],
      affirmer: ["The two written f letters make one <strong>/f/</strong>. Compare <strong>j’affirme /ʒa.fiʁm/</strong> and <strong>nous affirmons /nu.z‿a.fiʁ.mɔ̃/</strong>."],
      exprimer: ["The x in <strong>exprimer</strong> is pronounced <strong>/ks/</strong>. Compare <strong>j’exprime /ʒɛk.spʁim/</strong>, <strong>nous exprimons /nu.z‿ɛk.spʁi.mɔ̃/</strong>, and <strong>vous exprimez /vu.z‿ɛk.spʁi.me/</strong>."],
      sExprimer: ["Elide me / te / se before the vowel: <strong>je m’exprime /ʒə mɛk.spʁim/</strong>. In <strong>nous nous exprimons /nu nu.z‿ɛk.spʁi.mɔ̃/</strong>, the second nous links to the verb."],
      elire: ["The final s and t are silent in <strong>élis / élit /e.li/</strong>. Hear <strong>/z/</strong> in <strong>élisons /e.li.zɔ̃/</strong> and <strong>élisent /e.liz/</strong>. The participle is <strong>élu /e.ly/</strong>."],
      inscrire: ["The short forms <strong>inscris / inscrit /ɛ̃s.kʁi/</strong> have no /v/. Hear /v/ in <strong>inscrivons /ɛ̃s.kʁi.vɔ̃/</strong> and <strong>inscrivent /ɛ̃s.kʁiv/</strong>. In the participle <strong>inscrit</strong> the t is silent, but you hear it in feminine <strong>inscrite /ɛ̃s.kʁit/</strong>."],
      sInscrire: ["Keep <strong>s’</strong> before the vowel in <strong>elle s’inscrit /ɛl sɛ̃s.kʁi/</strong>. Hear liaison and /v/ in <strong>nous nous inscrivons /nu nu.z‿ɛ̃s.kʁi.vɔ̃/</strong>. At the end of feminine <strong>inscrite</strong>, pronounce the /t/."],
      fournir: ["The short forms <strong>fournis / fournit /fuʁ.ni/</strong> have silent endings. Hear <strong>/s/</strong> in <strong>fournissons /fuʁ.ni.sɔ̃/</strong> and <strong>fournissent /fuʁ.nis/</strong>."],
      evoquer: ["Keep <strong>é</strong>, pronounced <strong>/e/</strong>, in every form. The written qu represents <strong>/k/</strong>: <strong>évoque / évoques / évoquent /e.vɔk/</strong>, <strong>évoquons /e.vɔ.kɔ̃/</strong>, <strong>évoquez /e.vɔ.ke/</strong>. Hear liaison in <strong>nous évoquons /nu.z‿e.vɔ.kɔ̃/</strong>."],
      remarquer: ["The qu represents <strong>/k/</strong>; keep the u in every spelling. The short forms <strong>remarque / remarques / remarquent</strong> sound alike: <strong>/ʁə.maʁk/</strong>. Contrast <strong>remarquons /ʁə.maʁ.kɔ̃/</strong> and <strong>remarquez /ʁə.maʁ.ke/</strong>."],
      destiner: ["The t stays audible: <strong>destine / destines / destinent /dɛs.tin/</strong>. Contrast <strong>destinons /dɛs.ti.nɔ̃/</strong> and <strong>destinez /dɛs.ti.ne/</strong>. The infinitive and participle sound alike: <strong>destiner / destiné /dɛs.ti.ne/</strong>."],
      empecher: ["Keep <strong>ê</strong>, pronounced <strong>/ɛ/</strong>, and the nasal initial vowel <strong>/ɑ̃/</strong>: <strong>empêche /ɑ̃.pɛʃ/</strong>. The written ch is <strong>/ʃ/</strong>. Hear liaison in <strong>nous empêchons /nu.z‿ɑ̃.pɛ.ʃɔ̃/</strong>."],
      sEmpecher: ["Elide me / te / se before the vowel: <strong>je m’empêche /ʒə mɑ̃.pɛʃ/</strong>, <strong>elle s’empêche /ɛl sɑ̃.pɛʃ/</strong>. In <strong>nous nous empêchons /nu nu.z‿ɑ̃.pɛ.ʃɔ̃/</strong>, only the second nous links to the verb."],
      emmener: ["Distinguish short <strong>emmène / emmènent /ɑ̃.mɛn/</strong> from longer <strong>emmenons /ɑ̃.mə.nɔ̃/</strong> and <strong>emmenez /ɑ̃.mə.ne/</strong>. The first vowel is nasal <strong>/ɑ̃/</strong>; pronounce the following m. The future uses <strong>è</strong>: <strong>emmènerai /ɑ̃.mɛn.ʁe/</strong>."],
      emporter: ["The first vowel is nasal <strong>/ɑ̃/</strong>: <strong>emporte /ɑ̃.pɔʁt/</strong>. Keep the pronounced <strong>/t/</strong> before silent present endings. Contrast <strong>emportons /ɑ̃.pɔʁ.tɔ̃/</strong> with <strong>emportez /ɑ̃.pɔʁ.te/</strong>."],
      amener: ["The vowel changes with the spelling: <strong>amène /a.mɛn/</strong>, but <strong>amenons /a.mə.nɔ̃/</strong> and <strong>amenez /a.mə.ne/</strong>. Elide je: <strong>j’amène /ʒa.mɛn/</strong>. Keep <strong>è</strong> in the future and conditional: <strong>amènerai</strong>, <strong>amènerais</strong>."],
      apporter: ["Keep both written p letters; they represent a single <strong>/p/</strong>: <strong>apporte /a.pɔʁt/</strong>. Pronounce the liaison <strong>/z/</strong> in <strong>nous apportons /nu.z‿a.pɔʁ.tɔ̃/</strong> and <strong>vous apportez /vu.z‿a.pɔʁ.te/</strong>."],
      decouvrir: ["Keep <strong>é</strong> in every form. The short forms <strong>découvre / découvres / découvrent</strong> sound like <strong>/de.kuvʁ/</strong>. Hear the final <strong>/ʁ/</strong>, even though the written endings are silent. The participle <strong>découvert /de.ku.vɛʁ/</strong> changes the vowel; feminine <strong>découverte /de.ku.vɛʁt/</strong> adds <strong>/t/</strong>."],
      seRencontrer: ["Keep the reflexive pronoun in every form: je me rencontre, nous nous rencontrons. The nous stem also forms the imparfait and gérondif."],
      seDonner: ["Keep the reflexive pronoun in every form: je me donne, nous nous donnons. The nous stem also forms the imparfait and gérondif."],
      sOffrir: ["Offrir uses -er-like present endings: je m’offre, nous nous offrons. The participle is offert /ɔ.fɛʁ/; a preceding feminine direct object gives offerte /ɔ.fɛʁt/."],
      seReveiller: ["Keep é and ill. The written ill represents /j/: je me réveille /ʒə mə ʁe.vɛj/. In nous nous réveillions, keep the additional written i."],
      sEnerver: ["Keep the reflexive pronoun in every form: je m’énerve, nous nous énervons. The nous stem also forms the imparfait and gérondif."],
      sAmuser: ["Keep the reflexive pronoun in every form: je m’amuse, nous nous amusons. The nous stem also forms the imparfait and gérondif."],
      seDevelopper: ["Keep both p letters in développer; they represent one /p/. The first written é is pronounced /e/."],
      baisser: ["The short forms <strong>baisse / baisses / baissent</strong> sound like <strong>/bɛs/</strong>. The written <strong>ss</strong> keeps the sound <strong>/s/</strong> between vowels. Longer forms can use <strong>/e/</strong>: <strong>baissons /be.sɔ̃/</strong>, <strong>baissez /be.se/</strong>; <strong>/ɛ/</strong> is also heard in these forms."],
      compter: ["The written <strong>p</strong> is silent; the t is audible: <strong>compte / comptes / comptent /kɔ̃t/</strong>. Compare <strong>comptons /kɔ̃.tɔ̃/</strong>, <strong>comptez /kɔ̃.te/</strong>, and <strong>compté /kɔ̃.te/</strong>. The vowel <strong>/ɔ̃/</strong> is nasal."],
      seConcentrer: ["Hear two nasal vowels in <strong>concentre /kɔ̃.sɑ̃tʁ/</strong>: the written n letters are not separate consonants. The short forms <strong>concentre / concentres / concentrent</strong> sound alike. Keep both pronouns in <strong>nous nous concentrons /nu nu kɔ̃.sɑ̃.tʁɔ̃/</strong>."],
      reduire: ["Hear <strong>/ɥi/</strong> in <strong>réduis / réduit /ʁe.dɥi/</strong>. The singular endings are silent; <strong>/z/</strong> appears in <strong>réduisons /ʁe.dɥi.zɔ̃/</strong> and <strong>réduisent /ʁe.dɥiz/</strong>. The participle <strong>réduit</strong> sounds like the present singular; feminine <strong>réduite</strong> adds <strong>/t/</strong>."],
      conduire: ["The singular <strong>conduis / conduit /kɔ̃.dɥi/</strong> has silent endings. Hear <strong>/z/</strong> in <strong>conduisons /kɔ̃.dɥi.zɔ̃/</strong> and <strong>conduisent /kɔ̃.dɥiz/</strong>. The vowel <strong>/ɔ̃/</strong> is nasal; the n is not a separate consonant. The participle is <strong>conduit /kɔ̃.dɥi/</strong>."],
      decrocher: ["Keep the acute accent in <strong>décrocher</strong>. The short forms <strong>décroche / décroches / décrochent</strong> sound like <strong>/de.kʁɔʃ/</strong>; ch is <strong>/ʃ/</strong>. Compare <strong>décrochons /de.kʁɔ.ʃɔ̃/</strong> and <strong>décrochez /de.kʁɔ.ʃe/</strong>."],
      raccrocher: ["The written <strong>cc</strong> is pronounced as a single <strong>/k/</strong>, and ch is <strong>/ʃ/</strong>: <strong>raccroche /ʁa.kʁɔʃ/</strong>. Keep both c letters in every form: <strong>raccrochons</strong>, <strong>raccroché</strong>."],
      sArreter: ["Keep <strong>ê</strong> and pronounce <strong>/ɛ/</strong> in <strong>arrête /a.ʁɛt/</strong>. Elide the reflexive pronoun: <strong>je m’arrête /ʒə ma.ʁɛt/</strong>. In <strong>nous nous arrêtons /nu nu.z‿a.ʁɛ.tɔ̃/</strong>, only the second nous links to the verb with <strong>/z/</strong>."],
      manquer: ["The short forms <strong>manque / manques / manquent</strong> all sound like <strong>/mɑ̃k/</strong>. Keep the nasal vowel <strong>/ɑ̃/</strong> and pronounce <strong>qu</strong> as <strong>/k/</strong>: <strong>manquons /mɑ̃.kɔ̃/</strong>, <strong>manquez /mɑ̃.ke/</strong>. The final <strong>é</strong> is audible in <strong>manqué /mɑ̃.ke/</strong>."],
      adapter: ["Elide je: <strong>j’adapte /ʒa.dapt/</strong>. Pronounce both <strong>/p/</strong> and <strong>/t/</strong> in <strong>adapte /a.dapt/</strong>. Hear <strong>/z/</strong> liaison in <strong>nous adaptons /nu.z‿a.dap.tɔ̃/</strong> and <strong>vous adaptez /vu.z‿a.dap.te/</strong>."],
      sAdapter: ["The reflexive pronoun elides before the vowel: <strong>je m’adapte /ʒə ma.dapt/</strong>, <strong>il s’adapte /il sa.dapt/</strong>. In <strong>nous nous adaptons /nu nu.z‿a.dap.tɔ̃/</strong>, only the second nous links to the verb with <strong>/z/</strong>."],
      dessiner: ["The written <strong>ss</strong> keeps the sound <strong>/s/</strong> between vowels. The short forms <strong>dessine / dessines / dessinent</strong> all sound like <strong>/de.sin/</strong>. Contrast <strong>dessinons /de.si.nɔ̃/</strong> with <strong>dessinez /de.si.ne/</strong>."],
      paraitre: ["The short forms <strong>parais / paraît /pa.ʁɛ/</strong> have silent endings. Hear <strong>/s/</strong> in <strong>paraissons /pa.ʁɛ.sɔ̃/</strong> and <strong>paraissent /pa.ʁɛs/</strong>. The future <strong>paraîtrai /pa.ʁɛ.tʁe/</strong> includes <strong>/t/</strong>; <strong>paru /pa.ʁy/</strong> has a different vowel."],
      plaire: ["Compare <strong>plais / plaît /plɛ/</strong> with <strong>plaisons /plɛ.zɔ̃/</strong> and <strong>plaisent /plɛz/</strong>: the s between vowels is pronounced <strong>/z/</strong>. The participle is <strong>plu /ply/</strong>; the future is <strong>plairai /plɛ.ʁe/</strong>."],
      rire: ["The short forms <strong>ris / rit / rient</strong> all sound like <strong>/ʁi/</strong>, with silent final letters. The plural forms are <strong>rions /ʁi.jɔ̃/</strong> and <strong>riez /ʁi.je/</strong>. The participle <strong>ri /ʁi/</strong> has no final s or t."],
      reagir: ["Keep the acute accent in <strong>réagir</strong> and pronounce <strong>é</strong> and <strong>a</strong> separately: <strong>/ʁe.a.ʒiʁ/</strong>. The singular <strong>réagis / réagit</strong> has silent endings; hear <strong>/s/</strong> in <strong>réagissons /ʁe.a.ʒi.sɔ̃/</strong> and <strong>réagissent /ʁe.a.ʒis/</strong>."],
      accueillir: ["The short forms <strong>accueille / accueilles / accueillent</strong> sound like <strong>/a.kœj/</strong>. Hear <strong>/j/</strong> in <strong>accueillons /a.kœ.jɔ̃/</strong> and <strong>accueillez /a.kœ.je/</strong>, with <strong>/z/</strong> liaison after nous and vous. Keep the spelling <strong>accueil-</strong>; compare <strong>accueilli /a.kœ.ji/</strong>."],
      creer: ["The silent endings in <strong>crée / crées / créent /kʁe/</strong> leave <strong>/e/</strong> audible. Contrast <strong>créons /kʁe.ɔ̃/</strong> with <strong>créions /kʁe.jɔ̃/</strong>. Keep both acute accents in <strong>créé</strong>; in <strong>créerai /kʁe.ʁe/</strong>, the unaccented <strong>e</strong> is silent."],
      allumer: ["Elide <strong>je</strong>: <strong>j’allume /ʒa.lym/</strong>. Pronounce the liaison <strong>/z/</strong> in <strong>nous allumons /nu.z‿a.ly.mɔ̃/</strong> and <strong>vous allumez /vu.z‿a.ly.me/</strong>. The written <strong>ll</strong> represents a single <strong>/l/</strong>."],
      aider: ["The short forms <strong>aide / aides / aident</strong> sound like <strong>/ɛd/</strong>. Hear <strong>/z/</strong> liaison in <strong>nous aidons /nu.z‿e.dɔ̃/</strong> and <strong>vous aidez /vu.z‿e.de/</strong>. The first vowel of the longer forms can also be pronounced <strong>/ɛ/</strong>."],
      tuer: ["The singular and <strong>ils / elles</strong> forms sound like <strong>/ty/</strong>. Before pronounced endings, <strong>u</strong> becomes the glide <strong>/ɥ/</strong>: <strong>tuons /tɥɔ̃/</strong>, <strong>tuez /tɥe/</strong>. Compare <strong>tuions /ty.jɔ̃/</strong> and <strong>tuerai /ty.ʁe/</strong>; the future’s written <strong>e</strong> is silent."],
      eviter: ["Elide <strong>je</strong> before the vowel: <strong>j’évite /ʒe.vit/</strong>. Hear the <strong>/z/</strong> liaison in <strong>nous évitons /nu.z‿e.vi.tɔ̃/</strong> and <strong>vous évitez /vu.z‿e.vi.te/</strong>. The written <strong>é</strong> stays unchanged."],
      permettre: ["The final <strong>t</strong> is silent in <strong>permets / permet /pɛʁ.mɛ/</strong>, but audible in <strong>permettons /pɛʁ.mɛ.tɔ̃/</strong> and <strong>permettent /pɛʁ.mɛt/</strong>. Keep <strong>tt</strong> in the plural present and in <strong>permettrai</strong>; the participle is <strong>permis /pɛʁ.mi/</strong>."],
      recevoir: ["Hear three stems: <strong>reçois / reçoit /ʁə.swa/</strong>, <strong>recevons /ʁə.sə.vɔ̃/</strong>, and <strong>reçoivent /ʁə.swav/</strong>. The final <strong>v</strong> is audible in <strong>reçoivent</strong>. Use <strong>ç</strong> before <strong>o / u</strong>: <strong>reçois</strong>, <strong>reçu</strong>."],
      completer: ["The vowel changes with the accent: <strong>complète / complètent /kɔ̃.plɛt/</strong>, but <strong>complétons /kɔ̃.ple.tɔ̃/</strong> and <strong>complétez /kɔ̃.ple.te/</strong>. The double written <strong>t</strong> is not needed: write <strong>complète</strong>."],
      reflechir: ["Keep both accents in <strong>réfléchir</strong>. The singular <strong>réfléchis / réfléchit /ʁe.fle.ʃi/</strong> has silent endings; hear <strong>/s/</strong> in <strong>réfléchissons /ʁe.fle.ʃi.sɔ̃/</strong> and <strong>réfléchissent /ʁe.fle.ʃis/</strong>."],
      perdre: ["The final <strong>d</strong> is silent in <strong>perds / perd /pɛʁ/</strong>, but pronounced in <strong>perdons /pɛʁ.dɔ̃/</strong>, <strong>perdez /pɛʁ.de/</strong>, and <strong>perdent /pɛʁd/</strong>."],
      etreVerb: ["The six forms use several sounds: <strong>suis /sɥi/</strong>, <strong>es / est /ɛ/</strong>, <strong>sommes /sɔm/</strong>, <strong>êtes /ɛt/</strong>, and <strong>sont /sɔ̃/</strong>. Learn each as a unit."],
      avoirVerb: ["The present changes sharply across <strong>j’ai /ʒe/</strong>, <strong>tu as /ty a/</strong>, <strong>nous avons /nu.za.vɔ̃/</strong>, and <strong>ils ont /il.zɔ̃/</strong>. Before these vowel-initial forms, the final consonant of <strong>nous, vous, ils,</strong> or <strong>elles</strong> links as <strong>/z/</strong>."],
      aller: ["Three sound patterns appear: <strong>vais /vɛ/</strong>, <strong>vas / va /va/</strong>, <strong>allons /a.lɔ̃/</strong>, <strong>allez /a.le/</strong>, and <strong>vont /vɔ̃/</strong>."],
      venir: ["The stem and vowel move across <strong>viens / vient /vjɛ̃/</strong>, <strong>venons /və.nɔ̃/</strong>, and <strong>viennent /vjɛn/</strong>."],
      revenir: ["Like <strong>venir</strong>: <strong>reviens /ʁə.vjɛ̃/</strong>, <strong>revenons /ʁə.və.nɔ̃/</strong>, and <strong>reviennent /ʁə.vjɛn/</strong> use three audible stem shapes."],
      devenir: ["Like <strong>venir</strong>: <strong>deviens /də.vjɛ̃/</strong>, <strong>devenons /də.və.nɔ̃/</strong>, and <strong>deviennent /də.vjɛn/</strong> use three audible stem shapes."],
      tenir: ["The <strong>venir</strong> pattern repeats: <strong>tiens / tient /tjɛ̃/</strong>, <strong>tenons /tə.nɔ̃/</strong>, and <strong>tiennent /tjɛn/</strong>."],
      prendre: ["Hear three present stems: <strong>prends / prend /pʁɑ̃/</strong>, <strong>prenons /pʁə.nɔ̃/</strong>, and <strong>prennent /pʁɛn/</strong>. The final <strong>d</strong> in the singular is silent."],
      apprendre: ["The same sound pattern appears in <strong>apprends /a.pʁɑ̃/</strong>, <strong>apprenons /a.pʁə.nɔ̃/</strong>, and <strong>apprennent /a.pʁɛn/</strong>."],
      comprendre: ["The same sound pattern appears in <strong>comprends /kɔ̃.pʁɑ̃/</strong>, <strong>comprenons /kɔ̃.pʁə.nɔ̃/</strong>, and <strong>comprennent /kɔ̃.pʁɛn/</strong>."],
      faire: ["Pronunciation changes noticeably: <strong>fais / fait /fɛ/</strong>, <strong>faisons /fə.zɔ̃/</strong>, <strong>faites /fɛt/</strong>, and <strong>font /fɔ̃/</strong>."],
      mettre: ["The final consonants are silent in <strong>mets / met /mɛ/</strong>, but the <strong>t</strong> is pronounced in <strong>mettons /mɛ.tɔ̃/</strong>, <strong>mettez /mɛ.te/</strong>, and <strong>mettent /mɛt/</strong>."],
      devoir: ["Three stem sounds appear: <strong>dois / doit /dwa/</strong>, <strong>devons /də.vɔ̃/</strong>, <strong>devez /də.ve/</strong>, and <strong>doivent /dwav/</strong>."],
      pouvoir: ["Compare <strong>peux / peut /pø/</strong>, <strong>pouvons / pouvez /pu.v-/</strong>, and <strong>peuvent /pœv/</strong>. Formal inversion uses <strong>Puis-je... ? /pɥiʒ/</strong>."],
      vouloir: ["Compare <strong>veux / veut /vø/</strong>, <strong>voulons /vu.lɔ̃/</strong>, <strong>voulez /vu.le/</strong>, and <strong>veulent /vœl/</strong>."],
      savoir: ["The stem changes across <strong>sais / sait /sɛ/</strong>, <strong>savons /sa.vɔ̃/</strong>, <strong>savez /sa.ve/</strong>, and <strong>savent /sav/</strong>."],
      connaitre: ["The final consonant becomes audible in plural forms: <strong>connais / connaît /kɔ.nɛ/</strong>, but <strong>connaissons /kɔ.nɛ.sɔ̃/</strong> and <strong>connaissent /kɔ.nɛs/</strong>."],
      seConnaitre: ["The same contrast appears after the reflexive pronoun: <strong>se connaît /kɔ.nɛ/</strong>, but <strong>nous nous connaissons /kɔ.nɛ.sɔ̃/</strong> and <strong>se connaissent /kɔ.nɛs/</strong>."],
      croire: ["The singular and ils/elles forms use <strong>/kʁwa/</strong>. The pronounced <strong>y</strong> creates <strong>/j/</strong> in <strong>croyons /kʁwa.jɔ̃/</strong> and <strong>croyez /kʁwa.je/</strong>."],
      voir: ["The singular and ils/elles forms use <strong>/vwa/</strong>, while <strong>voyons /vwa.jɔ̃/</strong> and <strong>voyez /vwa.je/</strong> add the audible <strong>/j/</strong>."],
      seVoir: ["The singular and ils/elles forms use <strong>/vwa/</strong>, while <strong>nous nous voyons /vwa.jɔ̃/</strong> and <strong>vous vous voyez /vwa.je/</strong> add <strong>/j/</strong>."],
      boire: ["Three sounds appear: <strong>bois / boit /bwa/</strong>, <strong>buvons /by.vɔ̃/</strong>, <strong>buvez /by.ve/</strong>, and <strong>boivent /bwav/</strong>."],
      dire: ["Compare <strong>dis / dit /di/</strong>, <strong>disons /di.zɔ̃/</strong>, <strong>dites /dit/</strong>, and <strong>disent /diz/</strong>. The vous form is not <strong>*disez</strong>."],
      seDire: ["Compare <strong>se dit /di/</strong>, <strong>nous nous disons /di.zɔ̃/</strong>, <strong>vous vous dites /dit/</strong>, and <strong>se disent /diz/</strong>."],
      suivre: ["The singular stops at <strong>/sɥi/</strong> in <strong>suis / suit</strong>. The stem-final <strong>v</strong> becomes audible in <strong>suivons /sɥi.vɔ̃/</strong> and <strong>suivent /sɥiv/</strong>."],
      vivre: ["The final <strong>v</strong> is absent from <strong>vis / vit /vi/</strong> but audible in <strong>vivons /vi.vɔ̃/</strong> and <strong>vivent /viv/</strong>."],
      ecrire: ["The stem-final <strong>v</strong> appears in plural forms: <strong>écris / écrit /e.kʁi/</strong>, but <strong>écrivons /e.kʁi.vɔ̃/</strong> and <strong>écrivent /e.kʁiv/</strong>."],
      lire: ["The stem-final <strong>s</strong> becomes <strong>/z/</strong> in plural forms: <strong>lis / lit /li/</strong>, but <strong>lisons /li.zɔ̃/</strong> and <strong>lisent /liz/</strong>."],
      naitre: ["The singular is <strong>nais / naît /nɛ/</strong>; the <strong>s</strong> becomes audible in <strong>naissons /nɛ.sɔ̃/</strong> and <strong>naissent /nɛs/</strong>."],
      mourir: ["The vowel changes between <strong>meurs / meurent /mœʁ/</strong>, <strong>mourons /mu.ʁɔ̃/</strong>, and <strong>mourez /mu.ʁe/</strong>."],
      acheter: ["The open vowel appears in <strong>achète /a.ʃɛt/</strong> and <strong>achètent /a.ʃɛt/</strong>. With pronounced endings, the unstressed <strong>e</strong> weakens or disappears: <strong>achetons /aʃ.tɔ̃/</strong>, <strong>achetez /aʃ.te/</strong>."],
      preferer: ["The second vowel changes with the accent: <strong>préfère /pʁe.fɛʁ/</strong> uses open <strong>/ɛ/</strong>, while <strong>préférons /pʁe.fe.ʁɔ̃/</strong> and <strong>préférez /pʁe.fe.ʁe/</strong> use closed <strong>/e/</strong>."],
      essayer: ["Before a silent ending, this app writes <strong>essaie / essaient /e.sɛ/</strong>; before pronounced endings, keep <strong>y</strong> and hear <strong>/j/</strong>: <strong>essayons /e.sɛ.jɔ̃/</strong>, <strong>essayez /e.sɛ.je/</strong>. The variants <strong>essaye / essayent</strong> are also accepted."],
      jouer: ["The vowel sequence contracts in singular and ils/elles forms: <strong>joue / jouent /ʒu/</strong>. Before pronounced endings, hear <strong>/w/</strong>: <strong>jouons /ʒwɔ̃/</strong>, <strong>jouez /ʒwe/</strong>."],
      bouger: ["The added <strong>e</strong> in <strong>nous bougeons /bu.ʒɔ̃/</strong> keeps <strong>g</strong> soft; it does not add another syllable. Before <strong>-ions / -iez</strong>, use <strong>bougions / bougiez</strong>."],
      manger: ["The added <strong>e</strong> in <strong>nous mangeons /mɑ̃.ʒɔ̃/</strong> keeps <strong>g</strong> soft; it does not add another syllable."],
      changer: ["The added <strong>e</strong> in <strong>nous changeons /ʃɑ̃.ʒɔ̃/</strong> keeps <strong>g</strong> soft; it does not add another syllable."],
      voyager: ["The added <strong>e</strong> in <strong>nous voyageons /vwa.ja.ʒɔ̃/</strong> keeps <strong>g</strong> soft; it does not add another syllable."],
      nager: ["The added <strong>e</strong> in <strong>nous nageons /na.ʒɔ̃/</strong> keeps <strong>g</strong> soft; it does not add another syllable."],
      commencer: ["The cedilla keeps the same <strong>/s/</strong> sound before <strong>o</strong>: <strong>commence /kɔ.mɑ̃s/</strong> and <strong>commençons /kɔ.mɑ̃.sɔ̃/</strong>."],
      offrir: ["Despite ending in <strong>-ir</strong>, <strong>offrir</strong> uses present endings like an <strong>-er</strong> verb: <strong>j’offre, nous offrons, ils offrent</strong>."],
      ouvrir: ["Despite ending in <strong>-ir</strong>, <strong>ouvrir</strong> uses present endings like an <strong>-er</strong> verb: <strong>j’ouvre, nous ouvrons, ils ouvrent</strong>."],
      eteindre: ["The nasal singular is <strong>éteins / éteint /e.tɛ̃/</strong>. The stem changes to pronounced <strong>/ɲ/</strong> in <strong>éteignons /e.tɛ.ɲɔ̃/</strong>, <strong>éteignez /e.tɛ.ɲe/</strong>, and <strong>éteignent /e.tɛɲ/</strong>."],
      seLever: ["The vowel opens in <strong>lève / lèvent /lɛv/</strong>, but becomes <strong>/ə/</strong> before pronounced endings: <strong>levons /lə.vɔ̃/</strong>, <strong>levez /lə.ve/</strong>."],
      sAppeler: ["The doubled <strong>ll</strong> marks the open vowel in <strong>appelle / appellent /a.pɛl/</strong>. Compare <strong>appelons /a.pə.lɔ̃/</strong> and <strong>appelez /a.pə.le/</strong>."],
      sePromener: ["The vowel opens in <strong>promène / promènent /pʁɔ.mɛn/</strong>. Compare <strong>promenons /pʁɔm.nɔ̃/</strong> and <strong>promenez /pʁɔm.ne/</strong>."],
      seRappeler: ["The doubled <strong>ll</strong> marks the open vowel in <strong>rappelle / rappellent /ʁa.pɛl/</strong>. Compare <strong>rappelons /ʁa.pə.lɔ̃/</strong> and <strong>rappelez /ʁa.pə.le/</strong>."],
      seMarier: ["Before a pronounced vowel ending, <strong>i</strong> becomes the glide <strong>/j/</strong>: <strong>se marie /ma.ʁi/</strong>, but <strong>nous nous marions /ma.ʁjɔ̃/</strong> and <strong>vous vous mariez /ma.ʁje/</strong>."],
      seVendre: ["The final <strong>d</strong> is silent in <strong>se vend /vɑ̃/</strong> but audible in <strong>nous nous vendons /vɑ̃.dɔ̃/</strong> and <strong>se vendent /vɑ̃d/</strong>."],
      seSouvenir: ["Like <strong>venir</strong>: <strong>se souvient /su.vjɛ̃/</strong>, <strong>nous nous souvenons /su.və.nɔ̃/</strong>, and <strong>se souviennent /su.vjɛn/</strong> use three audible stem shapes."],
      sEnnuyer: ["The <strong>y</strong> becomes <strong>i</strong> before silent <strong>e</strong>: <strong>s’ennuie /ɑ̃.nɥi/</strong>. It stays <strong>y</strong> and adds <strong>/j/</strong> before pronounced endings: <strong>ennuyons /ɑ̃.nɥi.jɔ̃/</strong>, <strong>ennuyez /ɑ̃.nɥi.je/</strong>."],
      sInquieter: ["The accent signals a real vowel change: <strong>inquiète / inquiètent /ɛ̃.kjɛt/</strong> use open <strong>/ɛ/</strong>, while <strong>inquiétons /ɛ̃.kje.tɔ̃/</strong> and <strong>inquiétez /ɛ̃.kje.te/</strong> use closed <strong>/e/</strong>."],
      seDetendre: ["The final <strong>d</strong> is silent in <strong>se détend /de.tɑ̃/</strong> but audible in <strong>nous nous détendons /de.tɑ̃.dɔ̃/</strong> and <strong>se détendent /de.tɑ̃d/</strong>."]
    };

    verbStudyItems.forEach(item => {
      item.presentHighlights = presentVerbHighlights[item.key] || [];
    });

    const verbConfigs = [
      ...grammarVerbConfigs,
      ...verbStudyItems.map(item => ({
        tab: "verbs",
        group: item.group,
        label: item.label,
        tableId: item.tableId || `${item.key}Table`,
        rows: item.rows
      }))
    ];

    const verbPhraseIpa = {
      "je suis": "/ʒə sɥi/",
      "tu es": "/ty ɛ/",
      "il est": "/il ɛ/",
      "il faut": "/il fo/",
      "il y a": "/il i.ja/",
      "il fait": "/il fɛ/",
      "elle est": "/ɛl ɛ/",
      "nous sommes": "/nu sɔm/",
      "on est": "/ɔ̃.nɛ/",
      "vous êtes": "/vu.zɛt/",
      "ils sont": "/il sɔ̃/",
      "elles sont": "/ɛl sɔ̃/",

      "j’ai": "/ʒe/",
      "tu as": "/ty a/",
      "il a": "/i.la/",
      "elle a": "/ɛ.la/",
      "nous avons": "/nu.za.vɔ̃/",
      "on a": "/ɔ̃.na/",
      "vous avez": "/vu.za.ve/",
      "ils ont": "/il.zɔ̃/",
      "elles ont": "/ɛl.zɔ̃/",

      "je parle": "/ʒə paʁl/",
      "tu parles": "/ty paʁl/",
      "il parle": "/il paʁl/",
      "elle parle": "/ɛl paʁl/",
      "nous parlons": "/nu paʁ.lɔ̃/",
      "vous parlez": "/vu paʁ.le/",
      "ils parlent": "/il paʁl/",
      "elles parlent": "/ɛl paʁl/",

      "je cherche": "/ʒə ʃɛʁʃ/",
      "tu cherches": "/ty ʃɛʁʃ/",
      "il cherche": "/il ʃɛʁʃ/",
      "elle cherche": "/ɛl ʃɛʁʃ/",
      "nous cherchons": "/nu ʃɛʁ.ʃɔ̃/",
      "vous cherchez": "/vu ʃɛʁ.ʃe/",
      "ils cherchent": "/il ʃɛʁʃ/",
      "elles cherchent": "/ɛl ʃɛʁʃ/",

      "je mange": "/ʒə mɑ̃ʒ/",
      "tu manges": "/ty mɑ̃ʒ/",
      "il mange": "/il mɑ̃ʒ/",
      "elle mange": "/ɛl mɑ̃ʒ/",
      "nous mangeons": "/nu mɑ̃.ʒɔ̃/",
      "vous mangez": "/vu mɑ̃.ʒe/",
      "ils mangent": "/il mɑ̃ʒ/",
      "elles mangent": "/ɛl mɑ̃ʒ/",

      "j’invite": "/ʒɛ̃.vit/",
      "tu invites": "/ty ɛ̃.vit/",
      "il invite": "/il ɛ̃.vit/",
      "elle invite": "/ɛl ɛ̃.vit/",
      "nous invitons": "/nu.zɛ̃.vi.tɔ̃/",
      "vous invitez": "/vu.zɛ̃.vi.te/",
      "ils invitent": "/il.zɛ̃.vit/",
      "elles invitent": "/ɛl.zɛ̃.vit/",

      "j’arrive": "/ʒa.ʁiv/",
      "tu arrives": "/ty a.ʁiv/",
      "il arrive": "/i.la.ʁiv/",
      "elle arrive": "/ɛ.la.ʁiv/",
      "nous arrivons": "/nu.za.ʁi.vɔ̃/",
      "vous arrivez": "/vu.za.ʁi.ve/",
      "ils arrivent": "/il.za.ʁiv/",
      "elles arrivent": "/ɛl.za.ʁiv/",

      "je finis": "/ʒə fi.ni/",
      "tu finis": "/ty fi.ni/",
      "il finit": "/il fi.ni/",
      "elle finit": "/ɛl fi.ni/",
      "nous finissons": "/nu fi.ni.sɔ̃/",
      "vous finissez": "/vu fi.ni.se/",
      "ils finissent": "/il fi.nis/",
      "elles finissent": "/ɛl fi.nis/",

      "je choisis": "/ʒə ʃwa.zi/",
      "tu choisis": "/ty ʃwa.zi/",
      "il choisit": "/il ʃwa.zi/",
      "elle choisit": "/ɛl ʃwa.zi/",
      "nous choisissons": "/nu ʃwa.zi.sɔ̃/",
      "vous choisissez": "/vu ʃwa.zi.se/",
      "ils choisissent": "/il ʃwa.zis/",
      "elles choisissent": "/ɛl ʃwa.zis/",

      "je réussis": "/ʒə ʁe.y.si/",
      "tu réussis": "/ty ʁe.y.si/",
      "il réussit": "/il ʁe.y.si/",
      "elle réussit": "/ɛl ʁe.y.si/",
      "nous réussissons": "/nu ʁe.y.si.sɔ̃/",
      "vous réussissez": "/vu ʁe.y.si.se/",
      "ils réussissent": "/il ʁe.y.sis/",
      "elles réussissent": "/ɛl ʁe.y.sis/",

      "j’unis": "/ʒy.ni/",
      "tu unis": "/ty y.ni/",
      "il unit": "/il y.ni/",
      "elle unit": "/ɛl y.ni/",
      "nous unissons": "/nu.zy.ni.sɔ̃/",
      "vous unissez": "/vu.zy.ni.se/",
      "ils unissent": "/il.zy.nis/",
      "elles unissent": "/ɛl.zy.nis/",

      "je vais": "/ʒə vɛ/",
      "tu vas": "/ty va/",
      "il va": "/il va/",
      "elle va": "/ɛl va/",
      "nous allons": "/nu.za.lɔ̃/",
      "vous allez": "/vu.za.le/",
      "ils vont": "/il vɔ̃/",
      "elles vont": "/ɛl vɔ̃/",

      "je viens": "/ʒə vjɛ̃/",
      "tu viens": "/ty vjɛ̃/",
      "il vient": "/il vjɛ̃/",
      "elle vient": "/ɛl vjɛ̃/",
      "nous venons": "/nu və.nɔ̃/",
      "vous venez": "/vu və.ne/",
      "ils viennent": "/il vjɛn/",
      "elles viennent": "/ɛl vjɛn/",

      "je tiens": "/ʒə tjɛ̃/",
      "tu tiens": "/ty tjɛ̃/",
      "il tient": "/il tjɛ̃/",
      "elle tient": "/ɛl tjɛ̃/",
      "nous tenons": "/nu tə.nɔ̃/",
      "vous tenez": "/vu tə.ne/",
      "ils tiennent": "/il tjɛn/",
      "elles tiennent": "/ɛl tjɛn/",

      "je prends": "/ʒə pʁɑ̃/",
      "tu prends": "/ty pʁɑ̃/",
      "il prend": "/il pʁɑ̃/",
      "elle prend": "/ɛl pʁɑ̃/",
      "nous prenons": "/nu pʁə.nɔ̃/",
      "vous prenez": "/vu pʁə.ne/",
      "ils prennent": "/il pʁɛn/",
      "elles prennent": "/ɛl pʁɛn/",

      "j’apprends": "/ʒa.pʁɑ̃/",
      "tu apprends": "/ty a.pʁɑ̃/",
      "il apprend": "/i.la.pʁɑ̃/",
      "elle apprend": "/ɛ.la.pʁɑ̃/",
      "nous apprenons": "/nu.za.pʁə.nɔ̃/",
      "vous apprenez": "/vu.za.pʁə.ne/",
      "ils apprennent": "/il.za.pʁɛn/",
      "elles apprennent": "/ɛl.za.pʁɛn/",

      "je fais": "/ʒə fɛ/",
      "tu fais": "/ty fɛ/",
      "il fait": "/il fɛ/",
      "elle fait": "/ɛl fɛ/",
      "nous faisons": "/nu fə.zɔ̃/",
      "vous faites": "/vu fɛt/",
      "ils font": "/il fɔ̃/",
      "elles font": "/ɛl fɔ̃/",

      "je dois": "/ʒə dwa/",
      "tu dois": "/ty dwa/",
      "il doit": "/il dwa/",
      "elle doit": "/ɛl dwa/",
      "nous devons": "/nu də.vɔ̃/",
      "vous devez": "/vu də.ve/",
      "ils doivent": "/il dwav/",
      "elles doivent": "/ɛl dwav/",

      "je peux": "/ʒə pø/",
      "tu peux": "/ty pø/",
      "il peut": "/il pø/",
      "elle peut": "/ɛl pø/",
      "nous pouvons": "/nu pu.vɔ̃/",
      "vous pouvez": "/vu pu.ve/",
      "ils peuvent": "/il pœv/",
      "elles peuvent": "/ɛl pœv/",

      "je veux": "/ʒə vø/",
      "tu veux": "/ty vø/",
      "il veut": "/il vø/",
      "elle veut": "/ɛl vø/",
      "nous voulons": "/nu vu.lɔ̃/",
      "vous voulez": "/vu vu.le/",
      "ils veulent": "/il vœl/",
      "elles veulent": "/ɛl vœl/",

      "je sais": "/ʒə sɛ/",
      "tu sais": "/ty sɛ/",
      "il sait": "/il sɛ/",
      "elle sait": "/ɛl sɛ/",
      "nous savons": "/nu sa.vɔ̃/",
      "vous savez": "/vu sa.ve/",
      "ils savent": "/il sav/",
      "elles savent": "/ɛl sav/",

      "je connais": "/ʒə kɔ.nɛ/",
      "tu connais": "/ty kɔ.nɛ/",
      "il connaît": "/il kɔ.nɛ/",
      "elle connaît": "/ɛl kɔ.nɛ/",
      "nous connaissons": "/nu kɔ.nɛ.sɔ̃/",
      "vous connaissez": "/vu kɔ.nɛ.se/",
      "ils connaissent": "/il kɔ.nɛs/",
      "elles connaissent": "/ɛl kɔ.nɛs/",

      "je vois": "/ʒə vwa/",
      "tu vois": "/ty vwa/",
      "il voit": "/il vwa/",
      "elle voit": "/ɛl vwa/",
      "nous voyons": "/nu vwa.jɔ̃/",
      "vous voyez": "/vu vwa.je/",
      "ils voient": "/il vwa/",
      "elles voient": "/ɛl vwa/",

      "je bois": "/ʒə bwa/",
      "tu bois": "/ty bwa/",
      "il boit": "/il bwa/",
      "elle boit": "/ɛl bwa/",
      "nous buvons": "/nu by.vɔ̃/",
      "vous buvez": "/vu by.ve/",
      "ils boivent": "/il bwav/",
      "elles boivent": "/ɛl bwav/",

      "je dis": "/ʒə di/",
      "tu dis": "/ty di/",
      "il dit": "/il di/",
      "elle dit": "/ɛl di/",
      "nous disons": "/nu di.zɔ̃/",
      "vous dites": "/vu dit/",
      "ils disent": "/il diz/",
      "elles disent": "/ɛl diz/",

      "j’offre": "/ʒɔfʁ/",
      "tu offres": "/ty ɔfʁ/",
      "il offre": "/il ɔfʁ/",
      "elle offre": "/ɛl ɔfʁ/",
      "nous offrons": "/nu.zɔ.fʁɔ̃/",
      "vous offrez": "/vu.zɔ.fʁe/",
      "ils offrent": "/il.zɔfʁ/",
      "elles offrent": "/ɛl.zɔfʁ/",

      "j’ouvre": "/ʒuvʁ/",
      "tu ouvres": "/ty uvʁ/",
      "il ouvre": "/il uvʁ/",
      "elle ouvre": "/ɛl uvʁ/",
      "nous ouvrons": "/nu.zuv.ʁɔ̃/",
      "vous ouvrez": "/vu.zuv.ʁe/",
      "ils ouvrent": "/il.zuvʁ/",
      "elles ouvrent": "/ɛl.zuvʁ/",

      "j’écris": "/ʒe.kʁi/",
      "tu écris": "/ty e.kʁi/",
      "il écrit": "/il e.kʁi/",
      "elle écrit": "/ɛl e.kʁi/",
      "nous écrivons": "/nu.ze.kʁi.vɔ̃/",
      "vous écrivez": "/vu.ze.kʁi.ve/",
      "ils écrivent": "/il.ze.kʁiv/",
      "elles écrivent": "/ɛl.ze.kʁiv/",

      "je lis": "/ʒə li/",
      "tu lis": "/ty li/",
      "il lit": "/il li/",
      "elle lit": "/ɛl li/",
      "nous lisons": "/nu li.zɔ̃/",
      "vous lisez": "/vu li.ze/",
      "ils lisent": "/il liz/",
      "elles lisent": "/ɛl liz/",

      "je pars": "/ʒə paʁ/",
      "tu pars": "/ty paʁ/",
      "il part": "/il paʁ/",
      "elle part": "/ɛl paʁ/",
      "nous partons": "/nu paʁ.tɔ̃/",
      "vous partez": "/vu paʁ.te/",
      "ils partent": "/il paʁt/",
      "elles partent": "/ɛl paʁt/",

      "je dors": "/ʒə dɔʁ/",
      "tu dors": "/ty dɔʁ/",
      "il dort": "/il dɔʁ/",
      "elle dort": "/ɛl dɔʁ/",
      "nous dormons": "/nu dɔʁ.mɔ̃/",
      "vous dormez": "/vu dɔʁ.me/",
      "ils dorment": "/il dɔʁm/",
      "elles dorment": "/ɛl dɔʁm/",

      "je sors": "/ʒə sɔʁ/",
      "tu sors": "/ty sɔʁ/",
      "il sort": "/il sɔʁ/",
      "elle sort": "/ɛl sɔʁ/",
      "nous sortons": "/nu sɔʁ.tɔ̃/",
      "vous sortez": "/vu sɔʁ.te/",
      "ils sortent": "/il sɔʁt/",
      "elles sortent": "/ɛl sɔʁt/",

      "je sers": "/ʒə sɛʁ/",
      "tu sers": "/ty sɛʁ/",
      "il sert": "/il sɛʁ/",
      "elle sert": "/ɛl sɛʁ/",
      "nous servons": "/nu sɛʁ.vɔ̃/",
      "vous servez": "/vu sɛʁ.ve/",
      "ils servent": "/il sɛʁv/",
      "elles servent": "/ɛl sɛʁv/",

      "je sens": "/ʒə sɑ̃/",
      "tu sens": "/ty sɑ̃/",
      "il sent": "/il sɑ̃/",
      "elle sent": "/ɛl sɑ̃/",
      "nous sentons": "/nu sɑ̃.tɔ̃/",
      "vous sentez": "/vu sɑ̃.te/",
      "ils sentent": "/il sɑ̃t/",
      "elles sentent": "/ɛl sɑ̃t/",

      "j’habite": "/ʒa.bit/",
      "tu habites": "/ty a.bit/",
      "il habite": "/il a.bit/",
      "elle habite": "/ɛl a.bit/",
      "nous habitons": "/nu.za.bi.tɔ̃/",
      "vous habitez": "/vu.za.bi.te/",
      "ils habitent": "/il.za.bit/",
      "elles habitent": "/ɛl.za.bit/",

      "je trouve": "/ʒə tʁuv/",
      "tu trouves": "/ty tʁuv/",
      "il trouve": "/il tʁuv/",
      "elle trouve": "/ɛl tʁuv/",
      "nous trouvons": "/nu tʁu.vɔ̃/",
      "vous trouvez": "/vu tʁu.ve/",
      "ils trouvent": "/il tʁuv/",
      "elles trouvent": "/ɛl tʁuv/",

      "je regarde": "/ʒə ʁə.ɡaʁd/",
      "tu regardes": "/ty ʁə.ɡaʁd/",
      "il regarde": "/il ʁə.ɡaʁd/",
      "elle regarde": "/ɛl ʁə.ɡaʁd/",
      "nous regardons": "/nu ʁə.ɡaʁ.dɔ̃/",
      "vous regardez": "/vu ʁə.ɡaʁ.de/",
      "ils regardent": "/il ʁə.ɡaʁd/",
      "elles regardent": "/ɛl ʁə.ɡaʁd/",

      "je laisse": "/ʒə lɛs/",
      "tu laisses": "/ty lɛs/",
      "il laisse": "/il lɛs/",
      "elle laisse": "/ɛl lɛs/",
      "nous laissons": "/nu lɛ.sɔ̃/",
      "vous laissez": "/vu lɛ.se/",
      "ils laissent": "/il lɛs/",
      "elles laissent": "/ɛl lɛs/",

      "je réserve": "/ʒə ʁe.zɛʁv/",
      "tu réserves": "/ty ʁe.zɛʁv/",
      "il réserve": "/il ʁe.zɛʁv/",
      "elle réserve": "/ɛl ʁe.zɛʁv/",
      "nous réservons": "/nu ʁe.zɛʁ.vɔ̃/",
      "vous réservez": "/vu ʁe.zɛʁ.ve/",
      "ils réservent": "/il ʁe.zɛʁv/",
      "elles réservent": "/ɛl ʁe.zɛʁv/",

      "je quitte": "/ʒə kit/",
      "tu quittes": "/ty kit/",
      "il quitte": "/il kit/",
      "elle quitte": "/ɛl kit/",
      "nous quittons": "/nu ki.tɔ̃/",
      "vous quittez": "/vu ki.te/",
      "ils quittent": "/il kit/",
      "elles quittent": "/ɛl kit/",

      "je passe": "/ʒə pas/",
      "tu passes": "/ty pas/",
      "il passe": "/il pas/",
      "elle passe": "/ɛl pas/",
      "nous passons": "/nu pa.sɔ̃/",
      "vous passez": "/vu pa.se/",
      "ils passent": "/il pas/",
      "elles passent": "/ɛl pas/",

      "je commence": "/ʒə kɔ.mɑ̃s/",
      "tu commences": "/ty kɔ.mɑ̃s/",
      "il commence": "/il kɔ.mɑ̃s/",
      "elle commence": "/ɛl kɔ.mɑ̃s/",
      "nous commençons": "/nu kɔ.mɑ̃.sɔ̃/",
      "vous commencez": "/vu kɔ.mɑ̃.se/",
      "ils commencent": "/il kɔ.mɑ̃s/",
      "elles commencent": "/ɛl kɔ.mɑ̃s/",

      "je voyage": "/ʒə vwa.jaʒ/",
      "tu voyages": "/ty vwa.jaʒ/",
      "il voyage": "/il vwa.jaʒ/",
      "elle voyage": "/ɛl vwa.jaʒ/",
      "nous voyageons": "/nu vwa.ja.ʒɔ̃/",
      "vous voyagez": "/vu vwa.ja.ʒe/",
      "ils voyagent": "/il vwa.jaʒ/",
      "elles voyagent": "/ɛl vwa.jaʒ/",

      "je travaille": "/ʒə tʁa.vaj/",
      "tu travailles": "/ty tʁa.vaj/",
      "il travaille": "/il tʁa.vaj/",
      "elle travaille": "/ɛl tʁa.vaj/",
      "nous travaillons": "/nu tʁa.va.jɔ̃/",
      "vous travaillez": "/vu tʁa.va.je/",
      "ils travaillent": "/il tʁa.vaj/",
      "elles travaillent": "/ɛl tʁa.vaj/",

      "je déjeune": "/ʒə de.ʒœn/",
      "tu déjeunes": "/ty de.ʒœn/",
      "il déjeune": "/il de.ʒœn/",
      "elle déjeune": "/ɛl de.ʒœn/",
      "nous déjeunons": "/nu de.ʒœ.nɔ̃/",
      "vous déjeunez": "/vu de.ʒœ.ne/",
      "ils déjeunent": "/il de.ʒœn/",
      "elles déjeunent": "/ɛl de.ʒœn/",

      "j’achète": "/ʒa.ʃɛt/",
      "tu achètes": "/ty a.ʃɛt/",
      "il achète": "/il a.ʃɛt/",
      "elle achète": "/ɛl a.ʃɛt/",
      "nous achetons": "/nu.zaʃ.tɔ̃/",
      "vous achetez": "/vu.zaʃ.te/",
      "ils achètent": "/il.za.ʃɛt/",
      "elles achètent": "/ɛl.za.ʃɛt/",

      "je rentre": "/ʒə ʁɑ̃tʁ/",
      "tu rentres": "/ty ʁɑ̃tʁ/",
      "il rentre": "/il ʁɑ̃tʁ/",
      "elle rentre": "/ɛl ʁɑ̃tʁ/",
      "nous rentrons": "/nu ʁɑ̃.tʁɔ̃/",
      "vous rentrez": "/vu ʁɑ̃.tʁe/",
      "ils rentrent": "/il ʁɑ̃tʁ/",
      "elles rentrent": "/ɛl ʁɑ̃tʁ/",

      "je demande": "/ʒə də.mɑ̃d/",
      "tu demandes": "/ty də.mɑ̃d/",
      "il demande": "/il də.mɑ̃d/",
      "elle demande": "/ɛl də.mɑ̃d/",
      "nous demandons": "/nu də.mɑ̃.dɔ̃/",
      "vous demandez": "/vu də.mɑ̃.de/",
      "ils demandent": "/il də.mɑ̃d/",
      "elles demandent": "/ɛl də.mɑ̃d/",

      "je joue": "/ʒə ʒu/",
      "tu joues": "/ty ʒu/",
      "il joue": "/il ʒu/",
      "elle joue": "/ɛl ʒu/",
      "nous jouons": "/nu ʒwɔ̃/",
      "vous jouez": "/vu ʒwe/",
      "ils jouent": "/il ʒu/",
      "elles jouent": "/ɛl ʒu/",

      "je nage": "/ʒə naʒ/",
      "tu nages": "/ty naʒ/",
      "il nage": "/il naʒ/",
      "elle nage": "/ɛl naʒ/",
      "nous nageons": "/nu na.ʒɔ̃/",
      "vous nagez": "/vu na.ʒe/",
      "ils nagent": "/il naʒ/",
      "elles nagent": "/ɛl naʒ/",

      "je me lave": "/ʒə mə lav/",
      "tu te laves": "/ty tə lav/",
      "il se lave": "/il sə lav/",
      "elle se lave": "/ɛl sə lav/",
      "nous nous lavons": "/nu nu la.vɔ̃/",
      "vous vous lavez": "/vu vu la.ve/",
      "ils se lavent": "/il sə lav/",
      "elles se lavent": "/ɛl sə lav/",

      "je me lève": "/ʒə mə lɛv/",
      "tu te lèves": "/ty tə lɛv/",
      "il se lève": "/il sə lɛv/",
      "elle se lève": "/ɛl sə lɛv/",
      "nous nous levons": "/nu nu lə.vɔ̃/",
      "vous vous levez": "/vu vu lə.ve/",
      "ils se lèvent": "/il sə lɛv/",
      "elles se lèvent": "/ɛl sə lɛv/",

      "je me repose": "/ʒə mə ʁə.poz/",
      "tu te reposes": "/ty tə ʁə.poz/",
      "il se repose": "/il sə ʁə.poz/",
      "elle se repose": "/ɛl sə ʁə.poz/",
      "nous nous reposons": "/nu nu ʁə.po.zɔ̃/",
      "vous vous reposez": "/vu vu ʁə.po.ze/",
      "ils se reposent": "/il sə ʁə.poz/",
      "elles se reposent": "/ɛl sə ʁə.poz/",

      "je m’appelle": "/ʒə ma.pɛl/",
      "tu t’appelles": "/ty ta.pɛl/",
      "il s’appelle": "/il sa.pɛl/",
      "elle s’appelle": "/ɛl sa.pɛl/",
      "nous nous appelons": "/nu nu.za.pə.lɔ̃/",
      "vous vous appelez": "/vu vu.za.pə.le/",
      "ils s’appellent": "/il sa.pɛl/",
      "elles s’appellent": "/ɛl sa.pɛl/",

      "je m’habille": "/ʒə ma.bij/",
      "tu t’habilles": "/ty ta.bij/",
      "il s’habille": "/il sa.bij/",
      "elle s’habille": "/ɛl sa.bij/",
      "nous nous habillons": "/nu nu.za.bi.jɔ̃/",
      "vous vous habillez": "/vu vu.za.bi.je/",
      "ils s’habillent": "/il sa.bij/",
      "elles s’habillent": "/ɛl sa.bij/",

      "je me trouve": "/ʒə mə tʁuv/",
      "tu te trouves": "/ty tə tʁuv/",
      "il se trouve": "/il sə tʁuv/",
      "elle se trouve": "/ɛl sə tʁuv/",
      "nous nous trouvons": "/nu nu tʁu.vɔ̃/",
      "vous vous trouvez": "/vu vu tʁu.ve/",
      "ils se trouvent": "/il sə tʁuv/",
      "elles se trouvent": "/ɛl sə tʁuv/",

      "je me promène": "/ʒə mə pʁɔ.mɛn/",
      "tu te promènes": "/ty tə pʁɔ.mɛn/",
      "il se promène": "/il sə pʁɔ.mɛn/",
      "elle se promène": "/ɛl sə pʁɔ.mɛn/",
      "nous nous promenons": "/nu nu pʁɔm.nɔ̃/",
      "vous vous promenez": "/vu vu pʁɔm.ne/",
      "ils se promènent": "/il sə pʁɔ.mɛn/",
      "elles se promènent": "/ɛl sə pʁɔ.mɛn/",

      "je tourne": "/ʒə tuʁn/",
      "tu tournes": "/ty tuʁn/",
      "il tourne": "/il tuʁn/",
      "elle tourne": "/ɛl tuʁn/",
      "nous tournons": "/nu tuʁ.nɔ̃/",
      "vous tournez": "/vu tuʁ.ne/",
      "ils tournent": "/il tuʁn/",
      "elles tournent": "/ɛl tuʁn/",

      "je coûte": "/ʒə kut/",
      "tu coûtes": "/ty kut/",
      "il coûte": "/il kut/",
      "elle coûte": "/ɛl kut/",
      "nous coûtons": "/nu ku.tɔ̃/",
      "vous coûtez": "/vu ku.te/",
      "ils coûtent": "/il kut/",
      "elles coûtent": "/ɛl kut/"
    };
