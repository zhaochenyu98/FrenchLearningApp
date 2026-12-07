(function registerConjunctionData(global) {
  "use strict";

  const FR = global.FR = global.FR || {};
  FR.data = FR.data || {};

  const quickNotes = [
    {
      title: "que",
      english: "that",
      summary: "Introduces the content of a thought, statement, belief, or fact.",
      summaryZh: "引出想法、话语或已知事实的具体内容。",
      example: "Je sais que tu es là."
    },
    {
      title: "si",
      english: "if / whether",
      summary: "Introduces a condition or an indirect yes-or-no question.",
      summaryZh: "可以引出条件，也可以在间接疑问句中表示“是否”。",
      example: "Je ne sais pas s’il vient."
    },
    {
      title: "parce que",
      english: "because",
      summary: "Introduces the reason or cause for something.",
      summaryZh: "交代原因，可以直接回答 pourquoi。",
      example: "Je reste parce qu’il pleut."
    },
    {
      title: "quand",
      english: "when",
      summary: "Introduces the time when another action happens.",
      summaryZh: "交代另一件事在什么时候发生。",
      example: "Je partirai quand tu arriveras."
    }
  ];

  const causeExpressions = [
    {
      id: "grace-a",
      term: "grâce à",
      ipa: "/ɡʁɑs a/",
      english: "thanks to · 多亏 / 幸亏",
      role: "Favourable cause",
      description: "Usually presents a cause that leads to a positive result. Follow it with a noun phrase or a stressed pronoun such as toi or lui. Contract à + le to au and à + les to aux: grâce au professeur, grâce aux amis.",
      descriptionZh: "常指带来好结果的原因。后接名词短语或重读代词，遇 le / les 时缩合为 au / aux。",
      pattern: "Grâce à + noun phrase / stressed pronoun; grâce au / aux + noun.",
      examples: [
        { fr: "Grâce à ton aide, j’ai réussi cet examen.", en: "Thanks to your help, I passed this exam." },
        { fr: "Grâce à toi, nous sommes arrivés à l’heure.", en: "Thanks to you, we arrived on time." }
      ]
    },
    {
      id: "a-cause-de",
      term: "à cause de",
      ipa: "/a koz də/",
      english: "because of · 由于 / 因为",
      role: "Unfavourable or neutral cause",
      description: "Often presents a cause of an unwanted result, though neutral uses also occur. Follow it with a noun phrase or a stressed pronoun. Use d’ before a vowel sound or mute h, du for de + le, and des for de + les: à cause d’un problème, à cause du bruit, à cause de lui.",
      descriptionZh: "多用来说明不利或中性的原因，后接名词短语或重读代词。注意 d’、du、des 的形式。",
      pattern: "À cause de / d’ + noun phrase / stressed pronoun; à cause du / des + noun.",
      examples: [
        { fr: "Nous sommes en retard à cause de la circulation.", en: "We are late because of the traffic." },
        { fr: "Le match a été annulé à cause du mauvais temps.", en: "The match was cancelled because of bad weather." }
      ]
    },
    {
      id: "comme",
      term: "comme",
      ipa: "/kɔm/",
      english: "as / since · 由于 / 因为",
      role: "Background cause first",
      description: "In its causal use, comme normally introduces a clause at the beginning of the sentence, presenting the reason as background before the result. In other contexts, comme can mean “like” or “as.”",
      descriptionZh: "表原因时多放句首，先给出背景，再说结果。后面接有主语和变位动词的从句。",
      pattern: "Comme + subject + conjugated verb, result clause.",
      examples: [
        { fr: "Comme il pleut, nous restons à la maison.", en: "As it is raining, we are staying home." },
        { fr: "Comme le magasin est fermé, nous reviendrons demain.", en: "As the shop is closed, we will come back tomorrow." }
      ]
    },
    {
      id: "car",
      term: "car",
      ipa: "/kaʁ/",
      english: "for / because · 因为 / 这是因为",
      role: "Explanation or justification",
      description: "Adds an explanation or justification after a statement. More common in writing or formal speech than parce que. Usually follows a comma; use parce que for a direct answer to Pourquoi ?",
      descriptionZh: "在一个陈述后补充理由，常见于书面语或较正式的表达。直接回答 pourquoi 时通常用 parce que。",
      pattern: "Statement, car + subject + conjugated verb.",
      examples: [
        { fr: "Je prends un parapluie, car il pleut.", en: "I am taking an umbrella because it is raining." },
        { fr: "Nous devons partir, car le dernier bus arrive bientôt.", en: "We have to leave because the last bus is coming soon." }
      ]
    },
    {
      id: "parce-que",
      term: "parce que",
      ipa: "/paʁs kə/",
      english: "because · 因为",
      role: "Neutral reason / answer to why",
      description: "Introduces a reason, often new information, and directly answers Pourquoi ? Common in both speech and writing. Que becomes qu’ before a vowel sound or mute h: parce qu’il, parce qu’elle.",
      descriptionZh: "说明为什么，常用来提供对方还不知道的原因。元音或哑音 h 前写 parce qu’。",
      pattern: "Result clause + parce que + subject + conjugated verb.",
      examples: [
        { fr: "Je reste à la maison parce que je suis malade.", en: "I am staying home because I am ill." },
        { fr: "Il porte un manteau parce qu’il fait froid.", en: "He is wearing a coat because it is cold." }
      ]
    },
    {
      id: "puisque",
      term: "puisque",
      ipa: "/pɥiskə/",
      english: "since / seeing that · 既然",
      role: "Known or accepted reason",
      description: "Presents a reason as already known, obvious, or accepted by the listener, then draws a conclusion or justifies an action. It can introduce the reason before or after the main clause. Write puisqu’il and puisqu’elle.",
      descriptionZh: "把原因当作双方已知、显而易见或已接受的信息，以此给出解释或结论。",
      pattern: "Puisque + subject + conjugated verb, conclusion / action; main clause + puisque + reason clause.",
      examples: [
        { fr: "Puisque tu connais la ville, montre-nous le chemin.", en: "Since you know the city, show us the way." },
        { fr: "Puisqu’il est déjà tard, nous devrions rentrer.", en: "Since it is already late, we should go home." }
      ]
    }
  ];

  const resultExpressions = [
    {
      id: "donc",
      term: "donc",
      ipa: "/dɔ̃k/",
      english: "so / therefore · 因此",
      role: "Logical result",
      description: "Introduces a logical consequence or conclusion. Common in both speech and writing.",
      descriptionZh: "从前面说过的原因或事实推出结论，口语和书面语都常用。",
      pattern: "Cause, donc + subject + conjugated verb.",
      examples: [
        { fr: "Il pleut, donc je prends un parapluie.", en: "It is raining, so I am taking an umbrella." }
      ]
    },
    {
      id: "alors",
      term: "alors",
      ipa: "/a.lɔʁ/",
      english: "so / then · 所以 / 于是",
      role: "Conversational result",
      description: "Often introduces a result in conversation. Alors can also mean “then” in a time sequence; context tells you which meaning applies.",
      descriptionZh: "口语里常引出结果，也可表示时间上的“然后”。根据上下文判断。",
      pattern: "Cause, alors + subject + conjugated verb.",
      examples: [
        { fr: "J’ai raté le bus, alors je suis venu à pied.", en: "I missed the bus, so I came on foot." }
      ]
    },
    {
      id: "cest-pourquoi",
      term: "c’est pourquoi",
      ipa: "/sɛ puʁ.kwa/",
      english: "that is why · 这就是为什么 / 因此",
      role: "Explicit result",
      description: "Refers back to a reason already stated and introduces its consequence. More formal than c’est pour ça que; do not add que after pourquoi.",
      descriptionZh: "承接前面已经说明的原因，引出结果。Pourquoi 后直接接主语和变位动词。",
      pattern: "Cause. C’est pourquoi + subject + conjugated verb.",
      examples: [
        { fr: "Le train a été annulé. C’est pourquoi nous sommes en retard.", en: "The train was cancelled. That is why we are late." }
      ]
    },
    {
      id: "cest-pour-ca-que",
      term: "c’est pour ça que",
      ipa: "/sɛ puʁ sa kə/",
      english: "that is why · 所以 / 正因如此",
      role: "Informal result",
      description: "A common spoken way to express a consequence. Keep que, which becomes qu’ before a vowel sound or mute h. C’est pour cela que is a more formal alternative.",
      descriptionZh: "口语中用来承接原因、引出结果。这里的 que 要保留，在元音或哑音 h 前写成 qu’。",
      pattern: "Cause. C’est pour ça que + subject + conjugated verb.",
      examples: [
        { fr: "Je suis malade. C’est pour ça que je reste à la maison.", en: "I am ill. That is why I am staying home." }
      ]
    },
    {
      id: "tellement-de-que",
      term: "tellement de… que",
      ipa: "/tɛl.mɑ̃ də … kə/",
      english: "so much / so many… that · 如此多……以至于",
      role: "Quantity → result",
      description: "Use tellement de + noun, then que + a complete clause to show the result of a large quantity. De becomes d’ before a vowel sound or mute h; do not add a partitive or indefinite article.",
      descriptionZh: "表达数量大到产生某个结果。Tellement de / d’ 后直接接名词，que 后接完整从句。",
      pattern: "Tellement de / d’ + noun + que + subject + conjugated verb.",
      examples: [
        { fr: "J’ai tellement de travail que je ne peux pas sortir.", en: "I have so much work that I cannot go out." },
        { fr: "Il y a tellement d’élèves que la salle est pleine.", en: "There are so many students that the room is full." }
      ]
    },
    {
      id: "si-que",
      term: "si… que",
      ipa: "/si … kə/",
      english: "so… that · 如此……以至于",
      role: "Degree → result",
      description: "Place si before an adjective or adverb and introduce the result with que + a complete clause. Here si means “so,” rather than the conditional “if.” Use tellement de for noun quantities.",
      descriptionZh: "这里的 si 表示程度，放在形容词或副词前。结果由 que 引出。名词数量则用 tellement de。",
      pattern: "Si + adjective / adverb + que + subject + conjugated verb.",
      examples: [
        { fr: "Elle est si fatiguée qu’elle s’endort tout de suite.", en: "She is so tired that she falls asleep immediately." },
        { fr: "Il parle si vite que je ne comprends pas.", en: "He speaks so fast that I do not understand." }
      ]
    },
    {
      id: "assez-pour",
      term: "assez… pour",
      ipa: "/a.se … puʁ/",
      english: "enough… to · 足够……可以",
      role: "Sufficient degree or quantity",
      description: "A sufficient degree or quantity makes an action possible. Pour is followed by an infinitive. Add de / d’ before a noun, but place assez directly before an adjective or adverb.",
      descriptionZh: "程度或数量足以做某事时，用 assez… pour + 不定式。Assez 修饰名词时要加 de / d’。",
      pattern: "Assez + adjective / adverb + pour + infinitive; assez de / d’ + noun + pour + infinitive.",
      examples: [
        { fr: "Elle est assez grande pour atteindre l’étagère.", en: "She is tall enough to reach the shelf." },
        { fr: "Nous avons assez d’argent pour acheter les billets.", en: "We have enough money to buy the tickets." }
      ]
    },
    {
      id: "trop-pour",
      term: "trop… pour",
      ipa: "/tʁo … puʁ/",
      english: "too… to · 太……而不能",
      role: "Excessive degree or quantity",
      description: "An excessive degree or quantity prevents an action or makes it unsuitable. Pour is followed by an infinitive, usually without ne… pas: the excess already explains why the action cannot happen. Use trop de / d’ before a noun.",
      descriptionZh: "程度或数量过大，导致某个动作无法进行或不合适。Pour 后接不定式。trop 修饰名词时加 de / d’。",
      pattern: "Trop + adjective / adverb + pour + infinitive; trop de / d’ + noun + pour + infinitive.",
      examples: [
        { fr: "Ce café est trop chaud pour être bu tout de suite.", en: "This coffee is too hot to be drunk immediately." },
        { fr: "J’ai trop de travail pour sortir ce soir.", en: "I have too much work to go out tonight." }
      ]
    }
  ];

  const oppositionExpressions = [
    {
      id: "malgre",
      term: "malgré",
      ipa: "/mal.ɡʁe/",
      english: "despite / in spite of · 尽管",
      role: "Preposition · Concession",
      description: "Introduces an obstacle or difficulty that does not prevent the outcome.",
      descriptionZh: "引出一个障碍或不利情况，主句所说的事仍然发生。",
      pattern: "Malgré + noun phrase.",
      examples: [
        {
          label: "An obstacle",
          fr: "Malgré la pluie, elles ont continué leur randonnée.",
          en: "Despite the rain, they continued their hike.",
          zh: "尽管下着雨，她们还是继续徒步。"
        },
        {
          label: "An unexpected outcome",
          fr: "Malgré son manque d’expérience, il a obtenu le poste.",
          en: "Despite his lack of experience, he got the job.",
          zh: "尽管缺乏经验，他还是得到了这份工作。"
        }
      ]
    },
    {
      id: "au-lieu-de",
      term: "au lieu de",
      ipa: "/o ljø də/",
      english: "instead of · 不……而……",
      role: "Prepositional phrase · Alternative",
      description: "Names the option or action that gets replaced. Write d’ before a vowel sound, du for de + le, and des for de + les.",
      descriptionZh: "引出被替代的选择或动作。元音音素前用 d’，de + le 缩合为 du，de + les 缩合为 des。",
      pattern: "Au lieu de / d’ + noun phrase or infinitive. Au lieu du / des + noun.",
      examples: [
        {
          label: "With an infinitive",
          fr: "Au lieu d’attendre le bus, nous sommes rentrés à pied.",
          en: "Instead of waiting for the bus, we walked home.",
          zh: "我们没有等公交车，而是走回了家。"
        },
        {
          label: "With a noun",
          fr: "Elle a pris le bus au lieu du train.",
          en: "She took the bus instead of the train.",
          zh: "她没坐火车，而是坐了公交车。"
        }
      ]
    },
    {
      id: "contrairement-a",
      term: "contrairement à",
      ipa: "/kɔ̃.tʁɛʁ.mɑ̃ a/",
      english: "unlike / contrary to · 与……不同 / 与……相反",
      role: "Prepositional phrase · Contrast",
      description: "Introduces the person, thing or expectation you are contrasting with the main clause. Use au for à + le and aux for à + les.",
      descriptionZh: "将主句中的人、事或结果与后面的人或事作对照。à + le 缩合为 au，à + les 缩合为 aux。",
      pattern: "Contrairement à + noun phrase or stressed pronoun. Contrairement au / aux + noun.",
      examples: [
        {
          label: "With a stressed pronoun",
          fr: "Contrairement à lui, tu préfères travailler le soir.",
          en: "Unlike him, you prefer working in the evening.",
          zh: "你和他不一样，更喜欢晚上工作。"
        },
        {
          label: "Against expectations",
          fr: "Contrairement aux prévisions, il a fait beau.",
          en: "Contrary to the forecast, the weather was nice.",
          zh: "和预报说的相反，那天天气很好。"
        }
      ]
    },
    {
      id: "mais",
      term: "mais",
      ipa: "/mɛ/",
      english: "but · 但是 / 然而",
      role: "Coordinating conjunction · Contrast",
      description: "Adds a contrasting detail or qualification. It can join two clauses or connect shorter elements with the same grammatical role.",
      descriptionZh: "补充有反差或有限制的内容，可以连接两个分句，也可以连接语法作用相同的词或短语。",
      pattern: "Clause, mais + clause. Word or phrase + mais + a parallel word or phrase.",
      examples: [
        {
          label: "Two clauses",
          fr: "Le trajet est long, mais le paysage est magnifique.",
          en: "The trip is long, but the scenery is beautiful.",
          zh: "路程很长，但沿途的风景很美。"
        },
        {
          label: "Two adverbs",
          fr: "Il parle lentement mais clairement.",
          en: "He speaks slowly but clearly.",
          zh: "他说得慢，但很清楚。"
        }
      ]
    },
    {
      id: "meme-si",
      term: "même si",
      ipa: "/mɛm si/",
      english: "even if / even though · 即使 / 尽管",
      role: "Conjunction · Concession",
      description: "Introduces a real or possible circumstance that leaves the main point valid. Use the indicative in the même si clause. For a possible future event, use the present there. Si becomes s’ before il or ils.",
      descriptionZh: "引出已发生或可能发生的情况，主句仍然成立。même si 从句用直陈式，表示将来可能发生的情况时，从句用现在时。si 遇 il 或 ils 写成 s’。",
      pattern: "Même si + subject + verb in the indicative, main clause.",
      examples: [
        {
          label: "Possible future obstacle",
          fr: "Même s’il pleut demain, elles continueront leur randonnée.",
          en: "Even if it rains tomorrow, they’ll continue their hike.",
          zh: "即使明天下雨，她们也会继续徒步。"
        },
        {
          label: "A fact in the past",
          fr: "Même si elle a raté le début, elle a compris le film.",
          en: "Even though she missed the beginning, she understood the film.",
          zh: "尽管她错过了开头，还是看懂了这部电影。"
        }
      ]
    },
    {
      id: "alors-que",
      term: "alors que",
      ipa: "/a.lɔʁ kə/",
      english: "whereas / while · 而 / 却",
      role: "Conjunction · Contrast",
      description: "Puts two facts side by side and can highlight a contradiction. In a time context, it can also mean “while.”",
      descriptionZh: "把两个事实放在一起作对照，也可以突出前后矛盾。在时间语境中也可以表示“当……时”。",
      pattern: "Main clause, alors que / qu’ + subject + conjugated verb.",
      examples: [
        {
          label: "Two situations",
          fr: "Ce magasin est plein, alors que celui d’à côté est presque vide.",
          en: "This shop is full, whereas the one next door is almost empty.",
          zh: "这家店挤满了人，隔壁那家却几乎没人。"
        },
        {
          label: "A contradiction",
          fr: "Il dit qu’il n’a pas faim, alors qu’il n’a rien mangé depuis ce matin.",
          en: "He says he isn’t hungry, even though he hasn’t eaten anything since this morning.",
          zh: "他从今天早上起就没吃过东西，却说自己不饿。"
        }
      ]
    },
    {
      id: "tandis-que",
      term: "tandis que",
      ipa: "/tɑ̃.di kə/ or /tɑ̃.dis kə/",
      english: "whereas / while · 而 / 却",
      role: "Conjunction · Contrast",
      description: "Sets two situations, preferences or trends side by side. In a time context, it can also describe simultaneous actions.",
      descriptionZh: "对照两种情况、偏好或趋势。在时间语境中也可以表示两个动作同时发生。",
      pattern: "Main clause, tandis que / qu’ + subject + conjugated verb.",
      examples: [
        {
          label: "Different preferences",
          fr: "Vous préférez les villes animées, tandis que vos amis cherchent le calme.",
          en: "You prefer lively cities, whereas your friends are looking for peace and quiet.",
          zh: "你们更喜欢热闹的城市，而你们的朋友想找个安静的地方。"
        },
        {
          label: "Opposite trends",
          fr: "Les ventes ont augmenté dans le nord, tandis qu’elles ont baissé dans le sud.",
          en: "Sales increased in the north, while they fell in the south.",
          zh: "北部的销量上升了，南部的销量却下降了。"
        }
      ]
    },
    {
      id: "pourtant",
      term: "pourtant",
      ipa: "/puʁ.tɑ̃/",
      english: "yet / nevertheless · 然而 / 却",
      role: "Adverb · Unexpected result",
      description: "Signals a result that goes against what the preceding information leads you to expect. It can start a sentence or appear within the clause.",
      descriptionZh: "引出与前文预期相反的结果。可以放在句首，也可以放在句中。",
      pattern: "First statement. Pourtant, + second clause. Within a compound tense, it often follows the auxiliary.",
      examples: [
        {
          label: "At the start of a sentence",
          fr: "Elles avaient réservé. Pourtant, il n’y avait plus de table libre.",
          en: "They had made a reservation. Yet there were no tables left.",
          zh: "她们已经订了位，餐厅却没有空桌了。"
        },
        {
          label: "After the auxiliary",
          fr: "Il avait beaucoup révisé. Il a pourtant raté son examen.",
          en: "He’d studied hard. Yet he failed his exam.",
          zh: "他很用功地复习了，却还是没通过考试。"
        }
      ]
    },
    {
      id: "au-contraire",
      term: "au contraire",
      ipa: "/o kɔ̃.tʁɛʁ/",
      english: "on the contrary · 恰恰相反",
      role: "Adverbial phrase · Correction",
      description: "Responds to an earlier claim or assumption by asserting the opposite.",
      descriptionZh: "回应前面的说法或猜测，并明确提出相反的判断。",
      pattern: "Earlier statement or question. Au contraire, + statement giving the opposite view.",
      examples: [
        {
          label: "Correcting an impression",
          fr: "Tu trouves cette pièce sombre ? Au contraire, je la trouve très lumineuse.",
          en: "Do you think this room is dark? On the contrary, I find it very bright.",
          zh: "你觉得这个房间很暗吗？恰恰相反，我觉得它很明亮。"
        },
        {
          label: "Stating the opposite effect",
          fr: "Ce changement ne nous ralentit pas. Au contraire, il nous fait gagner du temps.",
          en: "This change doesn’t slow us down. On the contrary, it saves us time.",
          zh: "这个改动没有拖慢我们的进度，反而节省了时间。"
        }
      ]
    }
  ];

  const items = [
    {
      id: "que",
      term: "que",
      ipa: "/kə/",
      english: "that",
      role: "Content connector",
      description: "Use conjunction que to attach a complete idea to verbs such as penser, croire, dire, and savoir.",
      descriptionZh: "在 penser、dire、savoir 等动词后，que 可以引出一个完整的内容从句。元音或哑音 h 前写 qu’。",
      notes: [
        {
          title: "Elision",
          text: "Que becomes qu’ before a vowel sound or mute h: qu’elle, qu’il, qu’on, qu’une."
        },
        {
          title: "Different from question que",
          text: "Here que means “that” and connects clauses. In Que fais-tu ?, que is a question word meaning “what.”"
        }
      ],
      crossLink: {
        tab: "questions",
        target: "questions-que-quoi-study-card",
        label: "Compare question-word que and quoi"
      },
      examples: [
        {
          label: "Opinion",
          fr: "Je pense que tu as raison.",
          en: "I think that you are right."
        },
        {
          label: "Reported speech",
          fr: "Elle dit qu’elle arrive demain.",
          en: "She says that she is arriving tomorrow."
        },
        {
          label: "Known fact",
          fr: "Nous savons que le magasin est fermé.",
          en: "We know that the store is closed."
        },
        {
          label: "Belief about the past",
          fr: "Je crois qu’ils sont déjà partis.",
          en: "I think that they have already left."
        }
      ]
    },
    {
      id: "si",
      term: "si",
      ipa: "/si/",
      english: "if / whether",
      role: "Condition or indirect yes/no question",
      description: "Use si for a condition meaning “if,” or after verbs such as savoir and se demander when English uses “whether.”",
      descriptionZh: "表示真实的未来条件时，si 后用现在时，主句可以用将来时或命令式。Si 表示“是否”时引出间接疑问句。只有 si + il / ils 要省音。",
      callout: "Elision rule: only si + il and si + ils become s’il and s’ils. Keep si elle, si elles, and si on without an apostrophe.",
      notes: [
        {
          title: "A likely future condition",
          text: "Use the present tense directly after si, then the future or an imperative in the main clause: Si tu as le temps, nous sortirons. Do not write si tu auras."
        },
        {
          title: "An indirect yes/no question",
          text: "Si can mean “whether”: Je me demande s’il est prêt. This is not a condition."
        }
      ],
      elisionRows: [
        {
          subject: "il",
          form: "s’il",
          ipa: "/sil/",
          explanation: "Elide si before il."
        },
        {
          subject: "ils",
          form: "s’ils",
          ipa: "/sil/",
          explanation: "Elide si before ils."
        },
        {
          subject: "elle",
          form: "si elle",
          ipa: "/si ɛl/",
          explanation: "No elision: never *s’elle."
        },
        {
          subject: "elles",
          form: "si elles",
          ipa: "/si ɛl/",
          explanation: "No elision: never *s’elles."
        },
        {
          subject: "on",
          form: "si on",
          ipa: "/si ɔ̃/",
          explanation: "No elision: never *s’on."
        }
      ],
      examples: [
        {
          label: "Condition + imperative",
          fr: "Si tu as le temps, appelle-moi.",
          en: "If you have time, call me."
        },
        {
          label: "Condition + future",
          fr: "S’il pleut demain, nous resterons à la maison.",
          en: "If it rains tomorrow, we will stay home."
        },
        {
          label: "No elision before elle",
          fr: "Si elle arrive tôt, nous dînerons ensemble.",
          en: "If she arrives early, we will have dinner together."
        },
        {
          label: "No elision before on",
          fr: "Si on part maintenant, on arrivera à l’heure.",
          en: "If we leave now, we will arrive on time."
        },
        {
          label: "Whether + elles",
          fr: "Je ne sais pas si elles viennent.",
          en: "I do not know whether they are coming."
        },
        {
          label: "Whether + ils",
          fr: "Je me demande s’ils sont prêts.",
          en: "I wonder whether they are ready."
        }
      ]
    },
    {
      id: "parce-que",
      term: "parce que",
      ipa: "/paʁs kə/",
      english: "because",
      role: "Reason or cause",
      description: "Use parce que to explain why something happens or why someone does something.",
      descriptionZh: "parce que 后接完整从句以说明原因。元音或哑音 h 前把 que 写成 qu’。",
      notes: [
        {
          title: "Answering pourquoi",
          text: "Pourquoi asks for a reason; parce que introduces the answer: Pourquoi pars-tu ? Parce que je suis fatigué."
        },
        {
          title: "Elision",
          text: "Parce que becomes parce qu’ before a vowel sound or mute h: parce qu’il, parce qu’elle, parce qu’on."
        }
      ],
      examples: [
        {
          label: "Weather",
          fr: "Je reste à la maison parce qu’il pleut.",
          en: "I am staying home because it is raining."
        },
        {
          label: "Motivation",
          fr: "Elle apprend le français parce qu’elle travaille à Paris.",
          en: "She is learning French because she works in Paris."
        },
        {
          label: "Question and answer",
          fr: "Pourquoi pars-tu ? Parce que je suis fatigué.",
          en: "Why are you leaving? Because I am tired."
        },
        {
          label: "Past cause",
          fr: "Nous sommes en retard parce que le bus n’est pas arrivé.",
          en: "We are late because the bus did not arrive."
        }
      ]
    },
    {
      id: "quand",
      term: "quand",
      ipa: "/kɑ̃/",
      english: "when",
      role: "Time connector",
      description: "Use conjunction quand to say when the action in one clause happens in relation to another action.",
      descriptionZh: "quand 引导时间从句。表达将来的动作时，quand 从句可以用将来时。",
      notes: [
        {
          title: "Habit, future, or past",
          text: "Quand can connect actions in different time frames. Choose each verb tense according to the meaning."
        },
        {
          title: "Future contrast with si",
          text: "For a future event, French can use the future after quand: Quand tu auras le temps, nous sortirons. After conditional si, use the present: Si tu as le temps, nous sortirons."
        },
        {
          title: "No apostrophe",
          text: "Quand does not elide before a vowel: write quand il, not *qu’il, when you mean “when he.”"
        }
      ],
      crossLink: {
        tab: "questions",
        target: "questions-common-reference-study-card",
        label: "Compare question-word quand"
      },
      examples: [
        {
          label: "Habit",
          fr: "Quand j’ai le temps, je lis.",
          en: "When I have time, I read."
        },
        {
          label: "Future",
          fr: "Je t’appellerai quand j’arriverai.",
          en: "I will call you when I arrive."
        },
        {
          label: "Future time clause",
          fr: "Quand nous serons à Paris, nous visiterons le Louvre.",
          en: "When we are in Paris, we will visit the Louvre."
        },
        {
          label: "Past interruption",
          fr: "Je dormais quand tu as appelé.",
          en: "I was sleeping when you called."
        }
      ]
    },
    {
      id: "causes",
      title: "原因的表达 · La cause",
      term: "la cause",
      ipa: "/la koz/",
      english: "cause / reason",
      role: "原因的表达 · Expressing causes",
      description: "Express a cause with grâce à, à cause de, comme, car, parce que, or puisque. Choose according to the structure that follows and whether the reason is favourable, explanatory, new, or already accepted.",
      descriptionZh: "先看介词或连词后接什么。Grâce à、à cause de 后接名词短语或重读代词。parce que、puisque 等后接完整从句。",
      callout: "名词 / 从句: grâce à and à cause de take a noun phrase or stressed pronoun. Comme, car, parce que, and puisque introduce a complete clause, normally in the indicative for a factual reason. Parce que answers “why?”; puisque presents the reason as already known or accepted.",
      expressions: causeExpressions,
      examples: causeExpressions.flatMap(expression => expression.examples)
    },
    {
      id: "results",
      title: "结果的表达 · La conséquence",
      term: "la conséquence",
      ipa: "/la kɔ̃.se.kɑ̃s/",
      english: "result / consequence",
      role: "结果的表达 · Expressing results",
      description: "Express a result with donc, alors, c’est pourquoi, c’est pour ça que, tellement de… que, si… que, assez… pour, or trop… pour. These connectors and constructions all relate a cause, degree, or quantity to its consequence.",
      descriptionZh: "看结果需要怎样表达。Donc、alors 等连接前后的意思。tellement de…que 和 si…que 引出结果从句。assez…pour 和 trop…pour 后接不定式。",
      callout: "Que + 从句 / pour + 不定式: tellement de… que and si… que introduce a result clause, normally in the indicative for an actual result. Assez… pour and trop… pour take an infinitive, whose understood subject usually matches the main clause’s subject.",
      expressions: resultExpressions,
      examples: resultExpressions.flatMap(expression => expression.examples)
    },
    {
      id: "opposition-concession",
      title: "对立与让步 · Opposition and concession",
      term: "l’opposition et la concession",
      ipa: "/lɔ.po.zi.sjɔ̃ e la kɔ̃.sɛ.sjɔ̃/",
      english: "opposition and concession · 对立与让步",
      role: "Contrast and unexpected results",
      description: "Opposition sets two ideas or choices against each other. Concession acknowledges a fact or a possible obstacle while keeping the main point valid.",
      descriptionZh: "对立把两种情况或选择放在一起作对照。让步先承认一个事实或可能的障碍，再说明主句仍然成立。",
      callout: "Choose by what follows. Malgré takes a noun phrase, même si introduces a full clause, and pourtant links an unexpected result to an earlier statement.",
      expressions: oppositionExpressions,
      examples: oppositionExpressions.flatMap(expression => expression.examples)
    }
  ];

  FR.data.conjunctions = Object.freeze({
    quickNotes: Object.freeze(quickNotes),
    items: Object.freeze(items)
  });
})(window);
