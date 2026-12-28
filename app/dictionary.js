// The dictionary behind the Phrasebook search: about 46,000 words from OpenRussian.org, made by dict-tools/build.mjs and fetched on first use.
const ye = s => s.replace(/ё/g, "е"), spelt = s => [...s].map(c => SOUND[c] ?? c).join("").replace(/kh/g, "h");
let dict = null;
const dictionary = () => dict ||= get("dict.txt").then(r => r.text()).then(t => t.trim().split("\n").slice(1).map(line => { const [ru, en, kind = "", partner = "", forms = "", odd = ""] = line.split("|"), k = key(ru); return { ru, en, kind, partner, forms, k, bare:ye(k), odd:ye(odd.toLowerCase()).split(" ") }; })).catch(e => { dict = null; throw e; });
// A form is a base-36 count of letters shared with the word, then the rest: книга, 4у = книгу.
const wordForms = e => e.forms ? e.forms.split(",").map(f => f && e.ru.slice(0, parseInt(f[0], 36)) + f.slice(1)) : [];
const bareForm = f => f.toLowerCase().replace(/['ё]/g, c => c === "ё" ? "е" : ""); // not key(), which remembers every spelling it has seen
// Best match first, and among equals the more common word, which is the order of the file.
function lookIn(list, q) {
  const ru = /[а-я]/.test(q), en = q.replace(/^to /, ""), typed = q.replace(/kh/g, "h"), found = [];
  for (const e of list) {
    let rank = 9;
    if (ru) rank = e.bare === q ? 0 : e.odd.includes(q) || e.forms && e.bare.slice(0, 2) === q.slice(0, 2) && wordForms(e).some(f => f && bareForm(f) === q) ? 1 : q.length > 1 && e.bare.startsWith(q) ? 2 : 9;
    else { const text = e.en.toLowerCase(), at = text.indexOf(en);
      if (at >= 0) { const s = text.split(/[,;] */); rank = s[0].replace(/^to /, "") === en ? 0 : s.some(x => x.replace(/^to /, "") === en) ? 1 : ` ${text.replace(/[^a-z0-9'-]+/g, " ")} `.includes(` ${en} `) ? 3 : s.some(x => x.startsWith(en)) ? 4 : 9; }
      if (rank && q.length > 2) { const l = e.latin ??= spelt(e.k); rank = Math.min(rank, l === typed ? 1 : l.startsWith(typed) ? 4 : 9); } }
    if (rank < 9) found.push([rank, e]);
  }
  return found.sort((a, b) => a[0] - b[0]).map(x => x[1]);
}
const SEX = { m:"he-word", f:"she-word", n:"it-word" };
const about = ({ kind:[a, ...z], partner }) => a === "n" ? ["Noun", SEX[z[0]], z.includes("a") && "a living thing", z.includes("0") && "never changes", z.includes("s") && "singular only", z.includes("p") && "plural only"].filter(Boolean).join(", ")
  : a === "v" ? ["Verb", { i:"imperfective", p:"perfective", b:"both imperfective and perfective" }[z[0]]].filter(Boolean).join(", ") + (partner ? `. Its pair: ${R(partner)}` : "") : a === "a" ? "Adjective" : "";
const formTable = e => {
  const f = wordForms(e), c = i => f[i] || "", full = rows => rows.filter(r => r.slice(1).some(Boolean)), at = (heads, rows) => (rows = full(rows)).length ? chart(["Forms", "", heads, rows]).replace("<h2>Forms</h2><p class=\"soft\"></p>", "") : "";
  if (e.kind[0] === "n") return at(["", "One", "Several"], ["Nominative", "Genitive", "Dative", "Accusative", "Instrumental", "Prepositional"].map((n, i) => [n, c(i), c(i + 6)]));
  if (e.kind[0] === "v") return at(["", e.kind === "vp" || e.k === "быть" ? "Future" : "Present"], WHO.slice(1).map((w, i) => [w, c(i)])) + at(["", "Past"], Object.values(PAST).map((w, i) => [w, c(i + 6)])) + at(["", "Asking someone"], [["one friend", c(10)], ["politely, or several people", c(11)]]);
  if (e.kind[0] === "a" && f.length) { const [g, d, i, p, fn, fg, fa, nn, pn, pg, pi, sm, sf, sn, sp, more] = Array.from({ length: 16 }, (_, n) => c(n));
    return at(["", "He-word", "She-word", "It-word", "Several"], [["Nominative", e.ru, fn, nn, pn], ["Genitive", g, fg, g, pg], ["Dative", d, fg, d, i], ["Accusative", e.ru, fa, nn, pn], ["Instrumental", i, fg, i, pi], ["Prepositional", p, fg, p, pg], ["Short form", sm, sf, sn, sp]]) + `<p class="soft">Before people and animals, the accusative looks like the genitive for he-words and for several.</p>` + (more ? `<p class="soft">More so: ${R(more)}</p>` : ""); }
  return "";
};
// A review card needs one short meaning, not the whole entry.
const shortly = e => { const s = e.en.split(/[;,] */).filter(Boolean), one = s.slice(1, 3).reduce((t, x) => t.length + x.length < 40 ? `${t}, ${x}` : t, s[0]).slice(0, 80); return e.kind[0] === "v" && !/^to /.test(one) ? `to ${one}` : one; };
const examples = ru => { const seen = new Set(); return STOPS.flatMap(linesOf).filter(([line]) => !seen.has(line) && seen.add(line) && line.match(/[а-яё][а-яё'-]*/gi)?.some(w => find(w)?.lemma === ru)).sort((a, b) => a[0].length - b[0].length).slice(0, 3); };
const entryOf = (list, w) => list.find(x => x.ru.toLowerCase() === w.toLowerCase()) || list.find(x => x.k === key(w)) || { ru:w, en:find(w).en, kind:"", partner:"", forms:"", k:key(w) };
const LOOKUP = `<p class="soft">This searches 46,000 words, in Russian or English. Any form will do: ${R("люде'й")} finds ${R("челове'к")}.</p>`;
let shown = [];
async function lookUp(q) {
  const box = $("#looked"); if (!q) { box.innerHTML = LOOKUP; return; }
  await new Promise(r => setTimeout(r, 120)); // one search per pause in typing, not per letter
  let list; try { list = await dictionary(); } catch { if ($("#search")?.value.trim()) box.innerHTML = `<p class="soft">The dictionary couldn't load. Connect once and it stays on this device.</p>`; return; }
  if (ye($("#search")?.value.trim().toLowerCase() ?? "") !== q) return; // the search moved on while it loaded
  const all = lookIn(list, q);
  // них, мной and кого are nothing like the word they belong to, and only the course knows them.
  const form = !all.some(e => e.bare === q) && [...FORMS.values()].find(f => f.k && ye(key(f.say)) === q), home = form && entryOf(list, form.lemma);
  if (home) all.splice(0, all.length, home, ...all.filter(e => e !== home));
  shown = all.slice(0, 30);
  box.innerHTML = shown.length ? `<h2>Dictionary</h2><div class="rows cols">${shown.map((e, i) => `<button data-act="entry" data-i="${i}"><span><b>${R(e.ru)}</b><small>${e.en}</small></span></button>`).join("")}</div>${all.length > 30 ? `<p class="soft">The 30 closest of ${all.length.toLocaleString("en")}. Type more letters to narrow it down.</p>` : ""}`
    : $("#found").innerHTML ? "" : "<p>No match. Try a shorter word, or another spelling.</p>";
}
let asked = null; // the last word asked for: a slower answer to an earlier one is dropped
Object.assign(ACT, {
  entry: async el => {
    const box = $("#card"), w = el.dataset.w; let e = shown[el.dataset.i];
    if (w) { const open = box.open; asked = el; const list = await dictionary().catch(() => null); if (asked !== el || (open && !box.open)) return; if (!list) return toast("The dictionary couldn't load. Check your connection.");
      e = entryOf(list, w); }
    const course = WORDS.get(e.k), same = course && course[0].toLowerCase() === e.ru.toLowerCase(), lines = same ? examples(course[0]) : [], bare = x => x.replace(/^to /, ""), more = same ? senses([0, e.en]).filter(x => !senses(course).map(bare).includes(bare(x))) : [], kind = about(e), table = formTable(e), taught = FORMS.get(e.ru.toLowerCase()), part = taught?.k && taught.k !== e.k ? taught : null;
    box.innerHTML = `<div class="cardhead">${sayBtn(e.ru)}<p class="big long">${R(e.ru)}</p><button class="shut" data-act="shut" aria-label="Close">${icon("M6 6l12 12M18 6L6 18")}</button></div>
      <p class="means">${same ? course[1] : e.en}</p>${el.note || ""}${more.length ? `<p class="soft">Also: ${more.join(", ")}</p>` : ""}${kind ? `<p class="soft">${kind}.</p>` : ""}
      ${S.words[e.k] && same ? `<p class="soft">It's in your words already.</p>` : same ? `<button class="cta second" data-act="learn" data-k="${e.k}">Add to my words</button>` : course ? `<p class="soft">Another word with this spelling is in the course, so this one can't be added.</p>` : part ? `<p class="soft">In the course this is a form of ${R(part.lemma)}, “${part.en}”.</p><button class="cta second" data-act="entry" data-w="${part.lemma}">Open that word</button>` : `<button class="cta second" data-act="adopt">Add to my words</button>`}
      ${table ? `<h2>Forms</h2>${table}` : ""}${lines.length ? `<h2>From the lessons</h2><div class="rows">${lines.map(([ru, en]) => row(ru, en)).join("")}</div>` : ""}`;
    box.entry = e; if (!box.open) box.showModal(); box.scrollTop = 0;
    const known = await loadIndex().catch(() => null);
    if (box.entry === e && !known?.[e.ru] && !voice) $("#card .cardhead .say")?.remove(); // nothing on this device can say it
  },
  // A word from outside the course brings its own Russian and English into the progress, so it reaches the other device too.
  adopt: el => { const e = $("#card").entry; absorb(S, { mine:{ [e.k]:[e.ru, shortly(e)] } }); el.dataset.k = e.k; ACT.learn(el); },
});
