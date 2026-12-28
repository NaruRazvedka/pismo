// Who plays the characters outside Claude: Gemma 4, an open model. Either OpenRouter runs it, with the learner's own free key, or LM Studio does on this computer.
const PARTNER = "pismo-partner"; // on this device only, never part of the progress or its code
const PLACES = {
  router: { name:"Gemma 4 on OpenRouter", url:"https://openrouter.ai/api/v1/chat/completions", body:() => ({ models:["google/gemma-4-31b-it:free", "google/gemma-4-26b-a4b-it:free"], reasoning:{ enabled:false } }) }, // only free models, so a key can never run up a bill here
  local: { name:"LM Studio on this computer", warm:.4, url:"http://localhost:1234/v1/chat/completions", body:async () => { const all = (await (await fetch("http://localhost:1234/v1/models")).json()).data.map(m => m.id).filter(id => !/embed/i.test(id)), model = all.find(id => /gemma/i.test(id)) || all[0]; if (!model) throw Error("no model"); return { model, reasoning_effort:"none" }; } },
};
const partner = ({ where, token }) => { const place = PLACES[where]; return Object.assign(async (messages, { temperature = place.warm ?? .7 } = {}) => {
  let res; try { res = await fetch(place.url, { method:"POST", signal:AbortSignal.timeout(120000), headers:{ "content-type":"application/json", ...(token ? { authorization:`Bearer ${token}` } : {}) }, body:JSON.stringify({ ...await place.body(), messages, max_tokens:900, temperature }) }); }
  catch (e) { throw Object.assign(e, { code: where === "local" ? "no_local" : "offline" }); }
  if (!res.ok) throw Object.assign(Error(res.status), { code: { 401:"bad_key", 403:"bad_key", 429:"rate_limited" }[res.status] || (where === "local" ? "no_local" : "") });
  const text = (await res.json()).choices?.[0]?.message?.content; if (!text) throw Error("no answer"); return { text };
}, { who:place.name, open:true, small:where === "local" }); };
const saved = () => { try { const p = JSON.parse(localStorage.getItem(PARTNER)); return PLACES[p?.where] ? p : null; } catch { return null; } };
if (!window.claude && saved()) ask = partner(saved());
async function tryPartner(p, el) {
  const label = el.textContent; el.disabled = true; el.textContent = p.where === "local" ? "Loading the model, up to a minute…" : "Trying…";
  try { const next = partner(p); await next([{ role:"user", content:"Answer with one Russian word: да" }]); ask = next; localStorage.setItem(PARTNER, JSON.stringify(p)); if (el.isConnected) practice(); toast("Connected. Pick a conversation."); }
  catch (e) { if (el.isConnected) { el.disabled = false; el.textContent = label; } toast(trouble(e)); }
}
Object.assign(ACT, {
  useRouter: el => { const token = $("#token").value.trim(); if (!token) { $("#token").focus(); return toast("Paste your OpenRouter key first."); } return tryPartner({ where:"router", token }, el); },
  useLocal: el => tryPartner({ where:"local" }, el),
  unlink: () => { try { localStorage.removeItem(PARTNER); } catch {} ask = null; practice(); toast("Disconnected. The key is gone from this device."); },
});
const link = (url, text) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;
const partnerCard = () => window.claude ? "" : ask ? `<p class="soft">The characters are played by ${ask.who}. <button class="quiet" data-act="unlink">Disconnect</button></p>`
  : `<h2>Conversations</h2><p class="soft">Boris, Lena and the others can answer you and correct your Russian. An open model called Gemma 4 plays them. Choose where it runs.</p>
    <details class="credits"><summary><b>Online, on any phone or computer</b></summary><p class="soft">OpenRouter runs Gemma 4 for free, up to about 50 messages a day. Make an account there, then a ${link("https://openrouter.ai/settings/keys", "key")}, and paste it here. You don't need to buy credits: the app only asks for free models. The key stays in this browser and goes only to OpenRouter. Free models may keep what you write, so leave out anything private.</p><div class="backup"><input class="search" id="token" type="password" autocomplete="off" spellcheck="false" aria-label="OpenRouter key" placeholder="Your OpenRouter key"><button class="cta second" data-act="useRouter">Connect</button></div></details>
    ${/iPhone|iPad|Android/.test(navigator.userAgent) ? "" : `<details class="credits"><summary><b>On this computer, private and offline</b></summary><p class="soft">Install ${link("https://lmstudio.ai", "LM Studio")} and download Gemma 4 E4B in it. Under Developer, start the server and turn on CORS. Your browser may ask whether this page can reach your computer: allow it. While the server runs with CORS on, any website you open could use the model too, so stop it when you finish.</p><button class="cta second" data-act="useLocal">Connect to LM Studio</button></details>`}`;
