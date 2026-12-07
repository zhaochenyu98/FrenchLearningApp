const assert = require("node:assert/strict");
const vm = require("node:vm");
const { loadData } = require("./load-data");
const context = loadData();
const { search, data } = context.window.FR;
const entries = [
  { id: "etre", title: "Être · Present", category: "Verbs & Tenses", text: "je suis nous sommes", destination: { tab: "verbs" } },
  { id: "habiller", title: "s’habiller · Futur simple", category: "Verbs & Tenses", text: "nous nous habillerons", destination: { tab: "verbs" } },
  { id: "relative-time", title: "Relative time", category: "Time", text: search.plainText(vm.runInContext("relativeTimeWords", context)), destination: { tab: "calendar" } },
  { id: "time-clauses", title: "Connecting clauses", category: "Time", text: search.plainText(vm.runInContext("timeClauseMarkers", context)), destination: { tab: "calendar" } },
  { id: "time-schedules", title: "Duration and schedules", category: "Time", text: search.plainText(vm.runInContext("timeScheduleWords", context)), destination: { tab: "calendar" } },
  { id: "articles", title: "Partitive articles", category: "Determiners", text: search.plainText(data.searchSections["determiners:partitives"]), destination: { tab: "determiners" } }
];
const query = search.createIndex(entries);
assert.equal(query("etre").results[0].id, "etre");
assert.equal(query("  ÊTRE   present ").results[0].id, "etre");
assert.equal(query("s'habiller futur").results[0].id, "habiller");
assert.equal(query("habillerons").results[0].id, "habiller");
assert.equal(query("depuis").results[0].id, "time-schedules");
assert.equal(query("后天").results[0].id, "relative-time");
assert.equal(query("au moment ou").results[0].id, "time-clauses");
assert.equal(query("just as").results[0].id, "time-clauses");
assert.equal(query("negation").results[0].id, "articles");
assert.equal(query(" ").total, 0);
assert.equal(query("zzzznomatch").total, 0);
assert.equal(query("futur nonexistent").total, 0);
assert.equal(query("Verbs", 1).results.length, 1);
assert.equal(query("Verbs", 1).total, 2);
assert.equal(search.normalize("CŒUR, aujourd’hui"), "coeur aujourdhui");
assert.equal(search.plainText({ note: "<strong>depuis</strong>", examples: ["hier"] }).trim(), "depuis hier");

const opinionQuery = search.createIndex([
  { id: "schedule", title: "Changing schedules", text: "Pour modifier les deux horaires." },
  { id: "opinions", title: "Expressing personal opinions", text: data.searchSections["pronouns:opinions"] }
]);
assert.equal(opinionQuery("pour eux").results[0].id, "opinions");
assert.equal(opinionQuery("d'apres moi").results[0].id, "opinions");

console.log("Search tests passed: real data loading, accents, apostrophes, forms, concepts, ranking, limits, and empty results.");
