(function registerPronominalVerbData(global) {
  "use strict";

  const FR = global.FR;
  if (!FR || !FR.data) return;

  const TYPE_ORDER = ["reflexive", "reciprocal", "passive", "essential"];
  const MATRIX_PRONOUNS = ["je", "nous", "tu", "vous", "il", "ils", "elle", "elles"];

  const imperfectIpaProfiles = Object.freeze({
    sExprimer: Object.freeze({ common: "ɛk.spʁi.mɛ", nous: "ɛk.spʁi.mjɔ̃", vous: "ɛk.spʁi.mje" }),
    sInscrire: Object.freeze({ common: "ɛ̃s.kʁi.vɛ", nous: "ɛ̃s.kʁi.vjɔ̃", vous: "ɛ̃s.kʁi.vje" }),
    sEmpecher: Object.freeze({ common: "ɑ̃.pɛ.ʃɛ", nous: "ɑ̃.pɛ.ʃjɔ̃", vous: "ɑ̃.pɛ.ʃje" }),
    seRencontrer: Object.freeze({"common":"ʁɑ̃.kɔ̃.tʁɛ","nous":"ʁɑ̃.kɔ̃.tʁi.jɔ̃","vous":"ʁɑ̃.kɔ̃.tʁi.je"}),
    seDonner: Object.freeze({"common":"dɔ.nɛ","nous":"dɔ.njɔ̃","vous":"dɔ.nje"}),
    sOffrir: Object.freeze({"common":"ɔ.fʁɛ","nous":"ɔ.fʁi.jɔ̃","vous":"ɔ.fʁi.je"}),
    seReveiller: Object.freeze({"common":"ʁe.ve.jɛ","nous":"ʁe.vejjɔ̃","vous":"ʁe.vejje"}),
    sEnerver: Object.freeze({"common":"e.nɛʁ.vɛ","nous":"e.nɛʁ.vjɔ̃","vous":"e.nɛʁ.vje"}),
    sAmuser: Object.freeze({"common":"a.my.zɛ","nous":"a.my.zjɔ̃","vous":"a.my.zje"}),
    seDevelopper: Object.freeze({"common":"de.və.lɔ.pɛ","nous":"de.və.lɔ.pjɔ̃","vous":"de.və.lɔ.pje"}),
    seConcentrer: Object.freeze({ common: "kɔ̃.sɑ̃.tʁɛ", nous: "kɔ̃.sɑ̃.tʁi.jɔ̃", vous: "kɔ̃.sɑ̃.tʁi.je" }),
    sArreter: Object.freeze({ common: "a.ʁɛ.tɛ", nous: "a.ʁɛ.tjɔ̃", vous: "a.ʁɛ.tje" }),
    sAdapter: Object.freeze({ common: "a.dap.tɛ", nous: "a.dap.tjɔ̃", vous: "a.dap.tje" }),
    seSouhaiter: Object.freeze({ common: "swe.tɛ", nous: "swe.tjɔ̃", vous: "swe.tje" }),
    seControler: Object.freeze({ common: "kɔ̃.tʁo.lɛ", nous: "kɔ̃.tʁo.ljɔ̃", vous: "kɔ̃.tʁo.lje" }),
    sAbonner: Object.freeze({ common: "a.bɔ.nɛ", nous: "a.bɔ.njɔ̃", vous: "a.bɔ.nje" }),
    sOccuper: Object.freeze({ common: "ɔ.ky.pɛ", nous: "ɔ.ky.pjɔ̃", vous: "ɔ.ky.pje" }),
    seLaver: Object.freeze({ common: "la.vɛ", nous: "la.vjɔ̃", vous: "la.vje" }),
    seLever: Object.freeze({ common: "lə.vɛ", nous: "lə.vjɔ̃", vous: "lə.vje" }),
    seReposer: Object.freeze({ common: "ʁə.po.zɛ", nous: "ʁə.po.zjɔ̃", vous: "ʁə.po.zje" }),
    sAppeler: Object.freeze({ common: "a.pə.lɛ", nous: "a.pə.ljɔ̃", vous: "a.pə.lje" }),
    sHabiller: Object.freeze({ common: "a.bi.jɛ", nous: "a.bij.jɔ̃", vous: "a.bij.je" }),
    seTrouver: Object.freeze({ common: "tʁu.vɛ", nous: "tʁu.vjɔ̃", vous: "tʁu.vje" }),
    sePasser: Object.freeze({ common: "pa.sɛ", nous: "pa.sjɔ̃", vous: "pa.sje" }),
    sePromener: Object.freeze({ common: "pʁɔm.nɛ", nous: "pʁɔm.njɔ̃", vous: "pʁɔm.nje" }),
    seRappeler: Object.freeze({ common: "ʁa.pə.lɛ", nous: "ʁa.pə.ljɔ̃", vous: "ʁa.pə.lje", participle: "ʁa.pə.le" }),
    sAimer: Object.freeze({ common: "ɛ.mɛ", nous: "ɛ.mjɔ̃", vous: "ɛ.mje" }),
    seConnaitre: Object.freeze({ common: "kɔ.nɛ.sɛ", nous: "kɔ.nɛ.sjɔ̃", vous: "kɔ.nɛ.sje" }),
    seMarier: Object.freeze({ common: "ma.ʁjɛ", nous: "ma.ʁij.jɔ̃", vous: "ma.ʁij.je" }),
    seVoir: Object.freeze({ common: "vwa.jɛ", nous: "vwaj.jɔ̃", vous: "vwaj.je" }),
    seRegarder: Object.freeze({ common: "ʁə.ɡaʁ.dɛ", nous: "ʁə.ɡaʁ.djɔ̃", vous: "ʁə.ɡaʁ.dje" }),
    seDire: Object.freeze({ common: "di.zɛ", nous: "di.zjɔ̃", vous: "di.zje" }),
    seVendre: Object.freeze({ common: "vɑ̃.dɛ", nous: "vɑ̃.djɔ̃", vous: "vɑ̃.dje" }),
    seSouvenir: Object.freeze({ common: "su.və.nɛ", nous: "su.və.njɔ̃", vous: "su.və.nje" }),
    sEnvoler: Object.freeze({ common: "ɑ̃.vɔ.lɛ", nous: "ɑ̃.vɔ.ljɔ̃", vous: "ɑ̃.vɔ.lje" }),
    sAssumer: Object.freeze({ common: "a.sy.mɛ", nous: "a.sy.mjɔ̃", vous: "a.sy.mje" }),
    sEnnuyer: Object.freeze({ common: "ɑ̃.nɥi.jɛ", nous: "ɑ̃.nɥij.jɔ̃", vous: "ɑ̃.nɥij.je" }),
    sInquieter: Object.freeze({ common: "ɛ̃.kje.tɛ", nous: "ɛ̃.kje.tjɔ̃", vous: "ɛ̃.kje.tje" }),
    seDetendre: Object.freeze({ common: "de.tɑ̃.dɛ", nous: "de.tɑ̃.djɔ̃", vous: "de.tɑ̃.dje" }),
    seCalmer: Object.freeze({ common: "kal.mɛ", nous: "kal.mjɔ̃", vous: "kal.mje" }),
    seBaigner: Object.freeze({ common: "bɛ.ɲɛ", nous: "bɛ.ɲjɔ̃", vous: "bɛ.ɲje" }),
    sInteresser: Object.freeze({
      common: "ɛ̃.te.ʁe.sɛ",
      nous: "ɛ̃.te.ʁe.sjɔ̃",
      vous: "ɛ̃.te.ʁe.sje",
      participle: "ɛ̃.te.ʁe.se"
    })
  });

  const simplePronominalPrefixIpa = Object.freeze({
    consonant: Object.freeze({
      je: "ʒə mə ",
      tu: "ty tə ",
      il: "il sə ",
      elle: "ɛl sə ",
      nous: "nu nu ",
      vous: "vu vu ",
      ils: "il sə ",
      elles: "ɛl sə "
    }),
    vowel: Object.freeze({
      je: "ʒə m",
      tu: "ty t",
      il: "il s",
      elle: "ɛl s",
      nous: "nu nu.z‿",
      vous: "vu vu.z‿",
      ils: "il s",
      elles: "ɛl s"
    })
  });

  const compoundPronominalPrefixIpa = Object.freeze({
    consonant: Object.freeze({
      je: "ʒə mə sɥi ",
      tu: "ty tɛ ",
      il: "il sɛ ",
      elle: "ɛl sɛ ",
      nous: "nu nu sɔm ",
      vous: "vu vu.zɛt ",
      ils: "il sə sɔ̃ ",
      elles: "ɛl sə sɔ̃ "
    }),
    vowel: Object.freeze({
      je: "ʒə mə sɥi.z‿",
      tu: "ty t‿ɛ.z‿",
      il: "il s‿ɛ.t‿",
      elle: "ɛl s‿ɛ.t‿",
      nous: "nu nu sɔm.z‿",
      vous: "vu vu.z‿ɛt.z‿",
      ils: "il sə sɔ̃.t‿",
      elles: "ɛl sə sɔ̃.t‿"
    })
  });

  const typeDefinitions = [
    {
      key: "reflexive",
      title: "Reflexive — sens réfléchi",
      zh: "自反",
      descriptionZh: "主语把动作施加于自己。反身代词可能是直接宾语（COD），也可能是间接宾语（COI）；不能只因出现 se 就决定过去分词的配合。",
      description: "The subject performs the action on itself. The reflexive pronoun can be a direct or indirect object, so agreement still depends on its function.",
      example: "Elle se lave. — She washes herself."
    },
    {
      key: "reciprocal",
      title: "Reciprocal — sens réciproque",
      zh: "相互",
      descriptionZh: "两个或更多参与者互相做某事。se 是直接宾语时通常配合；se 是间接宾语时，不与它配合。例如 se voir（互相看见）与 se dire quelque chose（互相说某事）的结构不同。",
      description: "Two or more subjects act on one another. A direct reflexive object triggers agreement; an indirect reflexive object does not.",
      example: "Elles se voient. — They see each other."
    },
    {
      key: "passive",
      title: "Passive — sens passif",
      zh: "被动",
      descriptionZh: "主语是动作的承受者。se 不单独充当宾语，过去分词随语法主语的性、数变化：Ces maisons se sont vendues（这些房子卖掉了）。",
      description: "The grammatical subject undergoes the action. The reflexive pronoun has no separate object function, and the participle agrees with the subject.",
      example: "Ces maisons se vendent vite. — These houses sell quickly."
    },
    {
      key: "essential",
      title: "Essentially pronominal / lexicalized",
      zh: "绝对 / 固有",
      descriptionZh: "包括通常只能用代词式表达该意义的动词，以及代词式已有固定新义的动词。例如 se souvenir（记得）和 s’ennuyer（感到无聊）。词汇状态标签会进一步区分这两种情况。",
      description: "This group includes truly essentially pronominal verbs and verbs whose pronominal form has a distinct lexicalized meaning. The lexical-status badge makes that distinction explicit.",
      example: "Elle se souvient de ce voyage. — She remembers this trip."
    }
  ];

  const agreementModes = {
    subject: {
      key: "subject",
      title: "Agreement with the subject",
      explanationZh: "过去分词随主语的性、数变化：elle s’est reposée（她休息了），ils se sont reposés（他们休息了），elles se sont reposées（她们休息了）。",
      explanation: "The participle changes for the subject’s gender and number: elle s’est reposée, ils se sont reposés, elles se sont reposées.",
      example: "Elles se sont souvenues de ce voyage."
    },
    "direct-se": {
      key: "direct-se",
      title: "Direct se: agreement",
      explanationZh: "se 是放在过去分词之前的直接宾语（COD）时，过去分词与 se 所指的人配合：elles se sont vues（她们见面了）。",
      explanation: "When the reflexive pronoun is a preceding direct object, the participle agrees with the person or people represented by se.",
      example: "Elles se sont regardées."
    },
    "indirect-se": {
      key: "indirect-se",
      title: "Indirect se: no agreement",
      explanationZh: "若原结构是 faire quelque chose à quelqu’un，se 对应 à quelqu’un，是间接宾语（COI）。过去分词不与 se 配合：elles se sont dit bonjour。若另一个直接宾语提前，则仍需与那个宾语配合。",
      explanation: "When the underlying construction uses à quelqu’un, se is indirect and the participle stays invariant unless another preceding direct object triggers agreement.",
      example: "Elles se sont dit bonjour."
    },
    contextual: {
      key: "contextual",
      title: "Context decides",
      explanationZh: "先判断整句的意义，再找宾语。同一个动词会因结构改变而有不同规则：elles se sont trouvées seules（她们发现自己独处），但 elles se sont trouvé un appartement（她们给自己找了一套公寓）。",
      explanation: "The same verb can change meaning and object structure. Read the whole sentence before deciding whether the participle agrees.",
      example: "Elles se sont trouvées seules, but elles se sont trouvé un appartement."
    }
  };

  const lexicalStatuses = {
    occasional: {
      key: "occasional",
      title: "Occasionally pronominal",
      explanationZh: "也有意义相近的非代词式动词；是否加 se 取决于动作对象和句子结构。",
      explanation: "A related non-pronominal verb exists and keeps a closely related meaning."
    },
    lexicalized: {
      key: "lexicalized",
      title: "Lexicalized pronominal meaning",
      explanationZh: "不加 se 的动词也存在，但加 se 后形成了惯用意义，不能总按字面理解为“自己”。",
      explanation: "A non-pronominal verb exists, but the pronominal construction has its own established meaning."
    },
    essential: {
      key: "essential",
      title: "Essentially pronominal",
      explanationZh: "现代法语中，这个意义通常必须用代词式表达，不能随意去掉 se。",
      explanation: "Modern French normally uses this meaning only with the pronominal form."
    }
  };

  const agreementContrasts = [
    {
      id: "se-donner-objects",
      title: "Se donner: the gift is the direct object",
      explanation: "In donner quelque chose à quelqu’un, se is an indirect recipient. A following direct object leaves donné invariable; a preceding direct object triggers agreement. Se donner à une cause is a different direct-reflexive use.",
      explanationZh: "se donner quelque chose 中，se 是“给谁”的间接宾语，所以不随主语配合。物品作为直接宾语提前时，过去分词与物品配合。另一个用法 se donner à une cause 表示献身事业，se 是直接宾语。",
      forms: [
        { fr: "Elles se sont donné des idées.", en: "They gave each other ideas." },
        { fr: "Les idées qu’elles se sont données.", en: "The ideas that they gave each other." },
        { fr: "Elles se sont données à cette cause.", en: "They devoted themselves to this cause." }
      ]
    },
    {
      id: "soffrir-objects",
      title: "S’offrir: offert or offertes?",
      explanation: "In s’offrir quelque chose, se is indirect. The participle agrees only when a separate direct object precedes it.",
      explanationZh: "s’offrir quelque chose 中，se 是接受礼物的人，属于间接宾语。因此 offert 不与 elles 配合；若 fleurs 提前，offertes 与阴性复数 fleurs 配合。",
      forms: [
        { fr: "Elles se sont offert des fleurs.", en: "They gave each other flowers." },
        { fr: "Les fleurs qu’elles se sont offertes.", en: "The flowers that they gave each other." }
      ]
    },
    {
      id: "se-laver-body-parts",
      explanationZh: "Elle s’est lavée 中 se 是直接宾语，因此配合。Elle s’est lavé les mains 中 les mains 才是后置直接宾语，se 是间接宾语，所以 lavé 不配合。Les mains qu’elle s’est lavées 中，直接宾语提前，lavées 与 mains 配合。",
      title: "Se laver and body parts",
      explanation: "With no following COD, se is direct and agreement applies. With a following body-part COD, se is indirect and the participle does not agree. A COD placed before the participle triggers agreement with that COD.",
      forms: [
        { fr: "Elle s’est lavée.", en: "She washed herself." },
        { fr: "Elle s’est lavé les mains.", en: "She washed her hands." },
        { fr: "Les mains qu’elle s’est lavées.", en: "The hands that she washed." }
      ]
    },
    {
      id: "se-dire-objects",
      explanationZh: "dire quelque chose à quelqu’un 中，se 对应 à quelqu’un，是间接宾语，所以 dit 不随主语配合。Les histoires qu’elles se sont dites 中，histoires 作为直接宾语提前，dites 与之配合。",
      title: "Se dire: indirect se",
      explanation: "Dire quelque chose à quelqu’un makes se an indirect object. Dit therefore stays invariant unless a separate direct object appears before it.",
      forms: [
        { fr: "Elles se sont dit bonjour.", en: "They said hello to each other." },
        { fr: "Les histoires qu’elles se sont dites.", en: "The stories that they told each other." }
      ]
    },
    {
      id: "se-trouver-context",
      explanationZh: "se trouver seul 表示“发现自己独处”，随主语配合。se trouver un appartement 表示“给自己找到公寓”，se 是间接宾语，后面的 un appartement 才是直接宾语，所以 trouvé 不随主语配合。",
      title: "Se trouver: meaning changes the rule",
      explanation: "In se trouver seul, the ordinary pronominal construction agrees. In se trouver quelque chose, se is an indirect beneficiary and a following COD blocks agreement.",
      forms: [
        { fr: "Elles se sont trouvées seules.", en: "They found themselves alone." },
        { fr: "Elles se sont trouvé un appartement.", en: "They found themselves an apartment." }
      ]
    },
    {
      id: "se-passer-context",
      explanationZh: "表示“事情发生／进行”或 se passer de（不用也行）时，过去分词随主语配合。表示“互相传递某物”时，se 是间接宾语：elles se sont passé le sel；直接宾语提前则 les notes qu’elles se sont passées。",
      title: "Se passer: lexicalized meaning or indirect reciprocal se",
      explanation: "In the lexicalized meanings ‘happen / go’ and se passer de (‘do without’), agree with the subject. In se passer quelque chose (‘pass something to one another’), se is indirect, so a following COD does not trigger agreement; a preceding COD still can.",
      forms: [
        { fr: "La réunion s’est bien passée.", en: "The meeting went well." },
        { fr: "Elles se sont passées de voiture.", en: "They managed without a car." },
        { fr: "Elles se sont passé le sel.", en: "They passed the salt to each other." },
        { fr: "Les notes qu’elles se sont passées.", en: "The notes that they passed to each other." }
      ]
    },
    {
      id: "se-rappeler-object",
      explanationZh: "se rappeler quelque chose 直接接所记得的事物；se 是间接宾语。宾语在后面时 rappelé 不配合；宾语提前时，例如 l’histoire qu’elles se sont rappelée，rappelée 与 histoire 配合。",
      title: "Se rappeler: the direct object controls agreement",
      explanation: "Se rappeler takes a direct object, while se is indirect in this construction. A direct object after the participle leaves rappelé invariant; a direct object placed before it triggers agreement.",
      forms: [
        { fr: "Elles se sont rappelé cette histoire.", en: "They remembered this story." },
        { fr: "L’histoire qu’elles se sont rappelée.", en: "The story that they remembered." }
      ]
    }
  ];

  function sentence(fr, en) {
    return { fr, en };
  }

  function examples(statement, negative, question) {
    return { statement, negative, question };
  }

  function imperativeExamples(affirmative, negative, note) {
    return { statement: affirmative, negative, note: note || "" };
  }

  const chineseVerbNotes = Object.freeze({
    seVoir: { meaning: "看见自己；互相见面", note: "互相看见时 se 是直接宾语：elles se sont vues 要配合。注意 nous nous voyions 中 y 后仍有 i。se voir 后接不定式时，配合还要看谁执行不定式动作。" },
    seDire: { meaning: "对自己说；互相说", note: "dire quelque chose à quelqu’un：se 是间接宾语，所以 elles se sont dit bonjour 不配合；les histoires qu’elles se sont dites 中，前置直接宾语使 dites 配合。" },
    seVendre: { meaning: "被卖出；销售", note: "Ces maisons se vendent 表示“这些房子卖得出去”，主语是被卖的房子。过去时 elles se sont vendues 随主语配合。Vends-toi ! 则是“推销自己”的另一种自反用法。" },
    sAssumer: { meaning: "接纳自己；坦然面对自己", note: "s’assumer 不是“玩得开心”（s’amuser）。它表示接纳自己的身份、性格和选择：Assume-toi !（坦然做自己吧）。普通自反用法随主语配合：elles se sont assumées。" },
    sEnnuyer: { meaning: "感到无聊", note: "s’ennuyer 表示自己感到无聊；ennuyer quelqu’un 是使别人感到无聊。复数现在时保留 y：nous nous ennuyons；虚拟式复数保留 y + i：que nous nous ennuyions。反义词是 s’amuser（玩得开心）。" }
  });

  const seeds = [
    {
      key: "sExprimer",
      infinitive: "s’exprimer",
      ipa: "/sɛk.spʁi.me/",
      meaning: "to express oneself / speak up",
      meaningZh: "表达自己；发言",
      type: "reflexive",
      lexicalStatus: "occasional",
      agreementMode: "subject",
      agreementTitle: "Agree with the person who speaks",
      agreementExplanation: "In the sense of expressing oneself or speaking up, the participle agrees with the subject: elle s’est exprimée, elles se sont exprimées.",
      agreementExplanationZh: "在“表达自己、发言”的用法里，复合过去时用 être，过去分词随主语性数配合：elle s’est exprimée，elles se sont exprimées。",
      participle: "exprimé",
      specialNote: "Use exprimer + a direct object to name the idea or feeling expressed. Use s’exprimer en + language or s’exprimer sur + topic when speaking up.",
      specialNoteZh: "exprimer son avis 是“表达意见”；s’exprimer 是“表达自己、发言”。s’exprimer en français 表示“用法语表达”，sur un sujet 表示“就某个话题发言”。",
      present: examples(sentence("Elles s’expriment en français.", "They express themselves in French."), sentence("Elles ne s’expriment pas en français.", "They do not express themselves in French."), sentence("S’expriment-elles en français ?", "Do they express themselves in French?")),
      imperfect: examples(sentence("Elles s’exprimaient en français.", "They used to express themselves in French."), sentence("Elles ne s’exprimaient pas en français.", "They did not use to express themselves in French."), sentence("S’exprimaient-elles en français ?", "Did they use to express themselves in French?")),
      passeCompose: examples(sentence("Elles se sont exprimées en français.", "They expressed themselves in French."), sentence("Elles ne se sont pas exprimées en français.", "They did not express themselves in French."), sentence("Se sont-elles exprimées en français ?", "Did they express themselves in French?")),
      imperative: imperativeExamples(sentence("Exprime-toi librement !", "Express yourself freely!"), sentence("Ne t’exprime pas à la place des autres !", "Do not speak on behalf of others!"), "Exprime-toi, exprimons-nous, exprimez-vous. In the negative, move the reflexive pronoun before the verb: ne t’exprime pas.")
    },
    {
      key: "sInscrire",
      infinitive: "s’inscrire",
      ipa: "/sɛ̃s.kʁiʁ/",
      meaning: "to sign up / register / enroll",
      meaningZh: "报名；注册",
      type: "reflexive",
      lexicalStatus: "occasional",
      agreementMode: "direct-se",
      agreementTitle: "Direct se: agree with the person who signs up",
      agreementExplanation: "Inscrire quelqu’un à un cours takes the person as a direct object. When someone signs themselves up, se is a preceding direct object: elles se sont inscrites.",
      agreementExplanationZh: "表示“给自己报名”时，复合过去时用 être。过去分词随主语性数配合：il s’est inscrit，elle s’est inscrite，elles se sont inscrites。阴性形式的 t 发音。",
      participle: "inscrit",
      feminineParticipleIpa: "/ɛ̃s.kʁit/",
      specialNote: "Use inscrire quelqu’un à un cours to enroll someone and s’inscrire à un cours to enroll yourself. Use sur with a website or list.",
      specialNoteZh: "inscrire quelqu’un à un cours 是“给某人报名上课”；s’inscrire à un cours 是“自己报名上课”。在网站或名单上注册常用 sur。",
      present: examples(sentence("Elles s’inscrivent au cours du soir.", "They sign up for the evening class."), sentence("Elles ne s’inscrivent pas au cours du soir.", "They do not sign up for the evening class."), sentence("S’inscrivent-elles au cours du soir ?", "Do they sign up for the evening class?")),
      imperfect: examples(sentence("Elles s’inscrivaient au cours du soir chaque automne.", "They used to sign up for the evening class each fall."), sentence("Elles ne s’inscrivaient pas au cours du soir chaque automne.", "They did not sign up for the evening class each fall."), sentence("S’inscrivaient-elles au cours du soir chaque automne ?", "Did they sign up for the evening class each fall?")),
      passeCompose: examples(sentence("Elles se sont inscrites au cours du soir.", "They signed up for the evening class."), sentence("Elles ne se sont pas inscrites au cours du soir.", "They did not sign up for the evening class."), sentence("Se sont-elles inscrites au cours du soir ?", "Did they sign up for the evening class?")),
      imperative: imperativeExamples(sentence("Inscris-toi au cours du soir !", "Sign up for the evening class!"), sentence("Ne t’inscris pas deux fois !", "Do not sign up twice!"), "Inscris-toi, inscrivons-nous, inscrivez-vous. Keep -s with tu. In the negative, use ne t’inscris pas.")
    },
    {
      key: "sEmpecher",
      infinitive: "s’empêcher de",
      sourceInfinitive: "s’empêcher",
      ipa: "/sɑ̃.pɛ.ʃe də/",
      meaning: "to restrain oneself from / stop oneself from",
      meaningZh: "克制自己不做；忍住",
      type: "reflexive",
      lexicalStatus: "occasional",
      agreementMode: "direct-se",
      agreementTitle: "Direct se: agree with the person restrained",
      agreementExplanation: "Empêcher quelqu’un de faire quelque chose takes the person as a direct object. In s’empêcher de, se is the preceding direct object, so the participle agrees: elles se sont empêchées de rire.",
      agreementExplanationZh: "empêcher quelqu’un de faire quelque chose 中，被阻止的人是直接宾语。s’empêcher de 中，se 就是放在过去分词前的直接宾语，因此 elles se sont empêchées de rire 要随 se 所指的阴性复数主语配合；后面的 de rire 不改变这一点。",
      participle: "empêché",
      specialNote: "Especially common in ne pas pouvoir s’empêcher de: Je ne peux pas m’empêcher de rire, I can’t help laughing. Je ne m’empêche pas de rire merely means I do not restrain myself from laughing. In Elles n’ont pas pu s’empêcher de rire, pouvoir is conjugated; s’empêcher is infinitive.",
      specialNoteZh: "最常用的是 ne pas pouvoir s’empêcher de：Je ne peux pas m’empêcher de rire 表示“我忍不住笑”。Je ne m’empêche pas de rire 只是“我不阻止自己笑”，不表示“做不到”。Elles n’ont pas pu s’empêcher de rire 中，变位的是 pouvoir，所以用 avoir + pu；s’empêcher 保持不定式。",
      present: examples(sentence("Elles s’empêchent de rire pendant le discours.", "They restrain themselves from laughing during the speech."), sentence("Elles ne s’empêchent pas de rire pendant le discours.", "They do not restrain themselves from laughing during the speech."), sentence("S’empêchent-elles de rire pendant le discours ?", "Do they restrain themselves from laughing during the speech?")),
      imperfect: examples(sentence("Elles s’empêchaient de rire pendant le discours.", "They were restraining themselves from laughing during the speech."), sentence("Elles ne s’empêchaient pas de rire pendant le discours.", "They were not restraining themselves from laughing during the speech."), sentence("S’empêchaient-elles de rire pendant le discours ?", "Were they restraining themselves from laughing during the speech?")),
      passeCompose: examples(sentence("Elles se sont empêchées de rire pendant le discours.", "They restrained themselves from laughing during the speech."), sentence("Elles ne se sont pas empêchées de rire pendant le discours.", "They did not restrain themselves from laughing during the speech."), sentence("Se sont-elles empêchées de rire pendant le discours ?", "Did they restrain themselves from laughing during the speech?")),
      imperative: imperativeExamples(sentence("Pour cette scène, empêche-toi de rire !", "For this scene, stop yourself from laughing!"), sentence("Ne t’empêche pas de poser des questions !", "Do not hold yourself back from asking questions!"), "Empêche-toi, empêchons-nous, empêchez-vous. Keep ê and drop -s in empêche-toi. The affirmative uses deliberate self-restraint; ne pas pouvoir s’empêcher de is the more common everyday expression.")
    },
    {
      "key": "seRencontrer",
      "infinitive": "se rencontrer",
      "ipa": "/sə ʁɑ̃.kɔ̃.tʁe/",
      "meaning": "to meet each other",
      "meaningZh": "相遇；互相见面",
      "type": "reciprocal",
      "lexicalStatus": "occasional",
      "agreementMode": "direct-se",
      "agreementTitle": "Agree with the subject in this use",
      "agreementExplanation": "The participants meet each other directly, so the participle agrees with the subject in this reciprocal use.",
      "agreementExplanationZh": "在这里所教的用法中，过去分词随主语的性、数变化。",
      "participle": "rencontré",
      "specialNote": "Reciprocal meeting normally uses a plural subject: nous nous rencontrons. Singular reflexive forms such as je me rencontre are unusual and introspective; use je rencontre Paul for I meet Paul. Compare se voir, see each other, with se rencontrer, meet or first get acquainted.",
      "specialNoteZh": "通常用复数主语表示“互相见面”：nous nous rencontrons。单数 je me rencontre 很少用，只能在“遇见自我”等特殊语境中使用；“我见到保罗”应说 Je rencontre Paul。",
      "present": {
        "statement": {
          "fr": "Elles se rencontrent à la gare.",
          "en": "They meet each other at the station."
        },
        "negative": {
          "fr": "Elles ne se rencontrent pas à la gare.",
          "en": "They do not meet each other at the station."
        },
        "question": {
          "fr": "Est-ce qu’elles se rencontrent à la gare ?",
          "en": "Do they meet each other at the station?"
        }
      },
      "imperfect": {
        "statement": {
          "fr": "Elles se rencontraient à la gare.",
          "en": "They used to meet each other at the station."
        },
        "negative": {
          "fr": "Elles ne se rencontraient pas à la gare.",
          "en": "They did not use to meet each other at the station."
        },
        "question": {
          "fr": "Est-ce qu’elles se rencontraient à la gare ?",
          "en": "Did they use to meet each other at the station?"
        }
      },
      "passeCompose": {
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
      "imperative": {
        "statement": {
          "fr": "Rencontrons-nous à la gare !",
          "en": "Let’s meet at the station!"
        },
        "negative": {
          "fr": "Ne nous rencontrons pas trop tard !",
          "en": "Let’s not meet too late!"
        },
        "note": "Reciprocal commands normally use nous or plural vous."
      }
    },
    {
      "key": "seDonner",
      "infinitive": "se donner",
      "ipa": "/sə dɔ.ne/",
      "meaning": "to give oneself / each other",
      "meaningZh": "给自己；互相给予",
      "type": "reciprocal",
      "secondaryTypes": [
        "reflexive"
      ],
      "lexicalStatus": "occasional",
      "agreementMode": "indirect-se",
      "agreementTitle": "Indirect se: donné is invariant with a following COD",
      "agreementExplanation": "In se donner quelque chose, se is an indirect recipient. Keep donné invariable with a following direct object; a separate preceding direct object still controls agreement.",
      "agreementExplanationZh": "此处 se 表示“给自己／彼此”，是间接宾语。后面有直接宾语时，donné 不随主语配合；若直接宾语提前，则与该宾语配合。",
      "participle": "donné",
      "specialNote": "This entry teaches se donner quelque chose: donner quelque chose à quelqu’un makes se indirect. Elles se sont donné des conseils has no subject agreement. A preceding direct object does agree: les idées qu’elles se sont données. The different se donner à une cause means devote oneself and can take subject agreement.",
      "specialNoteZh": "本词条重点是 se donner quelque chose。“把某物给某人”中的某人是间接宾语，所以 elles se sont donné des conseils 中 donné 不随主语配合。若直接宾语提前，则 les idées qu’elles se sont données 要与 idées 配合。另一个用法 se donner à une cause（献身事业）的结构不同，不能套用这个规则。",
      "contrastIds": [
        "se-donner-objects"
      ],
      "present": {
        "statement": {
          "fr": "Elles se donnent des conseils.",
          "en": "They give each other advice."
        },
        "negative": {
          "fr": "Elles ne se donnent pas de conseils.",
          "en": "They do not give each other advice."
        },
        "question": {
          "fr": "Est-ce qu’elles se donnent des conseils ?",
          "en": "Do they give each other advice?"
        }
      },
      "imperfect": {
        "statement": {
          "fr": "Elles se donnaient des conseils.",
          "en": "They used to give each other advice."
        },
        "negative": {
          "fr": "Elles ne se donnaient pas de conseils.",
          "en": "They did not use to give each other advice."
        },
        "question": {
          "fr": "Est-ce qu’elles se donnaient des conseils ?",
          "en": "Did they use to give each other advice?"
        }
      },
      "passeCompose": {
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
      "imperative": {
        "statement": {
          "fr": "Donnons-nous un peu de temps !",
          "en": "Let’s give ourselves a little time!"
        },
        "negative": {
          "fr": "Ne te donne pas trop de travail !",
          "en": "Do not give yourself too much work!"
        },
        "note": "Affirmative commands attach toi / nous / vous after the verb. Negative commands keep te / nous / vous before it."
      }
    },
    {
      "key": "sOffrir",
      "infinitive": "s’offrir",
      "ipa": "/sɔ.fʁiʁ/",
      "meaning": "to treat oneself / give each other",
      "meaningZh": "给自己买；犒赏自己；互赠",
      "type": "reflexive",
      "secondaryTypes": [
        "reciprocal"
      ],
      "lexicalStatus": "occasional",
      "agreementMode": "indirect-se",
      "agreementTitle": "Indirect se: offert is invariant with a following COD",
      "agreementExplanation": "In s’offrir quelque chose, se is an indirect recipient. Keep offert invariable with a following direct object; a separate preceding direct object still controls agreement.",
      "agreementExplanationZh": "此处 se 表示“给自己／彼此”，是间接宾语。后面有直接宾语时，offert 不随主语配合；若直接宾语提前，则与该宾语配合。",
      "participle": "offert",
      "specialNote": "Offrir takes -er-like present endings: je m’offre, nous nous offrons. This entry teaches s’offrir quelque chose: se is indirect, so elles se sont offert des fleurs has no subject agreement. A preceding direct object agrees: les fleurs qu’elles se sont offertes. S’offrir à quelqu’un is a different construction.",
      "specialNoteZh": "offrir 虽以 -ir 结尾，现在时却用类似 -er 的词尾：je m’offre。s’offrir quelque chose 中 se 是间接宾语，因此 elles se sont offert des fleurs 不配合；les fleurs qu’elles se sont offertes 中 fleurs 提前，offertes 与之配合。",
      "contrastIds": [
        "soffrir-objects"
      ],
      "present": {
        "statement": {
          "fr": "Elles s’offrent des fleurs.",
          "en": "They give each other flowers."
        },
        "negative": {
          "fr": "Elles ne s’offrent pas de fleurs.",
          "en": "They do not give each other flowers."
        },
        "question": {
          "fr": "Est-ce qu’elles s’offrent des fleurs ?",
          "en": "Do they give each other flowers?"
        }
      },
      "imperfect": {
        "statement": {
          "fr": "Elles s’offraient des fleurs.",
          "en": "They used to give each other flowers."
        },
        "negative": {
          "fr": "Elles ne s’offraient pas de fleurs.",
          "en": "They did not use to give each other flowers."
        },
        "question": {
          "fr": "Est-ce qu’elles s’offraient des fleurs ?",
          "en": "Did they use to give each other flowers?"
        }
      },
      "passeCompose": {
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
      "imperative": {
        "statement": {
          "fr": "Offre-toi une pause !",
          "en": "Treat yourself to a break!"
        },
        "negative": {
          "fr": "Ne t’offre pas un voyage trop cher !",
          "en": "Do not treat yourself to an overly expensive trip!"
        },
        "note": "Affirmative commands attach toi / nous / vous after the verb. Negative commands keep te / nous / vous before it."
      }
    },
    {
      "key": "seReveiller",
      "infinitive": "se réveiller",
      "ipa": "/sə ʁe.ve.je/",
      "meaning": "to wake up",
      "meaningZh": "醒来",
      "type": "essential",
      "lexicalStatus": "lexicalized",
      "agreementMode": "subject",
      "agreementTitle": "Agree with the subject in this use",
      "agreementExplanation": "In the ordinary meaning taught here, the pronominal participle agrees with the subject.",
      "agreementExplanationZh": "在这里所教的用法中，过去分词随主语的性、数变化。",
      "participle": "réveillé",
      "specialNote": "Se réveiller means wake up; se lever means get up or leave the bed. Compare réveiller quelqu’un, wake someone, with se réveiller, wake up. Keep é and ill; nous nous réveillions and vous vous réveilliez retain the imperfect/subjunctive i.",
      "specialNoteZh": "se réveiller 是“醒来”，se lever 是“起床”：醒了不一定已经起床。réveiller quelqu’un 表示“叫醒某人”。注意复数未完成过去时和虚拟式的拼写：nous nous réveillions、vous vous réveilliez。",
      "present": {
        "statement": {
          "fr": "Elles se réveillent à sept heures.",
          "en": "They wake up at seven."
        },
        "negative": {
          "fr": "Elles ne se réveillent pas à sept heures.",
          "en": "They do not wake up at seven."
        },
        "question": {
          "fr": "Est-ce qu’elles se réveillent à sept heures ?",
          "en": "Do they wake up at seven?"
        }
      },
      "imperfect": {
        "statement": {
          "fr": "Elles se réveillaient à sept heures.",
          "en": "They used to wake up at seven."
        },
        "negative": {
          "fr": "Elles ne se réveillaient pas à sept heures.",
          "en": "They did not use to wake up at seven."
        },
        "question": {
          "fr": "Est-ce qu’elles se réveillaient à sept heures ?",
          "en": "Did they use to wake up at seven?"
        }
      },
      "passeCompose": {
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
      "imperative": {
        "statement": {
          "fr": "Réveille-toi, il est sept heures !",
          "en": "Wake up, it’s seven!"
        },
        "negative": {
          "fr": "Ne te réveille pas trop tôt demain !",
          "en": "Do not wake up too early tomorrow!"
        },
        "note": "Affirmative commands attach toi / nous / vous after the verb. Negative commands keep te / nous / vous before it."
      }
    },
    {
      "key": "sEnerver",
      "infinitive": "s’énerver",
      "ipa": "/se.nɛʁ.ve/",
      "meaning": "to get annoyed / worked up",
      "meaningZh": "烦躁；生气；激动起来",
      "type": "essential",
      "lexicalStatus": "lexicalized",
      "agreementMode": "subject",
      "agreementTitle": "Agree with the subject in this use",
      "agreementExplanation": "In the ordinary meaning taught here, the pronominal participle agrees with the subject.",
      "agreementExplanationZh": "在这里所教的用法中，过去分词随主语的性、数变化。",
      "participle": "énervé",
      "specialNote": "Compare ce bruit m’énerve, this noise annoys me, with je m’énerve, I get worked up. Keep é. Ne t’énerve pas ! is a common reassuring command. Affirmative commands such as énerve-toi need a special context.",
      "specialNoteZh": "Ce bruit m’énerve 是“这个噪音使我烦躁”；Je m’énerve 是“我烦躁起来”。常用安抚语 Ne t’énerve pas ! 表示“别着急／别生气”。肯定命令式很少用，需要特定语境。",
      "present": {
        "statement": {
          "fr": "Elles s’énervent à cause du bruit.",
          "en": "They get annoyed because of the noise."
        },
        "negative": {
          "fr": "Elles ne s’énervent pas à cause du bruit.",
          "en": "They do not get annoyed because of the noise."
        },
        "question": {
          "fr": "Est-ce qu’elles s’énervent à cause du bruit ?",
          "en": "Do they get annoyed because of the noise?"
        }
      },
      "imperfect": {
        "statement": {
          "fr": "Elles s’énervaient à cause du bruit.",
          "en": "They used to get annoyed because of the noise."
        },
        "negative": {
          "fr": "Elles ne s’énervaient pas à cause du bruit.",
          "en": "They did not use to get annoyed because of the noise."
        },
        "question": {
          "fr": "Est-ce qu’elles s’énervaient à cause du bruit ?",
          "en": "Did they use to get annoyed because of the noise?"
        }
      },
      "passeCompose": {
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
      "imperative": {
        "statement": {
          "fr": "Pour cette scène, énerve-toi contre le personnage !",
          "en": "For this scene, get angry with the character!"
        },
        "negative": {
          "fr": "Ne t’énerve pas pour si peu !",
          "en": "Do not get worked up over so little!"
        },
        "note": "The affirmative is for acting a scene; the reassuring negative is much more common."
      }
    },
    {
      "key": "sAmuser",
      "infinitive": "s’amuser",
      "ipa": "/sa.my.ze/",
      "meaning": "to have fun / enjoy oneself",
      "meaningZh": "玩得开心；消遣",
      "type": "essential",
      "lexicalStatus": "lexicalized",
      "agreementMode": "subject",
      "agreementTitle": "Agree with the subject in this use",
      "agreementExplanation": "In the ordinary meaning taught here, the pronominal participle agrees with the subject.",
      "agreementExplanationZh": "在这里所教的用法中，过去分词随主语的性、数变化。",
      "participle": "amusé",
      "specialNote": "Compare amuser quelqu’un, entertain someone, with s’amuser, have fun. Use s’amuser à + infinitive for an enjoyable activity and s’amuser de quelque chose for finding something amusing. Its opposite is s’ennuyer, be bored.",
      "specialNoteZh": "amuser quelqu’un 是“逗某人开心”；s’amuser 是“自己玩得开心”。s’amuser à faire quelque chose 表示“以做某事为乐”；s’amuser de quelque chose 表示“觉得某事好玩”。反义词是 s’ennuyer（感到无聊）。",
      "present": {
        "statement": {
          "fr": "Elles s’amusent pendant la fête.",
          "en": "They have fun during the party."
        },
        "negative": {
          "fr": "Elles ne s’amusent pas pendant la fête.",
          "en": "They do not have fun during the party."
        },
        "question": {
          "fr": "Est-ce qu’elles s’amusent pendant la fête ?",
          "en": "Do they have fun during the party?"
        }
      },
      "imperfect": {
        "statement": {
          "fr": "Elles s’amusaient pendant la fête.",
          "en": "They used to have fun during the party."
        },
        "negative": {
          "fr": "Elles ne s’amusaient pas pendant la fête.",
          "en": "They did not use to have fun during the party."
        },
        "question": {
          "fr": "Est-ce qu’elles s’amusaient pendant la fête ?",
          "en": "Did they use to have fun during the party?"
        }
      },
      "passeCompose": {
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
      "imperative": {
        "statement": {
          "fr": "Amuse-toi bien !",
          "en": "Have fun!"
        },
        "negative": {
          "fr": "Ne t’amuse pas à cacher les clés !",
          "en": "Do not play games hiding the keys!"
        },
        "note": "Affirmative commands attach toi / nous / vous after the verb. Negative commands keep te / nous / vous before it."
      }
    },
    {
      "key": "seDevelopper",
      "infinitive": "se développer",
      "ipa": "/sə de.və.lɔ.pe/",
      "meaning": "to develop / grow",
      "meaningZh": "发展；成长；壮大",
      "type": "essential",
      "lexicalStatus": "lexicalized",
      "agreementMode": "subject",
      "agreementTitle": "Agree with the subject in this use",
      "agreementExplanation": "In the ordinary meaning taught here, the pronominal participle agrees with the subject.",
      "agreementExplanationZh": "在这里所教的用法中，过去分词随主语的性、数变化。",
      "participle": "développé",
      "specialNote": "Se développer describes growth or development: une entreprise se développe, des compétences se développent. Compare développer une idée, develop an idea, with l’idée se développe, the idea develops. Keep é and both p letters.",
      "specialNoteZh": "se développer 表示自身“发展、成长”：une entreprise se développe（企业发展），des compétences se développent（能力得到发展）。développer une idée 是“展开一个想法”；l’idée se développe 是“想法逐渐成形”。保留 é 和双写 pp。",
      "present": {
        "statement": {
          "fr": "Ces compétences se développent avec la pratique.",
          "en": "These skills develop with practice."
        },
        "negative": {
          "fr": "Ces compétences ne se développent pas sans pratique.",
          "en": "These skills do not develop without practice."
        },
        "question": {
          "fr": "Comment ces compétences se développent-elles ?",
          "en": "How do these skills develop?"
        }
      },
      "imperfect": {
        "statement": {
          "fr": "Elles se développaient grâce à la pratique.",
          "en": "They used to develop through practice."
        },
        "negative": {
          "fr": "Elles ne se développaient pas grâce à la pratique.",
          "en": "They did not use to develop through practice."
        },
        "question": {
          "fr": "Est-ce qu’elles se développaient grâce à la pratique ?",
          "en": "Did they use to develop through practice?"
        }
      },
      "passeCompose": {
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
      "imperative": {
        "statement": {
          "fr": "Développe-toi à ton rythme !",
          "en": "Develop at your own pace!"
        },
        "negative": {
          "fr": "Ne te développe pas au détriment des autres !",
          "en": "Do not grow at others’ expense!"
        },
        "note": "Affirmative commands attach toi / nous / vous after the verb. Negative commands keep te / nous / vous before it."
      }
    },
    {
      key: "seConcentrer",
      infinitive: "se concentrer sur",
      sourceInfinitive: "se concentrer",
      ipa: "/sə kɔ̃.sɑ̃.tʁe syʁ/",
      meaning: "to concentrate / focus on",
      type: "essential",
      lexicalStatus: "lexicalized",
      agreementMode: "subject",
      agreementTitle: "Focus meaning: agree with the subject",
      agreementExplanation: "In the ordinary meaning to focus one’s attention, the participle agrees with the subject: elles se sont concentrées. Sur introduces the topic, not a direct object.",
      participle: "concentré",
      specialNote: "Use sur for the topic: se concentrer sur son travail. The verb can stand alone: J’ai besoin de me concentrer. Compare concentrer son attention sur quelque chose with se concentrer sur quelque chose.",
      present: examples(sentence("Elles se concentrent sur les consignes.", "They focus on the instructions."), sentence("Elles ne se concentrent pas sur les consignes.", "They do not focus on the instructions."), sentence("Sur quoi se concentrent-elles ?", "What do they focus on?")),
      imperfect: examples(sentence("Elles se concentraient sur les consignes.", "They were focusing on the instructions."), sentence("Elles ne se concentraient pas sur les consignes.", "They were not focusing on the instructions."), sentence("Sur quoi se concentraient-elles ?", "What were they focusing on?")),
      passeCompose: examples(sentence("Elles se sont concentrées sur les consignes.", "They focused on the instructions."), sentence("Elles ne se sont pas concentrées sur les consignes.", "They did not focus on the instructions."), sentence("Sur quoi se sont-elles concentrées ?", "What did they focus on?")),
      imperative: imperativeExamples(sentence("Concentre-toi sur ta respiration !", "Focus on your breathing!"), sentence("Ne te concentre pas uniquement sur tes erreurs !", "Do not focus only on your mistakes!"), "Concentre-toi, concentrons-nous, concentrez-vous. In a negative command, the pronoun precedes the verb: ne te concentre pas.")
    },
    {
      key: "sArreter",
      infinitive: "s’arrêter",
      ipa: "/sa.ʁɛ.te/",
      meaning: "to stop / pause",
      type: "essential",
      lexicalStatus: "lexicalized",
      agreementMode: "subject",
      agreementTitle: "Come-to-a-stop meaning: agree with the subject",
      agreementExplanation: "In the ordinary meaning to come to a stop or pause, the participle agrees with the subject: elles se sont arrêtées. Compare arrêter la voiture, which uses avoir.",
      participle: "arrêté",
      specialNote: "Keep ê in every form. S’arrêter de parler means stop talking; s’arrêter pour parler means stop to talk. Use à for a stopping place: s’arrêter au feu rouge.",
      present: examples(sentence("Elles s’arrêtent à la boulangerie.", "They stop at the bakery."), sentence("Elles ne s’arrêtent pas à la boulangerie.", "They do not stop at the bakery."), sentence("Où s’arrêtent-elles ?", "Where do they stop?")),
      imperfect: examples(sentence("Elles s’arrêtaient à la boulangerie chaque matin.", "They used to stop at the bakery every morning."), sentence("Elles ne s’arrêtaient pas à la boulangerie.", "They did not use to stop at the bakery."), sentence("Où s’arrêtaient-elles ?", "Where did they use to stop?")),
      passeCompose: examples(sentence("Elles se sont arrêtées à la boulangerie.", "They stopped at the bakery."), sentence("Elles ne se sont pas arrêtées à la boulangerie.", "They did not stop at the bakery."), sentence("Où se sont-elles arrêtées ?", "Where did they stop?")),
      imperative: imperativeExamples(sentence("Arrête-toi avant le passage piéton !", "Stop before the pedestrian crossing!"), sentence("Ne t’arrête pas sur le passage piéton !", "Do not stop on the pedestrian crossing!"), "Arrête-toi, arrêtons-nous, arrêtez-vous. In a negative command, the pronoun precedes the verb: ne t’arrête pas.")
    },
    {
      key: "sAdapter",
      infinitive: "s’adapter à",
      sourceInfinitive: "s’adapter",
      ipa: "/sa.dap.te a/",
      meaning: "to adapt / adjust to",
      type: "essential",
      lexicalStatus: "lexicalized",
      agreementMode: "subject",
      agreementTitle: "Adjust-to meaning: agree with the subject",
      agreementExplanation: "In the ordinary meaning to adjust to a situation, the pronominal participle agrees with the subject: elles se sont adaptées. À introduces the situation, not a direct object.",
      participle: "adapté",
      specialNote: "Compare adapter ses horaires (adjust one’s hours) with s’adapter aux horaires (adjust to the hours). Use au / aux where needed. Je m’y adapte replaces à + thing with y.",
      present: examples(sentence("Elles s’adaptent à leur nouvel environnement.", "They adjust to their new surroundings."), sentence("Elles ne s’adaptent pas à leur nouvel environnement.", "They do not adjust to their new surroundings."), sentence("Comment s’adaptent-elles à leur nouvel environnement ?", "How do they adjust to their new surroundings?")),
      imperfect: examples(sentence("Elles s’adaptaient à leur nouvel environnement.", "They were adjusting to their new surroundings."), sentence("Elles ne s’adaptaient pas à leur nouvel environnement.", "They were not adjusting to their new surroundings."), sentence("Comment s’adaptaient-elles à leur nouvel environnement ?", "How were they adjusting to their new surroundings?")),
      passeCompose: examples(sentence("Elles se sont adaptées à leur nouvel environnement.", "They adjusted to their new surroundings."), sentence("Elles ne se sont pas adaptées à leur nouvel environnement.", "They did not adjust to their new surroundings."), sentence("Se sont-elles adaptées à leur nouvel environnement ?", "Did they adjust to their new surroundings?")),
      imperative: imperativeExamples(sentence("Adapte-toi au rythme de l’équipe !", "Adjust to the team’s pace!"), sentence("Ne t’adapte pas à une situation dangereuse !", "Do not adjust to a dangerous situation!"), "Adapte-toi, adaptons-nous, adaptez-vous. Negative commands place the pronoun before the verb: ne t’adapte pas.")
    },
    {
      key: "seLaver",
      infinitive: "se laver",
      ipa: "/sə la.ve/",
      meaning: "to wash oneself",
      type: "reflexive",
      lexicalStatus: "occasional",
      agreementMode: "direct-se",
      agreementTitle: "Usually direct se; body-part COD changes the rule",
      agreementExplanation: "Agree when se is the direct object: elle s’est lavée. Do not agree before a following body-part COD: elle s’est lavé les mains. Agree with a preceding COD: les mains qu’elle s’est lavées.",
      participle: "lavé",
      present: examples(sentence("Elle se lave avant le dîner.", "She washes before dinner."), sentence("Elle ne se lave pas avant le dîner.", "She does not wash before dinner."), sentence("Quand se lave-t-elle ?", "When does she wash?")),
      imperfect: examples(sentence("Elle se lavait avant le dîner.", "She used to wash before dinner."), sentence("Elle ne se lavait pas avant le dîner.", "She did not use to wash before dinner."), sentence("Quand se lavait-elle ?", "When did she use to wash?")),
      passeCompose: examples(sentence("Elle s’est lavée avant le dîner.", "She washed before dinner."), sentence("Elle ne s’est pas lavée avant le dîner.", "She did not wash before dinner."), sentence("S’est-elle lavée avant le dîner ?", "Did she wash before dinner?")),
      imperative: imperativeExamples(sentence("Lave-toi les mains avant de manger !", "Wash your hands before eating!"), sentence("Ne te lave pas les mains avec ce produit !", "Do not wash your hands with this product!")),
      contrastIds: ["se-laver-body-parts"]
    },
    {
      key: "seLever",
      infinitive: "se lever",
      ipa: "/sə lə.ve/",
      meaning: "to get up",
      type: "reflexive",
      lexicalStatus: "occasional",
      agreementMode: "direct-se",
      agreementTitle: "Direct se: agree with the person getting up",
      agreementExplanation: "In the ordinary use, se is direct, so the participle agrees: elle s’est levée, elles se sont levées.",
      participle: "levé",
      specialNote: "The imperfect follows the present nous stem lev-: je me levais, nous nous levions.",
      present: examples(sentence("Elle se lève à six heures.", "She gets up at six."), sentence("Elle ne se lève pas à six heures.", "She does not get up at six."), sentence("À quelle heure se lève-t-elle ?", "What time does she get up?")),
      imperfect: examples(sentence("Elle se levait à six heures.", "She used to get up at six."), sentence("Elle ne se levait pas à six heures.", "She did not use to get up at six."), sentence("À quelle heure se levait-elle ?", "What time did she use to get up?")),
      passeCompose: examples(sentence("Elle s’est levée à six heures.", "She got up at six."), sentence("Elle ne s’est pas levée à six heures.", "She did not get up at six."), sentence("À quelle heure s’est-elle levée ?", "What time did she get up?")),
      imperative: imperativeExamples(sentence("Lève-toi maintenant !", "Get up now!"), sentence("Ne te lève pas encore !", "Do not get up yet!"))
    },
    {
      key: "seReposer",
      infinitive: "se reposer",
      ipa: "/sə ʁə.po.ze/",
      meaning: "to rest",
      type: "essential",
      lexicalStatus: "lexicalized",
      agreementMode: "subject",
      agreementTitle: "Lexicalized use: agree with the subject",
      agreementExplanation: "In the ordinary meaning to rest, se has no useful separate object role. The participle agrees with the subject.",
      participle: "reposé",
      present: examples(sentence("Elle se repose après le travail.", "She rests after work."), sentence("Elle ne se repose pas après le travail.", "She does not rest after work."), sentence("Quand se repose-t-elle ?", "When does she rest?")),
      imperfect: examples(sentence("Elle se reposait après le travail.", "She used to rest after work."), sentence("Elle ne se reposait pas après le travail.", "She did not use to rest after work."), sentence("Quand se reposait-elle ?", "When did she use to rest?")),
      passeCompose: examples(sentence("Elle s’est reposée après le travail.", "She rested after work."), sentence("Elle ne s’est pas reposée après le travail.", "She did not rest after work."), sentence("S’est-elle reposée après le travail ?", "Did she rest after work?")),
      imperative: imperativeExamples(sentence("Repose-toi cet après-midi !", "Rest this afternoon!"), sentence("Ne te repose pas trop longtemps !", "Do not rest for too long!"))
    },
    {
      key: "sAppeler",
      infinitive: "s’appeler",
      ipa: "/sa.ple/",
      meaning: "to be called / be named",
      type: "passive",
      secondaryTypes: ["reflexive"],
      lexicalStatus: "lexicalized",
      agreementMode: "subject",
      agreementTitle: "Naming use: agree with the subject",
      agreementExplanation: "In the meaning to be called, the subject receives the name, so the participle agrees. The form can also be directly reflexive when it means to call oneself.",
      participle: "appelé",
      specialNote: "The imperfect uses one l: elle s’appelait. The futur simple doubles l: elle s’appellera.",
      present: examples(sentence("L’association s’appelle Horizon.", "The association is called Horizon."), sentence("L’association ne s’appelle pas Horizon.", "The association is not called Horizon."), sentence("Comment s’appelle l’association ?", "What is the association called?")),
      imperfect: examples(sentence("L’association s’appelait Horizon.", "The association used to be called Horizon."), sentence("L’association ne s’appelait pas Horizon.", "The association was not called Horizon."), sentence("Comment s’appelait l’association ?", "What was the association called?")),
      passeCompose: examples(sentence("L’association s’est d’abord appelée Horizon.", "The association was first called Horizon."), sentence("L’association ne s’est jamais appelée Horizon.", "The association was never called Horizon."), sentence("Comment l’association s’est-elle d’abord appelée ?", "What was the association first called?")),
      imperative: imperativeExamples(sentence("Pour le jeu, appelle-toi Léo !", "For the game, call yourself Léo!"), sentence("Ne t’appelle pas Léo dans le jeu !", "Do not call yourself Léo in the game!"), "These commands use the literal reflexive sense ‘call yourself’; commands with the passive naming sense are uncommon.")
    },
    {
      key: "sHabiller",
      infinitive: "s’habiller",
      ipa: "/sa.bi.je/",
      meaning: "to get dressed",
      type: "reflexive",
      lexicalStatus: "occasional",
      agreementMode: "direct-se",
      agreementTitle: "Direct se: agree with the person getting dressed",
      agreementExplanation: "With no separate direct object, se represents the person being dressed and the participle agrees.",
      participle: "habillé",
      present: examples(sentence("Elle s’habille en noir.", "She dresses in black."), sentence("Elle ne s’habille pas en noir.", "She does not dress in black."), sentence("Comment s’habille-t-elle pour la soirée ?", "How does she dress for the evening?")),
      imperfect: examples(sentence("Elle s’habillait en noir.", "She used to dress in black."), sentence("Elle ne s’habillait pas en noir.", "She did not use to dress in black."), sentence("Comment s’habillait-elle pour la soirée ?", "How did she dress for the evening?")),
      passeCompose: examples(sentence("Elle s’est habillée en noir.", "She got dressed in black."), sentence("Elle ne s’est pas habillée en noir.", "She did not get dressed in black."), sentence("Comment s’est-elle habillée pour la soirée ?", "How did she dress for the evening?")),
      imperative: imperativeExamples(sentence("Habille-toi chaudement !", "Dress warmly!"), sentence("Ne t’habille pas trop légèrement !", "Do not dress too lightly!"))
    },
    {
      key: "seTrouver",
      infinitive: "se trouver",
      ipa: "/sə tʁu.ve/",
      meaning: "to be located / find oneself",
      type: "essential",
      lexicalStatus: "lexicalized",
      agreementMode: "contextual",
      agreementTitle: "Context decides: location, direct se, or beneficiary",
      agreementExplanation: "Agree in se trouver seul / seule. Do not agree in se trouver quelque chose because se is indirect and the following noun is the direct object.",
      participle: "trouvé",
      present: examples(sentence("Elle se trouve devant la gare.", "She is in front of the train station."), sentence("Elle ne se trouve pas devant la gare.", "She is not in front of the train station."), sentence("Où se trouve-t-elle ?", "Where is she?")),
      imperfect: examples(sentence("Elle se trouvait devant la gare.", "She was in front of the train station."), sentence("Elle ne se trouvait pas devant la gare.", "She was not in front of the train station."), sentence("Où se trouvait-elle ?", "Where was she?")),
      passeCompose: examples(sentence("Elle s’est trouvée seule devant la gare.", "She found herself alone in front of the train station."), sentence("Elle ne s’est pas trouvée seule devant la gare.", "She did not find herself alone in front of the train station."), sentence("S’est-elle trouvée seule devant la gare ?", "Did she find herself alone in front of the train station?")),
      imperative: imperativeExamples(sentence("Trouve-toi une place près de nous !", "Find yourself a seat near us!"), sentence("Ne te trouve pas de place trop loin de nous !", "Do not find yourself a seat too far from us!"), "The imperative naturally uses se trouver quelque chose (‘find oneself something’), not the static location sense."),
      contrastIds: ["se-trouver-context"]
    },
    {
      key: "sePasser",
      infinitive: "se passer",
      ipa: "/sə pa.se/",
      meaning: "to happen / go / do without",
      type: "essential",
      secondaryTypes: ["reciprocal"],
      lexicalStatus: "lexicalized",
      agreementMode: "contextual",
      agreementTitle: "Main meanings agree; reciprocal indirect se does not",
      agreementExplanation: "Agree with the subject in the lexicalized meanings ‘happen / go’ and se passer de: la réunion s’est bien passée; elles se sont passées de voiture. Do not agree in se passer quelque chose when se is indirect and a COD follows: elles se sont passé le sel.",
      participle: "passé",
      specialNote: "Keep the three structures distinct: se passer = happen / go; se passer de = do without; se passer quelque chose = pass something to one another.",
      present: examples(sentence("La réunion se passe bien.", "The meeting is going well."), sentence("La réunion ne se passe pas bien.", "The meeting is not going well."), sentence("Comment se passe la réunion ?", "How is the meeting going?")),
      imperfect: examples(sentence("La réunion se passait bien.", "The meeting was going well."), sentence("La réunion ne se passait pas bien.", "The meeting was not going well."), sentence("Comment se passait la réunion ?", "How was the meeting going?")),
      passeCompose: examples(sentence("La réunion s’est bien passée.", "The meeting went well."), sentence("La réunion ne s’est pas bien passée.", "The meeting did not go well."), sentence("Comment la réunion s’est-elle passée ?", "How did the meeting go?")),
      imperative: imperativeExamples(sentence("Passe-toi de ton téléphone pendant une heure !", "Go without your phone for an hour!"), sentence("Ne te passe pas de ton téléphone si tu attends un appel important !", "Do not go without your phone if you are expecting an important call!"), "Commands use se passer de (‘do without’); the ‘happen’ meaning does not naturally take a command."),
      contrastIds: ["se-passer-context"]
    },
    {
      key: "sePromener",
      infinitive: "se promener",
      ipa: "/sə pʁɔm.ne/",
      meaning: "to take a walk / stroll",
      type: "reflexive",
      lexicalStatus: "lexicalized",
      agreementMode: "subject",
      agreementTitle: "Lexicalized movement use: agree with the subject",
      agreementExplanation: "In the ordinary meaning to take a walk, the participle agrees with the subject.",
      participle: "promené",
      specialNote: "The imperfect follows the present nous stem promen-: elles se promenaient.",
      present: examples(sentence("Elles se promènent au bord de la mer.", "They take a walk by the sea."), sentence("Elles ne se promènent pas au bord de la mer.", "They do not take a walk by the sea."), sentence("Où se promènent-elles ?", "Where do they take a walk?")),
      imperfect: examples(sentence("Elles se promenaient au bord de la mer.", "They used to walk by the sea."), sentence("Elles ne s’y promenaient pas.", "They did not use to walk there."), sentence("Où se promenaient-elles ?", "Where did they use to walk?")),
      passeCompose: examples(sentence("Elles se sont promenées au bord de la mer.", "They took a walk by the sea."), sentence("Elles ne s’y sont pas promenées.", "They did not take a walk there."), sentence("Où se sont-elles promenées ?", "Where did they take a walk?")),
      imperative: imperativeExamples(sentence("Promenons-nous dans le parc !", "Let’s take a walk in the park!"), sentence("Ne nous promenons pas sous la pluie !", "Let’s not take a walk in the rain!"))
    },
    {
      key: "seRappeler",
      infinitive: "se rappeler",
      ipa: "/sə ʁa.pə.le/",
      meaning: "to remember",
      type: "essential",
      lexicalStatus: "lexicalized",
      agreementMode: "indirect-se",
      agreementTitle: "The direct object controls agreement",
      agreementExplanation: "Use se rappeler quelque chose without de. Se is indirect here, so rappelé stays invariant before a following direct object: elles se sont rappelé cette histoire. It agrees with a preceding direct object: l’histoire qu’elles se sont rappelée.",
      participle: "rappelé",
      specialNote: "The present doubles l except with nous and vous: elle se rappelle, nous nous rappelons. The imperfect keeps one l (elle se rappelait), while the futur simple doubles it (elle se rappellera). Compare se rappeler quelque chose with se souvenir de quelque chose.",
      present: examples(sentence("Elle se rappelle cette adresse.", "She remembers this address."), sentence("Elle ne se rappelle pas cette adresse.", "She does not remember this address."), sentence("Quelle adresse se rappelle-t-elle ?", "Which address does she remember?")),
      imperfect: examples(sentence("Elle se rappelait cette adresse.", "She remembered this address."), sentence("Elle ne se rappelait pas cette adresse.", "She did not remember this address."), sentence("Quelle adresse se rappelait-elle ?", "Which address did she remember?")),
      passeCompose: examples(sentence("Elle s’est rappelé cette adresse.", "She remembered this address."), sentence("Elle ne s’est pas rappelé cette adresse.", "She did not remember this address."), sentence("Quelle adresse s’est-elle rappelée ?", "Which address did she remember?")),
      imperative: imperativeExamples(sentence("Rappelle-toi cette adresse !", "Remember this address!"), sentence("Ne te rappelle pas seulement les mauvais moments !", "Do not remember only the bad moments!")),
      contrastIds: ["se-rappeler-object"]
    },
    {
      key: "sAimer",
      infinitive: "s’aimer",
      ipa: "/sɛ.me/",
      meaning: "to love oneself / each other",
      type: "reciprocal",
      secondaryTypes: ["reflexive"],
      lexicalStatus: "occasional",
      agreementMode: "direct-se",
      agreementTitle: "Direct reciprocal or reflexive se: agreement",
      agreementExplanation: "Aimer takes a direct object. Whether the meaning is oneself or each other, a preceding se triggers agreement.",
      participle: "aimé",
      present: examples(sentence("Léa et Emma s’aiment beaucoup.", "Léa and Emma love each other very much."), sentence("Elles ne s’aiment pas beaucoup.", "They do not love each other very much."), sentence("Depuis quand s’aiment-elles ?", "How long have they loved each other?")),
      imperfect: examples(sentence("Elles s’aimaient beaucoup.", "They loved each other very much."), sentence("Elles ne s’aimaient pas beaucoup.", "They did not love each other very much."), sentence("Depuis quand s’aimaient-elles ?", "How long had they loved each other?")),
      passeCompose: examples(sentence("Elles se sont aimées.", "They loved each other."), sentence("Elles ne se sont pas aimées.", "They did not love each other."), sentence("Se sont-elles aimées ?", "Did they love each other?")),
      imperative: imperativeExamples(sentence("Aimez-vous les uns les autres !", "Love one another!"), sentence("Ne vous aimez pas seulement dans les bons moments !", "Do not love each other only in the good times!"))
    },
    {
      key: "seConnaitre",
      infinitive: "se connaître",
      ipa: "/sə kɔ.nɛtʁ/",
      meaning: "to know oneself / each other",
      type: "reciprocal",
      secondaryTypes: ["reflexive"],
      lexicalStatus: "occasional",
      agreementMode: "direct-se",
      agreementTitle: "Direct reciprocal or reflexive se: agreement",
      agreementExplanation: "Connaître takes a direct object, so se is direct in the ordinary reflexive and reciprocal meanings.",
      participle: "connu",
      specialNote: "The imperfect uses the connaiss- stem: elles se connaissaient.",
      present: examples(sentence("Elles se connaissent bien.", "They know each other well."), sentence("Elles ne se connaissent pas bien.", "They do not know each other well."), sentence("Depuis quand se connaissent-elles ?", "How long have they known each other?")),
      imperfect: examples(sentence("Elles se connaissaient déjà.", "They already knew each other."), sentence("Elles ne se connaissaient pas encore.", "They did not know each other yet."), sentence("Depuis quand se connaissaient-elles ?", "How long had they known each other?")),
      passeCompose: examples(sentence("Elles se sont connues à l’université.", "They got to know each other at university."), sentence("Elles ne se sont pas connues à l’université.", "They did not get to know each other at university."), sentence("Où se sont-elles connues ?", "Where did they get to know each other?")),
      imperative: imperativeExamples(sentence("Connais-toi toi-même !", "Know yourself!"), sentence("Ne te connais pas uniquement à travers le regard des autres !", "Do not know yourself only through other people’s eyes!"))
    },
    {
      key: "seMarier",
      infinitive: "se marier",
      ipa: "/sə ma.ʁje/",
      meaning: "to get married",
      type: "essential",
      secondaryTypes: ["reciprocal"],
      lexicalStatus: "lexicalized",
      agreementMode: "subject",
      agreementTitle: "Idiomatic marriage use: agree with the subject",
      agreementExplanation: "In the established meaning to get married, the participle agrees with the subject. A plural pair can add reciprocal meaning.",
      participle: "marié",
      specialNote: "The imperfect nous and vous forms contain written double i: nous nous mariions, vous vous mariiez.",
      present: examples(sentence("Elles se marient en juin.", "They are getting married in June."), sentence("Elles ne se marient pas en juin.", "They are not getting married in June."), sentence("Quand se marient-elles ?", "When are they getting married?")),
      imperfect: examples(sentence("Autrefois, on se mariait souvent plus jeune.", "In the past, people often married younger."), sentence("On ne se mariait pas toujours par amour.", "People did not always marry for love."), sentence("À quel âge se mariait-on autrefois ?", "At what age did people marry in the past?")),
      passeCompose: examples(sentence("Elles se sont mariées en juin.", "They got married in June."), sentence("Elles ne se sont pas mariées en juin.", "They did not get married in June."), sentence("Quand se sont-elles mariées ?", "When did they get married?")),
      imperative: imperativeExamples(sentence("Mariez-vous quand vous serez prêts !", "Get married when you are ready!"), sentence("Ne vous mariez pas trop vite !", "Do not get married too quickly!"))
    },
    {
      key: "seVoir",
      infinitive: "se voir",
      ipa: "/sə vwaʁ/",
      meaning: "to see oneself / each other",
      type: "reciprocal",
      secondaryTypes: ["reflexive"],
      lexicalStatus: "occasional",
      agreementMode: "direct-se",
      agreementTitle: "Direct se: agreement in the ordinary reciprocal use",
      agreementExplanation: "Voir takes a direct object, so se is direct when people see themselves or each other. Se voir followed by an infinitive requires a separate advanced rule.",
      participle: "vu",
      specialNote: "The imperfect uses the present nous stem voy-: je me voyais, nous nous voyions.",
      present: examples(sentence("Elles se voient chaque semaine.", "They see each other every week."), sentence("Elles ne se voient pas chaque semaine.", "They do not see each other every week."), sentence("Quand se voient-elles ?", "When do they see each other?")),
      imperfect: examples(sentence("Elles se voyaient chaque semaine.", "They used to see each other every week."), sentence("Elles ne se voyaient pas chaque semaine.", "They did not see each other every week."), sentence("Quand se voyaient-elles ?", "When did they use to see each other?")),
      passeCompose: examples(sentence("Elles se sont vues hier.", "They saw each other yesterday."), sentence("Elles ne se sont pas vues hier.", "They did not see each other yesterday."), sentence("Se sont-elles vues hier ?", "Did they see each other yesterday?")),
      imperative: imperativeExamples(sentence("Voyons-nous demain !", "Let’s see each other tomorrow!"), sentence("Ne nous voyons pas trop tard !", "Let’s not meet too late!"))
    },
    {
      key: "seRegarder",
      infinitive: "se regarder",
      ipa: "/sə ʁə.ɡaʁ.de/",
      meaning: "to look at oneself / each other",
      type: "reciprocal",
      secondaryTypes: ["reflexive"],
      lexicalStatus: "occasional",
      agreementMode: "direct-se",
      agreementTitle: "Direct reciprocal or reflexive se: agreement",
      agreementExplanation: "Regarder takes a direct object, so the preceding reflexive pronoun triggers agreement.",
      participle: "regardé",
      present: examples(sentence("Elles se regardent dans le miroir.", "They look at themselves in the mirror."), sentence("Elles ne se regardent pas dans le miroir.", "They do not look at themselves in the mirror."), sentence("Pourquoi se regardent-elles ?", "Why are they looking at each other?")),
      imperfect: examples(sentence("Elles se regardaient en silence.", "They were looking at each other silently."), sentence("Elles ne se regardaient pas.", "They were not looking at each other."), sentence("Pourquoi se regardaient-elles ?", "Why were they looking at each other?")),
      passeCompose: examples(sentence("Elles se sont regardées en silence.", "They looked at each other silently."), sentence("Elles ne se sont pas regardées.", "They did not look at each other."), sentence("Pourquoi se sont-elles regardées ?", "Why did they look at each other?")),
      imperative: imperativeExamples(sentence("Regardez-vous dans le miroir !", "Look at yourselves in the mirror!"), sentence("Ne vous regardez pas pendant toute la réunion !", "Do not look at each other throughout the entire meeting!"))
    },
    {
      key: "seSouhaiter",
      infinitive: "se souhaiter",
      ipa: "/sə swe.te/",
      meaning: "to wish each other / oneself",
      type: "reciprocal",
      secondaryTypes: ["reflexive"],
      lexicalStatus: "occasional",
      agreementMode: "indirect-se",
      agreementTitle: "Indirect se: no agreement with the subject",
      agreementExplanation: "Souhaiter quelque chose à quelqu’un makes se an indirect object. Write elles se sont souhaité bonne chance, without -es. A separate preceding direct object can trigger agreement: les bonnes choses qu’elles se sont souhaitées.",
      participle: "souhaité",
      specialNote: "The plural commonly expresses mutual wishes: se souhaiter bonne nuit, bonne chance, or bonne année. Singular forms mean wishing something to oneself and are less common.",
      present: examples(sentence("Elles se souhaitent bonne chance.", "They wish each other good luck."), sentence("Elles ne se souhaitent pas bonne chance.", "They do not wish each other good luck."), sentence("Que se souhaitent-elles ?", "What do they wish each other?")),
      imperfect: examples(sentence("Elles se souhaitaient bonne nuit chaque soir.", "They used to wish each other good night every evening."), sentence("Elles ne se souhaitaient pas bonne nuit.", "They did not use to wish each other good night."), sentence("Quand se souhaitaient-elles bonne nuit ?", "When did they use to wish each other good night?")),
      passeCompose: examples(sentence("Elles se sont souhaité bonne chance.", "They wished each other good luck."), sentence("Elles ne se sont pas souhaité bonne chance.", "They did not wish each other good luck."), sentence("Se sont-elles souhaité bonne chance ?", "Did they wish each other good luck?")),
      imperative: imperativeExamples(sentence("Souhaitons-nous bonne chance !", "Let’s wish each other good luck!"), sentence("Ne vous souhaitez pas de mal !", "Do not wish each other harm!"), "Reciprocal commands naturally use nous or plural vous: souhaitons-nous, souhaitez-vous. The singular souhaite-toi means wish yourself.")
    },
    {
      key: "seDire",
      infinitive: "se dire",
      ipa: "/sə diʁ/",
      meaning: "to say to oneself / each other",
      type: "reciprocal",
      secondaryTypes: ["reflexive"],
      lexicalStatus: "occasional",
      agreementMode: "indirect-se",
      agreementTitle: "Se is indirect: dit stays invariant",
      agreementExplanation: "Dire quelque chose à quelqu’un makes se an indirect object. Do not agree with se. A separate preceding COD can still trigger agreement: les histoires qu’elles se sont dites.",
      participle: "dit",
      specialNote: "The imperfect follows nous disons: elles se disaient.",
      present: examples(sentence("Elles se disent bonjour chaque matin.", "They say hello to each other every morning."), sentence("Elles ne se disent pas bonjour.", "They do not say hello to each other."), sentence("Que se disent-elles chaque matin ?", "What do they say to each other every morning?")),
      imperfect: examples(sentence("Elles se disaient tout.", "They used to tell each other everything."), sentence("Elles ne se disaient pas tout.", "They did not tell each other everything."), sentence("Que se disaient-elles ?", "What did they use to tell each other?")),
      passeCompose: examples(sentence("Elles se sont dit bonjour.", "They said hello to each other."), sentence("Elles ne se sont pas dit bonjour.", "They did not say hello to each other."), sentence("Se sont-elles dit bonjour ?", "Did they say hello to each other?")),
      imperative: imperativeExamples(sentence("Dites-vous la vérité !", "Tell each other the truth!"), sentence("Ne vous dites pas de mensonges !", "Do not tell each other lies!")),
      contrastIds: ["se-dire-objects"]
    },
    {
      key: "seVendre",
      infinitive: "se vendre",
      ipa: "/sə vɑ̃dʁ/",
      meaning: "to sell / be sold",
      type: "passive",
      lexicalStatus: "occasional",
      agreementMode: "subject",
      agreementTitle: "Passive meaning: agree with the grammatical subject",
      agreementExplanation: "The thing being sold is the grammatical subject, so the participle agrees with it.",
      participle: "vendu",
      present: examples(sentence("Ces maisons se vendent vite.", "These houses sell quickly."), sentence("Ces maisons ne se vendent pas vite.", "These houses do not sell quickly."), sentence("Pourquoi ces maisons se vendent-elles si vite ?", "Why do these houses sell so quickly?")),
      imperfect: examples(sentence("Ces maisons se vendaient vite.", "These houses used to sell quickly."), sentence("Ces maisons ne se vendaient pas vite.", "These houses did not sell quickly."), sentence("Pourquoi ces maisons se vendaient-elles si vite ?", "Why did these houses sell so quickly?")),
      passeCompose: examples(sentence("Ces maisons se sont vendues rapidement.", "These houses sold quickly."), sentence("Ces maisons ne se sont pas vendues rapidement.", "These houses did not sell quickly."), sentence("Ces maisons se sont-elles vendues rapidement ?", "Did these houses sell quickly?")),
      imperative: imperativeExamples(sentence("Vends-toi avec confiance pendant l’entretien !", "Market yourself confidently during the interview!"), sentence("Ne te vends pas à n’importe quel prix !", "Do not sell yourself at just any price!"), "These commands use the direct reflexive sense ‘sell or market yourself’; the passive ‘be sold’ sense is not normally a command.")
    },
    {
      key: "seSouvenir",
      infinitive: "se souvenir",
      ipa: "/sə su.və.niʁ/",
      meaning: "to remember",
      type: "essential",
      lexicalStatus: "essential",
      agreementMode: "subject",
      agreementTitle: "Essentially pronominal: agree with the subject",
      agreementExplanation: "Se has no separate object function in se souvenir de. The participle agrees with the subject.",
      participle: "souvenu",
      specialNote: "The imperfect follows the present nous stem souven-: elle se souvenait.",
      present: examples(sentence("Elle se souvient de ce voyage.", "She remembers this trip."), sentence("Elle ne se souvient pas de ce voyage.", "She does not remember this trip."), sentence("De quoi se souvient-elle ?", "What does she remember?")),
      imperfect: examples(sentence("Elle se souvenait de ce voyage.", "She remembered this trip."), sentence("Elle ne s’en souvenait pas.", "She did not remember it."), sentence("De quoi se souvenait-elle ?", "What did she remember?")),
      passeCompose: examples(sentence("Elle s’est souvenue de ce voyage.", "She remembered this trip."), sentence("Elle ne s’en est pas souvenue.", "She did not remember it."), sentence("De quoi s’est-elle souvenue ?", "What did she remember?")),
      imperative: imperativeExamples(sentence("Souviens-toi de cette adresse !", "Remember this address!"), sentence("Ne te souviens pas uniquement des mauvais moments !", "Do not remember only the bad times!"))
    },
    {
      key: "sEnvoler",
      infinitive: "s’envoler",
      ipa: "/sɑ̃.vɔ.le/",
      meaning: "to fly away / take off",
      type: "essential",
      lexicalStatus: "essential",
      agreementMode: "subject",
      agreementTitle: "Essentially pronominal: agree with the subject",
      agreementExplanation: "In modern ordinary use, s’envoler is essentially pronominal and its participle agrees with the subject.",
      participle: "envolé",
      present: examples(sentence("Les hirondelles s’envolent à l’aube.", "The swallows fly away at dawn."), sentence("Elles ne s’envolent pas à l’aube.", "They do not fly away at dawn."), sentence("Quand s’envolent-elles ?", "When do they fly away?")),
      imperfect: examples(sentence("Elles s’envolaient à l’aube.", "They used to fly away at dawn."), sentence("Elles ne s’envolaient pas à l’aube.", "They did not fly away at dawn."), sentence("Quand s’envolaient-elles ?", "When did they use to fly away?")),
      passeCompose: examples(sentence("Elles se sont envolées à l’aube.", "They flew away at dawn."), sentence("Elles ne se sont pas envolées à l’aube.", "They did not fly away at dawn."), sentence("Quand se sont-elles envolées ?", "When did they fly away?")),
      imperative: imperativeExamples(sentence("Envole-toi, petit oiseau !", "Fly away, little bird!"), sentence("Ne t’envole pas trop loin !", "Do not fly too far away!"))
    },
    {
      key: "sAssumer",
      infinitive: "s’assumer",
      ipa: "/sa.sy.me/",
      meaning: "to accept / own oneself",
      type: "reflexive",
      lexicalStatus: "occasional",
      agreementMode: "direct-se",
      agreementTitle: "Direct se: agreement",
      agreementExplanation: "In the meaning to accept oneself, se is direct and the participle agrees with the subject represented by se.",
      participle: "assumé",
      present: examples(sentence("Elle s’assume pleinement.", "She fully accepts herself."), sentence("Elle ne s’assume pas encore.", "She does not accept herself yet."), sentence("Est-ce qu’elle s’assume pleinement ?", "Does she fully accept herself?")),
      imperfect: examples(sentence("Elle s’assumait davantage.", "She was becoming more accepting of herself."), sentence("Elle ne s’assumait pas encore.", "She did not accept herself yet."), sentence("Est-ce qu’elle s’assumait davantage ?", "Was she becoming more accepting of herself?")),
      passeCompose: examples(sentence("Elle s’est enfin assumée.", "She finally accepted herself."), sentence("Elle ne s’est pas encore assumée.", "She has not accepted herself yet."), sentence("S’est-elle enfin assumée ?", "Did she finally accept herself?")),
      imperative: imperativeExamples(sentence("Assume-toi pleinement !", "Accept yourself fully!"), sentence("Ne t’assume pas seulement en privé !", "Do not accept yourself only in private!"))
    },
    {
      key: "sEnnuyer",
      infinitive: "s’ennuyer",
      ipa: "/sɑ̃.nɥi.je/",
      meaning: "to be bored",
      type: "essential",
      lexicalStatus: "lexicalized",
      agreementMode: "subject",
      agreementTitle: "Lexicalized meaning: agree with the subject",
      agreementExplanation: "In the lexicalized meaning to be bored, se has no useful separate object role and the participle agrees with the subject.",
      participle: "ennuyé",
      specialNote: "The imperfect keeps y; nous and vous also add a written i: je m’ennuyais, nous nous ennuyions, vous vous ennuyiez.",
      present: examples(sentence("Elles s’ennuient pendant le trajet.", "They are bored during the trip."), sentence("Elles ne s’ennuient pas pendant le trajet.", "They are not bored during the trip."), sentence("Pourquoi s’ennuient-elles ?", "Why are they bored?")),
      imperfect: examples(sentence("Elles s’ennuyaient pendant le trajet.", "They were bored during the trip."), sentence("Elles ne s’ennuyaient pas.", "They were not bored."), sentence("Pourquoi s’ennuyaient-elles ?", "Why were they bored?")),
      passeCompose: examples(sentence("Elles se sont ennuyées pendant le trajet.", "They were bored during the trip."), sentence("Elles ne se sont pas ennuyées.", "They were not bored."), sentence("Pourquoi se sont-elles ennuyées ?", "Why were they bored?")),
      imperative: imperativeExamples(sentence("Ennuyez-vous sans moi si vous voulez !", "Be bored without me if you want!"), sentence("Ne vous ennuyez pas pendant le trajet !", "Do not be bored during the trip!"), "The affirmative command is grammatically possible but usually sarcastic or strongly context-dependent; the negative command is much more common.")
    },
    {
      key: "sInquieter",
      infinitive: "s’inquiéter",
      ipa: "/sɛ̃.kje.te/",
      meaning: "to worry / be worried",
      type: "essential",
      lexicalStatus: "lexicalized",
      agreementMode: "subject",
      agreementTitle: "Lexicalized meaning: agree with the subject",
      agreementExplanation: "In the established pronominal meaning to worry or be worried, se has no separate object role and the participle agrees with the subject.",
      participle: "inquiété",
      specialNote: "For the futur simple, this app uses the traditional spelling je m’inquiéterai; the rectified spelling je m’inquièterai is also accepted.",
      present: examples(sentence("Elles s’inquiètent pour leur mère.", "They worry about their mother."), sentence("Elles ne s’inquiètent pas pour leur mère.", "They do not worry about their mother."), sentence("Pourquoi s’inquiètent-elles pour leur mère ?", "Why do they worry about their mother?")),
      imperfect: examples(sentence("Elles s’inquiétaient souvent pour leur mère.", "They often worried about their mother."), sentence("Elles ne s’inquiétaient pas pour leur mère.", "They did not worry about their mother."), sentence("Pourquoi s’inquiétaient-elles pour leur mère ?", "Why did they worry about their mother?")),
      passeCompose: examples(sentence("Elles se sont inquiétées pour leur mère.", "They worried about their mother."), sentence("Elles ne se sont pas inquiétées pour leur mère.", "They did not worry about their mother."), sentence("Pourquoi se sont-elles inquiétées pour leur mère ?", "Why did they worry about their mother?")),
      imperative: imperativeExamples(sentence("Inquiète-toi seulement si la fièvre monte !", "Worry only if the fever rises!"), sentence("Ne t’inquiète pas pour moi !", "Do not worry about me!"), "The affirmative command is possible, but the reassuring negative Ne t’inquiète pas is much more common.")
    },
    {
      key: "seDetendre",
      infinitive: "se détendre",
      ipa: "/sə de.tɑ̃dʁ/",
      meaning: "to relax",
      type: "essential",
      lexicalStatus: "lexicalized",
      agreementMode: "subject",
      agreementTitle: "Change-of-state meaning: agree with the subject",
      agreementExplanation: "In the ordinary meaning to relax, se is part of the change-of-state construction and the participle agrees with the subject.",
      participle: "détendu",
      present: examples(sentence("Elles se détendent après le travail.", "They relax after work."), sentence("Elles ne se détendent pas après le travail.", "They do not relax after work."), sentence("Comment se détendent-elles ?", "How do they relax?")),
      imperfect: examples(sentence("Elles se détendaient après le travail.", "They used to relax after work."), sentence("Elles ne se détendaient pas.", "They did not relax."), sentence("Comment se détendaient-elles ?", "How did they use to relax?")),
      passeCompose: examples(sentence("Elles se sont détendues après le travail.", "They relaxed after work."), sentence("Elles ne se sont pas détendues.", "They did not relax."), sentence("Comment se sont-elles détendues ?", "How did they relax?")),
      imperative: imperativeExamples(sentence("Détends-toi après le travail !", "Relax after work!"), sentence("Ne te détends pas avant d’avoir fini !", "Do not relax before you have finished!"))
    },
    {
      key: "seCalmer",
      infinitive: "se calmer",
      ipa: "/sə kal.me/",
      meaning: "to calm down",
      type: "essential",
      lexicalStatus: "lexicalized",
      agreementMode: "subject",
      agreementTitle: "Change-of-state meaning: agree with the subject",
      agreementExplanation: "In the ordinary meaning to calm down, the participle agrees with the subject.",
      participle: "calmé",
      present: examples(sentence("Elles se calment grâce à la musique.", "They calm down thanks to music."), sentence("Elles ne se calment pas.", "They do not calm down."), sentence("Comment se calment-elles ?", "How do they calm down?")),
      imperfect: examples(sentence("Elles se calmaient grâce à la musique.", "They used to calm down thanks to music."), sentence("Elles ne se calmaient pas.", "They did not calm down."), sentence("Comment se calmaient-elles ?", "How did they calm down?")),
      passeCompose: examples(sentence("Elles se sont calmées.", "They calmed down."), sentence("Elles ne se sont pas calmées.", "They did not calm down."), sentence("Comment se sont-elles calmées ?", "How did they calm down?")),
      imperative: imperativeExamples(sentence("Calme-toi avant de répondre !", "Calm down before answering!"), sentence("Ne te calme pas trop vite : le danger n’est pas passé !", "Do not calm down too quickly: the danger has not passed!"), "A negative command needs a context where remaining alert matters; the affirmative is far more common.")
    },
    {
      key: "seBaigner",
      infinitive: "se baigner",
      ipa: "/sə bɛ.ɲe/",
      meaning: "to swim / bathe",
      type: "reflexive",
      lexicalStatus: "lexicalized",
      agreementMode: "direct-se",
      agreementTitle: "Ordinary reflexive use: agreement",
      agreementExplanation: "In the ordinary meaning to bathe or swim, the reflexive form agrees with the person or people bathing.",
      participle: "baigné",
      specialNote: "The imperfect nous and vous forms are nous nous baignions and vous vous baigniez.",
      present: examples(sentence("Elles se baignent dans la mer.", "They swim in the sea."), sentence("Elles ne se baignent pas dans la mer.", "They do not swim in the sea."), sentence("Où se baignent-elles ?", "Where do they swim?")),
      imperfect: examples(sentence("Elles se baignaient dans la mer.", "They used to swim in the sea."), sentence("Elles ne s’y baignaient pas.", "They did not use to swim there."), sentence("Où se baignaient-elles ?", "Where did they use to swim?")),
      passeCompose: examples(sentence("Elles se sont baignées dans la mer.", "They swam in the sea."), sentence("Elles ne s’y sont pas baignées.", "They did not swim there."), sentence("Où se sont-elles baignées ?", "Where did they swim?")),
      imperative: imperativeExamples(sentence("Baignez-vous ici !", "Swim here!"), sentence("Ne vous baignez pas ici !", "Do not swim here!"))
    },
    {
      key: "seControler",
      infinitive: "se contrôler",
      ipa: "/sə kɔ̃.tʁo.le/",
      meaning: "to control oneself / keep one’s composure",
      type: "reflexive",
      lexicalStatus: "occasional",
      agreementMode: "direct-se",
      agreementTitle: "Direct se: agreement",
      agreementExplanation: "In se contrôler, the subject controls itself. Se is the preceding direct object, so the participle agrees with the subject it represents.",
      participle: "contrôlé",
      specialNote: "Keep ô throughout the conjugation. Compare contrôler ses émotions (control one’s emotions) with se contrôler (control oneself).",
      present: examples(sentence("Elles se contrôlent pendant le débat.", "They control themselves during the debate."), sentence("Elles ne se contrôlent pas pendant le débat.", "They do not control themselves during the debate."), sentence("Se contrôlent-elles pendant le débat ?", "Do they control themselves during the debate?")),
      imperfect: examples(sentence("Elles se contrôlaient dans les situations difficiles.", "They used to control themselves in difficult situations."), sentence("Elles ne se contrôlaient pas dans les situations difficiles.", "They did not use to control themselves in difficult situations."), sentence("Se contrôlaient-elles dans les situations difficiles ?", "Did they use to control themselves in difficult situations?")),
      passeCompose: examples(sentence("Elles se sont contrôlées pendant le débat.", "They controlled themselves during the debate."), sentence("Elles ne se sont pas contrôlées pendant le débat.", "They did not control themselves during the debate."), sentence("Se sont-elles contrôlées pendant le débat ?", "Did they control themselves during the debate?")),
      imperative: imperativeExamples(sentence("Contrôle-toi avant de répondre !", "Control yourself before answering!"), sentence("Ne te contrôle pas au point de cacher toutes tes émotions !", "Do not control yourself to the point of hiding all your emotions!"), "Use contrôle-toi, contrôlons-nous, contrôlez-vous. In negative commands, put the reflexive pronoun before the verb: ne te contrôle pas.")
    },
    {
      key: "sAbonner",
      infinitive: "s’abonner à",
      sourceInfinitive: "s’abonner",
      ipa: "/sa.bɔ.ne a/",
      meaning: "to subscribe to",
      type: "reflexive",
      lexicalStatus: "occasional",
      agreementMode: "direct-se",
      agreementTitle: "Direct se: agreement",
      agreementExplanation: "Abonner quelqu’un means to take out a subscription for someone; s’abonner means to subscribe oneself. Se is the preceding direct object, so the participle agrees with the subject it represents.",
      participle: "abonné",
      specialNote: "Keep à before the publication, service, or channel: s’abonner au journal, aux alertes, à une chaîne. Je m’y abonne means I subscribe to it. Before the vowel, me / te / se become m’ / t’ / s’.",
      present: examples(sentence("Elles s’abonnent au journal local.", "They subscribe to the local newspaper."), sentence("Elles ne s’abonnent pas au journal local.", "They do not subscribe to the local newspaper."), sentence("À quel journal s’abonnent-elles ?", "Which newspaper do they subscribe to?")),
      imperfect: examples(sentence("Elles s’abonnaient à cette revue chaque année.", "They used to subscribe to this magazine every year."), sentence("Elles ne s’abonnaient pas à cette revue.", "They did not use to subscribe to this magazine."), sentence("À quelle revue s’abonnaient-elles ?", "Which magazine did they use to subscribe to?")),
      passeCompose: examples(sentence("Elles se sont abonnées au journal local.", "They subscribed to the local newspaper."), sentence("Elles ne se sont pas abonnées au journal local.", "They did not subscribe to the local newspaper."), sentence("À quel journal se sont-elles abonnées ?", "Which newspaper did they subscribe to?")),
      imperative: imperativeExamples(sentence("Abonne-toi à cette chaîne !", "Subscribe to this channel!"), sentence("Ne t’abonne pas à ce service !", "Do not subscribe to this service!"), "Use abonne-toi, abonnons-nous, abonnez-vous. In negative commands, the reflexive pronoun goes before the verb: ne t’abonne pas.")
    },
    {
      key: "sOccuper",
      infinitive: "s’occuper de",
      sourceInfinitive: "s’occuper",
      ipa: "/sɔ.ky.pe də/",
      meaning: "to take care of / deal with",
      type: "essential",
      lexicalStatus: "lexicalized",
      agreementMode: "subject",
      agreementTitle: "Lexicalized meaning: agree with the subject",
      agreementExplanation: "In s’occuper de, the pronominal form means to take care of or deal with. The participle agrees with the subject; de introduces the person or thing being looked after.",
      participle: "occupé",
      specialNote: "Compare occuper les enfants (keep the children busy) with s’occuper des enfants (take care of the children). Use de + infinitive for a task: Je m’occupe de préparer le repas. Je m’en occupe means I’ll take care of it. S’occuper à + infinitive can mean to keep oneself busy doing something.",
      present: examples(sentence("Elles s’occupent des enfants.", "They take care of the children."), sentence("Elles ne s’occupent pas des enfants.", "They do not take care of the children."), sentence("De qui s’occupent-elles ?", "Who do they take care of?")),
      imperfect: examples(sentence("Elles s’occupaient des enfants.", "They used to take care of the children."), sentence("Elles ne s’occupaient pas des enfants.", "They did not use to take care of the children."), sentence("De qui s’occupaient-elles ?", "Who did they use to take care of?")),
      passeCompose: examples(sentence("Elles se sont occupées des enfants.", "They took care of the children."), sentence("Elles ne se sont pas occupées des enfants.", "They did not take care of the children."), sentence("De qui se sont-elles occupées ?", "Who did they take care of?")),
      imperative: imperativeExamples(sentence("Occupe-toi des enfants !", "Take care of the children!"), sentence("Ne t’occupe pas de ce problème !", "Do not deal with this problem!"), "The affirmative uses -toi after the verb; the negative keeps t’ before it. With en: Occupe-t’en ! (Take care of it!).")
    },
    {
      key: "sInteresser",
      infinitive: "s’intéresser à",
      sourceInfinitive: "s’intéresser",
      ipa: "/sɛ̃.te.ʁe.se a/",
      meaning: "to be interested in",
      type: "essential",
      lexicalStatus: "lexicalized",
      agreementMode: "subject",
      agreementTitle: "Lexicalized meaning: agree with the subject",
      agreementExplanation: "In s’intéresser à, se is part of the established pronominal meaning. The participle agrees with the subject; à introduces the topic, not the reflexive object.",
      participle: "intéressé",
      specialNote: "Compare intéresser quelqu’un (to interest someone): Ce cours m’intéresse. S’intéresser à quelque chose means to be interested in something: Je m’intéresse à ce cours; je m’y intéresse.",
      present: examples(sentence("Elles s’intéressent à l’histoire.", "They are interested in history."), sentence("Elles ne s’intéressent pas à l’histoire.", "They are not interested in history."), sentence("À quoi s’intéressent-elles ?", "What are they interested in?")),
      imperfect: examples(sentence("Elles s’intéressaient à l’histoire.", "They were interested in history."), sentence("Elles ne s’y intéressaient pas.", "They were not interested in it."), sentence("À quoi s’intéressaient-elles ?", "What were they interested in?")),
      passeCompose: examples(sentence("Elles se sont intéressées à l’histoire.", "They became interested in history."), sentence("Elles ne s’y sont pas intéressées.", "They did not become interested in it."), sentence("À quoi se sont-elles intéressées ?", "What did they become interested in?")),
      imperative: imperativeExamples(sentence("Intéresse-toi à l’histoire locale !", "Take an interest in local history!"), sentence("Ne t’intéresse pas seulement aux dates !", "Do not be interested only in dates!"))
    }
  ];

  function cloneRows(rows) {
    return Array.isArray(rows) ? rows.map(row => ({ ...row })) : [];
  }

  function unwrapIpa(value) {
    return String(value || "").trim().replace(/^\//, "").replace(/\/$/, "");
  }

  function wrapIpa(value) {
    return `/${unwrapIpa(value)}/`;
  }

  function beginsWithVowelSound(value) {
    return /^[aeiouyɑɛəɔœø]/u.test(unwrapIpa(value));
  }

  function getImperfectLexicalIpa(seed, pronoun) {
    const profile = imperfectIpaProfiles[seed.key];
    if (!profile) throw new Error(`${seed.infinitive} needs an imparfait IPA profile.`);
    return profile[pronoun] || profile.common;
  }

  function composeSimplePronominalIpa(seed, pronoun) {
    const lexicalIpa = getImperfectLexicalIpa(seed, pronoun);
    const prefixGroup = beginsWithVowelSound(lexicalIpa) ? "vowel" : "consonant";
    const prefix = simplePronominalPrefixIpa[prefixGroup][pronoun];
    if (!prefix) throw new Error(`${seed.infinitive} is missing an IPA prefix for ${pronoun}.`);
    return wrapIpa(`${prefix}${lexicalIpa}`);
  }

  function composeCompoundPronominalIpa(seed, pronoun, participleIpa) {
    const lexicalIpa = unwrapIpa(participleIpa);
    if (!lexicalIpa) throw new Error(`${seed.infinitive} needs a past-participle IPA.`);
    const prefixGroup = beginsWithVowelSound(lexicalIpa) ? "vowel" : "consonant";
    const prefix = compoundPronominalPrefixIpa[prefixGroup][pronoun];
    if (!prefix) throw new Error(`${seed.infinitive} is missing a compound IPA prefix for ${pronoun}.`);
    return wrapIpa(`${prefix}${lexicalIpa}`);
  }

  function findSourceItem(seed) {
    return FR.data.verbs.getById(seed.key);
  }

  function getPastStudy(sourceItem) {
    return sourceItem && FR.data.tenses.getByVerbId(sourceItem.pastVerbId);
  }

  function getPresentRows(seed, sourceItem) {
    const rows = seed.presentRows || (sourceItem && sourceItem.rows);
    if (!Array.isArray(rows) || rows.length !== 8) {
      throw new Error(`${seed.infinitive} needs eight canonical present rows.`);
    }
    const sharedIpa = FR.data.grammar && FR.data.grammar.verbPhraseIpa || {};
    return cloneRows(rows).map(row => {
      const ipa = row.ipa || sharedIpa[row.full];
      if (!ipa) throw new Error(`${seed.infinitive} is missing present IPA for ${row.full}.`);
      return { ...row, ipa };
    });
  }

  function buildImparfaitRows(seed, presentRows) {
    const deriveRows = FR.data.imparfait && FR.data.imparfait.deriveRows;
    if (typeof deriveRows !== "function") {
      throw new Error("FR.data.imparfait.deriveRows is required for pronominal imperfect forms.");
    }

    const derived = deriveRows({
      key: seed.key,
      label: seed.infinitive,
      rows: presentRows
    }, {
      // Pronominal prefixes need their own IPA composition below.
      skipIpa: true
    });
    return MATRIX_PRONOUNS.map(pronoun => {
      const row = derived.rows.find(entry => entry.pronoun === pronoun);
      if (!row) throw new Error(`${seed.infinitive} is missing the ${pronoun} imparfait form.`);
      return {
        pronoun,
        form: row.full.replace(new RegExp(`^${pronoun}\\s+`), ""),
        full: row.full,
        speech: row.full,
        ipa: composeSimplePronominalIpa(seed, pronoun)
      };
    });
  }

  function stripAgreementMarkers(value) {
    return String(value || "").replace(/\([^)]*\)/g, "").trim();
  }

  function getParticiple(seed, sourceItem) {
    const sourceParticiple = getPastStudy(sourceItem)?.pastParticiple;
    return stripAgreementMarkers(sourceParticiple) || seed.participle;
  }

  function getParticipleIpa(seed, sourceItem) {
    const sourceIpa = getPastStudy(sourceItem)?.pastParticipleIpa;
    const profile = imperfectIpaProfiles[seed.key];
    const ipa = sourceIpa || profile && profile.participle;
    if (!ipa) throw new Error(`${seed.infinitive} needs a past-participle IPA.`);
    return wrapIpa(ipa);
  }

  function getAgreedParticiple(base, pronoun, invariant) {
    if (invariant) return base;
    const forms = {
      je: `${base}(e)`,
      tu: `${base}(e)`,
      il: base,
      elle: `${base}e`,
      nous: `${base}(e)s`,
      vous: `${base}(e)(s)`,
      ils: `${base}s`,
      elles: `${base}es`
    };
    return forms[pronoun];
  }

  function getSpokenParticiple(base, pronoun, invariant) {
    if (invariant) return base;
    if (pronoun === "elle") return `${base}e`;
    if (pronoun === "elles") return `${base}es`;
    if (pronoun === "nous" || pronoun === "vous" || pronoun === "ils") return `${base}s`;
    return base;
  }

  function getCompoundPrefix(pronoun) {
    return {
      je: "je me suis ",
      tu: "tu t’es ",
      il: "il s’est ",
      elle: "elle s’est ",
      nous: "nous nous sommes ",
      vous: "vous vous êtes ",
      ils: "ils se sont ",
      elles: "elles se sont "
    }[pronoun];
  }

  function buildPasseComposeRows(seed, sourceItem, participleIpa) {
    const participle = getParticiple(seed, sourceItem);
    const invariant = seed.agreementMode === "indirect-se";
    return MATRIX_PRONOUNS.map(pronoun => {
      const prefix = getCompoundPrefix(pronoun);
      const displayParticiple = getAgreedParticiple(participle, pronoun, invariant);
      const spokenParticiple = getSpokenParticiple(participle, pronoun, invariant);
      const spokenParticipleIpa = spokenParticiple.startsWith(participle + "e")
        ? seed.feminineParticipleIpa || participleIpa
        : participleIpa;
      return {
        pronoun,
        form: `${prefix.replace(new RegExp(`^${pronoun}\\s+`), "")}${displayParticiple}`,
        full: `${prefix}${displayParticiple}`,
        speech: `${prefix}${spokenParticiple}`,
        participle: displayParticiple,
        ipa: composeCompoundPronominalIpa(seed, pronoun, spokenParticipleIpa)
      };
    });
  }

  function orderPresentRows(rows) {
    return MATRIX_PRONOUNS.map(pronoun => rows.find(row => row.pronoun === pronoun)).filter(Boolean);
  }

  function buildItem(seed) {
    const sourceItem = findSourceItem(seed);
    const sharedHighlights = FR.data.verbs && FR.data.verbs.presentHighlightsByKey;
    const presentRows = getPresentRows(seed, sourceItem);
    const infinitiveIpa = seed.ipa || (sourceItem && sourceItem.infinitiveIpa) || "";
    const participle = getParticiple(seed, sourceItem);
    const participleIpa = getParticipleIpa(seed, sourceItem);
    const subjunctive = FR.data.subjonctifPresent.getItem(seed.key);
    if (!subjunctive) throw new Error(`${seed.key} is missing its subjonctif présent lesson.`);
    const gerondif = FR.data.gerondif.getItem(seed.key);
    if (!gerondif) throw new Error(`${seed.key} is missing its gérondif lesson.`);
    const item = {
      id: seed.key,
      key: seed.key,
      infinitive: seed.infinitive,
      sourceInfinitive: seed.sourceInfinitive || seed.infinitive,
      ipa: infinitiveIpa,
      meaning: seed.meaning,
      meaningZh: seed.meaningZh || chineseVerbNotes[seed.key]?.meaning || "",
      type: seed.type,
      secondaryTypes: seed.secondaryTypes || [],
      lexicalStatus: seed.lexicalStatus,
      agreementMode: seed.agreementMode,
      agreementTitle: seed.agreementTitle,
      agreementExplanation: seed.agreementExplanation,
      agreementExplanationZh: seed.agreementExplanationZh || agreementModes[seed.agreementMode].explanationZh,
      pronunciationHighlights: seed.pronunciationHighlights
        || (sourceItem && sourceItem.presentHighlights)
        || (sharedHighlights && sharedHighlights[seed.key])
        || [],
      specialNote: seed.specialNote || "",
      specialNoteZh: seed.specialNoteZh || chineseVerbNotes[seed.key]?.note || "",
      contrastIds: seed.contrastIds || [],
      participle,
      participleIpa,
      examples: {
        present: seed.present,
        imperfect: seed.imperfect,
        passeCompose: seed.passeCompose,
        subjonctifPresent: subjunctive.examples,
        gerondif: gerondif.examples,
        imperative: seed.imperative
      },
      paradigms: {
        present: orderPresentRows(presentRows),
        imperfect: buildImparfaitRows(seed, presentRows),
        passeCompose: buildPasseComposeRows(seed, sourceItem, participleIpa),
        subjonctifPresent: subjunctive.rows,
        gerondif: gerondif.rows
      },
      source: sourceItem ? "FR.data.verbs" : "promoted"
    };
    return item;
  }

  const itemErrors = [];
  const items = seeds.map(seed => {
    try {
      return buildItem(seed);
    } catch (error) {
      itemErrors.push({ key: seed.key, infinitive: seed.infinitive, message: error.message });
      return {
        id: seed.key,
        key: seed.key,
        infinitive: seed.infinitive,
        ipa: seed.ipa,
        meaning: seed.meaning,
        type: seed.type,
        secondaryTypes: seed.secondaryTypes || [],
        lexicalStatus: seed.lexicalStatus,
        agreementMode: seed.agreementMode,
        agreementTitle: seed.agreementTitle,
        agreementExplanation: seed.agreementExplanation,
        pronunciationHighlights: seed.pronunciationHighlights || [],
        examples: {},
        paradigms: { present: [], imperfect: [], passeCompose: [] },
        error: error.message
      };
    }
  });

  const byId = new Map(items.map(item => [item.id, item]));

  FR.data.pronominalVerbs = {
    typeOrder: TYPE_ORDER,
    matrixPronouns: MATRIX_PRONOUNS,
    types: typeDefinitions,
    agreementModes,
    agreementContrasts,
    lexicalStatuses,
    items,
    errors: itemErrors,
    getById(id) {
      return byId.get(id) || null;
    },
    getByType(type) {
      return items.filter(item => item.type === type);
    }
  };
})(window);
