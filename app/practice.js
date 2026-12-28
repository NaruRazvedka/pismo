// Everything outside the journey: word cards, drills, gaps, listening, handwriting, level checks and conversation.

/* ---------- Word cards: tap any word ---------- */
const CASES = { N:"nominative, the subject", G:"genitive: of, from, without, none of", D:"dative: to someone, for someone", A:"accusative: what's acted on, or where to", I:"instrumental: with, by means of", P:"prepositional: in, on, about" };
const KINDS = { m:"he-word", f:"she-word", n:"it-word", p:"plural" }, WHO = ["", "я", "ты", "он, она'", "мы", "вы", "они'"], PAST = { m:"он", f:"она'", n:"оно'", p:"они'" };
const tagText = tag => { const extra = tag.match(/\((.*)\)/)?.[1], codes = tag.replace(/\(.*\)/, "").trim();
  const one = c => c === "!" ? "asking a friend to do it" : c === "!!" ? "asking politely, or asking several people" : /^\d$/.test(c) ? `goes with ${inline(WHO[c])}` : c[0] === "h" ? `past, goes with ${inline(PAST[c[1]])}`
    : c === "f*" ? "she-word: genitive, dative, instrumental or prepositional" : CASES[c] || `${KINDS[c[0]]}, ${CASES[c[1]]}`;
  return [...(codes ? codes.split("/").map(one) : []), ...(extra ? [inline(extra)] : [])].join("; or "); };
Object.assign(ACT, {
  gloss: async el => {
    const f = find(el.dataset.w), mine = S.words[f.k], box = $("#card"), tag = tagText(f.tag);
    box.innerHTML = `<div class="cardhead">${sayBtn(f.say)}<p class="big long">${R(f.say)}</p><button class="shut" data-act="shut" aria-label="Close">${icon("M6 6l12 12M18 6L6 18")}</button></div>${PICS[f.k] ? picture(f.k) : ""}
      <p class="means">${f.en}</p>${f.say !== f.lemma || tag ? `<p class="soft">${f.say !== f.lemma ? `A form of ${R(f.lemma)}${tag ? ": " : "."}` : ""}${tag ? tag + "." : ""}</p>` : ""}
      ${f.k ? mine ? `<p class="soft">It's in your words already.</p>` : `<button class="cta second" data-act="learn" data-k="${f.k}">Add to my words</button>` : `<p class="soft">A name.</p>`}${f.k ? `<button class="quiet wide" data-act="entry" data-w="${f.lemma}">All forms and examples</button>` : ""}`;
    box.showModal();
    const known = await loadIndex().catch(() => null);
    if (!box.open || $("#card .say")?.dataset.ru !== f.say) return;
    if (known?.[f.say] || voice) speak(f.say); else $("#card .say")?.remove();
  },
  shut: () => $("#card").close(),
  learn: el => { grade(el.dataset.k, true); save(); el.outerHTML = `<p class="soft" role="status">Added. It comes back for review tomorrow.</p>`; $("#card .shut").focus(); },
});

/* ---------- Grammar decks and gaps ---------- */
const some = (list, n) => shuffle(list).slice(0, n), capital = (s, yes) => yes ? cap(s) : s;
// A drill sentence waits until every word in it has turned up on the journey.
let debut; const metBy = (text, n) => { if (!debut) { debut = new Map(); STOPS.forEach((s, i) => [...s.words, ...s.note.rows, ...s.builds, s.letter, ...(s.read?.lines || []), ...s.fills.map(f => [f[0] + " " + f[1]]), ...(s.change?.forms || []).map(f => [f[0] + " " + f[1]]), ...s.scene.turns.flatMap(t => [t.say, ...t.opts.flatMap(o => [[o[0]], [o[2]]])])].forEach(([ru]) => { for (const w of ru.match(/[а-яё][а-яё'-]*/gi) || []) { const f = find(w); if (f && !debut.has(f.lemma)) debut.set(f.lemma, i); } })); }
  return (text.match(/[а-яё][а-яё'-]*/gi) || []).every(w => { const f = find(w); return f && (!f.k || !(debut.get(f.lemma) > n)); }); };
const deckItems = (d, n = Math.max(lastRead(), 6)) => DRILLS[d].items.filter(x => x[5] <= n && metBy(x[0].replace("_", x[1]), n));
const drill = ([q, a, w, en, why], typed) => { const first = q[0] === "_", pair = [q.replace("_", capital(a, first)), en];
  return typed ? { ...write([a, en]), k:undefined, fill:q, pair, why } : pick({ q:"Which form fits?", fill:q, big:q, a:capital(a, first), w:some(w, 3).map(x => capital(x, first)), en, why, pair }); };
const FAMILY = new Map();
for (const f of FORMS.values()) FAMILY.set(f.lemma, [...FAMILY.get(f.lemma) || [], f]);
// Every line with a recording and a translation, from stations already finished.
const linesOf = s => [...s.builds, ...(s.read?.lines || []), ...s.note.rows, ...s.scene.turns.flatMap(t => [t.say, ...t.opts.filter(o => o[4]).map(o => [o[2], o[3]])])].filter(([ru, en]) => isRu(ru) && !ru.includes("=") && en && tokens(ru).length > 2);
// Two forms of one word that the same English could stand for: he read / she read, you / you.
const blurry = (a, b) => { const g = t => /^h/.test(t) ? "past" : /^(2|5|!)/.test(t) ? "you" : t; return g(a) === g(b); };
const cloze = ([ru, en], heard, typed) => {
  const spots = shuffle([...ru.matchAll(/[а-яё][а-яё'-]*/gi)]).map(m => [m[0], m.index, find(m[0])]).filter(([w, , f]) => f?.k && plain(w).length > 2).sort((a, b) => !!S.words[b[2].k] - !!S.words[a[2].k]);
  if (!spots.length) return null;
  const [w, at, f] = spots[0], up = w[0] !== w[0].toLowerCase(), q = ru.slice(0, at) + "_" + ru.slice(at + w.length), k = S.words[f.k] ? f.k : undefined, pair = [ru, en];
  const same = some((FAMILY.get(f.lemma) || []).filter(x => key(x.say) !== key(w) && (heard || !blurry(x.tag, f.tag))), 2), used = new Set([key(w), ...same.map(x => key(x.say))]);
  const rest = shuffle([...FORMS.values()]).filter(x => x.k && x.tag === f.tag && x.lemma !== f.lemma && S.words[x.k] && !alike([0, x.en], [0, f.en]) && !used.has(key(x.say)) && used.add(key(x.say)));
  const wrong = [...same, ...rest].slice(0, 3).map(x => capital(x.say, up));
  if (typed && canWrite([w])) return { ...write([w, en]), k, fill:q, pair };
  return wrong.length < 2 ? null : pick({ q: heard ? "Listen. Which word is missing?" : "Which word is missing?", fill:q, big:q, hear: heard ? ru : undefined, a:w, w:wrong, en: heard ? "" : en, k, skill: heard ? "hear" : "words", pair });
};
const gaps = n => { const from = STOPS.filter((_, i) => stopDone(i)), out = []; for (const line of shuffle((from.length ? from : [STOPS[0]]).flatMap(linesOf))) { const st = cloze(line, out.length % 2 === 1, from.length > 7 && out.length % 6 === 4); if (st?.k && out.push(st) === n) break; } return out; };

/* ---------- Repeating a station ---------- */
// Words have their own reviews. This brings back the rest of a finished station, its grammar, sentences and conversation, as one mixed lesson that starts from memory instead of from the explanation.
// First after 3 days. With one slip at most it skips a step (16 days, then 90), two or three move it on by one, four or five back by one, and more bring it back tomorrow.
const settle = (i, missed) => { const [box, when] = S.again[i] || [2, 0], b = missed > 5 ? 1 : when > Date.now() ? 0 : missed > 3 ? Math.max(box - 1, 2) : Math.min(box + (missed > 1 ? 1 : 2), GAPS.length - 1); if (b) S.again[i] = [b, dueAt(b), Date.now()]; };
// One a day at most. Stations finished before repeats existed, or skipped by a level check, have no date yet and come after the ones that are due, oldest first.
const nextRepeat = () => {
  const dates = Object.entries(S.again); if (dates.some(([, a]) => new Date(a[2]).toLocaleDateString("sv") === dayKey())) return null;
  const ready = dates.filter(([i, a]) => a[1] <= Date.now() && stopDone(+i)).sort((a, b) => a[1][1] - b[1][1])[0]; if (ready) return +ready[0];
  const n = STOPS.findIndex((_, i) => stopDone(i) && !S.again[i]); return n < 0 ? null : n;
};
const refresher = i => {
  const s = STOPS[i], hard = (S.again[i]?.[0] || 0) > 3, typed = ([q, a]) => i > 5 && isRu(q) && !/=/.test(q) && canWrite([a]);
  const fills = some(s.fills, 4).map((f, n) => typed(f) && (hard || n % 2) ? drill(f, true) : BUILD.note({ ...s, fills:[f] })[1]);
  // Each sentence comes once, or an earlier question would give its answer away.
  const used = new Set(fills.map(f => key(f.pair[0]))), take = (list, n, text) => list.filter(x => !used.has(key(text(x)))).slice(0, n).map(x => (used.add(key(text(x))), x));
  const forms = s.change && legDone(i, "change") ? take(formsOf(s.change), 2, f => f.pair[0]) : [], builds = take(shuffle(s.builds), 4, b => b[0]);
  const heard = take(shuffle(linesOf({ ...s, builds:[] })).map(l => cloze(l, true)).filter(Boolean), 2, f => f.pair[0]);
  const weak = [...s.words].sort((a, b) => (S.words[key(a[0])]?.[0] || 0) - (S.words[key(b[0])]?.[0] || 0)).slice(0, 2);
  return [...shuffle([...fills, ...forms, ...builds.slice(0, 3).map((b, n) => i > 6 && (hard || !n) && !whichYou(b) ? write([b[0], b[1]], b[2]) : sentence(s, i)(b)), ...heard, ...weak.map((w, n) => (n ? listen : make)(w, s.words, i)), ...builds.slice(3).map(aloud)]), ...(s.letterWrong ? [line(s, i)] : [])];
};
ACT.repeat = el => { const i = +el.dataset.n; start("", `Repeat: ${STOPS[i].en}`, refresher(i), { repeat:i }); };

/* ---------- Three ways to use a whole sentence ---------- */
// Right or wrong: the grammar questions again, but this time nothing says which word to look at.
const mistakes = s => s.fills.filter(([q]) => isRu(q) && !/=/.test(q)).map(([q, a, w, en, why]) => { const bad = Math.random() < .5, answers = ["It matches", "Something's wrong"]; return pick({ q:"Does the Russian match the English?", big:q.replace("_", bad ? w[Math.random() * w.length | 0] : a), check:true, nohint:true, a:answers[+bad], w:[answers[+!bad]], pair:[q.replace("_", a), en], en, why }); });
// The same line with no spaces, as it sounds.
const joinedLines = s => s.builds.filter(([ru]) => tokens(ru).length > 2 && plain(ru).length < 27).map(([ru, en]) => ({ type:"split", ru, en }));
KEYS.split = "Click the first letter of each word, Enter checks.";
VIEW.split = s => { s.cuts ??= []; return `${H("Listen. Tap the first letter of each new word.")}<div class="stage"><div class="ask">${sayBtn(s.ru)}${sayBtn(s.ru, "mini", .65)}</div><p class="big long run" lang="ru">${[...tokens(s.ru).join("")].map((c, i) => `<button data-act="cut" data-n="${i}" aria-pressed="${s.cuts.includes(i)}" ${i ? "" : "disabled"}>${c}</button>`).join("")}</p><p class="lat">${s.en}</p></div>`; };
AFTER.split = s => { $("#foot").innerHTML = `<button class="cta" id="check" data-act="cutDone" ${s.cuts.length ? "" : "disabled"}>${t("check")}</button>`; speak(s.ru); };
ACT.cut = el => { const { cuts } = run.steps[run.i], n = +el.dataset.n, at = cuts.indexOf(n); at < 0 ? cuts.push(n) : cuts.splice(at, 1); el.setAttribute("aria-pressed", at < 0); $("#check").disabled = !cuts.length; };
ACT.cutDone = () => { const s = run.steps[run.i], got = [...s.cuts].sort((a, b) => a - b).join(); let n = 0; const ok = tokens(s.ru).slice(0, -1).map(w => n += w.length).join() === got; main.querySelectorAll(".run button").forEach(b => b.disabled = true); if (!ok) again(s); verdict(ok, [s.ru, s.en]); };
// Say a sentence while it disappears, until all of it comes from memory.
KEYS.fade = "Enter hides more words.";
VIEW.fade = s => { const words = s.ru.split(" "), gone = i => s.hide === 3 || (s.hide === 2 && i !== words.length - 1) || (s.hide === 1 && i % 2 === 1); return `${H(["Listen and say it.", "Say all of it again.", "Again, with almost nothing to read.", "Now from memory."][s.hide])}<div class="stage tall"><p class="big long fading" id="model">${words.map((w, i) => `<span class="${gone(i) ? "hid" : ""}">${R(w)}</span>`).join(" ")}</p><p class="lat">${s.en}</p>${s.hide < 3 ? sayBtn(s.ru) : ""}</div>`; };
AFTER.fade = s => { $("#foot").innerHTML = `<button class="cta" data-act="${s.hide < 3 ? "fade" : "unfade"}">${s.hide < 3 ? "I've said it. Hide some words" : "I've said it. Show me"}</button>`; if (!s.hide) speak(s.ru); };
ACT.fade = () => { run.steps[run.i].hide++; step(); };
ACT.unfade = () => { main.querySelectorAll(".hid").forEach(x => x.classList.remove("hid")); ACT.model(); };
const finished = () => STOPS.filter((_, i) => stopDone(i)), midway = () => finished().flatMap(s => s.builds).filter(b => tokens(b[0]).length > 2 && tokens(b[0]).length < 7);
Object.assign(ACT, {
  mistakes: () => start("", "Right or wrong", some(finished().flatMap(mistakes), 12)),
  split: () => start("", "Where words begin", some(finished().flatMap(joinedLines), 8)),
  fades: () => start("", "From memory", some(midway(), 5).map(([ru, en]) => ({ type:"fade", ru, en, hide:0 }))),
});

/* ---------- Everyday situations and the reading shelf ---------- */
// The useful lines, the conversation, then each line again when only its English is given.
const situation = s => { const talk = { type:"scene", s, turn:0, log:[], tried:[] }; newTurn(talk);
  return [{ type:"meet", c:s.rows, q:"Lines you'll need. Tap each one and say it aloud." }, talk, ...shuffle(s.rows).flatMap((r, i) => [pick({ q:"How do you say this?", big:r[1], a:r[0], w:s.rows.filter(x => x !== r).map(x => x[0]), pair:r }), ...(i < 2 ? [{ type:"fade", ru:r[0], en:r[1], hide:0 }] : [])])]; };
Object.assign(ACT, {
  life: el => start("", SITUATIONS[el.dataset.n].title, situation(SITUATIONS[el.dataset.n]), { mark:"life-" + el.dataset.n }),
  shelfread: el => start("", READS[el.dataset.n].title, BUILD.read(READS[el.dataset.n]), { mark:"shelf-" + el.dataset.n }),
});
const opened = (list, met) => list.map((s, n) => [s, n]).filter(([s]) => s.after <= met + 1);

/* ---------- Listen along ---------- */
let slow = false, veiled = true;
const tracks = () => STOPS.flatMap((s, i) => !stopDone(i) ? [] : [...(s.read ? [{ type:"radio", title:s.read.title, where:s.en, lines:s.read.lines }] : []), { type:"radio", title:s.scene.goal, where:s.en, lines:s.scene.turns.flatMap(t => { const o = t.opts.find(o => o[4]); return [t.say, [o[0], o[1]], [o[2], o[3]]]; }) }]).reverse().concat(READS.flatMap((r, n) => S.done["shelf-" + n] ? [{ type:"radio", title:r.title, where:r.kind, lines:r.lines }] : []));
KEYS.radio = "Numbers play a line, Enter skips to the next recording.";
VIEW.radio = s => `<h2 class="title" tabindex="-1">${s.title}</h2><p class="soft">${s.where}. Listen first, then check the words. Tap a line for its English.</p><div class="dials"><button class="cta" data-act="replay">Play</button><button class="cta second" data-act="veil" aria-pressed="${!veiled}">${veiled ? "Show the words" : "Hide the words"}</button><button class="cta second" data-act="slow" aria-pressed="${slow}">${slow ? "Normal speed" : "Slower"}</button></div><div class="${veiled ? "veil" : ""}" id="veil">${readLines(s.lines)}</div>`;
AFTER.radio = () => { $("#foot").innerHTML = `<button class="cta second" data-act="next">Next recording</button>`; ACT.replay(); };
ACT.replay = async () => { const s = run.steps[run.i]; if (await ACT.all() && run?.steps[run.i] === s) { if (!s.heard) { s.heard = true; point(); keep(); } const at = wanted; setTimeout(() => { if (at === wanted && run?.steps[run.i] === s && !$("#card").open) ACT.next(); }, 1200); } };
ACT.veil = () => { veiled = !veiled; $("#veil").classList.toggle("veil", veiled); const b = $("[data-act=veil]"); b.textContent = veiled ? "Show the words" : "Hide the words"; b.setAttribute("aria-pressed", !veiled); };
ACT.slow = el => { slow = !slow; el.textContent = slow ? "Normal speed" : "Slower"; el.setAttribute("aria-pressed", slow); ACT.replay(); };

/* ---------- Handwriting ---------- */
// [letters, what to look for, words to read and write]. Grouped by the movement of the pen.
const HAND = [
  ["и ш п т", "Handwritten т looks like an English m, п like an n and и like a u. Count the strokes: и has two, т and ш have three.", ["тут", "пишу"]],
  ["а о с е", "These four look much as they do in English handwriting.", ["это", "письмо"]],
  ["г р н к", "Handwritten г is a small backwards s. It has no corner at all.", ["нет", "кто"]],
  ["л м я ы", "Л, м and я all start with a small hook at the bottom, so they don't blur into the letter before.", ["мы", "семья"]],
  ["д у з б", "Handwritten д looks like an English g, and б has a tail that curls over to the right.", ["друг", "дом"]],
  ["в ь ъ ч", "Handwritten в is a tall loop, like an English b with a waist.", ["вечер", "чай"]],
  ["ж х ф э ю", "Take ж in one go: a curve, a straight stroke, a curve.", ["хлеб", "жить"]],
  ["ц щ й ё", "Ц and щ are и and ш with a small loop below the line.", ["ещё", "мой"]],
];
const LOOKALIKES = { т:"мшп", п:"ниг", и:"упш", д:"узб", г:"чзс", ш:"тищ", в:"бдь", б:"вдо", м:"лтя", л:"мяа", у:"дчз", з:"эуг", ь:"ъыв", ъ:"ьыв", ц:"щич", щ:"цшт", й:"иуц", ё:"еэс" };
const FONT = "'Marck Script', cursive";
const handLesson = n => { const [letters, , words] = HAND[n], ls = letters.split(" ");
  const read = (c, wrong) => pick({ q:"What does this say?", hand:true, big:c, a:c, w:wrong, pair:["", ""], why:`In print this is “${c}”.` });
  return [{ type:"handnote", n }, ...ls.map(c => ({ type:"trace", c })), ...shuffle(ls).map(c => read(c, some([...(LOOKALIKES[c] || "аоеснр".replace(c, ""))], 3))),
    ...words.map(w => read(w, some([...COURSE.values()].map(x => plain(x[0]).toLowerCase()).filter(x => x !== w && !/\s/.test(x) && Math.abs(x.length - w.length) < 2), 3))), ...words.map(c => ({ type:"trace", c }))]; };
KEYS.trace = "Draw with the mouse or a finger."; KEYS.handnote = "Enter continues.";
VIEW.handnote = s => `<h2 class="title" tabindex="-1">Handwritten ${HAND[s.n][0].split(" ").join(", ")}</h2><p>${HAND[s.n][1]}</p><div class="abc four">${HAND[s.n][0].split(" ").map(c => `<div class="pairup"><b class="cursive" lang="ru">${"ьъы".includes(c) ? c : c.toUpperCase() + c}</b><small lang="ru">${c}</small></div>`).join("")}</div>`;
AFTER.handnote = () => { $("#foot").innerHTML = cont("Try it"); };
VIEW.trace = s => `${H(s.c.length > 1 ? "Write this word over the pale one." : "Write this letter over the pale one.")}<div class="stage"><p class="soft">In print: <b lang="ru">${s.c}</b></p><canvas id="pad" width="640" height="400" role="img" aria-label="Writing space for ${s.c}"></canvas></div>`;
let ink = [];
// As large as the pad allows, and centred. Returns [font size, x, y of the writing line].
const fit = c => { const g = $("#pad").getContext("2d"); g.font = `100px ${FONT}`; g.textAlign = "left"; const m = g.measureText(c), w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, k = Math.min(540 / w, 300 / h); return [100 * k, 320 - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2 * k, 200 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2 * k]; };
const glyph = (g, c, [size, x, y], stroke) => { g.font = `${size}px ${FONT}`; g.textAlign = "left"; g.lineJoin = "round"; if (stroke) { g.lineWidth = stroke; g.strokeText(c, x, y); } g.fillText(c, x, y); };
const strokes = (g, wide) => { g.lineCap = g.lineJoin = "round"; g.lineWidth = wide; for (const line of ink) { g.beginPath(); line.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); if (line.length === 1) g.lineTo(line[0][0] + .1, line[0][1]); g.stroke(); } };
function paint() { const pad = $("#pad"), g = pad.getContext("2d"), c = run.steps[run.i].c, at = fit(c); g.clearRect(0, 0, 640, 400); g.strokeStyle = "#47413d"; g.lineWidth = 2; g.beginPath(); g.moveTo(20, at[2] + 1); g.lineTo(620, at[2] + 1); g.stroke(); g.fillStyle = "#5b544d"; glyph(g, c, at); g.strokeStyle = "#f394a0"; strokes(g, 16); $("#check").disabled = $("[data-act=wipe]").disabled = !ink.length; }
// How much of the letter is covered, and how much ink strays off it. Compared at full size, pixel by pixel.
const judge = c => { const size = fit(c), layer = draw => { const cv = document.createElement("canvas"); cv.width = 640; cv.height = 400; const g = cv.getContext("2d", { willReadFrequently:true }); draw(g); return g.getImageData(0, 0, 640, 400).data; };
  const want = layer(g => glyph(g, c, size)), near = layer(g => glyph(g, c, size, 44)), wide = layer(g => strokes(g, 40)), thin = layer(g => strokes(g, 6)); let all = 0, hit = 0, drawn = 0, off = 0;
  for (let i = 3; i < want.length; i += 4) { if (want[i] > 127) { all++; if (wide[i] > 127) hit++; } if (thin[i] > 127) { drawn++; if (near[i] < 128) off++; } } return [hit / all, off / Math.max(drawn, 1)]; };
AFTER.trace = async s => { ink = []; const word = s.c.length > 1;
  $("#foot").innerHTML = `<button class="cta" id="check" data-act="traced" disabled>${t("check")}</button><button class="cta second" data-act="wipe" disabled>Clear</button><button class="quiet wide" data-act="next">Skip this one</button>`;
  try { await document.fonts.load(`100px ${FONT}`, s.c); } catch {}
  const pad = $("#pad"); if (!pad || run.steps[run.i] !== s) return; paint();
  const at = e => { const b = pad.getBoundingClientRect(); return [(e.clientX - b.x) * 640 / b.width, (e.clientY - b.y) * 400 / b.height]; };
  pad.onpointerdown = e => { if (!e.isPrimary) return; pad.setPointerCapture(e.pointerId); ink.push([at(e)]); paint(); };
  pad.onpointermove = e => { if (e.isPrimary && ink.length && pad.hasPointerCapture(e.pointerId)) { ink.at(-1).push(at(e)); paint(); } };
};
ACT.wipe = () => { ink = []; paint(); };
ACT.traced = () => { const s = run.steps[run.i], [cover, off] = judge(s.c);
  if (cover < .8) return toast("Part of the pale letter is still showing. Go over the rest.");
  if (off > .25) return toast("A lot of that is outside the letter. Clear it and stay on the pale line.");
  $("#pad").onpointerdown = null; verdict(true, ["", ""], s.c.length > 1 ? "That's readable handwriting." : "That's the shape."); };

/* ---------- Level checks and finding a level ---------- */
const AREAS = { read:"Reading", hear:"Listening", grammar:"Grammar", write:"Writing" };
const inArea = (area, steps) => steps.map(s => ({ ...s, area }));
const clozes = (lines, n) => { const out = []; for (const x of shuffle(lines)) { const st = cloze(x, true); if (st && out.push(st) === n) break; } return out; };
const exam = l => { const from = STOPS.filter((_, i) => level(i) === l), words = from.flatMap(s => s.words), lines = from.flatMap(linesOf), build = s => s.builds.map(sentence(s, STOPS.indexOf(s)));
  return [...inArea("read", some(from.filter(s => s.read), 5).map(s => some(BUILD.read(s).slice(1), 1)[0])),
    ...inArea("hear", [...some(words, 3).map(w => listen(w, words)), ...clozes(lines, 2)]),
    ...inArea("grammar", [...some(from.flatMap(s => BUILD.note(s).slice(1)), 3), ...some(from.filter(s => s.change).flatMap(s => formsOf(s.change)), 2)]),
    ...inArea("write", [...some(words.filter(canSpell), 3).map(w => write(w)), ...some(from.flatMap(build), 2)])]; };
// To find a level, four questions from every third station until two of them go wrong.
const POINTS = STOPS.map((_, i) => i).filter(i => i % 3 === 2);
const block = n => { const from = STOPS.slice(n - 2, n + 1), words = from.flatMap(s => s.words), [a, b, c] = shuffle(words.filter(canSpell));
  return inArea("read", [ruEn(a, words), listen(b, words), some(from.flatMap(s => BUILD.note(s).slice(1)), 1)[0], n > 4 ? write(c) : enRu(c, words)]); };
function marked(ok, pair) { const a = run.test[run.steps[run.i].area] ??= [0, 0]; a[1]++; if (ok) { a[0]++; point(); } else run.missed.push(pair); keep(); ACT.next(); }
function result() {
  const right = Object.values(run.test).reduce((n, a) => n + a[0], 0), asked = run.steps.length, missed = run.missed.filter(p => p[0]);
  const wrongs = missed.length ? `<h2>Worth another look</h2><div class="rows">${missed.map(([ru, en]) => isRu(ru) && !ru.includes("=") ? row(ru, en) : `<div><span><b>${inline(ru)}</b><small>${en}</small></span></div>`).join("")}</div>` : "";
  if (run.spot !== undefined) {
    if (right - run.before >= 3 && run.spot + 1 < POINTS.length) { run.before = right; run.steps.push(...block(POINTS[++run.spot])); run.total = run.steps.length; return step(); }
    const n = right - run.before >= 3 ? POINTS.at(-1) + 1 : POINTS[run.spot] - 2, here = current()?.[0] ?? STOPS.length, words = STOPS.slice(0, n).flatMap(s => s.words).filter(w => !S.words[key(w[0])]).length, to = Math.min(n, STOPS.length - 1);
    main.innerHTML = `<div class="wrap duo end"><div class="cheer">${dog("cheer")}</div><div>${n <= here ? `<h1>${here ? "You're in the right place" : "Start from the first station"}</h1><p>${here ? `The questions got hard at about ${STOPS[to].en}, so carry on from where you are.` : "The very beginning suits you best, and the first letters go quickly."}</p>`
      : `<h1>Start at ${STOPS[to].en}</h1><p>You handled everything before station ${n + 1}. If you start there, stations 1 to ${n} are marked as done and their ${words} words join your reviews, 12 a day, so any gaps show up. You can still ride the earlier stations.</p>`}
      <div class="acts">${n > here ? `<button class="cta" data-act="jump" data-n="${n}">Start at ${STOPS[to].en}</button>` : ""}<button class="cta second" data-act="quit">${n > here ? "Keep my place" : t("finish")}</button></div>${wrongs}</div></div>`;
  } else {
    const pct = Math.round(right / asked * 100), pass = pct >= PASS, l = run.level, best = S.checks[l]?.[0] || 0;
    if (pct > best) S.checks[l] = [pct, Date.now()]; save();
    main.innerHTML = `<div class="wrap duo end"><div class="cheer">${dog(pass ? "cheer" : "happy")}${pass ? scraps() : ""}</div><div><h1>${pass ? `You passed ${LEVELS[l]}` : `${pct}% on ${LEVELS[l]}`}</h1><p>${pass ? `${right} of ${asked} right.` : `${right} of ${asked} right. You need ${PASS}% to pass, and the questions change each time.`}</p>
      <ul class="plan skills">${Object.entries(run.test).map(([a, [r, n]]) => `<li><span>${AREAS[a]}</span><i style="width:${r / n * 100}%"></i><b>${r} of ${n}</b></li>`).join("")}</ul><div class="acts"><button class="cta" data-act="quit">${t("finish")}</button></div>${wrongs}</div></div>`;
  }
  try { localStorage.removeItem(HOLD); } catch {}
  main.scrollTop = 0;
}
Object.assign(ACT, {
  place: () => start("", "Find my level", block(POINTS[0]), { test:{}, missed:[], spot:0, before:0 }),
  exam: el => start("", `${LEVELS[el.dataset.n]} check`, exam(+el.dataset.n), { test:{}, missed:[], level:+el.dataset.n }),
  jump: el => { let n = 0; const now = Date.now(); for (const [i, s] of STOPS.slice(0, el.dataset.n).entries()) { legsOf(i).forEach(l => { S.done[i + "-" + l] = 1; }); for (const w of s.words) { const k = key(w[0]); if (!S.words[k]) { const at = new Date(now + DAY * (1 + (n++ / 12 | 0))).setHours(4, 0, 0, 0); for (const m in SKILLS) S[m][k] = [2, at, now]; } } } tab = "journey"; ACT.quit(); },
  drill: el => { const d = el.dataset.k; start("", DRILLS[d].title, some(deckItems(d), 12).map((x, i) => drill(x, lastRead() > 5 && i % 3 === 2))); },
  gaps: () => start("", "Fill the gap", gaps(12)),
  radio: () => { veiled = true; start("", "Listen along", tracks()); },
  hand: el => start("", "Handwriting", handLesson(+el.dataset.n), { mark:"hand-" + el.dataset.n }),
});

/* ---------- Saying it: the browser's own speech recognition, where the app allows it ---------- */
const Ear = window.SpeechRecognition || window.webkitSpeechRecognition;
let deaf = false; // the browser has the button but no service behind it, as in Brave
const canHear = () => !!Ear && !deaf;
const NOEAR = { "not-allowed":"The microphone is blocked for this page. Allow it in the browser's settings, then try again.", "audio-capture":"No microphone was found on this device.", network: /iPhone|iPad/.test(navigator.userAgent) ? "Voice input didn't start. Turn on Dictation in Settings, General, Keyboard, or open Pismo in Safari." : "This browser can't turn speech into text. Chrome, Edge and Safari can." };
NOEAR["service-not-allowed"] = NOEAR["language-not-supported"] = NOEAR.network;
// Every microphone button listens through this. A second tap ends the listening, and anything that makes a sound or leaves the screen cancels it.
// got receives the browser's guesses, best first. quiet: the app started it by itself, so silence is no news.
function listenFor(el, got, quiet) {
  if (hearing?.el === el) return hearing.stop();
  hush(); wanted++;
  const ear = new Ear(), label = el.innerHTML; Object.assign(ear, { lang:"ru-RU", maxAlternatives:3, el });
  const end = (m, lost) => { const mine = hearing === ear; if (mine) hearing = null; if (el.isConnected) { el.innerHTML = label; el.classList.remove("live"); } if (!mine) return; if (lost && navigator.onLine !== false) deaf = true; if (m && !quiet) toast(m); if (lost && run?.steps[run.i].type === "talk") retype(); };
  ear.onresult = e => { const heard = [...e.results[0]].map(a => a.transcript.trim()).filter(Boolean), mine = hearing === ear; if (!heard.length) return; end(); if (mine) got(heard); };
  ear.onerror = e => end(NOEAR[e.error] || "I didn't hear anything. Tap and try again.", NOEAR[e.error] === NOEAR.network);
  ear.onend = () => end("I didn't hear anything. Tap and try again.");
  hearing = ear; el.textContent = "Listening… tap when you've finished"; el.classList.add("live");
  try { ear.start(); } catch { end("The microphone didn't start. Try again."); }
}
ACT.listenToMe = el => { const s = run.steps[run.i];
  listenFor(el, said => { const heard = said.map(x => new Set(tokens(x))), want = tokens(s.ru), nots = has => ["не", "нет"].map(has).join(), got = heard.filter(h => nots(w => h.has(w)) === nots(w => want.includes(w))).map(h => want.filter(w => h.has(w) || h.has(w.replace(/ё/g, "е")))).sort((a, b) => b.length - a.length)[0] || [];
    got.length / want.length >= .7 ? verdict(true, [s.ru, s.en], got.length < want.length ? "Understood, with a word or two unclear." : "Every word was understood.") : toast(got.length ? `Only this came through: ${got.join(" ")}. Listen and try again.` : "That wasn't understood. Say it a little slower."); });
};
// Which of the offered lines was said: the one that shares most of its words, if it stands out from the others.
const saidWhich = (said, lines) => { const flat = x => tokens(x).map(w => w.replace(/ё/g, "е")), like = l => { const want = flat(l); return Math.max(...said.map(h => { const has = flat(h); return 2 * want.filter(w => has.includes(w)).length / (want.length + has.length || 1); })); };
  const [best, next] = lines.map((l, i) => [like(l), i]).sort((a, b) => b[0] - a[0]); return best && best[0] >= .5 && best[0] - (next?.[0] ?? 0) >= .1 ? best[1] : -1; };
ACT.answer = el => { const s = run.steps[run.i], open = s.order.filter(i => !s.tried.includes(i));
  listenFor(el, said => { const n = saidWhich(said, open.map(i => s.s.scene.turns[s.turn].opts[i][0])); n < 0 ? toast(`That came through as “${safe(said[0])}”. Say one of the lines, or tap it.`) : ACT.reply(main.querySelector(`[data-act=reply][data-n="${open[n]}"]`)); }); };
// Where the browser can't listen, it can still record: hear yourself, then the model. The recording is never stored.
const canRecord = () => !window.claude && !!navigator.mediaDevices?.getUserMedia && !!window.MediaRecorder;
let myTape = null;
const playback = async () => { hush(); const at = ++wanted, s = run.steps[run.i], url = URL.createObjectURL(myTape), then = () => { URL.revokeObjectURL(url); if (at === wanted) speak(s.ru); }; player.src = url; player.playbackRate = 1; player.addEventListener("ended", then, { once:true }); player.play().catch(then); };
ACT.playback = playback;
ACT.record = async el => { if (tape) return tape.stop();
  hush(); wanted++; const s = run.steps[run.i], here = () => run?.steps[run.i] === s; let mic; el.disabled = true;
  try { mic = await navigator.mediaDevices.getUserMedia({ audio:true }); } catch (e) { el.disabled = false; return toast(e.name === "NotFoundError" ? NOEAR["audio-capture"] : NOEAR["not-allowed"]); }
  const off = () => mic.getTracks().forEach(x => x.stop()); if (!here()) return off();
  const parts = [], mine = tape = new MediaRecorder(mic), stop = setTimeout(() => tape === mine && mine.stop(), 15000);
  mine.ondataavailable = e => parts.push(e.data);
  mine.onstop = () => { clearTimeout(stop); off(); tape = null; if (!here() || document.hidden) { if (el.isConnected) step(); return; } myTape = new Blob(parts, { type:mine.mimeType }); ACT.model(); $("#foot").insertAdjacentHTML("beforeend", `<button class="quiet wide" data-act="playback">Hear yourself again, then the model</button>`); playback(); };
  mine.start(); el.disabled = false; el.classList.add("live"); el.textContent = "Recording… tap when you've finished"; };

/* ---------- Conversation: Claude plays someone from the story ---------- */
const TALKS = [ // who, title, what the learner is doing, station needed, the first line
  ["galya", "Buy something at the station", "You sell pies, tea and water on a platform. The learner wants to buy something. Agree on what, how many and the price.", 5, ["Здра'вствуйте! Что вы хоти'те?", "Hello! What would you like?"]], ["lena", "Get to know Lena", "You're a student sharing a train compartment. Ask the learner about their name, family, work and where they're going.", 6, ["Приве'т! Я Ле'на. А как тебя' зову'т?", "Hi! I'm Lena. What's your name?"]],
  ["anton", "Order dinner", "You're a waiter in the dining car. Take an order for food and drink, recommend one dish and bring the bill.", 7, ["До'брый ве'чер! Что вы бу'дете зака'зывать?", "Good evening! What would you like to order?"]], ["oleg", "Ask the way", "You're a passer-by in Krasnoyarsk. The learner is looking for a hotel, a shop or the station. Give short directions.", 9, ["Здра'вствуйте! Вы что'-то и'щете?", "Hello! Are you looking for something?"]],
  ["boris", "Say what hurts", "You're worried about the learner, who doesn't feel well. Ask what hurts and since when, and suggest the pharmacy or a doctor.", 13, ["Приве'т! Что с тобо'й? Что боли'т?", "Hi! What's wrong? What hurts?"]], ["rita", "Choose a winter hat", "You sell hats at a market. Help the learner choose by colour, size, warmth and price.", 18, ["Здра'вствуйте! Каку'ю ша'пку вы и'щете?", "Hello! What kind of hat are you looking for?"]],
  ["timur", "Make plans for the weekend", "You're a student in Tomsk. Agree with the learner on what to do, on which day and at what time.", 19, ["Здра'вствуйте! Что вы де'лаете в суббо'ту?", "Hello! What are you doing on Saturday?"]], ["anya", "Talk about the wedding", "You're organising a wedding. Ask the learner about guests, music and food, and what they'd do in your place.", 25, ["Здра'вствуйте! На сва'дьбе бу'дет мно'го госте'й. Каку'ю му'зыку вы лю'бите?", "Hello! There'll be a lot of guests at the wedding. What music do you like?"]],
  ["nina","Say hello to Nina","You're a neighbour on the train in Moscow. Greet the learner and ask how they are. Then check whether this is their seat. Accept a simple yes or no. Use only very short everyday phrases.",0,["Здра'вствуйте! Как дела'?","Hello! How are you?"]],
  ["tamara","Get your name right","You're the train attendant at the carriage door. Give your name and ask for the learner's. Repeat it back to check, then point out their seat. Use only very short everyday phrases.",1,["Я Тама'ра. А как вас зову'т?","I'm Tamara. What's your name?"]],
  ["lena","Find the theatre","You're a student looking at a map of Moscow with the learner. Point to a building and check whether it's the theatre. Ask where the metro is, then point to the restaurant for confirmation. Use only very short everyday phrases.",3,["Э'то теа'тр?","Is this the theatre?"]],
  ["oleg","Chat on the platform","You're a stranger sheltering from the rain on the platform. Ask how long the learner has been waiting, then where they're going. Say it was sunny when you left home. You live across the street.",10,["Вы давно' ждёте по'езд?","Have you been waiting long for the train?"]],
  ["galya","Take a call about a parcel","You're ringing from the post office. Check that the learner can hear you, then say a parcel has arrived from Moscow. Ask whether they'll collect it today or tomorrow. Remind them to bring their passport.",15,["Алло', вы меня' слы'шите?","Hello, can you hear me?"]],
  ["vera","Get in without a key","You're the learner's neighbour outside the block of flats. Neither of you has a key to the front door. Check who might be at home, then work out which flat to ring. You know everyone by name and nobody by number.",21,["У вас есть ключ от подъе'зда?","Have you got a key to the main entrance?"]],
  ["boris","Tell Boris what happened yesterday","You're a friend on the train. You slept through all the noise in the next compartment yesterday. Ask what happened, who made the noise and how it all ended. Let the learner invent the story.",28,["Что вчера' случи'лось в сосе'днем купе'?","What happened in the next compartment yesterday?"]],
  ["rita","Sort out two identical boxes","You sell gingerbread at the market. You and the learner have identical white boxes. Ask what theirs contains, open the box in your hands to find their things, then arrange a swap. Your box holds twelve gingerbread biscuits. Eleven, actually.",31,["Э'то ва'ша коро'бка и'ли моя'?","Is this your box or mine?"]],
  ["timur","Give Timur advice","You're a student moving into a tiny room. Ask the learner where to put the bed. Explain that the wardrobe door now won't open, then ask what to move. The wardrobe stays. It came with the room.",35,["Куда' лу'чше поста'вить крова'ть?","Where's the best place to put the bed?"]],
  ["anya","Persuade Anya to swap shifts","You're a colleague in the station café. The learner wants you to take their Saturday shift. Ask why, mention your plans for the beach and see which shift they'll take in return. Agree if you get Sunday off.",38,["Почему' вы не мо'жете рабо'тать в суббо'ту?","Why can't you work on Saturday?"]],
  ["misha","Keep the noise down","You're a guitarist rehearsing upstairs. Find out what the learner can hear downstairs, then ask when they need quiet. Agree on a time to finish. Mention that the singing comes from the flat below them.",43,["Тебе' меша'ет му'зыка?","Is the music bothering you?"]],
  ["anton","Interview for the night shift","You run a station café and need someone to work nights. Ask about the learner's experience, then what they'd do if a whole trainload of passengers arrived just before closing. Invite a question about the job.",47,["Вы ра'ньше рабо'тали по ноча'м?","Have you worked nights before?"]],
  ["pavel","Retell a film","You're a fellow passenger trying to remember a film the learner knows. Ask what it's about, what goes wrong and how it ends. You remember the music perfectly. It may be from another film.",52,["О чём э'тот фильм?","What's this film about?"]],
  ["yura","Disagree with a sailor","You're an icebreaker sailor in a café in Murmansk. Ask which is better, travelling by train or by ship. Argue for the other one, using the view from the window. Ask for a story from the learner's journey that might change your mind.",59,["Что лу'чше: е'хать на по'езде и'ли плыть на корабле'?","Which is better, travelling by train or by ship?"]]];
let ask = null, tts = null;
Promise.resolve(window.claude?.use?.("sample")).then(x => { ask = x; if (x && !run && tab === "practice") show(); }).catch(() => {});
Promise.resolve(window.claude?.use?.("tts")).then(x => { tts = x; }).catch(() => {});
const safe = s => String(s ?? "").replace(/<[^>]*>|[<>&"]/g, "").slice(0, 400);
// Resolves to "spoken" once all of it has been heard.
const sayNew = async (ru, rate = 1) => { if (!tts) return voice ? speak(ru, rate) : ""; hush(); wanted++; try { await tts.speak(plain(ru), { language:"ru", rate }); return "spoken"; } catch { return ""; } };
const CLOSE_TO = ["boris", "lena", "misha"]; // the characters who say ты
const brief = n => { const [who, title, scene] = TALKS[n], words = Object.keys(S.words).slice(-260).join(", ");
  return `You are ${CAST[who][1]}, a character in a Russian course, in a short role play called “${title}”. ${scene}
The learner is a ${LEVELS[level(Math.max(lastRead(), 0))].toLowerCase()}. Speak only Russian, one or two short sentences, at most 12 words, and end with a question while the talk goes on. Call the learner ${CLOSE_TO.includes(who) ? "ты" : "вы"}. ${ask.small ? "First react to what the learner just said, then move the scene on. You play only your own part: never ask the learner what only you can know, such as your prices. " : ""}Stay in character and never discuss other topics. ${ask.small ? "Use simple everyday words that a beginner knows, and correct, natural Russian." : `Prefer these words and their forms: ${words}.`}${ask.open ? "" : `
Put an apostrophe right after the stressed vowel of every Russian word with two or more syllables, except words with ё and the ending -нибудь, for example: Приве'т! Как дела'? Кто'-нибудь.`}
Answer with one JSON object and nothing else: {"ru":"your line","en":"its English",${ask.small ? "" : `"fix":"the learner's last message corrected, or empty if it was fine","why":"the reason in simple English, at most 15 words, or empty","mean":"the English of the corrected message, or empty",`}"done":false}. Set done to true when the talk has reached a natural end, after about 8 turns.${ask.small ? "" : " Accept missing stress marks, е for ё and small typing slips."}`; };
// A small model misses most mistakes while it also plays a part. Asked about the mistakes alone, it finds them.
const correcting = said => `You correct a beginner's Russian. They wrote: «${said}»
Check every ending: case, gender, number and verb form. Change only what is wrong, never the style, and don't make a short message longer.
Answer with one JSON object and nothing else: {"fix":"the whole message in correct Russian, the same if it was right","why":"the rule that was broken, in simple English, at most 15 words, or empty","mean":"the English of the corrected message"}`;
// It sometimes swaps the reply for another one: a correction has to keep every longer word, if only its beginning.
const keepsWords = (said, fix) => { const heads = s => (plain(s).toLowerCase().match(/[а-яё]+/g) || []).filter(w => w.length > 1).map(w => w.slice(0, 2)), kept = heads(fix); return heads(said.replace(/(?<![а-яё])[а-яё]{1,3}(?![а-яё])/gi, "")).every(h => kept.includes(h)); };
const jsonIn = text => JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
Object.defineProperty(KEYS, "talk", { get:() => voiced() ? "Enter starts and stops the microphone." : "Type with any keyboard: the keys follow the Russian layout shown. Enter sends." });
const PHONE = /iPhone|iPad/.test(navigator.userAgent), mouth = () => tts || voice;
let myKeys = false, typing = false; // myKeys: a phone's own keyboard brings its dictation along, for browsers that can't listen
const voiced = () => canHear() && !typing;
const STUCK = who => CLOSE_TO.includes(who) ? [["Повтори', пожа'луйста.", "Please say that again."], ["Ме'дленнее, пожа'луйста.", "Slower, please."], ["Я не понима'ю.", "I don't understand."], ["Скажи' э'то про'ще, пожа'луйста.", "Please say it more simply."]]
  : [["Повтори'те, пожа'луйста.", "Please say that again."], ["Ме'дленнее, пожа'луйста.", "Slower, please."], ["Я не понима'ю.", "I don't understand."], ["Скажи'те э'то про'ще, пожа'луйста.", "Please say it more simply."]];
const listens = ru => mouth() ? `<button data-act="sayNew" data-ru="${ru}">${EAR}Listen</button><button data-act="sayNew" data-rate=".75" data-ru="${ru}">Slower</button>` : "";
VIEW.talk = s => { const [who] = TALKS[s.n]; return `<div class="who">${face(who)}<p><b>${CAST[who][1]}</b> <span class="soft">${R(CAST[who][0])}</span><br><small>Played by ${ask?.who || "Claude"}. ${voiced() ? "Say" : "Write"} anything you like in Russian.${ask?.open ? " It can make mistakes." : ""}</small></p></div>
  <div class="chat" aria-live="polite">${s.log.map((m, i) => `<div class="bub ${m.me ? "me" : ""}"><b>${m.me ? R(m.ru) : T(m.ru)}</b>${m.me ? "" : i ? listens(m.ru) : `<button data-act="say" data-ru="${m.ru}">${EAR}Listen</button>`}${m.fix ? `<small class="fix">Better: ${T(m.fix)}${m.why ? `<br>${cap(m.why)}.` : ""}</small>${listens(m.fix)}` : ""}${m.en ? `<details><summary>Translate</summary><small>${m.en}</small></details>` : ""}</div>`).join("")}${s.busy ? `<div class="bub soft">…</div>` : ""}${s.heard ? `<div class="bub me"><b>${R(s.heard)}</b><small>Is that what you said?</small></div>` : ""}</div>
  ${s.over || s.busy ? "" : voiced() ? `<div class="dials"><button class="quiet" data-act="typing">${s.heard ? "Correct it by hand" : "Type instead"}</button></div>`
    : `<input id="write" lang="ru" type="text" maxlength="160" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Write in Russian" aria-label="Your reply in Russian" ${myKeys ? "" : `inputmode="none"`}><div class="dials">${canHear() ? `<button class="quiet" data-act="typing">Speak instead</button>` : ""}<button class="quiet" data-act="myKeys">${myKeys ? "Use the keys on screen" : "Use my own keyboard"}</button></div>${canHear() || s.log.length > 1 ? "" : `<p class="soft">${PHONE ? "To speak, choose “Use my own keyboard”, switch it to Russian and tap its microphone." : "To speak, open Pismo in Chrome or Edge. This browser can't listen."}</p>`}`}
  ${s.over || s.busy || s.heard || !s.log.length ? "" : `<details class="credits"><summary>I'm stuck</summary><div class="rows">${STUCK(who).map(([ru, en]) => `<button data-act="stuck" data-ru="${plain(ru)}"><span><b>${R(ru)}</b><small>${en}</small></span></button>`).join("")}</div></details>`}${s.over || s.busy || voiced() || myKeys ? "" : keys()}`; };
AFTER.talk = s => { $("#foot").innerHTML = s.over ? cont(t("finish")) : !voiced() ? `<button class="cta" id="check" data-act="send" disabled>Send</button>` : s.heard ? `<button class="cta ${s.sending ? "sending" : ""}" data-act="sendHeard">Send</button><button class="cta second" data-act="dictate">Say it again</button>` : `<button class="cta" id="mic" data-act="dictate" ${s.busy ? "disabled" : ""}>Speak</button>`;
  $("#write")?.focus({ preventScroll:true }); if (s.log.length) main.scrollTop = main.scrollHeight; };
async function talkOn(s) {
  if (!s.log.length) { const [ru, en] = TALKS[s.n][4]; s.log.push({ ru, en }); step(); return speak(ru); } // the first line is written and recorded, so every conversation starts at once
  s.busy = true; step();
  try {
    const said = s.log.at(-1)?.ru, fixing = ask.small && ask([{ role:"user", content:correcting(said) }], { temperature:0 }).then(r => jsonIn(r.text)).catch(() => ({}));
    const history = s.log.map(m => ({ role: m.me ? "user" : "assistant", content: m.me ? m.ru : JSON.stringify({ ru:m.ru, en:m.en }) }));
    let a; for (let n = 0; !a; n++) { const { text } = await ask([{ role:"user", content:brief(s.n) + "\nStart the scene now." }, ...history], { cache:false }); if (run?.steps[run.i] !== s) return;
      try { a = jsonIn(text); if (!/[а-яё]/i.test(a.ru)) throw a = null; } catch (e) { a = null; if (n) throw e || Error("no Russian"); } } // a small model sometimes breaks the format, so it gets a second try
    if (fixing) { const { fix = "", why = "", mean = "" } = await fixing; Object.assign(a, { fix, why, mean }); if (run?.steps[run.i] !== s) return; if (!keepsWords(said, String(a.fix))) a.fix = ""; }
    if (ask.open) { a.ru = await stressed(String(a.ru)); if (a.fix) a.fix = await stressed(String(a.fix)); if (run?.steps[run.i] !== s) return; }
    const mine = s.log.at(-1); if (mine?.me) { const fix = safe(a.fix); if (fix && key(fix).replace(/ё/g, "е") !== key(mine.ru).replace(/ё/g, "е")) { const mean = safe(a.mean); Object.assign(mine, { fix, why:safe(a.why).replace(/\.$/, "") }); if (mean) { if (!run.lost?.some(p => p[0] === fix)) (run.lost ??= []).push([fix, mean]); if (remember(fix, mean)) keep(); } run.slips = 1; } else { point(); keep(); } }
    s.log.push({ ru:safe(a.ru), en:safe(a.en) }); s.over = !!a.done || s.log.length > 24;
  } catch (e) {
    if (run?.steps[run.i] !== s) return;
    if (e?.code === "not_granted") { ask = null; run = null; toast("Conversations need your permission to ask Claude."); return show(); }
    if (s.log.at(-1)?.me) { const ru = s.log.pop().ru; voiced() ? Object.assign(s, { heard:ru, sending:false }) : s.draft = ru; }
    toast(trouble(e)); if (!s.log.length) { run = null; return show(); }
  }
  s.busy = false; if (run?.steps[run.i] !== s) return; step();
  if (s.draft) { $("#write").value = s.draft; $("#check").disabled = false; s.draft = ""; } else if (!s.heard) { const spoken = sayNew(s.log.at(-1).ru), at = wanted; // then it's the learner's turn: once they've used the microphone, it opens by itself
    spoken.then(how => { if (how === "spoken" && at === wanted && s.spoke && $("#mic") && !document.hidden) ACT.dictate($("#mic"), true); }); }
}
const trouble = e => ({ rate_limited: ask?.open ? "That's all the free messages for now. Try again in a minute, or tomorrow." : "Claude needs a break. Try again in a few minutes.", bad_key:"OpenRouter didn't accept the key. Copy it again and connect once more.", no_local:"LM Studio didn't answer. Start its server on this computer, with CORS turned on and a model downloaded. If you blocked this site from reaching your computer, allow it in the browser's site settings.", offline:"No connection. Try again when you're online." })[e?.code] || "No answer came back. Try again.";
// What was heard is shown first and goes off by itself after three seconds, unless the learner does something else.
ACT.dictate = (el, quiet) => { const s = run.steps[run.i]; if (!quiet) s.spoke = true; $(".sending")?.classList.remove("sending");
  listenFor(el, said => { Object.assign(s, { heard:safe(said[0]).slice(0, 160), sending:true }); step(); const at = wanted; setTimeout(() => { if (at === wanted && run?.steps[run.i] === s && s.heard && !document.hidden) ACT.sendHeard(); }, 3000); }, quiet); };
const reply = ru => { const s = run.steps[run.i]; wanted++; hush(); s.heard = ""; s.log.push({ me:true, ru }); talkOn(s); };
const retype = () => { typing = true; const s = run.steps[run.i], had = s.heard; s.heard = ""; step(); if (had) { $("#write").value = had; $("#check").disabled = false; } };
ACT.typing = () => { wanted++; hush(); if (voiced()) return retype(); typing = false; step(); };
ACT.myKeys = () => { const typedSoFar = $("#write").value; myKeys = !myKeys; step(); $("#write").value = typedSoFar; $("#check").disabled = !typedSoFar.trim(); $("#write").focus(); };
Object.assign(ACT, {
  talk: el => { start("", TALKS[el.dataset.n][1], [{ type:"talk", n:+el.dataset.n, log:[] }]); talkOn(run.steps[0]); },
  send: () => { const ru = safe($("#write").value).trim(); if (ru) reply(ru); },
  sendHeard: () => reply(run.steps[run.i].heard),
  stuck: el => reply(el.dataset.ru),
  sayNew: el => sayNew(el.dataset.ru, +el.dataset.rate || 1),
});

/* ---------- What the Practice page offers ---------- */
const LINKS = [ // checked by opening each one on 27 December 2026
  ["Comprehensible Russian", "Videos from zero, all in Russian. Inna draws everything as she says it.", "https://www.youtube.com/@ComprehensibleRussian"], ["Easy Russian", "Street interviews with Russian and English subtitles.", "https://www.youtube.com/@EasyRussianVideos"],
  ["Russian with Max", "Slow stories and a podcast for when you can follow the readings here.", "https://www.youtube.com/@RussianwithMax"], ["Russian for Free", "Graded texts and dialogues with sound, and grammar drills.", "https://www.russianforfree.com/"],
  ["Mezhdu nami", "A free university textbook told as a story.", "https://mezhdunami.org/"], ["OpenRussian", "A dictionary with every form of every word.", "https://en.openrussian.org/"], ["Pushkin Institute", "Official Russian level tests and courses.", "https://pushkininstitute.ru/"]];
const card = (act, title, about, data = "") => `<button data-act="${act}" ${data}><b>${title}</b><small>${about}</small></button>`;
const grid = (title, about, cards) => cards.length ? `<h2>${title}</h2><p class="soft">${about}</p><div class="trips">${cards.join("")}</div>` : "";
// The Practice page has four corners. Review is the page's own; the others are built here.
let corner = "review";
const CORNERS = {
  review:["Words"],
  pictures:["Pictures", () => drawn(lastRead())],
  drills:["Drills", () => { const met = lastRead(), decks = Object.entries(DRILLS).filter(([d]) => met > 5 && deckItems(d).length > 7);
    return grid("Use whole sentences", met < 0 ? "Finish the first station and its lines appear here too." : "Everything here comes from stations you've finished.", [...(met < 0 ? [] : [card("gaps", "Fill the gap", "Real lines from the journey with a word missing"), card("mistakes", "Right or wrong", "Does the Russian say what the English says?"), ...(midway().length ? [card("fades", "From memory", "Say a sentence while its words disappear")] : []), ...(finished().some(s => joinedLines(s).length) ? [card("split", "Where words begin", "Hear a line and find its words")] : []), card("radio", "Listen along", "Every scene and story, one after another")]), card("ears", "Twin sounds", "Hear the difference between two close words")])
      + grid("Grammar drills", "New sentences each time, built from the endings you've met.", decks.map(([d, { title }]) => card("drill", title, "12 questions", `data-k="${d}"`))); }],
  talk:["Talk", () => { const met = lastRead(), life = opened(SITUATIONS, met), shelf = opened(READS, met), talks = TALKS.map((x, n) => [...x.slice(0, 4), n]).filter(x => x[3] <= met).sort((a, b) => a[3] - b[3]), later = list => list.length < SITUATIONS.length ? " More open as you travel." : "";
    return (ask ? grid("Conversations", `Say what you like. ${ask.open ? "They answer" : "Claude answers"} in character and ${ask.open ? "correct" : "corrects"} your Russian.${ask.open ? "" : " This uses your Claude plan."}${canHear() && mouth() ? "" : " " + (PHONE ? "" : `This browser ${canHear() ? "has no Russian voice, so the replies are silent" : mouth() ? "can't listen, so you type" : "can't listen or speak Russian, so you read and type"}. Chrome and Edge can do both.`)}`, talks.map(([who, title, , , n]) => card("talk", title, `With ${CAST[who][1]}`, `data-n="${n}"`))) : "") + partnerCard()
      + (life.length ? grid("Everyday situations", "Learn four lines, then use them." + later(life), life.map(([s, n]) => card("life", s.title, S.done["life-" + n] ? "Done" : `With ${CAST[s.who][1]}`, `data-n="${n}"`))) : `<p class="soft">Everyday situations and short texts open here from station ${1 + Math.min(...SITUATIONS.map(s => s.after))}.</p>`)
      + grid("The reading shelf", "Messages, recipes, notices and a folk tale. Tap a line for its English.", shelf.map(([r, n]) => card("shelfread", r.title, S.done["shelf-" + n] ? "Read" : r.kind, `data-n="${n}"`)))
      + ownCards(); }],
  skills:["Checks", () => grid("Check your level", "These follow this course. They aren't official exams: the whole line covers A2 and goes well into B1.", [...LEVELS.slice(1).map((_, n) => n + 1).map(l => { const c = S.checks[l]?.[0]; return card("exam", LEVELS[l], c ? `${c >= PASS ? "Passed" : "Best so far"}, ${c}%` : `20 questions, ${PASS}% to pass`, `data-n="${l}"`); }), card("place", "Find my level", "Tells you which station to start from")])
    + grid("Handwriting", "Russians write by hand in joined letters, and several look nothing like print. Trace them, then read them.", HAND.map(([l], n) => card("hand", `<span class="cursive" lang="ru">${l}</span>`, S.done["hand-" + n] ? "Done" : `<span lang="ru">${l}</span>`, `data-n="${n}"`))) + elsewhere()],
};
const corners = only => only ? CORNERS[only][1]() : `<div class="switch">${Object.entries(CORNERS).map(([k, [l]]) => `<button data-act="corner" data-k="${k}" aria-pressed="${k === corner}">${l}</button>`).join("")}</div>`;
ACT.corner = el => { corner = el.dataset.k; practice(); main.querySelector(`[data-k="${corner}"]`).focus({ preventScroll:true }); };
const elsewhere = () => `<h2>Good free Russian elsewhere</h2><div class="rows cols links">${LINKS.map(([name, about, url]) => `<a href="${url}" target="_blank" rel="noopener"><span><b>${name}</b><small>${about}</small></span></a>`).join("")}</div>`;
