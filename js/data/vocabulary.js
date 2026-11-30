    const weekdays = [
      { fr: "lundi", ipa: "/lœ̃di/", en: "Monday", note: "lundi prochain = next Monday", example: "Lundi prochain, je commence un nouveau cours.", exampleEn: "Next Monday, I start a new class." },
      { fr: "mardi", ipa: "/maʁdi/", en: "Tuesday", note: "mardi dernier = last Tuesday", example: "Mardi dernier, nous avons dîné ensemble.", exampleEn: "Last Tuesday, we had dinner together." },
      { fr: "mercredi", ipa: "/mɛʁkʁədi/", en: "Wednesday", note: "le mercredi = on Wednesdays", example: "Le mercredi, je fais du sport après le travail.", exampleEn: "On Wednesdays, I exercise after work." },
      { fr: "jeudi", ipa: "/ʒødi/", en: "Thursday", note: "jeudi soir = Thursday evening", example: "Jeudi soir, elle travaille tard.", exampleEn: "Thursday evening, she works late." },
      { fr: "vendredi", ipa: "/vɑ̃dʁədi/", en: "Friday", note: "vendredi matin = Friday morning", example: "Nous partons vendredi matin.", exampleEn: "We leave Friday morning." },
      { fr: "samedi", ipa: "/samdi/", en: "Saturday", note: "samedi prochain = next Saturday", example: "Samedi prochain, je vais au marché.", exampleEn: "Next Saturday, I’m going to the market." },
      { fr: "dimanche", ipa: "/dimɑ̃ʃ/", en: "Sunday", note: "dimanche dernier = last Sunday", example: "Dimanche dernier, ils sont restés à la maison.", exampleEn: "Last Sunday, they stayed home." }
    ];

    const months = [
      { fr: "janvier", ipa: "/ʒɑ̃vje/", en: "January", note: "month", example: "En janvier, il fait souvent froid.", exampleEn: "In January, it is often cold." },
      { fr: "février", ipa: "/fevʁije/", en: "February", note: "month", example: "Mon anniversaire est en février.", exampleEn: "My birthday is in February." },
      { fr: "mars", ipa: "/maʁs/", en: "March", note: "month", example: "Le printemps commence en mars.", exampleEn: "Spring begins in March." },
      { fr: "avril", ipa: "/avʁil/", en: "April", note: "month", example: "Nous partons à Paris en avril.", exampleEn: "We are leaving for Paris in April." },
      { fr: "mai", ipa: "/mɛ/", en: "May", note: "month", example: "Les fleurs sont belles en mai.", exampleEn: "The flowers are beautiful in May." },
      { fr: "juin", ipa: "/ʒɥɛ̃/", en: "June", note: "month", example: "Nous allons à la plage en juin.", exampleEn: "We go to the beach in June." },
      { fr: "juillet", ipa: "/ʒɥijɛ/", en: "July", note: "month", example: "Je prends mes vacances en juillet.", exampleEn: "I take my vacation in July." },
      { fr: "août", ipa: "/ut/", en: "August", note: "month", example: "Beaucoup de Français voyagent en août.", exampleEn: "Many French people travel in August." },
      { fr: "septembre", ipa: "/sɛptɑ̃bʁ/", en: "September", note: "month", example: "Les enfants retournent à l'école en septembre.", exampleEn: "The children go back to school in September." },
      { fr: "octobre", ipa: "/ɔktɔbʁ/", en: "October", note: "month", example: "Les feuilles tombent en octobre.", exampleEn: "The leaves fall in October." },
      { fr: "novembre", ipa: "/nɔvɑ̃bʁ/", en: "November", note: "month", example: "Il pleut souvent en novembre.", exampleEn: "It often rains in November." },
      { fr: "décembre", ipa: "/desɑ̃bʁ/", en: "December", note: "month", example: "Nous fêtons Noël en décembre.", exampleEn: "We celebrate Christmas in December." }
    ];

    const monthQuestionExamples = [
      { fr: "Quel mois sommes-nous ?", en: "What month is it?", answer: "Nous sommes en juillet.", answerEn: "It is July." },
      { fr: "Nous sommes en quel mois ?", en: "What month are we in?", answer: "Nous sommes en novembre.", answerEn: "We are in November." },
      { fr: "En quel mois est ton anniversaire ?", en: "In which month is your birthday?", answer: "Mon anniversaire est en mai.", answerEn: "My birthday is in May." }
    ];

    const seasons = [
      { fr: "printemps", ipa: "/pʁɛ̃tɑ̃/", en: "spring", note: "use au for ‘in spring’", example: "au printemps", exampleEn: "in spring" },
      { fr: "été", ipa: "/ete/", en: "summer", note: "usually uses en", example: "en été", exampleEn: "in summer" },
      { fr: "automne", ipa: "/otɔn/", en: "autumn / fall", note: "usually uses en", example: "en automne", exampleEn: "in autumn" },
      { fr: "hiver", ipa: "/ivɛʁ/", en: "winter", note: "usually uses en", example: "en hiver", exampleEn: "in winter" }
    ];

    const relativeTimeWords = [
      {
        fr: "avant-hier", ipa: "/a.vɑ̃.tjɛʁ/", en: "the day before yesterday", zh: "前天",
        note: "Two days before today. Write it with a hyphen.", noteZh: "以今天为准，往前数两天。拼写时要加连字符。",
        example: "Avant-hier, nous avons visité le musée.", exampleEn: "The day before yesterday, we visited the museum.", exampleZh: "前天我们参观了博物馆。"
      },
      {
        fr: "hier", ipa: "/jɛʁ/", en: "yesterday", zh: "昨天",
        note: "The calendar day before today.", noteZh: "指今天的前一天。",
        example: "Hier, j’ai fini mes devoirs.", exampleEn: "Yesterday, I finished my homework.", exampleZh: "昨天我做完了作业。"
      },
      {
        fr: "aujourd’hui", ipa: "/o.ʒuʁ.dɥi/", en: "today", zh: "今天",
        note: "The current calendar day.", noteZh: "指说话当天。",
        example: "Aujourd’hui, nous avons un cours de français.", exampleEn: "Today, we have a French class.", exampleZh: "今天我们有一节法语课。"
      },
      {
        fr: "demain", ipa: "/də.mɛ̃/", en: "tomorrow", zh: "明天",
        note: "The calendar day after today.", noteZh: "指今天的后一天。",
        example: "Demain, nous allons au marché.", exampleEn: "Tomorrow, we are going to the market.", exampleZh: "明天我们去市场。"
      },
      {
        fr: "après-demain", ipa: "/a.pʁɛ.də.mɛ̃/", en: "the day after tomorrow", zh: "后天",
        note: "Two days after today. Write it with a hyphen.", noteZh: "以今天为准，往后数两天。拼写时要加连字符。",
        example: "Après-demain, elle part en vacances.", exampleEn: "The day after tomorrow, she leaves for vacation.", exampleZh: "后天她出发去度假。"
      },
      {
        fr: "maintenant", ipa: "/mɛ̃t.nɑ̃/", en: "now", zh: "现在",
        note: "Points to the present and can signal that an action is starting now.", noteZh: "指现在，也可以表示某个动作从现在开始。",
        example: "On peut commencer maintenant.", exampleEn: "We can start now.", exampleZh: "我们现在可以开始了。"
      },
      {
        fr: "tout de suite", ipa: "/tu də sɥit/", en: "immediately / right away", zh: "马上／立刻",
        note: "The action happens immediately, without waiting.", noteZh: "表示动作立刻发生，一点也不用等。",
        example: "Appelle-moi tout de suite.", exampleEn: "Call me right away.", exampleZh: "马上给我打电话。"
      },
      {
        fr: "bientôt", ipa: "/bjɛ̃.to/", en: "soon", zh: "很快／不久就",
        note: "Use it for something expected after a short delay. À bientôt ! means “See you soon!”", noteZh: "表示预计不久就会发生的事。道别时，À bientôt ! 相当于“回头见！”",
        example: "Le cours va bientôt commencer.", exampleEn: "The class will start soon.", exampleZh: "课很快就要开始了。"
      },
      {
        fr: "prochainement", ipa: "/pʁɔ.ʃɛn.mɑ̃/", en: "soon / in the near future", zh: "不久／近期",
        note: "A near-future equivalent of bientôt that you often see in announcements.", noteZh: "表示近期将要发生的事，意思接近 bientôt，常见于公告。",
        example: "La nouvelle bibliothèque ouvrira prochainement.", exampleEn: "The new library will open soon.", exampleZh: "新图书馆将于近期开放。"
      },
      {
        fr: "tout à l’heure", ipa: "/tu.ta.lœʁ/", en: "a little while ago / in a little while", zh: "刚才／待会儿",
        note: "It can point to the recent past or the near future. The verb tense and context tell you which.",
        noteZh: "既可指刚才，也可指待会儿。根据动词时态和上下文判断。",
        examples: [
          { label: "Recent past", fr: "Je l’ai appelé tout à l’heure.", en: "I called him a little while ago.", zh: "我刚才给他打了电话。" },
          { label: "Near future", fr: "Je l’appellerai tout à l’heure.", en: "I’ll call him in a little while.", zh: "我待会儿给他打电话。" }
        ]
      }
    ];

    const momentExpressions = [
      {
        fr: "à un moment", ipa: "/a œ̃ mɔ.mɑ̃/", en: "at one point / at some point", zh: "在某个时候／有那么一刻",
        note: "Introduces an unspecified point in a story or situation. À un moment donné is a common version of the same expression.",
        noteZh: "引出叙述或情境中的某个时间点，具体时间没有说明。也常说 à un moment donné。",
        example: "À un moment, tout le monde s’est mis à rire.", exampleEn: "At one point, everyone started laughing.", exampleZh: "有那么一刻，大家都笑了起来。"
      },
      {
        fr: "à ce moment-là", ipa: "/a sə mɔ.mɑ̃ la/", en: "at that moment / at that point", zh: "就在那时／在那个时候",
        note: "Refers back to a specific moment already mentioned or understood from context.", noteZh: "指前面已经提到或根据上下文可以确定的那个时间点。",
        example: "La porte s’est ouverte. À ce moment-là, le chien est sorti.", exampleEn: "The door opened. At that moment, the dog went out.", exampleZh: "门开了。就在那时，狗跑了出去。"
      },
      {
        fr: "en ce moment", ipa: "/ɑ̃ sə mɔ.mɑ̃/", en: "at the moment / these days", zh: "此刻／最近这段时间",
        note: "Describes what is happening now or what is true during the current period.", noteZh: "可指此刻正在发生的事，也可指最近这段时间的情况。",
        example: "En ce moment, je travaille à la maison.", exampleEn: "I’m working from home at the moment.", exampleZh: "我最近这段时间在家办公。"
      },
      {
        fr: "dans un moment", ipa: "/dɑ̃.zœ̃ mɔ.mɑ̃/", en: "in a moment / in a little while", zh: "过一会儿／待会儿",
        note: "Places an action a short time from now.", noteZh: "表示再过一小会儿就会发生。",
        example: "Je te rappellerai dans un moment.", exampleEn: "I’ll call you back in a little while.", exampleZh: "我过一会儿给你回电话。"
      },
      {
        fr: "à tout moment", ipa: "/a tu mɔ.mɑ̃/", en: "at any time / at any moment", zh: "随时",
        note: "Use it when any time is possible or when something could happen at any moment.",
        noteZh: "表示任何时候都可以做某事，或某件事随时可能发生。",
        example: "Tu peux m’appeler à tout moment.", exampleEn: "You can call me at any time.", exampleZh: "你随时都可以给我打电话。"
      }
    ];

    const timeSequenceWords = [
      {
        fr: "la veille", ipa: "/la vɛj/", en: "the day before / the previous day", zh: "前一天",
        note: "The day before a date or event in the story. Use hier for the day before today.", noteZh: "以叙述中的日期或事件为准，指前一天。以今天为准的“昨天”用 hier。",
        example: "L’examen était mardi. J’ai révisé la veille.", exampleEn: "The exam was on Tuesday. I studied the day before.", exampleZh: "考试在星期二。我前一天复习了。"
      },
      {
        fr: "le lendemain", ipa: "/lə lɑ̃d.mɛ̃/", en: "the next day / the following day", zh: "第二天／次日",
        note: "The day after a date or event in the story. Use demain for the day after today.", noteZh: "以叙述中的日期或事件为准，指第二天。以今天为准的“明天”用 demain。",
        example: "Elle est arrivée lundi. Elle a commencé son cours le lendemain.", exampleEn: "She arrived on Monday. She started her class the next day.", exampleZh: "她星期一到了，第二天开始上课。"
      },
      {
        fr: "tôt", ipa: "/to/", en: "early", zh: "早",
        note: "It describes when an action happens and has a fixed form.", noteZh: "说明动作发生得早，词形不随性数变化。",
        example: "Je me lève tôt le matin.", exampleEn: "I get up early in the morning.", exampleZh: "我早上起得很早。"
      },
      {
        fr: "tard", ipa: "/taʁ/", en: "late", zh: "晚",
        note: "It describes when an action happens and has a fixed form.", noteZh: "说明动作发生得晚，词形不随性数变化。",
        example: "Le train arrive tard ce soir.", exampleEn: "The train arrives late tonight.", exampleZh: "火车今晚很晚才到。"
      },
      {
        fr: "plus tôt", ipa: "/ply to/", en: "earlier", zh: "更早／早些时候",
        note: "Places an action before a time you are comparing it with.", noteZh: "表示动作发生在参照时间之前。",
        example: "Demain, je partirai plus tôt.", exampleEn: "Tomorrow, I’ll leave earlier.", exampleZh: "明天我会早点出发。"
      },
      {
        fr: "plus tard", ipa: "/ply taʁ/", en: "later", zh: "后来／晚一点",
        note: "Use it alone for “later.” Put a duration before it to say how much later.",
        noteZh: "单独用表示“后来”或“晚一点”。前面加一段时间，可说明晚了多久。",
        examples: [
          { label: "Unspecified time", fr: "Je te rappellerai plus tard.", en: "I’ll call you back later.", zh: "我晚点给你回电话。" },
          { label: "Measured interval", fr: "Trois jours plus tard, elle a répondu.", en: "Three days later, she replied.", zh: "三天后，她回复了。" }
        ]
      },
      {
        fr: "avant",
        ipa: "/a.vɑ̃/",
        en: "before / earlier",
        zh: "在……之前／以前",
        note: "Use avant with a noun or time, or on its own when the reference is clear. Use avant de with an infinitive. A duration can come before avant.",
        noteZh: "avant 可接名词或时间。参照时间明确时也能单独使用。接动词原形时用 avant de。前面可以加一段时间。",
        examples: [
          { label: "avant + noun / time", fr: "Je prends un café avant le cours.", en: "I have a coffee before class.", zh: "上课前我喝杯咖啡。" },
          { label: "avant de + infinitive", fr: "Ferme la porte avant de partir.", en: "Close the door before leaving.", zh: "离开前把门关上。" },
          { label: "duration + avant", fr: "Deux jours avant le voyage, nous avons préparé les valises.", en: "Two days before the trip, we packed the suitcases.", zh: "出发前两天，我们收拾好了行李。" }
        ]
      },
      {
        fr: "après",
        ipa: "/a.pʁɛ/",
        en: "after / afterward",
        zh: "在……之后／随后",
        note: "Use après with a noun or time, or on its own to mean “afterward.” For “after doing,” use après avoir or après être with a past participle. A duration can come before après.",
        noteZh: "après 可接名词或时间，也可单独表示“随后”。表示“做完某事后”时用 après avoir 或 après être 加过去分词。前面可以加一段时间。",
        examples: [
          { label: "après + noun / time", fr: "Nous dînons après le cours.", en: "We have dinner after class.", zh: "我们下课后吃晚饭。" },
          { label: "après avoir + past participle", fr: "Après avoir mangé, je fais la vaisselle.", en: "After eating, I do the dishes.", zh: "吃完饭后我洗碗。" },
          { label: "après être + past participle", fr: "Après être arrivée à Paris, elle a appelé sa mère.", en: "After arriving in Paris, she called her mother.", zh: "到巴黎后，她给妈妈打了电话。" },
          { label: "duration + après", fr: "Deux jours après son arrivée, il a commencé les cours.", en: "Two days after his arrival, he started classes.", zh: "到达两天后，他开始上课了。" }
        ]
      },
      {
        fr: "puis", ipa: "/pɥi/", en: "then / next", zh: "然后／接着",
        note: "Links the next action in a sequence. Ensuite can also mean “then” or “next.”",
        noteZh: "引出接下来发生的动作。ensuite 也可以表示“然后”或“接着”。",
        example: "Je prends le métro, puis je marche jusqu’au bureau.", exampleEn: "I take the subway, then I walk to the office.", exampleZh: "我先坐地铁，然后步行去办公室。"
      }
    ];

    const timeClauseMarkers = [
      {
        fr: "quand", ipa: "/kɑ̃/", en: "when", zh: "当……时／……的时候",
        note: "The everyday connector for saying when something happens. For future events, French can use the future tense in the quand clause.",
        noteZh: "最常用的时间连接词，说明事情在什么时候发生。谈论将来的事时，quand 从句可以用将来时。",
        example: "Je t’appellerai quand j’arriverai.", exampleEn: "I’ll call you when I arrive.", exampleZh: "我到了就给你打电话。"
      },
      {
        fr: "lorsque", ipa: "/lɔʁskə/", en: "when", zh: "当……时",
        note: "Works like quand in a time clause and is common in writing.", noteZh: "引导时间从句时用法类似 quand，常见于书面语。",
        example: "Lorsque le musée ouvre, les visiteurs entrent.", exampleEn: "When the museum opens, the visitors go inside.", exampleZh: "博物馆开门时，参观者就进去了。"
      },
      {
        fr: "au moment où", ipa: "/o mɔ.mɑ̃ u/", en: "just as / at the moment when", zh: "正当……时／就在……的那一刻",
        note: "Pinpoints the moment when two events coincide.", noteZh: "强调两件事恰好发生在同一时刻。",
        example: "Le téléphone a sonné au moment où je fermais la porte.", exampleEn: "The phone rang just as I was closing the door.", exampleZh: "就在我关门的那一刻，电话响了。"
      },
      {
        fr: "pendant que", ipa: "/pɑ̃.dɑ̃ kə/", en: "while", zh: "当……的时候／在……期间",
        note: "Shows that two actions overlap in time. Use pendant que with a clause and pendant with a noun or a duration.",
        noteZh: "表示两个动作在时间上有重叠。pendant que 后接从句，pendant 后接名词或一段时间。",
        example: "Je prépare le dîner pendant que tu mets la table.", exampleEn: "I’ll make dinner while you set the table.", exampleZh: "我做晚饭，你同时摆好餐具。"
      },
      {
        fr: "dès que", ipa: "/dɛ kə/", en: "as soon as", zh: "一……就……",
        note: "Shows that the main action happens as soon as the other event occurs.", noteZh: "表示从句里的事一发生，主句里的动作就紧接着发生。",
        example: "Dès que le bus arrivera, nous monterons.", exampleEn: "As soon as the bus arrives, we’ll get on.", exampleZh: "公交车一到，我们就上车。"
      },
      {
        fr: "avant que", ipa: "/a.vɑ̃ kə/", en: "before + clause", zh: "在……之前",
        note: "Use the subjunctive in the clause after avant que. With the same subject, you can usually use avant de with an infinitive.",
        noteZh: "avant que 后的从句用虚拟式。两个动作的主语相同时，通常可以用 avant de 加动词原形。",
        example: "Rentrons avant qu’il fasse nuit.", exampleEn: "Let’s go home before it gets dark.", exampleZh: "我们在天黑前回家吧。"
      },
      {
        fr: "après que", ipa: "/a.pʁɛ kə/", en: "after + clause", zh: "在……之后／等……之后",
        note: "Standard French uses the indicative in the clause after après que. For a future action completed first, you can use the future perfect.",
        noteZh: "标准法语中，après que 后的从句用直陈式。如果从句表示将来先完成的动作，可以用先将来时。",
        example: "Nous quitterons la gare après que le train sera parti.", exampleEn: "We’ll leave the station after the train has left.", exampleZh: "等火车开走后，我们就离开车站。"
      }
    ];

    const timeScheduleWords = [
      {
        fr: "en + durée", speech: "en deux heures", ipa: "/ɑ̃/", en: "in + the time it takes to finish", zh: "花了……时间做完／用……时间完成",
        note: "Gives the time it takes to complete a task or reach a result.",
        noteZh: "说明完成一件事或达到某个结果用了多长时间。",
        example: "J’ai lu ce livre en deux heures.", exampleEn: "I read this book in two hours.", exampleZh: "我花了两个小时读完这本书。"
      },
      {
        fr: "pendant + durée", speech: "pendant deux heures", ipa: "/pɑ̃.dɑ̃/", en: "for + a period of time", zh: "持续……／做了……时间",
        note: "Gives the length of the activity itself. The example says how long I spent reading. With an event noun, pendant means “during,” as in pendant le cours.",
        noteZh: "说明一个动作本身持续了多久。例句只说明我读了多久。接表示事件的名词时，pendant 表示“在……期间”，如 pendant le cours（上课期间）。",
        example: "J’ai lu ce livre pendant deux heures.", exampleEn: "I spent two hours reading this book.", exampleZh: "这本书我读了两个小时。"
      },
      {
        fr: "depuis + point / durée", speech: "depuis deux heures", ipa: "/də.pɥi/", en: "since / for, with the activity still going on", zh: "自……以来／到现在已经……",
        note: "Use a starting point (depuis midi) or an elapsed duration (depuis deux heures). When the activity is still going on now, French usually uses the present tense.",
        noteZh: "可以接起点（depuis midi，从中午开始）或已经过去的时长（depuis deux heures，已经两个小时了）。动作现在还在持续时，法语通常用现在时。",
        example: "Je lis ce livre depuis deux heures.", exampleEn: "I’ve been reading this book for two hours.", exampleZh: "这本书我已经读了两个小时了，还在读。"
      },
      {
        fr: "il y a + durée", speech: "il y a deux heures", en: "an amount of time ago", zh: "……以前／……前",
        note: "Counts back from now to when something happened. In the example, the two hours are measured from the moment I started reading.",
        noteZh: "从现在往回数，说明过去的事情发生在多久以前。例句说的是开始读书的时间。",
        example: "J’ai commencé à lire ce livre il y a deux heures.", exampleEn: "I started reading this book two hours ago.", exampleZh: "我两个小时前开始读这本书。"
      },
      {
        fr: "dans + durée", speech: "dans vingt minutes", ipa: "/dɑ̃/", en: "in + an amount of time", zh: "……之后／再过……",
        note: "Counts forward from now or another reference point to when something will happen.", noteZh: "从现在或某个参照时间往后数，说明再过多久事情就会发生。",
        example: "Le cours commence dans vingt minutes.", exampleEn: "The class starts in twenty minutes.", exampleZh: "再过二十分钟就上课了。"
      },
      {
        fr: "pour + durée", speech: "pour six mois", ipa: "/puʁ/", en: "for + a planned duration", zh: "计划持续……／为期……",
        note: "Gives a planned length for an arrangement such as a visit or rental.", noteZh: "说明计划中的时长，常用于停留、租赁等安排。",
        example: "Je vais louer cet appartement pour six mois.", exampleEn: "I am going to rent this apartment for six months.", exampleZh: "我打算租这套公寓六个月。"
      },
      {
        fr: "prochain / prochaine",
        speech: "prochain, prochaine",
        ipa: "/pʁɔ.ʃɛ̃/ · /pʁɔ.ʃɛn/",
        en: "next",
        zh: "下一个／下一次的",
        note: "It agrees with the noun. Place it after a time noun for the next calendar period, as in lundi prochain or la semaine prochaine. Before a noun, it can mean the next one in a sequence, as in le prochain train.",
        noteZh: "要与名词配合性数。表示下一个日历时段时，放在时间名词后。放在名词前可以表示顺序上的下一个，如 le prochain train（下一班火车）。",
        examples: [
          { label: "Specific day", fr: "Nous partons lundi prochain.", en: "We are leaving next Monday.", zh: "我们下周一出发。" },
          { label: "Calendar period", fr: "Elle revient la semaine prochaine.", en: "She is returning next week.", zh: "她下周回来。" },
          { label: "Next in a sequence", fr: "Je prends le prochain train.", en: "I am taking the next train.", zh: "我坐下一班火车。" }
        ]
      },
      {
        fr: "dernier / dernière",
        speech: "dernier, dernière",
        ipa: "/dɛʁ.nje/ · /dɛʁ.njɛʁ/",
        en: "last / previous",
        zh: "上一个／最后一个",
        note: "It agrees with the noun. After a calendar noun it means the previous one, as in mardi dernier. Before a noun it can mean the final one in a sequence, as in le dernier train.",
        noteZh: "要与名词配合性数。放在时间名词后表示上一个日历时段。放在名词前可以表示顺序上的最后一个，如 le dernier train（末班火车）。",
        examples: [
          { label: "Specific day", fr: "J’ai vu Paul mardi dernier.", en: "I saw Paul last Tuesday.", zh: "我上周二见到了保罗。" },
          { label: "Calendar period", fr: "Elle a beaucoup travaillé la semaine dernière.", en: "She worked a lot last week.", zh: "她上周工作很忙。" },
          { label: "Final in a sequence", fr: "Nous prenons le dernier train ce soir.", en: "We are taking the last train tonight.", zh: "我们今晚坐末班火车。" }
        ]
      },
      {
        fr: "à partir de + moment", speech: "à partir de lundi", ipa: "/a paʁ.tiʁ də/", en: "starting from / as of", zh: "从……开始／自……起",
        note: "Marks the point when a new situation begins and continues afterward.", noteZh: "指出新情况开始并继续下去的时间点。",
        example: "À partir de lundi, je travaille à la maison.", exampleEn: "Starting Monday, I work from home.", exampleZh: "从星期一开始，我就在家办公。"
      },
      {
        fr: "de ... à ...", speech: "de neuf heures à dix-huit heures", ipa: "/də ... a .../", en: "from ... to ...", zh: "从……到……",
        note: "Gives the start and end of a schedule or period.", noteZh: "同时说明一段时间的起点和终点。",
        example: "La bibliothèque est ouverte de neuf heures à dix-huit heures.", exampleEn: "The library is open from nine a.m. to six p.m.", exampleZh: "图书馆从上午九点开到下午六点。"
      },
      {
        fr: "jusqu’en + mois / année", speech: "jusqu’en décembre", ipa: "/ʒys.kɑ̃/", en: "until + a month / year", zh: "直到……月／年",
        note: "Marks an endpoint. Use jusqu’en with months and years that take en. For a weekday or clock time, use jusqu’à, as in jusqu’à lundi or jusqu’à dix heures.",
        noteZh: "表示终点。月份和年份通常用 jusqu’en。星期几或具体钟点用 jusqu’à，如 jusqu’à lundi 或 jusqu’à dix heures。",
        example: "Nous restons ici jusqu’en décembre.", exampleEn: "We are staying here until December.", exampleZh: "我们会在这里待到十二月。"
      }
    ];

    const timeSpanComparisons = [
      {
        short: {
          fr: "an",
          ipa: "/ɑ̃/",
          en: "year as a countable unit",
          note: "Use an for age, counted years, and compact time references.",
          examples: [
            { fr: "J’ai vingt ans.", en: "I am twenty years old." },
            { fr: "J’habite ici depuis trois ans.", en: "I have lived here for three years." },
            { fr: "L’an dernier, nous avons déménagé.", en: "Last year, we moved." },
            { fr: "L’an prochain, je vais étudier le français.", en: "Next year, I am going to study French." },
            { fr: "Il est resté ici pendant un an.", en: "He stayed here for one year." }
          ]
        },
        long: {
          fr: "année",
          ipa: "/ane/",
          en: "year as lived period / content",
          note: "Use année when you talk about the quality, events, or experience of the year.",
          examples: [
            { fr: "J’ai passé une bonne année à Paris.", en: "I spent a good year in Paris." },
            { fr: "Cette année a été difficile.", en: "This year was difficult." },
            { fr: "L’année dernière, j’ai beaucoup voyagé.", en: "Last year, I traveled a lot." },
            { fr: "L’année prochaine, nous changeons d’école.", en: "Next year, we are changing schools." },
            { fr: "Bonne année !", en: "Happy New Year!" }
          ]
        },
        note: "Both l’an dernier / prochain and l’année dernière / prochaine are common. Année feels more like the whole lived year. Un bon an can validly mean a good full year of duration; une bonne année evaluates the quality or experience of that year."
      },
      {
        short: {
          fr: "jour",
          ipa: "/ʒuʁ/",
          en: "day as a date, unit, or point",
          note: "Use jour for calendar days, counting days, and day-vs-night contrast.",
          examples: [
            { fr: "Quel jour sommes-nous ?", en: "What day is it?" },
            { fr: "Je pars dans deux jours.", en: "I am leaving in two days." },
            { fr: "Le jour de l’examen, je suis nerveux.", en: "On the day of the exam, I am nervous." },
            { fr: "C’est un bon jour pour commencer.", en: "It is a good day to start." },
            { fr: "C’est le dernier jour de cours.", en: "It is the last day of class." }
          ]
        },
        long: {
          fr: "journée",
          ipa: "/ʒuʁne/",
          en: "day as a lived span",
          note: "Use journée for the whole day as you experience it, spend it, or judge it.",
          examples: [
            { fr: "J’ai travaillé toute la journée.", en: "I worked all day." },
            { fr: "Nous avons passé une bonne journée.", en: "We had a good day." },
            { fr: "Bonne journée !", en: "Have a good day!" },
            { fr: "La dernière journée de cours était courte.", en: "The last day of class was short." },
            { fr: "La prochaine journée de formation commence à neuf heures.", en: "The next training day starts at nine." }
          ]
        },
        note: "Mental model: bonjour is a greeting when you first meet or enter a conversation; bonne journée is a goodbye/wish when leaving, like “have a good day.” For previous/next day, French usually says hier / demain, la veille / le lendemain, or le jour précédent / suivant."
      },
      {
        short: {
          fr: "soir",
          ipa: "/swaʁ/",
          en: "evening as a time point",
          note: "Use soir for the evening time, especially with ce, hier, demain, or a weekday.",
          examples: [
            { fr: "Ce soir, je rentre tôt.", en: "Tonight, I am going home early." },
            { fr: "Hier soir, j’ai appelé Marie.", en: "Last night, I called Marie." },
            { fr: "Le soir, je lis un peu.", en: "In the evening, I read a little." },
            { fr: "Bonsoir !", en: "Good evening!" },
            { fr: "Mardi soir prochain, nous dînons ensemble.", en: "Next Tuesday evening, we are having dinner together." }
          ]
        },
        long: {
          fr: "soirée",
          ipa: "/swaʁe/",
          en: "evening as lived span / event",
          note: "Use soirée for the whole evening, its quality, or an evening event.",
          examples: [
            { fr: "Nous avons passé une bonne soirée.", en: "We had a good evening." },
            { fr: "Bonne soirée !", en: "Have a good evening!" },
            { fr: "La soirée était très agréable.", en: "The evening was very pleasant." },
            { fr: "La dernière soirée du festival était magnifique.", en: "The last evening of the festival was wonderful." },
            { fr: "La prochaine soirée est chez Paul.", en: "The next evening party is at Paul’s place." }
          ]
        },
        note: "Bon soir is normally written bonsoir as a greeting. Bonne soirée is what you say when wishing someone a good rest of the evening."
      }
    ];

    const nounPluralRules = [
      {
        rule: "+s",
        pattern: "Most nouns add -s in writing. The final -s is usually silent.",
        examples: [
          { singular: "un livre", plural: "des livres", en: "a book / books" },
          { singular: "une table", plural: "des tables", en: "a table / tables" },
          { singular: "un ami", plural: "des amis", en: "a friend / friends" }
        ]
      },
      {
        rule: "-au / -eau / -eu → +x",
        pattern: "Many nouns ending in -au, -eau, or -eu add -x in the plural.",
        examples: [
          { singular: "un tuyau", plural: "des tuyaux", en: "a pipe / pipes" },
          { singular: "un bateau", plural: "des bateaux", en: "a boat / boats" },
          { singular: "un jeu", plural: "des jeux", en: "a game / games" }
        ]
      },
      {
        rule: "-s / -x / -z → no change",
        pattern: "If the noun already ends in -s, -x, or -z, the written plural usually stays the same.",
        examples: [
          { singular: "un pays", plural: "des pays", en: "a country / countries" },
          { singular: "un prix", plural: "des prix", en: "a price / prices" },
          { singular: "un nez", plural: "des nez", en: "a nose / noses" }
        ]
      },
      {
        rule: "-al → -aux",
        pattern: "Many nouns ending in -al change to -aux in the plural.",
        examples: [
          { singular: "un animal", plural: "des animaux", en: "an animal / animals" },
          { singular: "un journal", plural: "des journaux", en: "a newspaper / newspapers" },
          { singular: "un cheval", plural: "des chevaux", en: "a horse / horses" }
        ]
      }
    ];

    const jobGenderRules = [
      {
        rule: "-eur → -euse",
        pattern: "Many masculine job nouns ending in -eur become -euse.",
        examples: [
          { masculine: "un serveur", feminine: "une serveuse", en: "a waiter / waitress; server" },
          { masculine: "un vendeur", feminine: "une vendeuse", en: "a salesperson" },
          { masculine: "un coiffeur", feminine: "une coiffeuse", en: "a hairdresser" }
        ]
      },
      {
        rule: "-er → -ère",
        pattern: "Many masculine job nouns ending in -er add an accent and become -ère.",
        examples: [
          { masculine: "un boulanger", feminine: "une boulangère", en: "a baker" },
          { masculine: "un infirmier", feminine: "une infirmière", en: "a nurse" },
          { masculine: "un cuisinier", feminine: "une cuisinière", en: "a cook" }
        ]
      },
      {
        rule: "-f → -ve",
        pattern: "Some person nouns ending in -f change to -ve. This is less common for everyday job names.",
        examples: [
          { masculine: "un sportif", feminine: "une sportive", en: "an athlete / sporty person" },
          { masculine: "un créatif", feminine: "une créative", en: "a creative professional" },
          { masculine: "un actif", feminine: "une active", en: "an active worker / active person" }
        ]
      },
      {
        rule: "-ien → -ienne",
        pattern: "Masculine job nouns ending in -ien usually double the n and add -e.",
        examples: [
          { masculine: "un musicien", feminine: "une musicienne", en: "a musician" },
          { masculine: "un comédien", feminine: "une comédienne", en: "an actor / actress" },
          { masculine: "un technicien", feminine: "une technicienne", en: "a technician" }
        ]
      },
      {
        rule: "-teur → -trice",
        pattern: "Many job nouns ending in -teur become -trice.",
        examples: [
          { masculine: "un acteur", feminine: "une actrice", en: "an actor / actress" },
          { masculine: "un directeur", feminine: "une directrice", en: "a director / manager" },
          { masculine: "un traducteur", feminine: "une traductrice", en: "a translator" }
        ]
      },
      {
        rule: "-e → no change",
        pattern: "Many job nouns already ending in -e keep the same spoken and written form.",
        examples: [
          { masculine: "un architecte", feminine: "une architecte", en: "an architect" },
          { masculine: "un pilote", feminine: "une pilote", en: "a pilot" },
          { masculine: "un photographe", feminine: "une photographe", en: "a photographer" }
        ]
      },
      {
        rule: "-iste → no change",
        pattern: "Job nouns ending in -iste usually keep the same form.",
        examples: [
          { masculine: "un artiste", feminine: "une artiste", en: "an artist" },
          { masculine: "un dentiste", feminine: "une dentiste", en: "a dentist" },
          { masculine: "un journaliste", feminine: "une journaliste", en: "a journalist" }
        ]
      },
      {
        rule: "Special forms",
        pattern: "Some common job nouns do not follow the simple ending rules.",
        examples: [
          { masculine: "un professeur", feminine: "une professeure", en: "a professor / teacher" },
          { masculine: "un médecin", feminine: "une médecin", en: "a doctor" },
          { masculine: "un chef", feminine: "une cheffe", en: "a chef / boss" }
        ]
      }
    ];

    const uncountableNounGroups = [
      {
        category: "Food & drink",
        pattern: "Use partitive articles when you mean an unspecified amount of food or drink.",
        examples: [
          { phrase: "du pain", en: "bread", note: "masculine", example: "Je mange du pain.", exampleEn: "I eat bread." },
          { phrase: "du riz", en: "rice", note: "masculine", example: "Elle prépare du riz.", exampleEn: "She prepares rice." },
          { phrase: "de la soupe", en: "soup", note: "feminine", example: "Nous prenons de la soupe.", exampleEn: "We are having soup." },
          { phrase: "de l’eau", en: "water", note: "vowel sound", example: "Je bois de l’eau.", exampleEn: "I drink water." },
          { phrase: "des légumes", en: "vegetables", note: "plural count noun", example: "J’achète des légumes.", exampleEn: "I buy vegetables." },
          { phrase: "du beurre", en: "butter", note: "masculine", example: "Il met du beurre sur le pain.", exampleEn: "He puts butter on the bread." },
          { phrase: "de la farine", en: "flour", note: "feminine", example: "Elle utilise de la farine.", exampleEn: "She uses flour." },
          { phrase: "du sel", en: "salt", note: "masculine", example: "J’ajoute du sel.", exampleEn: "I add salt." }
        ]
      },
      {
        category: "More food staples",
        pattern: "These are high-frequency grocery words where English often drops “some,” but French still uses a partitive or plural article.",
        examples: [
          { phrase: "du sucre", en: "sugar", note: "masculine", example: "Veux-tu du sucre ?", exampleEn: "Do you want sugar?" },
          { phrase: "du lait", en: "milk", note: "masculine", example: "Je bois du lait.", exampleEn: "I drink milk." },
          { phrase: "du vin", en: "wine", note: "masculine", example: "Ils boivent du vin rouge.", exampleEn: "They drink red wine." },
          { phrase: "de la viande", en: "meat", note: "feminine", example: "Elle mange de la viande.", exampleEn: "She eats meat." },
          { phrase: "du poisson", en: "fish", note: "masculine as food", example: "Nous mangeons du poisson.", exampleEn: "We eat fish." },
          { phrase: "des céréales", en: "cereal", note: "usually plural", example: "Je prends des céréales le matin.", exampleEn: "I have cereal in the morning." },
          { phrase: "du fromage", en: "cheese", note: "masculine", example: "Vous achetez du fromage.", exampleEn: "You buy cheese." },
          { phrase: "de la confiture", en: "jam", note: "feminine", example: "Elle met de la confiture sur la tartine.", exampleEn: "She puts jam on the toast." }
        ]
      },
      {
        category: "Materials & substances",
        pattern: "Materials often behave like mass nouns: you talk about some of the material, not one item.",
        examples: [
          { phrase: "du bois", en: "wood", note: "masculine", example: "J’utilise du bois.", exampleEn: "I use wood." },
          { phrase: "du papier", en: "paper", note: "masculine", example: "J’achète du papier.", exampleEn: "I buy paper." },
          { phrase: "de l’or", en: "gold", note: "vowel sound", example: "Cette bague contient de l’or.", exampleEn: "This ring contains gold." },
          { phrase: "de la laine", en: "wool", note: "feminine", example: "Je cherche de la laine.", exampleEn: "I am looking for wool." }
        ]
      },
      {
        category: "Abstract qualities",
        pattern: "Many feelings, qualities, and ideas are abstract nouns. French still chooses du, de la, de l’, or des.",
        examples: [
          { phrase: "du courage", en: "courage", note: "masculine", example: "Il faut du courage.", exampleEn: "It takes courage." },
          { phrase: "de la patience", en: "patience", note: "feminine", example: "J’ai de la patience.", exampleEn: "I have patience." },
          { phrase: "de l’énergie", en: "energy", note: "vowel sound", example: "Elle a de l’énergie.", exampleEn: "She has energy." },
          { phrase: "des idées", en: "ideas", note: "plural abstract noun", example: "Nous avons des idées.", exampleEn: "We have ideas." },
          { phrase: "de l’argent", en: "money", note: "vowel sound", example: "As-tu de l’argent ?", exampleEn: "Do you have money?" },
          { phrase: "de la chance", en: "luck", note: "feminine", example: "J’ai de la chance.", exampleEn: "I am lucky." },
          { phrase: "du temps", en: "time", note: "masculine", example: "Nous avons du temps.", exampleEn: "We have time." },
          { phrase: "de l’expérience", en: "experience", note: "vowel sound", example: "Elle a de l’expérience.", exampleEn: "She has experience." }
        ]
      },
      {
        category: "Faire + activities",
        pattern: "Use faire de + article for many sports, activities, and some music practice expressions. For instruments, jouer de is also common and often more direct.",
        examples: [
          { phrase: "faire du sport", en: "to exercise / play sports", note: "faire + du", example: "Je fais du sport le samedi.", exampleEn: "I exercise on Saturdays." },
          { phrase: "faire du vélo", en: "to ride a bike / cycle", note: "faire + du", example: "Tu fais du vélo au parc.", exampleEn: "You ride a bike in the park." },
          { phrase: "faire du ski", en: "to ski", note: "faire + du", example: "Ils font du ski en hiver.", exampleEn: "They ski in winter." },
          { phrase: "faire de la natation", en: "to swim / do swimming", note: "faire + de la", example: "Elle fait de la natation.", exampleEn: "She swims." },
          { phrase: "faire de la randonnée", en: "to hike", note: "faire + de la", example: "Nous faisons de la randonnée.", exampleEn: "We hike." },
          { phrase: "faire de l’équitation", en: "to go horseback riding", note: "faire + de l’", example: "Faites-vous de l’équitation ?", exampleEn: "Do you go horseback riding?" },
          { phrase: "faire de la musique", en: "to make / play music", note: "faire + de la", example: "Elle fait de la musique.", exampleEn: "She makes music." },
          { phrase: "faire du piano", en: "to practice piano", note: "faire + du; jouer du piano is also common", example: "Il fait du piano.", exampleEn: "He practices piano." },
          { phrase: "faire de la guitare", en: "to practice guitar", note: "faire + de la; jouer de la guitare is also common", example: "Elle fait de la guitare.", exampleEn: "She practices guitar." }
        ]
      },
      {
        category: "Weather & natural things",
        pattern: "Weather can use il y a + noun, but rain is more naturally expressed with il pleut or in a forecast phrase such as de la pluie est prévue.",
        examples: [
          { phrase: "du soleil", en: "sunshine", note: "masculine", example: "Il y a du soleil.", exampleEn: "It is sunny." },
          { phrase: "du vent", en: "wind", note: "masculine", example: "Il y a du vent.", exampleEn: "It is windy." },
          { phrase: "de la pluie", en: "rain", note: "feminine", example: "La météo annonce de la pluie.", exampleEn: "The forecast calls for rain." },
          { phrase: "de la neige", en: "snow", note: "feminine", example: "Il y a de la neige.", exampleEn: "There is snow." }
        ]
      }
    ];

    const adjectiveFeminineRules = [
      {
        rule: "+e",
        pattern: "Basic feminine rule: add -e to the masculine adjective.",
        examples: [
          { from: "un grand jardin", to: "une grande maison", en: "a big garden / a big house" },
          { from: "un petit sac", to: "une petite table", en: "a small bag / a small table" },
          { from: "un pull vert", to: "une robe verte", en: "a green sweater / a green dress" }
        ]
      },
      {
        rule: "-e → no change",
        pattern: "Adjectives already ending in -e usually keep the same masculine and feminine form.",
        examples: [
          { from: "un livre rouge", to: "une fleur rouge", en: "a red book / a red flower" },
          { from: "un homme jeune", to: "une femme jeune", en: "a young man / a young woman" },
          { from: "un exercice facile", to: "une question facile", en: "an easy exercise / an easy question" }
        ]
      },
      {
        rule: "-ain → -aine",
        pattern: "Add -e; the final -n is clearly heard in the feminine form.",
        examples: [
          { from: "un garçon américain", to: "une fille américaine", en: "an American boy / an American girl" },
          { from: "un village lointain", to: "une ville lointaine", en: "a distant village / a distant city" },
          { from: "un rendez-vous prochain", to: "une réunion prochaine", en: "an upcoming appointment / an upcoming meeting" }
        ]
      },
      {
        rule: "-eux → -euse",
        pattern: "Masculine -eux usually becomes feminine -euse.",
        examples: [
          { from: "un homme heureux", to: "une femme heureuse", en: "a happy man / a happy woman" },
          { from: "un garçon sérieux", to: "une fille sérieuse", en: "a serious boy / a serious girl" },
          { from: "un film ennuyeux", to: "une histoire ennuyeuse", en: "a boring movie / a boring story" }
        ]
      },
      {
        rule: "-er → -ère",
        pattern: "Masculine -er usually becomes feminine -ère.",
        examples: [
          { from: "un livre cher", to: "une robe chère", en: "an expensive book / an expensive dress" },
          { from: "un premier jour", to: "une première semaine", en: "a first day / a first week" },
          { from: "un dernier train", to: "une dernière chance", en: "a last train / a last chance" }
        ]
      },
      {
        rule: "-f → -ve",
        pattern: "Masculine -f usually becomes feminine -ve.",
        examples: [
          { from: "un pantalon neuf", to: "une robe neuve", en: "new pants / a new dress" },
          { from: "un garçon sportif", to: "une fille sportive", en: "a sporty boy / a sporty girl" },
          { from: "un homme actif", to: "une femme active", en: "an active man / an active woman" }
        ]
      },
      {
        rule: "-ien → -ienne",
        pattern: "Masculine -ien doubles the n and adds -e: -ienne.",
        examples: [
          { from: "un voisin parisien", to: "une voisine parisienne", en: "a Parisian neighbor" },
          { from: "un ami italien", to: "une amie italienne", en: "an Italian friend" },
          { from: "un musicien canadien", to: "une musicienne canadienne", en: "a Canadian musician" }
        ]
      }
    ];

    const adjectivePluralRules = [
      {
        rule: "+s",
        pattern: "Basic plural rule: add -s to the adjective in writing.",
        examples: [
          { from: "un tee-shirt blanc", to: "des tee-shirts blancs", en: "a white T-shirt / white T-shirts" },
          { from: "une fille blonde", to: "des filles blondes", en: "a blond girl / blond girls" },
          { from: "une maison verte", to: "des maisons vertes", en: "a green house / green houses" }
        ]
      },
      {
        rule: "-eau → -eaux",
        pattern: "Masculine adjectives ending in -eau usually become -eaux in the plural.",
        examples: [
          { from: "un nouveau film", to: "de nouveaux films", en: "a new movie / new movies" },
          { from: "un beau manteau", to: "de beaux manteaux", en: "a beautiful coat / beautiful coats" },
          { from: "un nouveau tableau", to: "de nouveaux tableaux", en: "a new painting / new paintings" }
        ]
      },
      {
        rule: "-al → -aux",
        pattern: "Many masculine adjectives ending in -al become -aux in the plural.",
        examples: [
          { from: "un drapeau national", to: "des drapeaux nationaux", en: "a national flag / national flags" },
          { from: "un projet spécial", to: "des projets spéciaux", en: "a special project / special projects" },
          { from: "un cours principal", to: "des cours principaux", en: "a main course / main courses" }
        ]
      },
      {
        rule: "-s / -x → no change",
        pattern: "Adjectives ending in -s or -x usually keep the same masculine singular and plural form.",
        examples: [
          { from: "un cheval gris", to: "des chevaux gris", en: "a gray horse / gray horses" },
          { from: "un homme heureux", to: "des hommes heureux", en: "a happy man / happy men" },
          { from: "un prix bas", to: "des prix bas", en: "a low price / low prices" }
        ]
      }
    ];

    const adjectivePreposedPluralRules = [
      {
        rule: "des → de",
        pattern: "Before an adjective placed before a plural noun, the indefinite article des usually becomes de in writing and careful speech. The noun stays plural.",
        examples: [
          { from: "des films", to: "de nouveaux films", en: "some movies → some new movies" },
          { from: "des vêtements", to: "de beaux vêtements", en: "some clothes → some beautiful clothes" },
          { from: "des fleurs", to: "de belles fleurs", en: "some flowers → some beautiful flowers" },
          { from: "J’achète des livres.", to: "J’achète de bons livres.", en: "I buy some books. → I buy some good books." }
        ]
      },
      {
        rule: "des → d’",
        pattern: "Use d’ instead of de before an adjective beginning with a vowel sound or mute h.",
        examples: [
          { from: "des idées", to: "d’excellentes idées", en: "some ideas → some excellent ideas" },
          { from: "Nous avons des amis.", to: "Nous avons d’autres amis.", en: "We have some friends. → We have other friends." }
        ]
      },
      {
        rule: "After the noun: keep des",
        pattern: "Adding an adjective after the noun does not trigger this change. Compare the position of the adjective.",
        examples: [
          { from: "des maisons", to: "des maisons rouges", en: "some houses → some red houses" },
          { from: "J’achète des livres.", to: "J’achète des livres intéressants.", en: "I buy some books. → I buy some interesting books." }
        ]
      },
      {
        rule: "Fixed combinations: keep des",
        pattern: "When the adjective and noun form a compound with its own meaning, keep des: petits pois means peas, and grands-parents means grandparents.",
        examples: [
          { from: "un petit pois", to: "des petits pois", en: "a pea → some peas" },
          { from: "un grand-parent", to: "des grands-parents", en: "a grandparent → some grandparents" }
        ]
      }
    ];

    const adjectiveComparisonRules = [
      {
        rule: "plus + adjectif + que",
        pattern: "更…… / more … than. Put plus before the adjective and que before the comparison target. With a personal pronoun after que, use a tonic form: moi, toi, lui, elle, nous, vous, eux, elles.",
        examples: [
          { from: "Léa est grande.", to: "Léa est plus grande que moi.", en: "Léa is tall. → Léa is taller than me." },
          { from: "Ces exercices sont difficiles.", to: "Ces exercices sont plus difficiles que les autres.", en: "These exercises are difficult. → These exercises are more difficult than the others." }
        ]
      },
      {
        rule: "moins + adjectif + que",
        pattern: "不如…… / less … than. Use the same structure with moins to express a lower degree of a quality.",
        examples: [
          { from: "Cette robe est chère.", to: "Cette robe est moins chère que l’autre.", en: "This dress is expensive. → This dress is less expensive than the other one." },
          { from: "Paul est patient.", to: "Paul est moins patient qu’elle.", en: "Paul is patient. → Paul is less patient than her." }
        ]
      },
      {
        rule: "aussi + adjectif + que",
        pattern: "和……一样…… / as … as. Use aussi with an adjective to express equality. In a negative comparison, pas aussi … que or pas si … que means not as … as.",
        examples: [
          { from: "Cette maison est grande.", to: "Cette maison est aussi grande que la nôtre.", en: "This house is big. → This house is as big as ours." },
          { from: "Ce sac est lourd.", to: "Ce sac n’est pas aussi lourd que le tien.", en: "This bag is heavy. → This bag is not as heavy as yours." }
        ]
      },
      {
        rule: "le / la / les + plus / moins + adjectif",
        pattern: "最高级 / the most or least … in a group. When comparing different people or things, both the article and adjective agree with the noun. Use de to name the group. A superlative after the noun repeats the article: la robe la plus chère. There is no superlative with le aussi.",
        examples: [
          { from: "Léa est plus grande que Paul.", to: "Léa est la plus grande de la classe.", en: "Léa is taller than Paul. → Léa is the tallest in the class." },
          { from: "Ces robes sont moins chères que les autres.", to: "Ce sont les robes les moins chères du magasin.", en: "These dresses are less expensive than the others. → These are the least expensive dresses in the shop." }
        ]
      }
    ];

    const adjectiveIrregularComparisons = [
      {
        rule: "bon → meilleur → le meilleur",
        pattern: "好 → 更好 → 最好. For better quality, use meilleur instead of plus bon; best is le meilleur / la meilleure / les meilleurs / les meilleures. Equality and inferiority remain aussi bon and moins bon. Do not add plus to meilleur. Keep adjective bon → meilleur distinct from adverb bien → mieux.",
        examples: [
          { from: "Cette soupe est bonne.", to: "Cette soupe est meilleure que celle d’hier.", en: "This soup is good. → This soup is better than yesterday’s." },
          { from: "Ces idées sont bonnes.", to: "Ce sont les meilleures idées du groupe.", en: "These ideas are good. → These are the best ideas in the group." },
          { from: "Ce gâteau est aussi bon que l’autre.", to: "Ce gâteau est moins bon que l’autre.", en: "This cake is as good as the other one. → This cake is not as good as the other one." }
        ]
      },
      {
        rule: "mauvais → pire / plus mauvais",
        pattern: "坏 → 更坏. Both pire and plus mauvais can mean worse; le pire / le plus mauvais mean worst. Pire is especially natural for harmful situations or consequences; the two forms are not interchangeable in every expression. For less bad / as bad, use moins mauvais / aussi mauvais. Avoid plus pire, moins pire, and aussi pire in standard French.",
        examples: [
          { from: "La situation est mauvaise.", to: "La situation est pire qu’hier.", en: "The situation is bad. → The situation is worse than yesterday." },
          { from: "Ce café est mauvais.", to: "Ce café est plus mauvais que l’autre.", en: "This coffee is bad. → This coffee is worse than the other one." },
          { from: "Cette solution est pire que l’autre.", to: "C’est la pire solution de toutes.", en: "This solution is worse than the other one. → This is the worst solution of all." }
        ]
      },
      {
        rule: "petit → plus petit / moindre",
        pattern: "小 → 更小. For physical size, use plus petit / le plus petit. Moindre usually means lesser in importance, amount, or intensity; le moindre means the least or slightest. Use moindre / moindres directly, without plus. For ordinary equality or inferiority, keep aussi petit / moins petit.",
        examples: [
          { from: "Cette valise est petite.", to: "Cette valise est plus petite que la mienne.", en: "This suitcase is small. → This suitcase is smaller than mine." },
          { from: "Le risque est faible.", to: "Le risque est moindre avec cette méthode.", en: "The risk is low. → The risk is lower with this method." },
          { from: "C’est la plus petite valise du magasin.", to: "Il entend le moindre bruit.", en: "This is the smallest suitcase in the shop. → He hears the slightest noise." }
        ]
      }
    ];

    const adjectiveBuiltInComparisons = [
      {
        rule: "préféré / favori",
        pattern: "最喜欢的 / favorite. Préféré already identifies a preferred choice; mon préféré often means the one I like best. Say mon livre préféré, not mon livre le plus préféré. Favori / favorite expresses a similar preference. Feminine forms: préférée, favorite.",
        examples: [
          { from: "C’est le livre que j’aime le plus.", to: "C’est mon livre préféré.", en: "This is the book I like best. → This is my favorite book." },
          { from: "C’est ma chanson préférée.", to: "C’est ma chanson favorite.", en: "Two ways to say: This is my favorite song." }
        ]
      },
      {
        rule: "majeur / mineur",
        pattern: "主要的、重大的 / 次要的、较小的. These come from Latin comparatives meaning greater / smaller. In modern French they often express importance or status, rather than a direct comparison with que. Avoid plus majeur; for an explicit comparison, use plus important / moins important. With people, they can mean of legal age / underage, not older / younger. Feminine: majeure / mineure.",
        examples: [
          { from: "C’est un problème très important.", to: "C’est un problème majeur.", en: "This is a very important problem. → This is a major problem." },
          { from: "C’est une erreur de peu d’importance.", to: "C’est une erreur mineure.", en: "This is an error of little importance. → This is a minor error." }
        ]
      },
      {
        rule: "aîné / cadet",
        pattern: "年长的 / 年幼的; eldest / younger, depending on context. These words already express age or birth order: no plus aîné or plus cadet. Cadet can mean a younger sibling, not necessarily the youngest. Feminine: aînée / cadette. For a direct age comparison, use plus âgé que / plus jeune que.",
        examples: [
          { from: "Ma sœur est plus âgée que moi.", to: "C’est ma sœur aînée.", en: "My sister is older than me. → She is my older sister." },
          { from: "Mon frère est plus jeune que moi.", to: "C’est mon frère cadet.", en: "My brother is younger than me. → He is my younger brother." }
        ]
      },
      {
        rule: "supérieur à / inférieur à",
        pattern: "高于、优于 / 低于、劣于. These already mean higher / superior or lower / inferior. Introduce the comparison with à, not que; do not add plus. To emphasize the difference, use nettement supérieur or bien inférieur. Feminine: supérieure / inférieure. À combines with le / les as au / aux.",
        examples: [
          { from: "Cette note est plus élevée que la moyenne.", to: "Cette note est supérieure à la moyenne.", en: "Two ways to say: This mark is above average." },
          { from: "Ce prix est plus bas que le prix habituel.", to: "Ce prix est inférieur au prix habituel.", en: "Two ways to say: This price is lower than the usual price." }
        ]
      },
      {
        rule: "premier / dernier",
        pattern: "第一 / 最后. These express position in an order, rather than a degree of quality. Say le premier or le dernier, not le plus premier or le plus dernier. Feminine: première / dernière. Context decides whether dernier means last in a sequence or most recent.",
        examples: [
          { from: "C’est la première page du livre.", to: "C’est la dernière page du livre.", en: "This is the first page of the book. → This is the last page of the book." }
        ]
      }
    ];

    const indefiniteAdjectiveRows = [
      {
        fr: "chaque",
        ipa: "/ʃak/",
        en: "each / every · 每个",
        note: "Looks at members of a group one by one. Invariable: the same form for masculine and feminine. Use chaque + singular noun, without an article: chaque jour, chaque personne. As a subject, it takes a singular verb.",
        examples: [
          { fr: "Chaque élève a un livre.", en: "Each student has a book." },
          { fr: "Je lis chaque jour.", en: "I read every day." }
        ]
      },
      {
        fr: "quelque / quelques",
        speech: "quelque, quelques",
        ipa: "/kɛlk/",
        en: "some / a few · 一些、几个",
        note: "Quelques + plural noun means a small, unspecified number: quelques livres, quelques idées. The form is the same for both genders. Singular quelque + singular noun can mean some / a certain / a little and is often more formal: quelque espoir = some hope. Neither form needs des before it.",
        examples: [
          { label: "Plural · a few", fr: "J’ai quelques questions.", en: "I have a few questions." },
          { label: "Singular · some", fr: "Il reste quelque espoir.", en: "There is still some hope." }
        ]
      },
      {
        fr: "plusieurs",
        ipa: "/ply.zjœʁ/",
        en: "several · 好几个",
        note: "An unspecified number greater than one, without giving an exact count. Always plural, with the same spelling for masculine and feminine: plusieurs livres, plusieurs personnes. Use it directly before the noun, without des.",
        examples: [
          { fr: "J’ai lu plusieurs livres.", en: "I have read several books." },
          { fr: "Plusieurs personnes attendent.", en: "Several people are waiting." }
        ]
      },
      {
        fr: "certain / certaine",
        speech: "certain, certaine",
        ipa: "/sɛʁ.tɛ̃/ · /sɛʁ.tɛn/",
        en: "some / certain; a certain · 某些、某个",
        note: "Before a noun, it points to unspecified members of a group or something left unnamed. Agree in gender and number: certain, certaine, certains, certaines. Plural certains / certaines + noun = some / certain; singular usually uses un certain / une certaine = a certain. Compare être certain = to be sure, a different meaning.",
        examples: [
          { fr: "Certains élèves aiment lire.", en: "Some students like reading." },
          { fr: "Certaines questions sont difficiles.", en: "Certain questions are difficult." },
          { fr: "Elle parle d’un certain livre.", en: "She is talking about a certain book." }
        ]
      },
      {
        fr: "tout / toute / tous / toutes",
        speech: "tout, toute, tous les jours, toutes",
        ipa: "/tu/ · /tut/ · /tu/ · /tut/",
        en: "all / every / whole · 所有、每个、整个",
        note: "Agree with the noun: tout (masculine singular), toute (feminine singular), tous (masculine plural), toutes (feminine plural). Tout / toute + le / la / l’ + singular noun = the whole; tous / toutes + les + plural noun = all, or every with time periods. Tout / toute + singular noun without an article can mean every / any. Before a noun, tous is normally pronounced /tu/: tous les jours.",
        examples: [
          { label: "Masculine singular · whole", fr: "Je lis tout le livre.", en: "I read the whole book." },
          { label: "Feminine singular · whole", fr: "Je travaille toute la journée.", en: "I work all day / the whole day." },
          { label: "Masculine plural · every", fr: "Je lis tous les jours.", en: "I read every day." },
          { label: "Feminine plural · all", fr: "Toutes les élèves sont ici.", en: "All the female students are here." },
          { label: "No article · every / any", fr: "Tout problème a une solution.", en: "Every problem has a solution." }
        ]
      }
    ];

    const specialAdjectiveForms = [
      {
        family: "bon",
        note: "good / tasty / useful / kind; no special vowel form, but it often comes before the noun",
        forms: [
          {
            fr: "bon",
            ipa: "/bɔ̃/",
            gender: "Masculine",
            number: "Singular",
            label: "Masculine singular",
            examples: [
              { fr: "C’est un bon café.", en: "It is a good cup of coffee." },
              { fr: "C’est un bon ami.", en: "He is a good friend." }
            ]
          },
          {
            fr: "bonne",
            ipa: "/bɔn/",
            gender: "Feminine",
            number: "Singular",
            label: "Feminine singular",
            examples: [
              { fr: "C’est une bonne idée.", en: "It is a good idea." },
              { fr: "Elle trouve une bonne adresse.", en: "She finds a good address." }
            ]
          },
          {
            fr: "bons",
            ipa: "/bɔ̃/",
            gender: "Masculine",
            number: "Plural",
            label: "Masculine plural",
            examples: [
              { fr: "Nous avons de bons amis.", en: "We have good friends." },
              { fr: "Ils choisissent de bons restaurants.", en: "They choose good restaurants." }
            ]
          },
          {
            fr: "bonnes",
            ipa: "/bɔn/",
            gender: "Feminine",
            number: "Plural",
            label: "Feminine plural",
            examples: [
              { fr: "Elle pose de bonnes questions.", en: "She asks good questions." },
              { fr: "Nous avons de bonnes nouvelles.", en: "We have good news." }
            ]
          }
        ]
      },
      {
        family: "beau",
        note: "bel before masculine singular vowel sound",
        forms: [
          {
            fr: "beau / bel",
            ipa: "/bo/ · /bɛl/",
            words: [
              { fr: "beau", ipa: "/bo/" },
              { fr: "bel", ipa: "/bɛl/" }
            ],
            gender: "Masculine",
            number: "Singular",
            label: "Masculine singular",
            examples: [
              { fr: "Il porte un beau pull.", en: "He is wearing a beautiful sweater." },
              { fr: "C’est un bel homme.", en: "He is a handsome man." }
            ]
          },
          {
            fr: "belle",
            ipa: "/bɛl/",
            gender: "Feminine",
            number: "Singular",
            label: "Feminine singular",
            examples: [
              { fr: "Elle habite dans une belle maison.", en: "She lives in a beautiful house." },
              { fr: "J’ai une belle amie.", en: "I have a beautiful friend." }
            ]
          },
          {
            fr: "beaux",
            ipa: "/bo/",
            gender: "Masculine",
            number: "Plural",
            label: "Masculine plural",
            examples: [
              { fr: "J’achète de beaux vêtements.", en: "I am buying beautiful clothes." },
              { fr: "Nous visitons de beaux appartements.", en: "We are visiting beautiful apartments." }
            ]
          },
          {
            fr: "belles",
            ipa: "/bɛl/",
            gender: "Feminine",
            number: "Plural",
            label: "Feminine plural",
            examples: [
              { fr: "Elle reçoit de belles fleurs.", en: "She receives beautiful flowers." },
              { fr: "Nous avons de belles amies.", en: "We have beautiful friends." }
            ]
          }
        ]
      },
      {
        family: "nouveau",
        note: "nouvel before masculine singular vowel sound",
        forms: [
          {
            fr: "nouveau / nouvel",
            ipa: "/nu.vo/ · /nu.vɛl/",
            words: [
              { fr: "nouveau", ipa: "/nu.vo/" },
              { fr: "nouvel", ipa: "/nu.vɛl/" }
            ],
            gender: "Masculine",
            number: "Singular",
            label: "Masculine singular",
            examples: [
              { fr: "Je regarde un nouveau film.", en: "I am watching a new movie." },
              { fr: "Il invite un nouvel ami.", en: "He invites a new friend." }
            ]
          },
          {
            fr: "nouvelle",
            ipa: "/nu.vɛl/",
            gender: "Feminine",
            number: "Singular",
            label: "Feminine singular",
            examples: [
              { fr: "Elle achète une nouvelle maison.", en: "She is buying a new house." },
              { fr: "Tu rencontres une nouvelle amie.", en: "You meet a new friend." }
            ]
          },
          {
            fr: "nouveaux",
            ipa: "/nu.vo/",
            gender: "Masculine",
            number: "Plural",
            label: "Masculine plural",
            examples: [
              { fr: "Nous regardons de nouveaux films.", en: "We are watching new movies." },
              { fr: "Ils cherchent de nouveaux appartements.", en: "They are looking for new apartments." }
            ]
          },
          {
            fr: "nouvelles",
            ipa: "/nu.vɛl/",
            gender: "Feminine",
            number: "Plural",
            label: "Feminine plural",
            examples: [
              { fr: "Elle prend de nouvelles photos.", en: "She takes new photos." },
              { fr: "J’ai de nouvelles amies.", en: "I have new friends." }
            ]
          }
        ]
      },
      {
        family: "vieux",
        note: "vieil before masculine singular vowel sound",
        forms: [
          {
            fr: "vieux / vieil",
            ipa: "/vjø/ · /vjɛj/",
            words: [
              { fr: "vieux", ipa: "/vjø/" },
              { fr: "vieil", ipa: "/vjɛj/" }
            ],
            gender: "Masculine",
            number: "Singular",
            label: "Masculine singular",
            examples: [
              { fr: "Je lis un vieux livre.", en: "I am reading an old book." },
              { fr: "C’est un vieil homme.", en: "He is an old man." }
            ]
          },
          {
            fr: "vieille",
            ipa: "/vjɛj/",
            gender: "Feminine",
            number: "Singular",
            label: "Feminine singular",
            examples: [
              { fr: "Nous aidons une vieille dame.", en: "We help an old lady." },
              { fr: "Je parle avec une vieille amie.", en: "I am speaking with an old friend." }
            ]
          },
          {
            fr: "vieux",
            ipa: "/vjø/",
            gender: "Masculine",
            number: "Plural",
            label: "Masculine plural",
            examples: [
              { fr: "Le musée garde de vieux tableaux.", en: "The museum keeps old paintings." },
              { fr: "Ils rénovent de vieux appartements.", en: "They renovate old apartments." }
            ]
          },
          {
            fr: "vieilles",
            ipa: "/vjɛj/",
            gender: "Feminine",
            number: "Plural",
            label: "Feminine plural",
            examples: [
              { fr: "On visite de vieilles maisons.", en: "We visit old houses." },
              { fr: "Elle retrouve de vieilles amies.", en: "She meets old friends again." }
            ]
          }
        ]
      }
    ];

    const transitionWordRows = [
      {
        fr: "d’abord",
        ipa: "[dabɔʁ]",
        en: "first / first of all",
        note: "Use d’abord to introduce the first step, first action, or first idea.",
        examples: [
          { fr: "D’abord, je lis la phrase.", en: "First, I read the sentence." },
          { fr: "D’abord, nous allons au marché.", en: "First, we go to the market." },
          { fr: "Je veux d’abord boire un café.", en: "I want to drink a coffee first." }
        ]
      },
      {
        fr: "ensuite",
        ipa: "[ɑ̃sɥit]",
        en: "then / next",
        note: "Use ensuite for the next step after the first one.",
        examples: [
          { fr: "Ensuite, je répète la phrase.", en: "Then, I repeat the sentence." },
          { fr: "Nous mangeons, ensuite nous partons.", en: "We eat, then we leave." },
          { fr: "Ensuite, elle écrit la réponse.", en: "Next, she writes the answer." }
        ]
      },
      {
        fr: "après",
        ipa: "[apʁɛ]",
        en: "after / afterward",
        note: "Use après before a noun or by itself for afterward. Use après avoir/être + past participle for after doing something.",
        examples: [
          { fr: "Après le cours, je rentre chez moi.", en: "After class, I go home." },
          { fr: "Je fais les devoirs après.", en: "I do the homework afterward." },
          { fr: "Après avoir mangé, nous sortons.", en: "After eating, we go out." }
        ]
      },
      {
        fr: "enfin",
        ipa: "[ɑ̃fɛ̃]",
        en: "finally / at last",
        note: "Use enfin for the final step or for relief after waiting. Start with finally / at last before learning its conversational meanings.",
        examples: [
          { fr: "Enfin, je vérifie la réponse.", en: "Finally, I check the answer." },
          { fr: "Enfin, le train arrive.", en: "At last, the train arrives." },
          { fr: "Enfin, nous pouvons commencer.", en: "Finally, we can begin." }
        ]
      }
    ];

    const frequencyWordRows = [
      {
        fr: "toujours",
        ipa: "/tu.ʒuʁ/",
        en: "always / still · 总是 / 仍然",
        note: "A frequency adverb meaning always. It generally follows the conjugated verb; in some contexts, it can also mean still.",
        examples: [
          { fr: "Je prends toujours le métro.", en: "I always take the metro." },
          { fr: "Elle est toujours en retard.", en: "She is always late." },
          { fr: "Nous avons toujours aimé ce café.", en: "We have always liked this cafe." }
        ]
      },
      {
        fr: "souvent",
        ipa: "/su.vɑ̃/",
        en: "often · 经常",
        note: "A frequency adverb meaning often. It generally follows the conjugated verb or the auxiliary in passé composé.",
        examples: [
          { fr: "Je cuisine souvent le soir.", en: "I often cook in the evening." },
          { fr: "Vas-tu souvent au marché ?", en: "Do you often go to the market?" },
          { fr: "Ils ont souvent voyagé ensemble.", en: "They have often traveled together." }
        ]
      },
      {
        fr: "régulièrement",
        ipa: "/ʁe.ɡy.ljɛʁ.mɑ̃/",
        en: "regularly · 定期地 / 经常地",
        note: "Describes a repeated habit or regular intervals. It can follow the verb; with a longer verb phrase, it also works naturally at the end. Regularly does not necessarily mean every day.",
        examples: [
          { fr: "Je fais régulièrement du sport.", en: "I exercise regularly." },
          { fr: "Elle révise son vocabulaire régulièrement.", en: "She reviews her vocabulary regularly." },
          { fr: "Nous avons travaillé régulièrement cette année.", en: "We have worked regularly this year." }
        ]
      },
      {
        fr: "parfois",
        ipa: "/paʁ.fwa/",
        en: "sometimes · 有时",
        note: "A frequency adverb meaning sometimes. It can go at the beginning of the sentence or after the conjugated verb.",
        examples: [
          { fr: "Parfois, je travaille à la bibliothèque.", en: "Sometimes, I work at the library." },
          { fr: "Elle oublie parfois ses clés.", en: "She sometimes forgets her keys." },
          { fr: "Est-ce que vous partez parfois tôt ?", en: "Do you sometimes leave early?" }
        ]
      },
      {
        fr: "de temps en temps",
        ipa: "/də tɑ̃ z‿ɑ̃ tɑ̃/",
        en: "from time to time · 偶尔",
        note: "A frequency phrase for an occasional event, close to parfois. It can appear at the beginning or end, or after the conjugated verb. Keep the whole phrase together.",
        examples: [
          { fr: "De temps en temps, je prends un taxi.", en: "From time to time, I take a taxi." },
          { fr: "Nous mangeons au restaurant de temps en temps.", en: "We eat at a restaurant from time to time." },
          { fr: "Elle vient de temps en temps chez nous.", en: "She comes to our home from time to time." }
        ]
      },
      {
        fr: "rarement",
        ipa: "/ʁɑʁ.mɑ̃/",
        en: "rarely / seldom · 很少",
        note: "Means an action happens infrequently. Rarement has a negative sense but does not normally take ne or pas: je sors rarement. It often follows the verb or the auxiliary in a compound tense.",
        examples: [
          { fr: "Je prends rarement un taxi.", en: "I rarely take a taxi." },
          { fr: "Elle est rarement absente.", en: "She is rarely absent." },
          { fr: "Nous avons rarement mangé ici.", en: "We have rarely eaten here." }
        ]
      },
      {
        fr: "presque jamais",
        ipa: "/pʁɛsk ʒa.mɛ/",
        en: "hardly ever / almost never · 几乎从不",
        note: "Stronger than rarement, but short of never. In standard written French use ne / n’ + verb + presque jamais, without pas. In a compound tense, put presque jamais after the auxiliary.",
        examples: [
          { fr: "Je ne prends presque jamais de taxi.", en: "I hardly ever take a taxi." },
          { fr: "Elle n’est presque jamais en retard.", en: "She is almost never late." },
          { fr: "Nous n’avons presque jamais mangé ici.", en: "We have hardly ever eaten here." }
        ]
      },
      {
        fr: "jamais",
        ipa: "/ʒa.mɛ/",
        en: "never · 从不",
        note: "For never, use ne / n’ + verb + jamais in standard written French; do not add pas. With passé composé: ne + auxiliary + jamais + past participle. Ne is often omitted in casual speech. In other contexts, especially questions, jamais can mean ever.",
        examples: [
          { fr: "Je ne prends jamais de taxi.", en: "I never take a taxi." },
          { fr: "Elle n’est jamais en retard.", en: "She is never late." },
          { fr: "Je n’ai jamais visité ce musée.", en: "I have never visited this museum." }
        ]
      }
    ];

    const focusWordRows = [
      {
        fr: "seulement",
        ipa: "/sœl.mɑ̃/",
        en: "only / just · 只 / 仅仅",
        note: "A limiting adverb, not a frequency adverb. It restricts an amount, time, or action and usually sits close to what it limits.",
        examples: [
          { label: "Only", fr: "Elle parle seulement français.", en: "She speaks only French." },
          { fr: "J’ai seulement dix minutes.", en: "I only have ten minutes." },
          { fr: "Elle travaille seulement le matin.", en: "She works only in the morning." },
          { fr: "Nous avons seulement acheté du pain.", en: "We only bought bread." }
        ]
      },
      {
        fr: "également",
        ipa: "/e.ɡal.mɑ̃/",
        en: "also / as well; equally · 也 / 同样 / 平均地",
        note: "Often means also / as well, like aussi: it adds information. It commonly follows the conjugated verb or, in a compound tense, the auxiliary. It can also mean equally or in equal shares, depending on context. Également is invariable.",
        examples: [
          { label: "Also", fr: "Elle parle également français.", en: "She also speaks French." },
          { label: "Compound tense", fr: "Nous avons également visité Lyon.", en: "We also visited Lyon." },
          { label: "Equal shares", fr: "Répartissez les cartes également entre les joueurs.", en: "Distribute the cards equally among the players." }
        ]
      },
      {
        fr: "même",
        ipa: "/mɛm/",
        en: "even · 甚至 / 连……都",
        note: "As an adverb, même highlights something surprising or unexpected and does not change for gender or number. Put it before the word or phrase it emphasizes; with a whole action in a compound tense, it often follows the auxiliary. In ne…même pas, it means not even. Distinguish this from the adjective meaning same, which can agree: les mêmes livres.",
        examples: [
          { label: "Emphasize the subject", fr: "Même Paul est venu.", en: "Even Paul came." },
          { label: "Emphasize an action", fr: "Elle a même préparé un dessert.", en: "She even made a dessert." },
          { label: "Not even", fr: "Il n’a même pas répondu.", en: "He did not even reply." }
        ]
      },
      {
        fr: "surtout",
        ipa: "/syʁ.tu/",
        en: "especially / mainly / above all · 尤其 / 主要 / 最重要的是",
        note: "Surtout singles out what matters most or is especially true. It often follows the conjugated verb or comes directly before the phrase it emphasizes. At the start of advice, it means above all. It is invariable and does not describe how often something happens.",
        examples: [
          { label: "Especially", fr: "J’aime les fruits, surtout les fraises.", en: "I like fruit, especially strawberries." },
          { label: "Mainly", fr: "Je travaille surtout le matin.", en: "I mainly work in the morning." },
          { label: "Above all", fr: "Surtout, n’oublie pas tes clés !", en: "Above all, don’t forget your keys!" }
        ]
      }
    ];

    const degreeWordRows = [
      {
        fr: "très",
        ipa: "/tʁɛ/",
        en: "very · 很 / 非常",
        note: "Put très directly before an adjective or another adverb: très intéressant, très bien. To intensify a verb such as aimer or travailler, use beaucoup instead: j’aime beaucoup, not j’aime très. Très does not change for gender or number.",
        examples: [
          { label: "Before an adjective", fr: "Ce film est très intéressant.", en: "This film is very interesting." },
          { label: "Before an adverb", fr: "Elle parle très bien français.", en: "She speaks French very well." },
          { label: "Compare: with a verb", fr: "J’aime beaucoup ce film.", en: "I like this film very much." }
        ]
      },
      {
        fr: "trop",
        ipa: "/tʁo/",
        en: "too much / too many / too · 太 / 过于",
        note: "Trop normally means more than wanted or needed. Use trop de + noun and trop + adjective or adverb: trop cher, trop vite. With an action, it normally follows the conjugated verb or the auxiliary in passé composé. Informal trop bon can mean really good; learn the basic excess meaning first.",
        examples: [
          { fr: "Je travaille trop.", en: "I work too much." },
          { fr: "Il y a trop de bruit ici.", en: "There is too much noise here." },
          { fr: "Ce sac est trop lourd.", en: "This bag is too heavy." }
        ]
      },
      {
        fr: "assez",
        ipa: "/a.se/",
        en: "enough / quite / fairly · 足够 / 相当",
        note: "Use assez de + noun for enough of something. With a verb, assez usually means enough. Before an adjective or adverb, it often means quite or fairly; assez + adjective / adverb + pour + infinitive means enough to do something.",
        examples: [
          { fr: "Je ne dors pas assez.", en: "I do not sleep enough." },
          { fr: "Nous avons assez de temps.", en: "We have enough time." },
          { fr: "Ce restaurant est assez bon.", en: "This restaurant is quite good." },
          { fr: "Ce sac est assez grand pour contenir mes livres.", en: "This bag is big enough to hold my books." }
        ]
      },
      {
        fr: "vraiment",
        ipa: "/vʁɛ.mɑ̃/",
        en: "really / truly · 真的 / 非常",
        note: "Adds emphasis before an adjective or adverb, or with a verb. It can express a strong degree or insist that something is true. In a compound tense it often goes after the auxiliary.",
        examples: [
          { fr: "Ce cours est vraiment utile.", en: "This course is really useful." },
          { fr: "Tu chantes vraiment bien.", en: "You sing really well." },
          { fr: "J’ai vraiment aimé ce livre.", en: "I really liked this book." }
        ]
      },
      {
        fr: "tellement",
        ipa: "/tɛl.mɑ̃/",
        en: "so / so much / so many · 这么 / 那么",
        note: "Expresses a strong degree: tellement + adjective / adverb, verb + tellement, or tellement de + noun. Add que + clause to express a result: so…that. Before a vowel, de becomes d’.",
        examples: [
          { fr: "Cette histoire est tellement drôle !", en: "This story is so funny!" },
          { fr: "J’ai tellement travaillé que je suis fatigué.", en: "I have worked so much that I am tired." },
          { fr: "Elle a tellement d’idées !", en: "She has so many ideas!" }
        ]
      },
      {
        fr: "si",
        ipa: "/si/",
        en: "so · 这么 / 那么",
        note: "As an intensity adverb, si comes before an adjective or adverb; si…que means so…that. This use is different from the conjunction si meaning if. To intensify an action or a noun quantity, use tellement / tellement de instead.",
        examples: [
          { fr: "Ce jardin est si beau !", en: "This garden is so beautiful!" },
          { fr: "Elle parle si vite que je ne comprends pas.", en: "She speaks so fast that I do not understand." },
          { fr: "Ce sac est si lourd que je ne peux pas le porter.", en: "This bag is so heavy that I cannot carry it." }
        ]
      },
      {
        fr: "extrêmement",
        ipa: "/ɛks.tʁɛm.mɑ̃/",
        en: "extremely · 极其",
        note: "A very strong degree, usually before an adjective or adverb. It describes high intensity; unlike the basic meaning of trop, it does not by itself say that a limit has been exceeded.",
        examples: [
          { fr: "Cet exercice est extrêmement difficile.", en: "This exercise is extremely difficult." },
          { fr: "Elle répond extrêmement vite.", en: "She answers extremely quickly." },
          { fr: "Ces explications sont extrêmement claires.", en: "These explanations are extremely clear." }
        ]
      },
      {
        fr: "presque",
        ipa: "/pʁɛsk/",
        en: "almost / nearly · 几乎 / 差不多",
        note: "Marks a degree close to a point that has not quite been reached: presque prêt. It can modify another adverb (presque toujours) or an action; in a compound tense it often goes after the auxiliary: j’ai presque fini.",
        examples: [
          { fr: "Le dîner est presque prêt.", en: "Dinner is almost ready." },
          { fr: "J’ai presque fini mes devoirs.", en: "I have almost finished my homework." },
          { fr: "Elle arrive presque toujours à l’heure.", en: "She almost always arrives on time." }
        ]
      }
    ];

    const adverbFormationRows = [
      {
        fr: "clair → claire → clairement",
        meaning: "clear → clearly · 清楚地",
        type: "Feminine singular + -ment · 阴性单数加 -ment",
        note: "Add <strong>-ment</strong> to the feminine singular. For an adjective with the same form in both genders, such as <strong>rapide</strong>, add <strong>-ment</strong> directly.",
        examples: [
          { subject: "clair → clairement", fr: "Elle explique clairement la règle.", en: "She explains the rule clearly. · 她把规则解释得很清楚。" },
          { subject: "rapide → rapidement", fr: "Il a répondu rapidement.", en: "He replied quickly. · 他很快就回复了。" }
        ]
      },
      {
        fr: "-ai, -é, -i, -u + -ment",
        meaning: "vraiment · aisément · poliment · absolument",
        type: "Masculine singular + -ment · 阳性单数加 -ment",
        note: "When the masculine singular ends in <strong>-ai, -é, -i</strong> or <strong>-u</strong>, usually add <strong>-ment</strong> directly to that form. For example, <strong>vrai → vraiment</strong> and <strong>aisé → aisément</strong>.",
        examples: [
          { subject: "poli → poliment", fr: "Elle a refusé poliment.", en: "She declined politely. · 她礼貌地拒绝了。" },
          { subject: "absolu → absolument", fr: "Il faut absolument partir avant midi.", en: "We absolutely have to leave before noon. · 我们一定要在中午前出发。" }
        ]
      },
      {
        fr: "-ant → -amment",
        meaning: "courant → couramment · 流利地",
        type: "Replace the ending · 替换词尾",
        note: "Replace <strong>-ant</strong> with <strong>-amment</strong>. The ending sounds like <strong>/a.mɑ̃/</strong>.",
        examples: [
          { subject: "courant → couramment", fr: "Elle parle couramment français.", en: "She speaks French fluently. · 她法语说得很流利。" },
          { subject: "suffisant → suffisamment", fr: "Nous avons suffisamment de temps.", en: "We have enough time. · 我们有足够的时间。" }
        ]
      },
      {
        fr: "-ent → -emment",
        meaning: "prudent → prudemment · 谨慎地",
        type: "Replace the ending · 替换词尾",
        note: "Most adjectives ending in <strong>-ent</strong> form the adverb by replacing it with <strong>-emment</strong>. The first <strong>e</strong> sounds like <strong>/a/</strong>, so the ending is pronounced <strong>/a.mɑ̃/</strong>.",
        examples: [
          { subject: "prudent → prudemment", fr: "Il conduit prudemment sous la pluie.", en: "He drives carefully in the rain. · 他雨天开车很谨慎。" },
          { subject: "patient → patiemment", fr: "Ils attendent patiemment leur tour.", en: "They’re waiting patiently for their turn. · 他们耐心地等着轮到自己。" }
        ]
      },
      {
        fr: "lent → lente → lentement",
        meaning: "slow → slowly · 慢慢地",
        type: "Exception with -ent · -ent 的例外",
        note: "<strong>Lent</strong> uses the feminine form <strong>lente</strong> plus <strong>-ment</strong>.",
        examples: [
          { subject: "lente + -ment", fr: "Pouvez-vous parler plus lentement ?", en: "Can you speak more slowly? · 您能说慢一点吗？" }
        ]
      },
      {
        fr: "précis → précise → précisément",
        meaning: "precise → precisely · 准确地",
        type: "Accent change · 重音符号变化",
        note: "In some words, the final <strong>e</strong> of the feminine form becomes <strong>é</strong> before <strong>-ment</strong>. Another example is <strong>intense → intensément</strong>.",
        examples: [
          { subject: "précis → précisément", fr: "Elle décrit précisément le problème.", en: "She describes the problem precisely. · 她准确地描述了问题。" }
        ]
      },
      {
        fr: "gentil → gentiment · bref → brièvement",
        meaning: "kindly · briefly · 友善地 · 简短地",
        type: "Irregular forms · 不规则形式",
        note: "Learn these adverbs alongside the adjective forms <strong>gentil / gentille</strong> and <strong>bref / brève</strong>.",
        examples: [
          { subject: "gentil → gentiment", fr: "Elle m’a gentiment proposé son aide.", en: "She kindly offered to help me. · 她好心地提出帮我。" },
          { subject: "bref → brièvement", fr: "Il a brièvement présenté le projet.", en: "He briefly introduced the project. · 他简短地介绍了这个项目。" }
        ]
      }
    ];

    const adverbAmountComparisonRows = [
      {
        title: "Amount / degree with actions",
        note: "These words show how much an action happens, rather than exact frequency. For words such as often and sometimes, use the 频率副词 · Frequency adverbs section below.",
        forms: [
          {
            fr: "beaucoup",
            ipa: "/boku/",
            en: "a lot / often in context",
            note: "With an action, beaucoup often means that it happens a lot or often.",
            examples: [
              { fr: "Je voyage beaucoup.", en: "I travel a lot / often." },
              { fr: "J’ai beaucoup voyagé l’an dernier.", en: "I traveled a lot last year." },
              { fr: "Je ne voyage pas beaucoup en hiver.", en: "I do not travel much in winter." }
            ]
          },
          {
            fr: "un peu",
            ipa: "/œ̃ pø/",
            en: "a little / somewhat",
            note: "Un peu does not literally mean “sometimes”; use parfois for that exact frequency.",
            examples: [
              { fr: "Je voyage un peu pour le travail.", en: "I travel a little for work." },
              { fr: "J’ai un peu voyagé ce printemps.", en: "I traveled a little this spring." },
              { fr: "Je ne voyage qu’un peu pour le travail.", en: "I only travel a little for work." }
            ]
          },
          {
            fr: "peu",
            ipa: "/pø/",
            en: "little / rarely",
            note: "With an action, peu means “not much” and can imply rarely. Presque jamais is stronger: hardly ever.",
            examples: [
              { fr: "Je voyage peu.", en: "I travel little / rarely." },
              { fr: "J’ai peu voyagé cette année.", en: "I have traveled little this year." },
              { fr: "Je ne voyage presque jamais.", en: "I hardly ever travel." }
            ]
          }
        ]
      },
      {
        title: "Degree / extent with a verb",
        note: "With a conjugated verb, these normally come after the verb. In passé composé, they usually go after the auxiliary: j’ai beaucoup travaillé.",
        forms: [
          {
            fr: "beaucoup",
            ipa: "/boku/",
            en: "very much / a lot",
            note: "Use beaucoup for a large degree or amount of an action.",
            examples: [
              { fr: "Je travaille beaucoup.", en: "I work a lot." },
              { fr: "J’ai beaucoup travaillé hier.", en: "I worked a lot yesterday." },
              { fr: "Je ne travaille pas beaucoup le dimanche.", en: "I do not work much on Sundays." }
            ]
          },
          {
            fr: "un peu",
            ipa: "/œ̃ pø/",
            en: "a little",
            note: "Use un peu for a small, but real, degree. Ne...que means “only.”",
            examples: [
              { fr: "Je comprends un peu le français.", en: "I understand French a little." },
              { fr: "J’ai un peu compris le film.", en: "I understood the movie a little." },
              { fr: "Je ne comprends qu’un peu le français.", en: "I understand only a little French." }
            ]
          },
          {
            fr: "peu",
            ipa: "/pø/",
            en: "little / not much",
            note: "Peu is a smaller amount than un peu and can sound more formal in positive statements.",
            examples: [
              { fr: "Il parle peu français.", en: "He speaks little French." },
              { fr: "Il a peu parlé français hier.", en: "He spoke little French yesterday." },
              { fr: "Il ne parle presque pas français.", en: "He hardly speaks French." }
            ]
          }
        ]
      },
      {
        title: "Quantity before a noun: use de / d’",
        note: "重点：数量词 + de / d’ + 无冠词名词. For unspecified quantities, the noun follows de directly, without an article: du pain → beaucoup de pain / moins de pain; des livres → beaucoup de livres / moins de livres. Peu, trop, and assez follow the same pattern. They replace du, de la, de l’, and ordinary plural des. Keep des when it means de + les for a specific known group: beaucoup des livres que tu m’as prêtés.",
        forms: [
          {
            fr: "beaucoup de",
            speech: "beaucoup",
            ipa: "/boku də/",
            en: "a lot of / many",
            note: "Use with countable and uncountable nouns. The plural article changes: des livres → beaucoup de livres, never beaucoup des livres for “many books.”",
            examples: [
              { fr: "J’ai beaucoup de livres.", en: "I have many books." },
              { fr: "J’ai acheté beaucoup de livres.", en: "I bought many books." },
              { fr: "Je n’ai pas beaucoup de livres.", en: "I do not have many books." }
            ]
          },
          {
            fr: "un peu de",
            speech: "un peu",
            ipa: "/œ̃ pø də/",
            en: "a little / some",
            note: "Use mainly with uncountable or mass nouns: un peu de lait, de temps, d’argent. It still uses de before a plural noun; for a few countable items, quelques livres is often more natural.",
            examples: [
              { fr: "Je bois un peu de lait.", en: "I drink a little milk." },
              { fr: "J’ai bu un peu de lait.", en: "I drank a little milk." },
              { fr: "Il reste un peu de confiture.", en: "There is a little jam left." }
            ]
          },
          {
            fr: "peu de",
            speech: "peu",
            ipa: "/pø də/",
            en: "little / few",
            note: "Works with countable and uncountable nouns. The plural article changes: des livres → peu de livres.",
            examples: [
              { fr: "Nous avons peu de temps.", en: "We have little time." },
              { fr: "Nous avons peu de livres.", en: "We have few books." },
              { fr: "Nous n’avons presque pas de temps.", en: "We have almost no time." }
            ]
          }
        ]
      }
    ];

    const adverbComparativeRows = [
      {
        fr: "plus + adverbe + que",
        meaning: "更…… / more … than",
        type: "Supériorité",
        note: "Put plus before the adverb to compare speed, frequency, or another degree. The adverb stays invariable: plus vite, plus souvent, plus rapidement.",
        examples: [
          { fr: "Elle court plus vite que moi.", en: "She runs faster than me." },
          { fr: "Nous venons plus souvent qu’avant.", en: "We come more often than before." }
        ]
      },
      {
        fr: "moins + adverbe + que",
        meaning: "不如…… / less … than",
        type: "Infériorité",
        note: "Use moins before the adverb for a lower degree: moins vite means less fast / more slowly; moins souvent means less often.",
        examples: [
          { fr: "Il court moins vite que toi.", en: "He runs less fast than you." },
          { fr: "Je voyage moins souvent qu’elle.", en: "I travel less often than she does." }
        ]
      },
      {
        fr: "aussi + adverbe + que",
        meaning: "和……一样…… / as … as",
        type: "Égalité",
        note: "Use aussi directly before the adverb: aussi vite, aussi souvent, aussi bien. Do not replace it with autant in this pattern: autant vite is incorrect.",
        examples: [
          { fr: "Elle court aussi vite que moi.", en: "She runs as fast as me." },
          { fr: "Nous venons aussi souvent que vous.", en: "We come as often as you do." }
        ]
      }
    ];

    const adverbIrregularComparativeRows = [
      {
        fr: "bien → mieux",
        meaning: "好 → 更好 / well → better",
        type: "Irregular comparative · /bjɛ̃/ → /mjø/",
        note: "Use mieux que for better, not plus bien or plus mieux. For equality or a lower degree, keep aussi bien que / moins bien que. Mieux does not agree. The superlative is le mieux, even with a feminine or plural subject; compare adjective bon → meilleur.",
        examples: [
          { fr: "Elle chante mieux que moi.", en: "She sings better than me." },
          { fr: "Il chante aussi bien que toi.", en: "He sings as well as you." },
          { fr: "Je chante moins bien qu’elle.", en: "I sing less well than she does." }
        ]
      },
      {
        fr: "beaucoup → plus",
        meaning: "多 → 更多 / a lot → more",
        type: "Quantity comparative · /boku/ → /plys/ in these examples",
        note: "For a larger amount, replace beaucoup with plus; do not say plus beaucoup. Beaucoup de becomes plus de / plus d’ before a noun. Beaucoup plus is valid: it means much more, with beaucoup strengthening plus. Le plus means the most.",
        examples: [
          { subject: "More action", fr: "Je travaille plus que toi.", en: "I work more than you." },
          { subject: "More + noun", fr: "J’ai plus de livres que toi.", en: "I have more books than you." },
          { subject: "Much more", fr: "Je travaille beaucoup plus qu’avant.", en: "I work much more than before." }
        ]
      },
      {
        fr: "peu → moins",
        meaning: "少 → 更少 / little → less",
        type: "Quantity comparative · /pø/ → /mwɛ̃/",
        note: "For a smaller amount, use moins; peu de becomes moins de / moins d’. Le moins means the least / fewest. Use autant for equal amounts in general. Aussi peu que / aussi peu de … que is also valid when emphasizing how little or how few there are: as little / as few as.",
        examples: [
          { fr: "Je dors moins qu’avant.", en: "I sleep less than before." },
          { fr: "J’ai moins de livres que toi.", en: "I have fewer books than you." },
          { fr: "Il dort aussi peu que moi.", en: "He sleeps as little as I do." }
        ]
      }
    ];

    const adverbQuantityComparativeRows = [
      {
        fr: "verbe + plus / moins / autant + que",
        meaning: "做得更多 / 更少 / 一样多",
        type: "Compare how much an action happens",
        note: "The quantity word follows the conjugated verb. Autant que means as much as here; aussi alone usually means also. In a compound tense, the quantity word normally follows the auxiliary: j’ai autant travaillé que toi.",
        examples: [
          { subject: "More", fr: "Je travaille plus que toi.", en: "I work more than you." },
          { subject: "Less", fr: "Je travaille moins que toi.", en: "I work less than you." },
          { subject: "As much", fr: "Je travaille autant que toi.", en: "I work as much as you." }
        ]
      },
      {
        fr: "plus / moins / autant de + nom + que",
        meaning: "更多 / 更少 / 一样多的……",
        type: "Compare quantities of things",
        note: "<strong>beaucoup de / moins de + 无冠词名词</strong>: for an unspecified quantity, put the noun directly after de / d’, with no article. The same applies to plus de / autant de: plus de temps, moins de livres, autant de livres. Before a vowel, use d’: autant d’eau. Do not add du, de la, de l’, or des. A specific subset can retain the definite article: beaucoup des livres que tu m’as prêtés (de + les).",
        examples: [
          { subject: "More", fr: "J’ai plus de temps que toi.", en: "I have more time than you." },
          { subject: "Less", fr: "J’ai moins de temps que toi.", en: "I have less time than you." },
          { subject: "As much", fr: "J’ai autant de temps que toi.", en: "I have as much time as you." },
          { subject: "As many", fr: "J’ai autant de livres que toi.", en: "I have as many books as you." }
        ]
      }
    ];

    const adverbPlusPronunciationRows = [
      {
        fr: "plus de temps",
        ipa: "/plys də tɑ̃/",
        en: "more time · final s pronounced",
        note: "Affirmative quantity: pronounce /plys/ in these practice examples, including plus que and plus at the end of a phrase. Plus de + noun commonly has /plys/; some speakers also use /ply/. Before a number, plus de often has /ply/: plus de deux heures.",
        examples: [
          { label: "More + noun · pronounced s", fr: "J’ai plus de temps que toi.", en: "I have more time than you." },
          { label: "More action · pronounced s", fr: "Elle travaille plus que moi.", en: "She works more than me." },
          { label: "At the end · pronounced s", fr: "J’en veux encore plus.", en: "I want even more of it." }
        ]
      },
      {
        fr: "plus vite",
        ipa: "/ply vit/",
        en: "faster · silent s",
        note: "Before an adjective or adverb starting with a consonant sound or aspirated h, comparative plus normally has no audible s: plus vite, plus souvent, plus grand.",
        examples: [
          { label: "Adverb + consonant · silent s", fr: "Elle parle plus vite que moi.", en: "She speaks faster than me." },
          { label: "Frequency · silent s", fr: "Il vient plus souvent.", en: "He comes more often." }
        ]
      },
      {
        fr: "plus efficacement",
        ipa: "/plyz e.fi.kas.mɑ̃/",
        en: "more efficiently · liaison z",
        note: "Before an adjective or adverb starting with a vowel sound or mute h, link the final s as /z/: plus efficacement, plus agréablement, plus heureux.",
        examples: [
          { label: "Adverb + vowel · liaison z", fr: "Elle travaille plus efficacement que moi.", en: "She works more efficiently than me." }
        ]
      },
      {
        fr: "ne…plus",
        speech: "Je n’en veux plus.",
        ipa: "/ply/",
        en: "no longer / not anymore",
        note: "This is negation. Before a consonant or at the end of the sentence, the s is silent. Compare the final /ply/ here with /plys/ in J’en veux encore plus. In negative speech, liaison /z/ can occur before a vowel: je n’ai plus envie.",
        examples: [
          { label: "Not anymore · silent s", fr: "Je n’en veux plus.", en: "I do not want any more of it." },
          { label: "No time left · silent s", fr: "Je n’ai plus de temps.", en: "I do not have any time left." }
        ]
      }
    ];

    const modifierComparisonRows = [
      {
        fr: "bon",
        type: "adjective",
        meaning: "good / tasty / useful",
        note: "Bon describes a noun, so it agrees: bon, bonne, bons, bonnes.",
        examples: [
          { subject: "je", fr: "Je choisis un bon restaurant.", en: "I choose a good restaurant." },
          { subject: "tu", fr: "Tu as une bonne idée.", en: "You have a good idea." },
          { subject: "nous", fr: "Nous avons de bons amis.", en: "We have good friends." }
        ]
      },
      {
        fr: "bien",
        type: "adverb",
        meaning: "well / fine / good as a judgment",
        note: "Bien usually describes a verb, a whole situation, or how someone feels. It does not agree.",
        examples: [
          { subject: "on", fr: "On travaille bien ensemble.", en: "We work well together." },
          { subject: "vous", fr: "Vous comprenez bien la règle.", en: "You understand the rule well." },
          { subject: "ils", fr: "Ils dorment bien.", en: "They sleep well." }
        ]
      },
      {
        fr: "beau",
        type: "adjective",
        meaning: "beautiful / nice-looking / nice weather",
        note: "Beau describes appearance or pleasant weather, so it agrees: beau, bel, belle, beaux, belles.",
        examples: [
          { subject: "il", fr: "Il fait beau aujourd’hui.", en: "The weather is nice today." },
          { subject: "elle", fr: "Elle porte une belle robe.", en: "She is wearing a beautiful dress." },
          { subject: "elles", fr: "Elles prennent de belles photos.", en: "They take beautiful photos." }
        ]
      }
    ];

    const yAdverbialPronounRows = [
      {
        title: "Y with aller",
        pattern: "y + conjugated aller",
        note: "Use y before the conjugated verb: je vais à Paris → j’y vais. The place is already understood.",
        examples: [
          {
            label: "je vais",
            meaning: "I’m going there tomorrow.",
            statement: { fr: "J’y vais demain.", en: "I’m going there tomorrow." },
            negative: { fr: "Je n’y vais pas demain.", en: "I’m not going there tomorrow." },
            question: { fr: "Est-ce que j’y vais demain ?", en: "Am I going there tomorrow?" }
          },
          {
            label: "tu vas",
            meaning: "You’re going there tonight.",
            statement: { fr: "Tu y vas ce soir.", en: "You’re going there tonight." },
            negative: { fr: "Tu n’y vas pas ce soir.", en: "You’re not going there tonight." },
            question: { fr: "Y vas-tu ce soir ?", en: "Are you going there tonight?" }
          },
          {
            label: "il va",
            meaning: "He goes there by bus.",
            statement: { fr: "Il y va en bus.", en: "He goes there by bus." },
            negative: { fr: "Il n’y va pas en bus.", en: "He does not go there by bus." },
            question: { fr: "Y va-t-il en bus ?", en: "Does he go there by bus?" }
          },
          {
            label: "nous allons",
            meaning: "We’re going there together.",
            statement: { fr: "Nous y allons ensemble.", en: "We’re going there together." },
            negative: { fr: "Nous n’y allons pas ensemble.", en: "We’re not going there together." },
            question: { fr: "Y allons-nous ensemble ?", en: "Are we going there together?" }
          },
          {
            label: "vous allez",
            meaning: "You go there often.",
            statement: { fr: "Vous y allez souvent.", en: "You go there often." },
            negative: { fr: "Vous n’y allez pas souvent.", en: "You do not go there often." },
            question: { fr: "Y allez-vous souvent ?", en: "Do you go there often?" }
          },
          {
            label: "elles vont",
            meaning: "They’re going there on Saturday.",
            statement: { fr: "Elles y vont samedi.", en: "They’re going there on Saturday." },
            negative: { fr: "Elles n’y vont pas samedi.", en: "They’re not going there on Saturday." },
            question: { fr: "Y vont-elles samedi ?", en: "Are they going there on Saturday?" }
          }
        ]
      },
      {
        title: "Y in passé composé",
        pattern: "y + auxiliary + past participle",
        note: "In compound tenses, y goes before the auxiliary: je suis allé au marché → j’y suis allé; tu as pensé à ça → tu y as pensé.",
        examples: [
          {
            label: "être + allé",
            meaning: "She went there yesterday.",
            statement: { fr: "Elle y est allée hier.", en: "She went there yesterday." },
            negative: { fr: "Elle n’y est pas allée hier.", en: "She did not go there yesterday." },
            question: { fr: "Y est-elle allée hier ?", en: "Did she go there yesterday?" }
          },
          {
            label: "avoir + pensé",
            meaning: "You thought about it.",
            statement: { fr: "Tu y as pensé.", en: "You thought about it." },
            negative: { fr: "Tu n’y as pas pensé.", en: "You did not think about it." },
            question: { fr: "Y as-tu pensé ?", en: "Did you think about it?" }
          },
          {
            label: "avoir + répondu",
            meaning: "He answered it.",
            statement: { fr: "Il y a répondu.", en: "He answered it." },
            negative: { fr: "Il n’y a pas répondu.", en: "He did not answer it." },
            question: { fr: "Y a-t-il répondu ?", en: "Did he answer it?" }
          },
          {
            label: "avoir + réfléchi",
            meaning: "They thought it over.",
            statement: { fr: "Elles y ont réfléchi.", en: "They thought it over." },
            negative: { fr: "Elles n’y ont pas réfléchi.", en: "They did not think it over." },
            question: { fr: "Y ont-elles réfléchi ?", en: "Did they think it over?" }
          },
          {
            label: "être + resté",
            meaning: "We stayed there.",
            statement: { fr: "Nous y sommes restés.", en: "We stayed there." },
            negative: { fr: "Nous n’y sommes pas restés.", en: "We did not stay there." },
            question: { fr: "Y sommes-nous restés ?", en: "Did we stay there?" }
          }
        ]
      },
      {
        title: "Y in imperative",
        pattern: "affirmative: verb-y; negative: n’y + verb + pas",
        note: "In affirmative commands, y comes after the verb with a hyphen: vas-y, allons-y, allez-y. In negative commands, y returns before the verb: n’y va pas.",
        labels: {
          statement: "Affirmative command",
          negative: "Negative command",
          question: "Question / request"
        },
        examples: [
          {
            label: "tu: aller",
            meaning: "Go there.",
            statement: { fr: "Vas-y maintenant.", en: "Go there now." },
            negative: { fr: "N’y va pas maintenant.", en: "Don’t go there now." },
            question: { fr: "Peux-tu y aller maintenant ?", en: "Can you go there now?" }
          },
          {
            label: "nous: aller",
            meaning: "Let’s go there.",
            statement: { fr: "Allons-y ensemble.", en: "Let’s go there together." },
            negative: { fr: "N’y allons pas ensemble.", en: "Let’s not go there together." },
            question: { fr: "Est-ce qu’on y va ensemble ?", en: "Are we going there together?" }
          },
          {
            label: "vous: aller",
            meaning: "Go there.",
            statement: { fr: "Allez-y, s’il vous plaît.", en: "Go there, please." },
            negative: { fr: "N’y allez pas, s’il vous plaît.", en: "Do not go there, please." },
            question: { fr: "Pouvez-vous y aller, s’il vous plaît ?", en: "Can you go there, please?" }
          },
          {
            label: "tu: penser à",
            meaning: "Think about it.",
            statement: { fr: "Penses-y ce soir.", en: "Think about it tonight." },
            negative: { fr: "N’y pense pas ce soir.", en: "Don’t think about it tonight." },
            question: { fr: "Peux-tu y penser ce soir ?", en: "Can you think about it tonight?" }
          },
          {
            label: "vous: répondre à",
            meaning: "Answer it.",
            statement: { fr: "Répondez-y avant midi.", en: "Answer it before noon." },
            negative: { fr: "N’y répondez pas avant midi.", en: "Do not answer it before noon." },
            question: { fr: "Pouvez-vous y répondre avant midi ?", en: "Can you answer it before noon?" }
          }
        ]
      }
    ];

    const enAdverbialPronounRows = [
      {
        title: "En with de + a thing or idea",
        pattern: "en + conjugated verb",
        note: "En replaces <strong>de + a thing, idea, or place of origin</strong>: tu parles de ce livre → tu en parles; tu reviens de Paris → tu en reviens. For a person, a tonic pronoun is the clearest beginner default: je parle de Marie → je parle d’elle. Personal en can occur, so treat this as a strong learning default rather than an absolute ban.",
        examples: [
          {
            label: "tu parles de ce livre",
            meaning: "You often talk about it.",
            statement: { fr: "Tu en parles souvent.", en: "You often talk about it." },
            negative: { fr: "Tu n’en parles pas souvent.", en: "You do not often talk about it." },
            question: { fr: "En parles-tu souvent ?", en: "Do you often talk about it?" }
          },
          {
            label: "elle a besoin de sucre",
            meaning: "She needs some.",
            statement: { fr: "Elle en a besoin.", en: "She needs some." },
            negative: { fr: "Elle n’en a pas besoin.", en: "She does not need any." },
            question: { fr: "En a-t-elle besoin ?", en: "Does she need any?" }
          }
        ]
      },
      {
        title: "En with some or a quantity",
        pattern: "en + verb (+ quantity)",
        note: "En replaces a partitive or indefinite noun phrase: tu veux du pain → tu en veux. When a quantity remains, put it after the verb: vous avez trois pommes → vous en avez trois.",
        examples: [
          {
            label: "tu veux du pain",
            meaning: "You want some.",
            statement: { fr: "Tu en veux.", en: "You want some." },
            negative: { fr: "Tu n’en veux pas.", en: "You do not want any." },
            question: { fr: "En veux-tu ?", en: "Do you want some?" }
          },
          {
            label: "vous avez des pommes",
            meaning: "You have three of them.",
            statement: { fr: "Vous en avez trois.", en: "You have three of them." },
            negative: { fr: "Vous n’en avez pas trois.", en: "You do not have three of them." },
            question: { fr: "En avez-vous trois ?", en: "Do you have three of them?" }
          }
        ]
      },
      {
        title: "En with il y a",
        pattern: "il y en a (+ quantity)",
        note: "<strong>Il y en a</strong> means “there is/are some.” When <strong>y</strong> and <strong>en</strong> occur together, the order is always <strong>y + en</strong>: il y en a. Keep a quantity after <strong>a</strong>: il y en a trois.",
        examples: [
          {
            label: "il y a des croissants",
            meaning: "There are some.",
            statement: { fr: "Il y en a.", en: "There are some." },
            negative: { fr: "Il n’y en a pas.", en: "There are not any." },
            question: { fr: "Y en a-t-il ?", en: "Are there any?" }
          },
          {
            label: "il y a trois places",
            meaning: "There are three.",
            statement: { fr: "Il y en a trois.", en: "There are three." },
            negative: { fr: "Il n’y en a pas trois.", en: "There are not three." },
            question: { fr: "Y en a-t-il trois ?", en: "Are there three?" }
          }
        ]
      },
      {
        title: "En with an infinitive",
        pattern: "conjugated verb + en + infinitive",
        note: "When en belongs to an infinitive, it goes immediately before that infinitive: vous allez acheter du pain → vous allez en acheter. It does not go before the first conjugated verb.",
        examples: [
          {
            label: "vous allez acheter du pain",
            meaning: "You are going to buy some.",
            statement: { fr: "Vous allez en acheter.", en: "You are going to buy some." },
            negative: { fr: "Vous n’allez pas en acheter.", en: "You are not going to buy any." },
            question: { fr: "Allez-vous en acheter ?", en: "Are you going to buy any?" }
          },
          {
            label: "il faut acheter du lait",
            meaning: "We need to buy some.",
            statement: { fr: "Il faut en acheter.", en: "We need to buy some." },
            negative: { fr: "Il ne faut pas en acheter.", en: "We must not buy any." },
            question: { fr: "Faut-il en acheter ?", en: "Do we need to buy any?" }
          }
        ]
      },
      {
        title: "En in passé composé",
        pattern: "en + auxiliary + past participle",
        note: "In compound tenses, en goes before the auxiliary: elles ont acheté des fleurs → elles en ont acheté. The past participle normally stays unchanged with en: <strong>Des fleurs, elles en ont acheté</strong>. A quantity still comes after the past participle: elles en ont acheté trois.",
        examples: [
          {
            label: "elles ont acheté des fleurs",
            meaning: "They bought some.",
            statement: { fr: "Elles en ont acheté.", en: "They bought some." },
            negative: { fr: "Elles n’en ont pas acheté.", en: "They did not buy any." },
            question: { fr: "En ont-elles acheté ?", en: "Did they buy any?" }
          },
          {
            label: "nous avons pris des photos",
            meaning: "We took many of them.",
            statement: { fr: "Nous en avons pris beaucoup.", en: "We took many of them." },
            negative: { fr: "Nous n’en avons pas pris beaucoup.", en: "We did not take many of them." },
            question: { fr: "En avons-nous pris beaucoup ?", en: "Did we take many of them?" }
          }
        ]
      },
      {
        title: "En in imperative",
        pattern: "affirmative: verb-en; negative: n’en + verb + pas",
        note: "In an affirmative command, en follows the verb with a hyphen: prends-en. In a negative command, it returns before the verb: n’en prends pas.",
        labels: {
          statement: "Affirmative command",
          negative: "Negative command",
          question: "Question / request"
        },
        examples: [
          {
            label: "tu: prendre des biscuits",
            meaning: "Take two.",
            statement: { fr: "Prends-en deux.", en: "Take two." },
            negative: { fr: "N’en prends pas.", en: "Do not take any." },
            question: { fr: "Veux-tu en prendre deux ?", en: "Do you want to take two?" }
          },
          {
            label: "vous: acheter des billets",
            meaning: "Buy two.",
            statement: { fr: "Achetez-en deux.", en: "Buy two." },
            negative: { fr: "N’en achetez pas.", en: "Do not buy any." },
            question: { fr: "Voulez-vous en acheter deux ?", en: "Do you want to buy two?" }
          }
        ]
      }
    ];

    const caPronounRows = [
      {
        title: "Ça as a subject",
        pattern: "ça + verb",
        note: "Use ça for a nonhuman thing, idea, or situation as the subject of a sentence. It is informal and everyday; <strong>cela</strong> is more formal. Ça can point to people in dismissive speech, but do not use that as your neutral beginner pattern.",
        examples: [
          {
            label: "ça marche",
            meaning: "It works.",
            statement: { fr: "Ça marche bien.", en: "It works well." },
            negative: { fr: "Ça ne marche pas.", en: "It does not work." },
            question: { fr: "Est-ce que ça marche ?", en: "Does it work?" }
          },
          {
            label: "ça te plaît",
            meaning: "You like it.",
            statement: { fr: "Ça te plaît.", en: "You like it." },
            negative: { fr: "Ça ne te plaît pas.", en: "You do not like it." },
            question: { fr: "Est-ce que ça te plaît ?", en: "Do you like it?" }
          }
        ]
      },
      {
        title: "Ça as a direct object",
        pattern: "verb + ça",
        note: "Put ça after the verb when you want to say “that / it” explicitly. This is especially common in spoken French.",
        examples: [
          {
            label: "tu comprends ça",
            meaning: "You understand that.",
            statement: { fr: "Tu comprends ça.", en: "You understand that." },
            negative: { fr: "Tu ne comprends pas ça.", en: "You do not understand that." },
            question: { fr: "Est-ce que tu comprends ça ?", en: "Do you understand that?" }
          },
          {
            label: "elle veut ça",
            meaning: "She wants that.",
            statement: { fr: "Elle veut ça.", en: "She wants that." },
            negative: { fr: "Elle ne veut pas ça.", en: "She does not want that." },
            question: { fr: "Est-ce qu’elle veut ça ?", en: "Does she want that?" }
          }
        ]
      },
      {
        title: "À ça / de ça: compare y and en",
        pattern: "à ça ↔ y; de ça ↔ en",
        note: "Use à ça or de ça when you want to name the thing or idea explicitly. <strong>Y</strong> and <strong>en</strong> can replace the same phrase: tu penses à ça → tu y penses; vous parlez de ça → vous en parlez.",
        examples: [
          {
            label: "tu penses à ça",
            meaning: "You think about that.",
            statement: { fr: "Tu penses à ça.", en: "You think about that." },
            negative: { fr: "Tu ne penses pas à ça.", en: "You do not think about that." },
            question: { fr: "Est-ce que tu penses à ça ?", en: "Do you think about that?" }
          },
          {
            label: "vous parlez de ça",
            meaning: "You talk about that.",
            statement: { fr: "Vous parlez de ça.", en: "You talk about that." },
            negative: { fr: "Vous ne parlez pas de ça.", en: "You do not talk about that." },
            question: { fr: "Est-ce que vous parlez de ça ?", en: "Do you talk about that?" }
          }
        ]
      },
      {
        title: "C’est ça",
        pattern: "c’est + ça",
        note: "Use <strong>c’est ça</strong> for “that’s it / exactly.” With être, French uses <strong>ce / c’</strong>: c’est ça, not ça est.",
        examples: [
          {
            label: "c’est ça",
            meaning: "That’s it / exactly.",
            statement: { fr: "C’est ça.", en: "That’s it / Exactly." },
            negative: { fr: "Ce n’est pas ça.", en: "That is not it." },
            question: { fr: "Est-ce que c’est ça ?", en: "Is that it?" }
          }
        ]
      }
    ];

    const toutAdverbRows = [
      {
        family: "Tout as an adverb",
        note: "Tout modifies an adjective here. Masculine forms always use <strong>tout</strong>. Feminine forms agree only before a consonant or aspirated h; before a vowel or mute h, they stay <strong>tout</strong>.",
        forms: [
          {
            fr: "tout",
            ipa: "/tu/",
            gender: "Masculine",
            number: "Singular",
            label: "Invariable before any masculine adjective",
            examples: [
              { fr: "Il est tout content.", en: "He is very happy." },
              { fr: "Le sol est tout mouillé.", en: "The floor is completely wet." }
            ]
          },
          {
            words: [
              { fr: "toute", ipa: "/tut/" },
              { fr: "tout", ipa: "/tu/" }
            ],
            gender: "Feminine",
            number: "Singular",
            label: "Consonant / aspirated h: toute. Vowel / mute h: tout.",
            examples: [
              { fr: "Elle est toute contente.", en: "She is very happy." },
              { fr: "Elle est toute honteuse.", en: "She is completely ashamed." },
              { fr: "Elle est tout étonnée.", en: "She is completely surprised." }
            ]
          },
          {
            fr: "tout",
            ipa: "/tu/",
            gender: "Masculine",
            number: "Plural",
            label: "Invariable before any masculine adjective",
            examples: [
              { fr: "Ils sont tout surpris.", en: "They are completely surprised." }
            ]
          },
          {
            words: [
              { fr: "toutes", ipa: "/tut/" },
              { fr: "tout", ipa: "/tu/" }
            ],
            gender: "Feminine",
            number: "Plural",
            label: "Consonant / aspirated h: toutes. Vowel / mute h: tout.",
            examples: [
              { fr: "Elles sont toutes petites.", en: "They are very small." },
              { fr: "Elles sont tout heureuses.", en: "They are very happy." }
            ]
          }
        ]
      }
    ];

    const toutAdverbPhraseRows = [
      {
        fr: "Fixed adverbial phrases",
        type: "Learn each as a complete chunk",
        meaning: "completely / right away / very quietly",
        note: "These expressions are adverbial uses of tout, not gender-and-number agreement patterns.",
        examples: [
          { fr: "C’est tout à fait normal.", en: "That is completely normal." },
          { fr: "Je reviens tout de suite.", en: "I will be right back." },
          { fr: "Il parle tout bas.", en: "He speaks very quietly." }
        ]
      }
    ];

    const toutFormRows = [
      {
        family: "Tout before a noun",
        note: "Singular forms mean whole / entire; plural forms mean all, or every with repeated time units. Agreement follows the noun’s gender and number.",
        forms: [
          {
            fr: "tout",
            ipa: "/tu/",
            gender: "Masculine",
            number: "Singular",
            label: "Masculine singular — whole / entire",
            examples: [
              { fr: "tout le gâteau", en: "the whole cake" },
              { fr: "tout le temps", en: "all the time" },
              { fr: "tout le monde", en: "everyone / all the world" }
            ]
          },
          {
            fr: "toute",
            ipa: "/tut/",
            gender: "Feminine",
            number: "Singular",
            label: "Feminine singular — whole / entire",
            examples: [
              { fr: "toute la journée", en: "all day / the whole day (everyday choice)" },
              { fr: "toute la famille", en: "the whole family" }
            ]
          },
          {
            fr: "tous",
            ipa: "/tu/; /tuz/ before a vowel",
            gender: "Masculine",
            number: "Plural",
            label: "Masculine plural — all / every",
            examples: [
              { fr: "tous les jours", en: "every day" },
              { fr: "tous mes amis", en: "all my friends" }
            ]
          },
          {
            fr: "toutes",
            ipa: "/tut/; /tutz/ before a vowel",
            gender: "Feminine",
            number: "Plural",
            label: "Feminine plural — all / every",
            examples: [
              { fr: "toutes les semaines", en: "every week" },
              { fr: "toutes mes questions", en: "all my questions" }
            ]
          }
        ]
      }
    ];

    const toutPronounRows = [
      {
        family: "Tout as an indefinite pronoun",
        note: "The singular pronoun is neutral: <strong>tout</strong> = “everything.” There is no standalone feminine singular pronoun <strong>*toute</strong>. In the plural, <strong>tous</strong> is masculine or mixed, and <strong>toutes</strong> is feminine.",
        genders: ["Neutral / masculine", "Feminine"],
        forms: [
          {
            fr: "tout",
            ipa: "/tu/",
            gender: "Neutral / masculine",
            number: "Singular",
            label: "Neutral singular — everything / all of it",
            examples: [
              { label: "Subject · present", fr: "Tout va bien.", en: "Everything is going well." },
              { label: "Object · present", fr: "Je comprends tout.", en: "I understand everything." },
              { label: "Object · passé composé", fr: "J’ai tout compris.", en: "I understood everything." },
              { label: "Before an infinitive", fr: "Je vais tout expliquer.", en: "I am going to explain everything." },
              { label: "Predicative", fr: "C’est tout.", en: "That’s all." }
            ]
          },
          {
            gender: "Feminine",
            number: "Singular",
            unavailable: "No standalone feminine singular form",
            note: "Use neutral <strong>tout</strong> for “everything,” not <strong>*toute</strong>."
          },
          {
            fr: "tous",
            ipa: "/tus/",
            gender: "Neutral / masculine",
            number: "Plural",
            label: "Masculine or mixed plural — all of them",
            examples: [
              { label: "Subject", fr: "Tous sont prêts.", en: "All of them are ready." },
              { label: "Apposition · present", fr: "Ils sont tous prêts.", en: "They are all ready." },
              { label: "Apposition · passé composé", fr: "Ils sont tous arrivés.", en: "They have all arrived." },
              { label: "With verb + infinitive", fr: "Nous voulons tous partir.", en: "We all want to leave." },
              { label: "Object", fr: "Je les ai tous vus.", en: "I saw all of them." }
            ]
          },
          {
            fr: "toutes",
            ipa: "/tut/",
            gender: "Feminine",
            number: "Plural",
            label: "Feminine plural — all of them",
            examples: [
              { label: "Subject", fr: "Toutes sont prêtes.", en: "All of them are ready." },
              { label: "Apposition · present", fr: "Elles sont toutes prêtes.", en: "They are all ready." },
              { label: "Apposition · passé composé", fr: "Elles sont toutes arrivées.", en: "They have all arrived." },
              { label: "With verb + infinitive", fr: "Elles veulent toutes venir.", en: "They all want to come." },
              { label: "Object", fr: "Je les ai toutes vues.", en: "I saw all of them." }
            ]
          }
        ]
      }
    ];
