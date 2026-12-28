/* ---------- Russian text ---------- */
const marks = s => s.replace(/([а-яё])'/gi, (_, v) => `<u${v === v.toLowerCase() ? "" : ' class="up"'}>${v}</u>`);
const R = s => `<span lang="ru">${marks(s)}</span>`;
// The same, with every word the glossary knows as a button that opens its card.
const T = s => `<span lang="ru">${s.replace(/([«„(]*)([а-яё][а-яё'-]*)([»”).,!?…:;]*)/gi, (_, a, w, z) => { const b = find(w) ? `<button class="tap" data-act="gloss" data-w="${w}">${marks(w)}</button>` : marks(w); return a || z ? `<span class="nb">${a}${b}${z}</span>` : b; })}</span>`;
const tokens = s => key(s).split(/\s+/).filter(Boolean);
const isRu = s => !/[a-z]/i.test(s);

const SOUND = { а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"yo",ж:"zh",з:"z",и:"i",й:"y",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"kh",ц:"ts",ч:"ch",ш:"sh",щ:"shch",ъ:"",ы:"y",ь:"",э:"e",ю:"yu",я:"ya" };
const IRREGULAR = { что:"shto", сегодня:"sevódnya", его:"yevó", всего:"vsevó", ничего:"nichevó", здравствуйте:"zdrástvuyte", пожалуйста:"pazhálusta", конечно:"kanéshna", солнце:"sóntse", дождь:"dosht", поезд:"póyest", скучно:"skúshna", счёт:"shchot", всё:"fsyo" };
const QUIET = { б:"п", в:"ф", г:"к", д:"т", ж:"ш", з:"с" };
const latWord = w => {
  const k = plain(w).toLowerCase();
  if (IRREGULAR[k]) return IRREGULAR[k];
  let s = w.toLowerCase();
  if (!/^(не)?много$|^дорого$/.test(k)) s = s.replace(/([ое]'?)г(о'?)(?=$|-)/, "$1в$2");
  if (k.length > 2) s = s.replace(/[бвгджз](?=ь?$)/, c => QUIET[c]);
  s = s.replace(/ть?ся$/, "ца").replace(/ый$/, "ы");
  s = s.replace(/[сзж]ч/g, "щ").replace(/вств/, "ств").replace(/здн/, "зн").replace(/^(ни)?что/, "$1што").replace(/^вокза/, "вагза").replace(/^с(?=[бгд])/, "з").replace(/[бвгджз](?=ь?[пфктшсхцчщ])/g, c => QUIET[c]).replace(/([ёя]'?)кк/, "$1хк").replace(/тц/, "ц");
  const single = (k.match(/[аеёиоуыэюя]/g) || []).length < 2;
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i], prev = s[i - 1] === "'" ? s[i - 2] : s[i - 1], strong = s[i + 1] === "'";
    if (c === "'") continue;
    let l = SOUND[c] ?? c;
    if (c === "о" && !strong && !single) l = "a";
    if (c === "е" && (!prev || /[аеёиоуыэюяьъ-]/.test(prev))) l = "ye";
    if (c === "ё" && /[жчшщ]/.test(prev || "")) l = "o";
    out += strong && !single ? l.replace(/[aeiouy](?=[^aeiou]*$)/, v => v + "\u0301") : l;
  }
  return out.normalize("NFC");
};
const lat = s => s.replace(/[а-яё][а-яё'-]*/gi, latWord);

/* ---------- Course helpers ---------- */
const LEGS = { letters:"Letters", words:"Words", note:"How it works", change:"The changing word", say:"Build sentences", read:"Something to read", scene:"Station scene" };
const legsOf = i => Object.keys(LEGS).filter(l => !["letters", "change", "read"].includes(l) || STOPS[i][l]);
const legDone = (i, l) => !!S.done[i + "-" + l];
// Parts added later (change, read) don't count here, or stations finished before they existed would lock again.
const stopDone = i => legsOf(i).every(l => l === "change" || l === "read" || legDone(i, l));
const current = () => { for (let i = 0; i < STOPS.length; i++) if (!stopDone(i)) for (const l of legsOf(i)) if (!legDone(i, l)) return [i, l]; return null; };
const level = i => STOPS[i].level || 1, LEVELS = ["", "Beginner", "Elementary", "Intermediate", "Confident", "Independent"];
const HOME = STOPS.findIndex(s => s.level > 1), SOUTH = STOPS.findIndex(s => s.en === "Tver"), ALBUM = STOPS.findIndex(s => s.level > 3), TAPE = STOPS.findIndex(s => s.level > 4); // where the way back with Pavel's letters starts, the way south with Nina's postcards, the week of photographs for Tamara, and the way north after Zoya's story
const PARTS = [[0, HOME, "Nina's letter"], [HOME, SOUTH, "Pavel's answers"], [SOUTH, ALBUM, "Nina's postcards"], [ALBUM, TAPE, "Tamara's album"], [TAPE, STOPS.length, "Zoya's story"]], partOf = i => PARTS.findIndex(p => i < p[1]), doneIn = p => STOPS.slice(PARTS[p][0], PARTS[p][1]).filter((_, n) => stopDone(PARTS[p][0] + n)).length;
const shuffle = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
// "Who" can be кто or который: words that share a meaning never compete as answers to one question.
const senses = w => String(w[1]).replace(/\(.*?\)/g, "").split(/[,;]/).map(x => x.trim()).filter(Boolean);
const alike = (a, b) => senses(a).some(x => senses(b).includes(x));
const others = (w, pool, n = 3) => { const seen = new Set([w[1]]); return shuffle(pool).filter(o => !alike(o, w) && !seen.has(o[1]) && seen.add(o[1])).slice(0, n); };
const t = k => { const [en, ru, after] = UI[k]; return stopDone(after) ? `${R(ru)} <span class="en">${en}</span>` : en; };

/* ---------- Progress: saved on this device at once, then synced to the account ---------- */
const DAY = 864e5, GAPS = [0, 1, 3, 7, 16, 35, 90];
// Reviews fall due at 4 in the morning, so practising a little earlier than yesterday still counts.
const dueAt = box => { if (!box) return Date.now(); const d = new Date(); d.setDate(d.getDate() + GAPS[box]); return d.setHours(4, 0, 0, 0); };
const SKILLS = { words:"Reading", hear:"Listening", make:"Writing" };
// One slip on a word that had already stuck brings it back tomorrow. It doesn't start again from nothing.
// Getting a harder skill right settles the easier reviews of the same word, or reviews would pile up faster than anyone can do them.
const EASIER = { words:[], hear:["words"], make:["words", "hear"] };
const BUILTIN = new Set(WORDS.keys());
const S = { done:{}, words:{}, mine:{}, again:{}, lines:{}, hear:{}, make:{}, days:{}, clean:{}, checks:{} };
// Merging only ever adds, or takes the newer value, so two devices end up the same whichever order they sync in.
// Equal times need a tie-break, or each device would keep its own copy for ever.
const newer = (a, b, i) => !b || a[i] > b[i] || (a[i] === b[i] && String(a) > String(b));
// Words added from the dictionary bring their own Russian and English along. They come from saved text, so they're checked before use.
const addable = (k, w) => Array.isArray(w) && w.length === 2 && typeof w[0] === "string" && typeof w[1] === "string" && w[0].length < 50 && /^[а-яё][а-яё' -]*$/i.test(w[0]) && key(w[0]) === k && w[1] && w[1].length < 90 && !/[<>&"`]/.test(w[1]);
const clean = s => typeof s === "string" && s && s.length < 160 && !/[<>&"`]/.test(s);
const keepable = (k, l) => Array.isArray(l) && l.length === 5 && clean(l[0]) && clean(l[1]) && key(l[0]) === k && !/[a-z]/i.test(l[0]) && l.slice(2).every(Number.isFinite) && l[2] in GAPS;
const absorb = (into, from) => {
  let changed = false; into.mine ??= {};
  for (const k in from?.mine || {}) { const w = from.mine[k], old = into.mine[k]; if (!addable(k, w) || BUILTIN.has(k) || old && String(old) >= String(w)) continue;
    into.mine[k] = w; changed = true; WORDS.set(k, w); const at = w[0].toLowerCase(); if (!FORMS.has(at)) FORMS.set(at, { lemma:w[0], en:w[1], k, say:w[0], tag:"" }); }
  for (const k in from?.done || {}) if (!into.done[k]) { into.done[k] = 1; changed = true; }
  for (const m in SKILLS) { into[m] ??= {}; for (const k in from?.[m] || {}) {
    const w = from[m][k];
    if (Array.isArray(w) && WORDS.has(k) && w.length === 3 && w.every(Number.isFinite) && w[0] in GAPS && newer(w, into[m][k], 2)) { into[m][k] = w; changed = true; }
  } }
  into.days ??= {}; into.clean ??= {};
  for (const k in from?.clean || {}) if (!into.clean[k]) { into.clean[k] = 1; changed = true; }
  // shortcut: answers given on two devices while both are offline count once, not twice; keep a count per device if that ever matters.
  for (const k in from?.days || {}) if (/^\d{4}-\d\d-\d\d$/.test(k) && from.days[k] > (into.days[k] || 0) && Number.isFinite(from.days[k])) { into.days[k] = from.days[k]; changed = true; }
  into.again ??= {}; // when each finished station is due for a repeat
  for (const i in from?.again || {}) { const a = from.again[i]; if (/^\d+$/.test(i) && STOPS[i] && Array.isArray(a) && a.length === 3 && a.every(Number.isFinite) && a[0] in GAPS && newer(a, into.again[i], 2)) { into.again[i] = a; changed = true; } }
  into.lines ??= {}; // sentences that went wrong, with their own review dates
  for (const k in from?.lines || {}) { const l = from.lines[k]; if (keepable(k, l) && newer(l, into.lines[k], 4)) { into.lines[k] = l; changed = true; } }
  into.checks ??= {};
  for (const l in from?.checks || {}) { const c = from.checks[l]; if (LEVELS[l] && Array.isArray(c) && c.length === 2 && c.every(Number.isFinite) && c[0] <= 100 && newer(c, into.checks[l], 0)) { into.checks[l] = c; changed = true; } }
  for (const f of ["pet", "sky"]) {
    const p = from?.[f];
    if (Array.isArray(p) && typeof p[0] === "string" && Number.isFinite(p[1])) { const v = [p[0].slice(0, 16), p[1]]; if (newer(v, into[f], 1)) { into[f] = v; changed = true; } }
  }
  return changed;
};
const copy = from => { const c = { done:{}, words:{} }; absorb(c, from); return c; };
const parse = s => { try { return JSON.parse(s) || {}; } catch { return {}; } };
let local = {};
try { local = parse(localStorage.getItem("pismo-v1")); } catch {}
absorb(S, local);
let hints = local.hints !== false, cloud = null, seen = null, writing = false, stored = true, syncState = "Progress is saved on this device.";

// Reading, listening and writing are remembered separately. A word learned before that existed starts them when its reading is due.
const mem = (k, m) => S[m][k] || [0, S.words[k][1], 0];
const memories = () => Object.keys(S.words).flatMap(k => Object.keys(SKILLS).map(m => [k, m, ...mem(k, m)]));
const due = () => memories().filter(x => x[3] <= Date.now()).sort((a, b) => a[3] - b[3]);
const grade = (k, ok, skill = "words") => {
  if (!WORDS.has(k)) return;
  const now = Date.now(), firstDue = S.words[k]?.[1] ?? dueAt(1);
  for (const m in SKILLS) S[m][k] ??= [0, firstDue, 0];
  const [box, when] = S[skill][k];
  if (!ok || !box || when <= now) { const b = ok ? Math.min(box + 1, GAPS.length - 1) : +(box > 2); S[skill][k] = [b, dueAt(b), now]; }
  if (ok) for (const m of EASIER[skill]) grade(k, true, m);
};
// Another tab may have saved since this one read, so what's stored is merged in before it is replaced.
const keep = () => { try { absorb(S, parse(localStorage.getItem("pismo-v1"))); localStorage.setItem("pismo-v1", JSON.stringify({ ...S, hints })); stored = true; } catch { if (stored && !cloud) { syncState = "This browser won't keep your progress. Close the page and it's gone."; toast(syncState); } stored = false; } };
window.addEventListener?.("storage", e => { if (e.key === "pismo-v1" && absorb(S, parse(e.newValue)) && !run && tab !== "book" && tab !== "progress") show(); });
const save = () => { keep(); push(); tellPhone(); };
const offline = () => { syncState = stored ? "Couldn't sync just now. Progress is safe on this device." : "Your latest progress isn't saved yet. Keep this page open until it reconnects."; };
async function push() {
  if (!cloud || !seen || writing) return;
  if (!absorb(copy(seen), S)) return;
  writing = true;
  try {
    // Read again first: a phone waking up may hold an old copy, and set() replaces the whole document.
    const fresh = await cloud.get(), merged = copy(fresh.exists ? parse(fresh.data().json) : {});
    absorb(merged, S);
    await cloud.set({ json: JSON.stringify(merged) }); seen = merged; syncState = "Progress is synced to your account."; writing = false; push(); }
  catch { writing = false; offline(); setTimeout(push, 30000); }
}
async function connect() {
  const [db, user] = await Promise.all([window.claude?.use?.("db"), window.claude?.use?.("user")]);
  const id = await user?.id?.();
  if (!db || !id) return;
  cloud = db.doc(`data/users/${id}/progress`);
  cloud.onSnapshot(snap => {
    if (snap.metadata?.fromCache) return;
    const remote = copy(parse(snap.exists ? snap.data().json : "{}"));
    seen = remote;
    syncState = "Progress is synced to your account.";
    if (absorb(S, remote)) { save(); if (!run && tab !== "book" && tab !== "progress") show(); } else push();
  }, retry);
}
// A backup is the whole of S, squeezed into text that survives a message or a note. Adding one merges, so it can't erase anything.
const CODE = "pismo1.", through = (bytes, way) => new Response(new Blob([bytes]).stream().pipeThrough(way)).arrayBuffer();
const packUp = async () => CODE + btoa(Array.from(new Uint8Array(await through(JSON.stringify(S), new CompressionStream("deflate-raw"))), b => String.fromCharCode(b)).join(""));
const unpack = async code => { code = code.replace(/\s+/g, ""); if (!code.startsWith(CODE)) throw Error("not a code"); return JSON.parse(new TextDecoder().decode(await through(Uint8Array.from(atob(code.slice(CODE.length)), c => c.charCodeAt(0)), new DecompressionStream("deflate-raw")))); };
const retry = () => { offline(); setTimeout(() => connect().catch(retry), 30000); };
// The iPhone app listens here to update its widget and reminders. In a browser this does nothing.
const phone = window.webkit?.messageHandlers?.pismo;
function tellPhone(extra = {}) {
  if (!phone) return;
  const now = current(), i = now ? now[0] : STOPS.length - 1;
  const learned = Object.keys(S.words), pick = learned.length ? learned : STOPS[0].words.map(w => key(w[0]));
  phone.postMessage(JSON.stringify({
    station: plain(STOPS[i].ru), stationEn: STOPS[i].en, km: STOPS[i].km, next: now ? LEGS[now[1]] : "",
    dueAt: learned.map(k => Math.min(...Object.keys(SKILLS).map(m => mem(k, m)[1]))),
    words: shuffle(pick).slice(0, 40).map(k => { const w = WORDS.get(k); return [plain(w[0]), lat(w[0]), w[1]]; }), ...extra }));
}

/* ---------- Rewards: everything here is worked out from saved progress, so it can't drift between devices ---------- */
const GOAL = 20, PASS = 80;
const dayKey = (back = 0) => { const d = new Date(); d.setDate(d.getDate() - back); return d.toLocaleDateString("sv"); };
const today = () => S.days[dayKey()] || 0;
const point = () => { S.days[dayKey()] = today() + 1; };
const punched = back => S.days[dayKey(back)] >= GOAL;
const streak = () => { let n = 0, back = punched(0) ? 0 : 1; while (punched(back++)) n++; return n; };
const bestStreak = () => { let best = 0, n = 0, last = 0; for (const k of Object.keys(S.days).filter(k => S.days[k] >= GOAL).sort()) { const at = Date.parse(k); n = at - last === DAY ? n + 1 : 1; last = at; best = Math.max(best, n); } return best; };
const SKIES = { night:"Winter night", snow:"Snowfall", dawn:"Pink dawn", autumn:"Birch autumn", aurora:"Northern lights" };
// [title, how far you are, target, window view it unlocks]
const AWARDS = [
  ["Punch your first daily ticket", bestStreak, 1, "snow"],
  ["Learn 25 words", () => Object.keys(S.words).length, 25, "dawn"],
  ["Finish 5 parts with no mistakes", () => Object.keys(S.clean).length, 5, "autumn"],
  ["Punch 7 tickets in a row", bestStreak, 7, "aurora"],
  ["Make 50 words stick for a week", () => Object.values(S.words).filter(w => w[0] > 2).length, 50],
  ["Learn 100 words", () => Object.keys(S.words).length, 100],
  ["Finish 8 stations", () => readCount(), 8],
  ["Punch 30 tickets in a row", bestStreak, 30],
  ["Deliver the letter", () => doneIn(0), HOME],
  ["Learn 300 words", () => Object.keys(S.words).length, 300],
  ["Write 50 words from memory for a week", () => Object.values(S.make).filter(w => w[0] > 2).length, 50],
  ["Pass three level checks", () => Object.values(S.checks).filter(c => c[0] >= PASS).length, 3],
  ["Handle 10 everyday situations", () => SITUATIONS.filter((_, n) => S.done["life-" + n]).length, 10],
  ["Read 8 texts from the shelf", () => READS.filter((_, n) => S.done["shelf-" + n]).length, 8],
  ["Bring all of Pavel's answers home", () => doneIn(0) + doneIn(1), SOUTH],
  ["Reach the Black Sea", () => doneIn(0) + doneIn(1) + doneIn(2), ALBUM],
  ["Fill Tamara's album", () => doneIn(3), TAPE - ALBUM],
  ["Finish Zoya's story", () => doneIn(4), STOPS.length - TAPE],
];
const won = () => AWARDS.filter(a => a[1]() >= a[2]);
const hasSky = k => k === "night" || won().some(a => a[3] === k);
const sky = () => S.sky && hasSky(S.sky[0]) ? S.sky[0] : "night";

/* ---------- Voice ---------- */
// Every line is recorded: one file of joined MP3s per station, and an index of file, first byte, length for each voice.
const SILENCE = "data:audio/mpeg;base64,//MUxAAAAANIAAAAAExBTUU0LjBVVVVV//MUxAsAAANIAAAAAFVVVVVVVVVVVVVV//MUxBYAAANIAAAAAFVVVVVVVVVVVVVV//MUxCEAAANIAAAAAFVVVVVVVVVVVVVV//MUxCwAAANIAAAAAFVVVVVVVVVVVVVV//MUxDcAAANIAAAAAFVVVVVVVVVVVVVV//MUxEIAAANIAAAAAFVVVVVVVVVVVVVV";
let voice = null, index = null, mix = "", // mix: which recording the index belongs to, so a saved older file is never cut with newer numbers
  warned = false, wanted = 0;
const player = typeof Audio === "undefined" ? null : new Audio(), packs = new Map(), synth = window.speechSynthesis;
const findVoice = () => { voice = synth?.getVoices().find(v => /^ru/i.test(v.lang)) || null; };
findVoice(); synth?.addEventListener?.("voiceschanged", findVoice);
const get = async url => { const r = await fetch(url); if (!r.ok) throw Error(url); return r; };
const pack = n => { if (!packs.has(n)) packs.set(n, get(`voice/${n}.mp3${window.claude ? "" : `?${mix}`}`).then(r => r.arrayBuffer()).catch(e => { packs.delete(n); throw e; })); return packs.get(n); };
const loadIndex = () => index ||= get("voice/index.json").then(r => r.json()).then(all => { mix = all["#"]; return all; }).catch(e => { index = null; throw e; });
// Phones only let a page make sound after a tap, so the first tap plays a moment of silence.
const unlock = () => { player.src = SILENCE; player.play().catch(() => {}); };
async function speak(text, rate = 1) {
  const mine = ++wanted; hush();
  try {
    const all = (await loadIndex())[text]; if (!all) throw Error("not recorded");
    const at = 3 * (Math.random() * all.length / 3 | 0), clip = all.slice(at, at + 3); // words have several speakers, so you learn the word and not one voice
    const bytes = await pack(clip[0]); if (mine !== wanted) return;
    URL.revokeObjectURL(player.src);
    player.src = URL.createObjectURL(new Blob([bytes.slice(clip[1], clip[1] + clip[2])], { type:"audio/mpeg" }));
    player.playbackRate = rate; await player.play();
  } catch (e) {
    if (mine !== wanted || e.name === "AbortError") return;
    if (voice) { const u = new SpeechSynthesisUtterance(plain(text)); u.lang = "ru-RU"; u.voice = voice; u.rate = rate * .85; return new Promise(done => { u.onend = u.onerror = () => done("spoken"); synth.speak(u); }); }
    if (!warned && (warned = true)) toast(e.name === "NotAllowedError" ? "Tap the speaker to hear it." : e.message === "not recorded" ? "This word has no recording, and this device has no Russian voice." : "Couldn't load the recording. Check your connection.");
  }
}
let hearing = null, tape = null; // the speech recogniser while it listens, the recorder while it records
const hush = () => { player?.pause(); synth?.cancel(); if (tape?.state === "recording") tape.stop(); if (tts?.active?.()) tts.stop().catch(() => {}); const heard = hearing; hearing = null; heard?.abort(); };
let toastTimer;
const toast = m => { const el = $("#toast"); el.textContent = m; el.classList.add("on"); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("on"), 5000); };

/* ---------- Pictures ---------- */
const P = (d, c) => `<path d="${d}" class="${c}"/>`;
const hills = (y, a, f, p, c) => { let d = `M0 300V${y}`; for (let x = 0; x <= 400; x += 16) d += `L${x} ${(y - a * Math.sin(x / f + p) - a * .5 * Math.sin(x / f * 2.3 + p)).toFixed(1)}`; return P(d + "V300Z", c); };
const fir = (x, y, h, c) => P(`M${x} ${y - h}l${.16 * h} ${.34 * h}h${-.07 * h}l${.14 * h} ${.3 * h}h${-.08 * h}l${.15 * h} ${.36 * h}h${-.6 * h}l${.15 * h} ${-.36 * h}h${-.08 * h}l${.14 * h} ${-.3 * h}h${-.07 * h}z`, c);
const firs = (y, h, n, c) => Array.from({ length: n }, (_, i) => fir(i * 400 / n + 12 + (i * 37 % 11), y + (i * 13 % 9), h * (.7 + (i * 29 % 10) / 20), c)).join("");
const dome = (x, y, w, h, c) => { const top = y - h; return `<rect x="${x - w * .38}" y="${top}" width="${w * .76}" height="${h + 40}" class="snow"/><rect x="${x + w * .1}" y="${top}" width="${w * .28}" height="${h + 40}" class="c2"/><rect x="${x - w * .1}" y="${top + 10}" width="${w * .16}" height="${w * .5}" rx="3" class="c5"/>`
  + P(`M${x - w * .4} ${top}c${-w * .35} ${-w * .5} ${w * .2} ${-w * .8} ${w * .4} ${-w * 1.3}c${w * .2} ${w * .5} ${w * .75} ${w * .8} ${w * .4} ${w * 1.3}z`, c)
  + P(`M${x - w * .22} ${top - 3}q${-w * .16} ${-w * .5} ${w * .2} ${-w * .9}M${x + w * .06} ${top - 3}q${w * .1} ${-w * .5} ${-w * .06} ${-w * .9}`, "ss") + P(`M${x} ${top - w * 1.3}v-14m-5 5h10`, "s5"); };
const water = (y, c = "c2") => `<rect y="${y}" width="400" height="200" class="${c}"/>` + [0, 1, 2, 3, 4, 5].map(i => P(`M${(i * 83) % 330 + 10} ${y + 12 + i * 8}q14 -7 28 0t28 0`, "ss")).join("");
const ART = {
  domes: () => hills(200, 8, 60, 1, "c2") + dome(120, 200, 40, 62, "c4") + dome(270, 200, 40, 58, "c4") + dome(195, 200, 58, 92, "c5") + dome(158, 205, 28, 40, "c3") + dome(236, 205, 28, 40, "c3"),
  church: () => hills(180, 14, 70, 0, "c2") + dome(200, 185, 70, 56, "c4") + firs(212, 46, 9, "c3"),
  kremlin: () => hills(165, 22, 90, 2, "c2") + P("M0 176h400v60H0z", "c3") + Array.from({ length: 20 }, (_, i) => `<rect x="${i * 20 + 3}" y="168" width="11" height="10" class="c3"/>`).join("") + [70, 210, 330].map((x, i) => `<rect x="${x - 20}" y="${130 - i % 2 * 14}" width="40" height="110" class="c4"/><rect x="${x - 6}" y="150" width="12" height="20" rx="6" class="c1"/>` + P(`M${x - 26} ${130 - i % 2 * 14}h52l-26 -50z`, "c5")).join(""),
  firs: () => hills(190, 10, 60, 1, "c2") + firs(205, 84, 9, "c3") + firs(226, 66, 12, "c4"),
  river: () => hills(165, 16, 80, 1, "c2") + firs(182, 40, 13, "c3") + water(182, "c1") + hills(236, 5, 70, 2, "snow"),
  ural: () => P("M0 200L70 110l40 40 70-86 60 74 44-40 116 100v80H0z", "c3") + P("M70 110l-22 29 17-5 12 10 14-13zM180 64l-29 36 20-8 13 13 15-15 12 6zM284 98l-20 19 15-2 9 9 12-14z", "snow") + firs(216, 50, 12, "c4"),
  steppe: () => hills(205, 4, 120, 1, "c2") + P("M60 92q18-26 42-8q22-18 38 6q22 0 18 16H48q-6-12 12-14zM250 66q14-18 32-6q18-12 30 6q16 0 12 12h-82q-4-10 8-12z", "snow") + Array.from({ length: 24 }, (_, i) => P(`M${i * 17 + 4} 232q${i % 2 ? 6 : -6} -14 ${i % 2 ? 10 : -10} -24`, "s4")).join(""),
  bridge: () => hills(160, 8, 90, 0, "c2") + water(186, "c1") + P("M0 152h400v9H0z", "c5") + [0, 1, 2, 3].map(i => P(`M${i * 106 - 10} 152q53 -74 106 0`, "s5") + [22, 40, 58, 76].map(d => P(`M${i * 106 - 10 + d} 152v-${d === 22 || d === 76 ? 24 : 34}`, "s4")).join("") + `<rect x="${i * 106 - 15}" y="158" width="12" height="60" class="c4"/>`).join(""),
  rocks: () => hills(180, 10, 70, 2, "c2") + P("M90 220q-14-60 6-104q18-22 34 2q8-40 34-34q26 8 20 52q22 6 18 84z", "c4") + P("M150 220q10-70 4-120q18-10 26 8q6 30 0 32q22 6 18 80z", "c3") + P("M262 220q-6-50 14-66q24-10 30 20q12 10 10 46z", "c4") + firs(226, 50, 12, "c5"),
  baikal: () => P("M0 160l60-46 50 28 66-58 60 50 52-36 112 62v40H0z", "c2") + P("M60 114l-18 14 14-2 14 6zM176 84l-24 21 18-5 12 8 14-7zM288 98l-20 14 16-2 12 8 10-7z", "snow") + water(162, "c3") + P("M40 226l30-26 24 8 16-14 30 32zM250 232l22-18 26 4 24 14z", "snow"),
  stupa: () => hills(175, 20, 80, 1, "c2") + `<rect x="140" y="188" width="120" height="50" class="c3"/><rect x="154" y="172" width="92" height="18" class="snow"/>` + P("M166 172q-10-52 34-52t34 52z", "snow") + P("M212 172q10-30-6-51q38 3 28 51z", "c2") + P("M190 122h20l-6-46h-8z", "c5") + `<circle cx="200" cy="70" r="7" class="berry"/>` + P("M40 130q60 40 126 0M234 130q60 40 126 0", "s5") + [55, 80, 105, 130, 255, 285, 315, 340].map((x, i) => `<rect x="${x}" y="${142 + (i % 4 === 1 || i % 4 === 2 ? 8 : 2)}" width="13" height="12" class="${i % 3 ? "c4" : "berry"}"/>`).join(""),
  taiga: () => hills(150, 24, 70, 0, "c2") + hills(182, 16, 50, 2, "c3") + firs(214, 74, 14, "c4") + [...Array(30)].map((_, i) => `<circle cx="${i * 137 % 400}" cy="${i * 71 % 173 + 8}" r="${2 + i % 3}" class="snow"/>`).join(""),
  sea: () => hills(170, 26, 110, 2, "c2") + water(186, "c3") + P("M0 200h400M40 212h60M150 218h80M290 208h70", "s4") + P("M0 300V236q90-26 190-8t210-6v78z", "c5") + P("M322 250q-10-60 6-112l8 2q-14 56-2 110z", "c1") + P("M330 140q-34-26-58 6q34-12 58-6zM330 140q-8-38-46-32q32 6 46 32zM330 140q6-38 44-34q-32 8-44 34zM330 140q36-20 54 12q-26-16-54-12z", "c4") + P("M96 92q12-12 22 0q10-12 22 0q-12-4-22 6q-10-10-22-6zM170 64q9-9 16 0q7-9 16 0q-9-3-16 5q-7-8-16-5z", "snow"),
  coast: () => hills(168, 22, 90, 2, "c2") + water(186, "c3") + P("M0 200h400M40 212h60M150 218h80", "s4") + P("M0 300V242q90-22 190-6t210-10v74z", "snow") + P("M290 236q10-28 34-26q40-4 60 22l4 12z", "c4") + P("M318 214l6-92h20l6 92zM320 108h28v14h-28zM318 108l16-14 16 14z", "snow") + P("M322 152h24l2 22h-28zM328 110h12v10h-12z", "c5") + P("M96 92q12-12 22 0q10-12 22 0q-12-4-22 6q-10-10-22-6zM170 64q9-9 16 0q7-9 16 0q-9-3-16 5q-7-8-16-5z", "snow"),
  cable: () => hills(168, 16, 60, 1, "c2") + water(184, "c3") + P("M0 158h400v7H0z", "c5") + [120, 290].map(x => P(`M${x - 9} 214L${x - 2} 44h4L${x + 9} 214h-6L${x} 100l-3 114z`, "c5") + [20, 38, 56, 74].map(d => P(`M${x} ${50 + d / 3}L${x - d} 158M${x} ${50 + d / 3}L${x + d} 158`, "s4")).join("")).join("") + P("M30 208h70l-10 16H42zM52 208v-12h26v12z", "snow"),
};
const birch = (x, w) => `<rect x="${x}" y="-5" width="${w}" height="275" class="snow"/><rect x="${x + w * .66}" y="-5" width="${w * .34}" height="275" class="c2"/>` + [18, 52, 96, 128, 170, 214].map((y, i) => P(`M${x + (i % 2 ? w * .45 : 0)} ${y}h${w * .5}`, "s5")).join("");
const landscape = i => { const near = ["sea", "coast"].includes(STOPS[i].art) ? "" : `${birch(46, 13)}${birch(210, 18)}${fir(130, 276, 62, "c5")}${fir(318, 280, 84, "c5")}`;
  return `<svg class="glass" data-sky="${sky()}" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="View from the train near ${STOPS[i].en}"><rect width="400" height="300" class="c1"/><circle cx="318" cy="60" r="24" class="${i % 4 === 3 ? "snow" : "berry"}"/><g${partOf(i) === 1 ? ' transform="matrix(-1 0 0 1 400 0)"' : ""}>${ART[STOPS[i].art]()}</g>${hills(246, 5, 64, i, "snow")}<g class="passing">${near}<g transform="translate(400)">${near}</g></g>${hills(276, 4, 64, 0, "snow")}</svg>`; };
const engine = `<svg viewBox="0 0 44 26" aria-hidden="true"><path d="M2 4h30q10 4 10 16H2z" class="berry"/><path d="M27 8h5q4 2 5 6H27zM7 8h6v6H7zM16 8h6v6h-6z" fill="#fff"/><circle cx="11" cy="22" r="4" class="c5"/><circle cx="32" cy="22" r="4" class="c5"/></svg>`;
const LOOK = { tamara:["cap","#8f4650"], boris:["bald","#8d877d"], lena:["hair","#cf5a68"], galya:["scarf","#cf5a68"], anton:["short","#4a4640"], oleg:["hat","#5a4a42"], pavel:["bald","#d3cec4"], nina:["scarf","#7d8b80"], rita:["cap","#4f6b5c"], timur:["short","#2f2a28"], vera:["scarf","#8a6fa0"], misha:["hat","#7a5a34"], anya:["hair","#b98a4a"], yura:["cap","#3d4a4f"], zoya:["hair","#6b5a4e"] };
const face = who => { const [kind, col] = LOOK[who], skin = "#ead0bf", old = kind === "bald";
  return `<svg viewBox="0 0 120 124" aria-hidden="true"><path d="M8 124q2-42 52-42t52 42z" class="c5"/><path d="M42 90q18 16 36 0l-6 34H48z" class="snow"/>
${kind === "hair" ? `<path d="M26 56q0-42 34-42t34 42v36H26z" fill="${col}"/>` : ""}${kind === "scarf" ? `<path d="M22 58q0-46 38-46t38 46q0 28-22 38l6 14H38l6-14Q22 86 22 58z" fill="${col}"/><g fill="#fff"><circle cx="32" cy="44" r="3"/><circle cx="60" cy="19" r="3"/><circle cx="88" cy="44" r="3"/><circle cx="42" cy="27" r="3"/><circle cx="78" cy="27" r="3"/></g>` : ""}
<ellipse cx="60" cy="58" rx="27" ry="31" fill="${skin}"/><path d="M60 27a27 31 0 0 1 0 62q16-28 0-62z" fill="#d6b19d" opacity=".55"/>
${kind === "short" || kind === "hair" ? `<path d="M32 50q2-28 28-27t28 27q-12-16-30-15-16 0-26 15z" fill="${col}"/>` : ""}${kind === "cap" ? `<path d="M30 40q2-26 30-26t30 26z" fill="${col}"/><path d="M28 40h64q-2 7-32 7t-32-7z" class="c5"/><circle cx="60" cy="28" r="4" fill="#fff"/>` : ""}${kind === "hat" ? `<path d="M28 42q0-32 32-32t32 32z" fill="${col}"/><path d="M26 36h68v11H26zM26 40h9v26h-9zM85 40h9v26h-9z" fill="#8d7a6e"/>` : ""}
<circle cx="49" cy="58" r="3" fill="#2b2926"/><circle cx="71" cy="58" r="3" fill="#2b2926"/><circle cx="42" cy="67" r="5" fill="#cf5a68" opacity=".3"/><circle cx="78" cy="67" r="5" fill="#cf5a68" opacity=".3"/>
${old ? `<path d="M42 71q18-10 36 0q-4 7-18 4-14 3-18-4z" fill="${col}"/><path d="M33 46q-4 10-1 20M87 46q4 10 1 20" stroke="${col}" stroke-width="7" fill="none"/><path d="M52 81q8 4 16 0" stroke="#2b2926" stroke-width="2" fill="none"/>` : `<path d="M51 73q9 8 18 0" stroke="#2b2926" stroke-width="2.5" fill="none" stroke-linecap="round"/>`}</svg>`; };
const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const EAR = icon("M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"), TICK = icon("M5 13l4 4L19 7");

const dog = mood => `<img class="dog" src="${mood}.webp" alt="">`;
const CHAT = [["Мя'у! Пое'хали!","Meow! Let's go!"],["Приве'т, друг!","Hi, friend!"],["Я хочу' пирожо'к.","I want a pie."],["Где мы?","Where are we?"],["Мне нра'вится по'езд.","I like the train."],["Чай? А мя'со есть?","Tea? Is there any meat?"],["У меня' нет биле'та.","I don't have a ticket."],["Чита'ем вме'сте?","Shall we read together?"]];
const chat = ([ru, en]) => `${R(ru)}<small>${en}</small>`;
const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const petName = () => esc(S.pet?.[0] || "Barsik");

/* ---------- Screens ---------- */
const $ = s => document.querySelector(s);
const main = $("#main"), still = window.matchMedia?.("(prefers-reduced-motion:reduce)") || {};
let tab = "journey", run = null, lastTab = 0;
const sayBtn = (ru, cls = "", rate) => `<button class="say ${cls}" data-act="say" data-ru="${ru}" ${rate ? `data-rate="${rate}"` : ""} aria-label="${rate ? "Listen slowly" : "Listen"}">${EAR}</button>`;
const hint = ru => hints ? `<span class="lat">${lat(ru)}</span>` : "";
const ear = (ru, act = "say") => `<button class="ear" data-act="${act}" data-ru="${ru}" aria-label="Listen">${EAR}</button>`;
// A single word is one big button. In a longer line each word can be tapped, so the speaker is a button of its own.
const row = (ru, en) => /\s/.test(ru) ? `<div data-act="say" data-ru="${ru}"><span><b>${T(ru)}</b><small>${en}</small></span>${ear(ru)}</div>` : `<button data-act="say" data-ru="${ru}"><span><b>${R(ru)}</b><small>${en}</small></span>${EAR}</button>`;
const wordRow = ([ru, en]) => row(ru, (hints ? lat(ru) + ", " : "") + en);
const own = () => Object.keys(S.words).filter(k => !COURSE.has(k)).map(k => WORDS.get(k));
const learnedCount = () => Object.keys(S.words).length - own().length;
let english = false; // on the letter page, hidden until asked for
const letterLine = ([ru, en]) => `<div class="ln" data-act="say" data-ru="${ru}">${T(ru)}${ear(ru)}<small>${en}</small></div>`;
const lastRead = () => STOPS.findLastIndex((_, i) => stopDone(i));
const readCount = () => STOPS.filter((_, i) => stopDone(i)).length;

const TABS = { journey:"M6 3h12a2 2 0 0 1 2 2v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2zM4 10h16M8 14h.01M16 14h.01M8 18l-2 3M16 18l2 3", letter:"M3 6h18v12H3zM3 7l9 7 9-7", practice:"M8 4h12v13H8zM4 8v13h12", book:"M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 1h13v-3", progress:"M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 20h8" };
function show() {
  $("#nav").hidden = !!run;
  if (run) return step();
  const n = waitingWords(), at = Object.keys(TABS).indexOf(tab);
  $("#nav").innerHTML = `<b class="brand" aria-hidden="true">Pismo</b><i class="mark" style="--from:${lastTab};--at:${at}"></i>` + Object.entries(TABS).map(([k, d]) => { const [en, ru, after] = UI[k];
    return `<button data-act="tab" data-tab="${k}" title="${en}" ${k === tab ? 'aria-current="page"' : ""}>${icon(d)}<span>${ru && stopDone(after) ? `<span lang="ru">${plain(ru)}</span><span class="sr"> (${en})</span>` : en}</span>${k === "practice" && n ? `<i class="badge">${n}<span class="sr"> due</span></i>` : ""}</button>`; }).join("");
  lastTab = at;
  ({ journey, letter, practice, book, progress })[tab]();
}

const days = n => `${n} ${n === 1 ? "day" : "days"}`;
const ticket = (from = 0) => { const n = today(), run = streak();
  return `<span class="ticket ${n >= GOAL ? "punched" : ""}"><b>${n >= GOAL ? "Today's ticket is punched" : "Today's ticket"}</b><small>${n >= GOAL ? `${days(run)} in a row` : `${n} of ${GOAL} right answers${run ? `, ${days(run)} in a row so far` : ""}`}</small><span class="bar"><i style="--was:${Math.min(from / GOAL, 1) * 100}%;width:${Math.min(n / GOAL, 1) * 100}%"></i></span></span>`; };
const stamp = (i, cls = "") => `<figure class="stamp ${cls}"><div>${landscape(i)}</div><figcaption><b lang="ru">${plain(STOPS[i].ru)}</b><small>${STOPS[i].km.toLocaleString("en")} km</small></figcaption></figure>`;
const award = ([name, at, goal, view], fresh) => { const n = Math.min(at(), goal), got = n >= goal;
  return `<li class="${got ? "got" : ""}"><span class="medal">${got ? TICK : ""}</span><span><b>${name}</b><small>${got ? (view ? `${SKIES[view]} ${fresh ? "is now a window view" : "unlocked"}` : "Done") : `${n} of ${goal}${view ? `, unlocks ${SKIES[view].toLowerCase()}` : ""}`}</small>${got ? "" : `<span class="bar"><i style="--was:0%;width:${n / goal * 100}%"></i></span>`}</span></li>`; };
function progress() {
  const read = readCount(), stats = [[streak(), `${streak() === 1 ? "day" : "days"} in a row`], [learnedCount(), `of ${COURSE.size} words learned`], [read, `of ${STOPS.length} stations finished`], [Object.keys(S.words).filter(k => mem(k, "make")[0] > 1).length, "words you can write"]];
  main.innerHTML = `<div class="wrap"><h1>Your progress</h1><button class="quiet" data-act="toSettings">Settings and backup</button>
  <div class="halves"><section class="week"><h2>This week's tickets</h2><ol>${[6, 5, 4, 3, 2, 1, 0].map(b => `<li class="${punched(b) ? "punched" : ""}"><i></i><small>${b ? new Date(Date.now() - b * DAY).toLocaleDateString("en", { weekday:"short" }) : "Today"}</small><span class="sr">${punched(b) ? "punched" : "not punched"}</span></li>`).join("")}</ol>${ticket()}</section>
  <dl class="stats">${stats.map(([n, l]) => `<div><dt>${l}</dt><dd>${n}</dd></div>`).join("")}</dl></div>
  <h2>Station stamps</h2><div class="stamps">${STOPS.map((s, i) => stopDone(i) ? stamp(i) : `<figure class="stamp blank"><div></div><figcaption><b>${s.en}</b><small>${s.km.toLocaleString("en")} km</small></figcaption></figure>`).join("")}</div>
  <h2>Milestones</h2><ul class="awards">${AWARDS.map(a => award(a)).join("")}</ul>
  <h2>Window view</h2><div class="skies">${Object.entries(SKIES).map(([k, l]) => `<button data-act="sky" data-k="${k}" aria-pressed="${k === sky()}" ${hasSky(k) ? "" : "disabled"}><span class="glass" data-sky="${k}"></span>${l}${hasSky(k) ? "" : `<small>Locked</small>`}</button>`).join("")}</div>
  <h2 id="settings">Settings</h2><div class="settings"><label>Your cat's name <input id="petname" type="text" maxlength="16" autocomplete="off" value="${petName()}"></label><label>Show pronunciation in Latin letters <input id="hints" type="checkbox" ${hints ? "checked" : ""}></label>
  ${phone ? `<label>Daily reminder <input id="remind" type="time" value="${parseTime()}"></label>` : ""}<p class="soft">${syncState}</p></div>
  <h2>Back up or move your progress</h2><p class="soft">Copy the code, send it to yourself and add it on the other device. Adding a code never erases anything.</p><div class="backup"><button class="cta second" data-act="backup">Copy my code</button><textarea id="code" rows="3" spellcheck="false" autocomplete="off" aria-label="Progress code" placeholder="Paste a code here"></textarea><button class="cta second" data-act="restore">Add this code</button></div>
  <details class="credits"><summary><b>Dictionary credits</b></summary><p class="soft">Words, translations and forms come from <a href="https://en.openrussian.org" target="_blank" rel="noopener">OpenRussian.org</a>, a dictionary its users write together. The list was tidied and shortened for Pismo, and is shared under the same licence, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>.</p></details>
  <details class="credits"><summary><b>Photo credits</b></summary><p class="soft">Photos from Wikimedia Commons, cropped to a square. Each name opens the original page, with its licence.</p><ul>${Object.values(PHOTOS).map(([title, by, licence, url]) => `<li><a href="${url}" target="_blank" rel="noopener">${title}</a>${by ? `, ${by}` : ""}, ${licence}</li>`).join("")}</ul></details></div>`;
}

const minutes = (i, l) => l === "scene" ? 3 : Math.max(2, Math.round(BUILD[l](STOPS[i]).length / 6));
function journey() {
  const now = current(), i = now ? now[0] : STOPS.length - 1, s = STOPS[i], fresh = !Object.keys(S.done).length;
  const legs = legsOf(i), about = now && `Part ${legs.indexOf(now[1]) + 1} of ${legs.length}, about ${minutes(...now)} minutes`, busy = now && waitingWords() > BUSY, read = lastRead(), part = partOf(i), end = STOPS[PARTS[part][1] - 1].km.toLocaleString("en"), learned = Object.keys(S.words).length, left = held(), again = nextRepeat();
  const rows = STOPS.map((s, n) => `${n && level(n) === level(n - 1) && n !== SOUTH ? "" : `<li class="grade"><b>${LEVELS[level(n)]}</b><small>${["", "Moscow to Vladivostok with Nina's letter", "The way back, collecting Pavel's answers", n < SOUTH ? "The last stretch, to the wedding" : "South to the sea, after your own suitcase", "One week to fill an album, from the sea to Moscow", "North to Murmansk, after a story on an old tape"][level(n)]}</small></li>`}<li class="${stopDone(n) ? "done" : n === i ? "now" : ""}"><details name="stop" ${n === i ? "open" : ""}><summary><span class="stopdot"></span><span><b>${R(s.ru)}</b><small>${s.en}. ${inline(s.topic)}</small></span><small>${s.km.toLocaleString("en")} km</small></summary>
    <div class="legs">${legsOf(n).map(l => `<button data-act="leg" data-i="${n}" data-l="${l}" ${now && n === i && l === now[1] ? "data-next" : ""}>${LEGS[l]}${legDone(n, l) ? TICK + '<span class="sr">done</span>' : ""}</button>`).join("")}${stopDone(n) ? `<button data-act="repeat" data-n="${n}">Repeat it all, mixed<small>${S.again[n] ? inDays(S.again[n][1] <= Date.now() ? 0 : daysTo(S.again[n][1])) : ""}</small></button>` : ""}</div></details></li>`);
  main.innerHTML = `<div class="home"><section class="carriage"><div class="view">${landscape(i)}<p class="petsay" id="petsay" role="status">${chat(fresh ? CHAT[0] : due().length ? ["Слова' ждут!","Your words are waiting!"] : CHAT[Math.random() * CHAT.length | 0])}</p><button class="pet" data-act="pet" aria-label="${petName()} the cat. Tap to hear him.">${dog("happy")}</button></div>
    <h1>${R(s.ru)}</h1><p class="soft">${s.en}, ${s.km.toLocaleString("en")} of ${end} km ${["", "home", "to the sea", "back to Moscow", "to Murmansk"][part]}</p>
    <p class="brief">${fresh ? `You bought an old book in Moscow and a letter fell out. Nina wrote it to Pavel in Vladivostok and never posted it. You can't read it yet. Take the train, learn Russian on the way and deliver it. ${petName()} is coming too.`
      : i === HOME && legs.every(l => !legDone(i, l)) ? "Over tea, Pavel admits something. He did answer Nina, once a year for fifteen years. He had no address, so the letters are waiting at fifteen post offices on the way back west. The wedding is in St Petersburg. Bring them all."
      : i === SOUTH && now && legs.every(l => !legDone(i, l)) ? "The morning after the wedding, Nina and Pavel leave for the Black Sea. You open your suitcase and find Pavel's shirts and a locked box. Yours is on its way to Sochi, so you're going after it."
      : i === ALBUM && now && legs.every(l => !legDone(i, l)) ? "Rita calls. Tamara, who helped you onto your very first train, retires on Saturday. Her friends want to give her an album of photographs, but nearly every photograph has the same problem: Tamara took it. You have a week."
      : i === TAPE && now && legs.every(l => !legDone(i, l)) ? "Boris has bought an old tape player at a flea market. There's a cassette inside, marked “For Yura. A bedtime story”. A woman reads one line, then a train goes past and the tape ends. Tamara knows that voice. The rest of the story is somewhere up north."
      : now ? inline(s.topic) + "." : "Zoya's story has its last line, and you read it. Keep your Russian fresh with a session, or ride any part of the line again."}</p>
    ${left ? `<button class="cta" data-act="resume">Carry on: ${left.title}, ${Math.min(left.i + 1, left.total)} of ${left.total}</button>` : ""}
    ${busy ? `<button class="cta ${left ? "second" : ""}" data-act="daily">Review first, about ${Math.ceil(sessionSize() / 4)} minutes</button><p class="soft catchup">${waitingWords()} words are waiting. They stick better if you catch up before adding more.</p>` : ""}
    ${now ? `<button class="cta ${busy || left ? "second" : ""}" data-act="leg" data-i="${i}" data-l="${now[1]}">${fresh ? "Read your first Russian word" : t("next")}<small>${fresh ? "" : `${LEGS[now[1]]}. `}${about}</small></button>${fresh ? `<button class="quiet wide" data-act="place">I already know some Russian</button>` : ""}` : ""}
    ${learned && !busy ? `<button class="cta ${now || left ? "second" : ""}" data-act="daily">Today's session, about ${Math.ceil(sessionSize() / 4)} minutes</button>` : ""}
    ${again !== null ? `<button class="cta second" data-act="repeat" data-n="${again}">Repeat ${STOPS[again].en}<small>${STOPS[again].note.title}, about 4 minutes</small></button>` : ""}
    <button class="today" data-act="tab" data-tab="progress">${ticket()}</button>
    <button class="slip" data-act="tab" data-tab="letter"><b lang="ru">${plain(STOPS[Math.max(read, 0)].letter[0])}</b><small>${read < 0 ? "Nina's letter. You'll read this line after Moscow." : `${PARTS[partOf(read)][2]}, ${doneIn(partOf(read))} of ${PARTS[partOf(read)][1] - PARTS[partOf(read)][0]} ${["lines read", "collected", "collected", "captions", "lines found"][partOf(read)]}`}</small></button>
  </section>
  <section class="line" aria-label="Route"><h2>Your route</h2><ol class="route">${i && now ? `<li class="past"><details><summary><span class="stopdot">${TICK}</span><span><b>${i} ${i === 1 ? "station" : "stations"} behind you</b><small>Open to ride any part again</small></span></summary><ol>${rows.slice(0, i).join("")}</ol></details></li>` : ""}${rows.slice(now ? i : 0).join("")}</ol></section></div>`;
}

function letter() {
  const known = new Set(Object.keys(S.words).flatMap(tokens)), got = PARTS.map((_, p) => doneIn(p)), now = got[4] || got[3] === TAPE - ALBUM ? 4 : got[3] || got[2] === ALBUM - SOUTH ? 3 : got[2] || got[1] === SOUTH - HOME ? 2 : got[1] || got[0] === HOME ? 1 : 0;
  const sheet = (from, to) => `<div class="sheet">${STOPS.slice(from, to).map((s, n) => stopDone(from + n)
    ? letterLine(s.letter)
    : `<button class="ln locked" data-act="say" data-ru="${s.letter[0]}"><span lang="ru">${plain(s.letter[0]).split(" ").map(w => known.has(key(w)) ? `<i>${w}</i>` : w).join(" ")}</span><small>You'll read this after ${s.en}</small></button>`).join("")}</div>`;
  main.innerHTML = `<div class="desk ${english ? "" : "plain"}"><header><h1>${PARTS[now][2]}</h1><p class="soft">${!got[0] && !now ? "Finish a station and one more line becomes readable. Words you've learned turn dark." : [`You can read ${got[0]} of ${HOME} lines.`, `One letter a year for fifteen years. You've collected ${got[1]}.`, `One from every town on the way to the sea. You've collected ${got[2]} of ${ALBUM - SOUTH}.`, `Every photograph has a caption. You've collected ${got[3]} of ${TAPE - ALBUM}.`, `A bedtime story, recorded one line at a time. You've found ${got[4]} of ${STOPS.length - TAPE}.`][now] + " Tap a line to hear it, or a word to see what it means."}</p>${got[0] ? `<button class="quiet" data-act="showEnglish" aria-pressed="${english}">${english ? "Hide the English" : "Show the English"}</button>` : ""}</header>
  ${PARTS.slice(0, now + 1).reverse().map(([from, to, title], n) => (n ? `<h2>${title}</h2>` : "") + sheet(from, to)).join("")}</div>`;
}

const daysTo = t => t <= Date.now() ? 0 : Math.max(.5, Math.round((new Date(t).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / DAY)); // .5 is later today
const inDays = d => !d ? "Now" : d < 1 ? "Later today" : d === 1 ? "Tomorrow" : `In ${d} days`;
// [days from now, how many reviews], soonest first
const schedule = () => { const m = new Map(); for (const [, , , at] of memories()) { const d = daysTo(at); m.set(d, (m.get(d) || 0) + 1); } return [...m].sort((a, b) => a[0] - b[0]); };
function practice() {
  const all = Object.keys(S.words), n = waitingWords(), plan = schedule(), most = Math.max(...plan.map(p => p[1]));
  const weak = all.filter(k => S.words[k][0] < 2).sort((a, b) => S.words[a][1] - S.words[b][1]).slice(0, 12).map(k => WORDS.get(k)), words = c => `${c} ${c === 1 ? "word" : "words"}`;
  const skills = Object.entries(SKILLS).map(([m, l]) => [l, all.filter(k => mem(k, m)[0] > 1).length]);
  main.innerHTML = !all.length ? `<div class="wrap duo"><div class="cheer">${dog("happy")}</div><div><h1>Your words</h1><p class="brief">Words you meet on the journey come here and return just before you'd forget them. Start with the first station.</p><button class="cta" data-act="tab" data-tab="journey">Go to the journey</button></div></div><div class="wrap">${corners("skills")}</div>`
    : `<div class="wrap"><h1 class="sr">Practice</h1>${corners()}<div id="corner">${corner === "review" ? `<div class="duo"><div class="cheer">${dog(n ? "happy" : "sleep")}</div><div><h2>${n ? "Your next review" : "Nothing to review yet"}</h2><p class="brief">${n ? `12 questions, about 3 minutes. ${n > 12 ? `${words(n)} are waiting, so do it in small batches.` : `You've learned ${words(all.length)} so far.`}` : `You've learned ${words(all.length)}, and ${petName()} is having a nap. You can still practise early.`}</p>
    <button class="cta" data-act="practise">${n ? "Start the review" : "Practise anyway"}</button></div></div>
    ${stopDone(2) ? `<h2>Side trips</h2><p class="soft">Everyday words the story doesn't stop for. Take them in any order${TRIPS.some(s => s.after > lastRead() + 1) ? ", and more open as you travel" : ""}.</p><div class="trips">${TRIPS.map((s, n) => { if (s.after > lastRead() + 1) return ""; const got = s.words.filter(w => S.words[key(w[0])]).length; return `<button data-act="trip" data-n="${n}"><b>${s.title}</b><small>${got === s.words.length ? "All learned" : `${got} of ${s.words.length} words`}</small></button>`; }).join("")}</div>` : ""}
    <h2>What you can do with them</h2><ul class="plan skills">${skills.map(([l, c]) => `<li><span>${l}</span><i style="width:${c / all.length * 100}%"></i><b>${c} of ${all.length}</b></li>`).join("")}</ul><p class="soft">Reading a word, catching it by ear and writing it are three different skills, so each is tracked on its own. Writing a word correctly also counts for the other two. A word counts once you've got it right on two separate days.</p>
    <div class="halves"><section><h2>Reviews coming up</h2><ul class="plan">${plan.slice(0, 6).map(([d, c]) => `<li><span>${inDays(d)}</span><i style="width:${c / most * 100}%"></i><b>${c}</b></li>`).join("")}</ul><p class="soft">Each time you get a word right it waits longer: 1, 3, 7, 16, 35, then 90 days. Reading, hearing and writing a word are reviewed separately, so one word can count three times.</p></section>
    ${weak.length ? `<section><h2>Still new to you</h2><div class="rows">${weak.map(wordRow).join("")}</div></section>` : ""}</div>` : CORNERS[corner][1]()}</div></div>`;
}

let shelf = "";
const SHELVES = { letters:"Alphabet", words:"Words", notes:"Grammar", tables:"Tables" };
const inline = p => p.replace(/[А-Яа-яёЁ][а-яё'А-ЯЁ-]*/g, R);
function book() {
  shelf ||= Object.keys(S.words).length ? "words" : "letters";
  main.innerHTML = `<div class="wrap book"><h1>Phrasebook</h1><input class="search" id="search" type="search" placeholder="Look up any word" aria-label="Look up any word, in Russian or English"><div id="found"></div><div id="looked">${LOOKUP}</div>
  <div id="shelves"><div class="switch">${Object.entries(SHELVES).map(([k, l]) => `<button data-act="shelf" data-k="${k}" aria-pressed="${k === shelf}">${l}</button>`).join("")}</div>
  ${shelf === "letters" ? `<div class="abc">${STOPS.flatMap(s => s.letters || []).map(([l, , ex]) => `<button data-act="say" data-ru="${l}"><b lang="ru">${l}${"ЬЪ".includes(l) ? "" : l.toLowerCase()}</b><small>${ex}</small></button>`).join("")}</div>`
  : shelf === "words" ? (own().length ? `<h2>My own words</h2><div class="rows cols">${own().map(wordRow).join("")}</div>` : `<p class="soft">Tap any word in a text, a scene or a letter to look it up. The ones you add appear here.</p>`) + [...STOPS.map((s, i) => [s, s.en, i === (current() || [0])[0]]), ...TRIPS.map(s => [s, s.title])].map(([s, name, open]) => `<details ${open ? "open" : ""}><summary><span><b>${name}</b><small>${s.words.filter(w => S.words[key(w[0])]).length} of ${s.words.length} words learned</small></span></summary><div class="in"><div class="rows cols">${s.words.map(wordRow).join("")}</div></div></details>`).join("")
  : shelf === "tables" ? TABLES.map(chart).join("")
  : STOPS.map(grammar).join("")}</div></div>`;
  dictionary().catch(() => {}); // fetched now, so the first search is quick
}
const chart = ([title, about, heads, rows]) => `<h2>${title}</h2><p class="soft">${inline(about)}</p><div class="tablebox" tabindex="0" role="region" aria-label="${title}"><table><thead><tr>${heads.map(h => `<th scope="col">${inline(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(([h, ...cells]) => `<tr><th scope="row">${inline(h)}</th>${cells.map(c => `<td>${c.replace(/[А-Яа-яёЁ][а-яё'А-ЯЁ-]*/g, T)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const grammar = s => `<details><summary><span><b>${s.note.title}</b><small>${s.en}. ${inline(s.topic)}</small></span></summary><div class="in">${note(s)}<h3>Phrases</h3><div class="rows cols">${s.builds.map(wordRow).join("")}</div></div></details>`;
const parseTime = () => { try { return localStorage.getItem("pismo-remind") || "19:00"; } catch { return "19:00"; } };
const note = s => `${s.note.text.map(p => `<p>${p.replace(/[А-Яа-яёЁ][а-яё'А-ЯЁ-]*/g, R)}</p>`).join("")}<div class="rows">${s.note.rows.map(([ru, en]) => row(ru, en)).join("")}</div>`;
function search(q) {
  const letters = s => [...s].map(c => SOUND[c] ?? c).join("").replace(/kh/g, "h"); // е typed for ё, and Russian typed letter by letter: spasibo, horosho
  q = ye(q.trim().toLowerCase());
  $("#shelves").hidden = !!q;
  const flat = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const hits = !q ? [] : [...STOPS.flatMap(s => [...s.words, ...s.builds]), ...TRIPS.flatMap(s => [...s.words, ...s.note.rows]), ...own()].filter(([ru, en]) => ye(key(ru)).includes(q) || en.toLowerCase().includes(q) || flat(lat(ru)).includes(q) || letters(key(ru)).includes(q.replace(/kh/g, "h")));
  const about = (...s) => q.length > 3 && s.join(" ").toLowerCase().includes(q), rules = !q ? "" : TABLES.filter(t => about(t[0], ...t[3].map(r => r[0]))).map(chart).join("") + STOPS.filter(s => about(s.note.title, s.topic)).map(grammar).join("");
  $("#found").innerHTML = !q ? "" : hits.length ? `<div class="rows cols">${hits.map(wordRow).join("")}</div>${rules}` : rules;
  lookUp(q);
}

/* ---------- Lessons ---------- */
const reviews = n => {
  const learned = Object.keys(S.words), pool = learned.length > 8 ? learned.map(k => WORDS.get(k)) : STOPS[0].words, used = new Set(), waiting = shuffle(due()).sort((a, b) => a[3] - b[3] || (a[1] === "words") - (b[1] === "words"));
  const candidates = waiting.length ? waiting : shuffle(memories());
  const items = candidates.filter(x => !used.has(x[0]) && used.add(x[0])).slice(0, n);
  if (items.length < n) items.push(...candidates.filter(x => !items.includes(x)).slice(0, n - items.length));
  return items.map(([k, m, box]) => { const w = WORDS.get(k);
    if (m === "hear" && S.mine[k] && !voice) m = "make"; // no recording and no Russian voice on this device
    return m === "words" ? (box > 1 ? naming : meaning)(w, pool) : m === "hear" ? (box > 1 && canStress(w) ? stress : listen)(w, pool) : make(w, pool, box > 0 ? 99 : 0); });
};
// Enough questions to punch today's ticket: mostly reviews, then grammar, a word that changes, sentences and a letter line from stations already done.
const waitingWords = () => new Set(due().map(x => x[0])).size;
const sessionSize = () => Math.min(40, Math.max(10, GOAL - today(), waitingWords()));
const DAILY = "Today's session", BUSY = 40; // with more words than this waiting, the home screen offers them before a new lesson
const session = () => {
  const n = sessionSize(), from = STOPS.filter((_, i) => stopDone(i)), some = (list, c) => shuffle(list).slice(0, c), extra = oldLines(3);
  if (from.length) {
    const late = [...from.slice(-4), ...some(from, 2)];
    extra.push(...some(late.flatMap(s => BUILD.note(s).slice(1)), 2), ...some(late.filter(s => s.change && legDone(STOPS.indexOf(s), "change")).flatMap(s => formsOf(s.change)), 2), ...some(late.flatMap(s => s.builds.map(sentence(s, STOPS.indexOf(s)))), 2), ...some(from.filter(s => s.letterWrong), 1).map(s => line(s, STOPS.indexOf(s))), ...some(late.flatMap(mistakes), 1), ...some(late.flatMap(joinedLines), from.length > 1 ? 1 : 0), ...twins(from.length > 2 ? 1 : 0), ...some(late.flatMap(s => s.builds), from.length > 2 ? 2 : 0).map(aloud));
  }
  const first = reviews(Math.max(Math.ceil(n / 2), n - extra.length));
  return [...first, ...extra.slice(0, n - first.length)];
};
// A sentence that went wrong, in a lesson or a conversation, comes back the next day and then at growing gaps until it has been right five times.
const LINES = 300, remember = (ru, en) => { const k = key(ru), n = tokens(ru).length, l = [ru, en, 1, dueAt(1), Date.now()]; if (n < 3 || n > 10 || !keepable(k, l)) return false; S.lines[k] = l;
  for (const [old] of Object.entries(S.lines).sort((a, b) => b[1][4] - a[1][4]).slice(LINES)) delete S.lines[old]; return true; };
const settleLine = (k, ok) => { const l = S.lines[k]; if (l) S.lines[k] = [l[0], l[1], ok ? Math.min(l[2] + 1, GAPS.length - 1) : 1, dueAt(ok ? Math.min(l[2] + 1, GAPS.length - 1) : 1), Date.now()]; };
const oldLines = n => Object.entries(S.lines).filter(([, l]) => l[3] <= Date.now() && l[2] < GAPS.length - 1).sort((a, b) => a[1][3] - b[1][3]).slice(0, n).map(([k, [ru, en]]) => { const s = STOPS[Math.max(lastRead(), 0)], known = STOPS.flatMap(x => x.builds).find(b => b[0] === ru); return { ...sentence(s, STOPS.indexOf(s))([ru, en, known?.[2]]), line:k }; });
const chunk = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));
const pick = (o) => ({ type:"pick", ...o, opts: shuffle([o.a, ...o.w]) });
const ruEn = (w, pool) => pick({ q:"What does this mean?", big:w[0], a:w[1], w:others(w, pool).map(o => o[1]), k:key(w[0]), pair:w });
const enRu = (w, pool) => pick({ q:"How do you say this?", big:w[1], a:w[0], w:others(w, pool).map(o => o[0]), k:key(w[0]), pair:w });
const canWrite = w => !/[,…?]/.test(w[0]);
const listen = (w, pool) => pick({ q:"What do you hear?", hear:w[0], a:w[0], w:others(w, pool).map(o => o[0]), k:key(w[0]), skill:"hear", pair:w });
// Half the time a word with a picture is asked without any English.
const meaning = (w, pool) => hasPic(w) && Math.random() < .5 ? toPic(w) : ruEn(w, pool), naming = (w, pool) => hasPic(w) && Math.random() < .5 ? fromPic(w, pool) : enRu(w, pool);
const spell = w => ({ type:"spell", w, k:key(w[0]) });
const write = (w, alts = []) => ({ type:"write", w, alts, k:key(w[0]) });
const stress = w => ({ type:"stress", w, k:key(w[0]) });
const canSpell = w => /^[а-яё']{3,10}$/i.test(w[0]), canStress = w => /^[а-яё']+$/i.test(w[0]) && w[0].includes("'") && !/ё/i.test(w[0]);
// Letter tiles at first, then a keyboard.
const make = (w, pool, i) => i > 3 && canWrite(w) ? write(w) : canSpell(w) ? spell(w) : { ...enRu(w, pool), skill:"make" };
// The further along the line, the fewer questions can be answered by recognising the right button.
const mixed = (words, pool, i) => shuffle(words).map((w, n) => i > 14 ? [listen, make, naming, make][n % 4](w, pool, i) : [meaning, listen, naming, make][n % 4](w, pool, i));
const twins = n => shuffle(TWINS).slice(0, n).map(p => { const [a, b] = shuffle(p); return pick({ q:"Which one do you hear?", hear:a[0], twin:true, a:a[0], w:[b[0]], pair:a, why:`The other one is ${b[0]}, ${b[1]}.` }); });
const aloud = ([ru, en]) => ({ type:"aloud", ru, en });
const line = (s, i) => pick({ q:partOf(i) === 4 ? "This is the next line of the story on the tape. What does it say?" : partOf(i) === 3 ? "This is under a photograph in the album. What does it say?" : `${partOf(i) === 1 ? "Pavel" : "Nina"} wrote this. What does it say?`, letter:s.letter[0], big:s.letter[0], a:s.letter[1], w:s.letterWrong, pair:s.letter });
const formsOf = c => shuffle(c.forms).map(([a, q, en, why]) => pick({ q:"Which form fits?", fill:q, big:q, a, w:shuffle([...new Set(c.forms.map(f => f[0]))].filter(f => key(f) !== key(a))).slice(0, 2), why, en, pair:[q.replace("_", a), en] }));
const sentence = (s, i) => ([ru, en, alts = []]) => { const bank = [...new Set(s.builds.flatMap(b => tokens(b[0])))].filter(x => !tokens(ru).includes(x)); return { type:"build", ru, en, alts, tiles: shuffle([...bits(ru), ...shuffle(bank).slice(0, 1 + level(i))]) }; };

// English "you" can be ты or вы. A typed answer would have to guess, so these sentences are built from tiles, which show the form.
const whichYou = ([ru, en]) => !/\(.*(polite|friend|people)/.test(en) && (ru.match(/[а-яё][а-яё'-]*/gi) || []).some(w => { const f = find(w); return f && (/(^|\/)(2|5|!!?)(\/|$)/.test(f.tag.replace(/\(.*/, "").trim()) || /^(ты|вы|твой|ваш)$/.test(plain(f.lemma))); });
const BUILD = {
  letters: s => { const { groups, read } = BLENDS[STOPS.indexOf(s)], named = l => s.letters.find(x => x[0] === l), soFar = [];
    return groups.flatMap(({ l, tip, join, words }) => { const c = [...l].map(named); soFar.push(...words); const [a, b] = shuffle(words), rest = w => others(w, soFar).map(o => o[0]);
      return [{ type:"letters", c }, ...shuffle(c.filter(x => !FRIENDS.includes(x[0]))).map(x => pick({ q:"Which sound does this letter make?", big:x[0], a:x[2], w:[TRAPS[x[0]], ...others([0, x[2]], s.letters.map(y => [0, y[2]])).map(o => o[1]).filter(o => o !== TRAPS[x[0]])].slice(0, 2), pair:[x[0], x[2]] })),
        ...(tip ? [{ type:"note", s:{ note:tip } }] : []), { type:"join", w:join }, pick({ q:"Which one reads like this?", reads:true, big:lat(a[0]), a:a[0], w:rest(a), pair:a }), ...(c.length > 2 ? [pick({ q:"What do you hear?", hear:b[0], a:b[0], w:rest(b), twin:true, pair:b })] : [])]; })
      .concat(some(read, 3).map(w => pick({ q:"Read it aloud. What is it?", big:w[0], a:w[1], w:others(w, read).slice(0, 2).map(o => o[1]), pair:w, nohint:true }))); },
  // Four new words, then two questions on them before the next four, and one more question on every word at the end.
  words: (s, at = STOPS.indexOf(s)) => [...chunk(s.words, 4).flatMap((c, n, all) => { const pool = all.slice(0, n + 1).flat(), [a, b] = shuffle(c); return [{ type:"meet", c }, ...(c.length > 1 ? [{ type:"match", c }] : []), ...(pool.length > 3 ? [listen(a, pool), ...(b ? [naming(b, pool)] : [])] : [])]; }), ...mixed(s.words, s.words, at), ...(at ? shuffle(s.words.filter(canStress)).slice(0, 2).map(stress) : [])],
  note: s => [{ type:"note", s }, ...s.fills.map(([q, a, w, en, why]) => pick({ q: isRu(q) ? "Complete it." : "Choose the answer.", fill:q, big:q, a, w, why, pair:[q.replace("_", a), en], en }))],
  change: s => [{ type:"change", c:s.change, at:0 }, ...formsOf(s.change)],
  // From the second half on, some sentences have no word tiles.
  say: (s, i = STOPS.indexOf(s)) => { const all = shuffle(s.builds), free = i < 7 ? 0 : 1 + level(i); return [...all.slice(free).map(sentence(s, i)), ...all.slice(0, free).map(b => whichYou(b) ? sentence(s, i)(b) : write([b[0], b[1]], b[2]))]; },
  read: s => [{ type:"read", s }, ...s.read.qs.map(([q, a, w]) => pick({ q:"What does the text say?", big:q, ask:true, a, w, lines:s.read.lines, pair:["", ""] }))],
  scene: s => [{ type:"scene", s, turn:0, log:[], tried:[] }, ...(s.letterWrong ? [line(s, STOPS.indexOf(s))] : [])],
};
// Capitals would give away the first word, so only names keep theirs.
const NAMES = /^(нин|борис|москв|владивосток|байкал|америк|павл|павел|саш|тимур|рит|миш|казан|томск|петербург|санкт|самар|братск|тынд|тобольск|волг|воронеж|ярославл|петрозаводск|комсомольск|северобайкальск|росси)|^(ан[яюие]|аней|вер[аеуы]|верой|уф[аеуы])$/i;
const bits = ru => plain(ru).replace(/[.,!?…:;«»]| [—–-](?= )/g, "").split(/\s+/).map(w => NAMES.test(w) ? w : w.toLowerCase());

function start(id, title, steps, more = {}) { run = { id, title, steps, i:0, total:steps.length, had:won().map(a => a[0]), was:today(), p:0, ...more }; show(); }
// A lesson left halfway is kept on this device, so a reload or a phone call doesn't lose it. Stations are saved as their number, not their contents.
const HOLD = "pismo-run", places = [...STOPS, ...TRIPS, ...SITUATIONS, ...READS];
const hold = () => { try { run ? localStorage.setItem(HOLD, JSON.stringify({ ...run, at:Date.now() }, (_, v) => { const n = places.indexOf(v); return n < 0 ? v : { place:n }; })) : localStorage.removeItem(HOLD); } catch {} };
const held = () => { try { const r = JSON.parse(localStorage.getItem(HOLD), (_, v) => v?.place === undefined ? v : places[v.place]); return r?.i > 0 && r.steps[r.i] && VIEW[r.steps[r.i].type] && Date.now() - r.at < 2 * DAY ? r : null; } catch { return null; } };
const KEYS = { pick:"1 to 4 choose, Enter continues, Space repeats the sound.", match:"Numbers choose a card, Enter continues.", spell:"Click the letters, or type them on a Russian keyboard. Backspace takes one back, Enter checks.", write:"Type with any keyboard: the keys follow the Russian layout shown. Enter checks.", stress:"Numbers choose a vowel, Space repeats the sound.", change:"Numbers choose a form, Enter continues.", join:"Numbers tap a letter, Enter continues.", fade:"Enter hides more words.", split:"Click the first letter of each word. Enter checks.", read:"Numbers show the English of a line, Enter continues.", aloud:"Enter shows the answer, then counts it.", build:"Numbers add a word, Backspace takes one back, Enter checks.", scene:"Numbers choose a reply, Enter continues.", letters:"Numbers play a letter, Enter continues.", meet:"Numbers play a word, Enter continues.", note:"Enter continues." };
function step() {
  const s = run.steps[run.i], turns = s.type === "scene" && s.s.scene.turns.length, before = run.steps.slice(0, run.i).filter(x => !x.retry).length, p = (before + (turns ? (s.turn + !!s.wait) / turns : 0)) / run.total * 96;
  const count = turns ? `${s.turn + 1} of ${turns}` : s.retry ? "Once more" : `${before + 1} of ${run.total}`, here = run.id ? parseInt(run.id) : current()?.[0] ?? STOPS.length - 1;
  main.innerHTML = `<div class="lesson" data-type="${s.type}"><div class="top"><button data-act="quit" aria-label="Leave this lesson">${icon("M6 6l12 12M18 6L6 18")}</button><div><p><b>${run.title}</b><span>${count}</span></p><div class="track" role="progressbar" aria-label="${run.title}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(p)}" aria-valuetext="${count}"><i style="--was:${run.p}%;width:${p}%"></i>${engine.replace("<svg", `<svg style="--was:max(15px,${run.p}%);left:max(15px,${p}%)"`)}</div></div></div>
    <div class="work"><div class="step">${VIEW[s.type](s)}</div><p class="sr" id="live" role="status"></p><div class="foot" id="foot"></div></div>
    <aside class="context">${s.lines ? readLines(s.lines) : `<div class="view">${landscape(here)}<div class="pet" id="mate">${dog("happy")}</div></div>`}<p>${KEYS[s.type]}</p></aside></div>`;
  run.p = p;
  hold();
  main.scrollTop = 0;
  AFTER[s.type]?.(s);
  if (s.type !== "write") main.querySelector("h2")?.focus({ preventScroll:true });
}
const H = q => `<h2 tabindex="-1">${q}</h2>`;
const KB = ["йцукенгшщзхъ", "фывапролджэё", "ячсмитьбю"];
// The same keys on an English keyboard, so nobody has to install a Russian one.
const CODES = Object.fromEntries([["KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight", KB[0]], ["KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote Backquote", KB[1]], ["KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period", KB[2]]].flatMap(([codes, row]) => codes.split(" ").map((c, i) => [c, row[i]])));
const QWERTY = ["qwertyuiop[]", "asdfghjkl;'`", "zxcvbnm,."];
const readLines = lines => `<div class="reading">${lines.map(([ru, en]) => `<div class="row" data-act="line" data-ru="${ru}"><span><b>${T(ru)}</b><button class="sr" data-act="line">Translate</button><small hidden>${en}</small></span>${ear(ru)}</div>`).join("")}</div>`;
const keys = () => `<div class="kb">${KB.map((row, r) => `<div>${[...row].map((c, i) => `<button data-act="type" data-c="${c}" lang="ru">${c}<i aria-hidden="true">${QWERTY[r][i]}</i></button>`).join("")}${r === 2 ? `<button data-act="type" data-c="" aria-label="Delete">⌫</button>` : ""}</div>`).join("")}<div><button class="space" data-act="type" data-c=" " aria-label="Space">space</button></div></div>`;
// The letters taught so far, common ones only, so a spelling question never shows a letter nobody has met.
const abc = () => { const n = run?.id ? parseInt(run.id) : lastRead() + 1, met = STOPS.slice(0, n + 1).flatMap(s => s.letters || []).map(l => l[0].toLowerCase()); return "аоеиктнрслмв".split("").filter(c => met.includes(c)); };
const gap = h => h.replace("_", '<i class="gap"><span class="sr">blank</span></i>');
const VIEW = {
  letters: s => `${H("Meet these letters. Tap each one to hear it.")}<div class="meet">${s.c.map(([l, , ex]) => `<button class="row" data-act="say" data-ru="${l}"><span class="glyph" lang="ru">${l}${"ЬЪ".includes(l) ? "" : `<i>${l.toLowerCase()}</i>`}</span><span><b>${ex}</b>${"ЬЪ".includes(l) ? "<small>a sign, not a sound</small>" : ""}</span>${EAR}</button>`).join("")}</div>`,
  join: s => `${H("Put the letters together. Tap them from left to right.")}<div class="stage tall"><p class="big joined" lang="ru">${[...plain(s.w[0])].map((c, i) => `<button data-act="join" data-n="${i}">${c}</button>`).join("")}</p><p class="big long" id="joined" hidden>${s.w[1]}</p>${s.w[0] === "кот" ? `<span id="joinpic" hidden>${picture("кот")}</span>` : ""}</div>`,
  meet: s => `${H(s.q || "New words. Tap each one and say it aloud.")}<div class="meet">${s.c.map(([ru, en]) => `<button class="row" data-act="say" data-ru="${ru}">${hasPic([ru]) ? picture(key(ru)) : ""}<span><b>${R(ru)}</b><small>${hints && !s.q ? lat(ru) + ", " : ""}${en}</small></span>${EAR}</button>`).join("")}</div>`,
  match: s => { s.left = s.c.length; return `${H("Match the pairs.")}<p class="soft slipnote" id="slip" role="status"></p><div class="opts grid">${shuffle(s.c).map((w, i, a) => [w, s.right?.[i] || (s.right = shuffle(a))[i]]).map(([l, r]) => `<button class="opt" data-act="match" data-side="ru" data-k="${key(l[0])}" data-ru="${l[0]}">${R(l[0])}</button><button class="opt" data-act="match" data-side="en" data-k="${key(r[0])}">${r[1]}</button>`).join("")}</div>`; },
  pick: s => { const ruOpts = s.opts.every(isRu), text = s.big;
    const lines = s.lines ? `<details class="again"><summary>Read it again</summary>${readLines(s.lines)}</details>` : "";
    if (s.letter) return `${H(s.q)}<div class="stage"><p class="sheet hand">${T(s.letter)}</p>${sayBtn(s.letter)}<p class="lat">Tap a word if you've forgotten it.</p></div><div class="opts">${s.opts.map((o, i) => `<button class="opt" data-act="pick" data-n="${i}">${o}</button>`).join("")}</div>`;
    return `${H(s.q)}${lines}<div class="stage">${s.hear ? `<div class="ask">${sayBtn(s.hear, "huge")}${sayBtn(s.hear, "mini", .65)}</div>${s.fill ? `<p class="big long">${gap(R(s.fill))}</p>` : ""}${s.fill || s.twin || run?.test ? `<button class="quiet" data-act="next">I can't listen right now</button>` : `<button class="quiet" data-act="reveal">I can't listen right now</button><p class="big" id="reveal" hidden>${lat(s.hear)}</p>`}`
      : `${s.pic ? picture(s.pic, WORDS.get(s.pic)?.[1]) : ""}${s.svg ? frame(s.svg, SHOWN.get(s.svg)) : ""}<p class="big ${text.length > 12 ? "long" : ""} ${s.hand ? "cursive" : ""}">${gap(isRu(text) ? R(text) : text.replace(/[А-Яа-яёЁ][а-яё']*/g, R))}</p>${isRu(text) && !s.nohint && !s.hand && !s.fill && !s.ask && text.length > 1 ? hint(s.big) : ""}${s.ask && isRu(text) ? sayBtn(text) : ""}${(s.fill || s.check) && s.en ? `<p class="lat">${s.en}</p>` : ""}`}</div>
      <div class="opts ${s.pics || s.svgs ? "grid seen" : s.opts.every(o => o.length < 15) && s.opts.length === 4 ? "grid" : ""}">${s.opts.map((o, i) => `<button class="opt ${s.hand ? "print" : ""}" data-act="pick" data-n="${i}" ${s.pics ? `aria-label="${WORDS.get(o)?.[1] || "cat"}"` : s.svgs ? `aria-label="${SHOWN.get(o)}"` : ""}>${s.pics ? picture(o, "", !s.told) : s.svgs ? frame(o) : ruOpts ? R(o) : o}</button>`).join("")}</div>`; },
  spell: s => { s.out = []; const l = [...plain(s.w[0]).toLowerCase()]; s.l = l; const extra = shuffle([...abc()].filter(c => !l.includes(c))).slice(0, 2); s.tiles = shuffle([...l, ...extra]);
    return `${H("Spell it in Russian.")}<div class="stage"><div class="ask">${sayBtn(s.w[0])}<p class="big long">${s.w[1]}</p></div><div class="slots" id="slots" aria-live="polite">${l.map(() => `<button data-act="letter" lang="ru" aria-label="Empty" disabled></button>`).join("")}</div></div><div class="tiles" id="bank">${s.tiles.map((c, i) => `<button data-act="letter" data-n="${i}" data-c="${c}" lang="ru">${c}</button>`).join("")}</div>`; },
  write: s => `${H(s.fill ? "Type the missing word." : s.w[0].includes(" ") ? "Write this in Russian." : "Write it from memory.")}<div class="stage">${s.fill ? `<p class="big long">${gap(R(s.fill))}</p><p class="lat">${s.w[1]}</p>` : `${s.pic ? picture(s.pic) : ""}<p class="big long">${s.w[1]}</p>`}<input id="write" lang="ru" type="text" inputmode="none" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Your answer in Russian">${run?.test ? "" : `<button class="quiet" data-act="peek">Give me a letter</button>`}</div>${keys()}`,
  stress: s => `${H("Which vowel is the strong one?")}<div class="stage"><div class="ask">${sayBtn(s.w[0])}${sayBtn(s.w[0], "mini", .65)}</div><p class="big stressed" lang="ru">${[...s.w[0].matchAll(/([а-яё])('?)/gi)].map(([, c, strong]) => /[аеиоуыэюя]/i.test(c) ? `<button data-act="stress" data-ok="${strong ? 1 : ""}">${c}</button>` : c).join("")}</p><p class="lat">${s.w[1]}</p></div>`,
  change: s => { const { word, en, forms } = s.c, [form, q, tr, why] = forms[s.at], all = forms.map(f => plain(f[0]).toLowerCase()); let n = 0; while (all.every(f => f[n] && f[n] === all[0][n])) n++;
    const ending = f => { let raw = 0, seen = 0; while (seen < n) if (f[raw++] !== "'") seen++; if (f[raw] === "'") raw++; return R(f.slice(0, raw)) + (f.length > raw ? `<mark>${R(f.slice(raw))}</mark>` : ""); };
    return `${H(`One word, ${new Set(all).size} forms: ${R(word)}, ${en}`)}<div class="stage"><p class="big long">${q.split("_").map(x => R(x)).join(ending(form))}</p><p class="lat">${tr}</p><p>${inline(why)}</p>${sayBtn(q.replace("_", form))}</div><div class="opts grid">${forms.map((f, i) => `<button class="opt ${i === s.at ? "sel" : ""}" data-act="form" data-n="${i}" aria-pressed="${i === s.at}">${ending(f[0])}</button>`).join("")}</div>`; },
  aloud: s => `${H("Say this in Russian, out loud.")}<div class="stage"><p class="big long">${s.en}</p><p class="big long" id="model" hidden>${R(s.ru)}</p></div>`,
  read: ({ s }) => `<h2 class="title" tabindex="-1">${s.read.title}</h2><button class="quiet" data-act="all">Listen to all of it</button><p class="soft">Tap a line for its English, or one word to look it up.</p>${readLines(s.read.lines)}`,
  build: s => { s.out = []; return `${H("Build this sentence.")}<div class="stage"><p class="big long">${s.en}</p></div><div class="tiles answer" id="answer" aria-label="Your sentence"></div><div class="tiles" id="bank">${s.tiles.map((w, i) => `<button data-act="tile" data-n="${i}" lang="ru">${w}</button>`).join("")}</div>`; },
  note: ({ s }) => `<h2 class="title" tabindex="-1">${s.note.title}</h2>${note(s)}`,
  scene: s => { const turn = s.s.scene.turns[s.turn], who = turn?.who || s.s.scene.who;
    return `${H(s.s.scene.goal)}<div class="who">${face(who)}<p><b>${CAST[who][1]}</b> <span class="soft">${R(CAST[who][0])}</span><br>${s.turn || s.log.length ? "" : s.s.scene.set}</p></div>
      <div class="chat" aria-live="polite">${s.log.map(([ru, en, me]) => `<div class="bub ${me ? "me" : ""}"><b>${T(ru)}</b><small>${en}</small>${me ? `<button data-act="say" data-ru="${ru}">${EAR}Listen</button>` : ""}</div>`).join("")}
      ${s.wait ? "" : `<div class="bub"><b>${T(turn.say[0])}</b><small id="meaning" hidden>${turn.say[1]}</small><button data-act="say" data-ru="${turn.say[0]}">${EAR}Listen</button><button data-act="meaning">Translate</button></div>`}</div>
      ${s.wait ? "" : `<div class="opts" id="replies">${s.order.map(i => `<button class="opt ${s.tried.includes(i) ? "gone" : ""}" ${s.tried.includes(i) ? "disabled" : ""} data-act="reply" data-n="${i}">${R(turn.opts[i][0])}</button>`).join("")}${canHear() ? `<button class="quiet wide" data-act="answer">Say your answer</button>` : ""}</div>`}`; },
};
const tell = m => { $("#live").textContent = m; };
const cont = (label = t("next")) => `<button class="cta" data-act="next">${label}</button>`;
const AFTER = {
  letters: () => $("#foot").innerHTML = cont(), meet: () => $("#foot").innerHTML = cont(), note: () => $("#foot").innerHTML = cont("Try it"), read: () => $("#foot").innerHTML = cont("Answer the questions"), change: () => $("#foot").innerHTML = cont("Try it"),
  aloud: () => $("#foot").innerHTML = `<button class="cta" data-act="model">I've said it. Let me compare</button>${canHear() ? `<button class="cta second" data-act="listenToMe">Check my pronunciation</button>` : canRecord() ? `<button class="cta second" data-act="record">Record and compare</button>` : ""}<button class="quiet wide" data-act="next">I can't talk right now</button>`,
  stress: s => { $("#foot").hidden = true; speak(s.w[0]); }, write: () => { $("#foot").innerHTML = `<button class="cta" id="check" data-act="written" disabled>${t("check")}</button>`; const box = $("#write"), prompt = main.querySelector(".stage .big"); prompt.id = "write-prompt"; box.setAttribute("aria-describedby", prompt.id); box.focus({ preventScroll:true }); },
  match: () => $("#foot").hidden = true, join: () => $("#foot").hidden = true, spell: () => $("#foot").innerHTML = `<button class="cta" id="check" data-act="spelled" disabled>${t("check")}</button>`,
  pick: s => { $("#foot").hidden = true; if (s.hear) speak(s.hear); else if (s.ask && isRu(s.big)) speak(s.big); },
  build: () => $("#foot").innerHTML = `<button class="cta" id="check" data-act="check" disabled>${t("check")}</button>`,
  scene: s => { s.wait ? $("#foot").innerHTML = cont() : $("#foot").hidden = true;
    if (run.i && !s.log.length) speak(s.s.scene.turns[0].say[0]);
    if (s.wait) main.scrollTop = main.scrollHeight; else if (s.log.length) $("#replies").scrollIntoView({ block:"end" }); },
};
const newTurn = s => { s.order = shuffle(s.s.scene.turns[s.turn].opts.map((_, i) => i)); s.tried = []; };

// What the wrong answer really was, so two things that got mixed up are told apart.
const mistaken = (s, got) => { if (s.reads) return `${cap(got)} reads “${lat(got)}”.`; const letter = STOPS.flatMap(x => x.letters || []).find(l => l[2] === got); if (letter) return `“${got}” is ${letter[0]}.`;
  const ru = s.pics || isRu(got), w = ru ? WORDS.get(key(got)) : [...WORDS.values()].find(w => w[1] === got);
  return !w ? "" : ru ? `${cap(w[0])} means “${w[1]}”.` : `“${got}” is ${w[0]}.`; };
// The two spellings side by side, letter against letter (edit distance), with the usual reason for each slip.
const quietly = "бпвфгкдтжшзс", PAIRS = { оа:"Without the stress, о sounds like а. It's still written о.", еи:"Without the stress, е sounds close to и. It's still written е.", яи:"Without the stress, я sounds close to и. It's still written я.", ея:"This one is е. At the start of a word я is ya and е is ye.", еэ:"After a consonant it's nearly always е. Э is rare.", вб:"В sounds like v, and б like b.", бв:"Б sounds like b, and в like v.", рп:"Р is a rolled r, and п is p.", пр:"П is p, and р is a rolled r.", ни:"Н sounds like n, and и like ee.", ин:"И sounds like ee, and н like n.", уи:"У sounds like oo, and и like ee.", ск:"С is always s. The k sound is к.", ыи:"Ы is the deeper sound, further back than и.", иы:"И is the light ee sound. Ы is deeper.", шщ:"Ш is hard. Щ is longer and softer.", щш:"Щ is longer and softer than ш.", ёе:"The strong sound yo is ё.", ьъ:"It's the soft sign, ь." };
const spelling = (got, want) => { got = key(got); want = key(want); const n = got.length, m = want.length, d = Array.from({ length:n + 1 }, (_, i) => Array.from({ length:m + 1 }, (_, j) => i && j ? 0 : i + j));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (got[i - 1] !== want[j - 1]));
  const wrote = x => `You wrote “${x}”.`; if (d[n][m] > Math.max(2, m / 3)) return wrote(got);
  let i = n, j = m, out = "", why = ""; while (i || j) {
    if (i && j && d[i][j] === d[i - 1][j - 1] + (got[i - 1] !== want[j - 1])) { const g = got[--i], w = want[--j]; out = (g === w ? g : `<mark class="off">${g}</mark>`) + out; if (g !== w) { const q = quietly.indexOf(w); why = PAIRS[w + g] || (q >= 0 && q % 2 === 0 && quietly[q + 1] === g ? `Here ${w} sounds like ${g}. It's still written ${w}.` : `It's ${w}, not ${g}.`); } }
    else if (j && d[i][j] === d[i][j - 1] + 1) { const w = want[--j]; out = '<mark class="off">_</mark>' + out; why = w === "ь" ? "The soft sign has no sound of its own, but it has to be written." : w === " " ? "These are separate words." : `One ${w} is missing.`; }
    else { const g = got[--i]; out = `<mark class="off">${g}</mark>` + out; why = g === " " ? "It's one word." : `There's one ${g} too many.`; } }
  return `${wrote(out)} ${why}`; };
// The same for a sentence built from words.
let bare; const known = w => { bare ||= new Map([...COURSE.values()].map(x => [key(x[0]), { say:x[0], en:x[1], lemma:x[0] }]).concat([...FORMS].map(([x, f]) => [key(x), f]))); return bare.get(w); };
const wording = (got, goals) => { const lack = g => g.filter(w => !got.includes(w)), best = goals.map(tokens).sort((a, b) => lack(a).length - lack(b).length)[0], extra = got.filter(w => !best.includes(w)), miss = lack(best), full = w => { const f = known(w); return f?.en ? `${f.say} (${f.en})` : w; };
  if (!extra.length && !miss.length) return got.length > best.length ? "One word is there twice." : "All the right words, but in another order.";
  if (extra.length === 1 && miss.length === 1 && known(extra[0]) && known(extra[0]).lemma === known(miss[0])?.lemma) return `The right word in the wrong form: ${known(miss[0]).say}, not ${known(extra[0]).say}.`;
  return [extra.length && `Doesn't belong: ${extra.map(full).join(", ")}.`, miss.length && `Missing: ${miss.map(full).join(", ")}.`].filter(Boolean).join(" "); };

function verdict(ok, pair, why = "") {
  if (run.test) return marked(ok, pair);
  const ru = pair[0] && isRu(pair[0]) && !pair[0].includes("=") ? pair[0] : "";
  run.row = ok ? (run.row || 0) + 1 : 0;
  if (ok) point(); else { run.slips = 1; if (ru && pair[1] && !run.lost?.some(p => p[0] === ru)) (run.lost ??= []).push([ru, pair[1]]); }
  keep();
  // Leaving now and coming back starts at the next question, so an answer can't count twice.
  if (run.steps[run.i + 1]) { run.i++; hold(); run.i--; }
  const f = $("#foot"), cheer = ok && run.row % 5 === 0, mate = $("#mate");
  f.hidden = false; f.className = "foot " + (ok ? "ok" : "no");
  f.innerHTML = `<div class="msg ${ok && !cheer ? "slim" : ""}"><div role="status"><b>${cheer ? `${run.row} right in a row` : t(ok ? "right" : "wrong")}</b>${ru ? `${T(ru)}${pair[1] ? ` <span>(${pair[1]})</span>` : ""}` : ""}${why ? `<br>${why.replace(/[А-Яа-яёЁ][а-яё']*/g, R)}` : ""}</div>${ok && !cheer ? "" : dog(ok ? "cheer" : "sorry")}${ru ? ear(ru) : ""}</div>${cont(ok ? undefined : "Got it")}`;
  if (mate) mate.innerHTML = dog(ok ? "cheer" : "sorry");
  if (!ok) $(".again")?.setAttribute("open", "");
  if (ru) speak(ru);
  tell(f.querySelector("[role=status]").textContent);
  f.querySelector(".cta").focus({ preventScroll:true });
}
const score = (...a) => run.test || grade(...a); // a test never touches the review schedule
const again = s => run.test || (s.missed = true, run.steps.splice(run.i + 4, 0, { ...s, retry:true, ...(s.opts ? { opts: shuffle(s.opts) } : {}), peeked:false, hide:0, cuts:null }));

const scraps = () => `<span class="scraps" aria-hidden="true">${Array.from({ length:26 }, (_, i) => `<i style="--x:${Math.random() * 360 - 180 | 0}px;--y:${-60 - Math.random() * 190 | 0}px;--r:${Math.random() * 720 | 0}deg;--d:${i % 5 * 40}ms"></i>`).join("")}</span>`;
function finish() {
  if (run.test) return result();
  try { localStorage.removeItem(HOLD); } catch {}
  if (run.mark) S.done[run.mark] = 1;
  const { id } = run, [i, l] = id ? id.split("-") : [], n = +i;
  const wasDone = id && stopDone(n);
  if (id) { S.done[id] = 1; if (!run.slips) S.clean[id] = 1; if (l === "words") STOPS[n].words.forEach(w => { if (!S.words[key(w[0])]) grade(key(w[0]), true); }); }
  if (id && !wasDone && stopDone(n)) S.again[n] ??= [2, dueAt(2), 0];
  if (run.steps.some(x => x.peeked)) run.slips = 1;
  const back = run.repeat, missed = run.steps.filter(x => !x.retry && (x.missed || x.peeked)).length; if (back !== undefined) settle(back, missed);
  const kept = (run.lost || []).filter(([ru, en]) => S.lines[key(ru)]?.[4] > Date.now() - 1000 || remember(ru, en)).length;
  save();
  const complete = id && !wasDone && stopDone(n), now = current(), changed = complete && Object.values(UI).filter(u => u[2] === n);
  const proud = id && !complete && l !== "scene" && (l === "letters" ? shuffle(BLENDS[n].read)[0] : shuffle(STOPS[n].builds)[0].slice(0, 2));
  const fresh = won().filter(a => !run.had.includes(a[0])), full = run.was < GOAL && today() >= GOAL;
  const life = complete && opened(SITUATIONS, lastRead()).find(([, n]) => !S.done["life-" + n]), trip = complete && !life && stopDone(2) ? TRIPS.findIndex(s => s.after <= lastRead() + 1 && s.words.some(w => !S.words[key(w[0])])) : -1;
  const aside = life ? ["life", life[1], life[0].title, `An everyday situation, with ${CAST[life[0].who][1]}`] : trip >= 0 ? ["trip", trip, TRIPS[trip].title, "A side trip with everyday words"] : complete && !now ? ["daily", 0, "Keep your Russian fresh", "Today's session"]
    : run.title === DAILY && nextRepeat() !== null ? ["repeat", nextRepeat(), `Repeat ${STOPS[nextRepeat()].en}`, STOPS[nextRepeat()].note.title] : null;
  main.innerHTML = `<div class="wrap duo end ${complete ? "" : "part"}"><div class="cheer">${complete ? stamp(n, "new") : ""}${dog("cheer")}${complete || full || fresh.length ? scraps() : ""}</div><div>${complete
    ? `<h1>${n === HOME - 1 ? "You delivered the letter" : n === SOUTH - 1 ? "Every letter is home" : n === ALBUM - 1 ? "You made it to the sea" : n === TAPE - 1 ? "The album is full" : n === STOPS.length - 1 ? "The story has its ending" : ["A new line in the letter", "Another answer from Pavel", "A postcard from Nina", "A new page in the album", "Another line of the story"][partOf(n)]}</h1><div class="sheet">${letterLine(STOPS[n].letter)}</div>${changed.map(u => `<p>From now on, “${u[0]}” in this app says ${R(u[1])}.</p>`).join("")}${now ? `<p>Next stop: ${STOPS[now[0]].en}. ${inline(STOPS[now[0]].topic)}.</p>` : `<p>You've crossed the country, followed it north to the sea, finished a story and learned ${learnedCount()} words. Keep them with a session a day.</p>`}`
    : back !== undefined ? `<h1>${missed > 5 ? `${STOPS[back].en} needs another go` : `${STOPS[back].en} is fresh again`}</h1><p>${run.slips ? "" : "Not one mistake. "}It comes back ${inDays(daysTo(S.again[back][1])).toLowerCase()}.</p>${missed ? `<details class="credits"><summary><b>Read the grammar again</b></summary>${note(STOPS[back])}</details>` : ""}`
    : `<h1>${id ? `${LEGS[l]} done` : `${run.title} done`}</h1><p>${run.slips ? "" : "Not one mistake. "}${id ? (l === "words" ? "These words will come back for review tomorrow." : now ? `Up next: ${LEGS[now[1]].toLowerCase()} in ${STOPS[now[0]].en}.` : "You can replay any part from the route.") : `${waitingWords() || "No"} ${waitingWords() === 1 ? "word" : "words"} left to review.`}</p>${proud ? `<h2>${l === "letters" ? "You can read this now" : "You can say this now"}</h2><div class="rows">${row(...proud)}</div>` : ""}`}
    ${run.lost?.length ? `<h2>Worth another look</h2><div class="rows">${run.lost.slice(0, 4).map(p => row(...p)).join("")}</div>${kept ? `<p class="soft">${kept === 1 ? "The sentence comes" : "The sentences come"} back in Today's session.</p>` : ""}` : ""}
    ${ticket(run.was)}${fresh.length ? `<ul class="awards">${fresh.map(a => award(a, true)).join("")}</ul>` : ""}
    <div class="acts">${id && now ? `<button class="cta" data-act="leg" data-i="${now[0]}" data-l="${now[1]}">${t("next")}</button>` : ""}${aside ? `<button class="cta second" data-act="${aside[0]}" data-n="${aside[1]}">${aside[2]}<small>${aside[3]}</small></button>` : ""}<button class="cta second" data-act="quit">${t("finish")}</button></div></div></div>`;
  main.scrollTop = 0;
  if (complete) speak(STOPS[n].letter[0]);
}

/* ---------- Actions ---------- */
const ACT = {
  tab: el => { tab = el.dataset.tab; show(); main.scrollTop = 0; },
  sky: el => { S.sky = [el.dataset.k, Date.now()]; save(); main.querySelectorAll("[data-act=sky]").forEach(b => b.setAttribute("aria-pressed", b === el)); },
  shelf: el => { shelf = el.dataset.k; book(); main.querySelector(`[data-k="${shelf}"]`).focus(); },
  showEnglish: () => { english = !english; letter(); $("[data-act=showEnglish]").focus(); },
  pet: () => { const line = CHAT[Math.random() * CHAT.length | 0]; $("#petsay").innerHTML = chat(line); speak(line[0]); },
  say: el => speak(el.dataset.ru, +el.dataset.rate || undefined),
  leg: ({ dataset: { i, l } }) => { const steps = BUILD[l](STOPS[i]); if (l === "scene") newTurn(steps[0]); start(i + "-" + l, `${STOPS[i].en}: ${LEGS[l]}`, steps); if (l === "scene") speak(STOPS[i].scene.turns[0].say[0]); },
  practise: () => start("", "Review", reviews(12)),
  daily: () => start("", DAILY, session()),
  quit: () => { run = null; wanted++; hush(); save(); show(); },
  next: () => {
    wanted++; hush();
    const s = run.steps[run.i];
    if (s.type === "scene" && ++s.turn < s.s.scene.turns.length) { s.wait = false; newTurn(s); step(); return speak(s.s.scene.turns[s.turn].say[0]); }
    ++run.i < run.steps.length ? step() : finish();
  },
  reveal: el => { $("#reveal").hidden = false; run.steps[run.i].skill = "words"; el.remove(); }, // read, not heard
  // Each letter sounds when tapped, and after the last one the whole word does.
  join: el => { const s = run.steps[run.i], all = [...main.querySelectorAll("[data-act=join]")]; el.classList.add("on"); speak(el.textContent.toUpperCase());
    if (all.every(b => b.classList.contains("on")) && $("#foot").hidden) { $("#foot").hidden = false; $("#foot").innerHTML = cont(); $("#joined").hidden = false; if ($("#joinpic")) $("#joinpic").hidden = false; tell(s.w[1]); $("#foot .cta").focus({ preventScroll:true }); const at = wanted; setTimeout(() => { if (at === wanted && run?.steps[run.i] === s) speak(s.w[0]); }, 800); } },
  meaning: el => { $("#meaning").hidden = false; el.remove(); },
  pick: el => {
    const s = run.steps[run.i], chosen = s.opts[el.dataset.n], ok = chosen === s.a;
    main.querySelectorAll(".opt").forEach((b, i) => { b.disabled = true; if (s.opts[i] === s.a) b.classList.add("right"); });
    if (!ok) { el.classList.add("bad"); again(s); }
    if (s.k) score(s.k, ok, s.skill);
    verdict(ok, s.pair, s.why || (ok ? "" : mistaken(s, chosen)));
  },
  match: el => {
    const s = run.steps[run.i], sel = main.querySelector(".sel");
    if (el.dataset.ru) speak(el.dataset.ru);
    if (!sel || sel.dataset.side === el.dataset.side) { sel?.classList.remove("sel"); sel?.removeAttribute("aria-pressed"); el.setAttribute("aria-pressed", "true"); return el.classList.add("sel"); }
    sel.classList.remove("sel"); sel.removeAttribute("aria-pressed"); tell(sel.dataset.k === el.dataset.k ? "Matched" : "Not a pair");
    if (sel.dataset.k !== el.dataset.k) { run.slips = 1; const w = WORDS.get((sel.dataset.ru ? sel : el).dataset.k); if (w) { $("#slip").innerHTML = `${R(cap(w[0]))} means “${w[1]}”.`; if (!run.lost?.some(p => p[0] === w[0])) (run.lost ??= []).push(w); } for (const b of [sel, el]) { b.classList.add("bad"); setTimeout(() => b.classList.remove("bad"), 500); } return; }
    for (const b of [sel, el]) { b.disabled = true; b.classList.add("right", "gone"); }
    if (!--s.left) { $("#foot").hidden = false; $("#foot").innerHTML = cont(); $("#foot .cta").focus(); }
  },
  // A tap puts the letter in the first empty place; a second tap, on the letter or its place, takes it back.
  letter: el => {
    const s = run.steps[run.i], n = +el.dataset.n, at = s.out.indexOf(n), to = at < 0 ? s.l.findIndex((_, i) => s.out[i] == null) : at;
    if (to < 0) return;
    s.out[to] = at < 0 ? n : null;
    [...$("#slots").children].forEach((b, i) => { const c = s.tiles[s.out[i]] || ""; b.textContent = c; b.dataset.n = s.out[i]; b.disabled = !c; b.setAttribute("aria-label", c ? `${c}, take it back` : "Empty"); });
    [...$("#bank").children].forEach((b, i) => b.setAttribute("aria-pressed", b.classList.toggle("used", s.out.includes(i))));
    $("#check").disabled = s.l.some((_, i) => s.out[i] == null);
  },
  spelled: () => {
    const s = run.steps[run.i], got = s.l.map((_, i) => s.tiles[s.out[i]]), ok = got.join("") === s.l.join("");
    main.querySelectorAll("#slots button, #bank button").forEach(b => b.disabled = true);
    [...$("#slots").children].forEach((b, i) => b.classList.add(got[i] === s.l[i] ? "right" : "bad"));
    score(s.k, ok, "make");
    if (!ok) again(s);
    verdict(ok, s.w, ok ? "" : spelling(got.join(""), s.w[0]));
  },
  tile: el => {
    const s = run.steps[run.i], n = +el.dataset.n, at = s.out.indexOf(n), was = el.getBoundingClientRect();
    at < 0 ? s.out.push(n) : s.out.splice(at, 1);
    $("#answer").innerHTML = s.out.map(n => `<button data-act="tile" data-n="${n}" lang="ru">${s.tiles[n]}</button>`).join("");
    [...$("#bank").children].forEach((b, i) => { b.disabled = b.classList.toggle("used", s.out.includes(i)); });
    $("#check").disabled = !s.out.length;
    const to = $(at < 0 ? `#answer [data-n="${n}"]` : `#bank [data-n="${n}"]`), box = to.getBoundingClientRect();
    if (!still.matches) to.animate([{ transform:`translate(${was.x - box.x}px,${was.y - box.y}px)` }, {}], { duration:220, easing:"cubic-bezier(.2,.8,.2,1)" });
  },
  check: () => {
    const s = run.steps[run.i], got = key(s.out.map(n => s.tiles[n]).join(" "));
    const ok = [s.ru, ...s.alts].some(a => tokens(a).join(" ") === got);
    main.querySelectorAll(".tiles button").forEach(b => b.disabled = true);
    if (s.line && !s.retry) settleLine(s.line, ok);
    if (!ok) again(s);
    verdict(ok, [s.ru, s.en], ok ? "" : wording(got.split(" "), [s.ru, ...s.alts]));
  },
  type: el => typed(el.dataset.c),
  peek: el => { const s = run.steps[run.i], box = $("#write"); want = plain(s.w[0]).toLowerCase(); s.peeked = true; let n = 0; while (n < want.length && box.value[n]?.toLowerCase() === want[n]) n++; box.value = want.slice(0, n + 1); $("#check").disabled = false; if (n + 1 >= want.length) el.remove(); box.focus({ preventScroll:true }); },
  written: () => {
    const s = run.steps[run.i], box = $("#write"), flat = x => key(x).replace(/ё/g, "е").replace(/здесь/g, "тут").replace(/[\s-]+/g, " "), got = flat(box.value), ok = !/[a-z\d]/i.test(box.value) && [s.w[0], ...s.alts].some(a => flat(a) === got);
    const twin = !ok && [...WORDS.values()].find(w => flat(w[0]) === got && alike(w, s.w));
    if (twin) { $("#check").disabled = true; box.value = ""; box.focus({ preventScroll:true }); return toast(`${plain(twin[0])} is a good answer, but another word is wanted here. It starts with “${plain(s.w[0])[0].toLowerCase()}”.`); }
    box.disabled = true; box.classList.add(ok ? "right" : "bad"); main.querySelectorAll(".kb button").forEach(b => b.disabled = true);
    $("[data-act=peek]")?.remove();
    score(s.k, ok && !s.peeked, "make");
    if (!ok) again(s);
    verdict(ok, s.pair || s.w, [ok ? "" : spelling(box.value, [s.w[0], ...s.alts].sort((a, b) => Math.abs(key(a).length - got.length) - Math.abs(key(b).length - got.length))[0]), s.why].filter(Boolean).join(" "));
  },
  stress: el => {
    const s = run.steps[run.i], ok = !!el.dataset.ok;
    main.querySelectorAll(".stressed button").forEach(b => { b.disabled = true; if (b.dataset.ok) b.classList.add("right"); });
    if (!ok) { el.classList.add("bad"); again(s); }
    score(s.k, ok, "hear"); verdict(ok, s.w);
  },
  form: el => { const s = run.steps[run.i]; s.at = +el.dataset.n; const [f, q] = s.c.forms[s.at]; step(); speak(q.replace("_", f)); main.querySelectorAll("[data-act=form]")[s.at].focus(); },
  line: el => { const en = el.closest(".row").querySelector("small"); en.hidden = !en.hidden; },
  backup: async () => { const box = $("#code"); box.value = await packUp(); box.select(); try { await navigator.clipboard.writeText(box.value); toast("Copied. Paste it into a note or a message to yourself."); } catch { toast("The code is selected. Copy it from the box."); } },
  restore: async () => {
    let from; try { from = await unpack($("#code").value); } catch { return toast("That isn't a complete Pismo code. Copy all of it and try again."); }
    const news = absorb(S, from); if (news) { save(); show(); } toast(news && !stored && !cloud ? "Added for now, but this browser won't keep it. Close the page and it's gone." : news ? "Added. Your progress is up to date." : "Everything in that code is here already.");
  },
  resume: () => { run = held(); show(); },
  model: () => { const s = run.steps[run.i]; $("#model").hidden = false; speak(s.ru); $("#foot").innerHTML = `<button class="cta" data-act="said" data-ok="1">I got it</button><button class="cta second" data-act="said">Try again later</button>`; $("#foot .cta").focus(); },
  said: el => { if (el.dataset.ok) { point(); keep(); } else { run.slips = 1; again(run.steps[run.i]); } ACT.next(); },
  all: async () => { for (const row of main.querySelectorAll(".reading .row")) {
    if (!row.isConnected) return;
    const mine = wanted + 1;
    const how = await speak(row.dataset.ru, slow ? .75 : 1);
    if (mine !== wanted || !row.isConnected) return;
    if (how === "spoken") continue;
    if (!player || player.paused) return;
    row.classList.add("now");
    await new Promise(done => {
      const finish = () => { for (const event of ["ended", "pause", "error"]) player.removeEventListener(event, finish); done(); };
      for (const event of ["ended", "pause", "error"]) player.addEventListener(event, finish);
    });
    row.classList.remove("now");
    if (mine !== wanted || !row.isConnected || !player.ended) return; }
    return true; },
  toSettings: () => $("#settings").scrollIntoView({ block:"start" }),
  trip: el => { const s = TRIPS[el.dataset.n]; start("", s.title, [{ type:"note", s }, ...BUILD.words(s, 5)]); },
  ears: () => start("", "Train your ear", twins(10)),
  reply: el => {
    const s = run.steps[run.i], turn = s.s.scene.turns[s.turn], [ru, en, r, ren, ok] = turn.opts[el.dataset.n];
    if (!s.tried.length) s.log.push([...turn.say, 0]);
    s.log.push([ru, en, 1], [r, ren, 0]);
    s.tried.push(+el.dataset.n);
    if (ok) { s.wait = true; point(); keep(); } else run.slips = 1;
    step(); speak(r);
  },
};
// Answers are kept on the device at once; the account gets them when a lesson ends or the app goes to the background.
document.addEventListener("visibilitychange", () => { if (document.hidden) { if (hearing || tape) hush(); save(); } });
document.addEventListener("pointerup", unlock, { once:true });
document.addEventListener("click", e => { if (e.target.id === "card") return e.target.close(); const el = e.target.closest("[data-act]"); if (el) ACT[el.dataset.act](el); });
const typed = c => { const box = $("#write"); if (!box || box.disabled) return; const start = box.selectionStart ?? box.value.length, end = box.selectionEnd ?? start; box.setRangeText(c, !c && start === end ? Math.max(0, start - 1) : start, end, "end"); $("#check").disabled = !box.value.trim(); };
document.addEventListener("keydown", e => {
  if ($("#card").open) return;
  if (e.isComposing || e.key === "Dead" || e.key === "Process") return;
  if (e.target.id === "write" && !e.ctrlKey && !e.metaKey && !e.altKey) {
    if (e.key === "Enter") { e.preventDefault(); if (!e.repeat) $("#check")?.click(); }
    else if (CODES[e.code] && !/[а-яё]/i.test(e.key)) { e.preventDefault(); typed(CODES[e.code]); }
    return;
  }
  if (e.repeat || e.isComposing || e.ctrlKey || e.metaKey || e.altKey || e.target.matches("input, textarea")) return;
  const hit = el => { if (el && !el.disabled) { e.preventDefault(); el.click(); } }, at = document.activeElement;
  if (!run) { if (e.key === "/" && $("#search")) { e.preventDefault(); $("#search").focus(); } return; }
  if (/^[1-9]$/.test(e.key)) hit(main.querySelectorAll(".opt, .frame, #bank button, .meet .row, .reading .row, .stressed button, .joined button")[e.key - 1]);
  else if (e.key === "Backspace") hit($("#answer")?.lastElementChild || [...main.querySelectorAll("#slots button:enabled")].at(-1));
  // A button reached with Tab keeps its own Enter and Space.
  else if (e.key === "Enter" && !at.matches("button:focus-visible, summary")) hit($("#foot .cta"));
  else if (e.key === " " && !at.matches("button:focus-visible, summary")) hit(main.querySelector(".work [data-act=say]"));
  else hit([...main.querySelectorAll("#bank [data-act=letter]:not(.used)")].find(b => b.dataset.c === e.key.toLowerCase()));
});
document.addEventListener("input", e => {
  if (e.target.id === "write") $("#check").disabled = !e.target.value.trim();
  if (e.target.id === "search") search(e.target.value);
  if (e.target.id === "hints") { hints = e.target.checked; save(); }
  if (e.target.id === "remind" && e.target.value) { try { localStorage.setItem("pismo-remind", e.target.value); } catch {} tellPhone({ remind: e.target.value }); }
});
document.addEventListener("change", e => { if (e.target.id === "petname") { S.pet = [e.target.value.trim(), Date.now()]; save(); } });

// On its own web address the app installs and works offline. Claude's page needs neither.
if (!window.claude && window.location?.protocol === "https:" && navigator.serviceWorker) {
  // A first visit loads everything before the worker is there, so fetch it once more for the worker to keep.
  navigator.serviceWorker.addEventListener("controllerchange", () => [location.href, ...performance.getEntriesByType("resource").map(e => e.name)].forEach(u => fetch(u).catch(() => {})), { once:true });
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
