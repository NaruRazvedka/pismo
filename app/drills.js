// Endless grammar practice, built from whole paradigms. Every sentence here is also recorded.
// Six cases of one thing, then of several: N G D A I P.
const NOUNS = `
ticket t биле'т биле'та биле'ту биле'т биле'том биле'те биле'ты биле'тов биле'там биле'ты биле'тами биле'тах
book t кни'га кни'ги кни'ге кни'гу кни'гой кни'ге кни'ги книг кни'гам кни'ги кни'гами кни'гах
letter t письмо' письма' письму' письмо' письмо'м письме' пи'сьма пи'сем пи'сьмам пи'сьма пи'сьмами пи'сьмах
suitcase t чемода'н чемода'на чемода'ну чемода'н чемода'ном чемода'не чемода'ны чемода'нов чемода'нам чемода'ны чемода'нами чемода'нах
bag t су'мка су'мки су'мке су'мку су'мкой су'мке су'мки су'мок су'мкам су'мки су'мками су'мках
friend w друг дру'га дру'гу дру'га дру'гом дру'ге друзья' друзе'й друзья'м друзе'й друзья'ми друзья'х
sister w сестра' сестры' сестре' сестру' сестро'й сестре' сёстры сестёр сёстрам сестёр сёстрами сёстрах
brother w брат бра'та бра'ту бра'та бра'том бра'те бра'тья бра'тьев бра'тьям бра'тьев бра'тьями бра'тьях
doctor w врач врача' врачу' врача' врачо'м враче' врачи' враче'й врача'м враче'й врача'ми врача'х
grandmother w ба'бушка ба'бушки ба'бушке ба'бушку ба'бушкой ба'бушке ба'бушки ба'бушек ба'бушкам ба'бушек ба'бушками ба'бушках
hotel l гости'ница гости'ницы гости'нице гости'ницу гости'ницей гости'нице
shop l магази'н магази'на магази'ну магази'н магази'ном магази'не
restaurant l рестора'н рестора'на рестора'ну рестора'н рестора'ном рестора'не
city l го'род го'рода го'роду го'род го'родом го'роде
`.trim().split("\n").map(l => { const [en, kind, ...f] = l.split(" "); return { en, kind, f }; });
// [case, which nouns, sentence, one, several (or none), why, the station that teaches it]
const FRAMES = [
  [3, "twl", "Я ви'жу _.", "I can see the *.", "I can see the *s.", "What you see goes into the accusative. For a man, and for people in the plural, it borrows the genitive.", 7],
  [1, "tw", "У меня' нет _.", "I don't have a *.", "I don't have any *s.", "Нет puts what's missing in the genitive.", 8],
  [1, "w", "Э'то письмо' от _.", "This letter is from the *.", "This letter is from the *s.", "От takes the genitive.", 8],
  [1, "l", "Мы идём из _.", "We're walking back from the *.", "", "Из takes the genitive.", 8],
  [5, "l", "Мы сейча'с в _.", "We're in the * right now.", "", "In answers где, so в takes the prepositional.", 9],
  [5, "tw", "Я ду'маю о _.", "I'm thinking about the *.", "I'm thinking about the *s.", "О takes the prepositional.", 14],
  [2, "w", "Я пишу' _.", "I'm writing to the *.", "I'm writing to the *s.", "The person who gets the letter goes into the dative.", 12],
  [2, "wl", "Я иду' к _.", "I'm walking over to the *.", "I'm walking over to the *s.", "К takes the dative.", 12],
  [4, "w", "Я говорю' с _.", "I'm talking to the *.", "I'm talking to the *s.", "С meaning with takes the instrumental.", 13],
  [4, "t", "Под _ лежи'т ключ.", "There's a key under the *.", "", "Under, where something lies, takes the instrumental.", 13],
  [4, "l", "За _ река'.", "There's a river behind the *.", "", "Behind, where something is, takes the instrumental.", 13],
];
// he, she, it, several: N G D A I P of the same adjective. The accusative of a он person borrows the genitive.
const OLD = { m:"ста'рый ста'рого ста'рому ста'рый ста'рым ста'ром", f:"ста'рая ста'рой ста'рой ста'рую ста'рой ста'рой", n:"ста'рое ста'рого ста'рому ста'рое ста'рым ста'ром", p:"ста'рые ста'рых ста'рым ста'рые ста'рыми ста'рых" };
const PEOPLE = [ // subject, genitive, dative, accusative, instrumental, prepositional, after у, English subject and object
  ["я", "меня'", "мне", "меня'", "мной", "мне", "меня'", "I", "me"], ["ты", "тебя'", "тебе'", "тебя'", "тобо'й", "тебе'", "тебя'", "You (a friend)", "you (a friend)"],
  ["он", "его'", "ему'", "его'", "им", "нём", "него'", "He", "him"], ["она'", "её", "ей", "её", "ей", "ней", "неё", "She", "her"],
  ["мы", "нас", "нам", "нас", "на'ми", "нас", "нас", "We", "us"], ["вы", "вас", "вам", "вас", "ва'ми", "вас", "вас", "You (polite)", "you (polite)"], ["они'", "их", "им", "их", "и'ми", "них", "них", "They", "them"]];
const WITH = { им:"ним", ей:"ней", "и'ми":"ни'ми" };
const VERBS = `
чита'ть|кни'гу|am reading a book|is reading a book|чита'ю чита'ешь чита'ет чита'ем чита'ете чита'ют
говори'ть|по-ру'сски|speak Russian|speaks Russian|говорю' говори'шь говори'т говори'м говори'те говоря'т
хоте'ть|чай|want tea|wants tea|хочу' хо'чешь хо'чет хоти'м хоти'те хотя'т
мочь|помо'чь|can help|can help|могу' мо'жешь мо'жет мо'жем мо'жете мо'гут
есть|суп|am eating soup|is eating soup|ем ешь ест еди'м еди'те едя'т
пить|чай|am drinking tea|is drinking tea|пью пьёшь пьёт пьём пьёте пьют
идти'|домо'й|am walking home|is walking home|иду' идёшь идёт идём идёте иду'т
е'хать|в Москву'|am going to Moscow|is going to Moscow|е'ду е'дешь е'дет е'дем е'дете е'дут
жить|здесь|live here|lives here|живу' живёшь живёт живём живёте живу'т
ждать|по'езд|am waiting for the train|is waiting for the train|жду ждёшь ждёт ждём ждёте ждут
писа'ть|письмо'|am writing a letter|is writing a letter|пишу' пи'шешь пи'шет пи'шем пи'шете пи'шут
ви'деть|мо'ре|can see the sea|can see the sea|ви'жу ви'дишь ви'дит ви'дим ви'дите ви'дят
люби'ть|Москву'|love Moscow|loves Moscow|люблю' лю'бишь лю'бит лю'бим лю'бите лю'бят
рабо'тать|здесь|work here|works here|рабо'таю рабо'таешь рабо'тает рабо'таем рабо'таете рабо'тают`.trim().split("\n").map(l => { const [inf, rest, en, enHe, f] = l.split("|"); return { inf, rest, en, enHe, f:f.split(" ") }; });
const LITTLE = [ // sentence, the word, wrong words, English, why, station
  ["Я живу' _ Москве'.", "в", ["из", "к"], "I live in Moscow.", "Где: в with the prepositional.", 9], ["Я е'ду _ Москву'.", "в", ["из", "о"], "I'm going to Moscow.", "Куда': the same в, now with the accusative.", 9],
  ["Мы сейча'с _ вокза'ле.", "на", ["к", "из"], "We're at the station now.", "Stations, streets and the post office take на.", 9], ["Он идёт _ вокза'л.", "на", ["к", "о"], "He's walking to the station.", "Куда' with на takes the accusative.", 9],
  ["Чай _ са'хара, пожа'луйста.", "без", ["с", "для"], "Tea without sugar, please.", "Без takes the genitive.", 8], ["Чай _ са'харом, пожа'луйста.", "с", ["без", "из"], "Tea with sugar, please.", "С meaning with takes the instrumental.", 13],
  ["Э'то письмо' _ Па'вла.", "для", ["к", "с"], "This letter is for Pavel.", "Для takes the genitive.", 8], ["Я _ А'нглии.", "из", ["на", "к"], "I'm from England.", "Из takes the genitive.", 8],
  ["_ Ни'ны есть биле'т.", "у", ["к", "о"], "Nina has a ticket.", "У with the genitive says who has something.", 8], ["Э'то кни'га _ Москве'.", "о", ["из", "без"], "This is a book about Moscow.", "О takes the prepositional.", 14],
  ["Я иду' _ врачу'.", "к", ["из", "с"], "I'm going to see the doctor.", "To a person is к with the dative.", 12], ["По'езд прие'дет _ пять мину'т.", "че'рез", ["для", "без"], "The train will arrive in five minutes.", "Че'рез counts time from now.", 21],
  ["Кот спит _ столо'м.", "под", ["из", "без"], "The cat's asleep under the table.", "Под, where something is, takes the instrumental.", 13], ["_ до'мом стои'т маши'на.", "пе'ред", ["из", "о"], "There's a car in front of the house.", "Пе'ред takes the instrumental.", 13],
  ["Апте'ка _ вокза'лом и гости'ницей.", "ме'жду", ["из", "для"], "The pharmacy is between the station and the hotel.", "Ме'жду takes the instrumental, twice.", 13], ["Мы гуля'ем _ го'роду.", "по", ["в", "из"], "We're strolling around the city.", "По with the dative means around or along.", 16],
  ["Я рабо'таю _ девяти' до пяти'.", "с", ["в", "к"], "I work from nine to five.", "С … до gives the hours, both in the genitive.", 20], ["Позвони' мне _ рабо'ты.", "по'сле", ["че'рез", "к"], "Ring me after work.", "По'сле takes the genitive.", 19],
];
const cap = s => s[0].toUpperCase() + s.slice(1);
const plural = en => en === "city" ? "cities" : en + "s";
const inEnglish = (en, noun, s) => { s = s.replace("*s", plural(noun)).replace("*", noun); return /^(friend|sister|brother|grandmother)$/.test(en) ? s.replace("the ", "my ") : s; };
// За го'родом means “out of town”, so the city skips that sentence.
const inCase = many => NOUNS.flatMap(({ en, kind, f }) => FRAMES.filter(r => r[1].includes(kind) && (!many || r[4] && f.length > 6) && !(en === "city" && r[2][0] === "З")).map(([c, , q, one, more, why, from]) =>
  [q, f[c + many], [...new Set(f.slice(many, many + 6))].filter(x => x !== f[c + many]), inEnglish(en, en, many ? more : one), why, from]));
// Each deck lists [sentence with a gap, the answer, wrong answers, English, why, station that teaches it].
const DRILLS = {
  cases: { title:"Cases, one thing", items:inCase(0) },
  plurals: { title:"Cases, several things", items:inCase(6).map(x => [...x.slice(0, 5), 22]) },
  verbs: { title:"Verbs for who's doing it", items:VERBS.flatMap(({ inf, rest, en, enHe, f }) => ["я", "ты", inf.length % 2 ? "он" : "она'", "мы", "вы", "они'"].map((who, i) => {
    const E = { я:"I", ты:"You (a friend)", он:"He", "она'":"She", мы:"We", вы:"You (polite)", "они'":"They" }[who], verb = i === 2 ? enHe : i ? en.replace(/^am /, "are ") : en;
    return [`${cap(who)} _ ${rest}.`, f[i], f.filter((_, n) => n !== i), `${E} ${verb}.`, `${cap(inf)} with ${who}.`, inf === "хоте'ть" ? 7 : /^(идти|е'х|жить)/.test(inf) ? 9 : 7]; })) },
  people: { title:"Me, to me, with me", items:PEOPLE.flatMap(([n, g, d, a, i, p, u, S, o]) => { const all = [n, g, d, i, p, u], not = x => [...new Set(all)].filter(y => y !== x), me = n === "я";
    return [["У _ есть вре'мя.", u, not(u), `${S} ${/^(He|She)$/.test(S) ? "has" : "have"} time.`, "У takes the genitive. After it, он, она' and они' add н.", 8], ["_ хо'лодно.", d, not(d), `${S} ${me ? "am" : /^(He|She)$/.test(S) ? "is" : "are"} cold.`, "Whoever feels the cold goes into the dative.", 12],
      ["Ни'на зна'ет _.", a, not(a), `Nina knows ${o}.`, "The one she knows is in the accusative.", 8], [`Ни'на говори'т ${me ? "со" : "с"} _.`, WITH[i] || i, not(WITH[i] || i).filter(x => x !== i), `Nina is talking to ${o}.`, "С takes the instrumental, and adds н to им, ей and и'ми.", 13], [`Ни'на ду'мает ${me ? "обо" : "о"} _.`, p, not(p), `Nina is thinking about ${o}.`, "О takes the prepositional.", 14]]; }) },
  adjectives: { title:"Adjective endings", items:["suitcase", "bag", "letter", "friend"].flatMap(name => { const n = NOUNS.find(x => x.en === name), g = { suitcase:"m", bag:"f", letter:"n", friend:"m" }[name];
    return FRAMES.filter(r => r[1].includes(n.kind)).flatMap(([c, , q, one, more, , ]) => [0, 6].filter(m => !m || more).map(m => { const set = OLD[m ? "p" : g].split(" "), a = c === 3 && name === "friend" ? set[1] : set[c], bad = [...new Set([...set, ...OLD.m.split(" "), ...OLD.f.split(" ")])].filter(x => x !== a);
      return [q.replace("_", `_ ${n.f[c + m]}`), a, bad, inEnglish(name, `old ${name}`, m ? more : one.replace(/\ba \*/, "an *")), "The adjective takes the same case and number as its noun.", m ? 22 : 17]; })); }) },
  little: { title:"In, to, from, under", items:LITTLE },
};
// The drill words' own forms get word cards too, unless the glossary already describes them.
const learnForms = (lemma, forms, tags) => { const base = find(lemma), all = {}; forms.forEach((f, i) => (all[f] ??= []).push(tags[i])); for (const f in all) if (f !== base.lemma && !FORMS.has(f)) FORMS.set(f, { ...base, say:f, tag:all[f].join("/") }); };
for (const { f } of NOUNS) learnForms(f[0], f, ["N", "G", "D", "A", "I", "P", "pN", "pG", "pD", "pA", "pI", "pP"]);
for (const { inf, f } of VERBS) learnForms(inf, f, ["1", "2", "3", "4", "5", "6"]);
for (const g in OLD) learnForms("ста'рый", OLD[g].split(" "), [..."NGDAIP"].map(c => g + c));
