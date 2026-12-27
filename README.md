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

Without Claude there are no conversations with the characters. Everything else is the same.

## Change it

- `data.js`, `more.js`, `south.js`, `home.js`: the 50 stations. The format is explained at the top of `data.js` and `more.js`. Add new stations at the end: saved progress goes by station number.
- `basics.js`: side trips, tables and the first reading lessons.
- `extra.js`: more side trips, everyday situations (four lines and a conversation) and the reading shelf.
- `glossary.js`: a card for every word form.
- `dict.txt`: the dictionary, made from OpenRussian's lists by `node dict-tools/build.mjs <folder with the CSV files>`. `dict-tools/fixes.json` holds corrections. `dictionary.js` searches it.
- `node check.mjs` tests the content and the logic. Run it after every change.
- `voice-tools` lists the lines (`clips.mjs`) and records them (`record.py`) with the free Silero voices.

## Credits

- Dictionary words, translations and forms come from [OpenRussian.org](https://github.com/Badestrand/russian-dictionary). `app/dict.txt` is a tidied and shortened version, shared under the same licence, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- Photos come from Wikimedia Commons, cropped to a square. `app/photos.js` lists every author, licence and original page, and so does the app, under Photo credits.
- The voices were generated with [Silero Models](https://github.com/snakers4/silero-models) (`v5_cis_base`, MIT licence).
- The fonts are Onest, Caveat and Marck Script, loaded from Google Fonts.
