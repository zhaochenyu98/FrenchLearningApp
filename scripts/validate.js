const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const htmlPath = path.join(root, "index.html");
const html = fs.readFileSync(htmlPath, "utf8");

function fail(message) {
  console.error(`Validation failed: ${message}`);
  process.exitCode = 1;
}

const assetPaths = [
  ...Array.from(html.matchAll(/<link[^>]+href="([^"]+)"/g), match => match[1]),
  ...Array.from(html.matchAll(/<script[^>]+src="([^"]+)"/g), match => match[1])
];

assetPaths.forEach((assetPath) => {
  if (!fs.existsSync(path.join(root, assetPath))) {
    fail(`missing asset referenced by index.html: ${assetPath}`);
  }
});

const scriptPaths = Array.from(
  html.matchAll(/<script[^>]+src="([^"]+)"/g),
  match => match[1]
);
if (scriptPaths[0] !== "js/core/namespace.js") {
  fail("js/core/namespace.js must load before all other scripts");
}
const combinedJavaScript = scriptPaths
  .map(scriptPath => fs.readFileSync(path.join(root, scriptPath), "utf8"))
  .join("\n");

try {
  new Function(combinedJavaScript);
} catch (error) {
  fail(`JavaScript does not parse: ${error.message}`);
}

const ids = Array.from(html.matchAll(/id="([^"]+)"/g), match => match[1]);
const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicateIds.length) {
  fail(`duplicate IDs: ${Array.from(new Set(duplicateIds)).join(", ")}`);
}

const idSet = new Set(ids);
const referencedIds = Array.from(
  combinedJavaScript.matchAll(/getElementById\("([^"]+)"\)/g),
  match => match[1]
);
const configuredIds = Array.from(
  combinedJavaScript.matchAll(/playButtonId: "([^"]+)"/g),
  match => match[1]
);
const missingIds = Array.from(
  new Set([...referencedIds, ...configuredIds].filter(id => !idSet.has(id)))
);
if (missingIds.length) {
  fail(`JavaScript references IDs missing from index.html: ${missingIds.join(", ")}`);
}

function getDataTabs(tagPattern, className) {
  return Array.from(html.matchAll(tagPattern), match => match[0])
    .filter(tag => new RegExp(`class="[^"]*\\b${className}\\b[^"]*"`).test(tag))
    .map(tag => (tag.match(/data-tab="([^"]+)"/) || [])[1])
    .filter(Boolean);
}

const tabNames = getDataTabs(/<button\b[^>]*>/g, "tab-btn");
const sectionTabNames = getDataTabs(/<section\b[^>]*>/g, "section");
const missingSections = tabNames.filter(tabName => !sectionTabNames.includes(tabName));
const missingButtons = sectionTabNames.filter(tabName => !tabNames.includes(tabName));
const duplicateTabs = tabNames.filter((tabName, index) => tabNames.indexOf(tabName) !== index);
const duplicateSectionTabs = sectionTabNames.filter(
  (tabName, index) => sectionTabNames.indexOf(tabName) !== index
);

if (missingSections.length) {
  fail(`tabs without matching sections: ${missingSections.join(", ")}`);
}
if (missingButtons.length) {
  fail(`sections without matching tabs: ${missingButtons.join(", ")}`);
}
if (duplicateTabs.length || duplicateSectionTabs.length) {
  fail("duplicate data-tab values found");
}

if (/\sstyle="/.test(html)) {
  fail("inline style attributes found; use reusable classes in styles.css");
}

function canonicalVerbName(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’‘]/g, "'")
    .toLowerCase()
    .replace(/^s'/, "se ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeComparableSentence(value) {
  return String(value || "")
    .replace(/[’]/g, "'")
    .replace(/[.!?…,:;]+$/u, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function loadGrammarAndTenseData() {
  const context = { FR: { data: {} }, window: {} };
  context.window.FR = context.FR;
  vm.createContext(context);
  const grammarCode = ["pronouns.js", "verbs.js", "verb-registry.js", "grammar.js"]
    .map(fileName => fs.readFileSync(path.join(root, "js/data", fileName), "utf8"))
    .join("\n");
  const tenseCode = fs.readFileSync(path.join(root, "js/data/tenses.js"), "utf8");
  vm.runInContext(`${grammarCode}\nthis.__grammar = { verbStudyItems, verbStudyGroups, verbPhraseIpa };`, context);
  vm.runInContext(`${tenseCode}\nthis.__tense = { passeComposeGroups, etreAuxiliaryVerbs };`, context);
  return {
    verbStudyItems: context.__grammar.verbStudyItems,
    verbStudyGroups: context.__grammar.verbStudyGroups,
    verbPhraseIpa: context.__grammar.verbPhraseIpa,
    passeComposeGroups: context.__tense.passeComposeGroups,
    etreAuxiliaryVerbs: context.__tense.etreAuxiliaryVerbs
  };
}

function duplicates(values) {
  return values.filter((value, index) => values.indexOf(value) !== index);
}

function validateVerbContent() {
  const { verbStudyItems, verbStudyGroups, verbPhraseIpa } = loadGrammarAndTenseData();
  const duplicateKeys = duplicates(verbStudyItems.map(item => item.key));
  if (duplicateKeys.length) {
    fail(`duplicate verb keys: ${Array.from(new Set(duplicateKeys)).join(", ")}`);
  }

  const knownGroups = new Set(verbStudyGroups.map(group => group.key));
  const invalidGroups = verbStudyItems
    .filter(item => !knownGroups.has(item.group))
    .map(item => `${item.label}: ${item.group}`);
  if (invalidGroups.length) {
    fail(`verbs assigned to unknown groups: ${invalidGroups.join(", ")}`);
  }

  const expectedCorePronouns = ["je", "tu", "il", "elle", "nous", "vous", "ils", "elles"];
  const incompleteVerbs = [];
  const missingRowContent = [];
  const missingPresentIpa = [];
  const intonationOnlyQuestions = [];

  verbStudyItems.forEach(item => {
    const rows = item.rows || [];
    const pronouns = rows.map(row => row.pronoun.replace(/[’']/g, "").toLowerCase() === "j" ? "je" : row.pronoun);
    const expectedPronouns = item.group === "impersonal"
      ? ["il"]
      : item.label === "être" || item.label === "avoir"
        ? [...expectedCorePronouns, "on"]
        : expectedCorePronouns;
    const missingPronouns = expectedPronouns.filter(pronoun => !pronouns.includes(pronoun));
    if (missingPronouns.length) {
      incompleteVerbs.push(`${item.label}: missing ${missingPronouns.join("/")}`);
    }

    rows.forEach(row => {
      if (!row.full || !row.form || !row.en) {
        missingRowContent.push(`${item.label}: ${row.pronoun}`);
      }
      if (!row.ipa && !verbPhraseIpa[row.full]) {
        missingPresentIpa.push(`${item.label}: ${row.full}`);
      }

      const examples = row.examples || [{
        fr: row.example,
        en: row.exampleEn,
        negative: row.negative,
        question: row.question
      }];
      examples.forEach((example, exampleIndex) => {
        const statement = example.statement || example.fr;
        if (!statement || !example.en || !example.negative) {
          missingRowContent.push(`${item.label}: ${row.pronoun} example ${exampleIndex + 1}`);
        }
        if (example.question) {
          const normalizedStatement = statement.replace(/[.!?]\s*$/u, "").trim().toLowerCase();
          const normalizedQuestion = example.question.replace(/[.!?]\s*$/u, "").trim().toLowerCase();
          if (normalizedStatement === normalizedQuestion) {
            intonationOnlyQuestions.push(`${item.label}: ${example.question}`);
          }
        }
      });
    });
  });

  if (incompleteVerbs.length) fail(`incomplete present-tense paradigms: ${incompleteVerbs.join("; ")}`);
  if (missingRowContent.length) fail(`verb rows missing required content: ${missingRowContent.join("; ")}`);
  if (missingPresentIpa.length) fail(`present-tense forms missing IPA: ${missingPresentIpa.join("; ")}`);
  if (intonationOnlyQuestions.length) {
    fail(`verb questions repeat a statement with only a question mark: ${intonationOnlyQuestions.join("; ")}`);
  }

  const reserver = verbStudyItems.find(item => item.key === "reserver");
  const reserverGuidance = JSON.stringify({
    tag: reserver && reserver.tag,
    description: reserver && reserver.descriptionHtml,
    highlights: reserver && reserver.presentHighlights
  });
  if (!reserver || /accent change|becomes[^.]*è/i.test(reserverGuidance)) {
    fail("réserver must not be taught with a nonexistent written accent change");
  }

  const descendre = verbStudyItems.find(item => item.key === "descendre");
  if (!descendre || descendre.group !== "regularRe") {
    fail("descendre must be categorized with regular present-tense -re verbs");
  }

  const expectedIpa = new Map([
    ["nous rêvons", "/nu ʁɛ.vɔ̃/"],
    ["vous rêvez", "/vu ʁɛ.ve/"],
    ["nous arrêtons", "/nu.za.ʁɛ.tɔ̃/"],
    ["vous arrêtez", "/vu.za.ʁɛ.te/"],
    ["nous croyons", "/nu kʁwa.jɔ̃/"],
    ["nous éteignons", "/nu.ze.tɛ.ɲɔ̃/"],
    ["nous nous inquiétons", "/nu nu.zɛ̃.kje.tɔ̃/"]
  ]);
  verbStudyItems.flatMap(item => item.rows || []).forEach(row => {
    if (expectedIpa.has(row.full) && row.ipa !== expectedIpa.get(row.full)) {
      fail(`${row.full} IPA: expected ${expectedIpa.get(row.full)}, found ${row.ipa || "missing"}`);
    }
  });

  const pronunciationWatchKeys = [
    "avoirVerb",
    "devoir",
    "suivre",
    "vivre",
    "revenir",
    "devenir",
    "naitre",
    "mourir",
    "jouer",
    "essayer",
    "seLever",
    "sAppeler",
    "sePromener",
    "seRappeler",
    "seConnaitre",
    "seMarier",
    "seVoir",
    "seDire",
    "seVendre",
    "seSouvenir",
    "sEnnuyer",
    "sInquieter",
    "seDetendre"
  ];
  const missingPronunciationWatches = pronunciationWatchKeys.filter(key => {
    const item = verbStudyItems.find(candidate => candidate.key === key);
    return !item || !Array.isArray(item.presentHighlights) || !item.presentHighlights.length;
  });
  if (missingPronunciationWatches.length) {
    fail(`learner-relevant present-tense sound shifts need highlights: ${missingPronunciationWatches.join(", ")}`);
  }

  const sInquieter = verbStudyItems.find(item => item.key === "sInquieter");
  const sInquieterHighlight = (sInquieter && sInquieter.presentHighlights || []).join(" ");
  if (!sInquieterHighlight.includes("/ɛ̃.kjɛt/") || !sInquieterHighlight.includes("/ɛ̃.kje.tɔ̃/")) {
    fail("s’inquiéter pronunciation watch must contrast open /ɛ/ with closed /e/");
  }
}

function validateVerbTenseSync() {
  const { verbStudyItems, passeComposeGroups, etreAuxiliaryVerbs } = loadGrammarAndTenseData();
  const impersonalBaseVerbs = new Map([
    ["il faut", "falloir"],
    ["il y a", "avoir"],
    ["il fait", "faire"],
    ["il est", "être"]
  ]);

  const presentEntries = verbStudyItems.map(item => {
    const base = item.syncInfinitive || impersonalBaseVerbs.get(item.label) || item.label;
    return {
      label: item.label,
      base,
      canonical: canonicalVerbName(base),
      presentGroup: item.group,
      syncTenseGroup: item.syncTenseGroup
    };
  });

  const tenseEntries = passeComposeGroups.flatMap(group => group.verbs.map(verb => ({
    infinitive: verb.infinitive,
    canonical: canonicalVerbName(verb.infinitive),
    tenseGroup: group.key,
    infinitiveIpa: verb.infinitiveIpa,
    pastParticipleIpa: verb.pastParticipleIpa
  })));

  const presentByVerb = new Map();
  presentEntries.forEach(entry => {
    if (!presentByVerb.has(entry.canonical)) presentByVerb.set(entry.canonical, []);
    presentByVerb.get(entry.canonical).push(entry);
  });
  const tenseByVerb = new Map(tenseEntries.map(entry => [entry.canonical, entry]));

  const missingInTense = Array.from(presentByVerb.entries())
    .filter(([canonical]) => !tenseByVerb.has(canonical))
    .map(([, entries]) => entries.map(entry => entry.label).join(" / "));
  if (missingInTense.length) {
    fail(`verbs tab entries missing from tense tab: ${missingInTense.join(", ")}`);
  }

  const missingInPresent = tenseEntries
    .filter(entry => !presentByVerb.has(entry.canonical))
    .map(entry => entry.infinitive);
  if (missingInPresent.length) {
    fail(`tense tab entries missing from verbs tab: ${missingInPresent.join(", ")}`);
  }

  const missingEtreAuxiliaryInPresent = etreAuxiliaryVerbs
    .filter(entry => !presentByVerb.has(canonicalVerbName(entry.infinitive)))
    .map(entry => entry.infinitive);
  if (missingEtreAuxiliaryInPresent.length) {
    fail(`être-auxiliary reference verbs missing from verbs tab: ${missingEtreAuxiliaryInPresent.join(", ")}`);
  }

  const expectedTenseGroup = (entry) => {
    // Impersonal usage and past-participle formation can belong to different groups.
    if (entry.syncTenseGroup) return entry.syncTenseGroup;
    if (entry.presentGroup === "pronominal") return "pronominal";
    if (entry.presentGroup === "regularEr") return "er";
    if (entry.presentGroup === "regularIr") return "ir";
    if (entry.presentGroup === "regularRe") return "re";
    if (entry.presentGroup === "regular" && entry.canonical.endsWith("ir")) return "ir";
    if (entry.presentGroup === "regular" && entry.canonical.endsWith("er")) return "er";
    if (entry.presentGroup === "regular" && entry.canonical.endsWith("re")) return "re";
    return "irregular";
  };

  const wrongGroups = tenseEntries.flatMap(tenseEntry => {
    const presentMatches = presentByVerb.get(tenseEntry.canonical) || [];
    const expectedGroups = new Set(presentMatches.map(expectedTenseGroup));
    return expectedGroups.size && !expectedGroups.has(tenseEntry.tenseGroup)
      ? [`${tenseEntry.infinitive}: expected ${Array.from(expectedGroups).join(" or ")}, found ${tenseEntry.tenseGroup}`]
      : [];
  });
  if (wrongGroups.length) {
    fail(`tense tab verbs in wrong category: ${wrongGroups.join("; ")}`);
  }

  const missingIpa = tenseEntries
    .filter(entry => !entry.infinitiveIpa || !entry.pastParticipleIpa)
    .map(entry => entry.infinitive);
  if (missingIpa.length) {
    fail(`tense tab verbs missing infinitive or past participle IPA: ${missingIpa.join(", ")}`);
  }

  const passer = tenseEntries.find(entry => entry.infinitive === "passer");
  const passerData = passeComposeGroups
    .flatMap(group => group.verbs)
    .find(verb => verb.infinitive === "passer");
  if (!passer || !passerData || !/direct object/i.test(passerData.note) || !/uses être/i.test(passerData.note)) {
    fail("passer must distinguish transitive avoir from intransitive être");
  }

  const passerReference = etreAuxiliaryVerbs.find(entry => entry.infinitive === "passer");
  const examExample = passerReference && passerReference.avoirExamples.find(example => /examen/.test(example.fr));
  if (!examExample || /passed|pass the exam/i.test(JSON.stringify(examExample))) {
    fail("passer un examen must be glossed as taking/sitting an exam, not passing it");
  }
}

function loadExtendedGrammarData() {
  const context = {
    FR: { data: {}, renderers: {}, runtime: {} },
    window: {},
    console
  };
  context.window.FR = context.FR;
  context.window.window = context.window;
  vm.createContext(context);

  [
    "js/core/namespace.js",
    "js/data/pronouns.js",
    "js/data/verbs.js",
    "js/data/verb-registry.js",
    "js/data/verb-usage.js",
    "js/data/simple-tense-morphology.js",
    "js/data/grammar.js",
    "js/data/tenses.js",
    "js/data/imperative.js",
    "js/data/imparfait.js",
    "js/data/futur-simple.js",
    "js/data/conditionnel-present.js",
    "js/data/subjonctif-present.js",
    "js/data/gerondif.js",
    "js/data/pronominal-verbs.js",
    "js/data/object-pronouns.js"
  ].forEach(scriptPath => {
    vm.runInContext(
      fs.readFileSync(path.join(root, scriptPath), "utf8"),
      context,
      { filename: scriptPath }
    );
  });
  return context.FR.data;
}

function validateImparfaitContent(data) {
  const sourceItems = data.verbs.items.filter(item => item.group !== "pronominal");
  const imparfait = data.imparfait;
  if (!imparfait || !Array.isArray(imparfait.items)) {
    fail("imparfait data is not registered");
    return;
  }
  if (imparfait.errors.length) {
    fail(`imparfait derivation errors: ${imparfait.errors.map(item => item.label || item.key).join(", ")}`);
  }
  if (imparfait.presentAlternations.reserver) {
    fail("réserver must not appear among present-tense spelling alternations");
  }
  const expectedPairs = [["je", "nous"], ["tu", "vous"], ["il", "ils"], ["elle", "elles"]];
  if (JSON.stringify(imparfait.alignedPairs) !== JSON.stringify(expectedPairs)) {
    fail("imparfait columns must align je/nous, tu/vous, il/ils, and elle/elles");
  }

  const missingItems = sourceItems.filter(item => !imparfait.getItem(item.key)).map(item => item.label);
  if (missingItems.length) {
    fail(`verbs missing an imparfait paradigm: ${missingItems.join(", ")}`);
  }

  imparfait.items.forEach(item => {
    const source = sourceItems.find(entry => entry.key === item.key);
    const expectedPronouns = new Set((source && source.rows || []).map(row => {
      const normalized = row.pronoun.replace(/[’']/g, "").toLowerCase();
      return normalized === "j" ? "je" : normalized;
    }));
    const actualPronouns = new Set(item.rows.map(row => row.pronoun));
    const missingPronouns = Array.from(expectedPronouns).filter(pronoun => !actualPronouns.has(pronoun));
    if (missingPronouns.length) {
      fail(`${item.label} imparfait is missing ${missingPronouns.join("/")}`);
    }
    if (item.rows.some(row =>
      !row.full || !row.form || !row.ending || !/^\/[^/]+\/$/u.test(row.ipa || "")
    )) {
      fail(`${item.label} has an incomplete imparfait row`);
    }
    const examples = item.examples || {};
    ["statement", "negative", "question"].forEach(kind => {
      if (!examples[kind] || !examples[kind].fr || !examples[kind].en) {
        fail(`${item.label} is missing an imparfait ${kind} example`);
      }
    });
    if (examples.question && !/[?？]\s*$/.test(examples.question.fr)) {
      fail(`${item.label} imparfait question must end with a question mark`);
    }
    if (
      examples.statement && examples.question &&
      normalizeComparableSentence(examples.statement.fr) === normalizeComparableSentence(examples.question.fr)
    ) {
      fail(`${item.label} repeats its imparfait statement as an intonation-only question`);
    }
  });

  const imparfaitQuestions = imparfait.items
    .map(item => item.examples && item.examples.question && item.examples.question.fr)
    .filter(Boolean);
  if (!imparfaitQuestions.some(question => /^Est-ce que\b/iu.test(question))) {
    fail("imparfait practice needs some est-ce que questions");
  }
  if (!imparfaitQuestions.some(question => /-nous\b/iu.test(question))) {
    fail("imparfait practice needs some subject-verb inversion questions");
  }

  const expectedForms = [
    ["etreVerb", "nous", "nous étions"],
    ["manger", "nous", "nous mangions"],
    ["commencer", "nous", "nous commencions"],
    ["voyager", "je", "je voyageais"],
    ["essayer", "nous", "nous essayions"],
    ["travailler", "nous", "nous travaillions"],
    ["changer", "nous", "nous changions"],
    ["croire", "nous", "nous croyions"],
    ["eteindre", "nous", "nous éteignions"],
    ["fermer", "nous", "nous fermions"],
    ["mettre", "je", "je mettais"],
    ["supprimer", "vous", "vous supprimiez"],
    ["impersonalFaire", "ça", "ça faisait"]
  ];
  expectedForms.forEach(([key, pronoun, expected]) => {
    const item = imparfait.getItem(key);
    const row = item && item.rows.find(entry => entry.pronoun === pronoun);
    if (!row || row.full !== expected) {
      fail(`${key} imparfait ${pronoun}: expected ${expected}, found ${row ? row.full : "missing"}`);
    }
  });

  const expectedNegatives = {
    faire: "Nous ne faisions pas de sport le samedi.",
    envoyer: "Nous n’envoyions pas de cartes à nos amis.",
    demander: "Nous ne demandions pas d’aide au professeur.",
    porter: "Nous ne portions pas de manteaux en hiver.",
    prendre: "Nous ne prenions pas le bus chaque matin.",
    boire: "Nous ne buvions pas l’eau du robinet.",
    avoirVerb: "Nous n’avions pas peur des orages.",
    etreVerb: "Nous n’étions pas souvent fatigués après le travail."
  };
  Object.entries(expectedNegatives).forEach(([key, expected]) => {
    const actual = imparfait.getItem(key)?.examples.negative.fr;
    if (actual !== expected) fail(`${key} imparfait negative: expected ${expected}, found ${actual}`);
  });
}

function validatePronominalLiaison(data) {
  // Check both consumers of the shared IPA builder, including h muet and
  // consonant-initial controls where adding a liaison would be incorrect.
  const fixtures = [
    ["sAppeler", "nous", "/nu nuz‿apɛlʁɔ̃/", "/nu nuz‿apɛlʁjɔ̃/"],
    ["sAppeler", "vous", "/vu vuz‿apɛlʁe/", "/vu vuz‿apɛlʁje/"],
    ["sHabiller", "nous", "/nu nuz‿abijəʁɔ̃/", "/nu nuz‿abijəʁjɔ̃/"],
    ["sHabiller", "vous", "/vu vuz‿abijəʁe/", "/vu vuz‿abijəʁje/"],
    ["seLever", "nous", "/nu nu lɛvʁɔ̃/", "/nu nu lɛvʁjɔ̃/"],
    ["seLever", "vous", "/vu vu lɛvʁe/", "/vu vu lɛvʁje/"]
  ];
  fixtures.forEach(([key, pronoun, futureIpa, conditionalIpa]) => {
    [["futurSimple", futureIpa], ["conditionnelPresent", conditionalIpa]].forEach(([tense, expected]) => {
      const row = data[tense].getItem(key)?.rows.find(entry => entry.pronoun === pronoun);
      const actual = row?.ipa.replace(/\./g, "");
      if (actual !== expected) fail(`${key} ${tense} ${pronoun} IPA: expected ${expected}, found ${actual}`);
    });
  });
}

function validateFuturSimpleContent(data) {
  const future = data.futurSimple;
  const sourceItems = data.verbs.items;
  if (!future || !Array.isArray(future.items) || typeof future.getItem !== "function") {
    fail("futur-simple data is not registered");
    return;
  }
  if (future.errors.length) {
    fail(`futur-simple derivation errors: ${future.errors.map(item => item.label || item.key).join(", ")}`);
  }

  const expectedPairs = [["je", "nous"], ["tu", "vous"], ["il", "ils"], ["elle", "elles"]];
  if (JSON.stringify(future.alignedPairs) !== JSON.stringify(expectedPairs)) {
    fail("futur-simple columns must align je/nous, tu/vous, il/ils, and elle/elles");
  }

  const missingItems = sourceItems.filter(item => !future.getItem(item.key)).map(item => item.label);
  if (missingItems.length) {
    fail(`verbs missing a futur-simple paradigm: ${missingItems.join(", ")}`);
  }
  if (future.items.length !== sourceItems.length) {
    fail(`futur-simple registry has ${future.items.length} entries for ${sourceItems.length} verbs`);
  }

  future.items.forEach(item => {
    const source = sourceItems.find(entry => entry.key === item.key);
    const expectedPronouns = new Set((source && source.rows || []).map(row => {
      const normalized = row.pronoun.replace(/[’']/g, "").toLowerCase();
      return normalized === "j" ? "je" : normalized;
    }));
    const actualPronouns = new Set(item.rows.map(row => row.pronoun));
    const missingPronouns = Array.from(expectedPronouns).filter(pronoun => !actualPronouns.has(pronoun));
    if (missingPronouns.length) {
      fail(`${item.label} futur simple is missing ${missingPronouns.join("/")}`);
    }
    if (!item.stem || !item.formula || !item.formula.text) {
      fail(`${item.label} has incomplete futur-simple stem information`);
    }
    if (item.rows.some(row =>
      !row.full || !row.form || !row.ending || !/^\/[^/]+\/$/u.test(row.ipa || "")
    )) {
      fail(`${item.label} has an incomplete futur-simple row`);
    }

    const examples = item.examples || {};
    ["statement", "negative", "question"].forEach(kind => {
      if (!examples[kind] || !examples[kind].fr || !examples[kind].en) {
        fail(`${item.label} is missing a futur-simple ${kind} example`);
      }
    });
    if (examples.question && !/[?？]\s*$/.test(examples.question.fr)) {
      fail(`${item.label} futur-simple question must end with a question mark`);
    }
    if (
      examples.statement && examples.question &&
      normalizeComparableSentence(examples.statement.fr) === normalizeComparableSentence(examples.question.fr)
    ) {
      fail(`${item.label} repeats its futur-simple statement as an intonation-only question`);
    }
  });

  const questions = future.items
    .map(item => item.examples && item.examples.question && item.examples.question.fr)
    .filter(Boolean);
  if (!questions.some(question => /^Est-ce que\b/iu.test(question))) {
    fail("futur-simple practice needs some est-ce que questions");
  }
  if (!questions.some(question => /-(?:nous|vous|t-il|t-elle|ils|elles)\b/iu.test(question))) {
    fail("futur-simple practice needs some subject-verb inversion questions");
  }

  const expectedForms = [
    ["parler", "je", "je parlerai"],
    ["finir", "nous", "nous finirons"],
    ["attendre", "je", "j’attendrai"],
    ["etreVerb", "je", "je serai"],
    ["avoirVerb", "nous", "nous aurons"],
    ["aller", "ils", "ils iront"],
    ["venir", "elle", "elle viendra"],
    ["faire", "vous", "vous ferez"],
    ["pouvoir", "je", "je pourrai"],
    ["vouloir", "elles", "elles voudront"],
    ["savoir", "tu", "tu sauras"],
    ["voir", "nous", "nous verrons"],
    ["croire", "je", "je croirai"],
    ["changer", "nous", "nous changerons"],
    ["eteindre", "nous", "nous éteindrons"],
    ["fermer", "vous", "vous fermerez"],
    ["mettre", "je", "je mettrai"],
    ["supprimer", "elles", "elles supprimeront"],
    ["sInquieter", "je", "je m’inquiéterai"],
    ["mourir", "il", "il mourra"],
    ["acheter", "je", "j’achèterai"],
    ["essayer", "je", "j’essaierai"],
    ["sAppeler", "je", "je m’appellerai"],
    ["seRappeler", "elle", "elle se rappellera"],
    ["seLever", "nous", "nous nous lèverons"],
    ["seSouvenir", "elles", "elles se souviendront"],
    ["falloir", "il", "il faudra"],
    ["ilYA", "il", "il y aura"],
    ["impersonalFaire", "ça", "ça fera"],
    ["pleuvoir", "il", "il pleuvra"]
  ];
  expectedForms.forEach(([key, pronoun, expected]) => {
    const item = future.getItem(key);
    const row = item && item.rows.find(entry => entry.pronoun === pronoun);
    if (!row || row.full !== expected) {
      fail(`${key} futur simple ${pronoun}: expected ${expected}, found ${row ? row.full : "missing"}`);
    }
  });

  const expectedStems = {
    reserver: "réserver",
    preferer: "préférer",
    acheter: "achèter",
    essayer: "essaier",
    sAppeler: "appeller",
    seRappeler: "rappeller",
    sEnnuyer: "ennuier",
    sInquieter: "inquiéter"
  };
  Object.entries(expectedStems).forEach(([key, expected]) => {
    const item = future.getItem(key);
    if (!item || item.stem !== expected) {
      fail(`${key} futur-simple stem: expected ${expected}, found ${item ? item.stem : "missing"}`);
    }
  });

  const negationChecks = {
    faire: "nous ne ferons pas de sport",
    porter: "nous ne porterons pas de manteaux",
    demander: "nous ne demanderons pas d’aide"
  };
  Object.entries(negationChecks).forEach(([key, expected]) => {
    const item = future.getItem(key);
    const sentence = item && item.examples && item.examples.negative && item.examples.negative.fr;
    if (!sentence || !sentence.includes(expected)) {
      fail(`${key} futur-simple negation must include ${expected}`);
    }
  });

  const seLeverQuestion = future.getItem("seLever").examples.question.fr;
  const validSeLeverQuestions = new Set([
    "Nous lèverons-nous plus tôt ?",
    "Est-ce que nous nous lèverons plus tôt ?"
  ]);
  if (!validSeLeverQuestions.has(seLeverQuestion)) {
    fail("se lever future question must use correct reflexive inversion or est-ce que order");
  }
}

function validateConditionnelPresentContent(data) {
  const conditional = data.conditionnelPresent;
  if (!conditional || typeof conditional.getItem !== "function") {
    fail("conditionnel-present data is not registered");
    return;
  }
  if (conditional.errors.length) {
    fail(`conditional derivation errors: ${conditional.errors.map(entry => `${entry.label}: ${entry.error.message}`).join(", ")}`);
  }
  if (conditional.items.length !== data.verbs.items.length) {
    fail(`conditional has ${conditional.items.length} entries for ${data.verbs.items.length} verbs`);
  }
  const expectedEndings = { je: "ais", tu: "ais", il: "ait", elle: "ait", on: "ait", ça: "ait", nous: "ions", vous: "iez", ils: "aient", elles: "aient" };
  data.verbs.items.forEach(source => {
    const item = conditional.getItem(source.key);
    if (!item) return fail(`${source.label} is missing its conditional paradigm`);
    const future = data.futurSimple.getItem(source.key);
    if (item.stem !== future.stem) fail(`${source.label} must share its future and conditional stem`);
    const persons = future.rows.map(row => row.pronoun);
    if (JSON.stringify(item.rows.map(row => row.pronoun)) !== JSON.stringify(persons)) {
      fail(`${source.label} conditional must preserve applicable persons, including impersonal restrictions`);
    }
    item.rows.forEach(row => {
      if (row.form !== item.stem + expectedEndings[row.pronoun] || !row.full.endsWith(row.form) || row.speech !== row.full || !/^\/[^/]+\/$/u.test(row.ipa || "")) {
        fail(`${source.label}: incomplete or incorrect conditional row for ${row.pronoun}`);
      }
    });
    ["statement", "negative", "question"].forEach(kind => {
      const example = item.examples && item.examples[kind];
      if (!example || !example.fr || !example.en || !item.rows.some(row => example.fr.toLocaleLowerCase("fr").includes(row.form))) {
        fail(`${source.label} needs a conditional ${kind} example and translation`);
      }
    });
    const examples = item.examples;
    if (!examples.question.fr.endsWith("?") || normalizeComparableSentence(examples.question.fr) === normalizeComparableSentence(examples.statement.fr)) {
      fail(`${source.label} needs a genuine conditional question`);
    }
  });
  [
    ["parler", "je", "je parlerais", "/ʒə paʁləʁɛ/"],
    ["finir", "nous", "nous finirions", "/nu finiʁjɔ̃/"],
    ["attendre", "vous", "vous attendriez"],
    ["etreVerb", "je", "je serais", "/ʒə səʁɛ/"],
    ["avoirVerb", "je", "j’aurais", "/ʒoʁɛ/"],
    ["aller", "ils", "ils iraient", "/ilz‿iʁɛ/"],
    ["venir", "elle", "elle viendrait"],
    ["faire", "vous", "vous feriez", "/vu fəʁje/"],
    ["pouvoir", "je", "je pourrais"],
    ["vouloir", "elles", "elles voudraient"],
    ["savoir", "tu", "tu saurais"],
    ["envoyer", "je", "j’enverrais"],
    ["acheter", "je", "j’achèterais"],
    ["payer", "je", "je paierais"],
    ["essayer", "je", "j’essaierais"],
    ["sAppeler", "je", "je m’appellerais"],
    ["sInquieter", "je", "je m’inquiéterais"],
    ["sEnnuyer", "nous", "nous nous ennuierions"],
    ["seRappeler", "elle", "elle se rappellerait"],
    ["seLever", "nous", "nous nous lèverions"],
    ["seSouvenir", "elles", "elles se souviendraient"],
    ["falloir", "il", "il faudrait"],
    ["ilYA", "il", "il y aurait", "/il i oʁɛ/"],
    ["impersonalFaire", "ça", "ça ferait", "/sa fəʁɛ/"],
    ["pleuvoir", "il", "il pleuvrait"]
  ].forEach(([key, pronoun, expected, ipa]) => {
    const item = conditional.getItem(key);
    const row = item && item.rows.find(entry => entry.pronoun === pronoun);
    if (!row || row.full !== expected) fail(`${key} conditional ${pronoun}: expected ${expected}, found ${row && row.full}`);
    if (ipa && row && row.ipa.replace(/\./g, "") !== ipa) fail(`${key} conditional IPA: expected ${ipa}, found ${row.ipa}`);
  });
  for (const [key, phrase] of Object.entries({ faire: "nous ne ferions pas de sport", porter: "nous ne porterions pas de manteaux", demander: "nous ne demanderions pas d’aide" })) {
    if (!conditional.getItem(key).examples.negative.fr.includes(phrase)) fail(`${key}: incorrect conditional negation`);
  }
  const question = conditional.getItem("seLever").examples.question.fr;
  if (!["Nous lèverions-nous plus tôt ?", "Est-ce que nous nous lèverions plus tôt ?"].includes(question)) {
    fail("conditional reflexive question must preserve pronoun order");
  }
}

function validateImperativeContent(data) {
  const imperative = data.imperative;
  if (!imperative || !Array.isArray(imperative.items) || typeof imperative.getItem !== "function") {
    fail("imperative data is not registered");
    return;
  }
  if (imperative.errors && imperative.errors.length) {
    fail(`imperative data errors: ${imperative.errors.map(item => item.label || item.key).join(", ")}`);
  }

  const sourceItems = data.verbs.items.filter(item =>
    item.group !== "pronominal" && item.group !== "impersonal" && item.key !== "pouvoir"
  );
  const missingItems = sourceItems.filter(item => !imperative.getItem(item.key)).map(item => item.label);
  if (missingItems.length) {
    fail(`verbs missing an imperative paradigm: ${missingItems.join(", ")}`);
  }

  const expectedPersons = ["tu", "nous", "vous"];
  imperative.items.forEach(item => {
    const persons = (item.rows || []).map(row => row.person);
    if (JSON.stringify(persons) !== JSON.stringify(expectedPersons)) {
      fail(`${item.label} imperative must use tu, nous, vous order`);
    }
    if (item.rows.some(row => !row.form || !/^\/[^/]+\/$/u.test(row.ipa || ""))) {
      fail(`${item.label} has an incomplete imperative row`);
    }
    const examples = item.examples || {};
    ["affirmative", "negative"].forEach(kind => {
      if (!examples[kind] || !examples[kind].fr || !examples[kind].en) {
        fail(`${item.label} is missing an imperative ${kind} example`);
      }
    });
    if (examples.negative && !/^(?:N(?:e\b|['’])|Veuillez\s+ne\b)/iu.test(examples.negative.fr)) {
      fail(`${item.label} must use a recognized negative imperative structure`);
    }
  });

  const expectedSpecialForms = {
    etreVerb: ["sois", "soyons", "soyez"],
    avoirVerb: ["aie", "ayons", "ayez"],
    aller: ["va", "allons", "allez"],
    croire: ["crois", "croyons", "croyez"],
    eteindre: ["éteins", "éteignons", "éteignez"],
    essayer: ["essaie", "essayons", "essayez"],
    fermer: ["ferme", "fermons", "fermez"],
    mettre: ["mets", "mettons", "mettez"],
    savoir: ["sache", "sachons", "sachez"],
    vouloir: ["veuille", "veuillons", "veuillez"]
  };
  Object.entries(expectedSpecialForms).forEach(([key, expectedForms]) => {
    const item = imperative.getItem(key);
    const actualForms = item && item.rows.map(row => row.form);
    if (!actualForms || JSON.stringify(actualForms) !== JSON.stringify(expectedForms)) {
      fail(`${key} imperative forms must be ${expectedForms.join(" / ")}`);
    }
  });
}

function validatePronominalContent(data) {
  const pronominal = data.pronominalVerbs;
  if (!pronominal || !Array.isArray(pronominal.items)) {
    fail("pronominal-verb data is not registered");
    return;
  }
  if (pronominal.errors.length) {
    fail(`pronominal-verb data errors: ${pronominal.errors.map(item => item.infinitive || item.key).join(", ")}`);
  }

  const sourceItems = data.verbs.items.filter(item => item.group === "pronominal");
  const missingSourceVerbs = sourceItems.filter(item => !pronominal.items.some(entry => entry.key === item.key));
  if (missingSourceVerbs.length) {
    fail(`pronominal tab is missing existing verbs: ${missingSourceVerbs.map(item => item.label).join(", ")}`);
  }

  const validTypes = new Set(pronominal.typeOrder);
  const validAgreementModes = new Set(Object.keys(pronominal.agreementModes));
  pronominal.items.forEach(item => {
    if (!validTypes.has(item.type)) fail(`${item.infinitive} has an unknown pronominal type: ${item.type}`);
    if (!validAgreementModes.has(item.agreementMode)) {
      fail(`${item.infinitive} has an unknown agreement mode: ${item.agreementMode}`);
    }
    ["present", "imperfect", "passeCompose", "subjonctifPresent"].forEach(tense => {
      const rows = item.paradigms[tense] || [];
      if (rows.length !== 8 || rows.some(row =>
        !row.full || !row.pronoun || !/^\/[^/]+\/$/u.test(row.ipa || "")
      )) {
        fail(`${item.infinitive} needs eight complete ${tense} forms`);
      }
      const examples = item.examples[tense] || {};
      ["statement", "negative", "question"].forEach(kind => {
        if (!examples[kind] || !examples[kind].fr || !examples[kind].en) {
          fail(`${item.infinitive} is missing a ${tense} ${kind} example`);
        }
      });
      if (examples.question && examples.statement) {
        const statement = examples.statement.fr.replace(/[.!?]\s*$/u, "").toLowerCase();
        const question = examples.question.fr.replace(/[.!?]\s*$/u, "").toLowerCase();
        if (statement === question) {
          fail(`${item.infinitive} repeats its ${tense} statement as an intonation-only question`);
        }
      }
    });

    const imperative = item.examples.imperative || {};
    ["statement", "negative"].forEach(kind => {
      if (!imperative[kind] || !imperative[kind].fr || !imperative[kind].en) {
        fail(`${item.infinitive} is missing an imperative ${kind} example`);
      }
    });
    if (imperative.statement && !/(?:-toi|-nous|-vous)\b/iu.test(imperative.statement.fr)) {
      fail(`${item.infinitive} affirmative imperative must place toi, nous, or vous after the verb`);
    }
    if (imperative.negative) {
      if (!/^Ne\b/iu.test(imperative.negative.fr)) {
        fail(`${item.infinitive} negative imperative must begin with ne`);
      }
      if (!/(?:\bte\b|\bt[’']|\bnous\b|\bvous\b)/iu.test(imperative.negative.fr)) {
        fail(`${item.infinitive} negative imperative must place te, nous, or vous before the verb`);
      }
      if (/(?:-toi|-nous|-vous)\b/iu.test(imperative.negative.fr)) {
        fail(`${item.infinitive} negative imperative must not keep an attached reflexive pronoun`);
      }
    }
  });

  const seDire = pronominal.getById("seDire");
  if (!seDire || seDire.paradigms.passeCompose.some(row => row.participle !== "dit")) {
    fail("se dire must keep dit invariant when se is indirect");
  }
  const seRappeler = pronominal.getById("seRappeler");
  if (!seRappeler || seRappeler.paradigms.passeCompose.some(row => row.participle !== "rappelé")) {
    fail("se rappeler must keep rappelé invariant when a following direct object controls agreement");
  }
  if (!seRappeler || !seRappeler.examples.passeCompose.question.fr.includes("rappelée")) {
    fail("se rappeler must demonstrate agreement with a preceding feminine direct object");
  }
  const seMarier = pronominal.getById("seMarier");
  if (!seMarier || !seMarier.paradigms.imperfect.some(row => row.full === "nous nous mariions")) {
    fail("se marier must preserve both written i letters in nous nous mariions");
  }
  const sInquieter = pronominal.getById("sInquieter");
  const sInquieterImperfect = sInquieter && sInquieter.paradigms.imperfect.find(row => row.pronoun === "nous");
  const sInquieterPasse = sInquieter && sInquieter.paradigms.passeCompose.find(row => row.pronoun === "elles");
  if (!sInquieter || !sInquieterImperfect || sInquieterImperfect.full !== "nous nous inquiétions") {
    fail("s’inquiéter must preserve nous nous inquiétions in the imparfait");
  }
  if (!sInquieterPasse || sInquieterPasse.participle !== "inquiétées") {
    fail("s’inquiéter must agree as inquiétées with feminine plural elles");
  }
  const sInquieterPronunciation = (sInquieter && sInquieter.pronunciationHighlights || []).join(" ");
  if (!sInquieterPronunciation.includes("/ɛ̃.kjɛt/") || !sInquieterPronunciation.includes("/ɛ̃.kje.tɔ̃/")) {
    fail("the dedicated s’inquiéter card must expose its present-tense pronunciation contrast");
  }
  const sePasserContrast = pronominal.agreementContrasts.find(item => item.id === "se-passer-context");
  const sePasserForms = sePasserContrast ? sePasserContrast.forms.map(item => item.fr) : [];
  if (!sePasserForms.includes("Elles se sont passées de voiture.") || !sePasserForms.includes("Elles se sont passé le sel.")) {
    fail("se passer must contrast subject agreement with invariant indirect se");
  }
  const requiredContrasts = new Set(["se-laver-body-parts", "se-dire-objects", "se-trouver-context", "se-passer-context", "se-rappeler-object"]);
  pronominal.agreementContrasts.forEach(item => requiredContrasts.delete(item.id));
  if (requiredContrasts.size) {
    fail(`missing pronominal agreement contrasts: ${Array.from(requiredContrasts).join(", ")}`);
  }
}

function validateObjectPronounContent(data) {
  const objects = data.objectPronouns;
  if (!objects) {
    fail("object-pronoun data is not registered");
    return;
  }
  const choices = new Set(objects.decisionMatrix.map(item => item.id));
  ["cod", "coi", "y", "en", "tonic", "ca", "pronominal"].forEach(id => {
    if (!choices.has(id)) fail(`object-pronoun decision matrix is missing ${id}`);
  });
  const expectedOrders = {
    regularOrder: [["me", "te", "se", "nous", "vous"], ["le (l’)", "la (l’)", "les"], ["lui", "leur"], ["y"], ["en"], "verb"],
    affirmativeImperative: ["verb", ["le", "la", "les"], ["moi", "toi", "lui", "nous", "vous", "leur"], ["y"], ["en"]]
  };
  Object.entries(expectedOrders).forEach(([pattern, expected]) => {
    if (JSON.stringify(objects.placement?.[pattern]?.sequence) !== JSON.stringify(expected)) {
      fail(`object-pronoun order is incorrect for ${pattern}`);
    }
  });
  const imperativeExamples = objects.placement.affirmativeImperative.examples.map(item => item.fr);
  ["Donne-le-moi.", "Parlez-lui-en.", "Donne-m'en.", "Vas-y.", "Penses-y.", "Manges-en."].forEach(example => {
    if (!imperativeExamples.includes(example)) fail(`object-pronoun imperative guide is missing ${example}`);
  });
  const agreementText = JSON.stringify(objects.placement.agreementNotes);
  if (!agreementText.includes("Des fleurs, j'en ai acheté.")) {
    fail("object-pronoun guide must teach normal no agreement with en");
  }
  const totalGuide = objects.totalWithObjects;
  if (!totalGuide || !Array.isArray(totalGuide.forms) || !Array.isArray(totalGuide.patterns)) {
    fail("object-pronoun guide must include tout, tous, and toutes");
    return;
  }
  const totalForms = new Map(totalGuide.forms.map(item => [item.form, item.ipa]));
  [["tout", "/tu/"], ["tous", "/tus/"], ["toutes", "/tut/"]].forEach(([form, ipa]) => {
    if (totalForms.get(form) !== ipa) fail(`object-pronoun ${form} must use IPA ${ipa}`);
  });
  const totalExamples = JSON.stringify(totalGuide.patterns);
  [
    "Mes voisins, je les connais tous.",
    "Mes voisines, je les connais toutes.",
    "Ces livres, je les ai tous lus.",
    "Ces lettres, je les ai toutes lues.",
    "Je vais tous les inviter.",
    "Invitez-les toutes !",
    "Je ne les connais pas tous."
  ].forEach(example => {
    if (!totalExamples.includes(example)) fail(`object-pronoun totality guide is missing ${example}`);
  });
}

function validateNumberRules() {
  const context = {};
  vm.createContext(context);
  const numberCode = fs.readFileSync(path.join(root, "js/data/numbers.js"), "utf8");
  vm.runInContext(`${numberCode}\nthis.__numbers = { frenchNumber, frenchNumberIpa, frenchYear };`, context);
  const { frenchNumber, frenchNumberIpa, frenchYear } = context.__numbers;
  const expectations = [
    [frenchNumber(21), "vingt et un", "21 spelling"],
    [frenchNumber(80), "quatre-vingts", "80 spelling"],
    [frenchNumber(81), "quatre-vingt-un", "81 spelling"],
    [frenchNumber(200), "deux cents", "200 spelling"],
    [frenchNumber(201), "deux cent un", "201 spelling"],
    [frenchYear(1900), "mille neuf cent", "1900 year spelling"],
    [frenchNumberIpa(500), "/sɛ̃.sɑ̃/", "500 pronunciation"],
    [frenchNumberIpa(5000), "/sɛ̃.mil/", "5000 pronunciation"],
    [frenchNumberIpa(600), "/si.sɑ̃/", "600 pronunciation"],
    [frenchNumberIpa(800), "/ɥi.sɑ̃/", "800 pronunciation"]
  ];
  expectations.forEach(([actual, expected, label]) => {
    if (actual !== expected) fail(`${label}: expected ${expected}, found ${actual}`);
  });
}

function validatePronunciationContent() {
  const context = {};
  vm.createContext(context);
  const code = fs.readFileSync(path.join(root, "js/data/pronunciation.js"), "utf8");
  vm.runInContext(`${code}\nthis.__pronunciation = {
    pronunciationRules,
    consonantPronunciationRules,
    mandatoryLiaisonRules,
    optionalLiaisonRules,
    forbiddenLiaisonRules,
    hPronunciationRules,
    connectedSpeechRules,
    pronunciationContrastRules,
    pronunciationIpa
  };`, context);

  const directGroups = [
    ...context.__pronunciation.mandatoryLiaisonRules,
    ...context.__pronunciation.optionalLiaisonRules,
    ...context.__pronunciation.forbiddenLiaisonRules
  ];
  const ruleGroups = [
    ...context.__pronunciation.pronunciationRules,
    ...context.__pronunciation.consonantPronunciationRules,
    ...context.__pronunciation.hPronunciationRules,
    ...context.__pronunciation.connectedSpeechRules,
    ...context.__pronunciation.pronunciationContrastRules
  ].flatMap(group => group.rules.map(rule => ({ sound: group.sound, ...rule })));
  const invalid = [];

  directGroups.forEach(group => {
    if (!group.rule || !group.note || !group.examples || group.examples.length < 3) {
      invalid.push(group.sound || "unnamed liaison group");
      return;
    }
    if (group.examples.some(example => !example.fr || !example.ipa || !example.zh)) {
      invalid.push(`${group.sound}: incomplete example`);
    }
  });
  ruleGroups.forEach(rule => {
    if (!rule.rule || !rule.examples || rule.examples.length < 3) {
      invalid.push(`${rule.sound || "unnamed sound"}: too few examples`);
      return;
    }
    if (rule.examples.some(example => !example.fr || !(example.ipa || context.__pronunciation.pronunciationIpa[example.fr]) || !example.zh)) {
      invalid.push(`${rule.sound}: incomplete example`);
    }
  });

  if (invalid.length) {
    fail(`pronunciation rules need a rule, IPA, Chinese meaning, and at least 3 examples: ${invalid.join("; ")}`);
  }

  const findRuleByExample = example => ruleGroups.find(rule =>
    rule.examples.some(item => item.fr === example)
  );
  [
    ["femme", "-emment"],
    ["parler", "非动词"],
    ["sac", "blanc"],
    ["nation", "question"]
  ].forEach(([example, exceptionText]) => {
    const rule = findRuleByExample(example);
    if (!rule || !rule.rule.includes(exceptionText)) {
      fail(`pronunciation rule containing ${example} must state its ${exceptionText} limitation`);
    }
  });
}

function validateConjunctionContent() {
  const context = { window: {}, console };
  context.window.window = context.window;
  vm.createContext(context);
  [
    "js/core/namespace.js",
    "js/data/conjunctions.js"
  ].forEach(scriptPath => {
    vm.runInContext(
      fs.readFileSync(path.join(root, scriptPath), "utf8"),
      context,
      { filename: scriptPath }
    );
  });

  const data = context.window.FR && context.window.FR.data.conjunctions;
  if (!data || !Array.isArray(data.items)) {
    fail("conjunction data is not registered");
    return;
  }

  const expectedIds = ["que", "si", "parce-que", "quand"];
  const actualIds = data.items.map(item => item.id);
  const missingItems = expectedIds.filter(id => !actualIds.includes(id));
  if (missingItems.length) {
    fail(`conjunction tab is missing: ${missingItems.join(", ")}`);
  }

  data.items.forEach(item => {
    if (!item.term || !item.ipa || !item.english || !item.description) {
      fail(`${item.id || "unnamed conjunction"} is missing its word, IPA, English equivalent, or description`);
    }
    if (!Array.isArray(item.examples) || item.examples.length < 4) {
      fail(`${item.term} needs at least four example sentences`);
    } else if (item.examples.some(example => !example.fr || !example.en)) {
      fail(`${item.term} has an example missing French or English`);
    }
  });

  const si = data.items.find(item => item.id === "si");
  const expectedElisions = new Map([
    ["il", "s’il"],
    ["ils", "s’ils"],
    ["elle", "si elle"],
    ["elles", "si elles"],
    ["on", "si on"]
  ]);
  const siRows = new Map((si && si.elisionRows || []).map(row => [row.subject, row.form]));
  expectedElisions.forEach((form, subject) => {
    if (siRows.get(subject) !== form) {
      fail(`si + ${subject}: expected ${form}, found ${siRows.get(subject) || "missing"}`);
    }
  });

  const conjunctionText = JSON.stringify(data);
  ["s’elle", "s’elles", "s’on"].forEach(invalidForm => {
    const validCorrection = `never *${invalidForm}`;
    const occurrences = conjunctionText.split(invalidForm).length - 1;
    if (occurrences && !conjunctionText.includes(validCorrection)) {
      fail(`conjunction content contains invalid ${invalidForm} without marking it as incorrect`);
    }
  });
}

function validateVocabularyCorrections() {
  const context = {};
  vm.createContext(context);
  const code = fs.readFileSync(path.join(root, "js/data/vocabulary.js"), "utf8");
  vm.runInContext(`${code}\nthis.__vocabulary = {
    seasons,
    relativeTimeWords,
    timeSpanComparisons,
    adjectiveFeminineRules,
    adjectivePluralRules,
    adverbAmountComparisonRows
  };`, context);
  const vocabulary = context.__vocabulary;

  const spring = vocabulary.seasons.find(item => item.fr === "printemps");
  if (!spring || spring.example !== "au printemps" || /often/i.test(spring.note)) {
    fail("spring guidance must teach au printemps directly, not as an occasional pattern");
  }

  const relativeTimeByWord = new Map(vocabulary.relativeTimeWords.map(item => [item.fr, item]));
  const immediate = relativeTimeByWord.get("tout de suite");
  const soon = relativeTimeByWord.get("bientôt");
  if (!immediate || immediate.ipa !== "/tu də sɥit/" || !/immediate/i.test(immediate.note)) {
    fail("relative-time guidance must include tout de suite as an immediate action");
  }
  if (!soon || soon.ipa !== "/bjɛ̃.to/" || !/delay/i.test(soon.note)) {
    fail("relative-time guidance must include bientôt for a short or unspecified delay");
  }

  const amountText = JSON.stringify(vocabulary.adverbAmountComparisonRows);
  if (amountText.includes("un peu de fraises")) {
    fail("un peu de must not be glossed as a few countable strawberries");
  }

  const adjectiveText = JSON.stringify({
    feminine: vocabulary.adjectiveFeminineRules,
    plural: vocabulary.adjectivePluralRules
  });
  if (adjectiveText.includes("un musicien ancien") || adjectiveText.includes("des films nouveaux")) {
    fail("adjective examples must preserve natural ancien/nouveau placement");
  }
}

function validateListeningQuizPlayback() {
  // Execute the real quiz and playback code with minimal DOM/audio doubles.
  // This checks visible status and spoken content together, without a browser voice.
  const elements = new Map();
  const getElement = id => {
    if (!elements.has(id)) elements.set(id, {
      textContent: "", value: id === "rate" ? "0.75" : "", hidden: true,
      parentElement: { hidden: true },
      classList: { add() {}, remove() {}, toggle() {} }
    });
    return elements.get(id);
  };
  const utterances = [];
  const context = {
    console,
    document: { getElementById: getElement, querySelectorAll: () => [] },
    localStorage: { getItem: () => null },
    speechSynthesis: { cancel() {}, speak: utterance => utterances.push(utterance) },
    SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } }
  };
  context.window = context;
  vm.createContext(context);
  const coreIndex = scriptPaths.indexOf("js/core/core.js");
  [...scriptPaths.slice(0, coreIndex + 1), "js/renderers/numbers.js"].forEach(scriptPath => {
    vm.runInContext(fs.readFileSync(path.join(root, scriptPath), "utf8"), context, { filename: scriptPath });
  });

  [
    { prefix: "number", name: "Number", value: 1234, speech: "mille deux cent trente-quatre" },
    { prefix: "year", name: "Year", value: 2010, speech: "en deux mille dix" }
  ].forEach(({ prefix, name, value, speech }) => {
    context[`show${name}Quiz`](value, true);
    // New-item autoplay and manual replay must both conceal the transcript.
    for (const replay of [false, true]) {
      if (replay) context[`play${name}QuizAudio`]();
      if (utterances.at(-1)?.text !== speech) fail(`${name} quiz must speak the complete French answer`);
      if (getElement("playbackStatus").hidden || getElement("playbackStatusText").textContent !== `${name} listening quiz`) {
        fail(`${name} quiz playback status must use a neutral label instead of revealing the answer`);
      }
      if (!getElement(`${prefix}QuizResult`).hidden || getElement(`${prefix}QuizAnswerFrench`).textContent) {
        fail(`${name} quiz must conceal its answer until Reveal answer is used`);
      }
    }
    context[`reveal${name}QuizAnswer`]();
    if (getElement(`${prefix}QuizResult`).hidden || getElement(`${prefix}QuizAnswerFrench`).textContent !== speech ||
        getElement(`${prefix}QuizAnswerDigits`).textContent !== String(value)) {
      fail(`${name} quiz must still reveal the complete answer on request`);
    }
    utterances.at(-1).onend();
    if (!getElement("playbackStatus").hidden) fail(`${name} quiz playback status must clear after audio ends`);
  });
  context.speak("Bonjour");
  if (getElement("playbackStatusText").textContent !== "Bonjour" || utterances.at(-1)?.text !== "Bonjour") {
    fail("ordinary study audio must preserve its spoken-text status label");
  }
}

function validateDeferredRendering() {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(root, "js/core/namespace.js"), "utf8"), context);
  const { utils } = context.window.FR;
  const group = { cards: [] };
  const summary = { cards: [] };
  const annotated = [];
  utils.applyLanguageMetadata = target => {
    if (!target.cards.length) fail("deferred content must exist before language metadata is applied");
    annotated.push(target);
  };

  utils.deferRender(group, () => group.cards.push("verb"));
  utils.deferRender(summary, () => summary.cards.push("conjugation"));
  if (group.cards.length || summary.cards.length) fail("registering deferred content must not render it");

  utils.ensureRendered(group);
  if (group.cards.length !== 1 || summary.cards.length || annotated[0] !== group) {
    fail("opening a group must synchronously render and annotate only that group");
  }
  utils.ensureRendered(group);
  utils.ensureRendered(summary);
  utils.ensureRendered(summary);
  utils.ensureRendered({});
  if (group.cards.length !== 1 || summary.cards.length !== 1 || annotated.length !== 2) {
    fail("reopening deferred content must preserve it without duplicating cards or metadata work");
  }

  let attempts = 0;
  const retry = { cards: [] };
  utils.deferRender(retry, () => {
    if (++attempts === 1) throw new Error("temporary rendering failure");
    retry.cards.push("recovered");
  });
  let caught = false;
  try { utils.ensureRendered(retry); } catch { caught = true; }
  utils.ensureRendered(retry);
  utils.ensureRendered(retry);
  if (!caught || attempts !== 2 || retry.cards.length !== 1 || annotated.at(-1) !== retry) {
    fail("a failed deferred render must remain retryable and stop retrying after success");
  }
}

function validateInterfaceRegressions() {
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  const core = fs.readFileSync(path.join(root, "js/core/core.js"), "utf8");
  const namespace = fs.readFileSync(path.join(root, "js/core/namespace.js"), "utf8");
  const renderers = ["grammar.js", "calendar-determiners.js"]
    .map(fileName => fs.readFileSync(path.join(root, "js/renderers", fileName), "utf8"))
    .join("\n");

  if (core.includes("voiceSelect.value || savedVoice") || !core.includes("voice.name === savedVoice")) {
    fail("saved voice preference must take priority when the saved voice becomes available");
  }
  if (!css.includes(".translation:not(.practice-visible)") || !html.includes("translation practice-visible")) {
    fail("practice mode must keep controls and revealed quiz answers visible");
  }
  if (!/\.verb-pair-row\s*\{[^}]*grid-template-columns:\s*1fr;[^}]*min-width:\s*0;/s.test(css)) {
    fail("phone layouts must stack generic verb pairs without a forced minimum width");
  }

  const utilityContext = { window: {} };
  vm.createContext(utilityContext);
  vm.runInContext(namespace, utilityContext);
  const escaped = utilityContext.window.FR.utils.escapeAttribute('Il dit "salut" & part.');
  if (escaped !== "Il dit &quot;salut&quot; &amp; part.") {
    fail("HTML attribute escaping utility does not preserve quoted speech safely");
  }
  const unsafeSpeechAttributes = Array.from(
    renderers.matchAll(/data-(?:speech|example)="\$\{([^}]*)\}"/g),
    match => match[1]
  ).filter(expression => !expression.includes("escapeAttribute"));
  if (unsafeSpeechAttributes.length) {
    fail(`unescaped speech data attributes: ${unsafeSpeechAttributes.join(", ")}`);
  }
}

try {
  validateVerbContent();
  validateVerbTenseSync();
} catch (error) {
  fail(`verb validation crashed: ${error.message}`);
}

try {
  const extendedData = loadExtendedGrammarData();
  validateImparfaitContent(extendedData);
  validateFuturSimpleContent(extendedData);
  validateConditionnelPresentContent(extendedData);
  validatePronominalLiaison(extendedData);
  validateImperativeContent(extendedData);
  validatePronominalContent(extendedData);
  validateObjectPronounContent(extendedData);
} catch (error) {
  fail(`extended grammar validation crashed: ${error.message}`);
}

try {
  validateNumberRules();
} catch (error) {
  fail(`number validation crashed: ${error.message}`);
}

try {
  validatePronunciationContent();
} catch (error) {
  fail(`pronunciation validation crashed: ${error.message}`);
}

try {
  validateConjunctionContent();
} catch (error) {
  fail(`conjunction validation crashed: ${error.message}`);
}

try {
  validateVocabularyCorrections();
  validateListeningQuizPlayback();
  validateDeferredRendering();
  validateInterfaceRegressions();
} catch (error) {
  fail(`feedback regression validation crashed: ${error.message}`);
}

if (!process.exitCode) {
  console.log(
    `Validation passed: ${scriptPaths.length} scripts, ${ids.length} IDs, ${tabNames.length} tabs.`
  );
}
