// Run: node check.mjs   Checks the course data, pronunciation, sync merge and review timing.
import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
const el = () => ({ innerHTML:"", hidden:false, dataset:{}, classList:{ add(){}, remove(){} }, querySelector:() => null, querySelectorAll:() => [] });
const main = el(), other = el();
const ctx = vm.createContext({ console, setTimeout, clearTimeout, btoa, atob, Response, Blob, TextDecoder, fetch:async u => ({ ok:true, text:async () => fs.readFileSync(new URL(`app/${u}`, import.meta.url), "utf8") }), CompressionStream, DecompressionStream, Uint8Array, navigator:{ userAgent:"" }, window:{}, document:{ querySelector:s => s === "#main" ? main : other, addEventListener(){} } });
const code = ["data", "more", "south", "basics", "home", "north", "extra", "glossary", "drills", "photos", "app", "practice", "dictionary", "reader", "partner", "pictures"].map(f => fs.readFileSync(new URL(`app/${f}.js`, import.meta.url), "utf8")).join("\n");
// The same goes for buttons: every action needs a name of its own.
const twice = []; ctx.twice = twice; vm.runInContext(`{ const real = Object.assign; Object.assign = (to, ...from) => { if (to?.tab && to.quit) for (const x of from) for (const k in x) if (to[k]) twice.push(k); return real(to, ...from); }; }`, ctx);
const A = vm.runInContext(code + "\n;({saidWhich,daysTo,inDays,keepsWords,stressed,resolve,pasted,remember,settleLine,oldLines,REQUESTS,partner,whichYou,settle,nextRepeat,refresher,dictionary,lookIn,wordForms,formTable,shortly,addable,STOPS,CAST,UI,ART,WORDS,key,tokens,lat,absorb,grade,S,CHAT,BUILD,bits,isRu,VIEW,newTurn,LEGS,dayKey,point,today,streak,bestStreak,won,sky,copy,legsOf,mem,due,stopDone,current,session,sessionSize,HOME,TWINS,TRIPS,TABLES,alike,others,dueAt,COURSE,FORMS,find,DRILLS,SITUATIONS,READS,situation,DRAWN,STORIES,PICS,PICTURED,PHOTOS,CLOSE,toPic,fromPic,HAND,TALKS,LINKS,drill,deckItems,cloze,linesOf,gaps,exam,block,POINTS,drawnLesson,story,handLesson,tagText,held,start,ACT,tracks,BLENDS,TRAPS,spelling,wording,mistaken,mistakes,joinedLines,packUp,unpack,again,verdict,run:()=>run,CORNERS,setCorner:k=>{corner=k;practice()},setTab:t=>{tab=t;show()}})", ctx);

// The files share one scope, where a second function with a taken name silently replaces the first.
{ const names = [...code.matchAll(/^(?:async )?function (\w+)/gm)].map(m => m[1]); assert.deepEqual(names.filter((n, i) => names.indexOf(n) !== i), []); assert.deepEqual(twice, []); }

const letters = A.STOPS.flatMap(s => s.letters || []).map(l => l[0]);
assert.equal(new Set(letters).size, 33); assert.equal(letters.length, 33);
assert.ok(A.STOPS.every(s => s.fills.every(f => new Set([f[1], ...f[2]]).size > 2)), "a question with a single wrong answer gives itself away");
assert.equal(A.COURSE.size, [...A.STOPS, ...A.TRIPS].flatMap(s => s.words).length, "a word appears twice");
assert.equal(new Set([...A.WORDS.values()].map(w => w[1])).size, A.WORDS.size, "two words have the same English");

const problems = [], vowels = /[аеёиоуыэюя]/gi;
const stress = s => { for (const w of s.replace(/не' был[ои]/g, "").match(/[а-яё][а-яё']*/gi) || []) if ((w.match(vowels) || []).length > 1 && w !== "нибудь" && !/'|ё/i.test(w)) problems.push(`no stress: ${w} in "${s}"`);
  for (const m of s.matchAll(/([а-яё])'/gi)) if (!/[аеёиоуыэюя]/i.test(m[1])) problems.push(`stress on a consonant: ${s}`); };
A.CHAT.forEach(c => stress(c[0])); for (const [said, fix, ok] of [["Я работать в школе", "Я рабо'таю в шко'ле.", true], ["Я буду суп", "Я буду есть суп", true], ["Спасибо! До свидания", "Не знаю.", false], ["С мясом, пожалуйста", "С мясом", false]]) assert.equal(A.keepsWords(said, fix), ok, said); A.TALKS.forEach(t => { stress(t[4][0]); assert.ok(t[4][1]); }); A.TWINS.flat().forEach(w => { stress(w[0]); assert.ok(w[1]); });
for (const s of A.TRIPS) { [...s.words, ...s.note.rows].forEach(([ru, en]) => { stress(ru); assert.ok(en); }); A.BUILD.words(s, 5).forEach(st => assert.ok(!/undefined|NaN/.test(A.VIEW[st.type](st)), s.title)); }
for (const [title, , heads, rows] of A.TABLES) rows.forEach(r => { assert.equal(r.length, heads.length, title); r.forEach(stress); });
for (const s of A.STOPS) for (const k of ["set", "goal"]) assert.ok(!/[а-яё]'/i.test(s.scene[k]), `${s.en}: a stress mark in plain text`);
let known = new Set();
for (const s of A.STOPS) {
  (s.letters || []).forEach(l => known.add(l[0].toLowerCase()));
  for (const [ru, en] of [...s.words, ...s.builds]) { stress(ru); if (!en) problems.push("no English: " + ru); }
  for (const [ru] of [...s.words, s.letter]) for (const c of A.key(ru).replace(/[\s-]/g, "")) if (!known.has(c)) problems.push(`${s.en}: ${ru} uses ${c} too early`);
  [s.ru, s.letter[0], ...s.note.rows.map(r => r[0])].forEach(stress);
  for (const [q, a, w] of s.fills) { if (w.includes(a) || new Set(w).size !== w.length) problems.push("bad options: " + q); if (A.isRu(q) && !/_|=/.test(q)) problems.push("no blank: " + q); if (!/[а-яё]_/.test(q)) [a, ...w].forEach(stress); stress(q); }
  for (const [ru, , alts = []] of s.builds) for (const x of alts) if ([...A.tokens(x)].sort().join() !== [...A.tokens(ru)].sort().join()) problems.push(`different words: ${x}`);
  for (const t of s.scene.turns) { stress(t.say[0]); assert.ok(A.CAST[t.who || s.scene.who]); if (!t.opts.some(o => o[4])) problems.push("dead end: " + t.say[0]); t.opts.forEach(o => { assert.equal(o.length, 5); stress(o[0]); stress(o[2]); }); }
  assert.ok(A.ART[s.art]);
  assert.equal(new Set([s.letter[1], ...s.letterWrong]).size, 3);
  for (const [f, q, en, why] of s.change?.forms || []) { stress(f); stress(q); if (!q.includes("_") || !en || !why) problems.push(`${s.en} change: ${q}`); }
  for (const [ru, en] of s.read.lines) { stress(ru); if (!en) problems.push("no English: " + ru); for (const c of A.key(ru).replace(/[\s-]/g, "")) if (!known.has(c)) problems.push(`${s.en}: ${ru} uses ${c} too early`); }
  for (const [q, a, w] of s.read.qs) { [q, a, ...w].filter(A.isRu).forEach(stress); if (new Set([a, ...w]).size !== 3) problems.push("bad options: " + q); }
}
assert.ok(!JSON.stringify(A.STOPS).includes('\\"'), "straight quotes would break the buttons");
assert.deepEqual(problems, []);

for (const [ru, want] of [["приве'т", "privét"], ["хорошо'", "kharashó"], ["хлеб", "khlep"], ["что'-то", "shtó-ta"], ["кого'-нибудь", "kavó-nibut"], ["вокза'ле", "vagzále"], ["сда'ча", "zdácha"], ["ску'чно", "skúshna"], ["пожа'луйста", "pazhálusta"], ["я ещё", "ya yeshcho"], ["семья'", "semyá"], ["кра'сный", "krásny"], ["немно'го", "nemnóga"], ["Москва'", "maskvá"], ["мне нра'вится", "mne nrávitsa"], ["по'езд", "póyest"], ["вокза'л", "vagzál"], ["счёт", "shchot"], ["вчера'", "fcherá"], ["мужчи'на", "mushchína"], ["пра'здник", "práznik"], ["что'бы", "shtóby"], ["два'дцать", "dvátsat"]]) assert.equal(A.lat(ru), want);

// Every screen of every lesson renders, and so does each tab.
// Every speaker button must have its recording.
const voiced = process.env.NOVOICE ? new Proxy({}, { has:() => true }) : JSON.parse(fs.readFileSync("app/voice/index.json", "utf8")), heard = (h, at) => { for (const [, ru] of h.matchAll(/data-ru="([^"]*)"/g)) assert.ok(ru in voiced, `no recording: ${at} ${ru}`); };
A.STOPS.forEach((s, i) => A.legsOf(i).forEach(l => { for (const st of A.BUILD[l](s)) { if (st.type === "scene") A.newTurn(st); const h = A.VIEW[st.type](st); heard(h, s.en + l); assert.ok(!/undefined|NaN/.test(h), `${s.en} ${l}: ${h}`); if (st.type === "pick") assert.equal(new Set(st.opts).size, st.opts.length, `${s.en} ${l} duplicate options ${st.opts}`); } }));
for (const t of ["letter", "practice", "book", "progress", "journey"]) { A.setTab(t); assert.ok(!/undefined|NaN/.test(main.innerHTML), t); }

// Words that share a meaning are never offered against each other, and a review learned late in the evening is due by the next morning.
{ const who = A.WORDS.get("кто"), which = A.WORDS.get("который"); assert.ok(A.alike(who, which)); assert.equal(A.others(who, [which]).length, 0);
  const at = new Date(A.dueAt(1)), tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1); assert.equal(at.getHours(), 4); assert.equal(at.getDate(), tomorrow.getDate()); }

// The dictionary: any form finds its word, both languages and Latin letters work, and an added word travels between devices but can't replace a course word or carry code.
{ const dict = await A.dictionary(), top = q => A.lookIn(dict, q).slice(0, 5).map(e => e.k);
  assert.ok(dict.length > 45000); assert.equal(fs.readFileSync(new URL("app/dict.txt", import.meta.url), "utf8")[0], "#");
  for (const [q, k] of [["людеи".replace("и", "й"), "человек"], ["книгу", "книга"], ["книга", "книга"], ["шел", "идти"], ["елка", "ёлка"], ["иду", "идти"], ["лучше", "хороший"], ["book", "книга"], ["to read", "читать"], ["cat", "кошка"], ["spasibo", "спасибо"], ["khorosho", "хорошо"], ["snowflake", "снежинка"], ["был", "быть"]]) assert.ok(top(q).includes(k), `${q} should find ${k}, not ${top(q)}`);
  assert.equal(A.lookIn(dict, "ъъъ").length, 0);
  for (const e of dict) { assert.ok(e.ru && e.en && !/[<>&"`]/.test(e.ru + e.en), e.ru); for (const f of A.wordForms(e)) assert.ok(!f || /^[а-яё][а-яё' -]*$/i.test(f), `${e.ru}: ${f}`); assert.ok(A.WORDS.has(e.k) || A.addable(e.k, [e.ru, A.shortly(e)]), `can't add ${e.ru}: ${A.shortly(e)}`); }
  const w = { снежинка:["снежи'нка", "snowflake"] }, one = { done:{}, words:{ снежинка:[1, 5, 5] }, mine:w }, two = { done:{}, words:{} }; assert.ok(!A.WORDS.has("снежинка"));
  assert.equal(A.absorb(two, one), true); assert.deepEqual(JSON.stringify([two.mine, two.words]), JSON.stringify([one.mine, one.words])); assert.equal(A.absorb(two, one), false); assert.equal(A.WORDS.get("снежинка")[1], "snowflake");
  for (const bad of [{ дом:["дом", "wrong"] }, { ох:["ох", "<img>"] }, { ох:["ах", "oh"] }, { ох:"ох" }]) assert.equal(A.absorb(two, { mine:bad }), false);
  A.absorb(two, { mine:{ дома:["до'ма", "at home"] } }); assert.equal(A.FORMS.get("до'ма").lemma, "дом", "an added word replaced a course card"); A.WORDS.delete("дома");
  A.WORDS.delete("снежинка"); A.FORMS.delete("снежи'нка"); console.log(`ok: ${dict.length} words in the dictionary`); }

// Texts from outside: stress put back on the course's own sentences is never wrong, and a doubtful word stays bare.
{ const W = /[а-яё][а-яё'-]*/gi, lines = [...new Set([...A.STOPS.flatMap(s => [...s.builds.map(b => b[0]), ...(s.read?.lines || []).map(l => l[0])]), ...A.READS.flatMap(r => r.lines.map(l => l[0]))])].join("\n"), was = lines.match(W), now = (await A.stressed(lines.replace(/'/g, ""))).match(W); let open = 0;
  was.forEach((w, i) => { if (w === now[i] || (w.match(/[аеёиоуыэюя]/gi) || []).length < 2) return; assert.ok(!/['ё]/.test(now[i]), `${w} became ${now[i]}`); open++; }); assert.ok(open < was.length * .05, `${open} of ${was.length} words without stress`);
  assert.equal(A.pasted(" Приве\u0301т, всё "), "Приве'т, всё"); assert.equal(await A.stressed("КНИГА и Книга <b>"), "КНИ'ГА и Кни'га <b>");
  for (const [, , text] of Object.values(A.REQUESTS)) assert.ok(!/undefined|null/.test(text())); }

// Sentences that went wrong come back, travel between devices, and damaged ones are ignored.
{ const ru = "Я живу' в Москве'.", k = A.key(ru); assert.ok(A.remember(ru, "I live in Moscow.")); assert.equal(A.oldLines(3).length, 0); assert.ok(!A.remember("Да.", "Yes.") && !A.remember("Я <b> тут о'чень", "x"));
  A.S.lines[k][3] = 1; const [q] = A.oldLines(3); assert.equal(q.line, k); assert.equal(q.type, "build"); assert.ok(A.tokens(ru).every(w => q.tiles.map(A.key).includes(w)));
  A.settleLine(k, true); assert.equal(A.S.lines[k][2], 2); A.settleLine(k, false); assert.equal(A.S.lines[k][2], 1); const c = A.copy(A.S); assert.equal(c.lines[k][0], ru); assert.equal(A.absorb(c, { lines:{ [k]:["Друго'е", "x", 1, 1, 9e15], x:"no" } }), false); A.S.lines = {}; }

// Repeats: the gaps grow with good answers and shrink with poor ones, practising early changes nothing, and there is one a day at most.
{ const days = i => Math.round((A.S.again[i][1] - A.dueAt(1)) / 864e5) + 1, late = i => { A.S.again[i][1] = A.S.again[i][2] = 1; };
  assert.equal(A.nextRepeat(), null);
  for (const i of [0, 1, 2]) for (const l of A.legsOf(i)) A.S.done[`${i}-${l}`] = 1;
  assert.equal(A.nextRepeat(), 0); A.settle(0, 0); assert.equal(days(0), 16); assert.equal(A.nextRepeat(), null, "one repeat a day"); A.S.again[0][2] -= 864e5; assert.equal(A.nextRepeat(), 1, "the next one tomorrow");
  A.settle(0, 0); assert.equal(days(0), 16, "early practice keeps the date"); A.settle(0, 6); assert.equal(days(0), 1);
  late(0); assert.equal(A.nextRepeat(), 0); for (const [missed, d] of [[2, 3], [1, 16], [4, 7], [3, 16], [0, 90], [0, 90]]) { A.settle(0, missed); assert.equal(days(0), d, `${missed} slips`); late(0); } A.S.again[0] = [2, 1, 1]; A.settle(0, 5); assert.equal(days(0), 3);
  assert.ok(A.whichYou(["Когда' ты был в Москве'?", "When were you in Moscow?"]) && A.whichYou(["Объясни', почему'.", "Explain why."]) && !A.whichYou(["Он до'ма.", "He's at home."]));
  const c = A.copy({ again:{ 0:[2, 5, 5], 99:[2, 5, 5], x:[2, 5, 5], 1:[9, 5, 5], 2:"no" } }); assert.deepEqual(Object.keys(c.again), ["0"]); assert.equal(A.absorb(c, { again:{ 0:[4, 9, 9] } }), true); assert.equal(A.absorb(c, { again:{ 0:[2, 5, 5] } }), false);
  for (const box of [2, 6]) A.STOPS.forEach((s, i) => { A.S.again[i] = [box, 1, 1]; for (const l of A.legsOf(i)) A.S.done[`${i}-${l}`] = 1; const steps = A.refresher(i); assert.ok(steps.length > 9 && steps.length < 18, `${s.en}: ${steps.length} questions`); const gapped = steps.filter(q => q.fill).map(q => A.key(q.pair[0])); assert.ok(!steps.some(q => q.type === "build" && gapped.includes(A.key(q.ru))), `${s.en}: a sentence comes twice`); for (const q of steps) if (q.type === "pick") { assert.ok(q.opts.includes(q.a) && new Set(q.opts).size === q.opts.length && q.opts.length > 1, `${s.en}: ${q.big}`); } });
  A.S.done = {}; A.S.again = {}; }

// Two devices that sync in either order end up the same, and a merge with nothing new reports no change.
const a = { done:{ "0-words":1 }, words:{ нет:[1, 5, 5], вот:[2, 9, 9] } }, b = { done:{ "0-note":1 }, words:{ нет:[0, 7, 7], bad:[1, 1, 1] } };
const x = structuredClone(a), y = structuredClone(b); delete y.words.bad;
assert.equal(A.absorb(x, b), true); assert.equal(A.absorb(y, a), true); assert.deepEqual(x, y); assert.equal(A.absorb(x, b), false);

// Two answers in the same millisecond still settle on one, and a damaged record is ignored.
const t1 = { done:{}, words:{ нет:[0, 7, 7] }, pet:["Rex", 1] }, t2 = { done:{}, words:{ нет:[1, 9, 7] }, pet:["Bim", 1] }, m1 = structuredClone(t1), m2 = structuredClone(t2);
A.absorb(m1, t2); A.absorb(m2, t1); assert.equal(JSON.stringify(m1), JSON.stringify(m2));
for (const w of [[], [1, 2], [9, 1, 99], ["1", 2, 99]]) assert.equal(A.absorb(m1, { words:{ нет:w } }), false);

const p1 = { done:{}, words:{}, pet:["Rex", 1] }; A.absorb(p1, { pet:["Bim", 2] }); A.absorb(p1, { pet:["Old", 1] }); assert.equal(p1.pet[0], "Bim", "the newest dog name wins");
A.grade("нет", true); assert.equal(A.S.words["нет"][0], 1); A.grade("нет", true); assert.equal(A.S.words["нет"][0], 1, "no double credit in one day");
A.grade("нет", false); assert.equal(A.S.words["нет"][0], 0); assert.deepEqual([...A.due()].map(d => d.slice(0, 2).join()), ["нет,words"]);
// Each skill keeps its own schedule, and words learned before skills existed start them when reading is due.
A.grade("нет", true, "make"); assert.equal(A.S.make["нет"][0], 1); assert.equal(A.S.words["нет"][0], 1, "writing it counts as reading it"); assert.equal(A.S.hear["нет"][0], 1, "and as hearing it"); A.grade("там", true, "hear"); assert.deepEqual([A.S.words["там"][0], A.S.make["там"][0]], [1, 0], "hearing it says nothing about writing it"); for (const m of ["words", "hear", "make"]) delete A.S[m]["там"];
A.S.words["вот"] = [2, 5, 5]; assert.deepEqual([...A.mem("вот", "hear")], [0, 5, 0]); assert.equal([...A.due()].filter(d => d[0] === "вот").length, 3); delete A.S.words["вот"];
// A save from before the reading and changing-word parts keeps its finished stations and carries on from the next one.
{ const keepDone = { ...A.S.done }; for (const l of ["letters", "words", "note", "say", "scene"]) A.S.done["0-" + l] = 1; assert.ok(A.stopDone(0)); assert.deepEqual([...A.current()], [1, "letters"]);
  const day = A.session(); assert.ok(day.length > 3 && day.every(st => !/undefined|NaN/.test(A.VIEW[st.type](st)))); for (const k in A.S.done) if (!(k in keepDone)) delete A.S.done[k]; }
console.log(`ok: ${A.STOPS.length} stations, ${A.WORDS.size} words, ${A.STOPS.flatMap(s => s.builds).length} phrases, ${A.STOPS.flatMap(s => s.fills).length} grammar questions, ${A.STOPS.flatMap(s => s.scene.turns).length} conversation turns`);

// Rewards: a ticket needs 20 right answers, a missed day ends the run, the best run is kept, and merging takes the larger count.
for (const b of [1, 2, 4, 5, 6]) A.S.days[A.dayKey(b)] = 20;
assert.equal(A.streak(), 2); assert.equal(A.bestStreak(), 3); assert.equal(A.sky(), "night");
const doneBefore = { ...A.S.done }; A.STOPS.forEach((_, i) => A.legsOf(i).forEach(l => { A.S.done[i + "-" + l] = 1; })); assert.ok(A.won().some(w => !w[3])); assert.equal(A.sky(), "night", "no view chosen yet"); for (const k in A.S.done) if (!(k in doneBefore)) delete A.S.done[k];
A.S.sky = ["aurora", 1]; assert.equal(A.sky(), "night", "a locked view can't be used"); A.S.sky = ["snow", 2]; assert.equal(A.sky(), "snow");
for (let i = 0; i < 20; i++) A.point();
assert.equal(A.today(), 20); assert.equal(A.streak(), 3); A.S.days[A.dayKey(3)] = 20; assert.equal(A.streak(), 7); assert.ok(A.won().some(a => a[3] === "aurora"));
const d1 = A.copy({ days:{ "2026-01-01":5, "bad":9 }, clean:{ "0-say":1 } }); assert.equal(A.absorb(d1, { days:{ "2026-01-01":3 } }), false); assert.equal(A.absorb(d1, { days:{ "2026-01-01":8 } }), true); assert.equal(d1.days["2026-01-01"], 8); assert.ok(!d1.days.bad);
A.setTab("progress"); assert.ok(!/undefined|NaN/.test(main.innerHTML));

// Sync: a phone and a laptop on one account, sharing a cloud document that calls back on every write.
const tick = () => new Promise(r => setTimeout(r, 20));
const cloud = { json:null, subs:[], writes:0 };
const snapOf = () => { const json = cloud.json; return { exists:json !== null, data:() => ({ json }), metadata:{ fromCache:false } }; };
const docRef = { get:async () => snapOf(), set:async d => { cloud.json = d.json; cloud.writes++; cloud.subs.forEach(f => f(snapOf())); }, onSnapshot:f => { cloud.subs.push(f); setTimeout(() => f(snapOf())); } };
const device = saved => { const store = { "pismo-v1":saved }; const c = vm.createContext({ console, setTimeout, clearTimeout, navigator:{ userAgent:"" }, store, localStorage:{ getItem:k => store[k] ?? null, setItem:(k, v) => { store[k] = v; } },
  window:{ claude:{ use:async n => ({ db:{ doc:p => { assert.equal(p, "data/users/me/progress"); return docRef; } }, user:{ id:async () => "me" } })[n] ?? null } }, document:{ querySelector:() => el(), addEventListener(){} } });
  return vm.runInContext(code + "\n;({S,save,grade,keep,store})", c); };
const phone = device(JSON.stringify({ done:{ "0-words":1 }, words:{ нет:[1, 5, 5] } })), laptop = device(JSON.stringify({ done:{ "0-note":1 }, words:{ вот:[1, 6, 6] } }));
await tick();
assert.deepEqual({ ...phone.S.done }, { ...laptop.S.done }); assert.deepEqual(Object.keys(phone.S.words).sort(), ["вот", "нет"]);
laptop.S.done["0-say"] = 1; laptop.S.pet = ["Bim", 5]; laptop.S.days["2026-01-01"] = 7; laptop.S.clean["0-say"] = 1; laptop.grade("там", false); laptop.save(); await tick();
assert.equal(phone.S.done["0-say"], 1); assert.equal(phone.S.pet[0], "Bim"); assert.equal(phone.S.days["2026-01-01"], 7); assert.equal(phone.S.clean["0-say"], 1); assert.deepEqual([...phone.S.words["там"]], [...laptop.S.words["там"]]);
const settled = cloud.writes; await tick(); assert.equal(cloud.writes, settled, "sync keeps writing with nothing new"); assert.ok(settled < 8);
// Two tabs on one device: the one opened first doesn't wipe out what the other has saved since.
{ const old = JSON.parse(phone.store["pismo-v1"]); old.done["7-words"] = 1; phone.store["pismo-v1"] = JSON.stringify(old); phone.keep(); assert.equal(phone.S.done["7-words"], 1); assert.equal(JSON.parse(phone.store["pismo-v1"]).done["7-words"], 1); }
console.log(`ok: two devices match after ${settled} cloud writes`);

// Every Russian word anyone can meet has a card, with a stress mark and a tag that reads properly.
{ const texts = [...A.STOPS.flatMap(s => [s.letter[0], ...A.linesOf(s).map(l => l[0]), ...s.builds.map(b => b[0]), ...s.note.rows.map(r => r[0]), ...s.scene.turns.flatMap(t => t.opts.map(o => o[0]))]), ...A.TRIPS.flatMap(s => s.note.rows.map(r => r[0])), ...A.TABLES.flatMap(t => t[3].flat().filter(c => A.isRu(c))),
    ...A.SITUATIONS.flatMap(s => [...s.rows.map(r => r[0]), ...s.scene.turns.flatMap(t => [t.say[0], ...t.opts.flatMap(o => [o[0], o[2]])])]), ...A.READS.flatMap(r => [...r.lines.map(l => l[0]), ...r.qs.flatMap(q => [q[0], q[1], ...q[2]])]),
    ...Object.values(A.DRILLS).flatMap(d => d.items.flatMap(([q, a, w]) => [q, a, ...w])), ...A.DRAWN.flatMap(d => d[3].flatMap(i => [i[1], ...(i[3] || [])])), ...A.STORIES.flatMap(s => [s[0], ...s[2].map(l => l[1]), ...s[3].map(q => q[0])])];
  const lost = new Set(), bare = new Set(); for (const x of texts) for (const w of x.match(/[а-яё][а-яё'-]*/gi) || []) { if (w !== "нибудь" && !A.find(w)) lost.add(w.toLowerCase()); if ((w.match(vowels) || []).length > 1 && !/'|ё|-|^обо$|^было$/i.test(w)) bare.add(w); }
  assert.deepEqual([[...lost], [...bare]], [[], []]);
  for (const f of A.FORMS.values()) { assert.ok(f.en, f.say); assert.ok(!/undefined/.test(A.tagText(f.tag)), f.say + " " + f.tag); } }
// A spoken answer finds its line even with a word misheard, and an unclear one picks nothing.
{ const lines = ["Спаси'бо, мне одного' хва'тит.", "А у меня' два стола'."], which = (...said) => A.saidWhich(said, lines); assert.equal(which("спасибо мне одного хватит"), 0); assert.equal(which("у меня 2 стола"), 1); assert.equal(which("у моря", "а у меня два стола"), 1); assert.equal(which("добрый день"), -1); assert.equal(which(""), -1); assert.equal(A.saidWhich(["да я студент"], ["Да, я студе'нт.", "Нет, я студе'нт."]), 0); }
{ const now = new Date(), late = new Date(now).setHours(23, 59, 59, 999), next = new Date(late + 1000); assert.equal(A.inDays(A.daysTo(now - 1000)), "Now"); if (late > now) assert.equal(A.inDays(A.daysTo(late)), "Later today"); assert.equal(A.inDays(A.daysTo(next)), "Tomorrow"); }
// Practice tools: questions have distinct options, and every screen renders.
{ const shows = st => { const h = A.VIEW[st.type](st); assert.ok(!/undefined|NaN/.test(h), st.type + h.slice(0, 400)); heard(h, st.type); if (st.pair?.[0] && A.isRu(st.pair[0])) assert.ok(st.pair[0] in voiced, `no recording: ${st.type} ${st.pair[0]}`); if (st.opts) { assert.equal(new Set(st.opts).size, st.opts.length, String(st.opts)); assert.ok(st.opts.length > 1 && st.opts.includes(st.a), JSON.stringify(st).slice(0, 200)); } };
  A.start("", "Test", [{ type:"note", s:A.STOPS[0] }]);
  for (const d of Object.values(A.DRILLS)) for (const x of d.items) for (const typed of [false, true]) shows(A.drill(x, typed));
  const before = { ...A.S.done }, words = { ...A.S.words }; A.STOPS.forEach((s, i) => { A.legsOf(i).forEach(l => { A.S.done[i + "-" + l] = 1; }); s.words.forEach(w => { A.S.words[A.key(w[0])] = [1, 1, 1]; }); });
  let made = 0; for (const line of A.STOPS.flatMap(A.linesOf)) for (const heard of [false, true]) { const st = A.cloze(line, heard, false); if (st) { made++; shows(st); } } assert.ok(made > 1500); assert.equal(A.gaps(12).length, 12);
  for (const l of [1, 2, 3, 4, 5]) { const e = A.exam(l); assert.equal(e.length, 20); e.forEach(shows); } A.POINTS.forEach(n => { const b = A.block(n); assert.equal(b.length, 4); b.forEach(shows); });
  A.DRAWN.forEach((_, n) => A.drawnLesson(n).forEach(shows)); A.HAND.forEach((_, n) => A.handLesson(n).forEach(shows)); A.tracks().forEach(shows);
  A.STORIES.forEach((s, n) => { for (const x of [...s[2].flatMap(l => l[0].split(" ")), ...s[3].flatMap(q => [q[2], ...q[3]])]) assert.ok(A.PICS[x] || /^[+→✕?!❤]$/.test(x), x); A.story(n).forEach(shows); });
  for (const s of A.SITUATIONS) { assert.ok(A.CAST[s.who] && s.after < A.STOPS.length && s.rows.length === 4, s.title); s.scene.turns.forEach(t => { assert.ok(t.opts.some(o => o[4]), `${s.title}: no way on`); t.opts.forEach(o => { assert.equal(o.length, 5, s.title); assert.ok(o[2] in voiced, `no recording: ${o[2]}`); assert.ok(t.say[0] in voiced); }); }); A.situation(s).forEach(shows); }
  for (const r of A.READS) { r.qs.forEach(q => assert.equal(new Set([q[1], ...q[2]]).size, 3, r.title)); A.BUILD.read(r).forEach(shows); }
  A.ACT.quit(); A.setTab("practice"); for (const k of Object.keys(A.CORNERS)) { A.setCorner(k); assert.ok(!/undefined|NaN/.test(main.innerHTML), k); }
  // Finding a level: all right moves on, then two mistakes stop it, and jumping ahead spreads the reviews out.
  for (const k in A.S.done) if (!(k in before)) delete A.S.done[k]; for (const m of ["words", "hear", "make"]) for (const k in A.S[m]) if (!(k in words)) delete A.S[m][k];
  A.ACT.jump({ dataset:{ n:3 } }); assert.ok(A.stopDone(2)); assert.ok(!A.stopDone(3)); assert.equal(new Set(A.STOPS.slice(0, 3).flatMap(s => s.words).map(w => A.S.words[A.key(w[0])][1])).size > 2, true);
  const c1 = A.copy({ checks:{ 1:[85, 9], 7:[90, 1], 2:[140, 1] } }); assert.deepEqual(JSON.stringify(c1.checks), '{"1":[85,9]}'); assert.equal(A.absorb(c1, { checks:{ 1:[70, 99] } }), false); }
for (const k of A.CLOSE.flat()) assert.ok(A.PICS[k], `no picture for ${k}`);
for (const w of A.PICTURED) for (let i = 0; i < 20; i++) { const s = A.toPic(w), f = A.fromPic(w, A.PICTURED.slice(0, 6)); assert.equal(s.opts.length, 4, w[0]); assert.equal(f.opts.length, 4, w[0]); assert.equal(new Set(s.opts.map(o => !A.PHOTOS[o])).size, 1, w[0]);
  for (const o of [...s.opts, ...f.opts.map(A.key)]) assert.ok(o === A.key(w[0]) || !A.CLOSE.some(g => g.includes(o) && g.includes(A.key(w[0]))), `${w[0]} beside ${o}`); }
for (const k of Object.keys(A.PHOTOS)) assert.ok(fs.existsSync(new URL(`app/photo/${Object.keys(A.PICS).indexOf(k)}.webp`, import.meta.url)), `no photo file for ${k}`);
// The first reading lessons only use letters already met, and the sound English eyes expect is never the right one.
{ const met = new Set(); A.BLENDS.forEach((b, n) => { const own = A.STOPS[n].letters; assert.equal(b.groups.map(g => g.l).join("").length, own.length, A.STOPS[n].en); 
  for (const g of b.groups) { [...g.l].forEach(l => { assert.ok(own.some(x => x[0] === l), l); met.add(l.toLowerCase()); }); assert.ok(g.l.length < 5); for (const [ru] of [g.join, ...g.words]) { stress(ru); assert.ok([...A.key(ru)].every(c => c === " " || met.has(c)), `${ru}: a letter nobody has met`); } }
  b.read.forEach(([ru]) => { stress(ru); assert.ok([...A.key(ru)].every(c => met.has(c)), ru); }); for (const l of own) assert.notEqual(A.TRAPS[l[0]], l[2], l[0]); }); }
// Every drill sentence opens somewhere on the line.
for (const d in A.DRILLS) { const last = A.deckItems(d, A.STOPS.length); assert.equal(last.length, A.DRILLS[d].items.length, `${d}: ${A.DRILLS[d].items.filter(x => !last.includes(x)).map(x => x[0] + x[1]).slice(0, 5)}`); }
// Mistakes are named: what is missing, too much, swapped or in the wrong order.
{ const { spelling:sp, wording:wo } = A; assert.match(sp("масква", "Москва'"), /still written о/); assert.match(sp("горот", "го'род"), /Here д sounds like т/); assert.match(sp("чат", "чай"), /not т/); assert.match(sp("пит", "пить"), /soft sign/); assert.match(sp("чаай", "чай"), /too many/); assert.match(sp("ййй", "спаси'бо"), /^You wrote “ййй”\.$/);
  assert.match(wo(["чай", "я", "хочу"], ["Я хочу' чай"]), /another order/); assert.match(wo(["я", "чай"], ["Я хочу' чай"]), /Missing: .*хочу/); }
// Progress moved by hand arrives whole, and a damaged code changes nothing.
{ const code = await A.packUp(), back = await A.unpack(code); assert.equal(JSON.stringify(back.words), JSON.stringify(JSON.parse(JSON.stringify(A.S.words)))); await assert.rejects(async () => A.unpack(code.slice(0, code.length >> 1))); }
console.log(`ok: ${A.FORMS.size} word forms, ${Object.values(A.DRILLS).flatMap(d => d.items).length} drill sentences, ${A.DRAWN.flatMap(d => d[3]).length} drawings, ${A.STORIES.length} picture stories, ${Object.keys(A.PICS).length} pictures`);
