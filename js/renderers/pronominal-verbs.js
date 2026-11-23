(function registerPronominalVerbRenderers(global) {
  "use strict";

  const FR = global.FR = global.FR || {};
  FR.renderers = FR.renderers || {};

  const TARGET_IDS = Object.freeze({
    overview: "pronominalOverviewGrid",
    agreement: "pronominalAgreementGrid",
    index: "pronominalVerbIndex",
    stack: "pronominalVerbStack"
  });

  const TENSES = Object.freeze([
    { key: "present", label: "Present" },
    { key: "imperfect", label: "Imparfait" },
    { key: "passeCompose", label: "Passé composé" },
    { key: "subjonctifPresent", label: "Subjonctif présent" }
  ]);

  const EXAMPLE_ROWS = Object.freeze([
    ...TENSES,
    { key: "imperative", label: "Imperative", isImperative: true }
  ]);

  const MATRIX_PAIRS = Object.freeze([
    ["je", "nous"],
    ["tu", "vous"],
    ["il", "ils"],
    ["elle", "elles"]
  ]);

  function createElement(tagName, className, text) {
    const element = global.document.createElement(tagName);
    if (className) element.className = className;
    if (text !== undefined && text !== null) element.textContent = text;
    return element;
  }

  function errorMessage(error) {
    return error && error.message ? error.message : String(error);
  }

  function appendChinese(parent, text) {
    if (!text) return;
    const explanation = createElement("p", "grammar-note pronominal-zh-note", text);
    explanation.lang = "zh-Hans";
    parent.appendChild(explanation);
  }

  function createErrorCard(title, error) {
    const card = createElement("div", "inline-error-card pronominal-error-card");
    card.setAttribute("role", "alert");
    card.append(
      createElement("strong", "", title),
      createElement("span", "", errorMessage(error))
    );
    return card;
  }

  function slugify(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function getData() {
    return FR.data && FR.data.pronominalVerbs;
  }

  function getSpeaker() {
    if (typeof global.speakSequence === "function") return global.speakSequence;
    if (FR.runtime && typeof FR.runtime.speakSequence === "function") {
      return FR.runtime.speakSequence;
    }
    return null;
  }

  function reportAudioError(button, error) {
    button.classList.add("audio-error");
    button.setAttribute("aria-label", "French audio is currently unavailable");
    if (error) global.console.error("Pronominal-verb audio failed.", error);
    else global.console.warn("Pronominal-verb audio was requested before speakSequence was available.");
  }

  function playFrench(text, button) {
    const speaker = getSpeaker();
    if (!speaker) {
      reportAudioError(button);
      return;
    }

    try {
      speaker([{ text }], button);
    } catch (error) {
      reportAudioError(button, error);
    }
  }

  function createAudioSentence(sentence, label, className) {
    if (!sentence || !sentence.fr) {
      throw new Error(`${label || "Example"} is missing its French sentence.`);
    }

    const button = createElement(
      "button",
      `${className || "noun-example-btn"} pronominal-audio-button`.trim()
    );
    button.type = "button";
    button.setAttribute("aria-label", `Play French audio: ${sentence.fr}`);

    if (label) button.appendChild(createElement("span", "tiny-label", label));
    const french = createElement("span", "noun-example-main french-line", sentence.fr);
    french.lang = "fr";
    button.appendChild(french);

    if (sentence.en) {
      const translation = createElement("span", "translation", sentence.en);
      translation.lang = "en";
      button.appendChild(translation);
    }

    button.addEventListener("click", () => playFrench(sentence.speech || sentence.fr, button));
    return button;
  }

  function parseDefinitionExample(value) {
    const parts = String(value || "").split(" — ");
    return {
      fr: parts.shift() || "",
      en: parts.join(" — ")
    };
  }

  function createDefinitionCard(definition) {
    const card = createElement("article", "summary-chip pronominal-overview-card");
    const title = createElement("strong", "", definition.title);
    const type = createElement("span", "subject-form-tag", definition.zh);
    const explanation = createElement("p", "grammar-note", definition.description);
    card.append(title, type, explanation);
    appendChinese(card, definition.descriptionZh);

    if (definition.example) {
      card.appendChild(createAudioSentence(
        parseDefinitionExample(definition.example),
        "Example"
      ));
    }
    return card;
  }

  function renderOverview(target, data) {
    target.replaceChildren();
    target.classList.add("summary-chips", "pronominal-overview-grid");

    data.typeOrder.forEach(typeKey => {
      const definition = data.types.find(type => type.key === typeKey);
      if (!definition) {
        target.appendChild(createErrorCard(
          `Type ${typeKey} is unavailable`,
          new Error("The semantic-type definition is missing.")
        ));
        return;
      }

      try {
        target.appendChild(createDefinitionCard(definition));
      } catch (error) {
        target.appendChild(createErrorCard(`${definition.title} failed to render`, error));
      }
    });
  }

  function createAgreementModeCard(mode) {
    const card = createElement("article", "summary-chip pronominal-agreement-card");
    card.append(
      createElement("strong", "", mode.title),
      createElement("p", "grammar-note", mode.explanation)
    );
    appendChinese(card, mode.explanationZh);
    if (mode.example) {
      card.appendChild(createAudioSentence({ fr: mode.example }, "Example"));
    }
    return card;
  }

  function createContrastCard(contrast, compact) {
    const card = createElement(
      "article",
      compact
        ? "grammar-note pronominal-contrast-card pronominal-contrast-compact"
        : "summary-chip pronominal-contrast-card"
    );
    card.dataset.contrast = contrast.id;
    card.append(
      createElement("strong", "", contrast.title),
      createElement("p", "grammar-note", contrast.explanation)
    );
    appendChinese(card, contrast.explanationZh);

    const examples = createElement("div", "noun-example-list pronominal-contrast-examples");
    contrast.forms.forEach((form, index) => {
      try {
        examples.appendChild(createAudioSentence(form, `Contrast ${index + 1}`));
      } catch (error) {
        examples.appendChild(createErrorCard(`${contrast.title}: example ${index + 1}`, error));
      }
    });
    card.appendChild(examples);
    return card;
  }

  function renderAgreement(target, data) {
    target.replaceChildren();
    target.classList.add("pronominal-agreement-grid");

    const modes = createElement("div", "summary-chips pronominal-agreement-modes");
    Object.values(data.agreementModes).forEach(mode => {
      try {
        modes.appendChild(createAgreementModeCard(mode));
      } catch (error) {
        modes.appendChild(createErrorCard(`${mode.title} failed to render`, error));
      }
    });

    const contrasts = createElement("div", "summary-chips pronominal-agreement-contrasts");
    data.agreementContrasts.forEach(contrast => {
      try {
        contrasts.appendChild(createContrastCard(contrast, false));
      } catch (error) {
        contrasts.appendChild(createErrorCard(`${contrast.title} failed to render`, error));
      }
    });

    target.append(modes, contrasts);
  }

  function createFormCard(row, tenseLabel, displayFull = false) {
    if (!row || !row.pronoun || !row.full) {
      throw new Error(`${tenseLabel} has an incomplete conjugation row.`);
    }

    const card = createElement("div", "verb-cell-card pronominal-form-card");
    const button = createElement("button", "verb-form-btn pronominal-form-button");
    button.type = "button";
    button.setAttribute("aria-label", `Play ${tenseLabel}: ${row.full}`);

    const pronoun = createElement("span", "tiny-label", row.pronoun);
    pronoun.lang = "fr";
    const form = createElement("span", "conjugation-main", displayFull ? row.full : row.form || row.full);
    form.lang = "fr";
    button.append(pronoun, form);

    if (row.ipa) button.appendChild(createElement("span", "verb-ipa", row.ipa));
    button.addEventListener("click", () => playFrench(row.speech || row.full, button));
    card.appendChild(button);
    return card;
  }

  function createParadigmMatrix(item, tense) {
    const rows = item.paradigms && item.paradigms[tense.key];
    if (!Array.isArray(rows) || rows.length !== 8) {
      throw new Error(`${item.infinitive} needs eight ${tense.label.toLowerCase()} forms.`);
    }

    const section = createElement("section", "pronominal-tense-section");
    const heading = createElement("div", "verb-subtable-heading pronominal-tense-heading");
    const copy = createElement("div");
    copy.appendChild(createElement("h4", "", tense.label));
    if (tense.key === "passeCompose") {
      copy.appendChild(createElement(
        "p",
        "grammar-note",
        item.agreementMode === "indirect-se"
          ? "The participle is invariant here because se is indirect."
          : "Parentheses show the gender and number endings that depend on the subject or preceding direct object."
      ));
      appendChinese(copy, item.agreementMode === "indirect-se"
        ? "这里的 se 是间接宾语，所以本表中的过去分词不与主语配合。若另有前置直接宾语，需与该宾语配合；见上方对比例句。"
        : "括号中的 (e)、(s) 表示随所指人物性、数变化的词尾。过去分词是否配合仍需结合本词条的宾语结构判断。");
    }
    if (tense.key === "gerondif") {
      copy.appendChild(createElement("p", "grammar-note", "En + reflexive pronoun + present participle. The participle is invariable; the reflexive pronoun follows the subject of the main verb."));
      appendChinese(copy, "副动词结构：en + 反身代词 + 现在分词。现在分词本身不做性数配合；反身代词与主句主语一致，如 en me levant、en nous levant。");
    }
    heading.appendChild(copy);

    const matrix = createElement("div", "verb-matrix pronominal-tense-matrix");
    matrix.setAttribute("role", "table");
    matrix.setAttribute("aria-label", `${item.infinitive}: ${tense.label} conjugation`);

    const header = createElement("div", "verb-pair-header");
    header.setAttribute("role", "row");
    const singular = createElement("div", "", "Singular");
    singular.setAttribute("role", "columnheader");
    const plural = createElement("div", "", "Plural");
    plural.setAttribute("role", "columnheader");
    header.append(singular, plural);
    matrix.appendChild(header);

    MATRIX_PAIRS.forEach(pair => {
      const pairRow = createElement("div", "verb-pair-row");
      pairRow.setAttribute("role", "row");
      pair.forEach(pronoun => {
        const row = rows.find(entry => entry.pronoun === pronoun);
        try {
          const card = createFormCard(row, tense.label, ["subjonctifPresent", "gerondif"].includes(tense.key));
          card.setAttribute("role", "cell");
          pairRow.appendChild(card);
        } catch (error) {
          const failure = createErrorCard(`${pronoun}: ${tense.label}`, error);
          failure.setAttribute("role", "cell");
          pairRow.appendChild(failure);
        }
      });
      matrix.appendChild(pairRow);
    });

    section.append(heading, matrix);
    return section;
  }

  function createExamplesTable(item) {
    const section = createElement("section", "pronominal-examples-section");
    const heading = createElement("div", "verb-subtable-heading");
    const headingCopy = createElement("div");
    headingCopy.append(
      createElement("h4", "", "Examples by tense and mood"),
      createElement("p", "grammar-note", "Imperative is a mood: affirmative commands attach toi / nous / vous after the verb; negative commands put te / nous / vous before it.")
    );
    appendChinese(headingCopy, "命令式表示要求或建议。肯定式把 toi / nous / vous 用连字符接在动词后：Lave-toi !；否定式把 te / nous / vous 放回动词前：Ne te lave pas !。");
    heading.appendChild(headingCopy);

    const table = createElement("div", "amount-comparison-table pronominal-examples-table");
    table.setAttribute("role", "table");
    table.setAttribute("aria-label", `${item.infinitive}: examples by tense, mood, and sentence type`);

    const header = createElement("div", "amount-comparison-header pronominal-examples-header");
    header.setAttribute("role", "row");
    ["Tense / mood", "Statement / affirmative", "Negative", "Question / usage note"].forEach(label => {
      const cell = createElement("div", "", label);
      cell.setAttribute("role", "columnheader");
      header.appendChild(cell);
    });
    table.appendChild(header);

    EXAMPLE_ROWS.forEach(rowDefinition => {
      const examples = item.examples && item.examples[rowDefinition.key];
      if (!examples) {
        throw new Error(`${item.infinitive} is missing its ${rowDefinition.label} examples.`);
      }

      const row = createElement("div", "amount-comparison-card pronominal-examples-row");
      row.setAttribute("role", "row");
      const tenseCell = createElement("div", "pronominal-tense-label", rowDefinition.label);
      tenseCell.setAttribute("role", "rowheader");
      row.appendChild(tenseCell);

      ["statement", "negative", "question"].forEach(kind => {
        const cell = createElement("div", "pronominal-example-cell");
        cell.setAttribute("role", "cell");
        if (rowDefinition.isImperative && kind === "question") {
          cell.classList.add("pronominal-imperative-note");
          cell.append(
            createElement("span", "tiny-label", "usage note"),
            createElement("p", "grammar-note", examples.note || "Imperative gives a command, so it does not have a question form.")
          );
          appendChinese(cell, "命令式没有疑问句形式。肯定：动词 + -toi / -nous / -vous；否定：ne + 反身代词 + 动词 + pas。元音前注意省音：Ne t’amuse pas…");
          row.appendChild(cell);
          return;
        }
        try {
          const label = rowDefinition.isImperative && kind === "statement" ? "affirmative" : kind;
          cell.appendChild(createAudioSentence(examples[kind], label));
        } catch (error) {
          cell.appendChild(createErrorCard(`${rowDefinition.label}: ${kind}`, error));
        }
        row.appendChild(cell);
      });
      table.appendChild(row);
    });

    section.append(heading, table);
    return section;
  }

  function createMetadata(item, data) {
    const metadata = createElement("div", "summary-chips pronominal-metadata");
    const type = data.types.find(entry => entry.key === item.type);
    const agreement = data.agreementModes[item.agreementMode];
    const lexicalStatus = data.lexicalStatuses[item.lexicalStatus];
    const values = [
      { label: "Semantic type · 语义类型", value: type ? `${type.zh} · ${type.title}` : item.type },
      { label: "Agreement mode · 配合规则", value: agreement ? agreement.title : item.agreementMode },
      {
        label: "Lexical status · 词汇状态",
        value: lexicalStatus ? lexicalStatus.title : item.lexicalStatus,
        detail: lexicalStatus ? lexicalStatus.explanation : "",
        detailZh: lexicalStatus ? lexicalStatus.explanationZh : ""
      }
    ];

    if (item.secondaryTypes && item.secondaryTypes.length) {
      const secondaryLabels = item.secondaryTypes.map(key => {
        const secondary = data.types.find(entry => entry.key === key);
        return secondary ? secondary.title : key;
      });
      values.splice(1, 0, {
        label: "Also used as",
        value: secondaryLabels.join(" / ")
      });
    }

    values.forEach(entry => {
      const badge = createElement("div", "summary-chip pronominal-badge");
      badge.append(
        createElement("strong", "tiny-label", entry.label),
        createElement("span", "", entry.value)
      );
      if (entry.detail) badge.appendChild(createElement("span", "translation", entry.detail));
      appendChinese(badge, entry.detailZh);
      metadata.appendChild(badge);
    });
    return metadata;
  }

  function appendItemContrasts(body, item, data) {
    if (!item.contrastIds || !item.contrastIds.length) return;
    const wrapper = createElement("div", "pronominal-card-contrasts");
    item.contrastIds.forEach(id => {
      const contrast = data.agreementContrasts.find(entry => entry.id === id);
      if (!contrast) {
        wrapper.appendChild(createErrorCard(
          `${item.infinitive}: agreement contrast`,
          new Error(`Contrast ${id} is missing.`)
        ));
        return;
      }
      wrapper.appendChild(createContrastCard(contrast, true));
    });
    body.appendChild(wrapper);
  }

  function appendPronunciationHighlights(body, item) {
    if (!item.pronunciationHighlights || !item.pronunciationHighlights.length) return;

    const highlights = createElement(
      "div",
      "verb-form-highlights pronominal-pronunciation-highlights"
    );
    item.pronunciationHighlights.forEach(highlight => {
      const callout = createElement("div", "verb-form-highlight");
      const explanation = createElement("span");
      explanation.innerHTML = highlight;
      callout.append(
        createElement("span", "tiny-label", "Spelling / pronunciation watch"),
        explanation
      );
      highlights.appendChild(callout);
    });
    body.appendChild(highlights);
  }

  function createVerbCard(item, data) {
    if (item.error) throw new Error(item.error);
    if (!item.infinitive || !item.meaning || !item.agreementExplanation) {
      throw new Error("Required card metadata is incomplete.");
    }

    const card = createElement("details", "study-collapse-card pronominal-verb-card");
    card.id = `pronominal-verb-${slugify(item.id || item.infinitive)}`;
    card.dataset.pronominalType = item.type;

    const summary = createElement("summary", "study-collapse-summary pronominal-verb-summary");
    const title = createElement("span", "pronominal-verb-title");
    const french = createElement("strong", "french-line", item.infinitive);
    french.lang = "fr";
    title.appendChild(french);
    if (item.ipa) title.appendChild(createElement("span", "verb-ipa", ` ${item.ipa}`));
    title.appendChild(createElement("span", "translation", ` · ${item.meaning}`));
    if (item.meaningZh) {
      const chinese = createElement("span", "translation", ` · ${item.meaningZh}`);
      chinese.lang = "zh-Hans";
      title.appendChild(chinese);
    }
    summary.appendChild(title);

    const body = createElement("div", "study-collapse-body pronominal-verb-body");
    body.appendChild(createMetadata(item, data));
    appendPronunciationHighlights(body, item);

    const agreement = createElement("div", "grammar-note pronominal-agreement-callout");
    agreement.append(
      createElement("strong", "", item.agreementTitle),
      createElement("p", "", item.agreementExplanation)
    );
    appendChinese(agreement, item.agreementExplanationZh);
    body.appendChild(agreement);

    if (item.specialNote || item.specialNoteZh) {
      const note = createElement("div", "grammar-note pronominal-special-note");
      note.append(
        createElement("strong", "", "Usage nuance"),
        createElement("p", "", item.specialNote)
      );
      appendChinese(note, item.specialNoteZh);
      body.appendChild(note);
    }

    appendItemContrasts(body, item, data);
    const prepositionUsage = FR.renderers.verbPrepositions.createSection(item.id);
    if (prepositionUsage) body.appendChild(prepositionUsage);
    TENSES.forEach(tense => body.appendChild(createParadigmMatrix(item, tense)));
    const gerondifSection = createParadigmMatrix(item, { key: "gerondif", label: "Gérondif · 副动词" });
    gerondifSection.classList.add("pronominal-gerondif-section");
    gerondifSection.appendChild(createAudioSentence(item.examples.gerondif.statement, "in context"));
    body.appendChild(gerondifSection);
    body.appendChild(createExamplesTable(item));
    card.append(summary, body);
    return card;
  }

  function createFailedVerbCard(item, error) {
    const card = createElement("details", "study-collapse-card pronominal-verb-card pronominal-verb-error");
    card.id = `pronominal-verb-${slugify(item.id || item.infinitive || "unknown")}`;
    const summary = createElement(
      "summary",
      "study-collapse-summary pronominal-verb-summary",
      item.infinitive || item.id || "Unavailable verb"
    );
    const body = createElement("div", "study-collapse-body");
    body.appendChild(createErrorCard(`${item.infinitive || item.id} failed to render`, error));
    card.append(summary, body);
    return card;
  }

  function renderVerbStack(target, data) {
    target.replaceChildren();
    target.classList.add("verb-group-stack", "pronominal-verb-stack");
    const cards = new Map();
    const errors = [];
    let isFirstCard = true;

    data.typeOrder.forEach((typeKey, typeIndex) => {
      const definition = data.types.find(type => type.key === typeKey);
      const group = createElement("section", "category-panel verb-group pronominal-type-group");
      group.id = `pronominal-type-${slugify(typeKey)}`;

      const header = createElement("div", "verb-group-header");
      const intro = createElement("div");
      intro.append(
        createElement("h3", "", definition ? definition.title : typeKey),
        createElement("p", "", definition ? definition.description : "")
      );
      appendChinese(intro, definition?.descriptionZh);
      header.appendChild(intro);

      const content = createElement("div", "verb-group-content");
      const typeItems = data.items.filter(item => item.type === typeKey);
      if (!typeItems.length) {
        content.appendChild(createErrorCard(
          `${definition ? definition.title : typeKey} has no verbs`,
          new Error("At least one card is required for this semantic type.")
        ));
      }

      typeItems.forEach(item => {
        let card;
        try {
          card = createVerbCard(item, data);
        } catch (error) {
          errors.push({ id: item.id, error });
          card = createFailedVerbCard(item, error);
          global.console.error("Pronominal verb card failed to render.", item, error);
        }
        if (isFirstCard) {
          card.open = true;
          isFirstCard = false;
        }
        cards.set(item.id, card);
        content.appendChild(card);
      });

      group.append(header, content);
      group.dataset.typeIndex = String(typeIndex);
      target.appendChild(group);
    });

    return { cards, errors };
  }

  function getVerbCards(stack) {
    if (!stack || typeof stack.querySelectorAll !== "function") return [];
    return Array.from(stack.querySelectorAll("details.pronominal-verb-card"));
  }

  function expandAll(stack) {
    getVerbCards(stack).forEach(card => { card.open = true; });
  }

  function collapseAll(stack) {
    getVerbCards(stack).forEach(card => { card.open = false; });
  }

  function createIndexControls(stack) {
    const controls = createElement("div", "study-index-controls");
    const expand = createElement("button", "study-index-control", "Expand all");
    expand.type = "button";
    expand.addEventListener("click", () => expandAll(stack));

    const collapse = createElement("button", "study-index-control", "Collapse all");
    collapse.type = "button";
    collapse.addEventListener("click", () => collapseAll(stack));
    controls.append(expand, collapse);
    return controls;
  }

  function focusVerbCard(item, stack) {
    const selector = `#pronominal-verb-${slugify(item.id || item.infinitive)}`;
    const card = stack && stack.querySelector(selector);
    if (!card) {
      global.console.warn(`Cannot find the pronominal card ${selector}.`);
      return;
    }

    card.open = true;
    const summary = card.querySelector("summary");
    FR.utils.jumpToVerb(card, summary);
  }

  function renderIndex(target, data, stack) {
    target.replaceChildren();
    target.classList.add("pronominal-verb-index");
    target.setAttribute("aria-label", "Pronominal verb index");

    const targetIsGroupContainer = target.classList.contains("verb-index-groups");
    const body = targetIsGroupContainer
      ? target
      : createElement("div", "verb-index-groups");
    body.appendChild(createIndexControls(stack));

    data.typeOrder.forEach(typeKey => {
      const definition = data.types.find(type => type.key === typeKey);
      const group = createElement("div", "verb-index-group");
      group.appendChild(createElement(
        "div",
        "verb-index-group-title",
        definition ? `${definition.zh} · ${definition.title}` : typeKey
      ));

      const links = createElement("div", "verb-index-links");
      data.items.filter(item => item.type === typeKey).forEach(item => {
        const button = createElement("button", "verb-index-link", item.infinitive);
        button.type = "button";
        button.setAttribute("aria-controls", `pronominal-verb-${slugify(item.id || item.infinitive)}`);
        button.addEventListener("click", () => focusVerbCard(item, stack));
        links.appendChild(button);
      });
      group.appendChild(links);
      body.appendChild(group);
    });

    FR.utils.addVerbIndexSearch(body, "Pronominal Verbs");
    if (!targetIsGroupContainer) {
      target.classList.add("verb-index");
      target.append(
        createElement("div", "verb-index-title", "Pronominal verb index"),
        body
      );
    }
  }

  function findTarget(root, id) {
    if (!root) return null;
    if (root.id === id) return root;
    if (typeof root.getElementById === "function") return root.getElementById(id);
    if (typeof root.querySelector === "function") return root.querySelector(`#${id}`);
    return null;
  }

  function renderSafely(target, label, callback) {
    if (!target) return { ok: false, reason: "missing-target" };
    try {
      callback();
      return { ok: true };
    } catch (error) {
      target.replaceChildren(createErrorCard(`${label} failed to render`, error));
      global.console.error(`${label} failed to render.`, error);
      return { ok: false, reason: "render-error", error };
    }
  }

  function render(root) {
    const scope = root || global.document;
    const data = getData();
    const targets = {
      overview: findTarget(scope, TARGET_IDS.overview),
      agreement: findTarget(scope, TARGET_IDS.agreement),
      index: findTarget(scope, TARGET_IDS.index),
      stack: findTarget(scope, TARGET_IDS.stack)
    };
    const missingTargets = Object.entries(targets)
      .filter(([, target]) => !target)
      .map(([key]) => `#${TARGET_IDS[key]}`);

    if (!data) {
      const error = new Error("FR.data.pronominalVerbs is not available.");
      Object.values(targets).filter(Boolean).forEach(target => {
        target.replaceChildren(createErrorCard("Pronominal verbs failed to initialize", error));
      });
      global.console.error("Pronominal verb renderer could not find its data.", error);
      return { rendered: false, cards: 0, errors: [error], missingTargets };
    }

    const results = {};
    results.overview = renderSafely(targets.overview, "Pronominal overview", () => {
      renderOverview(targets.overview, data);
    });
    results.agreement = renderSafely(targets.agreement, "Pronominal agreement guide", () => {
      renderAgreement(targets.agreement, data);
    });

    let stackResult = { cards: new Map(), errors: [] };
    results.stack = renderSafely(targets.stack, "Pronominal verb cards", () => {
      stackResult = renderVerbStack(targets.stack, data);
    });
    results.index = renderSafely(targets.index, "Pronominal verb index", () => {
      renderIndex(targets.index, data, targets.stack);
    });

    const sectionErrors = Object.values(results)
      .filter(result => result.error)
      .map(result => result.error);
    const cardErrors = stackResult.errors.map(entry => entry.error);
    return {
      rendered: missingTargets.length === 0 && sectionErrors.length === 0,
      cards: stackResult.cards.size,
      errors: [...sectionErrors, ...cardErrors],
      missingTargets,
      sections: results
    };
  }

  FR.renderers.pronominalVerbs = {
    targetIds: TARGET_IDS,
    render,
    renderAll: render,
    renderOverview,
    renderAgreement,
    renderIndex,
    renderVerbStack,
    expandAll,
    collapseAll
  };
})(window);
