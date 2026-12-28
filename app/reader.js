// Texts from outside the course: paste any Russian, tap its words. Also the requests that make a chatbot write for this learner.

/* ---------- Any Russian text, word by word ---------- */
const CYR = /[а-яё]+(?:'[а-яё]*)*(?:-[а-яё']+)*/gi, NOUNFORMS = ["N", "G", "D", "A", "I", "P", "pN", "pG", "pD", "pA", "pI", "pP"], VERBFORMS = ["1", "2", "3", "4", "5", "6", "hm", "hf", "hn", "hp", "!", "!!"];
const escaped = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`);
// Stress marks arrive as an accent over the vowel or not at all. Both become the app's own spelling: а'.
const pasted = s => s.normalize("NFC").replace(/([аеиоуыэюяё])\u0301/gi, (_, v) => /ё/i.test(v) ? v : v + "'").replace(/\u0301/g, "").trim();
let taughtForms; const taughtAs = w => { taughtForms ||= [...COURSE.values()].map(c => find(c[0].toLowerCase())).concat([...FORMS.values()]).reduce((m, f) => { if (f && !/\s/.test(f.say)) { const k = bareForm(f.say); m.set(k, [...m.get(k) || [], f]); } return m; }, new Map()); return taughtForms.get(w) || []; };
// Everything each word could be, most common first: { e: its entry, say: the form with its stress, n: which form }. One pass over the dictionary for the whole text.
async function resolve(words) {
  const want = new Set(words.map(bareForm)), starts = new Set([...want].map(w => w.slice(0, 2))), got = new Map(), add = (k, hit) => got.set(k, [...got.get(k) || [], hit]);
  (await dictionary().catch(() => [])).forEach((e, rank) => {
    if (want.has(e.bare)) add(e.bare, { e, rank, say:e.ru, n:-1 });
    if (e.forms && (e.odd[0] || starts.has(e.bare.slice(0, 2)))) wordForms(e).forEach((f, n) => { if (f && want.has(bareForm(f))) add(bareForm(f), { e, rank, say:f, n }); });
  });
  // A rare word doesn't get to cast doubt on a common one: уже' is "already", not the "narrower" у'же.
  for (const [k, hits] of got) got.set(k, hits.filter(h => h.rank <= 4 * (hits[0].rank + 25)));
  return got;
}
// The spelling with its stress, or the word as it came when two readings are possible.
const spoken = (w, hits = []) => { if (w.includes("'")) return w; const course = taughtAs(bareForm(w)).map(f => f.say), says = new Set([...course, ...hits.map(h => h.say)].map(x => x.toLowerCase()).filter(x => !/ё/i.test(w) || x.includes("ё")));
  if (says.size !== 1) return w; const say = [...says][0]; return w[0] === w[0].toLowerCase() ? say : w.length > 1 && w === w.toUpperCase() ? say.toUpperCase() : cap(say); };
const stressed = async text => { text = plain(pasted(text)); const got = await resolve(text.match(CYR) || []); return text.replace(CYR, w => spoken(w, got.get(bareForm(w)))); };

/* ---------- The reader ---------- */
const TEXTS = "pismo-texts"; // on this device only: a text can be long, and private
const texts = () => { try { const l = JSON.parse(localStorage.getItem(TEXTS)); return Array.isArray(l) ? l.filter(x => typeof x === "string") : []; } catch { return []; } };
const shelve = l => { try { localStorage.setItem(TEXTS, JSON.stringify(l.slice(0, 10))); } catch {} };
KEYS.own = "Tap a word to see what it means.";
VIEW.own = s => s.text ? `<h2 class="title" tabindex="-1">Your text</h2><div id="owntext"><p class="soft">Looking up the words…</p></div>`
  : `${H("Read any Russian text")}<p class="soft">Paste a message, an article or a song. Tap a word in it to see what it means and add it to your words.</p><div class="backup"><textarea id="own" rows="7" lang="ru" maxlength="20000" spellcheck="false" autocomplete="off" aria-label="Your Russian text" placeholder="Вставьте текст"></textarea></div>
    ${texts().length ? `<h2>Texts you've read</h2><div class="rows">${texts().map((x, i) => `<button data-act="reopen" data-i="${i}"><span><b lang="ru">${escaped(x.slice(0, 48))}${x.length > 48 ? "…" : ""}</b></span></button>`).join("")}</div><button class="quiet" data-act="clearTexts">Remove these texts</button>` : ""}`;
AFTER.own = async s => {
  $("#foot").innerHTML = s.text ? `<button class="cta" data-act="next">I've read it</button>${s.ask ? "" : `<button class="cta second" data-act="own">Another text</button>`}` : `<button class="cta" data-act="readOwn">Read it</button>`;
  if (!s.text) return;
  const words = s.text.match(CYR) || [], got = s.got = await resolve(words); if (run?.steps[run.i] !== s) return;
  const box = $("#owntext"), entries = new Map(words.flatMap(w => { const h = got.get(bareForm(w))?.[0]; return h ? [[h.e.k, h]] : []; })), fresh = [...entries.values()].filter(h => !S.words[h.e.k]).sort((a, b) => a.rank - b.rank);
  const useful = fresh.filter(h => h.e.bare.length > 2).slice(0, 8);
  const show = p => { let out = "", at = 0; for (const m of p.matchAll(CYR)) { const k = bareForm(m[0]); out += escaped(p.slice(at, m.index)) + (got.has(k) ? `<button class="tap ${S.words[got.get(k)[0].e.k] ? "known" : ""}" data-act="ownWord" data-w="${k}">${marks(spoken(m[0], got.get(k)))}</button>` : marks(spoken(m[0]))); at = m.index + m[0].length; } return (out + escaped(p.slice(at))).replace(/([«„(]*)(<button class="tap.*?<\/button>)([»”).,!?…:;]*)/g, (all, a, b, z) => a || z ? `<span class="nb">${all}</span>` : b); }; // a full stop stays with its word
  box.innerHTML = (entries.size ? `<p class="soft">You know ${entries.size - fresh.length} of its ${entries.size} words. The others are underlined.</p>` : `<p class="soft">${words.length ? "The dictionary couldn't load. Connect once and it stays on this device." : "There's no Russian in this text."}</p>`)
    + s.text.split(/\n+/).filter(p => p.trim()).map(p => `<div class="para"><p lang="ru">${show(p)}</p>${(voice || tts) && /[а-яё]/i.test(p) ? `<button data-act="sayOwn" aria-label="Listen to this paragraph">${EAR}</button>` : ""}</div>`).join("")
    + (useful.length ? `<h2>Most useful new words here</h2><div class="rows">${useful.map(h => `<button data-act="ownWord" data-w="${bareForm(h.say)}"><span><b>${R(h.e.ru)}</b><small>${shortly(h.e)}</small></span></button>`).join("")}</div>` : "");
};
const openText = text => { shelve([text, ...texts().filter(x => x !== text)]); start("", "Reading", [{ type:"own", text }]); };
Object.assign(ACT, {
  own: () => start("", "Your own text", [{ type:"own" }]),
  readOwn: () => { const text = pasted($("#own").value); if (!/[а-яё]/i.test(text)) { $("#own").focus(); return toast("Paste some Russian first."); } openText(text); },
  reopen: el => openText(texts()[el.dataset.i]),
  clearTexts: () => { shelve([]); step(); },
  sayOwn: el => sayNew(el.parentElement.querySelector("p").textContent),
  ownWord: el => { const hits = run.steps[run.i].got.get(el.dataset.w), here = hits.filter(h => h.e === hits[0].e), other = [...new Set(hits.map(h => h.e))].slice(1, 4), codes = { n:NOUNFORMS, v:VERBFORMS }[hits[0].e.kind[0]], tag = codes && here.filter(h => h.n >= 0).map(h => codes[h.n]).join("/");
    shown = [hits[0].e, ...other];
    ACT.entry({ dataset:{ i:0 }, note:(here[0].n >= 0 && bareForm(here[0].say) !== here[0].e.bare ? `<p class="soft">Here: ${R(here[0].say)}${tag ? `, ${tagText(tag)}` : ""}.</p>` : "") + (other.length ? `<p class="soft">It could also be:</p><div class="rows">${other.map((e, i) => `<button data-act="entry" data-i="${i + 1}"><span><b>${R(e.ru)}</b><small>${shortly(e)}</small></span></button>`).join("")}</div>` : "") }); },
});

/* ---------- Requests for a chatbot ---------- */
// Any chatbot can write for this learner once it knows their words and grammar, so the request carries both.
const myWords = n => some(Object.entries(S.words).sort((a, b) => a[1][0] - b[1][0]).slice(0, n * 2), n).map(([k]) => plain(WORDS.get(k)[0])).join(", ");
const myLevel = () => { const n = lastRead(); return n < 0 ? "I'm an absolute beginner in Russian." : `I'm learning Russian. My level: ${LEVELS[level(n)].toLowerCase()}. Grammar I've met: ${STOPS.slice(0, n + 1).map(s => plain(s.topic)).join("; ")}.`; };
const REQUESTS = {
  story:["A story from my words", "Bring the story back and read it here", () => `${myLevel()}\nWrite me a story in Russian with a small surprise at the end, ${lastRead() < 10 ? "about 60 words in very short sentences" : "about 150 words"}. Use mostly these words, in any form: ${myWords(50)}.\nAdd at most five words I may not know. Give me only the story: no title, translation or stress marks.`],
  chat:["A conversation partner", "Works by voice in apps that can listen", () => `${myLevel()}\nTalk with me in Russian. Use one or two short sentences at a time and always end with a question. Prefer these words: ${myWords(40)}.\nWhen I make a mistake, first give my sentence corrected with a short reason in English, then carry on in Russian. After ten turns, list my mistakes. Start by asking about my day.`],
  check:["A check of my writing", "Corrections with reasons, in English", () => `${myLevel()}\nCorrect the Russian text at the end of this message. Go sentence by sentence: my version, the corrected version, and the reason in one short English sentence. Keep my meaning and simple style. Then name the one rule I should practise first.\n\nMy text: `],
};
Object.assign(ACT, {
  request: async el => { const text = REQUESTS[el.dataset.k][2](); try { await navigator.clipboard.writeText(text); toast("Copied. Paste it into any chatbot."); } catch { const box = $("#card"); box.innerHTML = `<div class="cardhead"><p><b>Copy this into any chatbot</b></p><button class="shut" data-act="shut" aria-label="Close">${icon("M6 6l12 12M18 6L6 18")}</button></div><div class="backup"><textarea rows="9" readonly aria-label="Request for a chatbot">${escaped(text)}</textarea></div>`; box.showModal(); box.querySelector("textarea").select(); } },
  writeStory: async el => { el.disabled = true; el.querySelector("small").textContent = "Writing…"; const was = tab;
    try { const { text } = await ask([{ role:"user", content:REQUESTS.story[2]() }], { cache:false }); if (run || tab !== was) return; if (!/[а-яё]/i.test(text)) throw Error("no Russian"); openText(pasted(text).slice(0, 6000)); }
    catch (e) { if (!run && tab === was) { practice(); toast(trouble(e)); } } },
});
const ownCards = () => grid("Your own texts", "Read what you like, and tap the words you don't know.", [card("own", "Read any Russian text", "Paste it and tap its words"), ...(ask && !ask.small && lastRead() >= 0 ? [card("writeStory", "Write me a story", "New each time, from words you've learned")] : [])])
  + (lastRead() < 0 ? "" : grid("Requests for any chatbot", "Each one copies a message that includes your level and your words. Paste it into a free chatbot you like.", Object.entries(REQUESTS).map(([k, [title, about]]) => card("request", title, about, `data-k="${k}"`))));
