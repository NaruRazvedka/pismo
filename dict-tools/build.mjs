// node dict-tools/build.mjs <folder with OpenRussian's four CSV files> [report]   Writes app/dict.txt, the dictionary behind the Phrasebook search.
// One word per line, most common first: word | English | kind | partner | forms | forms that start differently
// A form is stored as a base-36 count of letters shared with the word, then the rest: книга, 4у = книгу.
import fs from "fs"; import vm from "vm";
const [dir, report] = process.argv.slice(2), root = new URL("../", import.meta.url);
const LOOK = { K:"К", k:"к", o:"о", O:"О", p:"р", P:"Р", c:"с", C:"С", a:"а", A:"А", e:"е", E:"Е", x:"х", X:"Х", y:"у", M:"М", H:"Н", T:"Т", B:"В" }; // Latin letters typed for Cyrillic ones
const tidy = s => { s = s.normalize("NFC").replace(/ѝ/g, "и'").replace(/\*/g, "").trim(); if (/[а-яё]/i.test(s)) s = s.replace(/[A-Za-z]/g, c => LOOK[c] || c);
  return s.split(/([ -])/).map(w => (w.match(/[аеёиоуыэюя]/gi) || []).length < 2 || /ё/i.test(w) ? w.replace(/'/g, "") : w).join(""); };
const word = /^[а-яё][а-яё'-]*(?: [а-яё'-]+)*$/i, plain = s => s.replace(/'/g, "");
const english = s => { const t = [...new Set(s.replace(/[<>&"`|]/g, "").replace(/genetive/g, "genitive").replace(/[\u0370-\u03ff\u0590-\u0dff\u3040-\u9fff\uac00-\ud7af]+/g, "").split(/\s*;\s*/).map(x => x.replace(/\s+/g, " ").replace(/^[, ]+|[, ]+$/g, "")).filter(x => x && !/[ığşİ]/.test(x)))].join("; "); return t.length < 160 ? t : t.slice(0, 160).replace(/[,;][^,;]*$/, ""); };
// A missing gender is clear from the last letter, except after a soft sign or for people in -а.
const gender = r => r.gender || (r.animate === "1" ? "" : /[бвгджзйклмнпрстфхцчшщ]$/.test(r.bare) ? "m" : /(?<!м)[ая]$/.test(r.bare) ? "f" : /[оеё]$/.test(r.bare) ? "n" : "");
const read = f => { const [h, ...rows] = fs.readFileSync(`${dir}/${f}.csv`, "utf8").replace(/\r/g, "").split("\n").filter(Boolean).map(l => l.split("\t")); return rows.map((r, n) => ({ n, ...Object.fromEntries(h.map((k, i) => [k, r[i] || ""])) })); };
const CASE = ["nom", "gen", "dat", "acc", "inst", "prep"];
// Each kind keeps its forms in a fixed order; dictionary.js reads them back in the same order.
const TAKE = {
  nouns: r => [...CASE.map(c => r["sg_" + c]), ...CASE.map(c => r["pl_" + c])],
  verbs: r => [r.presfut_sg1, r.presfut_sg2, r.presfut_sg3, r.presfut_pl1, r.presfut_pl2, r.presfut_pl3, r.past_m, r.past_f, r.past_n, r.past_pl, r.imperative_sg, r.imperative_pl],
  adjectives: r => [r.decl_m_gen, r.decl_m_dat, r.decl_m_inst, r.decl_m_prep, r.decl_f_nom, r.decl_f_gen, r.decl_f_acc, r.decl_n_nom, r.decl_pl_nom, r.decl_pl_gen, r.decl_pl_inst, r.short_m, r.short_f, r.short_n, r.short_pl, r.comparative],
  others: () => [],
};
const KIND = { nouns: r => "n" + gender(r) + (r.animate === "1" ? "a" : "") + (r.indeclinable === "1" ? "0" : "") + (r.sg_only === "1" ? "s" : "") + (r.pl_only === "1" ? "p" : ""), verbs: r => "v" + (r.aspect[0] || ""), adjectives: () => "a", others: () => "" };
const WEIGHT = { nouns:1, verbs:2, adjectives:2.2, others:3 }; // each list is sorted by how common its words are, but the lists differ in length
// Known faults in the source, found by comparing it with the course (run with "report").
const FIX = JSON.parse(fs.readFileSync(new URL("fixes.json", import.meta.url), "utf8"));
const all = new Map();
for (const f of Object.keys(TAKE)) for (const r of read(f)) {
  const ru = tidy(r.accented || r.bare), fix = FIX[plain(ru)]?.[f], en = fix?.en ?? english(r.translations_en); if (!en || !word.test(ru)) continue;
  const first = s => { const v = tidy((s || "").split(/[,/;]/)[0]).replace(/[()]/g, ""); return word.test(v) ? v.replace(/([гкхжшчщ]'?)ы('?)$/, "$1и$2") : ""; }; // гру'шы is always гру'ши
  const forms = TAKE[f](r).map(first); for (const i in fix || {}) if (i in forms) forms[i] = fix[i];
  const id = f + ru, old = all.get(id), partner = fix?.partner ?? tidy((r.partner || "").split(/[,;]/)[0]);
  if (old) { old.en = english(old.en + "; " + en); if (!old.forms.some(Boolean)) old.forms = forms; continue; }
  all.set(id, { ru, en, kind:KIND[f](r), partner: f === "verbs" && word.test(partner) ? partner : "", forms, rank:r.n * WEIGHT[f], f });
}
const list = [...all.values()].sort((a, b) => a.rank - b.rank);
const stressed = new Map(list.map(e => [plain(e.ru), e.ru])); for (const e of list) if (!/['ё]/.test(e.partner)) e.partner = stressed.get(e.partner) || e.partner;
const pack = (ru, form) => { if (!form) return ""; let n = 0; while (n < 35 && ru[n] && ru[n] === form[n]) n++; return n.toString(36) + form.slice(n); };
const start = s => plain(s).toLowerCase().replace(/ё/g, "е").slice(0, 2);
const lines = list.map(e => [e.ru, e.en, e.kind, e.partner, e.forms.map(x => pack(e.ru, x)).join(",").replace(/,+$/, ""), [...new Set(e.forms.filter(x => x && start(x) !== start(e.ru)).map(plain))].join(" ")].join("|").replace(/\|+$/, ""));
fs.writeFileSync(new URL("app/dict.txt", root), "# Words, translations and forms from OpenRussian.org (https://github.com/Badestrand/russian-dictionary), licensed CC BY-SA 4.0. Changed for Pismo: tidied, shortened and put in one list. This file is shared under the same licence.\n" + lines.join("\n") + "\n");
console.log(lines.length, "words", Object.keys(TAKE).map(f => `${f} ${list.filter(e => e.f === f).length}`).join(", "), "no stress", list.filter(e => !/['ё]/i.test(e.ru) && (e.ru.match(/[аеиоуыэюя]/gi) || []).length > 1).length);
if (report) { // every form taught in the course against the same form in the source
  const G = vm.runInNewContext(["data", "more", "south", "basics", "home", "extra", "glossary"].map(f => fs.readFileSync(new URL(`app/${f}.js`, root), "utf8")).join("\n") + ";({FORMS})"), bad = []; let same = 0;
  const N = { G:1, D:2, A:3, I:4, P:5, pN:6, pG:7, pD:8, pA:9, pI:10, pP:11 }, V = { 1:0, 2:1, 3:2, 4:3, 5:4, 6:5, hm:6, hf:7, hn:8, hp:9, "!":10, "!!":11 };
  for (const x of G.FORMS.values()) for (const t of x.tag.replace(/\(.*\)/, "").trim().split("/")) for (const [f, m] of [["nouns", N], ["verbs", V]]) { const e = all.get(f + x.lemma); if (!e || !(t in m) || !e.forms[m[t]]) continue; if (e.forms[m[t]].toLowerCase() === x.say.toLowerCase()) same++; else bad.push(`${x.lemma} ${f} ${t} ours ${x.say} theirs ${e.forms[m[t]]}`); }
  const heads = [...new Set([...G.FORMS.values()].filter(x => x.k).map(x => x.lemma))]; const have = new Set(list.map(e => plain(e.ru).toLowerCase())), stress = new Set(list.map(e => e.ru.toLowerCase()));
  console.log("forms that agree", same, "differ", bad.length, "\n" + bad.join("\n")); console.log("course words missing", heads.filter(h => !have.has(plain(h).toLowerCase())).join("; ")); console.log("stressed differently", heads.filter(h => have.has(plain(h).toLowerCase()) && !stress.has(h.toLowerCase())).join("; "));
}
