const { test, expect } = require("@playwright/test");
const { pathToFileURL } = require("node:url");
const path = require("node:path");

async function selectTopic(page, id) {
  if (await page.locator("#topicPicker").isVisible()) await page.locator("#topicPicker").selectOption(id);
  else await page.locator(`.tab-btn[data-tab="${id}"]`).click();
  await expect(page.locator(`.section.active[data-tab="${id}"]`)).toBeVisible();
}

async function search(page, query) {
  await page.locator("#openGlobalSearch").click();
  await page.locator("#globalSearchInput").fill(query);
}

test.beforeEach(async ({ page }) => {
  page.testErrors = [];
  page.on("pageerror", error => page.testErrors.push(error.message));
  // Deterministic audio: no device voices or spoken output required in CI.
  await page.addInitScript(() => {
    Object.defineProperty(window, "speechSynthesis", { value: {
      getVoices: () => [], cancel() {}, speaking: false,
      speak(utterance) { queueMicrotask(() => utterance.onend?.()); },
      addEventListener() {}, removeEventListener() {}
    } });
  });
  await page.goto("/");
});

test.afterEach(async ({ page }) => {
  expect(page.testErrors, "No uncaught application errors").toEqual([]);
  await expect(page.locator(".inline-error-card")).toHaveCount(0);
});

test("pronominal teaching includes Chinese meanings and agreement explanations", async ({ page }) => {
  await search(page, "Pronominal agreement");
  await page.locator("#globalSearchResults button").filter({ hasText: "Pronominal agreement" }).click();
  const guide = page.locator('[data-study-section="pronominal-agreement"]');
  await expect(guide).toContainText("自反和相互——直宾配合，间宾不配合");
  await expect(guide).toContainText("若直接宾语在后面，则不配合");
  await expect(page.locator('#pronominalAgreementGrid [data-contrast="soffrir-objects"]')).toContainText("Les fleurs qu’elles se sont offertes.");
  await expect(page.locator('#pronominalAgreementGrid [data-contrast="se-donner-objects"] [lang="zh-Hans"]')).toBeVisible();

  await search(page, "Pronominal verb types");
  await page.locator("#globalSearchResults button").filter({ hasText: "Pronominal verb types" }).click();
  await expect(page.locator('#pronominalOverviewGrid .pronominal-zh-note[lang="zh-Hans"]')).toHaveCount(4);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("new pronominal verbs expose correct recipient agreement and Chinese notes", async ({ page }) => {
  await selectTopic(page, "pronominal");
  for (const [label, id, sentence] of [
    ["se donner", "sedonner", "Elles se sont donné des conseils."],
    ["s’offrir", "soffrir", "Elles se sont offert des fleurs."],
    ["se réveiller", "sereveiller", "Elles se sont réveillées à sept heures."]
  ]) {
    await search(page, `${label} pronominal`);
    await page.locator("#globalSearchResults button").filter({ hasText: `${label} · Pronominal verb` }).click();
    const card = page.locator(`#pronominal-verb-${id}`);
    await expect(card).toHaveAttribute("open", "");
    await expect(card.locator('.pronominal-examples-row').filter({ hasText: "Passé composé" })).toContainText(sentence);
    await expect(card.locator('.pronominal-special-note .pronominal-zh-note')).toBeVisible();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("initial content is bounded; search creates a deferred destination only once", async ({ page }) => {
  expect(await page.locator("*").count()).toBeLessThan(15000);
  await expect(page.locator("#futur-simple-finir")).toHaveCount(0);
  await search(page, "finir futur");
  await page.locator("#globalSearchInput").press("Enter");
  await expect(page.locator("#futur-simple-finir")).toBeFocused();
  await expect(page.locator("#futur-simple-finir")).toContainText("nous finirons");
  const count = await page.locator("*").count();
  await search(page, "finir futur");
  await page.locator("#globalSearchInput").press("Enter");
  await expect(page.locator("#futur-simple-finir")).toBeFocused();
  expect(await page.locator("*").count()).toBe(count);
  expect(await page.locator("[id]").evaluateAll(elements => {
    const ids = elements.map(element => element.id);
    return ids.filter((id, index) => ids.indexOf(id) !== index);
  })).toEqual([]);
});

test("search handles accents, apostrophes, keyboard navigation, and Escape", async ({ page }) => {
  await page.locator("#openGlobalSearch").press("ControlOrMeta+k");
  await expect(page.locator("#globalSearchInput")).toBeFocused();
  await page.locator("#globalSearchInput").fill("etre");
  await expect(page.locator("#globalSearchResults strong").first()).toContainText("Être");
  await page.locator("#globalSearchInput").fill("s'habiller futur");
  await expect(page.locator("#globalSearchResults strong").first()).toHaveText("s’habiller · Futur simple");
  await page.locator("#globalSearchInput").press("ArrowDown");
  await expect(page.locator("#globalSearchResults button").first()).toBeFocused();
  await page.locator("#globalSearchResults button").first().press("Enter");
  await expect(page.locator("#futur-simple-shabiller")).toBeFocused();
  await search(page, "depuis");
  await page.locator("#globalSearchInput").press("Escape");
  await expect(page.locator("#globalSearchDialog")).not.toBeVisible();
  await expect(page.locator("#openGlobalSearch")).toBeFocused();
});

test("Time markers are searchable and show English and Chinese examples", async ({ page }) => {
  await search(page, "au moment ou");
  await page.locator("#globalSearchResults button").filter({ hasText: "Time markers · Connecting clauses" }).click();
  const clauses = page.locator("#timeClauseGrid");
  await expect(clauses).toBeFocused();
  const exactMoment = clauses.getByRole("button", { name: /^au moment où/ });
  await expect(exactMoment).toContainText("just as / at the moment when");
  await expect(exactMoment.locator('.grammar-note[lang="zh-Hans"]')).toContainText("同一时刻");
  await expect(exactMoment.locator('.translation[lang="zh-Hans"]').last()).toContainText("电话响了");

  await search(page, "刚才");
  await page.locator("#globalSearchResults button").filter({ hasText: "Time markers · Relative days and moments" }).click();
  const relative = page.locator("#relativeTimeGrid");
  await expect(relative).toBeFocused();
  const earlierOrLater = relative.getByRole("button", { name: /^tout à l’heure/ });
  await expect(earlierOrLater.locator('.calendar-example-item .translation[lang="zh-Hans"]')).toHaveText([
    "我刚才给他打了电话。",
    "我待会儿给他打电话。"
  ]);

  await search(page, "a tout moment");
  await page.locator("#globalSearchResults button").filter({ hasText: "Time markers · Expressions with moment" }).click();
  const moments = page.locator("#momentExpressionsGrid");
  await expect(moments).toBeFocused();
  await expect(moments.locator(".french-line")).toHaveText([
    "à un moment", "à ce moment-là", "en ce moment", "dans un moment", "à tout moment"
  ]);
  const anyTime = moments.getByRole("button", { name: /^à tout moment/ });
  await expect(anyTime).toContainText("You can call me at any time.");
  await expect(anyTime.locator('.translation[lang="zh-Hans"]').last()).toHaveText("你随时都可以给我打电话。");

  await search(page, "读完这本书");
  await page.locator("#globalSearchResults button").filter({ hasText: "Time markers · Duration and schedules" }).click();
  const duration = page.locator("#timeScheduleGrid");
  await expect(duration).toBeFocused();
  await expect(duration.locator(".example-card:nth-child(-n+4) .french-line")).toHaveText([
    "en + durée", "pendant + durée", "depuis + point / durée", "il y a + durée"
  ]);
  const completion = duration.getByRole("button", { name: /^en \+ durée/ });
  await expect(completion).toContainText("I read this book in two hours.");
  await expect(completion.locator('.translation[lang="zh-Hans"]').last()).toHaveText("我花了两个小时读完这本书。");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("search has no-match feedback and bounded, expandable results", async ({ page }) => {
  await search(page, "zzzz-no-match");
  await expect(page.locator("#globalSearchStatus")).toContainText("No matches");
  await expect(page.locator("#globalSearchResults button")).toHaveCount(0);
  await page.locator("#globalSearchInput").fill("verbs");
  await expect(page.locator("#globalSearchResults button")).toHaveCount(12);
  await page.locator("#globalSearchMore").click();
  await expect(page.locator("#globalSearchResults button")).toHaveCount(24);
  await expect(page.locator("#globalSearchResults button").nth(12)).toBeFocused();
});

test("searching mais opens its opposition and concession example card", async ({ page }) => {
  await search(page, "mais");
  await expect(page.locator("#globalSearchResults strong").first()).toHaveText("mais");
  await page.locator("#globalSearchInput").press("Enter");
  const expression = page.locator("#conjunction-opposition-concession-mais");
  await expect(expression).toBeFocused();
  await expect(expression.locator(".conjunction-example-btn").first()).toContainText("The trip is long, but the scenery is beautiful.");
  await expect(expression.locator('.conjunction-example-btn [lang="zh-Hans"]').first()).toHaveText("路程很长，但沿途的风景很美。");
  const lesson = page.locator("#conjunctions-opposition-concession-study-card");
  await expect(lesson.locator(".conjunction-expression-card .conjunction-word-main")).toHaveText([
    "malgré", "au lieu de", "contrairement à", "mais", "même si", "alors que", "tandis que", "pourtant", "au contraire"
  ]);
});

test("the ce qui and ce que guide teaches who versus what and plays both forms of a question", async ({ page }) => {
  await search(page, "ce que");
  await expect(page.locator("#globalSearchResults strong").first()).toHaveText("Ce qui / ce que · 用法");
  await page.locator("#globalSearchInput").press("Enter");
  const lesson = page.locator("#pronouns-ce-qui-que-study-card");
  await expect(lesson).toBeFocused();
  await expect(lesson.locator("#ceRelativeExamples")).toContainText("La réunion a été annulée, ce que nous avons regretté.");
  await expect(lesson.locator("#ceFocusExamples")).toContainText("Ce que nous attendons, ce sont des réponses précises.");
  await expect(lesson.locator("#ceOtherExamples")).toContainText("Dis-moi ce qu’il faut apporter.");

  const reported = lesson.locator("#ceReportedExamples");
  await expect(reported).toContainText("Elle demande qui a déclenché l’alarme.");
  await expect(reported.locator('[lang="zh-Hans"]').filter({ hasText: "不能用来询问人的身份" })).toBeVisible();
  const what = reported.getByRole("button").filter({ hasText: "Elle demande ce qui a déclenché l’alarme." });
  await expect(what.locator('[lang="zh-Hans"]')).toContainText("她问是什么触发了警报。");
  const spoken = [];
  await page.exposeFunction("recordCeQuestionSpeech", text => spoken.push(text));
  await page.evaluate(() => {
    window.speakSequence = items => window.recordCeQuestionSpeech(items.map(item => item.text));
  });
  await what.click();
  await expect.poll(() => spoken).toEqual([[
    "Qu’est-ce qui a déclenché l’alarme ?", "Elle demande ce qui a déclenché l’alarme."
  ]]);

  await lesson.locator("summary").click();
  await selectTopic(page, "questions");
  await page.locator("#questions-que-quoi-study-card > summary").click();
  await page.getByRole("button", { name: "Report a question with ce qui / ce que" }).click();
  await expect(lesson).toBeFocused();
  await expect(lesson).toHaveAttribute("open", "");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("past-tense search expands its parent and Continue restores the lesson", async ({ page }) => {
  await search(page, "finir passe compose");
  await page.locator("#globalSearchInput").press("Enter");
  await expect(page.locator("#tense-ir-finir")).toBeFocused();
  await expect(page.locator("#tense-ir-study-card")).toHaveAttribute("open", "");
  await page.reload();
  await expect(page.locator("#continueStudy")).toHaveText("Continue studying");
  await page.locator("#continueStudy").click();
  await expect(page.locator("#tense-ir-finir")).toBeFocused();
});

test("flashcards conceal answers, reveal by keyboard, and reset on Next", async ({ page }) => {
  await selectTopic(page, "grammar");
  await expect(page.locator("#grammarFlashcardAnswer")).not.toBeVisible();
  await expect(page.locator("#grammarFlashcard")).toHaveAttribute("aria-expanded", "false");
  await page.locator("#grammarFlashcard").press("Enter");
  await expect(page.locator("#grammarFlashcardAnswer")).toBeVisible();
  await expect(page.locator("#grammarFlashcardFrench")).not.toHaveText("");
  await page.locator("#nextGrammarFlashcard").click();
  await expect(page.locator("#grammarFlashcardAnswer")).not.toBeVisible();
  await expect(page.locator("#grammarFlashcard")).toHaveAttribute("aria-expanded", "false");
});

test("number listening conceals the answer until reveal and clears it on Next", async ({ page }) => {
  await selectTopic(page, "numbers");
  const summary = page.locator("#numbers-practice-study-card > summary");
  if (await summary.count() && !(await page.locator("#numberQuizInput").isVisible())) await summary.click();
  await expect(page.locator("#numberQuizResult")).not.toBeVisible();
  await page.locator("#playNumberQuizAudio").click();
  await expect(page.locator("#numberQuizResult")).not.toBeVisible();
  await page.locator("#revealNumberQuizAnswer").click();
  await expect(page.locator("#numberQuizResult")).toBeVisible();
  await expect(page.locator("#numberQuizAnswerDigits")).toHaveText(/^\d+$/);
  await page.locator("#nextNumberQuiz").click();
  await expect(page.locator("#numberQuizResult")).not.toBeVisible();
  await expect(page.locator("#numberQuizInput")).toHaveValue("");
});

test("topic controls and search fit the viewport", async ({ page }, testInfo) => {
  if (testInfo.project.name === "mobile") {
    await expect(page.locator("#topicPicker")).toBeVisible();
    await expect(page.locator(".section-shell > .tabs")).not.toBeVisible();
    const entry = await page.locator("#continueStudy").boundingBox();
    expect(entry.y).toBeLessThan(200);
    await selectTopic(page, "calendar");
  } else {
    await page.locator(".tab-btn[data-tab=verbs]").press("ArrowRight");
    await expect(page.locator(".tab-btn[data-tab=nouns]")).toBeFocused();
    await expect(page.locator(".section.active[data-tab=nouns]")).toBeVisible();
  }
  await search(page, "agreement");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const dialog = await page.locator("#globalSearchDialog").boundingBox();
  expect(dialog.x).toBeGreaterThanOrEqual(0);
  expect(dialog.x + dialog.width).toBeLessThanOrEqual(page.viewportSize().width);
});

test("direct file opening still supports search and tense navigation", async ({ page }) => {
  await page.goto(pathToFileURL(path.resolve(__dirname, "../../index.html")).href);
  await search(page, "parler imparfait");
  await page.locator("#globalSearchInput").press("Enter");
  await expect(page.locator("#imparfait-parler")).toBeFocused();
  await expect(page.locator("#imparfait-parler")).toContainText("nous parlions");
  await search(page, "aller subjonctif");
  await page.locator("#globalSearchInput").press("Enter");
  await expect(page.locator("#subjonctif-present-aller")).toBeFocused();
  await expect(page.locator("#subjonctif-present-aller")).toContainText("que j’aille");
  await search(page, "savoir gerondif");
  await page.locator("#globalSearchInput").press("Enter");
  await expect(page.locator("#gerondif-savoir")).toBeFocused();
  await expect(page.locator("#gerondif-savoir .conjugation-main")).toHaveText("en sachant");
});

test("subjunctive search opens forms, contextual examples, audio, and restricted impersonal verbs", async ({ page }) => {
  const spoken = [];
  await page.exposeFunction("recordSubjunctiveSpeech", text => spoken.push(text));
  await page.evaluate(() => {
    window.speakSequence = items => window.recordSubjunctiveSpeech(items.map(item => item.text));
  });

  await expect(page.locator("#subjonctif-present-pouvoir")).toHaveCount(0);
  await search(page, "puisse");
  await page.locator("#globalSearchResults button").filter({ hasText: "pouvoir · Subjonctif présent" }).click();
  const card = page.locator("#subjonctif-present-pouvoir");
  await expect(card).toBeFocused();
  await expect(page.locator("#verbModeSubjonctifPresent")).toHaveAttribute("aria-selected", "true");
  const verbCount = await page.evaluate(() => window.FR.data.verbs.items.length);
  await expect(page.locator("#subjonctifPresentIndex .verb-index-link")).toHaveCount(verbCount);
  await expect(card).toContainText("que nous puissions");
  await card.locator(".verb-form-btn").filter({ hasText: "que je puisse" }).click();
  await card.locator(".verb-examples-disclosure > summary").click();
  await expect(card).toContainText("Je souhaite que tu puisses venir.");
  await expect(card).toContainText("I hope you can come.");
  await card.locator(".verb-example-btn").first().click();
  await expect.poll(() => spoken).toEqual([["que je puisse"], ["Je souhaite que tu puisses venir."]]);

  await search(page, "pleuvoir subjonctif");
  await page.locator("#globalSearchInput").press("Enter");
  const rain = page.locator("#subjonctif-present-pleuvoir");
  await expect(rain).toBeFocused();
  await expect(rain.locator(".verb-form-btn")).toHaveCount(1);
  await expect(rain.locator(".conjugation-main")).toHaveText("qu’il pleuve");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.reload();
  await page.locator("#continueStudy").click();
  await expect(page.locator("#subjonctif-present-pleuvoir")).toBeFocused();

  await search(page, "subjonctif douter 倒装疑问");
  await page.locator("#globalSearchInput").press("Enter");
  const guide = page.locator("#subjonctifOpinionCertainty");
  await expect(guide).toBeFocused();
  await expect(guide).toContainText("Je crois qu’il peut venir.");
  await expect(guide).toContainText("Je ne pense pas qu’il puisse venir.");
  await expect(guide).toContainText("Croyez-vous qu’il puisse venir ?");
  await expect(guide).toContainText("Est-ce que tu crois qu’il peut venir ?");
  await expect(guide).toContainText("Je doute qu’il soit prêt à temps.");
  await expect(guide).toContainText("Je ne doute pas qu’il sera prêt à temps.");
  await expect(guide).toContainText("Je ne doute pas qu’il soit prêt à temps.");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("subjunctive forms and translations appear on ordinary and pronominal verb cards", async ({ page }) => {
  await search(page, "parler present");
  await page.locator("#globalSearchResults button").filter({ hasText: "parler · Present" }).click();
  const compact = page.locator("#parlerVerbPanel .verb-subjonctif-present-summary");
  await expect(compact.locator(".verb-tense-summary-body")).toHaveCount(0);
  await compact.locator("summary").click();
  await expect(compact.locator(".verb-subjonctif-present-form-btn")).toHaveCount(8);
  await expect(compact).toContainText("que nous parlions");
  await expect(compact).toContainText("Je veux que tu parles français avec moi.");
  await expect(compact).toContainText("I want you to speak French with me.");

  await search(page, "s'habiller pronominal");
  await page.locator("#globalSearchResults button").filter({ hasText: "s’habiller · Pronominal verb" }).click();
  const reflexive = page.locator("#pronominal-verb-shabiller");
  const table = reflexive.locator(".pronominal-tense-section").filter({ hasText: "Subjonctif présent" });
  await expect(table.locator(".pronominal-form-button")).toHaveCount(8);
  await expect(table).toContainText("que je m’habille");
  await expect(table).toContainText("que nous nous habillions");
  const practice = reflexive.locator(".pronominal-examples-row").filter({ hasText: "Subjonctif présent" });
  await expect(practice).toContainText("Il est possible que nous ne nous habillions pas avant le dîner.");
  await expect(practice).toContainText("It is possible that we might not get dressed before dinner.");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("à/de examples are searchable, readable, and playable for ordinary and pronominal verbs", async ({ page }) => {
  const spoken = [];
  await page.exposeFunction("recordPrepositionSpeech", text => spoken.push(text));
  await page.evaluate(() => {
    window.speakSequence = items => window.recordPrepositionSpeech(items.map(item => item.text));
  });

  await search(page, "chercher à");
  await page.locator("#globalSearchResults button").filter({ hasText: "chercher · Present" }).click();
  const ordinary = page.locator('#chercherVerbPanel .verb-preposition-usage');
  await ordinary.locator("summary").click();
  await expect(ordinary).toContainText("Je cherche à comprendre cette règle.");
  await expect(ordinary).toContainText("I am trying to understand this rule.");
  await ordinary.locator(".noun-example-btn").click();
  await expect.poll(() => spoken).toEqual([["Je cherche à comprendre cette règle."]]);

  await search(page, "se passer de");
  await page.locator("#globalSearchResults button").filter({ hasText: "se passer · Pronominal verb" }).click();
  const pronominal = page.locator('#pronominal-verb-sepasser .verb-preposition-usage');
  await pronominal.locator("summary").click();
  await expect(pronominal).toContainText("Je me passe de sucre dans mon café.");
  await expect(pronominal).toContainText("I do without sugar in my coffee.");
  await pronominal.locator(".noun-example-btn").first().click();
  await expect.poll(() => spoken).toEqual([
    ["Je cherche à comprendre cette règle."], ["Je me passe de sucre dans mon café."]
  ]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("gérondif search opens invariant and reflexive forms, translated audio, and resumes the lesson", async ({ page }) => {
  const spoken = [];
  await page.exposeFunction("recordGerondifSpeech", text => spoken.push(text));
  await page.evaluate(() => {
    window.speakSequence = items => window.recordGerondifSpeech(items.map(item => item.text));
  });
  await expect(page.locator("#gerondif-manger")).toHaveCount(0);
  await search(page, "manger gerondif");
  await page.locator("#globalSearchInput").press("Enter");
  const card = page.locator("#gerondif-manger");
  await expect(card).toBeFocused();
  await expect(page.locator("#verbModeGerondif")).toHaveAttribute("aria-selected", "true");
  // Cover every eligible verb as the catalog grows, including missing or duplicate links.
  const expectedIndexLabels = await page.evaluate(() => window.FR.data.verbs.items
    .filter(verb => !window.FR.data.gerondif.getExclusion(verb.id))
    .map(verb => verb.label).sort());
  await expect.poll(async () => (
    await page.locator("#gerondifIndex .verb-index-link").allTextContents()
  ).sort()).toEqual(expectedIndexLabels);
  await expect(card.locator(".verb-form-btn")).toHaveCount(1);
  await expect(card).toContainText("Invariable participle · all subjects");
  await expect(card).not.toContainText("Fixed impersonal form");
  await card.locator(".verb-form-btn").click();
  await card.locator(".verb-examples-disclosure > summary").click();
  await expect(card).toContainText("Nous discutons en mangeant à la cantine.");
  await expect(card).toContainText("We chat while eating in the cafeteria.");
  await card.locator(".verb-example-btn").click();
  await expect.poll(() => spoken).toEqual([["en mangeant"], ["Nous discutons en mangeant à la cantine."]]);

  await search(page, "s'habiller gerondif");
  await page.locator("#globalSearchInput").press("Enter");
  const reflexive = page.locator("#gerondif-shabiller");
  await expect(reflexive).toBeFocused();
  await expect(reflexive.locator(".verb-form-btn")).toHaveCount(8);
  await expect(reflexive).toContainText("en m’habillant");
  await expect(reflexive).toContainText("en nous habillant");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.reload();
  await page.locator("#continueStudy").click();
  await expect(page.locator("#gerondif-shabiller")).toBeFocused();

  await search(page, "副动词");
  await expect(page.locator("#globalSearchResults strong").first()).toHaveText("Gérondif");
});

test("gérondif appears on lazy verb references and pronominal cards, with exclusions explained", async ({ page }) => {
  await search(page, "parler present");
  await page.locator("#globalSearchResults button").filter({ hasText: "parler · Present" }).click();
  const compact = page.locator("#parlerVerbPanel .verb-gerondif-summary");
  await expect(compact.locator(".verb-tense-summary-body")).toHaveCount(0);
  await compact.locator("summary").click();
  await expect(compact.locator(".verb-gerondif-form-btn")).toHaveCount(1);
  await expect(compact).toContainText("en parlant");
  await expect(compact).toContainText("We improve by speaking French every day.");

  await search(page, "s'habiller pronominal");
  await page.locator("#globalSearchResults button").filter({ hasText: "s’habiller · Pronominal verb" }).click();
  const reflexive = page.locator("#pronominal-verb-shabiller .pronominal-gerondif-section");
  await expect(reflexive.locator(".pronominal-form-button")).toHaveCount(8);
  await expect(reflexive).toContainText("en m’habillant");
  await expect(reflexive).toContainText("en vous habillant");
  await expect(reflexive).toContainText("Nous écoutons la radio en nous habillant.");
  await expect(reflexive).toContainText("We listen to the radio while getting dressed.");

  await search(page, "falloir present");
  await page.locator("#globalSearchResults button").filter({ hasText: "il faut · Present" }).click();
  await expect(page.locator("#falloirVerbPanel .verb-gerondif-summary")).toHaveCount(0);
  await expect(page.locator("#falloirVerbPanel .verb-gerondif-note")).toContainText("no present participle");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
