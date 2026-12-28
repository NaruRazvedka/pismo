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
// Seven decks written by hand: one choice of meaning at a time, with only one answer that fits.
const ASPECT = [
  ["Я всегда' _ биле'т на вокза'ле.", "покупа'ю", ["куплю'", "купи'ла"], "I always buy my ticket at the station.", "Always, so the verb for a habit.", 11], ["За'втра я _ биле'т.", "куплю'", ["покупа'л", "купи'ла"], "I'll buy a ticket tomorrow.", "One finished action in the future.", 11],
  ["Он весь день _ письмо'.", "писа'л", ["написа'л", "напи'шет"], "He was writing the letter all day.", "All day shows the time it took, not the result.", 11], ["Он уже' _ письмо'. Вот оно'!", "написа'л", ["писа'ть", "напи'шет"], "He's written the letter. Here it is!", "The letter is finished, so the verb for a result.", 11],
  ["Она' ча'сто _ кни'ги.", "чита'ет", ["прочита'ет", "прочита'ла"], "She often reads books.", "Often means a habit.", 16], ["Она' уже' _ э'ту кни'гу и зна'ет коне'ц.", "прочита'ла", ["прочита'ть", "прочита'ют"], "She's finished this book and knows the ending.", "She got to the end.", 14],
  ["Что вы _ вчера' ве'чером?", "де'лали", ["де'лать", "сде'лаете"], "What were you doing last night?", "You're asking how the time was spent.", 11], ["Я ещё не зна'ю, что он _.", "ска'жет", ["ска'жешь", "говори'ть"], "I don't know yet what he'll say.", "One thing he'll say, still to come.", 11],
  ["Мы до'лго _ по'езд.", "жда'ли", ["подожда'ли", "подождём"], "We waited for the train for a long time.", "До'лго goes with the verb for a process.", 12], ["Ка'ждый день он _ пи'сьма.", "отправля'ет", ["отпра'вит", "отпра'вил"], "He sends letters every day.", "Every day means a habit.", 15],
  ["Он наконе'ц _ письмо'!", "получи'л", ["получи'ть", "получи'ли"], "He's got the letter at last!", "Получи'л says the letter has arrived. The wait is over.", 15], ["Она' начала' _ пе'сню.", "петь", ["спеть", "споёт"], "She began to sing a song.", "After начала' only the verb for a process works.", 26],
  ["Не _ окно', хо'лодно!", "открыва'й", ["откро'й", "откры'ть"], "Don't open the window, it's cold!", "Asking someone not to do something normally takes the verb for a process.", 28], ["Я хочу' _ э'ту кни'гу до за'втра.", "прочита'ть", ["прочита'ю", "чита'ю"], "I want to finish this book by tomorrow.", "Until the end, by a date: a result.", 14],
  ["Они' ка'ждый год _ сюда'.", "приезжа'ют", ["прие'дут", "прие'хали"], "They come here every year.", "Every year means a habit.", 16], ["Он _ два часа', но так и не написа'л.", "писа'л", ["написа'л", "напи'шет"], "He wrote for two hours but never finished.", "Time spent, with no result.", 24],
];
const MOTION = [
  ["Я сейча'с _ домо'й пешко'м.", "иду'", ["идёт", "е'ду"], "I'm walking home now.", "On foot, right now, one way.", 16], ["Он ка'ждый день _ в библиоте'ку.", "хо'дит", ["идёт", "иди'те"], "He goes to the library every day.", "There and back, again and again.", 19],
  ["Смотри', авто'бус _!", "идёт", ["хо'дит", "ходи'ть"], "Look, the bus is coming!", "Right now, in one direction. Buses иду'т, too.", 16], ["Мы _ на по'езде в Москву'. Уже' ночь.", "е'дем", ["идём", "хо'дим"], "We're on a train to Moscow. It's night already.", "By transport, and on the way now.", 16],
  ["Ка'ждую зи'му они' _ на о'зеро.", "е'здят", ["е'дут", "идёт"], "They go to the lake every winter.", "By transport, there and back, every year.", 28], ["Вчера' мы _ в теа'тр.", "ходи'ли", ["идём", "хо'дим"], "We went to the theatre yesterday.", "There and back, already finished.", 16],
  ["Он _ из до'ма в во'семь.", "вы'шел", ["вошёл", "вы'шла"], "He left the house at eight.", "Вы- means out.", 21], ["Она' _ в ко'мнату и се'ла.", "вошла'", ["вы'шла", "ушла'"], "She came into the room and sat down.", "В- means in.", 24],
  ["Го'сти уже' _. До'ма ти'хо.", "ушли'", ["пришли'", "вошли'"], "The guests have left. It's quiet at home.", "У- means they're gone.", 22], ["Кто'-то _. Откро'й дверь!", "пришёл", ["ушёл", "вы'шел"], "Someone's here. Open the door!", "При- means arriving.", 31],
  ["Он _ к окну' и посмотре'л на мо'ре.", "подошёл", ["отошёл", "вы'шел"], "He went up to the window and looked at the sea.", "Под- with к means getting close.", 32], ["Когда' мы _ в Каза'нь, шёл дождь.", "прие'хали", ["уе'хали", "пое'хали"], "When we arrived in Kazan, it was raining.", "При- means arriving, е'хать is by transport.", 22],
  ["Она' _ в друго'й го'род и живёт там.", "перее'хала", ["вы'шла", "пришла'"], "She moved to another city and lives there.", "Пере- means from one place to another.", 21], ["Он _ су'мку в руке'.", "несёт", ["везёт", "ведёт"], "He's carrying a bag in his hand.", "In your hands, on foot: нести'.", 33],
  ["По'езд _ пассажи'ров на мо'ре.", "везёт", ["несёт", "ведёт"], "The train's taking passengers to the sea.", "Transport carries: везти'.", 38], ["Э'та доро'га _ к мо'рю.", "ведёт", ["везёт", "несёт"], "This road leads to the sea.", "Roads lead somewhere, too: вести'.", 37],
];
const COUNTING = [
  ["У меня' оди'н _.", "биле'т", ["биле'та", "биле'тов"], "I have one ticket.", "Оди'н is followed by the plain form.", 5], ["У меня' два _.", "биле'та", ["биле'т", "биле'тов"], "I have two tickets.", "Два, три and четы'ре take the genitive singular.", 5],
  ["У нас пять _.", "биле'тов", ["биле'т", "биле'та"], "We have five tickets.", "Five to twenty take the genitive plural.", 8], ["Э'то сто'ит сто _.", "рубле'й", ["рубль", "рубля'"], "This costs a hundred roubles.", "Сто works like пять.", 6],
  ["Три _, пожа'луйста.", "пирожка'", ["пирожо'к", "пирожко'в"], "Three pies, please.", "Три takes the genitive singular.", 6], ["Два'дцать _ — э'то до'рого.", "ты'сяч", ["ты'сяча", "ты'сячи"], "Twenty thousand is expensive.", "Два'дцать works like пять.", 18],
  ["Мы жда'ли две _.", "мину'ты", ["мину'та", "мину'т"], "We waited two minutes.", "Две for a she-word, then the genitive singular.", 16], ["По'езд бу'дет че'рез де'сять _.", "мину'т", ["мину'ты", "мину'та"], "The train will be here in ten minutes.", "Де'сять takes the genitive plural.", 16],
  ["Ему' два'дцать оди'н _.", "год", ["го'да", "лет"], "He's twenty-one.", "Only the last word counts: оди'н год.", 20], ["Ей три'дцать два _.", "го'да", ["год", "лет"], "She's thirty-two.", "The last word is два, so го'да.", 20],
  ["Ему' со'рок _.", "лет", ["го'да", "год"], "He's forty.", "Лет is the genitive plural of год here.", 20], ["Здесь мно'го _.", "госте'й", ["гость", "го'сти"], "There are lots of guests here.", "Мно'го takes the genitive plural for things you can count.", 22],
  ["Он жил там шесть _.", "ме'сяцев", ["ме'сяца", "ме'сяц"], "He lived there for six months.", "Шесть takes the genitive plural.", 45], ["У неё _ сестры'.", "две", ["два", "дво'е"], "She has two sisters.", "Two is две before a she-word.", 8],
  ["Сейча'с четы'ре _.", "часа'", ["час", "часо'в"], "It's four o'clock.", "Четы'ре takes the genitive singular.", 20], ["Уже' семь _.", "часо'в", ["часа'", "час"], "It's seven o'clock already.", "Семь takes the genitive plural.", 20],
];
const JOINING = [
  ["Я не иду' гуля'ть, _ идёт дождь.", "потому' что", ["поэ'тому", "хотя'"], "I'm not going for a walk because it's raining.", "The reason comes after потому' что.", 37], ["Идёт дождь, _ мы до'ма.", "поэ'тому", ["потому' что", "хотя'"], "It's raining, so we're at home.", "The result comes after поэ'тому.", 37],
  ["_ бы'ло хо'лодно, мы купа'лись.", "хотя'", ["поэ'тому", "что'бы"], "Although it was cold, we went swimming.", "Хотя' is for something you wouldn't expect.", 37], ["Я учу'сь, _ говори'ть по-ру'сски.", "что'бы", ["потому' что", "поэ'тому"], "I'm studying in order to speak Russian.", "Что'бы with an infinitive gives the aim.", 26],
  ["_ бу'дет тепло', мы пое'дем на о'зеро.", "е'сли", ["что'бы", "хотя'"], "If it's warm, we'll go to the lake.", "Е'сли with the future in both halves.", 28], ["Я не зна'ю, придёт _ он.", "ли", ["е'сли", "что"], "I don't know whether he'll come.", "Whether is ли, straight after the word you're asking about.", 27],
  ["Он хо'чет, _ мы помогли' ему'.", "что'бы", ["что", "е'сли"], "He wants us to help him.", "Wanting someone else to act takes что'бы and the past form.", 26], ["Он сказа'л, _ прие'дет за'втра.", "что", ["что'бы", "е'сли"], "He said he'll come tomorrow.", "Passing on a fact takes что.", 27],
  ["Э'то друг, _ живёт в Каза'ни.", "кото'рый", ["кото'рая", "кото'рого"], "This is a friend who lives in Kazan.", "Кото'рый agrees with друг and does the living.", 23], ["Вот кни'га, _ я чита'ю.", "кото'рую", ["кото'рая", "кото'рой"], "Here's the book I'm reading.", "I'm reading it, so accusative.", 23],
  ["Подожди', _ я не приду'.", "пока'", ["е'сли", "что'бы"], "Wait until I come.", "Until is пока' … не.", 37], ["Мы оста'лись до'ма _ дождя'.", "из-за", ["благодаря'", "для"], "We stayed at home because of the rain.", "И'з-за blames something, and takes the genitive.", 37],
  ["Э'то не ко'фе, _ чай.", "а", ["и", "и'ли"], "This isn't coffee, it's tea.", "А swaps one thing for another.", 2], ["Чай _ ко'фе? Что вы хоти'те?", "и'ли", ["а", "но"], "Tea or coffee? What would you like?", "И'ли offers a choice.", 7],
  ["Я хочу' пойти', _ у меня' нет вре'мени.", "но", ["и", "и'ли"], "I want to go, but I have no time.", "Но for something in the way.", 29], ["_ бы у него' бы'ли де'ньги, он купи'л бы дом.", "е'сли", ["потому'", "что"], "If he had the money, he'd buy a house.", "An imagined situation: е'сли бы.", 36],
];
const ASKING = [
  ["_ вы живёте? — В Москве'.", "где", ["куда'", "отку'да"], "“Where do you live?” “In Moscow.”", "Где asks about a place you're in.", 9], ["_ вы идёте? — На вокза'л.", "куда'", ["где", "отку'да"], "“Where are you going?” “To the station.”", "Куда' asks about a direction.", 9],
  ["_ вы? — Из А'нглии.", "отку'да", ["куда'", "где"], "“Where are you from?” “From England.”", "Отку'да asks where something comes from.", 3], ["_ э'то сто'ит? — Сто рубле'й.", "ско'лько", ["како'й", "когда'"], "“How much is this?” “A hundred roubles.”", "Ско'лько asks for a number.", 5],
  ["_ э'то су'мка? — Моя'.", "чья", ["чей", "кто"], "“Whose bag is this?” “Mine.”", "Чья goes with a she-word.", 4], ["_ э'то чемода'н? — Мой.", "чей", ["чья", "како'й"], "“Whose suitcase is this?” “Mine.”", "Чей goes with a he-word.", 4],
  ["_ ты не спишь? — Я чита'ю.", "почему'", ["когда'", "куда'"], "“Why aren't you asleep?” “I'm reading.”", "Почему' asks for a reason.", 19], ["С _ вы говори'ли? — С бра'том.", "кем", ["кто", "кого'"], "“Who were you talking to?” “My brother.”", "С takes the instrumental, and кто becomes кем.", 13],
  ["О _ вы ду'маете? — О рабо'те.", "чём", ["что", "чему'"], "“What are you thinking about?” “Work.”", "О takes the prepositional, and что becomes чём.", 16], ["_ ты звони'шь? — Ма'ме.", "кому'", ["кого'", "кто"], "“Who are you ringing?” “Mum.”", "Ringing someone takes the dative.", 12],
  ["_ вы ждёте? — Сестру'.", "кого'", ["кто", "кому'"], "“Who are you waiting for?” “My sister.”", "A person you wait for is accusative.", 10], ["_ нет до'ма? — Па'пы.", "кого'", ["кто", "кем"], "“Who isn't at home?” “Dad.”", "Нет takes the genitive.", 8],
  ["_ сего'дня день? — Среда'.", "како'й", ["како'е", "кака'я"], "“What day is it today?” “Wednesday.”", "День is a he-word.", 10], ["_ сего'дня число'? — Пя'тое.", "како'е", ["како'й", "кака'я"], "“What's the date today?” “The fifth.”", "Число' is an it-word.", 20],
];
const COMMANDS = [
  ["Ма'ма, _ мне, пожа'луйста!", "помоги'", ["помо'чь", "помо'жет"], "Mum, help me, please!", "One person you call ты.", 13], ["Извини'те, _, где вокза'л?", "скажи'те", ["скажи'", "ска'жет"], "Excuse me, could you tell me where the station is?", "A stranger, so the ending -те.", 11],
  ["Ле'на, _ сюда'!", "иди'", ["иду'", "идёт"], "Lena, come here!", "Lena is a friend: no -те.", 14], ["Друзья', _ меня'!", "подожди'те", ["подожди'", "подожду'"], "Wait for me, friends!", "Several people, so -те.", 19],
  ["Бори'с, _ э'то письмо'.", "прочита'й", ["прочита'ю", "прочита'л"], "Boris, read this letter.", "One friend, one letter to finish.", 11], ["_ на чай!", "приходи'те", ["прихо'дит", "приходи'ть"], "Come over for tea!", "A friendly invitation like this uses the verb for a process.", 21],
  ["Не _, всё бу'дет хорошо'.", "волну'йтесь", ["волну'юсь", "волну'ется"], "Don't worry, everything will be fine.", "The polite command keeps its -сь.", 28], ["_ мне за'втра.", "позвони'", ["позвони'ть", "позвони'л"], "Ring me tomorrow.", "One call: позвони'ть makes позвони'.", 19],
  ["Не _ биле'т!", "забу'дь", ["забу'дете", "забыва'ет"], "Don't forget your ticket!", "Забу'дь is a warning not to let it happen.", 24], ["_, пожа'луйста, дверь.", "закро'йте", ["закры'ть", "закры'ли"], "Close the door, please.", "Закры'ть makes закро'йте.", 28],
  ["_ вме'сте!", "пойдём", ["пойти'", "пошёл"], "Let's go together!", "Here the мы form means “let's”.", 29], ["_ говори'ть по-ру'сски.", "дава'йте", ["дать", "даёт"], "Let's speak Russian.", "Дава'йте with an infinitive means “let's”.", 24],
];
const PASTS = [
  ["Ле'на _ в Ки'рове.", "жила'", ["жил", "жи'ли"], "Lena lived in Kirov.", "Ле'на is she, so -ла.", 10], ["Бори'с _ чай.", "пил", ["пила'", "пи'ли"], "Boris was drinking tea.", "He takes no ending.", 10],
  ["Друзья' _ в кафе'.", "бы'ли", ["был", "была'"], "The friends were at the café.", "Several people, so -ли.", 28], ["Письмо' _ в кни'ге.", "бы'ло", ["был", "была'"], "The letter was in the book.", "Письмо' is an it-word, so -ло.", 10],
  ["Ни'на _ письмо'.", "написа'ла", ["написа'л", "написа'ли"], "Nina wrote the letter.", "She, so -ла.", 11], ["Он _ на вокза'л.", "шёл", ["шла", "шли"], "He was walking to the station.", "Идти' has its own past: шёл, шла, шли.", 10],
  ["Она' _ домо'й.", "пришла'", ["пришёл", "пришли'"], "She came home.", "The past of прийти' for she is пришла'.", 21], ["Они' не _ прийти'.", "смогли'", ["смог", "смогла'"], "They couldn't come.", "Смочь in the past: смог, смогла', смогли'.", 28],
  ["Он _ мне цветы'.", "принёс", ["принесла'", "принесли'"], "He brought me flowers.", "Принести' loses its -л for he.", 33], ["Мы _ в семь часо'в.", "встре'тились", ["встре'тился", "встре'титься"], "We met at seven.", "Several people, and -сь after a vowel.", 26],
  ["Она' _ в университе'те.", "учи'лась", ["учи'лся", "учи'лись"], "She studied at university.", "She: -ла, and then -сь after a vowel.", 19], ["Вчера' _ хо'лодно.", "бы'ло", ["была'", "был"], "It was cold yesterday.", "Weather has no subject, so the past is бы'ло.", 12],
  ["Мне _ мно'го рабо'тать.", "пришло'сь", ["пришёл", "пришла'"], "I had to work a lot.", "No subject, so the it-form: пришло'сь.", 36], ["Конце'рт _ в во'семь.", "начался'", ["начала'сь", "начало'сь"], "The concert started at eight.", "Конце'рт is a he-word, so -лся.", 27],
];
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
  asking: { title:"Ask the right question", items:ASKING },
  counting: { title:"One, two, five of them", items:COUNTING },
  pasts: { title:"He did, she did, they did", items:PASTS },
  aspect: { title:"Doing it or getting it done", items:ASPECT },
  motion: { title:"Coming, going, carrying", items:MOTION },
  commands: { title:"Ask someone to do it", items:COMMANDS },
  joining: { title:"Because, so, although", items:JOINING },
};
// The drill words' own forms get word cards too, unless the glossary already describes them.
const learnForms = (lemma, forms, tags) => { const base = find(lemma), all = {}; forms.forEach((f, i) => (all[f] ??= []).push(tags[i])); for (const f in all) if (f !== base.lemma && !FORMS.has(f)) FORMS.set(f, { ...base, say:f, tag:all[f].join("/") }); };
for (const { f } of NOUNS) learnForms(f[0], f, ["N", "G", "D", "A", "I", "P", "pN", "pG", "pD", "pA", "pI", "pP"]);
for (const { inf, f } of VERBS) learnForms(inf, f, ["1", "2", "3", "4", "5", "6"]);
for (const g in OLD) learnForms("ста'рый", OLD[g].split(" "), [..."NGDAIP"].map(c => g + c));
