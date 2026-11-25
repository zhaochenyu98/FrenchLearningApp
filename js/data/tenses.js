    const avoirAgreementExamples = [
      { label: "COD after the participle", fr: "J’ai écrit ces lettres.", en: "I wrote these letters." },
      { label: "Feminine plural COD", fr: "Ces lettres, je les ai écrites.", en: "These letters, I wrote them." },
      { label: "Feminine singular COD", fr: "Cette lettre, je l’ai écrite.", en: "This letter, I wrote it." },
      { label: "Masculine singular COD", fr: "Ce message, je l’ai écrit.", en: "This message, I wrote it." },
      { label: "Masculine plural COD", fr: "Ces messages, je les ai écrits.", en: "These messages, I wrote them." },
      { label: "Relative que refers to les lettres", fr: "Voici les lettres que j’ai écrites.", en: "Here are the letters I wrote." },
      { label: "COI before the auxiliary", fr: "Je leur ai écrit.", en: "I wrote to them." }
    ];

    const passeComposeGroups = [
      {
        key: "er",
        title: "-er verbs → -é",
        indexTitle: "-er → -é",
        headers: {
          verb: "Verb",
          participle: "Passé composé",
          examples: "Statement / negation / question"
        },
        verbs: [
          {
            verbId: "emmener",
            infinitive: "emmener",
            infinitiveIpa: "/ɑ̃.mə.ne/",
            meaning: "to take someone along / away",
            auxiliary: "avoir",
            pastParticiple: "emmené",
            pastParticipleIpa: "/ɑ̃.mə.ne/",
            pattern: "emmener → emmené",
            note: "Use avoir despite the movement meaning. Keep e, not è, in emmené. Compare nous emmenons with j’emmène and j’emmènerai.",
            statement: { fr: "Nous avons emmené les enfants au parc.", en: "We took the children to the park." },
            negative: { fr: "Nous n’avons pas emmené les enfants au parc.", en: "We did not take the children to the park." },
            question: { fr: "Avez-vous emmené votre chien en promenade ?", en: "Did you take your dog for a walk?" }
          },
          {
            verbId: "emporter",
            infinitive: "emporter",
            infinitiveIpa: "/ɑ̃.pɔʁ.te/",
            meaning: "to take something along / away",
            auxiliary: "avoir",
            pastParticiple: "emporté",
            pastParticipleIpa: "/ɑ̃.pɔʁ.te/",
            pattern: "emporter → emporté",
            note: "Regular -er participle with avoir. Emporter emphasizes taking something with you or away; compare apporter, bringing it to a destination.",
            statement: { fr: "Nous avons emporté nos valises en partant.", en: "We took our suitcases with us when we left." },
            negative: { fr: "Nous n’avons pas emporté nos valises en partant.", en: "We did not take our suitcases with us when we left." },
            question: { fr: "Avez-vous emporté un parapluie ?", en: "Did you take an umbrella with you?" }
          },
          {
            verbId: "amener",
            infinitive: "amener",
            infinitiveIpa: "/a.mə.ne/",
            meaning: "to bring someone / lead to",
            auxiliary: "avoir",
            pastParticiple: "amené",
            pastParticipleIpa: "/a.mə.ne/",
            pattern: "amener → amené",
            note: "Use avoir despite the movement meaning. Keep e in amené. Amener usually brings someone to a destination; apporter usually brings an object.",
            statement: { fr: "Nous avons amené nos amis à la fête.", en: "We brought our friends to the party." },
            negative: { fr: "Nous n’avons pas amené nos amis à la fête.", en: "We did not bring our friends to the party." },
            question: { fr: "Avez-vous amené vos enfants ici ?", en: "Did you bring your children here?" }
          },
          {
            verbId: "apporter",
            infinitive: "apporter",
            infinitiveIpa: "/a.pɔʁ.te/",
            meaning: "to bring something / provide",
            auxiliary: "avoir",
            pastParticiple: "apporté",
            pastParticipleIpa: "/a.pɔʁ.te/",
            pattern: "apporter → apporté",
            note: "Regular -er participle with avoir. Apporter can mean bring an object or, figuratively, provide help or a solution.",
            statement: { fr: "Nous avons apporté les documents à la réunion.", en: "We brought the documents to the meeting." },
            negative: { fr: "Nous n’avons pas apporté les documents à la réunion.", en: "We did not bring the documents to the meeting." },
            question: { fr: "Avez-vous apporté une solution au problème ?", en: "Did you provide a solution to the problem?" }
          },
          {
            verbId: "baisser",
            infinitive: "baisser",
            infinitiveIpa: "/be.se/",
            meaning: "to lower / turn down / decrease",
            auxiliary: "avoir",
            pastParticiple: "baissé",
            pastParticipleIpa: "/be.se/",
            pattern: "baisser → baissé",
            note: "Regular -er participle with avoir. Use avoir both with an object (j’ai baissé le volume) and without one (les prix ont baissé).",
            statement: { fr: "Nous avons baissé le chauffage la nuit.", en: "We turned down the heating at night." },
            negative: { fr: "Nous n’avons pas baissé le chauffage la nuit.", en: "We did not turn down the heating at night." },
            question: { fr: "Les prix ont-ils baissé ?", en: "Did the prices go down?" }
          },
          {
            verbId: "compter",
            infinitive: "compter",
            infinitiveIpa: "/kɔ̃.te/",
            meaning: "to count / rely on / intend / matter",
            auxiliary: "avoir",
            pastParticiple: "compté",
            pastParticipleIpa: "/kɔ̃.te/",
            pattern: "compter → compté",
            note: "Regular -er participle with avoir. Keep the silent p in compté. Compare counting objects with compter sur quelqu’un, relying on someone.",
            statement: { fr: "Nous avons compté les pièces dans la caisse.", en: "We counted the coins in the till." },
            negative: { fr: "Nous n’avons pas compté sur la chance.", en: "We did not rely on luck." },
            question: { fr: "Avez-vous compté les frais de livraison dans le total ?", en: "Did you include the delivery charges in the total?" }
          },
          {
            verbId: "decrocher",
            infinitive: "décrocher",
            infinitiveIpa: "/de.kʁɔ.ʃe/",
            meaning: "to answer the phone / take down / land",
            auxiliary: "avoir",
            pastParticiple: "décroché",
            pastParticipleIpa: "/de.kʁɔ.ʃe/",
            pattern: "décrocher → décroché",
            note: "Regular -er participle with avoir. Compare décrocher le téléphone (answer) with raccrocher (hang up). Décrocher un emploi means to land a job.",
            statement: { fr: "Nous avons décroché le téléphone dès qu’il a sonné.", en: "We answered the phone as soon as it rang." },
            negative: { fr: "Nous n’avons pas décroché le téléphone pendant la réunion.", en: "We did not answer the phone during the meeting." },
            question: { fr: "Avez-vous décroché un nouveau contrat ?", en: "Did you land a new contract?" }
          },
          {
            verbId: "raccrocher",
            infinitive: "raccrocher",
            infinitiveIpa: "/ʁa.kʁɔ.ʃe/",
            meaning: "to hang up / hang back up",
            auxiliary: "avoir",
            pastParticiple: "raccroché",
            pastParticipleIpa: "/ʁa.kʁɔ.ʃe/",
            pattern: "raccrocher → raccroché",
            note: "Regular -er participle with avoir. Keep cc: raccroché. The verb can stand alone when it means hang up the phone.",
            statement: { fr: "Nous avons raccroché après la conversation.", en: "We hung up after the conversation." },
            negative: { fr: "Nous n’avons pas raccroché tout de suite.", en: "We did not hang up right away." },
            question: { fr: "Avez-vous raccroché le tableau au mur ?", en: "Did you hang the picture back on the wall?" }
          },
          {
            verbId: "manquer",
            infinitive: "manquer",
            infinitiveIpa: "/mɑ̃.ke/",
            meaning: "to miss / lack / be missing / nearly do",
            auxiliary: "avoir",
            pastParticiple: "manqué",
            pastParticipleIpa: "/mɑ̃.ke/",
            pattern: "manquer → manqué",
            note: "Regular participle with avoir. Compare J’ai manqué le train (I missed the train), Tu m’as manqué (I missed you), and J’ai manqué de tomber (I nearly fell). Ne pas manquer de + infinitive usually means be sure to do it.",
            statement: { fr: "J’ai manqué de tomber dans l’escalier.", en: "I nearly fell on the stairs." },
            negative: { fr: "Je n’ai pas manqué le train.", en: "I did not miss the train." },
            question: { fr: "Est-ce que je t’ai manqué pendant mon voyage ?", en: "Did you miss me during my trip?" }
          },
          {
            verbId: "adapter",
            infinitive: "adapter",
            infinitiveIpa: "/a.dap.te/",
            meaning: "to adapt / adjust",
            auxiliary: "avoir",
            pastParticiple: "adapté",
            pastParticipleIpa: "/a.dap.te/",
            pattern: "adapter → adapté",
            note: "Regular -er participle with avoir. Compare s’adapter, which uses être with subject agreement.",
            statement: { fr: "Nous avons adapté nos horaires aux besoins des clients.", en: "We adjusted our hours to the customers’ needs." },
            negative: { fr: "Nous n’avons pas adapté nos horaires aux besoins des clients.", en: "We did not adjust our hours to the customers’ needs." },
            question: { fr: "Avez-vous adapté vos horaires aux besoins des clients ?", en: "Did you adjust your hours to the customers’ needs?" }
          },
          {
            verbId: "dessiner",
            infinitive: "dessiner",
            infinitiveIpa: "/de.si.ne/",
            meaning: "to draw / design",
            auxiliary: "avoir",
            pastParticiple: "dessiné",
            pastParticipleIpa: "/de.si.ne/",
            pattern: "dessiner → dessiné",
            note: "Regular -er participle with avoir. Keep ss and add the acute accent in dessiné.",
            statement: { fr: "Nous avons dessiné les plans de la maison.", en: "We drew the plans for the house." },
            negative: { fr: "Nous n’avons pas dessiné les plans de la maison.", en: "We did not draw the plans for the house." },
            question: { fr: "Avez-vous dessiné les plans de la maison ?", en: "Did you draw the plans for the house?" }
          },
          {
            verbId: "creer",
            infinitive: "créer",
            infinitiveIpa: "/kʁe.e/",
            meaning: "to create / establish",
            auxiliary: "avoir",
            pastParticiple: "créé",
            pastParticipleIpa: "/kʁe.e/",
            pattern: "créer → créé",
            note: "Regular -er participle with avoir. Keep both acute accents in créé. With agreement, the forms are créée, créés, créées.",
            statement: { fr: "Nous avons créé des exercices pour les élèves.", en: "We created exercises for the students." },
            negative: { fr: "Nous n’avons pas créé d’exercices pour les élèves.", en: "We did not create exercises for the students." },
            question: { fr: "Avez-vous créé des exercices pour les élèves ?", en: "Did you create exercises for the students?" }
          },
          {
            verbId: "allumer",
            infinitive: "allumer",
            infinitiveIpa: "/a.ly.me/",
            meaning: "to turn on / light",
            auxiliary: "avoir",
            pastParticiple: "allumé",
            pastParticipleIpa: "/a.ly.me/",
            pattern: "allumer → allumé",
            note: "Regular -er participle with avoir. Allumer (turn on / light) is the opposite of éteindre (turn off / put out).",
            statement: { fr: "Nous avons allumé la lumière en entrant.", en: "We turned on the light when coming in." },
            negative: { fr: "Nous n’avons pas allumé la lumière en entrant.", en: "We did not turn on the light when coming in." },
            question: { fr: "Avez-vous allumé la lumière en entrant ?", en: "Did you turn on the light when coming in?" }
          },
          {
            verbId: "aider",
            infinitive: "aider",
            infinitiveIpa: "/e.de/",
            meaning: "to help / assist",
            auxiliary: "avoir",
            pastParticiple: "aidé",
            pastParticipleIpa: "/e.de/",
            pattern: "aider → aidé",
            note: "Regular -er past participle with avoir. Keep à before the infinitive: nous avons aidé nos amis à déménager.",
            statement: { fr: "Nous avons aidé nos amis à déménager.", en: "We helped our friends move." },
            negative: { fr: "Nous n’avons pas aidé nos amis à déménager.", en: "We did not help our friends move." },
            question: { fr: "Avez-vous aidé vos amis à déménager ?", en: "Did you help your friends move?" }
          },
          {
            verbId: "tuer",
            infinitive: "tuer",
            infinitiveIpa: "/tɥe/",
            meaning: "to kill",
            auxiliary: "avoir",
            pastParticiple: "tué",
            pastParticipleIpa: "/tɥe/",
            pattern: "tuer → tué",
            note: "Regular -er past participle with avoir. Tuer le temps means to occupy yourself while waiting.",
            statement: { fr: "Nous avons tué le temps en attendant le train.", en: "We killed time while waiting for the train." },
            negative: { fr: "Nous n’avons pas tué le temps en attendant le train.", en: "We did not kill time while waiting for the train." },
            question: { fr: "Avez-vous tué le temps en attendant le train ?", en: "Did you kill time while waiting for the train?" }
          },
          {
            verbId: "eviter",
            infinitive: "éviter",
            infinitiveIpa: "/e.vi.te/",
            meaning: "to avoid / spare",
            auxiliary: "avoir",
            pastParticiple: "évité",
            pastParticipleIpa: "/e.vi.te/",
            pattern: "éviter → évité",
            note: "Regular -er past participle with avoir. Keep de before the infinitive: nous avons évité de conduire.",
            statement: { fr: "Nous avons évité de conduire la nuit.", en: "We avoided driving at night." },
            negative: { fr: "Nous n’avons pas évité de conduire la nuit.", en: "We did not avoid driving at night." },
            question: { fr: "Avez-vous évité de conduire la nuit ?", en: "Did you avoid driving at night?" }
          },
          {
            verbId: "completer",
            infinitive: "compléter",
            infinitiveIpa: "/kɔ̃.ple.te/",
            meaning: "to complete / supplement",
            auxiliary: "avoir",
            pastParticiple: "complété",
            pastParticipleIpa: "/kɔ̃.ple.te/",
            pattern: "compléter → complété",
            note: "Regular -er participle with avoir. Keep both acute accents in complété; the present-tense è does not carry over.",
            statement: { fr: "Nous avons complété le dossier avec les pièces manquantes.", en: "We completed the file with the missing documents." },
            negative: { fr: "Nous n’avons pas complété le dossier avec les pièces manquantes.", en: "We did not complete the file with the missing documents." },
            question: { fr: "Avez-vous complété le dossier avec les pièces manquantes ?", en: "Did you complete the file with the missing documents?" }
          },
          {
            verbId: "donner",
            infinitive: "donner",
            infinitiveIpa: "/dɔ.ne/",
            meaning: "to give",
            auxiliary: "avoir",
            pastParticiple: "donné",
            pastParticipleIpa: "/dɔ.ne/",
            pattern: "donner → donné",
            note: "Regular -er past participle with avoir. The recipient introduced by à is indirect and does not trigger agreement.",
            statement: { fr: "Nous avons donné un livre à Marie.", en: "We gave Marie a book." },
            negative: { fr: "Nous n’avons pas donné de livre à Marie.", en: "We did not give Marie a book." },
            question: { fr: "Avez-vous donné un livre à Marie ?", en: "Did you give Marie a book?" }
          },
          {
            verbId: "bouger",
            infinitive: "bouger",
            infinitiveIpa: "/bu.ʒe/",
            meaning: "to move / stir",
            auxiliary: "avoir",
            pastParticiple: "bougé",
            pastParticipleIpa: "/bu.ʒe/",
            pattern: "bouger → bougé",
            note: "Regular -er participle with avoir, including when bouger means to move oneself: nous avons bougé.",
            statement: { fr: "Nous avons bougé pendant la pause.", en: "We moved around during the break." },
            negative: { fr: "Nous n’avons pas bougé pendant la pause.", en: "We did not move during the break." },
            question: { fr: "Avez-vous bougé pendant la pause ?", en: "Did you move during the break?" }
          },
          {
            verbId: "souhaiter",
            infinitive: "souhaiter",
            infinitiveIpa: "/swe.te/",
            meaning: "to wish / would like",
            auxiliary: "avoir",
            pastParticiple: "souhaité",
            pastParticipleIpa: "/swe.te/",
            pattern: "souhaiter → souhaité",
            note: "Regular -er participle with avoir. In souhaiter quelque chose à quelqu’un, the thing wished is direct and the recipient is indirect.",
            statement: { fr: "Nous avons souhaité bonne chance à Marie.", en: "We wished Marie good luck." },
            negative: { fr: "Nous n’avons pas souhaité bonne chance à Marie.", en: "We did not wish Marie good luck." },
            question: { fr: "À qui avez-vous souhaité bonne chance ?", en: "Who did you wish good luck?" }
          },
          {
            verbId: "controler",
            infinitive: "contrôler",
            infinitiveIpa: "/kɔ̃.tʁo.le/",
            meaning: "to check / monitor / control",
            auxiliary: "avoir",
            pastParticiple: "contrôlé",
            pastParticipleIpa: "/kɔ̃.tʁo.le/",
            pattern: "contrôler → contrôlé",
            note: "Regular -er participle with avoir. Keep both accents in contrôlé. Compare se contrôler, which uses être and agreement.",
            statement: { fr: "Nous avons contrôlé les billets à l’entrée.", en: "We checked the tickets at the entrance." },
            negative: { fr: "Nous n’avons pas contrôlé les billets à l’entrée.", en: "We did not check the tickets at the entrance." },
            question: { fr: "Avez-vous contrôlé les billets à l’entrée ?", en: "Did you check the tickets at the entrance?" }
          },
          {
            verbId: "occuper",
            infinitive: "occuper",
            infinitiveIpa: "/ɔ.ky.pe/",
            meaning: "to occupy / keep busy",
            auxiliary: "avoir",
            pastParticiple: "occupé",
            pastParticipleIpa: "/ɔ.ky.pe/",
            pattern: "occuper → occupé",
            note: "Regular -er participle with avoir. Compare s’occuper de, which uses être and subject agreement.",
            statement: { fr: "Nous avons occupé les enfants avec un jeu.", en: "We kept the children busy with a game." },
            negative: { fr: "Nous n’avons pas occupé les enfants avec un jeu.", en: "We did not keep the children busy with a game." },
            question: { fr: "Avez-vous occupé les enfants avec un jeu ?", en: "Did you keep the children busy with a game?" }
          },
          {
            verbId: "montrer",
            infinitive: "montrer",
            infinitiveIpa: "/mɔ̃.tʁe/",
            meaning: "to show",
            auxiliary: "avoir",
            pastParticiple: "montré",
            pastParticipleIpa: "/mɔ̃.tʁe/",
            pattern: "montrer → montré",
            note: "Regular -er past participle. Use montrer quelque chose à quelqu’un to show someone something.",
            statement: { fr: "Nous avons montré les photos à Marie.", en: "We showed the photos to Marie." },
            negative: { fr: "Nous n’avons pas montré les photos à Marie.", en: "We did not show the photos to Marie." },
            question: { fr: "Avez-vous montré les photos à Marie ?", en: "Did you show the photos to Marie?" }
          },
          {
            verbId: "interesser",
            infinitive: "intéresser",
            infinitiveIpa: "/ɛ̃.te.ʁe.se/",
            meaning: "to interest",
            auxiliary: "avoir",
            pastParticiple: "intéressé",
            pastParticipleIpa: "/ɛ̃.te.ʁe.se/",
            pattern: "intéresser → intéressé",
            note: "Intéresser quelqu’un takes a direct object and uses avoir. Compare s’intéresser à, which uses être and agrees with the subject.",
            statement: { fr: "Ce cours a intéressé Marie.", en: "This class interested Marie." },
            negative: { fr: "Ce cours n’a pas intéressé Marie.", en: "This class did not interest Marie." },
            question: { fr: "Ce cours a-t-il intéressé Marie ?", en: "Did this class interest Marie?" }
          },
          {
            verbId: "parler",
            infinitive: "parler",
            infinitiveIpa: "/paʁle/",
            meaning: "to speak / talk",
            auxiliary: "avoir",
            pastParticiple: "parlé",
            pastParticipleIpa: "/paʁle/",
            pattern: "parler → parlé",
            note: "Regular -er past participle.",
            statement: { fr: "J’ai bien parlé avec le professeur.", en: "I spoke well with the teacher." },
            negative: { fr: "Je n’ai pas bien parlé avec le professeur.", en: "I did not speak well with the teacher." },
            question: { fr: "Est-ce que j’ai bien parlé avec le professeur ?", en: "Did I speak well with the teacher?" }
          },
          {
            verbId: "expliquer",
            infinitive: "expliquer",
            infinitiveIpa: "/ɛks.pli.ke/",
            meaning: "to explain",
            auxiliary: "avoir",
            pastParticiple: "expliqué",
            pastParticipleIpa: "/ɛks.pli.ke/",
            pattern: "expliquer → expliqué",
            note: "Regular -er past participle. Use expliquer quelque chose à quelqu’un to explain something to someone.",
            statement: { fr: "J’ai expliqué la règle à Marie.", en: "I explained the rule to Marie." },
            negative: { fr: "Je n’ai pas expliqué la règle à Marie.", en: "I did not explain the rule to Marie." },
            question: { fr: "As-tu expliqué la règle à Marie ?", en: "Did you explain the rule to Marie?" }
          },
          {
            verbId: "proposer",
            infinitive: "proposer",
            infinitiveIpa: "/pʁɔ.po.ze/",
            meaning: "to propose / suggest / offer",
            auxiliary: "avoir",
            pastParticiple: "proposé",
            pastParticipleIpa: "/pʁɔ.po.ze/",
            pattern: "proposer → proposé",
            note: "Regular -er past participle. Use proposer quelque chose à quelqu’un to offer someone something, or proposer de + infinitive to suggest doing something.",
            statement: { fr: "J’ai proposé une solution à Marie.", en: "I suggested a solution to Marie." },
            negative: { fr: "Je n’ai pas proposé de solution à Marie.", en: "I did not suggest a solution to Marie." },
            question: { fr: "As-tu proposé une solution à Marie ?", en: "Did you suggest a solution to Marie?" }
          },
          {
            verbId: "deposer",
            infinitive: "déposer",
            infinitiveIpa: "/de.po.ze/",
            meaning: "to put down / drop off / deposit / submit",
            auxiliary: "avoir",
            pastParticiple: "déposé",
            pastParticipleIpa: "/de.po.ze/",
            pattern: "déposer → déposé",
            note: "Regular -er → -é past participle, used with avoir. Both written accents remain in déposé.",
            statement: { fr: "Nous avons déposé le dossier à la mairie.", en: "We submitted the application at the town hall." },
            negative: { fr: "Nous n’avons pas déposé le dossier à la mairie.", en: "We did not submit the application at the town hall." },
            question: { fr: "Avez-vous déposé le dossier à la mairie ?", en: "Did you submit the application at the town hall?" }
          },
          {
            verbId: "depenser",
            infinitive: "dépenser",
            infinitiveIpa: "/de.pɑ̃.se/",
            meaning: "to spend / expend",
            auxiliary: "avoir",
            pastParticiple: "dépensé",
            pastParticipleIpa: "/de.pɑ̃.se/",
            pattern: "dépenser → dépensé",
            note: "Regular -er → -é participle with avoir. Keep both accents in dépensé. In negation, de l’argent becomes d’argent.",
            statement: { fr: "Nous avons dépensé de l’argent au marché.", en: "We spent money at the market." },
            negative: { fr: "Nous n’avons pas dépensé d’argent au marché.", en: "We did not spend money at the market." },
            question: { fr: "Avez-vous dépensé de l’argent au marché ?", en: "Did you spend money at the market?" }
          },
          {
            verbId: "chercher",
            infinitive: "chercher",
            infinitiveIpa: "/ʃɛʁʃe/",
            meaning: "to look for",
            auxiliary: "avoir",
            pastParticiple: "cherché",
            pastParticipleIpa: "/ʃɛʁʃe/",
            pattern: "chercher → cherché",
            note: "Regular -er past participle.",
            statement: { fr: "Tu as cherché tes clés.", en: "You looked for your keys." },
            negative: { fr: "Tu n’as pas cherché tes clés.", en: "You did not look for your keys." },
            question: { fr: "As-tu cherché tes clés ?", en: "Did you look for your keys?" }
          },
          {
            verbId: "changer",
            infinitive: "changer",
            infinitiveIpa: "/ʃɑ̃ʒe/",
            meaning: "to change / switch",
            auxiliary: "avoir",
            pastParticiple: "changé",
            pastParticipleIpa: "/ʃɑ̃ʒe/",
            pattern: "changer → changé",
            note: "Regular -er past participle. Changer de + noun normally keeps de without an article.",
            statement: { fr: "Nous avons changé de train à Lyon.", en: "We changed trains in Lyon." },
            negative: { fr: "Nous n’avons pas changé de train à Lyon.", en: "We did not change trains in Lyon." },
            question: { fr: "Où avons-nous changé de train ?", en: "Where did we change trains?" }
          },
          {
            verbId: "manger",
            infinitive: "manger",
            infinitiveIpa: "/mɑ̃ʒe/",
            meaning: "to eat",
            auxiliary: "avoir",
            pastParticiple: "mangé",
            pastParticipleIpa: "/mɑ̃ʒe/",
            pattern: "manger → mangé",
            note: "Regular -er past participle.",
            statement: { fr: "Il a beaucoup mangé au dîner.", en: "He ate a lot at dinner." },
            negative: { fr: "Il n’a pas beaucoup mangé au dîner.", en: "He did not eat a lot at dinner." },
            question: { fr: "A-t-il beaucoup mangé au dîner ?", en: "Did he eat a lot at dinner?" }
          },
          {
            verbId: "inviter",
            infinitive: "inviter",
            infinitiveIpa: "/ɛ̃vite/",
            meaning: "to invite",
            auxiliary: "avoir",
            pastParticiple: "invité",
            pastParticipleIpa: "/ɛ̃vite/",
            pattern: "inviter → invité",
            note: "Regular -er past participle.",
            statement: { fr: "Nous avons invité nos amis.", en: "We invited our friends." },
            negative: { fr: "Nous n’avons pas invité nos amis.", en: "We did not invite our friends." },
            question: { fr: "Avons-nous invité nos amis ?", en: "Did we invite our friends?" }
          },
          {
            verbId: "aimer",
            infinitive: "aimer",
            infinitiveIpa: "/e.me/",
            meaning: "to like / love",
            auxiliary: "avoir",
            pastParticiple: "aimé",
            pastParticipleIpa: "/e.me/",
            pattern: "aimer → aimé",
            note: "Regular -er past participle. Aimer can mean liking something or loving someone; aimer + infinitive means liking to do something.",
            statement: { fr: "J’ai aimé ce film.", en: "I liked this film." },
            negative: { fr: "Je n’ai pas aimé ce film.", en: "I did not like this film." },
            question: { fr: "As-tu aimé ce film ?", en: "Did you like this film?" }
          },
          {
            verbId: "adorer",
            infinitive: "adorer",
            infinitiveIpa: "/a.dɔ.ʁe/",
            meaning: "to love / really like",
            auxiliary: "avoir",
            pastParticiple: "adoré",
            pastParticipleIpa: "/a.dɔ.ʁe/",
            pattern: "adorer → adoré",
            note: "Regular -er past participle.",
            statement: { fr: "J’ai adoré ce concert.", en: "I loved this concert." },
            negative: { fr: "Je n’ai pas adoré ce concert.", en: "I did not love this concert." },
            question: { fr: "As-tu adoré ce concert ?", en: "Did you love this concert?" }
          },
          {
            verbId: "detester",
            infinitive: "détester",
            infinitiveIpa: "/de.tɛs.te/",
            meaning: "to hate / really dislike",
            auxiliary: "avoir",
            pastParticiple: "détesté",
            pastParticipleIpa: "/de.tɛs.te/",
            pattern: "détester → détesté",
            note: "Regular -er past participle.",
            statement: { fr: "Elle a détesté faire la queue.", en: "She hated waiting in line." },
            negative: { fr: "Elle n’a pas détesté faire la queue.", en: "She did not hate waiting in line." },
            question: { fr: "A-t-elle détesté faire la queue ?", en: "Did she hate waiting in line?" }
          },
          {
            verbId: "preferer",
            infinitive: "préférer",
            infinitiveIpa: "/pʁe.fe.ʁe/",
            meaning: "to prefer",
            auxiliary: "avoir",
            pastParticiple: "préféré",
            pastParticipleIpa: "/pʁe.fe.ʁe/",
            pattern: "préférer → préféré",
            note: "Regular -er past participle; the present-tense accent change does not change the past participle.",
            statement: { fr: "Nous avons préféré le train à l’avion.", en: "We preferred the train to the plane." },
            negative: { fr: "Nous n’avons pas préféré le train à l’avion.", en: "We did not prefer the train to the plane." },
            question: { fr: "Avez-vous préféré le train à l’avion ?", en: "Did you prefer the train to the plane?" }
          },
          {
            verbId: "envoyer",
            infinitive: "envoyer",
            infinitiveIpa: "/ɑ̃.vwa.je/",
            meaning: "to send",
            auxiliary: "avoir",
            pastParticiple: "envoyé",
            pastParticipleIpa: "/ɑ̃.vwa.je/",
            pattern: "envoyer → envoyé",
            note: "Use avoir + envoyé. The past participle keeps y; envoyer quelque chose à quelqu’un means to send something to someone.",
            statement: { fr: "J’ai envoyé un message à Marie.", en: "I sent a message to Marie." },
            negative: { fr: "Je n’ai pas envoyé de message à Marie.", en: "I did not send a message to Marie." },
            question: { fr: "As-tu envoyé un message à Marie ?", en: "Did you send a message to Marie?" }
          },
          {
            verbId: "payer",
            infinitive: "payer",
            infinitiveIpa: "/pɛ.je/",
            meaning: "to pay",
            auxiliary: "avoir",
            pastParticiple: "payé",
            pastParticipleIpa: "/pɛ.je/",
            pattern: "payer → payé",
            note: "Use avoir + payé. The past participle always keeps y, regardless of the present-tense spelling paie or paye.",
            statement: { fr: "J’ai payé l’addition par carte.", en: "I paid the bill by card." },
            negative: { fr: "Je n’ai pas payé l’addition par carte.", en: "I did not pay the bill by card." },
            question: { fr: "As-tu payé l’addition par carte ?", en: "Did you pay the bill by card?" }
          },
          {
            verbId: "essayer",
            infinitive: "essayer",
            infinitiveIpa: "/e.sɛ.je/",
            meaning: "to try / try on",
            auxiliary: "avoir",
            pastParticiple: "essayé",
            pastParticipleIpa: "/e.sɛ.je/",
            pattern: "essayer → essayé",
            note: "Regular -er past participle. The optional present/future spelling variation does not change essayé.",
            statement: { fr: "J’ai essayé de parler français.", en: "I tried to speak French." },
            negative: { fr: "Je n’ai pas essayé de parler français.", en: "I did not try to speak French." },
            question: { fr: "As-tu essayé de parler français ?", en: "Did you try to speak French?" }
          },
          {
            verbId: "arriver",
            infinitive: "arriver",
            infinitiveIpa: "/aʁive/",
            meaning: "to arrive",
            auxiliary: "être",
            pastParticiple: "arrivé(e)(s)",
            pastParticipleIpa: "/aʁive/",
            pattern: "arriver → arrivé",
            note: "Regular -er past participle; uses être when someone arrives.",
            statement: { fr: "Nous sommes arrivés à huit heures.", en: "We arrived at eight o’clock." },
            negative: { fr: "Nous ne sommes pas arrivés à huit heures.", en: "We did not arrive at eight o’clock." },
            question: { fr: "Sommes-nous arrivés à huit heures ?", en: "Did we arrive at eight o’clock?" }
          },
          {
            verbId: "habiter",
            infinitive: "habiter",
            infinitiveIpa: "/abite/",
            meaning: "to live",
            auxiliary: "avoir",
            pastParticiple: "habité",
            pastParticipleIpa: "/abite/",
            pattern: "habiter → habité",
            note: "Regular -er past participle.",
            statement: { fr: "J’ai habité à Paris.", en: "I lived in Paris." },
            negative: { fr: "Je n’ai pas habité à Paris.", en: "I did not live in Paris." },
            question: { fr: "As-tu habité à Paris ?", en: "Did you live in Paris?" }
          },
          {
            verbId: "trouver",
            infinitive: "trouver",
            infinitiveIpa: "/tʁuve/",
            meaning: "to find / think",
            auxiliary: "avoir",
            pastParticiple: "trouvé",
            pastParticipleIpa: "/tʁuve/",
            pattern: "trouver → trouvé",
            note: "Regular -er past participle.",
            statement: { fr: "Elle a trouvé ses clés.", en: "She found her keys." },
            negative: { fr: "Elle n’a pas trouvé ses clés.", en: "She did not find her keys." },
            question: { fr: "A-t-elle trouvé ses clés ?", en: "Did she find her keys?" }
          },
          {
            verbId: "regarder",
            infinitive: "regarder",
            infinitiveIpa: "/ʁəɡaʁde/",
            meaning: "to watch / look at",
            auxiliary: "avoir",
            pastParticiple: "regardé",
            pastParticipleIpa: "/ʁəɡaʁde/",
            pattern: "regarder → regardé",
            note: "Regular -er past participle.",
            statement: { fr: "Nous avons regardé un film.", en: "We watched a movie." },
            negative: { fr: "Nous n’avons pas regardé de film.", en: "We did not watch a movie." },
            question: { fr: "Qu’avons-nous regardé ?", en: "What did we watch?" }
          },
          {
            verbId: "laisser",
            infinitive: "laisser",
            infinitiveIpa: "/lɛse/",
            meaning: "to let / leave",
            auxiliary: "avoir",
            pastParticiple: "laissé",
            pastParticipleIpa: "/lɛse/",
            pattern: "laisser → laissé",
            note: "Regular -er past participle. With another infinitive: laisser quelqu’un faire quelque chose.",
            statement: { fr: "J’ai laissé mon frère utiliser mon ordinateur.", en: "I let my brother use my computer." },
            negative: { fr: "Je n’ai pas laissé mon frère utiliser mon ordinateur.", en: "I did not let my brother use my computer." },
            question: { fr: "As-tu laissé ton frère utiliser ton ordinateur ?", en: "Did you let your brother use your computer?" }
          },
          {
            verbId: "reserver",
            infinitive: "réserver",
            infinitiveIpa: "/ʁezɛʁve/",
            meaning: "to reserve / book",
            auxiliary: "avoir",
            pastParticiple: "réservé",
            pastParticipleIpa: "/ʁezɛʁve/",
            pattern: "réserver → réservé",
            note: "Regular -er past participle.",
            statement: { fr: "J’ai réservé une table.", en: "I reserved a table." },
            negative: { fr: "Je n’ai pas réservé de table.", en: "I did not reserve a table." },
            question: { fr: "As-tu réservé une table ?", en: "Did you reserve a table?" }
          },
          {
            verbId: "fermer",
            infinitive: "fermer",
            infinitiveIpa: "/fɛʁme/",
            meaning: "to close / shut",
            auxiliary: "avoir",
            pastParticiple: "fermé",
            pastParticipleIpa: "/fɛʁme/",
            pattern: "fermer → fermé",
            note: "Regular -er past participle.",
            statement: { fr: "Elle a fermé la fenêtre avant de partir.", en: "She closed the window before leaving." },
            negative: { fr: "Elle n’a pas fermé la fenêtre avant de partir.", en: "She did not close the window before leaving." },
            question: { fr: "A-t-elle fermé la fenêtre avant de partir ?", en: "Did she close the window before leaving?" }
          },
          {
            verbId: "quitter",
            infinitive: "quitter",
            infinitiveIpa: "/kite/",
            meaning: "to leave / quit",
            auxiliary: "avoir",
            pastParticiple: "quitté",
            pastParticipleIpa: "/kite/",
            pattern: "quitter → quitté",
            note: "Regular -er past participle.",
            statement: { fr: "Elle a quitté la ville.", en: "She left town." },
            negative: { fr: "Elle n’a pas quitté la ville.", en: "She did not leave town." },
            question: { fr: "A-t-elle quitté la ville ?", en: "Did she leave town?" }
          },
          {
            verbId: "passer",
            infinitive: "passer",
            infinitiveIpa: "/pase/",
            meaning: "to pass / spend / stop by",
            auxiliary: "avoir",
            pastParticiple: "passé",
            pastParticipleIpa: "/pase/",
            pattern: "passer → passé",
            note: "Uses avoir when passer takes a direct object, as in passer une journée or passer un examen. Intransitive passer meaning “stop / pass by” normally uses être: elle est passée chez moi.",
            statement: { fr: "Vous avez passé une bonne journée.", en: "You had a good day." },
            negative: { fr: "Vous n’avez pas passé une bonne journée.", en: "You did not have a good day." },
            question: { fr: "Avez-vous passé une bonne journée ?", en: "Did you have a good day?" }
          },
          {
            verbId: "commencer",
            infinitive: "commencer",
            infinitiveIpa: "/kɔmɑ̃se/",
            meaning: "to begin / start",
            auxiliary: "avoir",
            pastParticiple: "commencé",
            pastParticipleIpa: "/kɔmɑ̃se/",
            pattern: "commencer → commencé",
            note: "Regular -er past participle.",
            statement: { fr: "Ils ont commencé le cours.", en: "They started the class." },
            negative: { fr: "Ils n’ont pas commencé le cours.", en: "They did not start the class." },
            question: { fr: "Ont-ils commencé le cours ?", en: "Did they start the class?" }
          },
          {
            verbId: "voyager",
            infinitive: "voyager",
            infinitiveIpa: "/vwajaʒe/",
            meaning: "to travel",
            auxiliary: "avoir",
            pastParticiple: "voyagé",
            pastParticipleIpa: "/vwajaʒe/",
            pattern: "voyager → voyagé",
            note: "Regular -er past participle.",
            statement: { fr: "Elles ont voyagé en France.", en: "They traveled in France." },
            negative: { fr: "Elles n’ont pas voyagé en France.", en: "They did not travel in France." },
            question: { fr: "Où ont-elles voyagé ?", en: "Where did they travel?" }
          },
          {
            verbId: "travailler",
            infinitive: "travailler",
            infinitiveIpa: "/tʁavaje/",
            meaning: "to work",
            auxiliary: "avoir",
            pastParticiple: "travaillé",
            pastParticipleIpa: "/tʁavaje/",
            pattern: "travailler → travaillé",
            note: "Regular -er past participle.",
            statement: { fr: "J’ai beaucoup travaillé hier.", en: "I worked a lot yesterday." },
            negative: { fr: "Je n’ai pas beaucoup travaillé hier.", en: "I did not work a lot yesterday." },
            question: { fr: "As-tu beaucoup travaillé hier ?", en: "Did you work a lot yesterday?" }
          },
          {
            verbId: "dejeuner",
            infinitive: "déjeuner",
            infinitiveIpa: "/deʒœne/",
            meaning: "to have lunch",
            auxiliary: "avoir",
            pastParticiple: "déjeuné",
            pastParticipleIpa: "/deʒœne/",
            pattern: "déjeuner → déjeuné",
            note: "Regular -er past participle.",
            statement: { fr: "Tu as déjeuné à midi.", en: "You had lunch at noon." },
            negative: { fr: "Tu n’as pas déjeuné à midi.", en: "You did not have lunch at noon." },
            question: { fr: "As-tu déjeuné à midi ?", en: "Did you have lunch at noon?" }
          },
          {
            verbId: "acheter",
            infinitive: "acheter",
            infinitiveIpa: "/aʃte/",
            meaning: "to buy",
            auxiliary: "avoir",
            pastParticiple: "acheté",
            pastParticipleIpa: "/aʃte/",
            pattern: "acheter → acheté",
            note: "Regular -er past participle.",
            statement: { fr: "Il a acheté du pain.", en: "He bought bread." },
            negative: { fr: "Il n’a pas acheté de pain.", en: "He did not buy bread." },
            question: { fr: "Qu’a-t-il acheté ?", en: "What did he buy?" }
          },
          {
            verbId: "rentrer",
            infinitive: "rentrer",
            infinitiveIpa: "/ʁɑ̃tʁe/",
            meaning: "to return / go home",
            auxiliary: "être",
            pastParticiple: "rentré(e)(s)",
            pastParticipleIpa: "/ʁɑ̃tʁe/",
            pattern: "rentrer → rentré",
            note: "Often uses être when it means “to go/come back home.”",
            statement: { fr: "Elle est rentrée tard.", en: "She came home late." },
            negative: { fr: "Elle n’est pas rentrée tard.", en: "She did not come home late." },
            question: { fr: "Est-elle rentrée tard ?", en: "Did she come home late?" }
          },
          {
            verbId: "demander",
            infinitive: "demander",
            infinitiveIpa: "/dəmɑ̃de/",
            meaning: "to ask",
            auxiliary: "avoir",
            pastParticiple: "demandé",
            pastParticipleIpa: "/dəmɑ̃de/",
            pattern: "demander → demandé",
            note: "Regular -er past participle.",
            statement: { fr: "Nous avons demandé de l’aide.", en: "We asked for help." },
            negative: { fr: "Nous n’avons pas demandé d’aide.", en: "We did not ask for help." },
            question: { fr: "Avons-nous demandé de l’aide ?", en: "Did we ask for help?" }
          },
          {
            verbId: "jouer",
            infinitive: "jouer",
            infinitiveIpa: "/ʒwe/",
            meaning: "to play",
            auxiliary: "avoir",
            pastParticiple: "joué",
            pastParticipleIpa: "/ʒwe/",
            pattern: "jouer → joué",
            note: "Regular -er past participle.",
            statement: { fr: "Ils ont joué au foot.", en: "They played soccer." },
            negative: { fr: "Ils n’ont pas joué au foot.", en: "They did not play soccer." },
            question: { fr: "À quoi ont-ils joué ?", en: "What did they play?" }
          },
          {
            verbId: "nager",
            infinitive: "nager",
            infinitiveIpa: "/naʒe/",
            meaning: "to swim",
            auxiliary: "avoir",
            pastParticiple: "nagé",
            pastParticipleIpa: "/naʒe/",
            pattern: "nager → nagé",
            note: "Regular -er past participle.",
            statement: { fr: "Vous avez nagé ce matin.", en: "You swam this morning." },
            negative: { fr: "Vous n’avez pas nagé ce matin.", en: "You did not swim this morning." },
            question: { fr: "Avez-vous nagé ce matin ?", en: "Did you swim this morning?" }
          },
          {
            verbId: "tourner",
            infinitive: "tourner",
            infinitiveIpa: "/tuʁne/",
            meaning: "to turn",
            auxiliary: "avoir",
            pastParticiple: "tourné",
            pastParticipleIpa: "/tuʁne/",
            pattern: "tourner → tourné",
            note: "Regular -er past participle.",
            statement: { fr: "J’ai tourné à gauche.", en: "I turned left." },
            negative: { fr: "Je n’ai pas tourné à gauche.", en: "I did not turn left." },
            question: { fr: "As-tu tourné à gauche ?", en: "Did you turn left?" }
          },
          {
            verbId: "couter",
            infinitive: "coûter",
            infinitiveIpa: "/kute/",
            meaning: "to cost",
            auxiliary: "avoir",
            pastParticiple: "coûté",
            pastParticipleIpa: "/kute/",
            pattern: "coûter → coûté",
            note: "Regular -er past participle.",
            statement: { fr: "Le billet a coûté vingt euros.", en: "The ticket cost twenty euros." },
            negative: { fr: "Le billet n’a pas coûté vingt euros.", en: "The ticket did not cost twenty euros." },
            question: { fr: "Combien le billet a-t-il coûté ?", en: "How much did the ticket cost?" }
          },
          {
            verbId: "gagner",
            infinitive: "gagner",
            infinitiveIpa: "/ɡaɲe/",
            meaning: "to win / earn",
            auxiliary: "avoir",
            pastParticiple: "gagné",
            pastParticipleIpa: "/ɡaɲe/",
            pattern: "gagner → gagné",
            note: "Regular -er past participle.",
            statement: { fr: "Elle a gagné le match.", en: "She won the match." },
            negative: { fr: "Elle n’a pas gagné le match.", en: "She did not win the match." },
            question: { fr: "A-t-elle gagné le match ?", en: "Did she win the match?" }
          },
          {
            verbId: "penser",
            infinitive: "penser",
            infinitiveIpa: "/pɑ̃se/",
            meaning: "to think",
            auxiliary: "avoir",
            pastParticiple: "pensé",
            pastParticipleIpa: "/pɑ̃se/",
            pattern: "penser → pensé",
            note: "Regular -er past participle.",
            statement: { fr: "Tu as pensé à Marie.", en: "You thought about Marie." },
            negative: { fr: "Tu n’as pas pensé à Marie.", en: "You did not think about Marie." },
            question: { fr: "As-tu pensé à Marie ?", en: "Did you think about Marie?" }
          },
          {
            verbId: "porter",
            infinitive: "porter",
            infinitiveIpa: "/pɔʁte/",
            meaning: "to wear / carry",
            auxiliary: "avoir",
            pastParticiple: "porté",
            pastParticipleIpa: "/pɔʁte/",
            pattern: "porter → porté",
            note: "Regular -er past participle.",
            statement: { fr: "Elle a porté une robe bleue à la fête.", en: "She wore a blue dress to the party." },
            negative: { fr: "Elle n’a pas porté de robe bleue à la fête.", en: "She did not wear a blue dress to the party." },
            question: { fr: "Qu’a-t-elle porté à la fête ?", en: "What did she wear to the party?" }
          },
          {
            verbId: "supprimer",
            infinitive: "supprimer",
            infinitiveIpa: "/sy.pʁi.me/",
            meaning: "to delete / remove",
            auxiliary: "avoir",
            pastParticiple: "supprimé",
            pastParticipleIpa: "/sy.pʁi.me/",
            pattern: "supprimer → supprimé",
            note: "Regular -er past participle.",
            statement: { fr: "J’ai supprimé l’ancien fichier.", en: "I deleted the old file." },
            negative: { fr: "Je n’ai pas supprimé l’ancien fichier.", en: "I did not delete the old file." },
            question: { fr: "As-tu supprimé l’ancien fichier ?", en: "Did you delete the old file?" }
          },
          {
            verbId: "rever",
            infinitive: "rêver",
            infinitiveIpa: "/ʁeve/",
            meaning: "to dream",
            auxiliary: "avoir",
            pastParticiple: "rêvé",
            pastParticipleIpa: "/ʁeve/",
            pattern: "rêver → rêvé",
            note: "Regular -er past participle. Use rêver de for “to dream of.”",
            statement: { fr: "J’ai rêvé de la mer.", en: "I dreamed of the sea." },
            negative: { fr: "Je n’ai pas rêvé de la mer.", en: "I did not dream of the sea." },
            question: { fr: "De quoi as-tu rêvé ?", en: "What did you dream of?" }
          },
          {
            verbId: "arreter",
            infinitive: "arrêter",
            infinitiveIpa: "/aʁete/",
            meaning: "to stop",
            auxiliary: "avoir",
            pastParticiple: "arrêté",
            pastParticipleIpa: "/aʁete/",
            pattern: "arrêter → arrêté",
            note: "Regular -er past participle. Arrêter de + infinitive means “to stop doing.”",
            statement: { fr: "Elle a arrêté de fumer.", en: "She stopped smoking." },
            negative: { fr: "Elle n’a pas arrêté de fumer.", en: "She did not stop smoking." },
            question: { fr: "A-t-elle arrêté de fumer ?", en: "Did she stop smoking?" }
          }
        ]
      },
      {
        key: "ir",
        title: "-ir verbs → -i",
        indexTitle: "-ir → -i",
        headers: {
          verb: "Verb",
          participle: "Passé composé",
          examples: "Statement / negation / question"
        },
        verbs: [
          {
            verbId: "sAgir",
            infinitive: "s’agir",
            infinitiveIpa: "/sa.ʒiʁ/",
            meaning: "to be about / be a matter of",
            auxiliary: "être",
            pastParticiple: "agi",
            pastParticipleIpa: "/a.ʒi/",
            pattern: "s’agir → il s’est agi",
            note: "Regular -ir → -i participle, but this impersonal pronominal expression uses être. Keep the fixed subject il and the unchanged participle agi: il s’est agi de. The imparfait il s’agissait de is common for describing what something was about.",
            statement: { fr: "Il s’est agi de trouver une solution.", en: "It was a matter of finding a solution." },
            negative: { fr: "Il ne s’est pas agi de trouver une solution.", en: "It was not a matter of finding a solution." },
            question: { fr: "De quoi s’est-il agi ?", en: "What was it about?" }
          },
          {
            verbId: "reagir",
            infinitive: "réagir",
            infinitiveIpa: "/ʁe.a.ʒiʁ/",
            meaning: "to react / respond",
            auxiliary: "avoir",
            pastParticiple: "réagi",
            pastParticipleIpa: "/ʁe.a.ʒi/",
            pattern: "réagir → réagi",
            note: "Regular -ir → -i participle with avoir. Keep à before the thing you react to: réagir à cette nouvelle.",
            statement: { fr: "Nous avons réagi à cette nouvelle.", en: "We reacted to this news." },
            negative: { fr: "Nous n’avons pas réagi à cette nouvelle.", en: "We did not react to this news." },
            question: { fr: "Avez-vous réagi à cette nouvelle ?", en: "Did you react to this news?" }
          },
          {
            verbId: "finir",
            infinitive: "finir",
            infinitiveIpa: "/finiʁ/",
            meaning: "to finish",
            auxiliary: "avoir",
            pastParticiple: "fini",
            pastParticipleIpa: "/fini/",
            pattern: "finir → fini",
            note: "Regular -ir past participle.",
            statement: { fr: "J’ai déjà fini mes devoirs.", en: "I have already finished my homework." },
            negative: { fr: "Je n’ai pas encore fini mes devoirs.", en: "I have not finished my homework yet." },
            question: { fr: "Est-ce que j’ai déjà fini mes devoirs ?", en: "Have I already finished my homework?" }
          },
          {
            verbId: "reflechir",
            infinitive: "réfléchir",
            infinitiveIpa: "/ʁe.fle.ʃiʁ/",
            meaning: "to think / reflect / consider",
            auxiliary: "avoir",
            pastParticiple: "réfléchi",
            pastParticipleIpa: "/ʁe.fle.ʃi/",
            pattern: "réfléchir → réfléchi",
            note: "Regular -ir → -i past participle with avoir. Keep both accents in réfléchi.",
            statement: { fr: "Nous avons réfléchi à cette question.", en: "We thought about this question." },
            negative: { fr: "Nous n’avons pas réfléchi à cette question.", en: "We did not think about this question." },
            question: { fr: "Avez-vous réfléchi à cette question ?", en: "Did you think about this question?" }
          },
          {
            verbId: "agrandir",
            infinitive: "agrandir",
            infinitiveIpa: "/a.ɡʁɑ̃.diʁ/",
            meaning: "to enlarge / expand",
            auxiliary: "avoir",
            pastParticiple: "agrandi",
            pastParticipleIpa: "/a.ɡʁɑ̃.di/",
            pattern: "agrandir → agrandi",
            note: "Regular -ir → -i past participle, used with avoir. Agrandir takes a direct object: agrandir la maison, agrandir une photo.",
            statement: { fr: "Nous avons agrandi la maison.", en: "We enlarged the house." },
            negative: { fr: "Nous n’avons pas agrandi la maison.", en: "We did not enlarge the house." },
            question: { fr: "Avez-vous agrandi la maison ?", en: "Did you enlarge the house?" }
          },
          {
            verbId: "choisir",
            infinitive: "choisir",
            infinitiveIpa: "/ʃwaziʁ/",
            meaning: "to choose",
            auxiliary: "avoir",
            pastParticiple: "choisi",
            pastParticipleIpa: "/ʃwazi/",
            pattern: "choisir → choisi",
            note: "Regular -ir past participle.",
            statement: { fr: "Tu as bien choisi le restaurant.", en: "You chose the restaurant well." },
            negative: { fr: "Tu n’as pas bien choisi le restaurant.", en: "You did not choose the restaurant well." },
            question: { fr: "As-tu bien choisi le restaurant ?", en: "Did you choose the restaurant well?" }
          },
          {
            verbId: "reussir",
            infinitive: "réussir",
            infinitiveIpa: "/ʁeysiʁ/",
            meaning: "to succeed / pass",
            auxiliary: "avoir",
            pastParticiple: "réussi",
            pastParticipleIpa: "/ʁeysi/",
            pattern: "réussir → réussi",
            note: "Regular -ir past participle.",
            statement: { fr: "Elle a réussi l’examen.", en: "She passed the exam." },
            negative: { fr: "Elle n’a pas réussi l’examen.", en: "She did not pass the exam." },
            question: { fr: "A-t-elle réussi l’examen ?", en: "Did she pass the exam?" }
          },
          {
            verbId: "unir",
            infinitive: "unir",
            infinitiveIpa: "/yniʁ/",
            meaning: "to unite",
            auxiliary: "avoir",
            pastParticiple: "uni",
            pastParticipleIpa: "/yni/",
            pattern: "unir → uni",
            note: "Regular -ir past participle.",
            statement: { fr: "La fête a uni la famille.", en: "The party brought the family together." },
            negative: { fr: "La fête n’a pas uni la famille.", en: "The party did not bring the family together." },
            question: { fr: "La fête a-t-elle uni la famille ?", en: "Did the party bring the family together?" }
          }
        ]
      },
      {
        key: "re",
        title: "Regular -re verbs → -u",
        indexTitle: "-re → -u",
        headers: {
          verb: "Verb",
          participle: "Passé composé",
          examples: "Statement / negation / question"
        },
        verbs: [
          {
            verbId: "perdre",
            infinitive: "perdre",
            infinitiveIpa: "/pɛʁdʁ/",
            meaning: "to lose",
            auxiliary: "avoir",
            pastParticiple: "perdu",
            pastParticipleIpa: "/pɛʁ.dy/",
            pattern: "perdre → perdu",
            note: "Regular -re past participle with avoir. Drop -re and add -u: perdre → perdu.",
            statement: { fr: "J’ai perdu mes clés.", en: "I lost my keys." },
            negative: { fr: "Je n’ai pas perdu mes clés.", en: "I did not lose my keys." },
            question: { fr: "As-tu perdu tes clés ?", en: "Did you lose your keys?" }
          },
          {
            verbId: "attendre",
            infinitive: "attendre",
            infinitiveIpa: "/atɑ̃dʁ/",
            meaning: "to wait / expect",
            auxiliary: "avoir",
            pastParticiple: "attendu",
            pastParticipleIpa: "/atɑ̃dy/",
            pattern: "attendre → attendu",
            note: "Regular -re past participle.",
            statement: { fr: "Nous avons attendu le bus.", en: "We waited for the bus." },
            negative: { fr: "Nous n’avons pas attendu le bus.", en: "We did not wait for the bus." },
            question: { fr: "Avons-nous attendu le bus ?", en: "Did we wait for the bus?" }
          }
        ]
      },
      {
        key: "irregular",
        title: "Irregular past participles",
        indexTitle: "Irregular",
        headers: {
          verb: "Verb",
          participle: "Passé composé",
          examples: "Statement / negation / question"
        },
        verbs: [
          {
            verbId: "recevoir",
            infinitive: "recevoir",
            infinitiveIpa: "/ʁə.sə.vwaʁ/",
            meaning: "to receive / welcome / host",
            auxiliary: "avoir",
            pastParticiple: "reçu",
            pastParticipleIpa: "/ʁə.sy/",
            pattern: "recevoir → reçu",
            note: "Irregular past participle with avoir. Keep the cedilla in reçu to preserve /s/ before u.",
            statement: { fr: "Nous avons reçu des nouvelles de nos amis.", en: "We received news from our friends." },
            negative: { fr: "Nous n’avons pas reçu de nouvelles de nos amis.", en: "We did not receive news from our friends." },
            question: { fr: "Avez-vous reçu des nouvelles de vos amis ?", en: "Did you receive news from your friends?" }
          },
          {
            verbId: "impersonalValoir",
            infinitive: "valoir",
            infinitiveIpa: "/va.lwaʁ/",
            meaning: "to be worth; il vaut mieux: it is better",
            auxiliary: "avoir",
            pastParticiple: "valu",
            pastParticipleIpa: "/va.ly/",
            pattern: "valoir → valu; il vaut mieux → il a mieux valu",
            note: "Irregular participle with avoir. In the impersonal expression, place mieux before valu: il a mieux valu. Keep valu invariable here.",
            statement: { fr: "Il a mieux valu attendre le lendemain.", en: "It was better to wait until the next day." },
            negative: { fr: "Il a mieux valu ne pas partir seul.", en: "It was better not to leave alone." },
            question: { fr: "A-t-il mieux valu attendre le lendemain ?", en: "Was it better to wait until the next day?" }
          },
          {
            verbId: "decouvrir",
            infinitive: "découvrir",
            infinitiveIpa: "/de.ku.vʁiʁ/",
            meaning: "to discover / find out / uncover",
            auxiliary: "avoir",
            pastParticiple: "découvert",
            pastParticipleIpa: "/de.ku.vɛʁ/",
            pattern: "découvrir → découvert",
            note: "Irregular participle with avoir. Final t is silent in découvert; it is pronounced in découverte when feminine agreement applies: la ville que nous avons découverte.",
            statement: { fr: "Nous avons découvert de nouveaux paysages pendant nos voyages.", en: "We discovered new landscapes during our travels." },
            negative: { fr: "Nous n’avons pas découvert de nouveaux paysages pendant nos voyages.", en: "We did not discover new landscapes during our travels." },
            question: { fr: "Avez-vous découvert pourquoi le magasin était fermé ?", en: "Did you find out why the shop was closed?" }
          },
          {
            verbId: "reduire",
            infinitive: "réduire",
            infinitiveIpa: "/ʁe.dɥiʁ/",
            meaning: "to reduce / cut down",
            auxiliary: "avoir",
            pastParticiple: "réduit",
            pastParticipleIpa: "/ʁe.dɥi/",
            pattern: "réduire → réduit",
            note: "Irregular -uit participle with avoir. Final t is silent in réduit; it is pronounced in feminine réduite when agreement applies.",
            statement: { fr: "Nous avons réduit notre consommation d’énergie.", en: "We reduced our energy consumption." },
            negative: { fr: "Nous n’avons pas réduit notre consommation d’énergie.", en: "We did not reduce our energy consumption." },
            question: { fr: "Avez-vous réduit vos dépenses ?", en: "Did you reduce your spending?" }
          },
          {
            verbId: "conduire",
            infinitive: "conduire",
            infinitiveIpa: "/kɔ̃.dɥiʁ/",
            meaning: "to drive / lead / conduct",
            auxiliary: "avoir",
            pastParticiple: "conduit",
            pastParticipleIpa: "/kɔ̃.dɥi/",
            pattern: "conduire → conduit",
            note: "Irregular -uit participle with avoir. Final t is silent in conduit; compare feminine conduite when agreement applies.",
            statement: { fr: "Nous avons conduit nos amis à la gare.", en: "We drove our friends to the station." },
            negative: { fr: "Nous n’avons pas conduit nos amis à la gare.", en: "We did not drive our friends to the station." },
            question: { fr: "Avez-vous conduit cette voiture ?", en: "Did you drive this car?" }
          },
          {
            verbId: "paraitre",
            infinitive: "paraître",
            infinitiveIpa: "/pa.ʁɛtʁ/",
            meaning: "to seem / appear / be published",
            auxiliary: "avoir",
            pastParticiple: "paru",
            pastParticipleIpa: "/pa.ʁy/",
            pattern: "paraître → paru",
            note: "Normally use avoir + paru. In the publication sense, être can emphasize the result: le roman est paru. The examples here use appear on screen, with avoir.",
            statement: { fr: "Nous avons paru à l’écran pendant le générique.", en: "We appeared on screen during the credits." },
            negative: { fr: "Nous n’avons pas paru à l’écran pendant le générique.", en: "We did not appear on screen during the credits." },
            question: { fr: "Avez-vous paru à l’écran pendant le générique ?", en: "Did you appear on screen during the credits?" }
          },
          {
            verbId: "plaire",
            infinitive: "plaire",
            infinitiveIpa: "/plɛʁ/",
            meaning: "to please / appeal to",
            auxiliary: "avoir",
            pastParticiple: "plu",
            pastParticipleIpa: "/ply/",
            pattern: "plaire → plu",
            note: "Use avoir + plu, with the participle invariable. À introduces the person who likes the subject: Ce livre a plu à Paul → Ce livre lui a plu.",
            statement: { fr: "Nous avons plu au public.", en: "The audience liked us." },
            negative: { fr: "Nous n’avons pas plu au public.", en: "The audience did not like us." },
            question: { fr: "Avez-vous plu au public ?", en: "Did the audience like you?" }
          },
          {
            verbId: "rire",
            infinitive: "rire",
            infinitiveIpa: "/ʁiʁ/",
            meaning: "to laugh",
            auxiliary: "avoir",
            pastParticiple: "ri",
            pastParticipleIpa: "/ʁi/",
            pattern: "rire → ri",
            note: "Use avoir + ri. This intransitive verb has an invariable participle: elles ont ri, without -es.",
            statement: { fr: "Nous avons ri de nos erreurs.", en: "We laughed at our mistakes." },
            negative: { fr: "Nous n’avons pas ri de nos erreurs.", en: "We did not laugh at our mistakes." },
            question: { fr: "Avez-vous ri de vos erreurs ?", en: "Did you laugh at your mistakes?" }
          },
          {
            verbId: "accueillir",
            infinitive: "accueillir",
            infinitiveIpa: "/a.kœ.jiʁ/",
            meaning: "to welcome / receive",
            auxiliary: "avoir",
            pastParticiple: "accueilli",
            pastParticipleIpa: "/a.kœ.ji/",
            pattern: "accueillir → accueilli",
            note: "Use avoir with the irregular participle accueilli. Compare the present j’accueille with the past j’ai accueilli.",
            statement: { fr: "Nous avons accueilli les nouveaux élèves à l’entrée.", en: "We welcomed the new students at the entrance." },
            negative: { fr: "Nous n’avons pas accueilli les nouveaux élèves à l’entrée.", en: "We did not welcome the new students at the entrance." },
            question: { fr: "Avez-vous accueilli les nouveaux élèves à l’entrée ?", en: "Did you welcome the new students at the entrance?" }
          },
          {
            verbId: "avoirVerb",
            infinitive: "avoir",
            infinitiveIpa: "/avwaʁ/",
            meaning: "to have",
            auxiliary: "avoir",
            pastParticiple: "eu",
            pastParticipleIpa: "/y/",
            pattern: "avoir → eu",
            note: "Eu is pronounced like /y/.",
            statement: { fr: "J’ai eu de la chance.", en: "I was lucky." },
            negative: { fr: "Je n’ai pas eu de chance.", en: "I was not lucky." },
            question: { fr: "Est-ce que j’ai eu de la chance ?", en: "Was I lucky?" }
          },
          {
            verbId: "etreVerb",
            infinitive: "être",
            infinitiveIpa: "/ɛtʁ/",
            meaning: "to be",
            auxiliary: "avoir",
            pastParticiple: "été",
            pastParticipleIpa: "/ete/",
            pattern: "être → été",
            note: "Être uses avoir as its helper in passé composé.",
            statement: { fr: "Tu as été très patient.", en: "You were very patient." },
            negative: { fr: "Tu n’as pas été très patient.", en: "You were not very patient." },
            question: { fr: "As-tu été très patient ?", en: "Were you very patient?" }
          },
          {
            verbId: "aller",
            infinitive: "aller",
            infinitiveIpa: "/ale/",
            meaning: "to go",
            auxiliary: "être",
            pastParticiple: "allé(e)(s)",
            pastParticipleIpa: "/ale/",
            pattern: "aller → allé",
            note: "Uses être; agree the participle with the subject.",
            statement: { fr: "Elle est déjà allée au marché.", en: "She has already gone to the market." },
            negative: { fr: "Elle n’est pas encore allée au marché.", en: "She has not gone to the market yet." },
            question: { fr: "Est-elle déjà allée au marché ?", en: "Has she already gone to the market?" }
          },
          {
            verbId: "venir",
            infinitive: "venir",
            infinitiveIpa: "/vəniʁ/",
            meaning: "to come",
            auxiliary: "être",
            pastParticiple: "venu(e)(s)",
            pastParticipleIpa: "/vəny/",
            pattern: "venir → venu",
            note: "Uses être; agree the participle with the subject.",
            statement: { fr: "Nous sommes venus en train.", en: "We came by train." },
            negative: { fr: "Nous ne sommes pas venus en train.", en: "We did not come by train." },
            question: { fr: "Sommes-nous venus en train ?", en: "Did we come by train?" }
          },
          {
            verbId: "partir",
            infinitive: "partir",
            infinitiveIpa: "/paʁtiʁ/",
            meaning: "to leave",
            auxiliary: "être",
            pastParticiple: "parti(e)(s)",
            pastParticipleIpa: "/paʁti/",
            pattern: "partir → parti",
            note: "Uses être; agree the participle with the subject.",
            statement: { fr: "Nous sommes partis tôt.", en: "We left early." },
            negative: { fr: "Nous ne sommes pas partis tôt.", en: "We did not leave early." },
            question: { fr: "Sommes-nous partis tôt ?", en: "Did we leave early?" }
          },
          {
            verbId: "courir",
            infinitive: "courir",
            infinitiveIpa: "/ku.ʁiʁ/",
            meaning: "to run",
            auxiliary: "avoir",
            pastParticiple: "couru",
            pastParticipleIpa: "/ku.ʁy/",
            pattern: "courir → couru",
            note: "The irregular past participle is couru. Courir uses avoir, including when running toward a destination: j’ai couru jusqu’à la gare.",
            statement: { fr: "J’ai couru jusqu’à la gare.", en: "I ran to the station." },
            negative: { fr: "Je n’ai pas couru jusqu’à la gare.", en: "I did not run to the station." },
            question: { fr: "As-tu couru jusqu’à la gare ?", en: "Did you run to the station?" }
          },
          {
            verbId: "dormir",
            infinitive: "dormir",
            infinitiveIpa: "/dɔʁmiʁ/",
            meaning: "to sleep",
            auxiliary: "avoir",
            pastParticiple: "dormi",
            pastParticipleIpa: "/dɔʁmi/",
            pattern: "dormir → dormi",
            note: "Irregular present pattern, but past participle ends in -i.",
            statement: { fr: "Ils ont bien dormi.", en: "They slept well." },
            negative: { fr: "Ils n’ont pas bien dormi.", en: "They did not sleep well." },
            question: { fr: "Ont-ils bien dormi ?", en: "Did they sleep well?" }
          },
          {
            verbId: "sortir",
            infinitive: "sortir",
            infinitiveIpa: "/sɔʁtiʁ/",
            meaning: "to go out / leave",
            auxiliary: "être",
            pastParticiple: "sorti(e)(s)",
            pastParticipleIpa: "/sɔʁti/",
            pattern: "sortir → sorti",
            note: "Uses être when it means “to go out / leave.”",
            statement: { fr: "Elle est sortie après le dîner.", en: "She went out after dinner." },
            negative: { fr: "Elle n’est pas sortie après le dîner.", en: "She did not go out after dinner." },
            question: { fr: "Est-elle sortie après le dîner ?", en: "Did she go out after dinner?" }
          },
          {
            verbId: "servir",
            infinitive: "servir",
            infinitiveIpa: "/sɛʁviʁ/",
            meaning: "to serve",
            auxiliary: "avoir",
            pastParticiple: "servi",
            pastParticipleIpa: "/sɛʁvi/",
            pattern: "servir → servi",
            note: "Irregular present pattern, but past participle ends in -i.",
            statement: { fr: "Vous avez servi le dîner.", en: "You served dinner." },
            negative: { fr: "Vous n’avez pas servi le dîner.", en: "You did not serve dinner." },
            question: { fr: "Avez-vous servi le dîner ?", en: "Did you serve dinner?" }
          },
          {
            verbId: "sentir",
            infinitive: "sentir",
            infinitiveIpa: "/sɑ̃tiʁ/",
            meaning: "to smell / feel",
            auxiliary: "avoir",
            pastParticiple: "senti",
            pastParticipleIpa: "/sɑ̃ti/",
            pattern: "sentir → senti",
            note: "Irregular present pattern, but past participle ends in -i.",
            statement: { fr: "J’ai senti le parfum.", en: "I smelled the perfume." },
            negative: { fr: "Je n’ai pas senti le parfum.", en: "I did not smell the perfume." },
            question: { fr: "As-tu senti le parfum ?", en: "Did you smell the perfume?" }
          },
          {
            verbId: "boire",
            infinitive: "boire",
            infinitiveIpa: "/bwaʁ/",
            meaning: "to drink",
            auxiliary: "avoir",
            pastParticiple: "bu",
            pastParticipleIpa: "/by/",
            pattern: "boire → bu",
            note: "Short irregular past participle.",
            statement: { fr: "Vous avez bu du café.", en: "You drank coffee." },
            negative: { fr: "Vous n’avez pas bu de café.", en: "You did not drink coffee." },
            question: { fr: "Avez-vous bu du café ?", en: "Did you drink coffee?" }
          },
          {
            verbId: "dire",
            infinitive: "dire",
            infinitiveIpa: "/diʁ/",
            meaning: "to say / tell",
            auxiliary: "avoir",
            pastParticiple: "dit",
            pastParticipleIpa: "/di/",
            pattern: "dire → dit",
            note: "Irregular past participle; the final t is written but not pronounced.",
            statement: { fr: "Elle a dit la vérité à Marie.", en: "She told Marie the truth." },
            negative: { fr: "Elle n’a pas dit la vérité à Marie.", en: "She did not tell Marie the truth." },
            question: { fr: "Qu’a-t-elle dit à Marie ?", en: "What did she tell Marie?" }
          },
          {
            verbId: "voir",
            infinitive: "voir",
            infinitiveIpa: "/vwaʁ/",
            meaning: "to see",
            auxiliary: "avoir",
            pastParticiple: "vu",
            pastParticipleIpa: "/vy/",
            pattern: "voir → vu",
            note: "Short irregular past participle.",
            statement: { fr: "J’ai déjà vu ce film.", en: "I have already seen this movie." },
            negative: { fr: "Je n’ai pas encore vu ce film.", en: "I have not seen this movie yet." },
            question: { fr: "Est-ce que j’ai déjà vu ce film ?", en: "Have I already seen this movie?" }
          },
          {
            verbId: "lire",
            infinitive: "lire",
            infinitiveIpa: "/liʁ/",
            meaning: "to read",
            auxiliary: "avoir",
            pastParticiple: "lu",
            pastParticipleIpa: "/ly/",
            pattern: "lire → lu",
            note: "Short irregular past participle.",
            statement: { fr: "Tu as lu le message.", en: "You read the message." },
            negative: { fr: "Tu n’as pas lu le message.", en: "You did not read the message." },
            question: { fr: "As-tu lu le message ?", en: "Did you read the message?" }
          },
          {
            verbId: "suivre",
            infinitive: "suivre",
            infinitiveIpa: "/sɥivʁ/",
            meaning: "to follow / attend / keep up with",
            auxiliary: "avoir",
            pastParticiple: "suivi",
            pastParticipleIpa: "/sɥivi/",
            pattern: "suivre → suivi",
            note: "Irregular present tense; its past participle is suivi.",
            statement: { fr: "Vous avez suivi les instructions.", en: "You followed the instructions." },
            negative: { fr: "Vous n’avez pas suivi les instructions.", en: "You did not follow the instructions." },
            question: { fr: "Avez-vous suivi les instructions ?", en: "Did you follow the instructions?" }
          },
          {
            verbId: "offrir",
            infinitive: "offrir",
            infinitiveIpa: "/ɔfʁiʁ/",
            meaning: "to offer / give",
            auxiliary: "avoir",
            pastParticiple: "offert",
            pastParticipleIpa: "/ɔfɛʁ/",
            pattern: "offrir → offert",
            note: "Irregular past participle; the final t is written but not pronounced.",
            statement: { fr: "Nous avons offert un cadeau à notre professeur.", en: "We gave our teacher a gift." },
            negative: { fr: "Nous n’avons pas offert de cadeau à notre professeur.", en: "We did not give our teacher a gift." },
            question: { fr: "Avons-nous offert un cadeau à notre professeur ?", en: "Did we give our teacher a gift?" }
          },
          {
            verbId: "ouvrir",
            infinitive: "ouvrir",
            infinitiveIpa: "/uvʁiʁ/",
            meaning: "to open",
            auxiliary: "avoir",
            pastParticiple: "ouvert",
            pastParticipleIpa: "/uvɛʁ/",
            pattern: "ouvrir → ouvert",
            note: "Irregular past participle; the final t is written but not pronounced.",
            statement: { fr: "Tu as ouvert la fenêtre.", en: "You opened the window." },
            negative: { fr: "Tu n’as pas ouvert la fenêtre.", en: "You did not open the window." },
            question: { fr: "As-tu ouvert la fenêtre ?", en: "Did you open the window?" }
          },
          {
            verbId: "eteindre",
            infinitive: "éteindre",
            infinitiveIpa: "/etɛ̃dʁ/",
            meaning: "to turn off / extinguish",
            auxiliary: "avoir",
            pastParticiple: "éteint",
            pastParticipleIpa: "/etɛ̃/",
            pattern: "éteindre → éteint",
            note: "Irregular past participle; the final t is written but not pronounced.",
            statement: { fr: "Tu as éteint la lumière avant de sortir.", en: "You turned off the light before leaving." },
            negative: { fr: "Tu n’as pas éteint la lumière avant de sortir.", en: "You did not turn off the light before leaving." },
            question: { fr: "As-tu éteint la lumière avant de sortir ?", en: "Did you turn off the light before leaving?" }
          },
          {
            verbId: "faire",
            infinitive: "faire",
            infinitiveIpa: "/fɛʁ/",
            meaning: "to do / make",
            auxiliary: "avoir",
            pastParticiple: "fait",
            pastParticipleIpa: "/fɛ/",
            pattern: "faire → fait",
            note: "The final t is written but not pronounced.",
            statement: { fr: "Elle a beaucoup fait de sport.", en: "She exercised a lot." },
            negative: { fr: "Elle n’a pas beaucoup fait de sport.", en: "She did not exercise a lot." },
            question: { fr: "A-t-elle beaucoup fait de sport ?", en: "Did she exercise a lot?" }
          },
          {
            verbId: "permettre",
            infinitive: "permettre",
            infinitiveIpa: "/pɛʁ.mɛtʁ/",
            meaning: "to allow / permit / enable",
            auxiliary: "avoir",
            pastParticiple: "permis",
            pastParticipleIpa: "/pɛʁ.mi/",
            pattern: "permettre → permis",
            note: "Irregular participle in the mettre family: mettre → mis, permettre → permis. The person introduced by à is indirect.",
            statement: { fr: "Nous avons permis aux élèves d’utiliser un dictionnaire.", en: "We allowed the students to use a dictionary." },
            negative: { fr: "Nous n’avons pas permis aux élèves d’utiliser un dictionnaire.", en: "We did not allow the students to use a dictionary." },
            question: { fr: "Avez-vous permis aux élèves d’utiliser un dictionnaire ?", en: "Did you allow the students to use a dictionary?" }
          },
          {
            verbId: "mettre",
            infinitive: "mettre",
            infinitiveIpa: "/mɛtʁ/",
            meaning: "to put / put on",
            auxiliary: "avoir",
            pastParticiple: "mis",
            pastParticipleIpa: "/mi/",
            pattern: "mettre → mis",
            note: "Irregular past participle.",
            statement: { fr: "Elle a mis les clés sur la table.", en: "She put the keys on the table." },
            negative: { fr: "Elle n’a pas mis les clés sur la table.", en: "She did not put the keys on the table." },
            question: { fr: "Où a-t-elle mis les clés ?", en: "Where did she put the keys?" }
          },
          {
            verbId: "ecrire",
            infinitive: "écrire",
            infinitiveIpa: "/ekʁiʁ/",
            meaning: "to write",
            auxiliary: "avoir",
            pastParticiple: "écrit",
            pastParticipleIpa: "/ekʁi/",
            pattern: "écrire → écrit",
            note: "Irregular past participle.",
            statement: { fr: "Nous avons écrit une lettre.", en: "We wrote a letter." },
            negative: { fr: "Nous n’avons pas écrit de lettre.", en: "We did not write a letter." },
            question: { fr: "Avons-nous écrit une lettre ?", en: "Did we write a letter?" }
          },
          {
            verbId: "prendre",
            infinitive: "prendre",
            infinitiveIpa: "/pʁɑ̃dʁ/",
            meaning: "to take",
            auxiliary: "avoir",
            pastParticiple: "pris",
            pastParticipleIpa: "/pʁi/",
            pattern: "prendre → pris",
            note: "Irregular past participle.",
            statement: { fr: "Ils ont pris le train.", en: "They took the train." },
            negative: { fr: "Ils n’ont pas pris le train.", en: "They did not take the train." },
            question: { fr: "Ont-ils pris le train ?", en: "Did they take the train?" }
          },
          {
            verbId: "devoir",
            infinitive: "devoir",
            infinitiveIpa: "/dəvwaʁ/",
            meaning: "must / to have to / to owe",
            auxiliary: "avoir",
            pastParticiple: "dû",
            pastParticipleIpa: "/dy/",
            pattern: "devoir → dû",
            note: "Irregular past participle. In passé composé, it often means “had to”; with money or objects, it can mean “owed.”",
            statement: { fr: "J’ai dû travailler tard.", en: "I had to work late." },
            negative: { fr: "Je n’ai pas dû travailler tard.", en: "I did not have to work late." },
            question: { fr: "Ai-je dû travailler tard ?", en: "Did I have to work late?" }
          },
          {
            verbId: "savoir",
            infinitive: "savoir",
            infinitiveIpa: "/savwaʁ/",
            meaning: "to know / to know how to",
            auxiliary: "avoir",
            pastParticiple: "su",
            pastParticipleIpa: "/sy/",
            pattern: "savoir → su",
            note: "Irregular past participle. In passé composé, it can mean “knew,” “found out,” or “managed to know.”",
            statement: { fr: "J’ai su la réponse.", en: "I knew / found out the answer." },
            negative: { fr: "Je n’ai pas su la réponse.", en: "I did not know / find out the answer." },
            question: { fr: "As-tu su la réponse ?", en: "Did you know / find out the answer?" }
          },
          {
            verbId: "connaitre",
            infinitive: "connaître",
            infinitiveIpa: "/kɔnɛtʁ/",
            meaning: "to know / be familiar with",
            auxiliary: "avoir",
            pastParticiple: "connu",
            pastParticipleIpa: "/kɔny/",
            pattern: "connaître → connu",
            note: "Irregular past participle. In passé composé, it can mean “knew,” “met,” or “experienced.”",
            statement: { fr: "Tu as connu Marie à l’université.", en: "You knew / met Marie at university." },
            negative: { fr: "Tu n’as pas connu Marie à l’université.", en: "You did not know / meet Marie at university." },
            question: { fr: "As-tu connu Marie à l’université ?", en: "Did you know / meet Marie at university?" }
          },
          {
            verbId: "croire",
            infinitive: "croire",
            infinitiveIpa: "/kʁwaʁ/",
            meaning: "to believe / think",
            auxiliary: "avoir",
            pastParticiple: "cru",
            pastParticipleIpa: "/kʁy/",
            pattern: "croire → cru",
            note: "Irregular past participle.",
            statement: { fr: "Nous avons cru cette histoire.", en: "We believed this story." },
            negative: { fr: "Nous n’avons pas cru cette histoire.", en: "We did not believe this story." },
            question: { fr: "Avons-nous cru cette histoire ?", en: "Did we believe this story?" }
          },
          {
            verbId: "pouvoir",
            infinitive: "pouvoir",
            infinitiveIpa: "/puvwaʁ/",
            meaning: "can / to be able to",
            auxiliary: "avoir",
            pastParticiple: "pu",
            pastParticipleIpa: "/py/",
            pattern: "pouvoir → pu",
            note: "Irregular past participle. In passé composé, it often means “was able to / managed to.”",
            statement: { fr: "J’ai pu venir hier.", en: "I was able to come yesterday." },
            negative: { fr: "Je n’ai pas pu venir hier.", en: "I was not able to come yesterday." },
            question: { fr: "Ai-je pu venir hier ?", en: "Was I able to come yesterday?" }
          },
          {
            verbId: "vouloir",
            infinitive: "vouloir",
            infinitiveIpa: "/vulwaʁ/",
            meaning: "to want",
            auxiliary: "avoir",
            pastParticiple: "voulu",
            pastParticipleIpa: "/vuly/",
            pattern: "vouloir → voulu",
            note: "Irregular past participle. In passé composé, it often means “wanted to / tried to.”",
            statement: { fr: "Elle a voulu partir tôt.", en: "She wanted to leave early." },
            negative: { fr: "Elle n’a pas voulu partir tôt.", en: "She did not want to leave early." },
            question: { fr: "A-t-elle voulu partir tôt ?", en: "Did she want to leave early?" }
          },
          {
            verbId: "apprendre",
            infinitive: "apprendre",
            infinitiveIpa: "/apʁɑ̃dʁ/",
            meaning: "to learn / to teach",
            auxiliary: "avoir",
            pastParticiple: "appris",
            pastParticipleIpa: "/apʁi/",
            pattern: "apprendre → appris",
            note: "Same past-participle family as prendre → pris.",
            statement: { fr: "Tu as appris une nouvelle règle.", en: "You learned a new rule." },
            negative: { fr: "Tu n’as pas appris de nouvelle règle.", en: "You did not learn a new rule." },
            question: { fr: "As-tu appris une nouvelle règle ?", en: "Did you learn a new rule?" }
          },
          {
            verbId: "tenir",
            infinitive: "tenir",
            infinitiveIpa: "/təniʁ/",
            meaning: "to hold / keep",
            auxiliary: "avoir",
            pastParticiple: "tenu",
            pastParticipleIpa: "/təny/",
            pattern: "tenir → tenu",
            note: "Irregular past participle; it does not follow the regular -ir → -i pattern.",
            statement: { fr: "Il a tenu sa promesse.", en: "He kept his promise." },
            negative: { fr: "Il n’a pas tenu sa promesse.", en: "He did not keep his promise." },
            question: { fr: "A-t-il tenu sa promesse ?", en: "Did he keep his promise?" }
          },
          {
            verbId: "falloir",
            infinitive: "falloir",
            infinitiveIpa: "/falwaʁ/",
            meaning: "to be necessary",
            auxiliary: "avoir",
            pastParticiple: "fallu",
            pastParticipleIpa: "/faly/",
            pattern: "falloir → fallu",
            note: "Used impersonally: il faut → il a fallu.",
            statement: { fr: "Il a fallu réserver une table.", en: "It was necessary to reserve a table." },
            negative: { fr: "Il n’a pas fallu réserver de table.", en: "It was not necessary to reserve a table." },
            question: { fr: "A-t-il fallu réserver une table ?", en: "Was it necessary to reserve a table?" }
          },
          {
            verbId: "pleuvoir",
            infinitive: "pleuvoir",
            infinitiveIpa: "/pløvwaʁ/",
            meaning: "to rain",
            auxiliary: "avoir",
            pastParticiple: "plu",
            pastParticipleIpa: "/ply/",
            pattern: "pleuvoir → plu",
            note: "For weather, pleuvoir is impersonal and normally stays in the third-person singular: il a plu.",
            statement: { fr: "Il a plu hier.", en: "It rained yesterday." },
            negative: { fr: "Il n’a pas plu hier.", en: "It did not rain yesterday." },
            question: { fr: "A-t-il plu hier ?", en: "Did it rain yesterday?" }
          },
          {
            verbId: "comprendre",
            infinitive: "comprendre",
            infinitiveIpa: "/kɔ̃pʁɑ̃dʁ/",
            meaning: "to understand",
            auxiliary: "avoir",
            pastParticiple: "compris",
            pastParticipleIpa: "/kɔ̃pʁi/",
            pattern: "comprendre → compris",
            note: "Same past-participle family as prendre → pris.",
            statement: { fr: "Tu as compris la consigne.", en: "You understood the instruction." },
            negative: { fr: "Tu n’as pas compris la consigne.", en: "You did not understand the instruction." },
            question: { fr: "As-tu compris la consigne ?", en: "Did you understand the instruction?" }
          },
          {
            verbId: "vivre",
            infinitive: "vivre",
            infinitiveIpa: "/vivʁ/",
            meaning: "to live / experience",
            auxiliary: "avoir",
            pastParticiple: "vécu",
            pastParticipleIpa: "/veky/",
            pattern: "vivre → vécu",
            note: "Irregular past participle.",
            statement: { fr: "Nous avons vécu à Lyon.", en: "We lived in Lyon." },
            negative: { fr: "Nous n’avons pas vécu à Lyon.", en: "We did not live in Lyon." },
            question: { fr: "Avons-nous vécu à Lyon ?", en: "Did we live in Lyon?" }
          }
        ]
      },
      {
        key: "pronominal",
        title: "Pronominal verbs → être + past participle",
        indexTitle: "Pronominal",
        headers: {
          verb: "Verb",
          participle: "Passé composé",
          examples: "Statement / negation / question"
        },
        verbs: [
          {
            "verbId": "seRencontrer",
            "infinitive": "se rencontrer",
            "infinitiveIpa": "/sə ʁɑ̃.kɔ̃.tʁe/",
            "meaning": "to meet each other",
            "auxiliary": "être",
            "pastParticiple": "rencontré",
            "pastParticipleIpa": "/ʁɑ̃.kɔ̃.tʁe/",
            "pattern": "se rencontrer → rencontré",
            "note": "Reciprocal meeting normally uses a plural subject: nous nous rencontrons. Singular reflexive forms such as je me rencontre are unusual and introspective; use je rencontre Paul for I meet Paul. Compare se voir, see each other, with se rencontrer, meet or first get acquainted.",
            "statement": {
              "fr": "Elles se sont rencontrées à la gare.",
              "en": "They met at the station."
            },
            "negative": {
              "fr": "Elles ne se sont pas rencontrées à la gare.",
              "en": "They did not meet at the station."
            },
            "question": {
              "fr": "Se sont-elles rencontrées à la gare ?",
              "en": "Did they meet at the station?"
            }
          },
          {
            "verbId": "seDonner",
            "infinitive": "se donner",
            "infinitiveIpa": "/sə dɔ.ne/",
            "meaning": "to give oneself / each other",
            "auxiliary": "être",
            "pastParticiple": "donné",
            "pastParticipleIpa": "/dɔ.ne/",
            "pattern": "se donner → donné",
            "note": "This entry teaches se donner quelque chose: donner quelque chose à quelqu’un makes se indirect. Elles se sont donné des conseils has no subject agreement. A preceding direct object does agree: les idées qu’elles se sont données. The different se donner à une cause means devote oneself and can take subject agreement.",
            "statement": {
              "fr": "Elles se sont donné des conseils.",
              "en": "They gave each other advice."
            },
            "negative": {
              "fr": "Elles ne se sont pas donné de conseils.",
              "en": "They did not give each other advice."
            },
            "question": {
              "fr": "Se sont-elles donné des conseils ?",
              "en": "Did they give each other advice?"
            }
          },
          {
            "verbId": "sOffrir",
            "infinitive": "s’offrir",
            "infinitiveIpa": "/sɔ.fʁiʁ/",
            "meaning": "to treat oneself / give each other",
            "auxiliary": "être",
            "pastParticiple": "offert",
            "pastParticipleIpa": "/ɔ.fɛʁ/",
            "pattern": "s’offrir → offert",
            "note": "Offrir takes -er-like present endings: je m’offre, nous nous offrons. This entry teaches s’offrir quelque chose: se is indirect, so elles se sont offert des fleurs has no subject agreement. A preceding direct object agrees: les fleurs qu’elles se sont offertes. S’offrir à quelqu’un is a different construction.",
            "statement": {
              "fr": "Elles se sont offert des fleurs.",
              "en": "They gave each other flowers."
            },
            "negative": {
              "fr": "Elles ne se sont pas offert de fleurs.",
              "en": "They did not give each other flowers."
            },
            "question": {
              "fr": "Se sont-elles offert des fleurs ?",
              "en": "Did they give each other flowers?"
            }
          },
          {
            "verbId": "seReveiller",
            "infinitive": "se réveiller",
            "infinitiveIpa": "/sə ʁe.ve.je/",
            "meaning": "to wake up",
            "auxiliary": "être",
            "pastParticiple": "réveillé",
            "pastParticipleIpa": "/ʁe.ve.je/",
            "pattern": "se réveiller → réveillé",
            "note": "Se réveiller means wake up; se lever means get up or leave the bed. Compare réveiller quelqu’un, wake someone, with se réveiller, wake up. Keep é and ill; nous nous réveillions and vous vous réveilliez retain the imperfect/subjunctive i.",
            "statement": {
              "fr": "Elles se sont réveillées à sept heures.",
              "en": "They woke up at seven."
            },
            "negative": {
              "fr": "Elles ne se sont pas réveillées à sept heures.",
              "en": "They did not wake up at seven."
            },
            "question": {
              "fr": "Se sont-elles réveillées à sept heures ?",
              "en": "Did they wake up at seven?"
            }
          },
          {
            "verbId": "sEnerver",
            "infinitive": "s’énerver",
            "infinitiveIpa": "/se.nɛʁ.ve/",
            "meaning": "to get annoyed / worked up",
            "auxiliary": "être",
            "pastParticiple": "énervé",
            "pastParticipleIpa": "/e.nɛʁ.ve/",
            "pattern": "s’énerver → énervé",
            "note": "Compare ce bruit m’énerve, this noise annoys me, with je m’énerve, I get worked up. Keep é. Ne t’énerve pas ! is a common reassuring command. Affirmative commands such as énerve-toi need a special context.",
            "statement": {
              "fr": "Elles se sont énervées à cause du bruit.",
              "en": "They got annoyed because of the noise."
            },
            "negative": {
              "fr": "Elles ne se sont pas énervées à cause du bruit.",
              "en": "They did not get annoyed because of the noise."
            },
            "question": {
              "fr": "Se sont-elles énervées à cause du bruit ?",
              "en": "Did they get annoyed because of the noise?"
            }
          },
          {
            "verbId": "sAmuser",
            "infinitive": "s’amuser",
            "infinitiveIpa": "/sa.my.ze/",
            "meaning": "to have fun / enjoy oneself",
            "auxiliary": "être",
            "pastParticiple": "amusé",
            "pastParticipleIpa": "/a.my.ze/",
            "pattern": "s’amuser → amusé",
            "note": "Compare amuser quelqu’un, entertain someone, with s’amuser, have fun. Use s’amuser à + infinitive for an enjoyable activity and s’amuser de quelque chose for finding something amusing. Its opposite is s’ennuyer, be bored.",
            "statement": {
              "fr": "Elles se sont amusées pendant la fête.",
              "en": "They had fun during the party."
            },
            "negative": {
              "fr": "Elles ne se sont pas amusées pendant la fête.",
              "en": "They did not have fun during the party."
            },
            "question": {
              "fr": "Se sont-elles amusées pendant la fête ?",
              "en": "Did they have fun during the party?"
            }
          },
          {
            "verbId": "seDevelopper",
            "infinitive": "se développer",
            "infinitiveIpa": "/sə de.və.lɔ.pe/",
            "meaning": "to develop / grow",
            "auxiliary": "être",
            "pastParticiple": "développé",
            "pastParticipleIpa": "/de.və.lɔ.pe/",
            "pattern": "se développer → développé",
            "note": "Se développer describes growth or development: une entreprise se développe, des compétences se développent. Compare développer une idée, develop an idea, with l’idée se développe, the idea develops. Keep é and both p letters.",
            "statement": {
              "fr": "Ces compétences se sont développées avec la pratique.",
              "en": "These skills developed with practice."
            },
            "negative": {
              "fr": "Ces compétences ne se sont pas développées avec la pratique.",
              "en": "These skills did not develop with practice."
            },
            "question": {
              "fr": "Ces compétences se sont-elles développées avec la pratique ?",
              "en": "Did these skills develop with practice?"
            }
          },
          {
            verbId: "seConcentrer",
            infinitive: "se concentrer",
            infinitiveIpa: "/sə kɔ̃.sɑ̃.tʁe/",
            meaning: "to concentrate / focus",
            auxiliary: "être",
            pastParticiple: "concentré",
            pastParticipleIpa: "/kɔ̃.sɑ̃.tʁe/",
            pattern: "se concentrer → concentré",
            note: "Use être and agree with the subject: elle s’est concentrée; elles se sont concentrées. Sur introduces what you focus on.",
            statement: { fr: "Elles se sont concentrées sur les consignes.", en: "They focused on the instructions." },
            negative: { fr: "Elles ne se sont pas concentrées sur les consignes.", en: "They did not focus on the instructions." },
            question: { fr: "Sur quoi se sont-elles concentrées ?", en: "What did they focus on?" }
          },
          {
            verbId: "sArreter",
            infinitive: "s’arrêter",
            infinitiveIpa: "/sa.ʁɛ.te/",
            meaning: "to stop / pause",
            auxiliary: "être",
            pastParticiple: "arrêté",
            pastParticipleIpa: "/a.ʁɛ.te/",
            pattern: "s’arrêter → arrêté",
            note: "Use être and agree with the subject in the ordinary stop meaning: elle s’est arrêtée; elles se sont arrêtées. Compare arrêter la voiture, with avoir.",
            statement: { fr: "Elles se sont arrêtées à la boulangerie.", en: "They stopped at the bakery." },
            negative: { fr: "Elles ne se sont pas arrêtées à la boulangerie.", en: "They did not stop at the bakery." },
            question: { fr: "Où se sont-elles arrêtées ?", en: "Where did they stop?" }
          },
          {
            verbId: "sAdapter",
            infinitive: "s’adapter",
            infinitiveIpa: "/sa.dap.te/",
            meaning: "to adapt / adjust to",
            auxiliary: "être",
            pastParticiple: "adapté",
            pastParticipleIpa: "/a.dap.te/",
            pattern: "s’adapter → adapté",
            note: "Use être and agree with the subject in the ordinary adjust-to meaning: elle s’est adaptée; elles se sont adaptées. Keep à before the situation.",
            statement: { fr: "Elles se sont adaptées à leur nouvel environnement.", en: "They adjusted to their new surroundings." },
            negative: { fr: "Elles ne se sont pas adaptées à leur nouvel environnement.", en: "They did not adjust to their new surroundings." },
            question: { fr: "Se sont-elles adaptées à leur nouvel environnement ?", en: "Did they adjust to their new surroundings?" }
          },
          {
            verbId: "seSouhaiter",
            infinitive: "se souhaiter",
            infinitiveIpa: "/sə swe.te/",
            meaning: "to wish each other / oneself",
            auxiliary: "être",
            pastParticiple: "souhaité",
            pastParticipleIpa: "/swe.te/",
            pattern: "se souhaiter → souhaité",
            note: "Se is indirect: souhaiter quelque chose à quelqu’un. No agreement with se in elles se sont souhaité bonne chance. Agreement is possible with a separate preceding direct object: les bonnes choses qu’elles se sont souhaitées.",
            statement: { fr: "Elles se sont souhaité bonne chance.", en: "They wished each other good luck." },
            negative: { fr: "Elles ne se sont pas souhaité bonne chance.", en: "They did not wish each other good luck." },
            question: { fr: "Se sont-elles souhaité bonne chance ?", en: "Did they wish each other good luck?" }
          },
          {
            verbId: "seControler",
            infinitive: "se contrôler",
            infinitiveIpa: "/sə kɔ̃.tʁo.le/",
            meaning: "to control oneself / keep one’s composure",
            auxiliary: "être",
            pastParticiple: "contrôlé(e)(s)",
            pastParticipleIpa: "/kɔ̃.tʁo.le/",
            pattern: "se contrôler → contrôlé",
            note: "The reflexive pronoun is the preceding direct object. The participle agrees with the subject: elle s’est contrôlée; elles se sont contrôlées.",
            statement: { fr: "Elles se sont contrôlées pendant le débat.", en: "They controlled themselves during the debate." },
            negative: { fr: "Elles ne se sont pas contrôlées pendant le débat.", en: "They did not control themselves during the debate." },
            question: { fr: "Se sont-elles contrôlées pendant le débat ?", en: "Did they control themselves during the debate?" }
          },
          {
            verbId: "sAbonner",
            infinitive: "s’abonner",
            infinitiveIpa: "/sa.bɔ.ne/",
            meaning: "to subscribe",
            auxiliary: "être",
            pastParticiple: "abonné(e)(s)",
            pastParticipleIpa: "/a.bɔ.ne/",
            pattern: "s’abonner → abonné",
            note: "Use s’abonner à. The pronominal verb takes être and the participle agrees with the subject: elle s’est abonnée; elles se sont abonnées.",
            statement: { fr: "Elles se sont abonnées au journal local.", en: "They subscribed to the local newspaper." },
            negative: { fr: "Elles ne se sont pas abonnées au journal local.", en: "They did not subscribe to the local newspaper." },
            question: { fr: "À quel journal se sont-elles abonnées ?", en: "Which newspaper did they subscribe to?" }
          },
          {
            verbId: "sOccuper",
            infinitive: "s’occuper",
            infinitiveIpa: "/sɔ.ky.pe/",
            meaning: "to take care of / deal with",
            auxiliary: "être",
            pastParticiple: "occupé(e)(s)",
            pastParticipleIpa: "/ɔ.ky.pe/",
            pattern: "s’occuper → occupé",
            note: "Use s’occuper de + person, thing, or infinitive. The participle agrees with the subject: elle s’est occupée; elles se sont occupées.",
            statement: { fr: "Elles se sont occupées des enfants.", en: "They took care of the children." },
            negative: { fr: "Elles ne se sont pas occupées des enfants.", en: "They did not take care of the children." },
            question: { fr: "De qui se sont-elles occupées ?", en: "Who did they take care of?" }
          },
          {
            verbId: "sInteresser",
            infinitive: "s’intéresser",
            infinitiveIpa: "/sɛ̃.te.ʁe.se/",
            meaning: "to be interested in / take an interest in",
            auxiliary: "être",
            pastParticiple: "intéressé(e)(s)",
            pastParticipleIpa: "/ɛ̃.te.ʁe.se/",
            pattern: "s’intéresser → intéressé",
            note: "Use s’intéresser à + topic. The participle agrees with the subject: elle s’est intéressée; elles se sont intéressées.",
            statement: { fr: "Elles se sont intéressées à l’histoire.", en: "They became interested in history." },
            negative: { fr: "Elles ne se sont pas intéressées à l’histoire.", en: "They did not become interested in history." },
            question: { fr: "À quoi se sont-elles intéressées ?", en: "What did they become interested in?" }
          },
          {
            verbId: "seLaver",
            infinitive: "se laver",
            infinitiveIpa: "/sə lave/",
            meaning: "to wash oneself",
            auxiliary: "être",
            pastParticiple: "lavé(e)(s)",
            pastParticipleIpa: "/lave/",
            pattern: "se laver → lavé",
            note: "Pronominal verbs use être in passé composé.",
            statement: { fr: "Je me suis lavé les mains.", en: "I washed my hands." },
            negative: { fr: "Je ne me suis pas lavé les mains.", en: "I did not wash my hands." },
            question: { fr: "Est-ce que je me suis lavé les mains ?", en: "Did I wash my hands?" }
          },
          {
            verbId: "seLever",
            infinitive: "se lever",
            infinitiveIpa: "/sə ləve/",
            meaning: "to get up",
            auxiliary: "être",
            pastParticiple: "levé(e)(s)",
            pastParticipleIpa: "/ləve/",
            pattern: "se lever → levé",
            note: "Pronominal verbs use être in passé composé.",
            statement: { fr: "Tu t’es levé tôt.", en: "You got up early." },
            negative: { fr: "Tu ne t’es pas levé tôt.", en: "You did not get up early." },
            question: { fr: "T’es-tu levé tôt ?", en: "Did you get up early?" }
          },
          {
            verbId: "seReposer",
            infinitive: "se reposer",
            infinitiveIpa: "/sə ʁəpoze/",
            meaning: "to rest",
            auxiliary: "être",
            pastParticiple: "reposé(e)(s)",
            pastParticipleIpa: "/ʁəpoze/",
            pattern: "se reposer → reposé",
            note: "Pronominal verbs use être in passé composé.",
            statement: { fr: "Il s’est reposé après le travail.", en: "He rested after work." },
            negative: { fr: "Il ne s’est pas reposé après le travail.", en: "He did not rest after work." },
            question: { fr: "S’est-il reposé après le travail ?", en: "Did he rest after work?" }
          },
          {
            verbId: "sAppeler",
            infinitive: "s’appeler",
            infinitiveIpa: "/saple/",
            meaning: "to be called / call oneself",
            auxiliary: "être",
            pastParticiple: "appelé(e)(s)",
            pastParticipleIpa: "/aple/",
            pattern: "s’appeler → appelé",
            note: "Less common in passé composé, but possible when someone called themselves by a name.",
            statement: { fr: "Il s’est appelé Paul dans le jeu.", en: "He called himself Paul in the game." },
            negative: { fr: "Il ne s’est pas appelé Paul dans le jeu.", en: "He did not call himself Paul in the game." },
            question: { fr: "Comment s’est-il appelé dans le jeu ?", en: "What did he call himself in the game?" }
          },
          {
            verbId: "sHabiller",
            infinitive: "s’habiller",
            infinitiveIpa: "/sabije/",
            meaning: "to get dressed",
            auxiliary: "être",
            pastParticiple: "habillé(e)(s)",
            pastParticipleIpa: "/abije/",
            pattern: "s’habiller → habillé",
            note: "Pronominal verbs use être in passé composé.",
            statement: { fr: "Elle s’est habillée vite.", en: "She got dressed quickly." },
            negative: { fr: "Elle ne s’est pas habillée vite.", en: "She did not get dressed quickly." },
            question: { fr: "S’est-elle habillée vite ?", en: "Did she get dressed quickly?" }
          },
          {
            verbId: "seTrouver",
            infinitive: "se trouver",
            infinitiveIpa: "/sə tʁuve/",
            meaning: "to be located / to find oneself",
            auxiliary: "être",
            pastParticiple: "trouvé(e)(s)",
            pastParticipleIpa: "/tʁuve/",
            pattern: "se trouver → trouvé",
            note: "With être in passé composé, it often means “found oneself / ended up” in a place.",
            statement: { fr: "Nous nous sommes trouvés devant la gare.", en: "We found ourselves in front of the train station." },
            negative: { fr: "Nous ne nous sommes pas trouvés devant la gare.", en: "We did not find ourselves in front of the train station." },
            question: { fr: "Nous sommes-nous trouvés devant la gare ?", en: "Did we find ourselves in front of the train station?" }
          },
          {
            verbId: "sePasser",
            infinitive: "se passer",
            infinitiveIpa: "/sə pa.se/",
            meaning: "to happen / go / do without",
            auxiliary: "être",
            pastParticiple: "passé(e)(s)",
            pastParticipleIpa: "/pa.se/",
            pattern: "se passer → passé",
            note: "The ordinary lexicalized meanings agree with the subject: la réunion s’est bien passée. In se passer quelque chose, se is indirect, so there is no agreement: elles se sont passé le sel.",
            statement: { fr: "La réunion s’est bien passée.", en: "The meeting went well." },
            negative: { fr: "La réunion ne s’est pas bien passée.", en: "The meeting did not go well." },
            question: { fr: "Comment la réunion s’est-elle passée ?", en: "How did the meeting go?" }
          },
          {
            verbId: "sePromener",
            infinitive: "se promener",
            infinitiveIpa: "/sə pʁɔmne/",
            meaning: "to take a walk / stroll",
            auxiliary: "être",
            pastParticiple: "promené(e)(s)",
            pastParticipleIpa: "/pʁɔmne/",
            pattern: "se promener → promené",
            note: "Pronominal verbs use être in passé composé.",
            statement: { fr: "Nous nous sommes promenés dans le parc.", en: "We took a walk in the park." },
            negative: { fr: "Nous ne nous sommes pas promenés dans le parc.", en: "We did not take a walk in the park." },
            question: { fr: "Nous sommes-nous promenés dans le parc ?", en: "Did we take a walk in the park?" }
          },
          {
            verbId: "seRappeler",
            infinitive: "se rappeler",
            infinitiveIpa: "/sə ʁa.pə.le/",
            meaning: "to remember",
            auxiliary: "être",
            pastParticiple: "rappelé",
            pastParticipleIpa: "/ʁa.pə.le/",
            pattern: "se rappeler → rappelé",
            note: "Se rappeler takes a direct object without de. A following direct object keeps rappelé invariant: elles se sont rappelé cette histoire. A preceding direct object triggers agreement: l’histoire qu’elles se sont rappelée.",
            statement: { fr: "Elles se sont rappelé cette histoire.", en: "They remembered this story." },
            negative: { fr: "Elles ne se sont pas rappelé cette histoire.", en: "They did not remember this story." },
            question: { fr: "Se sont-elles rappelé cette histoire ?", en: "Did they remember this story?" }
          },
          {
            verbId: "sAimer",
            infinitive: "s’aimer",
            infinitiveIpa: "/s‿ɛme/",
            meaning: "to love oneself / each other",
            auxiliary: "être",
            pastParticiple: "aimé(e)(s)",
            pastParticipleIpa: "/eme/",
            pattern: "s’aimer → aimé",
            note: "With a reciprocal direct object, the past participle agrees with the subject.",
            statement: { fr: "Ils se sont aimés.", en: "They loved each other." },
            negative: { fr: "Ils ne se sont pas aimés.", en: "They did not love each other." },
            question: { fr: "Se sont-ils aimés ?", en: "Did they love each other?" }
          },
          {
            verbId: "seConnaitre",
            infinitive: "se connaître",
            infinitiveIpa: "/sə kɔnɛtʁ/",
            meaning: "to know oneself / each other",
            auxiliary: "être",
            pastParticiple: "connu(e)(s)",
            pastParticipleIpa: "/kɔny/",
            pattern: "se connaître → connu",
            note: "With a reciprocal direct object, the past participle agrees with the subject.",
            statement: { fr: "Nous nous sommes connus à l’université.", en: "We met at university." },
            negative: { fr: "Nous ne nous sommes pas connus à l’université.", en: "We did not meet at university." },
            question: { fr: "Est-ce que nous nous sommes connus à l’université ?", en: "Did we meet at university?" }
          },
          {
            verbId: "seMarier",
            infinitive: "se marier",
            infinitiveIpa: "/sə maʁje/",
            meaning: "to get married",
            auxiliary: "être",
            pastParticiple: "marié(e)(s)",
            pastParticipleIpa: "/maʁje/",
            pattern: "se marier → marié",
            note: "Pronominal verbs use être in passé composé; the past participle agrees with the subject.",
            statement: { fr: "Elle s’est mariée en juin.", en: "She got married in June." },
            negative: { fr: "Elle ne s’est pas mariée en juin.", en: "She did not get married in June." },
            question: { fr: "S’est-elle mariée en juin ?", en: "Did she get married in June?" }
          },
          {
            verbId: "seVoir",
            infinitive: "se voir",
            infinitiveIpa: "/sə vwaʁ/",
            meaning: "to see oneself / each other",
            auxiliary: "être",
            pastParticiple: "vu(e)(s)",
            pastParticipleIpa: "/vy/",
            pattern: "se voir → vu",
            note: "When it means “to see each other,” se is a direct object, so the past participle agrees.",
            statement: { fr: "Nous nous sommes vus hier.", en: "We saw each other yesterday." },
            negative: { fr: "Nous ne nous sommes pas vus hier.", en: "We did not see each other yesterday." },
            question: { fr: "Nous sommes-nous vus hier ?", en: "Did we see each other yesterday?" }
          },
          {
            verbId: "seRegarder",
            infinitive: "se regarder",
            infinitiveIpa: "/sə ʁəɡaʁde/",
            meaning: "to look at oneself / each other",
            auxiliary: "être",
            pastParticiple: "regardé(e)(s)",
            pastParticipleIpa: "/ʁəɡaʁde/",
            pattern: "se regarder → regardé",
            note: "When se is the direct object, the past participle agrees with the subject.",
            statement: { fr: "Elles se sont regardées dans le miroir.", en: "They looked at themselves in the mirror." },
            negative: { fr: "Elles ne se sont pas regardées dans le miroir.", en: "They did not look at themselves in the mirror." },
            question: { fr: "Se sont-elles regardées dans le miroir ?", en: "Did they look at themselves in the mirror?" }
          },
          {
            verbId: "seDire",
            infinitive: "se dire",
            infinitiveIpa: "/sə diʁ/",
            meaning: "to say to oneself / each other",
            auxiliary: "être",
            pastParticiple: "dit",
            pastParticipleIpa: "/di/",
            pattern: "se dire → dit",
            note: "In dire quelque chose à quelqu’un, se is indirect, so there is no agreement: ils se sont dit bonjour.",
            statement: { fr: "Ils se sont dit bonjour.", en: "They said hello to each other." },
            negative: { fr: "Ils ne se sont pas dit bonjour.", en: "They did not say hello to each other." },
            question: { fr: "Se sont-ils dit bonjour ?", en: "Did they say hello to each other?" }
          },
          {
            verbId: "seVendre",
            infinitive: "se vendre",
            infinitiveIpa: "/sə vɑ̃dʁ/",
            meaning: "to market oneself / sell",
            auxiliary: "être",
            pastParticiple: "vendu(e)(s)",
            pastParticipleIpa: "/vɑ̃dy/",
            pattern: "se vendre → vendu",
            note: "In the middle/passive use, the past participle agrees with the grammatical subject.",
            statement: { fr: "Ces billets se sont bien vendus.", en: "These tickets sold well." },
            negative: { fr: "Ces billets ne se sont pas bien vendus.", en: "These tickets did not sell well." },
            question: { fr: "Ces billets se sont-ils bien vendus ?", en: "Did these tickets sell well?" }
          },
          {
            verbId: "seSouvenir",
            infinitive: "se souvenir",
            infinitiveIpa: "/sə suvəniʁ/",
            meaning: "to remember",
            auxiliary: "être",
            pastParticiple: "souvenu(e)(s)",
            pastParticipleIpa: "/suvəny/",
            pattern: "se souvenir → souvenu",
            note: "Se souvenir de is a fixed pronominal verb and uses être; the past participle agrees with the subject.",
            statement: { fr: "Elle s’est souvenue de son nom.", en: "She remembered his or her name." },
            negative: { fr: "Elle ne s’est pas souvenue de son nom.", en: "She did not remember his or her name." },
            question: { fr: "De quoi s’est-elle souvenue ?", en: "What did she remember?" }
          },
          {
            verbId: "sEnvoler",
            infinitive: "s’envoler",
            infinitiveIpa: "/sɑ̃vɔle/",
            meaning: "to fly away / take off",
            auxiliary: "être",
            pastParticiple: "envolé(e)(s)",
            pastParticipleIpa: "/ɑ̃vɔle/",
            pattern: "s’envoler → envolé",
            note: "S’envoler uses être for taking off or flying away.",
            statement: { fr: "L’avion s’est envolé à midi.", en: "The plane took off at noon." },
            negative: { fr: "L’avion ne s’est pas envolé à midi.", en: "The plane did not take off at noon." },
            question: { fr: "L’avion s’est-il envolé à midi ?", en: "Did the plane take off at noon?" }
          },
          {
            verbId: "sAssumer",
            infinitive: "s’assumer",
            infinitiveIpa: "/sa.sy.me/",
            meaning: "to accept / own oneself",
            auxiliary: "être",
            pastParticiple: "assumé(e)(s)",
            pastParticipleIpa: "/a.sy.me/",
            pattern: "s’assumer → assumé",
            note: "With a direct reflexive object, the past participle agrees with the subject.",
            statement: { fr: "Elle s’est enfin assumée.", en: "She finally accepted herself." },
            negative: { fr: "Elle ne s’est pas encore assumée.", en: "She has not accepted herself yet." },
            question: { fr: "S’est-elle enfin assumée ?", en: "Did she finally accept herself?" }
          },
          {
            verbId: "sEnnuyer",
            infinitive: "s’ennuyer",
            infinitiveIpa: "/sɑ̃nɥije/",
            meaning: "to be bored",
            auxiliary: "être",
            pastParticiple: "ennuyé(e)(s)",
            pastParticipleIpa: "/ɑ̃nɥije/",
            pattern: "s’ennuyer → ennuyé",
            note: "As a reflexive verb, s’ennuyer uses être; the past participle agrees with the subject.",
            statement: { fr: "Ils se sont ennuyés pendant le film.", en: "They were bored during the movie." },
            negative: { fr: "Ils ne se sont pas ennuyés pendant le film.", en: "They were not bored during the movie." },
            question: { fr: "Se sont-ils ennuyés pendant le film ?", en: "Were they bored during the movie?" }
          },
          {
            verbId: "seDetendre",
            infinitive: "se détendre",
            infinitiveIpa: "/sə detɑ̃dʁ/",
            meaning: "to relax",
            auxiliary: "être",
            pastParticiple: "détendu(e)(s)",
            pastParticipleIpa: "/detɑ̃dy/",
            pattern: "se détendre → détendu",
            note: "With a direct reflexive object, the past participle agrees with the subject.",
            statement: { fr: "Nous nous sommes détendus après le travail.", en: "We relaxed after work." },
            negative: { fr: "Nous ne nous sommes pas détendus après le travail.", en: "We did not relax after work." },
            question: { fr: "Est-ce que nous nous sommes détendus après le travail ?", en: "Did we relax after work?" }
          },
          {
            verbId: "seCalmer",
            infinitive: "se calmer",
            infinitiveIpa: "/sə kalme/",
            meaning: "to calm down",
            auxiliary: "être",
            pastParticiple: "calmé(e)(s)",
            pastParticipleIpa: "/kalme/",
            pattern: "se calmer → calmé",
            note: "With a direct reflexive object, the past participle agrees with the subject.",
            statement: { fr: "Elle s’est calmée après quelques minutes.", en: "She calmed down after a few minutes." },
            negative: { fr: "Elle ne s’est pas calmée après quelques minutes.", en: "She did not calm down after a few minutes." },
            question: { fr: "S’est-elle calmée après quelques minutes ?", en: "Did she calm down after a few minutes?" }
          },
          {
            verbId: "seBaigner",
            infinitive: "se baigner",
            infinitiveIpa: "/sə bɛɲe/",
            meaning: "to swim / bathe",
            auxiliary: "être",
            pastParticiple: "baigné(e)(s)",
            pastParticipleIpa: "/bɛɲe/",
            pattern: "se baigner → baigné",
            note: "As a reflexive verb, se baigner uses être; the past participle agrees with the subject.",
            statement: { fr: "Ils se sont baignés dans la mer.", en: "They swam in the sea." },
            negative: { fr: "Ils ne se sont pas baignés dans la mer.", en: "They did not swim in the sea." },
            question: { fr: "Se sont-ils baignés dans la mer ?", en: "Did they swim in the sea?" }
          },
          {
            verbId: "sInquieter",
            infinitive: "s’inquiéter",
            infinitiveIpa: "/sɛ̃kjete/",
            meaning: "to worry / be worried",
            auxiliary: "être",
            pastParticiple: "inquiété(e)(s)",
            pastParticipleIpa: "/ɛ̃kjete/",
            pattern: "s’inquiéter → inquiété",
            note: "The lexicalized pronominal form uses être; the past participle agrees with the subject.",
            statement: { fr: "Elles se sont inquiétées pour leur mère.", en: "They worried about their mother." },
            negative: { fr: "Elles ne se sont pas inquiétées pour leur mère.", en: "They did not worry about their mother." },
            question: { fr: "Pourquoi se sont-elles inquiétées pour leur mère ?", en: "Why did they worry about their mother?" }
          }
        ]
      }
    ];

    const etreAuxiliaryVerbs = [
      {
        verbId: "aller",
        infinitive: "aller",
        infinitiveIpa: "/ale/",
        pastParticiple: "allé(e)(s)",
        pastParticipleIpa: "/ale/",
        meaning: "to go",
        note: "Uses être for movement from one place to another.",
        etreExamples: [
          { fr: "Elle est allée au marché.", en: "She went to the market.", negative: "Elle n’est pas allée au marché.", negativeEn: "She did not go to the market.", question: "Est-elle allée au marché ?", questionEn: "Did she go to the market?" }
        ]
      },
      {
        verbId: "venir",
        infinitive: "venir",
        infinitiveIpa: "/vəniʁ/",
        pastParticiple: "venu(e)(s)",
        pastParticipleIpa: "/vəny/",
        meaning: "to come",
        note: "Uses être; the past participle agrees with the subject.",
        etreExamples: [
          { fr: "Ils sont venus dîner.", en: "They came to have dinner.", negative: "Ils ne sont pas venus dîner.", negativeEn: "They did not come to have dinner.", question: "Sont-ils venus dîner ?", questionEn: "Did they come to have dinner?" }
        ]
      },
      {
        verbId: "arriver",
        infinitive: "arriver",
        infinitiveIpa: "/aʁive/",
        pastParticiple: "arrivé(e)(s)",
        pastParticipleIpa: "/aʁive/",
        meaning: "to arrive",
        note: "Uses être for arriving.",
        etreExamples: [
          { fr: "Nous sommes arrivés à huit heures.", en: "We arrived at eight o’clock.", negative: "Nous ne sommes pas arrivés à huit heures.", negativeEn: "We did not arrive at eight o’clock.", question: "Sommes-nous arrivés à huit heures ?", questionEn: "Did we arrive at eight o’clock?" }
        ]
      },
      {
        verbId: "partir",
        infinitive: "partir",
        infinitiveIpa: "/paʁtiʁ/",
        pastParticiple: "parti(e)(s)",
        pastParticipleIpa: "/paʁti/",
        meaning: "to leave",
        note: "Uses être for leaving.",
        etreExamples: [
          { fr: "Tu es parti tôt.", en: "You left early.", negative: "Tu n’es pas parti tôt.", negativeEn: "You did not leave early.", question: "Es-tu parti tôt ?", questionEn: "Did you leave early?" }
        ]
      },
      {
        verbId: "entrer",
        infinitive: "entrer",
        infinitiveIpa: "/ɑ̃tʁe/",
        pastParticiple: "entré(e)(s)",
        pastParticipleIpa: "/ɑ̃tʁe/",
        meaning: "to enter / go in",
        note: "Uses être when the subject enters.",
        etreExamples: [
          { fr: "Il est entré dans la classe.", en: "He entered the classroom.", negative: "Il n’est pas entré dans la classe.", negativeEn: "He did not enter the classroom.", question: "Est-il entré dans la classe ?", questionEn: "Did he enter the classroom?" }
        ],
        avoirNote: "Uses avoir with a direct object, especially in practical phrases like entering a code.",
        avoirExamples: [
          { fr: "Tu as entré le code.", en: "You entered the code.", negative: "Tu n’as pas entré le code.", negativeEn: "You did not enter the code.", question: "As-tu entré le code ?", questionEn: "Did you enter the code?" }
        ]
      },
      {
        verbId: "sortir",
        infinitive: "sortir",
        infinitiveIpa: "/sɔʁtiʁ/",
        pastParticiple: "sorti(e)(s)",
        pastParticipleIpa: "/sɔʁti/",
        meaning: "to go out / take out",
        note: "Uses être when the subject goes out.",
        etreExamples: [
          { fr: "Elle est sortie du bureau.", en: "She left the office.", negative: "Elle n’est pas sortie du bureau.", negativeEn: "She did not leave the office.", question: "Est-elle sortie du bureau ?", questionEn: "Did she leave the office?" }
        ],
        avoirNote: "Uses avoir when someone takes something out.",
        avoirExamples: [
          { fr: "Elle a sorti les clés de son sac.", en: "She took the keys out of her bag.", negative: "Elle n’a pas sorti les clés de son sac.", negativeEn: "She did not take the keys out of her bag.", question: "A-t-elle sorti les clés de son sac ?", questionEn: "Did she take the keys out of her bag?" }
        ]
      },
      {
        verbId: "monter",
        infinitive: "monter",
        infinitiveIpa: "/mɔ̃te/",
        pastParticiple: "monté(e)(s)",
        pastParticipleIpa: "/mɔ̃te/",
        meaning: "to go up / take up",
        note: "Uses être when the subject goes up.",
        etreExamples: [
          { fr: "Nous sommes montés au troisième étage.", en: "We went up to the third floor.", negative: "Nous ne sommes pas montés au troisième étage.", negativeEn: "We did not go up to the third floor.", question: "Sommes-nous montés au troisième étage ?", questionEn: "Did we go up to the third floor?" }
        ],
        avoirNote: "Uses avoir when someone carries or takes something up.",
        avoirExamples: [
          { fr: "Nous avons monté les valises.", en: "We carried the suitcases upstairs.", negative: "Nous n’avons pas monté les valises.", negativeEn: "We did not carry the suitcases upstairs.", question: "Avons-nous monté les valises ?", questionEn: "Did we carry the suitcases upstairs?" }
        ]
      },
      {
        verbId: "descendre",
        infinitive: "descendre",
        infinitiveIpa: "/desɑ̃dʁ/",
        pastParticiple: "descendu(e)(s)",
        pastParticipleIpa: "/desɑ̃dy/",
        meaning: "to go down / take down",
        note: "Uses être when the subject goes down.",
        etreExamples: [
          { fr: "Il est descendu du train.", en: "He got off the train.", negative: "Il n’est pas descendu du train.", negativeEn: "He did not get off the train.", question: "Est-il descendu du train ?", questionEn: "Did he get off the train?" }
        ],
        avoirNote: "Uses avoir when someone takes something down.",
        avoirExamples: [
          { fr: "Il a descendu les cartons à la cave.", en: "He took the boxes down to the cellar.", negative: "Il n’a pas descendu les cartons à la cave.", negativeEn: "He did not take the boxes down to the cellar.", question: "A-t-il descendu les cartons à la cave ?", questionEn: "Did he take the boxes down to the cellar?" }
        ]
      },
      {
        verbId: "rentrer",
        infinitive: "rentrer",
        infinitiveIpa: "/ʁɑ̃tʁe/",
        pastParticiple: "rentré(e)(s)",
        pastParticipleIpa: "/ʁɑ̃tʁe/",
        meaning: "to return home / bring in",
        note: "Uses être when the subject returns home or goes back in.",
        etreExamples: [
          { fr: "Je suis rentré tard.", en: "I came home late.", negative: "Je ne suis pas rentré tard.", negativeEn: "I did not come home late.", question: "Suis-je rentré tard ?", questionEn: "Did I come home late?" }
        ],
        avoirNote: "Uses avoir when someone brings something in.",
        avoirExamples: [
          { fr: "J’ai rentré la voiture au garage.", en: "I brought the car into the garage.", negative: "Je n’ai pas rentré la voiture au garage.", negativeEn: "I did not bring the car into the garage.", question: "Ai-je rentré la voiture au garage ?", questionEn: "Did I bring the car into the garage?" }
        ]
      },
      {
        verbId: "revenir",
        infinitive: "revenir",
        infinitiveIpa: "/ʁəvəniʁ/",
        pastParticiple: "revenu(e)(s)",
        pastParticipleIpa: "/ʁəvəny/",
        meaning: "to come back",
        note: "Uses être, like venir.",
        etreExamples: [
          { fr: "Elle est revenue hier soir.", en: "She came back last night.", negative: "Elle n’est pas revenue hier soir.", negativeEn: "She did not come back last night.", question: "Est-elle revenue hier soir ?", questionEn: "Did she come back last night?" }
        ]
      },
      {
        verbId: "retourner",
        infinitive: "retourner",
        infinitiveIpa: "/ʁətuʁne/",
        pastParticiple: "retourné(e)(s)",
        pastParticipleIpa: "/ʁətuʁne/",
        meaning: "to return / turn over",
        note: "Uses être when the subject returns to a place.",
        etreExamples: [
          { fr: "Ils sont retournés en France.", en: "They returned to France.", negative: "Ils ne sont pas retournés en France.", negativeEn: "They did not return to France.", question: "Sont-ils retournés en France ?", questionEn: "Did they return to France?" }
        ],
        avoirNote: "Uses avoir when someone turns something over or sends something back.",
        avoirExamples: [
          { fr: "Il a retourné la crêpe.", en: "He flipped the crepe.", negative: "Il n’a pas retourné la crêpe.", negativeEn: "He did not flip the crepe.", question: "A-t-il retourné la crêpe ?", questionEn: "Did he flip the crepe?" }
        ]
      },
      {
        verbId: "rester",
        infinitive: "rester",
        infinitiveIpa: "/ʁɛste/",
        pastParticiple: "resté(e)(s)",
        pastParticipleIpa: "/ʁɛste/",
        meaning: "to stay",
        note: "Uses être even though it is not a big movement verb.",
        etreExamples: [
          { fr: "Nous sommes restés à la maison.", en: "We stayed home.", negative: "Nous ne sommes pas restés à la maison.", negativeEn: "We did not stay home.", question: "Sommes-nous restés à la maison ?", questionEn: "Did we stay home?" }
        ]
      },
      {
        verbId: "passer",
        infinitive: "passer",
        infinitiveIpa: "/pase/",
        pastParticiple: "passé(e)(s)",
        pastParticipleIpa: "/pase/",
        meaning: "to pass by / spend / take",
        note: "Uses être when the subject passes by or stops by.",
        etreExamples: [
          { fr: "Elle est passée chez moi.", en: "She stopped by my place.", negative: "Elle n’est pas passée chez moi.", negativeEn: "She did not stop by my place.", question: "Est-elle passée chez moi ?", questionEn: "Did she stop by my place?" }
        ],
        avoirNote: "Uses avoir with a direct object for spending time, taking or sitting an exam, or passing something. Passer un examen means “take / sit an exam”; use réussir un examen for “pass an exam.”",
        avoirExamples: [
          { fr: "Elle a passé deux heures au café.", en: "She spent two hours at the cafe.", negative: "Elle n’a pas passé deux heures au café.", negativeEn: "She did not spend two hours at the cafe.", question: "A-t-elle passé deux heures au café ?", questionEn: "Did she spend two hours at the cafe?" },
          { fr: "Il a passé l’examen.", en: "He took / sat the exam.", negative: "Il n’a pas passé l’examen.", negativeEn: "He did not take / sit the exam.", question: "A-t-il passé l’examen ?", questionEn: "Did he take / sit the exam?" }
        ]
      },
      {
        verbId: "tomber",
        infinitive: "tomber",
        infinitiveIpa: "/tɔ̃be/",
        pastParticiple: "tombé(e)(s)",
        pastParticipleIpa: "/tɔ̃be/",
        meaning: "to fall",
        note: "Uses être.",
        etreExamples: [
          { fr: "Il est tombé dans la rue.", en: "He fell in the street.", negative: "Il n’est pas tombé dans la rue.", negativeEn: "He did not fall in the street.", question: "Est-il tombé dans la rue ?", questionEn: "Did he fall in the street?" }
        ]
      },
      {
        verbId: "naitre",
        infinitive: "naître",
        infinitiveIpa: "/nɛtʁ/",
        pastParticiple: "né(e)(s)",
        pastParticipleIpa: "/ne/",
        meaning: "to be born",
        note: "Uses être.",
        etreExamples: [
          { fr: "Elle est née en avril.", en: "She was born in April.", negative: "Elle n’est pas née en avril.", negativeEn: "She was not born in April.", question: "Est-elle née en avril ?", questionEn: "Was she born in April?" }
        ]
      },
      {
        verbId: "mourir",
        infinitive: "mourir",
        infinitiveIpa: "/muʁiʁ/",
        pastParticiple: "mort(e)(s)",
        pastParticipleIpa: "/mɔʁ/",
        meaning: "to die",
        note: "Uses être.",
        etreExamples: [
          { fr: "Le personnage est mort à la fin du film.", en: "The character died at the end of the movie.", negative: "Le personnage n’est pas mort à la fin du film.", negativeEn: "The character did not die at the end of the movie.", question: "Le personnage est-il mort à la fin du film ?", questionEn: "Did the character die at the end of the movie?" }
        ]
      },
      {
        verbId: "devenir",
        infinitive: "devenir",
        infinitiveIpa: "/dəvəniʁ/",
        pastParticiple: "devenu(e)(s)",
        pastParticipleIpa: "/dəvəny/",
        meaning: "to become",
        note: "Uses être, like venir.",
        etreExamples: [
          { fr: "Ils sont devenus amis.", en: "They became friends.", negative: "Ils ne sont pas devenus amis.", negativeEn: "They did not become friends.", question: "Sont-ils devenus amis ?", questionEn: "Did they become friends?" }
        ]
      }
    ];

    const regularErEtreAuxiliaryVerbs = new Set([
      "entrer",
      "monter",
      "rester",
      "retourner",
      "tomber"
    ]);

    const regularReEtreAuxiliaryVerbs = new Set([
      "descendre"
    ]);

    function addEtreAuxiliaryVerbsToPasseComposeGroups() {
      const knownVerbIds = new Set(
        passeComposeGroups.flatMap(group => group.verbs.map(verb => verb.verbId))
      );

      etreAuxiliaryVerbs.forEach(verb => {
        if (knownVerbIds.has(verb.verbId)) return;
        const example = verb.etreExamples && verb.etreExamples[0];
        if (!example) return;
        const groupKey = regularErEtreAuxiliaryVerbs.has(verb.infinitive)
          ? "er"
          : regularReEtreAuxiliaryVerbs.has(verb.infinitive)
            ? "re"
            : "irregular";
        const group = passeComposeGroups.find(item => item.key === groupKey);
        if (!group) return;

        group.verbs.push({
          verbId: verb.verbId,
          infinitive: verb.infinitive,
          infinitiveIpa: verb.infinitiveIpa,
          meaning: verb.meaning,
          auxiliary: "être",
          pastParticiple: verb.pastParticiple,
          pastParticipleIpa: verb.pastParticipleIpa,
          pattern: `${verb.infinitive} → ${verb.pastParticiple.replace(/\(e\)\(s\)$/, "")}`,
          note: verb.note,
          statement: { fr: example.fr, en: example.en },
          negative: { fr: example.negative, en: example.negativeEn },
          question: { fr: example.question, en: example.questionEn }
        });
        knownVerbIds.add(verb.verbId);
      });
    }

    addEtreAuxiliaryVerbsToPasseComposeGroups();

    (function registerPastTense(FR) {
      const entries = passeComposeGroups.flatMap(group =>
        group.verbs.map(verb => Object.freeze({ ...verb, groupKey: group.key }))
      );
      const byId = new Map(entries.map(verb => [verb.verbId, verb]));
      if (byId.size !== entries.length) throw new Error("Duplicate passé composé verb ID.");
      const etreById = new Map(etreAuxiliaryVerbs.map(verb => [verb.verbId, verb]));
      if (etreById.size !== etreAuxiliaryVerbs.length) throw new Error("Duplicate être-auxiliary verb ID.");
      [...entries, ...etreAuxiliaryVerbs].forEach(verb => {
        if (!FR.data.verbs.getById(verb.verbId)) throw new Error(`Unknown verb ID: ${verb.verbId}.`);
      });
      FR.data.tenses = Object.freeze({
        groups: passeComposeGroups,
        etreAuxiliaryVerbs,
        avoirAgreementExamples,
        getByVerbId(id) { return byId.get(id) || null; },
        getEtreByVerbId(id) { return etreById.get(id) || null; }
      });
    })(window.FR);
