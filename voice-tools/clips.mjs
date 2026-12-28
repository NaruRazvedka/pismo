// Lists every line the app can speak: [text, voice, file number]
import fs from "node:fs"; import vm from "node:vm";
const src = process.argv[2] + "/", code = ["data.js", "more.js", "south.js", "basics.js", "home.js", "north.js", "extra.js", "glossary.js", "drills.js"].map(f => fs.readFileSync(src + f, "utf8")).join("\n");
const chat = fs.readFileSync(src + "app.js", "utf8").match(/const CHAT = [^\n]*/)[0];
// The drawings and picture stories sit in a file that also draws them: take the data, stub the drawing.
const pics = fs.readFileSync(src + "pictures.js", "utf8"), part = (a, b) => pics.slice(pics.indexOf(a), pics.indexOf(b)), art = "const dome = () => '', dog = dome;" + part("const PICS", "KEYS.drawn =") + part("const STORIES", 'PICS["кот"]');
const { BLENDS, STOPS, CHAT, TWINS, TRIPS, TABLES, DRILLS, DRAWN, STORIES, FORMS, find, SITUATIONS, READS } = vm.runInContext(code + "\n" + chat + art + ";({BLENDS,STOPS,CHAT,TWINS,TRIPS,TABLES,DRILLS,DRAWN,STORIES,FORMS,find,SITUATIONS,READS})", vm.createContext({ document:{ addEventListener() {} } }));
const CARD = 60, DRILL = 61, DRAWING = 62, TRIP = 63, SITUATION = 120, READ = 160, TALK = 190; // packs that belong to no station. Each side trip has its own, so a phone never waits for all of them
const extra = [];
const seen = new Map(), add = (t, who, n) => { if (!seen.has(t)) seen.set(t, [t, who, n]); };
STOPS.forEach((s, n) => {
  s.scene.turns.forEach(t => { const who = t.who || s.scene.who; add(t.say[0], who, n); t.opts.forEach(o => add(o[2], who, n)); });
  add(s.letter[0], s.level === 5 ? "zoya" : s.level === 4 ? "tamara" : s.level > 1 && n < 30 ? "pavel" : "nina", n);
});
const cap = s => s[0].toUpperCase() + s.slice(1), isRu = s => !/[a-z]/i.test(s);
STOPS.forEach((s, n) => { const say = t => add(t, "narrator", n);
  (s.letters || []).forEach(l => say(l[0])); s.words.forEach(w => say(w[0])); s.scene.turns.forEach(t => t.opts.forEach(o => say(o[0]))); s.builds.forEach(b => say(b[0])); s.note.rows.forEach(r => say(r[0]));
  s.fills.forEach(([q, a]) => { const t = q.replace("_", a); if (isRu(t) && !t.includes("=")) say(t); });
  s.change?.forms.forEach(([f, q]) => say(q.replace("_", f))); s.read?.lines.forEach(l => say(l[0])); s.read?.qs.forEach(q => isRu(q[0]) && say(q[0])); });
BLENDS.forEach((b, n) => [...b.groups.flatMap(g => [g.join, ...g.words, ...(g.tip?.rows || [])]), ...b.read].forEach(w => add(w[0], "narrator", n)));
TRIPS.forEach((s, i) => { s.words.forEach(w => { add(w[0], "narrator", TRIP + i); ["male", "second"].forEach(v => extra.push([w[0], v, TRIP + i])); }); s.note.rows.forEach(r => add(r[0], "narrator", TRIP + i)); });
SITUATIONS.forEach((s, i) => { s.scene.turns.forEach(t => { add(t.say[0], s.who, SITUATION + i); t.opts.forEach(o => { add(o[2], s.who, SITUATION + i); add(o[0], "narrator", SITUATION + i); }); }); s.rows.forEach(r => add(r[0], "narrator", SITUATION + i)); });
READS.forEach((r, i) => [...r.lines, ...r.qs].forEach(x => isRu(x[0]) && add(x[0], "narrator", READ + i)));
STOPS.forEach((s, n) => s.words.forEach(w => ["male", "second"].forEach(v => extra.push([w[0], v, n]))));
TWINS.flat().forEach(w => ["narrator", "male", "second", "third"].forEach(v => extra.push([w[0], v, 0])));
Object.values(DRILLS).forEach(d => d.items.forEach(([q, a]) => add(q.replace("_", q[0] === "_" ? cap(a) : a), "narrator", DRILL)));
DRAWN.forEach(d => d[3].forEach(i => add(i[1], "narrator", DRAWING)));
STORIES.forEach(([, , lines, qs]) => { lines.forEach(l => add(l[1], "narrator", DRAWING)); qs.forEach(q => add(q[0], "narrator", DRAWING)); });
// Word cards: each form goes into the pack of the first station that uses it, which is loaded by then.
const formsIn = (texts, n) => { for (const t of texts) for (const w of t.match(/[а-яё][а-яё'-]*/gi) || []) { const f = find(w); if (f) add(f.say, "narrator", n); } };
STOPS.forEach((s, n) => formsIn([s.letter[0], ...s.builds.map(b => b[0]), ...s.note.rows.map(r => r[0]), ...s.fills.map(f => f[0] + " " + f[1]), ...(s.read?.lines || []).map(l => l[0]), ...s.scene.turns.flatMap(t => [t.say[0], ...t.opts.flatMap(o => [o[0], o[2]])])], n));
for (const f of FORMS.values()) add(f.say, "narrator", CARD);
CHAT.forEach(c => add(c[0], "male", 0));
// The first line of every conversation; the rest is made up as it goes.
const talks = fs.readFileSync(src + "practice.js", "utf8"), from = talks.indexOf("const TALKS = ["), TALKS = vm.runInNewContext(talks.slice(from, talks.indexOf("]];", from) + 3).replace("const TALKS =", "") );
TALKS.forEach(([who, , , , [ru]]) => add(ru, who, TALK));
fs.writeFileSync("clips.json", JSON.stringify([...seen.values(), ...extra]));
console.log(seen.size, "clips", [...seen.keys()].join("").length, "characters", [...seen.keys()].filter(t => /[0-9a-z]/i.test(t)));
