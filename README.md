# Pismo Russian

The whole course lives in the `app` folder: plain web files, no build step and nothing to install. It works in Claude and on its own.

## Run it on this laptop

```powershell
python -m http.server 8437 --directory app
```

Then open http://localhost:8437. A phone on the same Wi-Fi can open it too, at `http://<this laptop's address>:8437`.

## On the web

The app is at https://narurazvedka.github.io/pismo/. Every change to the `app` folder on the main branch updates it.

On an iPhone, open the address in Safari, then Share, then Add to Home Screen. After that it opens like an app, and whatever you've already opened works offline, recordings included.

## Keep your progress

Inside Claude, progress is shared between your devices. Anywhere else it stays in that browser. To move it, open Progress, press “Copy my code”, and add the code on the other device. Adding a code only ever adds progress.

## Conversations without Claude

Inside Claude, Claude plays the characters. Anywhere else an open model, Gemma 4, can do it. Open Practice, then Talk, and choose one:

- **OpenRouter** runs it online for free, up to about 50 messages a day, on a phone or a computer. You need an account and a key there, but no credits: the app only asks for free models. The key stays in that browser and isn't part of your progress code.
- **LM Studio** runs it on your own computer, offline. Download Gemma 4 E4B in it, then start its server with CORS turned on. With CORS on, any website open in your browser can use the model, so stop the server when you finish. It answers in about 3 seconds on a laptop with a 6 GB graphics card and corrects most mistakes, but its own lines are sometimes clumsy.

The course, the dictionary, the text reader and the reviews never need a model.

## Speaking

In a conversation, press Speak and talk. What the browser heard appears first and is sent after three seconds, unless you press something else. When the reply has been read out, the microphone opens again. In station scenes and everyday situations, “Say your answer” picks the line you say; that needs no model and no account.

The browser does the listening, so it depends on which one you use. Safari on iPhone, Chrome and Edge can listen. Chrome and Edge also bring a Russian voice for the replies, and iPhones have one. Firefox, Zen and Brave can't listen: there you type, and in lessons you can record yourself and compare. Chrome and Edge send what you say to Google or Microsoft to turn it into text, and Safari may send it to Apple. Your own recordings stay on the device and aren't kept.

## Change it

- `data.js`, `more.js`, `south.js`, `home.js`, `north.js`: the 60 stations. The format is explained at the top of `data.js` and `more.js`. Add new stations at the end: saved progress goes by station number.
- `basics.js`: side trips, tables and the first reading lessons.
- `extra.js`: more side trips, everyday situations (four lines and a conversation) and the reading shelf.
- `glossary.js`: a card for every word form.
- `dict.txt`: the dictionary, made from OpenRussian's lists by `node dict-tools/build.mjs <folder with the CSV files>`. `dict-tools/fixes.json` holds corrections. `dictionary.js` searches it.
- `reader.js`: pasted texts and the requests for chatbots. `partner.js`: the open model behind the conversations.
- `node check.mjs` tests the content and the logic. Run it after every change.
- `voice-tools` lists the lines (`clips.mjs`) and records them (`record.py`) with the free Silero voices.

## Credits

- Dictionary words, translations and forms come from [OpenRussian.org](https://github.com/Badestrand/russian-dictionary). `app/dict.txt` is a tidied and shortened version, shared under the same licence, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- Photos come from Wikimedia Commons, cropped to a square. `app/photos.js` lists every author, licence and original page, and so does the app, under Photo credits.
- The voices were generated with [Silero Models](https://github.com/snakers4/silero-models) (`v5_cis_base`, MIT licence).
- The fonts are Onest, Caveat and Marck Script, loaded from Google Fonts.
