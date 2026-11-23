(function initializeSimpleTenseRenderers(global) {
  "use strict";

  const FR = global.FR = global.FR || {};
  FR.renderers = FR.renderers || {};

  function createRenderer(key, slug, tenseTitle, exampleTypes) {
    const tenseLabel = tenseTitle.toLocaleLowerCase("fr");

    const EXAMPLE_TYPES = Object.freeze(exampleTypes || [
      Object.freeze({ key: "statement", label: "Statement" }),
      Object.freeze({ key: "negative", label: "Negative" }),
      Object.freeze({ key: "question", label: "Question" })
    ]);

    function errorMessage(error) {
      return error && error.message ? error.message : String(error);
    }

    function createErrorCard(title, error) {
      const card = document.createElement("div");
      card.className = "inline-error-card";
      card.setAttribute("role", "alert");

      const heading = document.createElement("strong");
      heading.textContent = title;
      const message = document.createElement("span");
      message.textContent = errorMessage(error);
      card.append(heading, message);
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

    function requiredText(value, label) {
      const text = typeof value === "string" ? value.trim() : "";
      if (!text) throw new Error(`${label} is missing.`);
      return text;
    }

    function normalizeSentence(value) {
      return String(value || "")
        .toLocaleLowerCase("fr")
        .replace(/[’]/g, "'")
        .replace(/[.!?…,:;]+$/g, "")
        .replace(/\s+/g, " ")
        .trim();
    }

    function reportAudioError(button, error) {
      button.classList.add("audio-error");
      button.setAttribute("aria-label", "French audio is currently unavailable");
      if (error) console.error(`${tenseTitle} audio failed`, error);
    }

    function playForm(text, button) {
      if (typeof global.speakSequence !== "function") {
        console.warn(`Global speakSequence is not available for ${tenseLabel} audio.`);
        reportAudioError(button);
        return;
      }
      try {
        global.speakSequence([{ text }], button);
      } catch (error) {
        reportAudioError(button, error);
      }
    }

    function createFormCard(row) {
      if (!row || typeof row !== "object") throw new Error("Conjugation row is malformed.");

      const pronoun = requiredText(row.pronoun, "Pronoun");
      const full = requiredText(row.full, `${pronoun} conjugation`);
      const ipaText = requiredText(row.ipa, `${pronoun} IPA`);
      const card = document.createElement("div");
      card.className = "verb-cell-card";
      card.setAttribute("role", "cell");

      const button = document.createElement("button");
      button.className = "verb-form-btn";
      button.type = "button";
      button.setAttribute("aria-label", `Play French conjugation: ${full}. IPA: ${ipaText}`);

      const label = document.createElement("div");
      label.className = "tiny-label";
      label.textContent = pronoun;
      const form = document.createElement("div");
      form.className = "conjugation-main";
      form.lang = "fr";
      form.textContent = full;
      const ipa = document.createElement("div");
      ipa.className = "verb-ipa";
      ipa.setAttribute("aria-label", `IPA pronunciation: ${ipaText}`);
      ipa.textContent = ipaText;

      button.append(label, form, ipa);
      button.addEventListener("click", () => playForm(row.speech || full, button));
      card.appendChild(button);
      return card;
    }

    function createPlaceholder(pronoun) {
      const placeholder = document.createElement("div");
      placeholder.className = "verb-cell-placeholder";
      placeholder.setAttribute("role", "cell");
      const label = document.createElement("span");
      label.className = "tiny-label";
      label.textContent = pronoun;
      const message = document.createElement("span");
      message.textContent = "Not used for this verb";
      placeholder.append(label, message);
      return placeholder;
    }

    function createSingleFormMatrix(item) {
      const matrix = document.createElement("div");
      matrix.className = "verb-matrix";
      matrix.setAttribute("role", "table");
      matrix.setAttribute("aria-label", `${item.label}: ${tenseLabel} conjugation`);

      const column = document.createElement("div");
      column.className = "verb-extra-column";
      const title = document.createElement("div");
      title.className = "verb-column-title";
      title.textContent = item.singleFormLabel || "Fixed impersonal form";
      column.append(title, createFormCard(item.rows[0]));
      matrix.appendChild(column);
      return matrix;
    }

    function createMatrix(item, data) {
      if (item.rows.length === 1) {
        return createSingleFormMatrix(item);
      }

      const pairs = Array.isArray(data.alignedPairs) ? data.alignedPairs : [];
      const matrix = document.createElement("div");
      matrix.className = "verb-matrix";
      matrix.setAttribute("role", "table");
      matrix.setAttribute("aria-label", `${item.label}: ${tenseLabel} conjugations`);

      const header = document.createElement("div");
      header.className = "verb-pair-header";
      header.setAttribute("role", "row");
      ["Singular", "Plural"].forEach(text => {
        const cell = document.createElement("div");
        cell.textContent = text;
        cell.setAttribute("role", "columnheader");
        header.appendChild(cell);
      });
      matrix.appendChild(header);

      pairs.forEach(pair => {
        const pairRow = document.createElement("div");
        pairRow.className = "verb-pair-row";
        pairRow.setAttribute("role", "row");
        pair.forEach(pronoun => {
          const row = item.rows.find(entry => entry && entry.pronoun === pronoun);
          if (!row) {
            pairRow.appendChild(createPlaceholder(pronoun));
            return;
          }
          try {
            pairRow.appendChild(createFormCard(row));
          } catch (error) {
            const failure = createErrorCard(`${pronoun} conjugation failed`, error);
            failure.setAttribute("role", "cell");
            pairRow.appendChild(failure);
          }
        });
        matrix.appendChild(pairRow);
      });

      [
        { pronoun: "on", title: "On: spoken French" },
        { pronoun: "ça", title: "Ça: impersonal expression" }
      ].forEach(extra => {
        const row = item.rows.find(entry => entry && entry.pronoun === extra.pronoun);
        if (!row) return;
        const column = document.createElement("div");
        column.className = "verb-extra-column";
        const title = document.createElement("div");
        title.className = "verb-column-title";
        title.textContent = extra.title;
        column.append(title, createFormCard(row));
        matrix.appendChild(column);
      });
      return matrix;
    }

    function validateExample(sentence, type, item) {
      if (!sentence || typeof sentence !== "object") {
        throw new Error(`${type.label} example is malformed.`);
      }
      const fr = requiredText(sentence.fr, `${type.label} French sentence`);
      const en = requiredText(sentence.en, `${type.label} English translation`);
      if (type.key === "question") {
        if (!/[?？]\s*$/.test(fr)) throw new Error("Question example must end with a question mark.");
        const statement = item.examples && item.examples.statement;
        if (statement && normalizeSentence(statement.fr) === normalizeSentence(fr)) {
          throw new Error("Question example must use a genuine question structure.");
        }
      }
      return { fr, en, speech: sentence.speech || fr };
    }

    function createExampleButton(sentence, type, item) {
      const example = validateExample(sentence, type, item);
      const button = document.createElement("button");
      button.className = "verb-example-btn";
      button.type = "button";
      button.setAttribute("aria-label", `Play ${type.label.toLowerCase()} ${tenseLabel} example: ${example.fr}. English: ${example.en}`);

      const label = document.createElement("div");
      label.className = "tiny-label";
      label.textContent = type.label;
      const french = document.createElement("div");
      french.className = "verb-example-line french-line";
      french.lang = "fr";
      french.textContent = example.fr;
      const translation = document.createElement("div");
      translation.className = "translation";
      translation.lang = "en";
      translation.textContent = example.en;
      button.append(label, french, translation);
      button.addEventListener("click", () => playForm(example.speech, button));
      return button;
    }

    function createExamplesSection(item, panelId) {
      const section = document.createElement("details");
      const heading = document.createElement("summary");
      heading.className = "verb-subtable-heading";
      section.className = "verb-examples-disclosure";
      const title = document.createElement("h4");
      title.id = `${panelId}-examples-title`;
      title.textContent = `${tenseTitle} examples`;
      heading.appendChild(title);
      section.setAttribute("aria-labelledby", title.id);

      const list = document.createElement("div");
      list.className = "verb-example-list";
      list.setAttribute("role", "list");
      EXAMPLE_TYPES.forEach(type => {
        const listItem = document.createElement("div");
        listItem.setAttribute("role", "listitem");
        try {
          listItem.appendChild(createExampleButton(item.examples && item.examples[type.key], type, item));
        } catch (error) {
          listItem.appendChild(createErrorCard(`${item.label}: ${type.label} example failed`, error));
        }
        list.appendChild(listItem);
      });
      section.append(heading, list);
      return section;
    }

    function createRuleCallouts(rules) {
      const wrapper = document.createElement("div");
      wrapper.className = "summary-chips";
      rules.forEach(rule => {
        const card = document.createElement("div");
        card.className = "summary-chip";
        const title = document.createElement("strong");
        title.textContent = rule.title;
        const note = document.createElement("span");
        note.textContent = rule.note;
        card.append(title, note);
        FR.utils.appendChineseNote(card, rule.noteZh);
        wrapper.appendChild(card);
      });
      return wrapper;
    }

    function createVerbCard(item, data) {
      if (!item || typeof item !== "object") throw new Error(`${tenseTitle} item is malformed.`);
      if (item.error) throw item.error;
      if (!item.formula || !Array.isArray(item.rows) || !item.rows.length) {
        throw new Error(`${item.label} has no derived ${tenseLabel} paradigm.`);
      }

      const panel = document.createElement("div");
      panel.className = "panel verb-panel";
      panel.id = `${slug}-${slugify(item.key)}`;
      panel.tabIndex = -1;

      const header = document.createElement("div");
      header.className = "verb-panel-header";
      const title = document.createElement("h3");
      title.textContent = item.title || item.label;
      header.appendChild(title);

      const formula = document.createElement("div");
      formula.className = "grammar-note";
      const formulaLabel = document.createElement("strong");
      formulaLabel.textContent = "Build it: ";
      formula.append(formulaLabel, item.formula.text);

      panel.append(header, formula, createMatrix(item, data));
      if (Array.isArray(item.specialRules) && item.specialRules.length) {
        panel.appendChild(createRuleCallouts(item.specialRules));
      }
      panel.appendChild(createExamplesSection(item, panel.id));
      return panel;
    }

    function setGroupCollapsed(group, collapsed) {
      if (!collapsed) FR.utils.ensureRendered(group);
      const toggle = group.querySelector(".verb-group-toggle");
      group.classList.toggle("collapsed", collapsed);
      if (!toggle) return;
      toggle.setAttribute("aria-expanded", String(!collapsed));
      toggle.textContent = collapsed ? "Expand" : "Collapse";
    }

    function createGroup(groupData, data, cardTargets, groupIndex, errors) {
      const group = document.createElement("section");
      group.className = "category-panel verb-group";
      group.id = `${slug}-group-${slugify(groupData.key)}`;
      group.dataset[`${key}Group`] = groupData.key;

      const header = document.createElement("div");
      header.className = "verb-group-header";
      const intro = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = groupData.title;
      const description = document.createElement("p");
      description.innerHTML = groupData.descriptionHtml || "";
      intro.append(title, description);

      const toggle = document.createElement("button");
      toggle.className = "verb-group-toggle";
      toggle.type = "button";
      toggle.addEventListener("click", () => setGroupCollapsed(group, !group.classList.contains("collapsed")));
      header.append(intro, toggle);

      const content = document.createElement("div");
      content.className = "verb-group-content";
      // Index entries keep these targets even before their cards exist.
      groupData.items.forEach(item => cardTargets.set(item.key, { card: null, group }));
      FR.utils.deferRender(group, () => {
        groupData.items.forEach(item => {
          try {
            const card = createVerbCard(item, data);
            cardTargets.get(item.key).card = card;
            content.appendChild(card);
          } catch (error) {
            errors.push({ key: item.key, error });
            const failure = createErrorCard(`${item.label || item.key} failed to render`, error);
            failure.id = `${slug}-${slugify(item.key)}`;
            failure.tabIndex = -1;
            cardTargets.get(item.key).card = failure;
            content.appendChild(failure);
            console.error(`${tenseTitle} card failed to render`, item, error);
          }
        });
      });

      group.append(header, content);
      setGroupCollapsed(group, groupIndex > 0);
      return group;
    }

    function renderSpecialRules(container, data) {
      container.replaceChildren(createRuleCallouts(Object.values(data.ruleCatalog)));
    }

    function renderGroups(container, data) {
      container.replaceChildren();
      container.classList.add("verb-group-stack");
      const cardTargets = new Map();
      const errors = [];

      if (data.errors.length) {
        data.errors.forEach(entry => {
          const error = entry.error || entry;
          errors.push({ key: entry.key || "initialization", error });
          container.appendChild(createErrorCard(`${entry.label || tenseTitle} failed to load`, error));
        });
      }
      if (!data.groups.length) {
        return { cardTargets, errors };
      }

      data.groups.forEach((group, index) => {
        try {
          container.appendChild(createGroup(group, data, cardTargets, index, errors));
        } catch (error) {
          errors.push({ key: group.key, error });
          container.appendChild(createErrorCard(`${group.title} failed to render`, error));
          console.error(`${tenseTitle} group failed to render`, group, error);
        }
      });
      return { cardTargets, errors };
    }

    function createIndexControls(groups) {
      const controls = document.createElement("div");
      controls.className = "study-index-controls";
      const expand = document.createElement("button");
      expand.className = "study-index-control";
      expand.type = "button";
      expand.textContent = "Expand all";
      expand.addEventListener("click", () => groups.forEach(group => setGroupCollapsed(group, false)));
      const collapse = document.createElement("button");
      collapse.className = "study-index-control";
      collapse.type = "button";
      collapse.textContent = "Collapse all";
      collapse.addEventListener("click", () => groups.forEach(group => setGroupCollapsed(group, true)));
      controls.append(expand, collapse);
      return controls;
    }

    function renderIndex(container, data, cardTargets) {
      container.replaceChildren();
      container.classList.add("verb-index-groups");
      container.setAttribute("aria-label", `${tenseTitle} index`);
      const groups = Array.from(new Set(Array.from(cardTargets.values()).map(target => target.group)));
      container.appendChild(createIndexControls(groups));

      data.groups.forEach(groupData => {
        const block = document.createElement("div");
        block.className = "verb-index-group";
        const title = document.createElement("div");
        title.className = "verb-index-group-title";
        title.textContent = groupData.indexTitle;
        const links = document.createElement("div");
        links.className = "verb-index-links";
        groupData.items.forEach(item => {
          const target = cardTargets.get(item.key);
          if (!target) return;
          const button = document.createElement("button");
          button.className = "verb-index-link";
          button.type = "button";
          button.textContent = item.label;
          button.addEventListener("click", () => {
            setGroupCollapsed(target.group, false);
            FR.utils.jumpToVerb(target.card);
          });
          links.appendChild(button);
        });
        block.append(title, links);
        container.appendChild(block);
      });
      FR.utils.addVerbIndexSearch(container, tenseTitle);
    }

    function render() {
      const data = FR.data && FR.data[key];
      const specialRules = document.getElementById(`${key}SpecialRules`);
      const index = document.getElementById(`${key}Index`);
      const groupStack = document.getElementById(`${key}GroupStack`);
      const missingTargets = [];
      const errors = [];

      if (!specialRules) missingTargets.push(`#${key}SpecialRules`);
      if (!index) missingTargets.push(`#${key}Index`);
      if (!groupStack) missingTargets.push(`#${key}GroupStack`);
      if (!data) {
        const error = new Error(`FR.data.${key} is not available.`);
        [specialRules, index, groupStack].filter(Boolean).forEach(container => {
          container.replaceChildren(createErrorCard(`${tenseTitle} failed to initialize`, error));
        });
        console.error(`${tenseTitle} renderer could not find its data`, error);
        return { rendered: false, cards: 0, errors: [error], missingTargets };
      }

      try {
        if (specialRules) renderSpecialRules(specialRules, data);
      } catch (error) {
        errors.push(error);
        if (specialRules) specialRules.replaceChildren(createErrorCard("Special rules failed to render", error));
        console.error(`${tenseTitle} rules failed to render`, error);
      }

      let groupResult = { cardTargets: new Map(), errors: [] };
      try {
        if (groupStack) groupResult = renderGroups(groupStack, data);
      } catch (error) {
        errors.push(error);
        if (groupStack) groupStack.replaceChildren(createErrorCard(`${tenseTitle} groups failed to render`, error));
        console.error(`${tenseTitle} groups failed to render`, error);
      }
      errors.push(...groupResult.errors.map(entry => entry.error));

      try {
        if (index) renderIndex(index, data, groupResult.cardTargets);
      } catch (error) {
        errors.push(error);
        if (index) index.replaceChildren(createErrorCard(`${tenseTitle} index failed to render`, error));
        console.error(`${tenseTitle} index failed to render`, error);
      }

      return {
        rendered: Boolean(specialRules && index && groupStack),
        cards: groupResult.cardTargets.size,
        errors,
        missingTargets
      };
    }

    return { render, renderSpecialRules, renderIndex, renderGroups };
  }

  FR.renderers.futurSimple = createRenderer("futurSimple", "futur-simple", "Futur simple");
  FR.renderers.conditionnelPresent = createRenderer("conditionnelPresent", "conditionnel-present", "Conditionnel présent");
  FR.renderers.subjonctifPresent = createRenderer("subjonctifPresent", "subjonctif-present", "Subjonctif présent");
  FR.renderers.gerondif = createRenderer("gerondif", "gerondif", "Gérondif", [
    Object.freeze({ key: "statement", label: "In context" })
  ]);
})(window);
