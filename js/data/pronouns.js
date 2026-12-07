    const demonstrativePronounSimpleRows = [
      {
        number: "Singular", gender: "Masculine",
        forms: [{
          fr: "celui", en: "the one (masculine singular)",
          note: "Replaces a masculine singular noun, such as le livre.",
          examples: [
            { fr: "Mon livre est ici ; celui de Paul est sur la table.", en: "My book is here; Paul’s is on the table." },
            { fr: "Parmi ces livres, je prends celui que tu recommandes.", en: "Among these books, I’ll take the one you recommend." }
          ]
        }]
      },
      {
        number: "Singular", gender: "Feminine",
        forms: [{
          fr: "celle", en: "the one (feminine singular)",
          note: "Replaces a feminine singular noun, such as la robe.",
          examples: [
            { fr: "Ma robe est bleue ; celle de Marie est rouge.", en: "My dress is blue; Marie’s is red." },
            { fr: "Parmi ces robes, je préfère celle qui est bleue.", en: "Among these dresses, I prefer the one that is blue." }
          ]
        }]
      },
      {
        number: "Plural", gender: "Masculine",
        forms: [{
          fr: "ceux", en: "the ones (masculine plural)",
          note: "Replaces masculine plural nouns, such as les livres, or a mixed group of people.",
          examples: [
            { fr: "Mes livres sont ici ; ceux de Paul sont sur la table.", en: "My books are here; Paul’s are on the table." },
            { fr: "Parmi ces livres, je prends ceux que tu recommandes.", en: "Among these books, I’ll take the ones you recommend." }
          ]
        }]
      },
      {
        number: "Plural", gender: "Feminine",
        forms: [{
          fr: "celles", en: "the ones (feminine plural)",
          note: "Replaces feminine plural nouns, such as les robes.",
          examples: [
            { fr: "Mes robes sont bleues ; celles de Marie sont rouges.", en: "My dresses are blue; Marie’s are red." },
            { fr: "Parmi ces robes, je préfère celles qui sont bleues.", en: "Among these dresses, I prefer the ones that are blue." }
          ]
        }]
      }
    ];

    const demonstrativePronounCompoundRows = [
      {
        number: "Singular", gender: "Masculine",
        forms: [
          { fr: "celui-ci", en: "this one", note: "Masculine singular · -ci", examples: [
            { fr: "Tu veux quel livre ? Celui-ci.", en: "Which book do you want? This one." }
          ] },
          { fr: "celui-là", en: "that one", note: "Masculine singular · -là", examples: [
            { fr: "Tu préfères quel livre ? Celui-là.", en: "Which book do you prefer? That one." }
          ] }
        ]
      },
      {
        number: "Singular", gender: "Feminine",
        forms: [
          { fr: "celle-ci", en: "this one", note: "Feminine singular · -ci", examples: [
            { fr: "Tu veux quelle robe ? Celle-ci.", en: "Which dress do you want? This one." }
          ] },
          { fr: "celle-là", en: "that one", note: "Feminine singular · -là", examples: [
            { fr: "Tu préfères quelle robe ? Celle-là.", en: "Which dress do you prefer? That one." }
          ] }
        ]
      },
      {
        number: "Plural", gender: "Masculine",
        forms: [
          { fr: "ceux-ci", en: "these ones", note: "Masculine plural · -ci", examples: [
            { fr: "Tu veux quels livres ? Ceux-ci.", en: "Which books do you want? These ones." }
          ] },
          { fr: "ceux-là", en: "those ones", note: "Masculine plural · -là", examples: [
            { fr: "Tu préfères quels livres ? Ceux-là.", en: "Which books do you prefer? Those ones." }
          ] }
        ]
      },
      {
        number: "Plural", gender: "Feminine",
        forms: [
          { fr: "celles-ci", en: "these ones", note: "Feminine plural · -ci", examples: [
            { fr: "Tu veux quelles robes ? Celles-ci.", en: "Which dresses do you want? These ones." }
          ] },
          { fr: "celles-là", en: "those ones", note: "Feminine plural · -là", examples: [
            { fr: "Tu préfères quelles robes ? Celles-là.", en: "Which dresses do you prefer? Those ones." }
          ] }
        ]
      }
    ];

    const interrogativePronounRows = [
      {
        number: "Singular", gender: "Masculine",
        forms: [{
          fr: "lequel", en: "which one? (masculine singular)",
          note: "Replaces a masculine singular noun, such as le livre.",
          examples: [
            { fr: "Parmi ces livres, lequel veux-tu ?", en: "Among these books, which one do you want?" },
            { fr: "Voici deux livres. Lequel est à toi ?", en: "Here are two books. Which one is yours?" }
          ]
        }]
      },
      {
        number: "Singular", gender: "Feminine",
        forms: [{
          fr: "laquelle", en: "which one? (feminine singular)",
          note: "Replaces a feminine singular noun, such as la robe.",
          examples: [
            { fr: "Parmi ces robes, laquelle veux-tu ?", en: "Among these dresses, which one do you want?" },
            { fr: "Voici deux robes. Laquelle est à toi ?", en: "Here are two dresses. Which one is yours?" }
          ]
        }]
      },
      {
        number: "Plural", gender: "Masculine",
        forms: [{
          fr: "lesquels", en: "which ones? (masculine plural)",
          note: "Replaces masculine plural nouns, such as les livres, or a mixed group of people.",
          examples: [
            { fr: "Parmi ces livres, lesquels veux-tu ?", en: "Among these books, which ones do you want?" },
            { fr: "Voici plusieurs livres. Lesquels sont à toi ?", en: "Here are several books. Which ones are yours?" }
          ]
        }]
      },
      {
        number: "Plural", gender: "Feminine",
        forms: [{
          fr: "lesquelles", en: "which ones? (feminine plural)",
          note: "Replaces feminine plural nouns, such as les robes.",
          examples: [
            { fr: "Parmi ces robes, lesquelles veux-tu ?", en: "Among these dresses, which ones do you want?" },
            { fr: "Voici plusieurs robes. Lesquelles sont à toi ?", en: "Here are several dresses. Which ones are yours?" }
          ]
        }]
      }
    ];

    const relativePronounRules = [
      {
        term: "qui",
        ipa: "/ki/",
        english: "who / that / which",
        guide: "主语 · The noun does the action: noun + qui + verb.",
        title: "qui — 主语 · subject",
        pattern: "Qui is the subject of the relative clause: noun + qui + verb. The verb agrees with the preceding noun: la femme qui parle / les femmes qui parlent. Do not add another subject for that noun. Qui does not elide before a vowel: qui aime.",
        examples: [
          {
            from: "Je connais une femme. Cette femme parle français.",
            to: "Je connais une femme qui parle français.",
            en: "I know a woman who speaks French."
          },
          {
            from: "J’ai un livre. Ce livre explique la grammaire.",
            to: "J’ai un livre qui explique la grammaire.",
            en: "I have a book that explains grammar."
          },
          {
            from: "Voici les enfants. Ces enfants jouent dans le jardin.",
            to: "Voici les enfants qui jouent dans le jardin.",
            en: "Here are the children who are playing in the garden."
          }
        ]
      },
      {
        term: "que",
        ipa: "/kə/",
        english: "whom / that / which",
        guide: "直接宾语 · The noun receives the action: noun + que + subject + verb.",
        title: "que / qu’ — 直接宾语 · direct object",
        pattern: "Que replaces the direct object of the relative clause: noun + que + subject + verb. Que becomes qu’ before a vowel or mute h, as in qu’il invite. Do not repeat the object with le / la / les. With avoir in the passé composé, the past participle agrees with this preceding direct object: les chansons que tu as écrites.",
        examples: [
          {
            from: "Voici le livre. Tu cherches ce livre.",
            to: "Voici le livre que tu cherches.",
            en: "Here is the book that you are looking for."
          },
          {
            from: "Voici la femme. Il invite cette femme.",
            to: "Voici la femme qu’il invite.",
            en: "Here is the woman whom he is inviting."
          },
          {
            from: "J’aime les chansons. Tu as écrit ces chansons.",
            to: "J’aime les chansons que tu as écrites.",
            en: "I like the songs that you wrote."
          }
        ]
      },
      {
        term: "où",
        ipa: "/u/",
        english: "where / when",
        guide: "地点 / 时间 · The noun names a place or time: noun + où + clause.",
        title: "où — 地点 / 时间 · place / time",
        pattern: "Où refers back to a place (where) or a time (when): la ville où… / le jour où…. Keep the accent: où means where / when; ou without an accent means or.",
        examples: [
          {
            from: "C’est la ville. Je suis né dans cette ville.",
            to: "C’est la ville où je suis né.",
            en: "This is the city where I was born."
          },
          {
            from: "Je me souviens du jour. Nous nous sommes rencontrés ce jour-là.",
            to: "Je me souviens du jour où nous nous sommes rencontrés.",
            en: "I remember the day when we met."
          },
          {
            from: "C’est le café. Nous nous retrouvons dans ce café.",
            to: "C’est le café où nous nous retrouvons.",
            en: "This is the café where we meet up."
          }
        ]
      },
      {
        term: "dont",
        ipa: "/dɔ̃/",
        english: "whose / of whom / of which",
        guide: "de + 补语 · Replaces de + noun, including possession: noun + dont + clause.",
        title: "dont — de + 补语 · complement with de",
        pattern: "Dont replaces a complement introduced by de: parler de → dont je parle; avoir besoin de → dont j’ai besoin. It can also express possession (whose): le fils de cette femme → cette femme dont le fils…. Do not repeat de or en for the same complement; use dont le fils, not dont son fils.",
        examples: [
          {
            from: "Voici le livre. Je te parle de ce livre.",
            to: "Voici le livre dont je te parle.",
            en: "Here is the book that I am telling you about."
          },
          {
            from: "Je connais une femme. Le fils de cette femme est médecin.",
            to: "Je connais une femme dont le fils est médecin.",
            en: "I know a woman whose son is a doctor."
          },
          {
            from: "Voici les documents. J’ai besoin de ces documents.",
            to: "Voici les documents dont j’ai besoin.",
            en: "Here are the documents that I need."
          }
        ]
      }
    ];

    const ceQuiQueSections = [
      {
        gridId: "ceRelativeExamples",
        rules: [
          {
            title: "Ce qui · sujet",
            pattern: "Ce is neutral and can mean “what” or “the thing that.” Qui supplies the subject of the relative clause, so the verb is singular. A pronoun like me or nous can still come before that verb as its object.",
            patternZh: "ce 是中性的，表示“……的事物”。qui 在关系从句里作主语，动词用单数。me、nous 等宾语代词仍可放在动词前。",
            examples: [
              { from: "Ce qui a changé mérite notre attention.", en: "What has changed deserves our attention.", zh: "发生的变化值得我们关注。" },
              { from: "Elles ont emporté ce qui restait.", en: "They took what was left.", zh: "她们把剩下的东西带走了。" },
              { from: "Notez ce qui vous pose problème.", en: "Write down what is causing you trouble.", zh: "记下让你们感到困难的地方。" }
            ]
          },
          {
            title: "Ce que / ce qu’ · objet direct",
            pattern: "Que fills the direct-object slot. The relative clause has its own subject, such as vous in ce que vous proposez. Before a vowel sound or mute h, write ce qu’. The whole relative clause can itself be the subject or object of the main clause.",
            patternZh: "que 在关系从句里作直接宾语，从句另有主语。元音或哑音 h 前写成 ce qu’。整个关系从句在主句里可以作主语，也可以作宾语。",
            examples: [
              { from: "Ce que vous proposez me paraît utile.", en: "What you’re proposing seems useful to me.", zh: "我觉得你们提出的建议很有用。" },
              { from: "J’ai relu ce qu’elle avait écrit.", en: "I reread what she had written.", zh: "我重读了她写的内容。" }
            ]
          },
          {
            title: "Tout ce qui / tout ce que",
            pattern: "Add tout for “everything that.” Still choose qui or que by its role inside the relative clause.",
            patternZh: "加 tout 表示“所有……的事物”。选 qui 还是 que，仍由它在从句中的成分决定。",
            examples: [
              { from: "Tout ce qui arrive ici est consigné dans un registre.", en: "Everything that happens here is entered in a log.", zh: "这里发生的一切都会记在登记簿上。" },
              { from: "Gardez tout ce que vous avez reçu.", en: "Keep everything you received.", zh: "请把收到的东西都保留下来。" }
            ]
          },
          {
            title: "Ce qui / ce que après une virgule",
            pattern: "After a comma, ce can refer to the entire preceding statement. In the first example the cancellation causes surprise, so qui is the subject. In the second, we regret the cancellation, so que is the object.",
            patternZh: "逗号后的 ce 可以指前面整件事。第一句中，取消会议这件事让人惊讶，qui 作主语。第二句中，我们为取消会议感到遗憾，que 作宾语。",
            examples: [
              { from: "La réunion a été annulée, ce qui nous a surpris.", en: "The meeting was canceled, which surprised us.", zh: "会议取消了，这让我们很意外。" },
              { from: "La réunion a été annulée, ce que nous avons regretté.", en: "The meeting was canceled, which we regretted.", zh: "会议取消了，我们对此感到遗憾。" }
            ]
          },
          {
            title: "Le nom + qui / que",
            pattern: "When you name the person or thing first, attach relative qui or que directly to that noun. With avoir, the past participle agrees with the noun that preceding direct-object que refers to. Neutral ce que gives the default written form, as in ce qu’elle avait écrit.",
            patternZh: "先点明人或事物时，把 qui 或 que 直接接在名词后。avoir 作助动词、que 作前置直宾时，过去分词随先行词配合。中性的 ce que 用默认形式，如 écrit。",
            examples: [
              { from: "La collègue qui nous aide travaille à Lyon.", en: "The colleague who helps us works in Lyon.", zh: "帮助我们的那位同事在里昂工作。" },
              { from: "Les lettres qu’elle avait écrites sont sur la table.", en: "The letters she had written are on the table.", zh: "她写的那些信在桌上。" }
            ]
          }
        ]
      },
      {
        gridId: "ceFocusExamples",
        fromLabel: "Basic sentence · 原句",
        toLabel: "With emphasis · 强调句",
        rules: [
          {
            title: "Ce qui…, c’est…",
            pattern: "Start with a ce clause, then name the part you’re emphasizing after c’est. Use ce qui when that part is the subject of the basic sentence.",
            patternZh: "先用 ce 从句点出要强调的内容，再用 c’est 揭晓。如果强调的是原句的主语，用 ce qui。",
            examples: [
              {
                from: "Le calme nous plaît ici.",
                to: "Ce qui nous plaît ici, c’est le calme.",
                en: "What we like here is the peace and quiet.",
                zh: "我们喜欢的是这里的安静。"
              }
            ]
          },
          {
            title: "Ce que…, c’est…",
            pattern: "Use ce que when the answer is the direct object in the basic sentence. Put a comma before c’est in this pattern.",
            patternZh: "如果强调的是原句的直接宾语，用 ce que。书写时在 c’est 前加逗号。",
            examples: [
              {
                from: "Vous cherchez une solution simple.",
                to: "Ce que vous cherchez, c’est une solution simple.",
                en: "What you’re looking for is a simple solution.",
                zh: "你们在找的是一个简单的解决办法。"
              }
            ]
          },
          {
            title: "C’est de… / c’est que… / ce sont…",
            pattern: "The answer can be an action, a full clause, or a noun phrase. Use ce sont before a plural noun phrase in careful French.",
            patternZh: "c’est 后可以接不定式短语、完整从句或名词短语。正式表达中，后接复数名词短语时用 ce sont。",
            examples: [
              {
                from: "Il est essentiel de prévenir les voisins.",
                to: "Ce qui est essentiel, c’est de prévenir les voisins.",
                en: "What’s essential is to let the neighbors know.",
                zh: "最要紧的是通知邻居。"
              },
              {
                from: "Je veux que vous soyez à l’aise.",
                to: "Ce que je veux, c’est que vous soyez à l’aise.",
                en: "What I want is for you to feel comfortable.",
                zh: "我希望的是你们能自在一些。"
              },
              {
                from: "Nous attendons des réponses précises.",
                to: "Ce que nous attendons, ce sont des réponses précises.",
                en: "What we’re waiting for is precise answers.",
                zh: "我们等的是明确的答复。"
              }
            ]
          },
          {
            title: "C’est ce qui… / c’est ce que…",
            pattern: "You can also name the answer first and then explain its role with c’est ce qui or c’est ce que.",
            patternZh: "也可以先说出重点，再用 c’est ce qui 或 c’est ce que 说明它的作用。",
            examples: [
              {
                from: "La lumière naturelle nous plaît particulièrement.",
                to: "La lumière naturelle, c’est ce qui nous plaît particulièrement.",
                en: "The natural light is what we particularly like.",
                zh: "我们特别喜欢的是这里的自然光。"
              },
              {
                from: "Elle préfère les endroits calmes.",
                to: "Les endroits calmes, c’est ce qu’elle préfère.",
                en: "Quiet places are what she prefers.",
                zh: "她更喜欢的是安静的地方。"
              }
            ]
          }
        ]
      },
      {
        gridId: "ceReportedExamples",
        fromLabel: "Direct speech · 直接引语",
        toLabel: "Indirect speech · 间接引语",
        rules: [
          {
            title: "Qu’est-ce qui… ? → ce qui…",
            pattern: "Use ce qui to report a question asking what acts as the subject. Drop the direct question marker and keep any object pronoun before the verb.",
            patternZh: "问的是作主语的“什么”时，转述用 ce qui。去掉直接问句的标记，动词前的宾语代词照常保留。",
            examples: [
              {
                from: "Qu’est-ce qui a changé ?",
                to: "Il veut savoir ce qui a changé.",
                en: "What changed? → He wants to know what changed.",
                zh: "什么变了？→ 他想知道什么变了。"
              },
              {
                from: "Qu’est-ce qui vous inquiète ?",
                to: "Elle nous demande ce qui nous inquiète.",
                en: "What’s worrying you? → She asks us what’s worrying us.",
                zh: "什么让你们担心？→ 她问我们在担心什么。"
              }
            ]
          },
          {
            title: "Qu’est-ce que… ? → ce que…",
            pattern: "Use ce que to report a question asking for the direct object. Keep subject pronouns before their verbs. Adjust pronouns and verb tenses for the reporting context.",
            patternZh: "问的是直接宾语“什么”时，转述用 ce que。主语代词放在动词前，并按转述语境调整人称和时态。",
            examples: [
              {
                from: "Qu’est-ce que vous avez choisi ?",
                to: "Elle nous a demandé ce que nous avions choisi.",
                en: "What did you choose? → She asked us what we had chosen.",
                zh: "你们选了什么？→ 她问我们选了什么。"
              },
              {
                from: "Qu’est-ce qu’elle prépare ?",
                to: "Vous savez ce qu’elle prépare ?",
                en: "What is she preparing? → Do you know what she is preparing?",
                zh: "她在准备什么？→ 您知道她在准备什么吗？"
              },
              {
                from: "Que propose Léa ?",
                to: "Je me demande ce que Léa propose.",
                en: "What is Léa suggesting? → I wonder what Léa is suggesting.",
                zh: "莱娅提出了什么建议？→ 我想知道莱娅提出了什么建议。"
              }
            ]
          },
          {
            title: "Qui · une personne / ce qui · une chose",
            pattern: "Interrogative qui asks “who?” and stays qui in the reported question. Ce qui is neutral and asks “what?” when the unknown subject is a thing, event, or cause. Use relative qui after a noun that names a person or thing.",
            patternZh: "疑问词 qui 问“谁”，转述时仍用 qui。ce qui 问作主语的“什么”，指事物、事件或原因，不能用来询问人的身份。关系代词 qui 则可接在指人或指物的名词后。",
            examples: [
              {
                from: "Qui a déclenché l’alarme ?",
                to: "Elle demande qui a déclenché l’alarme.",
                en: "Who set off the alarm? → She asks who set off the alarm.",
                zh: "谁触发了警报？→ 她问是谁触发了警报。"
              },
              {
                from: "Qu’est-ce qui a déclenché l’alarme ?",
                to: "Elle demande ce qui a déclenché l’alarme.",
                en: "What set off the alarm? → She asks what set off the alarm.",
                zh: "什么触发了警报？→ 她问是什么触发了警报。"
              }
            ]
          },
          {
            title: "Que / si",
            pattern: "Use plain que to report a statement and si to report a yes/no question. Use a period when the overall sentence is a statement and a question mark when it asks a question directly.",
            patternZh: "转述陈述句时用 que，转述一般疑问句时用 si。整个句子是陈述句就用句号，本身在提问就用问号。",
            examples: [
              {
                from: "Le cours commence à neuf heures.",
                to: "Tu dis que le cours commence à neuf heures.",
                en: "Class starts at nine. → You say that class starts at nine.",
                zh: "九点开始上课。→ 你说九点开始上课。"
              },
              {
                from: "Vous avez reçu le message ?",
                to: "Elle nous demande si nous avons reçu le message.",
                en: "Did you receive the message? → She asks us whether we received the message.",
                zh: "你们收到消息了吗？→ 她问我们是否收到了消息。"
              }
            ]
          }
        ]
      },
      {
        gridId: "ceOtherExamples",
        toLabel: "Also possible · 另一种说法",
        rules: [
          {
            title: "Ce dont / ce à quoi / ce sur quoi",
            pattern: "Keep the preposition required by the verb. Use ce dont for de, and ce + preposition + quoi for à, sur, and others. In an indirect question use the preposition + quoi, as in à quoi elle pense.",
            patternZh: "保留动词要求的介词。接 de 时用 ce dont，接 à、sur 等介词时用 ce + 介词 + quoi。间接问句中直接用介词 + quoi。",
            examples: [
              { from: "Voici ce dont nous avons besoin.", en: "Here is what we need.", zh: "这就是我们需要的东西。" },
              { from: "C’est exactement ce à quoi je pensais.", en: "That’s exactly what I was thinking of.", zh: "这正是我想到的。" },
              { from: "Voilà ce sur quoi nous sommes d’accord.", en: "That’s what we agree on.", zh: "这就是我们达成共识的地方。" },
              { from: "Il lui demande à quoi elle pense.", en: "He asks her what she is thinking about.", zh: "他问她在想什么。" }
            ]
          },
          {
            title: "Ce qu’il faut / ce qui reste",
            pattern: "An impersonal verb like falloir keeps its grammatical subject il, giving ce qu’il faut. Verbs such as rester and se passer can use either a personal or an impersonal construction.",
            patternZh: "falloir 这类无人称动词保留形式主语 il，所以用 ce qu’il faut。rester、se passer 等既可用普通结构，也可用无人称结构。",
            examples: [
              { from: "Dis-moi ce qu’il faut apporter.", en: "Tell me what we need to bring.", zh: "告诉我要带什么。" },
              {
                from: "Voici ce qui reste à faire.",
                to: "Voici ce qu’il reste à faire.",
                en: "Here is what still needs to be done.",
                zh: "这些是还需要做的事。"
              }
            ]
          },
          {
            title: "Ce que… est / était / devient",
            pattern: "Que can also stand for the subject complement of être or devenir inside the clause. In ce qu’elle était, que expresses what the city used to be.",
            patternZh: "从句中的 que 也可以充当 être 或 devenir 的表语。ce qu’elle était 中的 que 指这座城市从前的样子。",
            examples: [
              { from: "Cette ville n’est plus ce qu’elle était.", en: "This city is no longer what it used to be.", zh: "这座城市已不再是从前的样子。" }
            ]
          },
          {
            title: "Ce que… ! · exclamation",
            pattern: "In casual French, an exclamation can begin with ce que to express a high degree, like “how” or “so” in English. The clause itself is complete.",
            patternZh: "口语中，ce que 可放在感叹句开头，表示程度很高，相当于“真……啊”。后面是完整的分句。",
            examples: [
              { from: "Ce qu’il fait froid ici !", en: "It’s so cold in here!", zh: "这里真冷啊！" },
              { from: "Ce que vous avez grandi !", en: "How much you’ve grown!", zh: "你们长高了好多啊！" }
            ]
          },
          {
            title: "À ce que / de ce que",
            pattern: "Some verbs take à ce que or de ce que before a complete clause. Here that whole clause is the complement, as in tenir à ce que, which expresses something you care about or insist on.",
            patternZh: "有些动词可用 à ce que 或 de ce que 引出一个完整的补语从句。例如 tenir à ce que 表示看重或坚持某事。",
            examples: [
              { from: "Nous tenons à ce que chacun puisse s’exprimer.", en: "It matters to us that everyone can speak up.", zh: "我们很看重每个人都有机会表达意见。" },
              { from: "Elle s’étonne de ce que personne ne réponde.", en: "She’s surprised that no one is answering.", zh: "没有人回答，这让她很惊讶。" }
            ]
          },
          {
            title: "En ce qui concerne",
            pattern: "Use this fixed phrase to introduce a topic or show who is affected. With a noun phrase it means “as for” or “regarding.” With me, te, nous, or another object pronoun, it gives a person’s position or situation.",
            patternZh: "这个固定结构用来引出话题或说明涉及谁。接名词短语时表示“关于……”。加 me、te、nous 等宾语代词时表示“就某人而言”。",
            examples: [
              { from: "En ce qui concerne les horaires, nous déciderons demain.", en: "As for the schedule, we’ll decide tomorrow.", zh: "关于时间安排，我们明天再决定。" },
              { from: "En ce qui nous concerne, le vendredi nous convient mieux.", en: "As for us, Friday works better.", zh: "就我们而言，周五更方便。" }
            ]
          }
        ]
      }
    ];

    const possessivePronounRows = [
      {
        owner: "je", ownerZh: "我的", en: "mine",
        masculineSingular: "le mien", feminineSingular: "la mienne",
        masculinePlural: "les miens", femininePlural: "les miennes",
        example: "Ce livre est le mien.", exampleEn: "This book is mine."
      },
      {
        owner: "tu", ownerZh: "你的", en: "yours (one person, informal)",
        masculineSingular: "le tien", feminineSingular: "la tienne",
        masculinePlural: "les tiens", femininePlural: "les tiennes",
        example: "Cette maison est la tienne.", exampleEn: "This house is yours."
      },
      {
        owner: "il / elle", ownerZh: "他 / 她的", en: "his / hers",
        masculineSingular: "le sien", feminineSingular: "la sienne",
        masculinePlural: "les siens", femininePlural: "les siennes",
        example: "Ces livres sont les siens.", exampleEn: "These books are his / hers."
      },
      {
        owner: "nous", ownerZh: "我们的", en: "ours",
        masculineSingular: "le nôtre", feminineSingular: "la nôtre",
        masculinePlural: "les nôtres", femininePlural: "les nôtres",
        example: "Cette voiture est la nôtre.", exampleEn: "This car is ours."
      },
      {
        owner: "vous", ownerZh: "您的 / 你们的", en: "yours (formal or plural)",
        masculineSingular: "le vôtre", feminineSingular: "la vôtre",
        masculinePlural: "les vôtres", femininePlural: "les vôtres",
        example: "Ces clés sont les vôtres.", exampleEn: "These keys are yours."
      },
      {
        owner: "ils / elles", ownerZh: "他们 / 她们的", en: "theirs",
        masculineSingular: "le leur", feminineSingular: "la leur",
        masculinePlural: "les leurs", femininePlural: "les leurs",
        example: "Ce jardin est le leur.", exampleEn: "This garden is theirs."
      }
    ];

    const tonicPronounRows = [
      {
        singularZh: "我",
        singularForms: [{ fr: "moi", ipa: "/mwa/", en: "me / myself", example: "C’est moi.", exampleEn: "It’s me." }],
        pluralZh: "我们",
        pluralForms: [{ fr: "nous", ipa: "/nu/", en: "us / ourselves", example: "C’est nous.", exampleEn: "It’s us." }]
      },
      {
        singularZh: "你",
        singularForms: [{ fr: "toi", ipa: "/twa/", en: "you / yourself", example: "Et toi ?", exampleEn: "And you?" }],
        pluralZh: "你们",
        pluralForms: [{ fr: "vous", ipa: "/vu/", en: "you / yourselves", example: "Je pense à vous.", exampleEn: "I am thinking of you." }]
      },
      {
        singularZh: "他 / 她",
        singularForms: [
          { fr: "lui", ipa: "/lɥi/", en: "him / himself", example: "Je parle avec lui.", exampleEn: "I am speaking with him." },
          { fr: "elle", ipa: "/ɛl/", en: "her / herself", example: "Je vais avec elle.", exampleEn: "I am going with her." }
        ],
        pluralZh: "他们 / 她们",
        pluralForms: [
          { fr: "eux", ipa: "/ø/", en: "them / themselves (masculine or mixed)", example: "C’est pour eux.", exampleEn: "It’s for them." },
          { fr: "elles", ipa: "/ɛl/", en: "them / themselves (feminine)", example: "Je parle avec elles.", exampleEn: "I am speaking with them." }
        ]
      },
      {
        singularZh: "自己（泛指）",
        singularForms: [{ fr: "soi", ipa: "/swa/", en: "oneself (general / indefinite reference)", example: "On doit avoir confiance en soi.", exampleEn: "One must have confidence in oneself." }],
        pluralZh: "无独立复数形式",
        pluralForms: [],
        pluralNote: "Soi has no separate plural form. It refers back to a general or indefinite subject."
      }
    ];

    const opinionExpressionRows = [
      {
        fr: "selon moi",
        ipa: "/sə.lɔ̃ mwa/",
        en: "in my opinion · 在我看来",
        note: "Use selon + a tonic pronoun to say whose view you are giving. Selon toi is also common in questions.",
        examples: [
          { fr: "Selon moi, le vélo est le moyen le plus rapide d’aller au travail.", en: "In my opinion, cycling is the fastest way to get to work." },
          { fr: "Selon toi, quel trajet est le plus sûr ?", en: "Which route do you think is the safest?" },
          { fr: "Selon elle, le bus est plus pratique.", en: "In her opinion, the bus is more convenient." }
        ]
      },
      {
        fr: "d’après moi",
        ipa: "/da.pʁɛ mwa/",
        en: "in my view / I think · 依我看",
        note: "D’après + a tonic pronoun can introduce an opinion or say who gave you the information.",
        examples: [
          { fr: "D’après moi, cette solution coûtera moins cher.", en: "I think this option will cost less." },
          { fr: "D’après lui, le train part à huit heures.", en: "According to him, the train leaves at eight." },
          { fr: "D’après vous, faut-il réserver ?", en: "Do you think we need to book?" }
        ]
      },
      {
        fr: "pour eux",
        ipa: "/puʁ ø/",
        en: "for them / in their view · 对他们来说",
        note: "Use pour + a tonic pronoun to express what matters to someone or how they see a situation.",
        examples: [
          { fr: "Pour eux, le prix compte plus que la marque.", en: "To them, the price matters more than the brand." },
          { fr: "Pour elles, travailler en équipe est essentiel.", en: "To them, teamwork is essential." },
          { fr: "Pour nous, la qualité passe avant la quantité.", en: "For us, quality comes before quantity." }
        ]
      },
      {
        fr: "à mon avis",
        ipa: "/a mɔ̃.na.vi/",
        en: "in my opinion · 依我之见",
        note: "Use a possessive determiner before avis: mon, ton, son, notre, votre or leur.",
        examples: [
          { fr: "À mon avis, il vaut mieux attendre demain.", en: "In my opinion, it’s better to wait until tomorrow." },
          { fr: "À votre avis, ce délai est-il réaliste ?", en: "Do you think this time frame is realistic?" },
          { fr: "À leur avis, deux semaines suffisent.", en: "In their opinion, two weeks is enough." }
        ]
      },
      {
        fr: "en ce qui me concerne",
        ipa: "/ɑ̃ sə ki mə kɔ̃.sɛʁn/",
        en: "as far as I’m concerned / as for me · 就我而言",
        note: "Use this phrase to introduce your position or situation. Change the object pronoun before concerne to show who is concerned.",
        examples: [
          { fr: "En ce qui me concerne, je préfère travailler le matin.", en: "As for me, I prefer working in the morning." },
          { fr: "En ce qui nous concerne, le vendredi nous convient mieux.", en: "As far as we’re concerned, Friday works better for us." }
        ]
      },
      {
        fr: "pour ma part",
        ipa: "/puʁ ma paʁ/",
        en: "for my part / as for me · 至于我",
        note: "Use this to give one person’s preference or position in a discussion. The possessive changes with the person, as in pour ma part or pour sa part.",
        examples: [
          { fr: "Pour ma part, je voterai pour la première proposition.", en: "For my part, I’ll vote for the first proposal." },
          { fr: "Pour sa part, elle préfère la deuxième proposition.", en: "For her part, she prefers the second proposal." }
        ]
      },
      {
        fr: "de notre point de vue",
        ipa: "/də nɔtʁ pwɛ̃ də vy/",
        en: "from our point of view · 从我们的角度来看",
        note: "Use de + a possessive determiner + point de vue to show whose perspective you are taking.",
        examples: [
          { fr: "De notre point de vue, le projet est faisable.", en: "From our point of view, the project is feasible." },
          { fr: "De son point de vue, les règles sont trop strictes.", en: "From her point of view, the rules are too strict." }
        ]
      }
    ];

    const reflexivePronounRows = [
      {
        singularZh: "我",
        singularForms: [{ fr: "me / m’", speech: "me", ipa: "/mə/", en: "myself", example: "Je me lave les mains.", exampleEn: "I wash my hands." }],
        pluralZh: "我们",
        pluralForms: [{ fr: "nous", ipa: "/nu/", en: "ourselves", example: "Nous nous levons ensemble.", exampleEn: "We get up together." }]
      },
      {
        singularZh: "你",
        singularForms: [{ fr: "te / t’", speech: "te", ipa: "/tə/", en: "yourself", example: "Tu te lèves tôt.", exampleEn: "You get up early." }],
        pluralZh: "你们",
        pluralForms: [{ fr: "vous", ipa: "/vu/", en: "yourselves", example: "Vous vous habillez vite.", exampleEn: "You get dressed quickly." }]
      },
      {
        singularZh: "他 / 她",
        singularForms: [{ fr: "se / s’", speech: "se", ipa: "/sə/", en: "himself / herself", example: "Il se repose l’après-midi.", exampleEn: "He rests in the afternoon." }],
        pluralZh: "他们 / 她们",
        pluralForms: [{ fr: "se / s’", speech: "se", ipa: "/sə/", en: "themselves", example: "Elles se reposent après le cours.", exampleEn: "They rest after class." }]
      }
    ];

    const coiPronounRows = [
      {
        singularZh: "我",
        singularForms: [{ fr: "me / m’", speech: "me", ipa: "/mə/", en: "to me / for me", example: "Elle me parle.", exampleEn: "She speaks to me." }],
        pluralZh: "我们",
        pluralForms: [{ fr: "nous", ipa: "/nu/", en: "to us / for us", example: "Elle nous parle.", exampleEn: "She speaks to us." }]
      },
      {
        singularZh: "你",
        singularForms: [{ fr: "te / t’", speech: "te", ipa: "/tə/", en: "to you / for you", example: "Je te téléphone.", exampleEn: "I call you." }],
        pluralZh: "你们",
        pluralForms: [{ fr: "vous", ipa: "/vu/", en: "to you / for you", example: "Je vous téléphone demain.", exampleEn: "I will call you tomorrow." }]
      },
      {
        singularZh: "他 / 她",
        singularForms: [{ fr: "lui", ipa: "/lɥi/", en: "to him / to her; for him / for her", example: "Je lui réponds.", exampleEn: "I answer him / her." }],
        pluralZh: "他们 / 她们",
        pluralForms: [{ fr: "leur", ipa: "/lœʁ/", en: "to them / for them", example: "Je leur donne les clés.", exampleEn: "I give them the keys." }]
      }
    ];

    const codPronounRows = [
      {
        singularZh: "我",
        singularForms: [{ fr: "me / m’", speech: "me", ipa: "/mə/", en: "me", example: "Il me voit.", exampleEn: "He sees me." }],
        pluralZh: "我们",
        pluralForms: [{ fr: "nous", ipa: "/nu/", en: "us", example: "Elle nous aide.", exampleEn: "She helps us." }]
      },
      {
        singularZh: "你",
        singularForms: [{ fr: "te / t’", speech: "te", ipa: "/tə/", en: "you", example: "Je te regarde.", exampleEn: "I look at you." }],
        pluralZh: "你们",
        pluralForms: [{ fr: "vous", ipa: "/vu/", en: "you", example: "Je vous invite.", exampleEn: "I invite you." }]
      },
      {
        singularZh: "他 / 她 / 它",
        singularForms: [
          { fr: "le / l’", speech: "le", ipa: "/lə/", en: "him / it masculine", example: "Je le vois.", exampleEn: "I see him / it." },
          { fr: "la / l’", speech: "la", ipa: "/la/", en: "her / it feminine", example: "Je la regarde.", exampleEn: "I look at her / it." }
        ],
        pluralZh: "他们 / 她们 / 它们",
        pluralForms: [{ fr: "les", ipa: "/le/", en: "them", example: "Je les attends.", exampleEn: "I am waiting for them." }]
      }
    ];

    const codTriggerRules = [
      {
        title: "Direct object person",
        pattern: "When the verb acts directly on a person with no à or de, use me / te / le / la / nous / vous / les.",
        examples: [
          { from: "Je vois Marie.", to: "Je la vois.", en: "I see Marie. → I see her." },
          { from: "Il invite Paul.", to: "Il l’invite.", en: "He invites Paul. → He invites him." },
          { from: "Nous aidons nos amis.", to: "Nous les aidons.", en: "We help our friends. → We help them." }
        ]
      },
      {
        title: "Direct object thing",
        pattern: "When a specific thing directly receives the action, replace it with le / la / l’ / les.",
        examples: [
          { from: "Tu lis le message.", to: "Tu le lis.", en: "You read the message. → You read it." },
          { from: "Elle regarde la photo.", to: "Elle la regarde.", en: "She looks at the photo. → She looks at it." },
          { from: "Je prends les clés.", to: "Je les prends.", en: "I take the keys. → I take them." }
        ]
      },
      {
        title: "French direct-object verbs",
        pattern: "Some verbs that feel like they need a preposition in English are direct in French, so they trigger COD.",
        examples: [
          { from: "J’attends le bus.", to: "Je l’attends.", en: "I wait for the bus. → I wait for it." },
          { from: "Tu écoutes ta sœur.", to: "Tu l’écoutes.", en: "You listen to your sister. → You listen to her." },
          { from: "Il regarde le professeur.", to: "Il le regarde.", en: "He looks at the teacher. → He looks at him." }
        ]
      }
    ];

    const codAvoidRules = [
      {
        title: "à + person usually becomes COI",
        pattern: "If the verb points to a person through à, use COI me / te / lui / nous / vous / leur, not COD le / la / les.",
        examples: [
          { from: "Je parle à Marie.", to: "Je lui parle.", avoid: "Not: Je la parle.", en: "I speak to Marie. → I speak to her." },
          { from: "Tu téléphones à Paul.", to: "Tu lui téléphones.", avoid: "Not: Tu le téléphones.", en: "You call Paul. → You call him." },
          { from: "Nous répondons aux enfants.", to: "Nous leur répondons.", avoid: "Not: Nous les répondons.", en: "We answer the children. → We answer them." }
        ]
      },
      {
        title: "de + thing often becomes en",
        pattern: "For de + thing, quantity, or partitive idea, use en rather than COD.",
        examples: [
          { from: "Je parle de ce film.", to: "J’en parle.", avoid: "Not: Je le parle.", en: "I talk about this movie. → I talk about it." },
          { from: "Elle boit de l’eau.", to: "Elle en boit.", avoid: "Not: Elle la boit.", en: "She drinks water. → She drinks some." },
          { from: "Tu as besoin de ce livre.", to: "Tu en as besoin.", avoid: "Not: Tu l’as besoin.", en: "You need this book. → You need it." }
        ]
      },
      {
        title: "After most prepositions, use tonic pronouns",
        pattern: "After avec, chez, pour, sans, devant, and many other prepositions, keep the preposition and use a tonic pronoun.",
        examples: [
          { from: "Je vais avec Paul.", to: "Je vais avec lui.", avoid: "Not: Je le vais avec.", en: "I go with Paul. → I go with him." },
          { from: "Elle est chez Marie.", to: "Elle est chez elle.", avoid: "Not: Elle la est.", en: "She is at Marie’s place. → She is at her place." },
          { from: "Ce cadeau est pour toi.", to: "Ce cadeau est pour toi.", avoid: "Not: Ce cadeau te est.", en: "This gift is for you." }
        ]
      },
      {
        title: "Reflexive or no-object action is not COD",
        pattern: "When the subject acts on itself, use reflexive pronouns; when the verb has no direct object, there is no COD to replace.",
        examples: [
          { from: "Je me lave les mains.", result: "Me belongs to the pronominal verb; les mains is the following direct object.", avoid: "Not normally: Je lave mes mains.", en: "I wash my hands." },
          { from: "Elle met ses vêtements.", to: "Elle s’habille.", avoid: "Elle l’habille means she dresses someone else.", en: "She gets dressed." },
          { from: "Ils se reposent après le cours.", result: "No COD; se belongs to the pronominal verb.", avoid: "Not: Ils les reposent.", en: "They rest after class." }
        ]
      }
    ];

    const codPatternRows = [
      {
        title: "1. Statement",
        placement: "Before the conjugated verb.",
        note: "In a normal sentence, the COD pronoun goes directly before the verb it belongs to.",
        examples: [
          {
            meaning: "see him / it",
            statement: { fr: "Je le vois.", en: "I see him / it." },
            negative: { fr: "Je ne le vois pas.", en: "I do not see him / it." },
            question: { fr: "Le vois-tu ?", en: "Do you see him / it?" }
          },
          {
            meaning: "help us",
            statement: { fr: "Elle nous aide.", en: "She helps us." },
            negative: { fr: "Elle ne nous aide pas.", en: "She does not help us." },
            question: { fr: "Est-ce qu’elle nous aide ?", en: "Does she help us?" }
          },
          {
            meaning: "wait for them",
            statement: { fr: "Nous les attendons.", en: "We wait for them." },
            negative: { fr: "Nous ne les attendons pas.", en: "We do not wait for them." },
            question: { fr: "Les attendons-nous ?", en: "Are we waiting for them?" }
          }
        ]
      },
      {
        title: "2. Imperative",
        placement: "Affirmative command: after the verb with a hyphen. Negative command: before the verb.",
        note: "Special case: me / te become moi / toi in affirmative commands, but return to me / te in negative commands.",
        labels: {
          statement: "Affirmative command",
          negative: "Negative command",
          question: "Question / request"
        },
        examples: [
          {
            meaning: "look at me",
            statement: { fr: "Regarde-moi.", en: "Look at me." },
            negative: { fr: "Ne me regarde pas.", en: "Do not look at me." },
            question: { fr: "Peux-tu me regarder ?", en: "Can you look at me?" }
          },
          {
            meaning: "wait for her",
            statement: { fr: "Attends-la.", en: "Wait for her." },
            negative: { fr: "Ne l’attends pas.", en: "Do not wait for her." },
            question: { fr: "Peux-tu l’attendre ?", en: "Can you wait for her?" }
          },
          {
            meaning: "help them",
            statement: { fr: "Aidez-les.", en: "Help them." },
            negative: { fr: "Ne les aidez pas.", en: "Do not help them." },
            question: { fr: "Pouvez-vous les aider ?", en: "Can you help them?" }
          }
        ]
      },
      {
        title: "3. Verb + infinitive",
        placement: "Before the infinitive, not before the conjugated helper verb.",
        note: "With aller + infinitive, pouvoir + infinitive, il faut + infinitive, etc., place COD before the infinitive.",
        examples: [
          {
            meaning: "going to watch it",
            statement: { fr: "Je vais le regarder.", en: "I am going to watch it." },
            negative: { fr: "Je ne vais pas le regarder.", en: "I am not going to watch it." },
            question: { fr: "Vas-tu le regarder ?", en: "Are you going to watch it?" }
          },
          {
            meaning: "can help me",
            statement: { fr: "Tu peux m’aider.", en: "You can help me." },
            negative: { fr: "Tu ne peux pas m’aider.", en: "You cannot help me." },
            question: { fr: "Peux-tu m’aider ?", en: "Can you help me?" }
          },
          {
            meaning: "must invite them",
            statement: { fr: "Il faut les inviter.", en: "We need to invite them." },
            negative: { fr: "Il ne faut pas les inviter.", en: "We must not invite them." },
            question: { fr: "Faut-il les inviter ?", en: "Do we need to invite them?" }
          }
        ]
      },
      {
        title: "4. Passé composé",
        placement: "Before the auxiliary verb.",
        note: "COD comes before avoir / être in passé composé. When the COD comes before the auxiliary, the past participle agrees with that COD.",
        examples: [
          {
            meaning: "saw her",
            statement: { fr: "Je l’ai vue.", en: "I saw her." },
            negative: { fr: "Je ne l’ai pas vue.", en: "I did not see her." },
            question: { fr: "L’ai-je vue ?", en: "Did I see her?" }
          },
          {
            meaning: "invited them",
            statement: { fr: "Nous les avons invités.", en: "We invited them." },
            negative: { fr: "Nous ne les avons pas invités.", en: "We did not invite them." },
            question: { fr: "Les avons-nous invités ?", en: "Did we invite them?" }
          },
          {
            meaning: "helped us",
            statement: { fr: "Elle nous a aidés.", en: "She helped us." },
            negative: { fr: "Elle ne nous a pas aidés.", en: "She did not help us." },
            question: { fr: "Nous a-t-elle aidés ?", en: "Did she help us?" }
          }
        ]
      }
    ];

    const coiTriggerRules = [
      {
        title: "à + person after verbs like parler",
        pattern: "When the verb asks “to whom?” and the answer is a person, replace à + person with me / te / lui / nous / vous / leur.",
        examples: [
          { from: "Je parle à Marie.", to: "Je lui parle.", en: "I speak to Marie. → I speak to her." },
          { from: "Tu téléphones à Paul.", to: "Tu lui téléphones.", en: "You call Paul. → You call him." },
          { from: "Nous répondons aux enfants.", to: "Nous leur répondons.", en: "We answer the children. → We answer them." }
        ]
      },
      {
        title: "Giving / sending / showing something à + person",
        pattern: "The person who receives the thing is COI. The thing itself stays as the direct object.",
        examples: [
          { from: "Elle donne le livre à son ami.", to: "Elle lui donne le livre.", en: "She gives the book to her friend. → She gives him the book." },
          { from: "J’envoie un message à mes parents.", to: "Je leur envoie un message.", en: "I send a message to my parents. → I send them a message." },
          { from: "Nous montrons la photo à Julie.", to: "Nous lui montrons la photo.", en: "We show the photo to Julie. → We show her the photo." }
        ]
      },
      {
        title: "Request / loan / explain à + person",
        pattern: "Verbs such as demander, prêter, expliquer, and raconter often put the person in COI position.",
        examples: [
          { from: "Il demande l’adresse à la serveuse.", to: "Il lui demande l’adresse.", en: "He asks the waitress for the address. → He asks her for the address." },
          { from: "Je prête mon stylo à Léa.", to: "Je lui prête mon stylo.", en: "I lend my pen to Léa. → I lend her my pen." },
          { from: "Vous expliquez la règle aux étudiants.", to: "Vous leur expliquez la règle.", en: "You explain the rule to the students. → You explain the rule to them." }
        ]
      },
      {
        title: "pour + person as beneficiary",
        pattern: "With verbs such as préparer, acheter, and faire, a person who benefits from the action can be expressed with a COI pronoun. The pronoun goes with the verb and pour drops out.",
        examples: [
          { from: "Je prépare le dîner pour mes parents.", to: "Je leur prépare le dîner.", en: "I prepare dinner for my parents. → I prepare them dinner." },
          { from: "Elle achète un cadeau pour Paul.", to: "Elle lui achète un cadeau.", en: "She buys a gift for Paul. → She buys him a gift." },
          { from: "Tu fais un café pour moi.", to: "Tu me fais un café.", en: "You make coffee for me. → You make me coffee." }
        ]
      }
    ];

    const coiAvoidRules = [
      {
        title: "Penser à and tenir à with a person",
        pattern: "Use a tonic pronoun (moi, toi, lui, elle, nous, vous, eux, or elles) after à. With these verbs, use y for a thing or idea, as in J’y pense.",
        examples: [
          { from: "Je pense à Marie.", to: "Je pense à elle.", avoid: "Not: Je lui pense.", en: "I think about Marie. → I think about her.", zh: "我想到 Marie。→ 我想到她。" },
          { from: "Il tient à ses parents.", to: "Il tient à eux.", avoid: "Not: Il leur tient.", en: "He cares about his parents. → He cares about them.", zh: "他很在乎父母。→ 他很在乎他们。" },
          { from: "Nous pensons à toi.", to: "Nous pensons à toi.", avoid: "Not: Nous te pensons.", en: "We are thinking about you.", zh: "我们在想你。" }
        ]
      },
      {
        title: "Être à, faire attention à, and avoir affaire à",
        pattern: "Use à + a tonic pronoun for the owner in être à and for a person in faire attention à or avoir affaire à.",
        examples: [
          { from: "Ce vélo est à Léa.", to: "Ce vélo est à elle.", en: "This bike belongs to Léa. → This bike belongs to her.", zh: "这辆自行车是 Léa 的。→ 这辆自行车是她的。" },
          { from: "Fais attention à ton petit frère.", to: "Fais attention à lui.", en: "Keep an eye on your little brother. → Keep an eye on him.", zh: "留意你弟弟。→ 留意他。" },
          { from: "Tu as affaire à la directrice.", to: "Tu as affaire à elle.", en: "You’re dealing with the director. → You’re dealing with her.", zh: "你在跟那位主管打交道。→ 你在跟她打交道。" }
        ]
      },
      {
        title: "Pronominal verbs with à + person",
        pattern: "With se fier à, s’habituer à, s’intéresser à, s’opposer à, and s’adresser à, keep the reflexive pronoun with the verb and use à + a tonic pronoun for the other person.",
        examples: [
          { from: "On peut se fier à Clara.", to: "On peut se fier à elle.", en: "We can trust Clara. → We can trust her.", zh: "可以信赖 Clara。→ 可以信赖她。" },
          { from: "Lina s’est habituée à ses nouveaux collègues.", to: "Lina s’est habituée à eux.", en: "Lina got used to her new colleagues. → Lina got used to them.", zh: "Lina 已经习惯和新同事相处了。→ Lina 已经习惯和他们相处了。" },
          { from: "La journaliste s’intéresse à ces deux actrices.", to: "La journaliste s’intéresse à elles.", en: "The journalist is interested in these two actresses. → The journalist is interested in them.", zh: "这位记者关注这两位女演员。→ 这位记者关注她们。" },
          { from: "Plusieurs élus s’opposent au maire.", to: "Plusieurs élus s’opposent à lui.", en: "Several elected officials oppose the mayor. → Several elected officials oppose him.", zh: "几位民选官员反对市长。→ 几位民选官员反对他。" },
          { from: "Adressez-vous à la réceptionniste.", to: "Adressez-vous à elle.", en: "Speak to the receptionist. → Speak to her.", zh: "请找前台接待员。→ 请找她。" }
        ]
      },
      {
        title: "Direct object, not indirect object",
        pattern: "If the person directly receives the action with no à/pour pattern, use COD pronouns le / la / les instead.",
        examples: [
          { from: "Je vois Marie.", to: "Je la vois.", avoid: "Not: Je lui vois.", en: "I see Marie. → I see her." },
          { from: "Il invite Paul.", to: "Il l’invite.", avoid: "Not: Il lui invite.", en: "He invites Paul. → He invites him." },
          { from: "Nous attendons nos amis.", to: "Nous les attendons.", avoid: "Not: Nous leur attendons.", en: "We wait for our friends. → We wait for them." }
        ]
      },
      {
        title: "French direct-object verbs that mislead English learners",
        pattern: "Some verbs that feel indirect in English are direct in French. Learn the French verb pattern first.",
        examples: [
          { from: "J’aide Paul.", to: "Je l’aide.", avoid: "Not: Je lui aide.", en: "I help Paul. → I help him." },
          { from: "Elle écoute son professeur.", to: "Elle l’écoute.", avoid: "Not: Elle lui écoute.", en: "She listens to her teacher. → She listens to him / her." },
          { from: "Tu regardes ta sœur.", to: "Tu la regardes.", avoid: "Not: Tu lui regardes.", en: "You look at your sister. → You look at her." }
        ]
      },
      {
        title: "Intransitive verb: no object to replace",
        pattern: "If the verb has no object or recipient, there is no COI pronoun to insert.",
        examples: [
          { from: "Je dors.", result: "No COI replacement.", avoid: "Not: Je lui dors.", en: "I sleep." },
          { from: "Elle arrive demain.", result: "No COI replacement.", avoid: "Not: Elle lui arrive demain.", en: "She arrives tomorrow." },
          { from: "Nous partons tôt.", result: "No COI replacement.", avoid: "Not: Nous leur partons tôt.", en: "We leave early." }
        ]
      },
      {
        title: "à + place or à + thing: usually y",
        pattern: "Many complements that name a place, thing, or idea after à can be replaced by y.",
        examples: [
          { from: "Je vais à Paris.", to: "J’y vais.", avoid: "Not: Je lui vais.", en: "I am going to Paris. → I am going there." },
          { from: "Je pense à ce problème.", to: "J’y pense.", avoid: "Not: Je lui pense.", en: "I think about this problem. → I think about it." },
          { from: "Elle s’intéresse à ce cours.", to: "Elle s’y intéresse.", avoid: "Not: Elle lui s’intéresse.", en: "She is interested in this class. → She is interested in it." }
        ]
      },
      {
        title: "de + noun/person is not COI",
        pattern: "For de + thing, often use en. For de + person, usually keep de + tonic pronoun.",
        examples: [
          { from: "Je parle de ce film.", to: "J’en parle.", avoid: "Not: Je lui parle.", en: "I talk about this movie. → I talk about it." },
          { from: "Je parle de Marie.", to: "Je parle d’elle.", avoid: "Not: Je lui parle.", en: "I talk about Marie. → I talk about her." },
          { from: "Tu as besoin de ton frère.", to: "Tu as besoin de lui.", avoid: "Not: Tu lui as besoin.", en: "You need your brother. → You need him." }
        ]
      },
      {
        title: "Real prepositional phrases stay after the preposition",
        pattern: "After prepositions such as avec, chez, sans, devant, and many pour phrases, use tonic pronouns instead.",
        examples: [
          { from: "Je viens avec Paul.", to: "Je viens avec lui.", avoid: "Not: Je lui viens.", en: "I come with Paul. → I come with him." },
          { from: "Je suis chez mes amis.", to: "Je suis chez eux.", avoid: "Not: Je leur suis.", en: "I am at my friends’ place. → I am at their place." },
          { from: "Ce cadeau est pour toi.", to: "Ce cadeau est pour toi.", avoid: "Not: Ce cadeau te est.", en: "This gift is for you." }
        ]
      }
    ];

    const coiPatternRows = [
      {
        title: "Simple tense and negation",
        placement: "subject + COI + verb",
        note: "In a negative sentence, use ne + COI + verb + pas. The COI also stays before the verb in a question.",
        noteZh: "否定句的顺序是 ne + 间接宾语代词 + 动词 + pas。变成疑问句时，代词仍在动词前。",
        examples: [
          {
            meaning: "speak to him / her",
            statement: { fr: "Je lui parle.", en: "I speak to him / her.", zh: "我跟他／她说话。" },
            negative: { fr: "Je ne lui parle pas.", en: "I do not speak to him / her.", zh: "我不跟他／她说话。" },
            question: { fr: "Est-ce que je lui parle ?", en: "Do I speak to him / her?", zh: "我跟他／她说话吗？" }
          },
          {
            meaning: "answer them",
            statement: { fr: "Nous leur répondons.", en: "We answer them." },
            negative: { fr: "Nous ne leur répondons pas.", en: "We do not answer them." },
            question: { fr: "Leur répondons-nous ?", en: "Do we answer them?" }
          },
          {
            meaning: "call me",
            statement: { fr: "Elle me téléphone.", en: "She calls me." },
            negative: { fr: "Elle ne me téléphone pas.", en: "She does not call me." },
            question: { fr: "Est-ce qu’elle me téléphone ?", en: "Does she call me?" }
          }
        ]
      },
      {
        title: "Imperative",
        placement: "Affirmative command: after the verb with a hyphen. Negative command: before the verb.",
        note: "Special case: me / te become moi / toi in affirmative commands, but return to me / te in negative commands.",
        labels: {
          statement: "Affirmative command",
          negative: "Negative command",
          question: "Question / request"
        },
        examples: [
          {
            meaning: "talk to me",
            statement: { fr: "Parle-moi.", en: "Talk to me." },
            negative: { fr: "Ne me parle pas.", en: "Do not talk to me." },
            question: { fr: "Peux-tu me parler ?", en: "Can you talk to me?" }
          },
          {
            meaning: "give him / her the book",
            statement: { fr: "Donne-lui le livre.", en: "Give him / her the book." },
            negative: { fr: "Ne lui donne pas le livre.", en: "Do not give him / her the book." },
            question: { fr: "Peux-tu lui donner le livre ?", en: "Can you give him / her the book?" }
          },
          {
            meaning: "answer them",
            statement: { fr: "Répondez-leur.", en: "Answer them." },
            negative: { fr: "Ne leur répondez pas.", en: "Do not answer them." },
            question: { fr: "Pouvez-vous leur répondre ?", en: "Can you answer them?" }
          }
        ]
      },
      {
        title: "Passé composé of the main verb",
        placement: "subject + COI + auxiliary + past participle",
        note: "Before avoir, me and te become m’ and t’. The subject determines the form of avoir. In the negative, use ne + COI + auxiliary + pas + past participle. A COI has no effect on past-participle agreement.",
        noteZh: "代词放在助动词前。me 和 te 在 avoir 的变位形式前省音为 m’ 和 t’。avoir 按主语变位。否定句的 pas 放在助动词后。间接宾语代词不影响过去分词的配合。",
        examples: [
          {
            meaning: "spoke to him / her",
            statement: { fr: "Je lui ai parlé.", en: "I spoke to him / her.", zh: "我跟他／她说过话。" },
            negative: { fr: "Je ne lui ai pas parlé.", en: "I did not speak to him / her.", zh: "我没跟他／她说话。" },
            question: { fr: "Lui ai-je parlé ?", en: "Did I speak to him / her?", zh: "我跟他／她说过话吗？" }
          },
          {
            meaning: "sent them a message",
            statement: { fr: "Elle leur a envoyé un message.", en: "She sent them a message." },
            negative: { fr: "Elle ne leur a pas envoyé de message.", en: "She did not send them a message." },
            question: { fr: "Leur a-t-elle envoyé un message ?", en: "Did she send them a message?" }
          },
          {
            meaning: "answered him / her",
            statement: { fr: "Nous lui avons répondu.", en: "We answered him / her." },
            negative: { fr: "Nous ne lui avons pas répondu.", en: "We did not answer him / her." },
            question: { fr: "Lui avons-nous répondu ?", en: "Did we answer him / her?" }
          }
        ],
        coiPersonExamples: [
          {
            form: "me / m’", meaningZh: "跟我",
            examples: [
              {
                statement: { fr: "Tu m’as parlé.", en: "You spoke to me.", zh: "你跟我说过话。" },
                negative: { fr: "Tu ne m’as pas parlé.", en: "You didn’t speak to me.", zh: "你没跟我说话。" }
              },
              {
                statement: { fr: "Elle m’a parlé.", en: "She spoke to me.", zh: "她跟我说过话。" },
                negative: { fr: "Elle ne m’a pas parlé.", en: "She didn’t speak to me.", zh: "她没跟我说话。" }
              }
            ]
          },
          {
            form: "te / t’", meaningZh: "跟你",
            examples: [
              {
                statement: { fr: "Je t’ai parlé.", en: "I spoke to you.", zh: "我跟你说过话。" },
                negative: { fr: "Je ne t’ai pas parlé.", en: "I didn’t speak to you.", zh: "我没跟你说话。" }
              },
              {
                statement: { fr: "On t’a parlé.", en: "We spoke to you.", zh: "我们跟你说过话。" },
                negative: { fr: "On ne t’a pas parlé.", en: "We didn’t speak to you.", zh: "我们没跟你说话。" }
              }
            ]
          },
          {
            form: "lui", meaningZh: "跟他／她",
            examples: [
              {
                statement: { fr: "Je lui ai parlé.", en: "I spoke to him / her.", zh: "我跟他／她说过话。" },
                negative: { fr: "Je ne lui ai pas parlé.", en: "I didn’t speak to him / her.", zh: "我没跟他／她说话。" }
              },
              {
                statement: { fr: "Vous lui avez parlé.", en: "You spoke to him / her.", zh: "您跟他／她说过话。" },
                negative: { fr: "Vous ne lui avez pas parlé.", en: "You didn’t speak to him / her.", zh: "您没跟他／她说话。" }
              }
            ]
          },
          {
            form: "nous", meaningZh: "跟我们",
            examples: [
              {
                statement: { fr: "Il nous a parlé.", en: "He spoke to us.", zh: "他跟我们说过话。" },
                negative: { fr: "Il ne nous a pas parlé.", en: "He didn’t speak to us.", zh: "他没跟我们说话。" }
              },
              {
                statement: { fr: "Elles nous ont parlé.", en: "They spoke to us.", zh: "她们跟我们说过话。" },
                negative: { fr: "Elles ne nous ont pas parlé.", en: "They didn’t speak to us.", zh: "她们没跟我们说话。" }
              }
            ]
          },
          {
            form: "vous", meaningZh: "跟您／你们",
            examples: [
              {
                statement: { fr: "Nous vous avons parlé.", en: "We spoke to you.", zh: "我们跟你们说过话。" },
                negative: { fr: "Nous ne vous avons pas parlé.", en: "We didn’t speak to you.", zh: "我们没跟你们说话。" }
              },
              {
                statement: { fr: "Ils vous ont parlé.", en: "They spoke to you.", zh: "他们跟您说过话。" },
                negative: { fr: "Ils ne vous ont pas parlé.", en: "They didn’t speak to you.", zh: "他们没跟您说话。" }
              }
            ]
          },
          {
            form: "leur", meaningZh: "跟他们／她们",
            examples: [
              {
                statement: { fr: "Je leur ai parlé.", en: "I spoke to them.", zh: "我跟他们／她们说过话。" },
                negative: { fr: "Je ne leur ai pas parlé.", en: "I didn’t speak to them.", zh: "我没跟他们／她们说话。" }
              },
              {
                statement: { fr: "Tu leur as parlé.", en: "You spoke to them.", zh: "你跟他们／她们说过话。" },
                negative: { fr: "Tu ne leur as pas parlé.", en: "You didn’t speak to them.", zh: "你没跟他们／她们说话。" }
              }
            ]
          }
        ]
      },
      {
        title: "COD and COI together",
        placement: "le / la / les + lui / leur, or me / te / nous / vous + le / la / les",
        note: "Both pronouns stay together before their verb or its auxiliary. In Je la lui ai expliquée, expliquée agrees with la (la recette). In J’ai pu la lui expliquer, la and lui both belong to expliquer.",
        noteZh: "两个代词放在一起。例句中 la 指 la recette，lui 指听解释的人。expliquée 与提前的 la 配合。用了情态动词 pu 时，la lui 一起放在 expliquer 前。",
        examples: [
          {
            meaning: "explained the recipe to him / her",
            statement: { fr: "Je la lui ai expliquée.", en: "I explained it to him / her.", zh: "我把那道菜的做法解释给他／她听了。" },
            negative: { fr: "Je ne la lui ai pas expliquée.", en: "I didn’t explain it to him / her.", zh: "我没把那道菜的做法解释给他／她听。" },
            question: { fr: "Est-ce que je la lui ai expliquée ?", en: "Did I explain it to him / her?", zh: "我把那道菜的做法解释给他／她听了吗？" }
          },
          {
            meaning: "managed to explain the recipe to him / her",
            statement: { fr: "J’ai pu la lui expliquer.", en: "I was able to explain it to him / her.", zh: "我得以把那道菜的做法解释给他／她听。" },
            negative: { fr: "Je n’ai pas pu la lui expliquer.", en: "I wasn’t able to explain it to him / her.", zh: "我没能把那道菜的做法解释给他／她听。" },
            question: { fr: "Est-ce que j’ai pu la lui expliquer ?", en: "Was I able to explain it to him / her?", zh: "我当时能把那道菜的做法解释给他／她听吗？" }
          },
          {
            meaning: "wants to show it to me",
            statement: { fr: "Elle veut me le montrer.", en: "She wants to show it to me.", zh: "她想把它给我看。" },
            negative: { fr: "Elle ne veut pas me le montrer.", en: "She doesn’t want to show it to me.", zh: "她不想把它给我看。" },
            question: { fr: "Veut-elle me le montrer ?", en: "Does she want to show it to me?", zh: "她想把它给我看吗？" }
          }
        ]
      }
    ];

    const coiModalPatternRows = [
      {
        title: "Present-tense modal + infinitive",
        placement: "subject + modal + COI + infinitive",
        note: "Me and te become m’ and t’ before a vowel or silent h. The same placement works with il faut + infinitive.",
        noteZh: "me、te 在元音或哑音 h 前省音，如 m’écrire。il faut + 不定式也用相同的位置。",
        examples: [
          {
            meaning: "can give me your number",
            statement: { fr: "Tu peux me donner ton numéro.", en: "You can give me your number.", zh: "你可以把你的号码给我。" },
            negative: { fr: "Tu ne peux pas me donner ton numéro.", en: "You cannot give me your number.", zh: "你不能把你的号码给我。" },
            question: { fr: "Peux-tu me donner ton numéro ?", en: "Can you give me your number?", zh: "你能把你的号码给我吗？" }
          },
          {
            meaning: "must write to them",
            statement: { fr: "Elle doit leur écrire.", en: "She must write to them.", zh: "她必须给他们写信。" },
            negative: { fr: "Elle ne doit pas leur écrire.", en: "She must not write to them.", zh: "她不能给他们写信。" },
            question: { fr: "Doit-elle leur écrire ?", en: "Does she have to write to them?", zh: "她必须给他们写信吗？" }
          },
          {
            meaning: "must answer them",
            statement: { fr: "Il faut leur répondre.", en: "We need to answer them.", zh: "我们得回复他们。" },
            negative: { fr: "Il ne faut pas leur répondre.", en: "We must not answer them.", zh: "我们不能回复他们。" },
            question: { fr: "Faut-il leur répondre ?", en: "Do we need to answer them?", zh: "我们得回复他们吗？" }
          }
        ],
        coiPersonExamplesTitle: "COI with pouvoir, devoir, and vouloir",
        coiPersonExamples: [
          {
            form: "me / m’", meaningZh: "我",
            examples: [{
              statement: { fr: "Tu peux m’écrire.", en: "You can write to me.", zh: "你可以给我写信。" },
              negative: { fr: "Tu ne peux pas m’écrire.", en: "You can’t write to me.", zh: "你没法给我写信。" }
            }]
          },
          {
            form: "te / t’", meaningZh: "你",
            examples: [{
              statement: { fr: "Je veux te parler.", en: "I want to talk to you.", zh: "我想跟你说话。" },
              negative: { fr: "Je ne veux pas te parler.", en: "I don’t want to talk to you.", zh: "我不想跟你说话。" }
            }]
          },
          {
            form: "lui", meaningZh: "他／她",
            examples: [{
              statement: { fr: "Elle doit lui répondre.", en: "She has to reply to him / her.", zh: "她得回复他／她。" },
              negative: { fr: "Elle ne doit pas lui répondre.", en: "She must not reply to him / her.", zh: "她不能回复他／她。" }
            }]
          },
          {
            form: "nous", meaningZh: "我们",
            examples: [{
              statement: { fr: "Vous pouvez nous écrire.", en: "You can write to us.", zh: "您可以给我们写信。" },
              negative: { fr: "Vous ne pouvez pas nous écrire.", en: "You can’t write to us.", zh: "您没法给我们写信。" }
            }]
          },
          {
            form: "vous", meaningZh: "您／你们",
            examples: [{
              statement: { fr: "Nous devons vous parler.", en: "We have to talk to you.", zh: "我们得和您谈谈。" },
              negative: { fr: "Nous ne devons pas vous parler.", en: "We must not talk to you.", zh: "我们不能和您说话。" }
            }]
          },
          {
            form: "leur", meaningZh: "他们／她们",
            examples: [{
              statement: { fr: "Ils veulent leur répondre.", en: "They want to reply to them.", zh: "他们想给对方回复。" },
              negative: { fr: "Ils ne veulent pas leur répondre.", en: "They don’t want to reply to them.", zh: "他们不想给对方回复。" }
            }]
          }
        ]
      },
      {
        title: "Modal in the passé composé + infinitive",
        placement: "subject + auxiliary + modal participle + COI + infinitive",
        note: "In a negative sentence, ne … pas or ne … jamais surrounds the modal’s auxiliary. The COI goes directly before its infinitive.",
        noteZh: "情态动词用复合过去时，ne … pas 或 ne … jamais 夹住它的助动词。lui 属于 parler，所以放在 parler 前。",
        examples: [
          {
            meaning: "managed to speak to him / her",
            statement: { fr: "J’ai pu lui parler.", en: "I was able to speak to him / her.", zh: "我得以跟他／她说话。" },
            negative: { fr: "Je n’ai pas pu lui parler.", en: "I wasn’t able to speak to him / her.", zh: "我没能跟他／她说话。" },
            question: { fr: "Est-ce que j’ai pu lui parler ?", en: "Was I able to speak to him / her?", zh: "我当时能跟他／她说话吗？" }
          },
          {
            meaning: "wanted to answer them",
            statement: { fr: "Elle a voulu leur répondre.", en: "She wanted to answer them.", zh: "她当时想回复他们。" },
            negative: { fr: "Elle n’a jamais voulu leur répondre.", en: "She never wanted to answer them.", zh: "她从来都没想过要回复他们。" },
            question: { fr: "A-t-elle voulu leur répondre ?", en: "Did she want to answer them?", zh: "她当时想回复他们吗？" }
          }
        ]
      }
    ];

    const coiNearTimeRows = [
      {
        form: "me", meaningZh: "我",
        examples: [
          {
            statement: { fr: "Tu vas me parler.", en: "You’re going to talk to me.", zh: "你要跟我说话。" },
            negative: { fr: "Tu ne vas pas me parler.", en: "You aren’t going to talk to me.", zh: "你不会跟我说话。" }
          },
          {
            statement: { fr: "Tu viens de me parler.", en: "You just spoke to me.", zh: "你刚跟我说过话。" },
            negative: { fr: "Tu ne viens pas de me parler.", en: "It wasn’t just now that you spoke to me.", zh: "你不是刚刚跟我说的。" }
          }
        ]
      },
      {
        form: "te", meaningZh: "你",
        examples: [
          {
            statement: { fr: "Je vais te parler.", en: "I’m going to talk to you.", zh: "我要跟你说话。" },
            negative: { fr: "Je ne vais pas te parler.", en: "I’m not going to talk to you.", zh: "我不会跟你说话。" }
          },
          {
            statement: { fr: "Je viens de te parler.", en: "I just spoke to you.", zh: "我刚跟你说过话。" },
            negative: { fr: "Je ne viens pas de te parler. Je t’ai parlé ce matin.", en: "It wasn’t just now that I spoke to you. I spoke to you this morning.", zh: "我不是刚刚跟你说的。我是今天早上跟你说的。" }
          }
        ]
      },
      {
        form: "lui", meaningZh: "他／她",
        examples: [
          {
            statement: { fr: "Je vais lui téléphoner.", en: "I’m going to call him / her.", zh: "我要给他／她打电话。" },
            negative: { fr: "Je ne vais pas lui téléphoner.", en: "I’m not going to call him / her.", zh: "我不会给他／她打电话。" },
            question: { fr: "Vais-je lui téléphoner ?", en: "Am I going to call him / her?", zh: "我要给他／她打电话吗？" }
          },
          {
            statement: { fr: "Il vient de lui téléphoner.", en: "He just called him / her.", zh: "他刚给那个人打了电话。" },
            negative: { fr: "Il ne vient pas de lui téléphoner. Il lui a téléphoné hier.", en: "It wasn’t just now that he called. He called him / her yesterday.", zh: "他不是刚刚打的。他是昨天给那个人打的电话。" }
          }
        ]
      },
      {
        form: "nous", meaningZh: "我们",
        examples: [
          {
            statement: { fr: "Vous allez nous parler.", en: "You’re going to talk to us.", zh: "您要跟我们说话。" },
            negative: { fr: "Vous n’allez pas nous parler.", en: "You aren’t going to talk to us.", zh: "您不会跟我们说话。" }
          },
          {
            statement: { fr: "Vous venez de nous parler.", en: "You just spoke to us.", zh: "您刚跟我们说过话。" },
            negative: { fr: "Vous ne venez pas de nous parler.", en: "It wasn’t just now that you spoke to us.", zh: "您不是刚刚跟我们说的。" }
          }
        ]
      },
      {
        form: "vous", meaningZh: "您／你们",
        examples: [
          {
            statement: { fr: "Nous allons vous parler.", en: "We’re going to talk to you.", zh: "我们要跟您说话。" },
            negative: { fr: "Nous n’allons pas vous parler.", en: "We aren’t going to talk to you.", zh: "我们不会跟您说话。" }
          },
          {
            statement: { fr: "Nous venons de vous parler.", en: "We just spoke to you.", zh: "我们刚跟您说过话。" },
            negative: { fr: "Nous ne venons pas de vous parler.", en: "It wasn’t just now that we spoke to you.", zh: "我们不是刚刚跟您说的。" }
          }
        ]
      },
      {
        form: "leur", meaningZh: "他们／她们",
        examples: [
          {
            statement: { fr: "Ils vont leur parler.", en: "They’re going to talk to them.", zh: "他们要跟对方说话。" },
            negative: { fr: "Ils ne vont pas leur parler.", en: "They aren’t going to talk to them.", zh: "他们不会跟对方说话。" }
          },
          {
            statement: { fr: "Ils viennent de leur parler.", en: "They just spoke to them.", zh: "他们刚跟对方说过话。" },
            negative: { fr: "Ils ne viennent pas de leur parler.", en: "It wasn’t just now that they spoke to them.", zh: "他们不是刚刚跟对方说的。" }
          }
        ]
      }
    ];

    const tonicPronounUsageRules = [
      {
        rule: "Soi / soi-même：泛指自己",
        pattern: "Use soi after a preposition when it refers back to a general or indefinite subject, such as on (people in general), chacun, or personne. It also appears with an infinitive used generally. Soi-même adds emphasis: oneself. For a specific person, normally use lui / elle or lui-même / elle-même instead.",
        examples: [
          {
            lines: [
              { fr: "On doit avoir confiance en soi.", en: "One must have confidence in oneself." },
              { fr: "Elle doit avoir confiance en elle.", en: "She must have confidence in herself." }
            ]
          },
          {
            lines: [
              { fr: "Chacun a besoin de temps pour soi.", en: "Everyone needs time for themselves." }
            ]
          },
          {
            lines: [
              { fr: "Il est agréable de travailler chez soi.", en: "It is pleasant to work at home." }
            ]
          },
          {
            lines: [
              { fr: "On peut apprendre à le faire soi-même.", en: "One can learn to do it oneself." },
              { fr: "Marie peut apprendre à le faire elle-même.", en: "Marie can learn to do it herself." }
            ]
          }
        ]
      },
      {
        rule: "用在 c’est / ce sont 后",
        pattern: "Use tonic pronouns after c’est / ce sont, especially when answering “who?”",
        examples: [
          {
            lines: [
              { fr: "Qui est-ce ?", en: "Who is it?" },
              { fr: "C’est moi.", en: "It’s me." }
            ]
          },
          {
            lines: [
              { fr: "Ce sont eux.", en: "It’s them." }
            ]
          },
          {
            lines: [
              { fr: "Qui est à la porte ?", en: "Who is at the door?" },
              { fr: "C’est nous.", en: "It’s us." }
            ]
          },
          {
            lines: [
              { fr: "Est-ce que c’est toi sur la photo ?", en: "Is that you in the photo?" }
            ]
          },
          {
            lines: [
              { fr: "Ce sont elles, mes amies.", en: "It’s them, my friends." }
            ]
          }
        ]
      },
      {
        rule: "用在没有谓语的省略句中",
        pattern: "Use them when the pronoun stands alone in a short answer or elliptical sentence.",
        examples: [
          {
            lines: [
              { fr: "Je vais à l’école.", en: "I am going to school." },
              { fr: "Moi aussi.", en: "Me too." }
            ]
          },
          {
            lines: [
              { fr: "Il est japonais, et vous ?", en: "He is Japanese, and you?" }
            ]
          },
          {
            lines: [
              { fr: "Est-ce que tu viens avec nous ?", en: "Are you coming with us?" },
              { fr: "Oui, moi aussi.", en: "Yes, me too." }
            ]
          },
          {
            lines: [
              { fr: "Moi, non.", en: "Me, no." }
            ]
          },
          {
            lines: [
              { fr: "Et toi ?", en: "And you?" }
            ]
          }
        ]
      },
      {
        rule: "强调另一个人称代词",
        pattern: "Place the tonic pronoun before a subject pronoun to emphasize or contrast people.",
        examples: [
          {
            lines: [
              { fr: "Moi, je suis chinois.", en: "Me, I am Chinese." }
            ]
          },
          {
            lines: [
              { fr: "Il est français, mais elle, elle est italienne.", en: "He is French, but she is Italian." }
            ]
          },
          {
            lines: [
              { fr: "Toi, tu parles français.", en: "You, you speak French." }
            ]
          },
          {
            lines: [
              { fr: "Nous, nous habitons ici.", en: "We live here." }
            ]
          },
          {
            lines: [
              { fr: "Eux, ils vont au marché.", en: "They are going to the market." }
            ]
          }
        ]
      },
      {
        rule: "用在介词之后",
        pattern: "Use them after prepositions like avec, pour, and chez. With parler à, neutral replacement uses lui / leur; keep à elle / à elles only for emphasis or contrast.",
        examples: [
          {
            lines: [
              { fr: "Est-ce qu’ils vont avec nous ?", en: "Are they going with us?" }
            ]
          },
          {
            lines: [
              { fr: "J’ai un cadeau pour toi.", en: "I have a gift for you." }
            ]
          },
          {
            lines: [
              { fr: "Je suis chez moi.", en: "I am at my place." }
            ]
          },
          {
            lines: [
              { fr: "À qui parles-tu ?", en: "Who are you speaking to?" },
              { fr: "Je leur parle.", en: "I am speaking to them." },
              { fr: "Je parle à elles, pas à eux.", en: "I am speaking to them, not to the men / mixed group." }
            ]
          },
          {
            lines: [
              { fr: "Elle vient avec moi.", en: "She is coming with me." }
            ]
          },
          {
            lines: [
              { fr: "Ce livre est pour lui.", en: "This book is for him." }
            ]
          },
          {
            lines: [
              { fr: "Nous mangeons chez eux.", en: "We are eating at their place." }
            ]
          },
          {
            lines: [
              { fr: "Je pense à toi.", en: "I am thinking of you." }
            ]
          }
        ]
      }
    ];
