// Part two: Pavel's answers, stations 16 to 30. Same format as data.js, plus:
// change: one word in several forms, [form, sentence with _, English, why]
// read:   {title, lines:[[ru, en]], qs:[[question, answer, wrong answers]]}
// letterWrong: two wrong readings of the station's letter line
Object.assign(CAST, { rita:["Ри'та","Rita"], timur:["Тиму'р","Timur"], vera:["Ве'ра Ива'новна","Vera Ivanovna"], misha:["Ми'ша","Misha"], anya:["А'ня","Anya"] });
STOPS.push(
{ru:"Комсомо'льск-на-Аму'ре",en:"Komsomolsk-on-Amur",km:1100,level:2,art:"bridge",topic:"Plans at the post office",
words:[["по'чта","post office, post"],["посы'лка","parcel"],["конве'рт","envelope"],["ма'рка","stamp"],["до востре'бования","to be collected at the post office"],["отправля'ть","to send, to post regularly"],["отпра'вить","to send, to post"],["получи'ть","to receive, to collect"],["забра'ть","to pick up"],["отве'т","reply"],["отве'тить","to reply"],["ка'ждый","each, every"],["пятна'дцать","fifteen"],["пе'рвый","first"],["раз","time, occasion"],["здра'вствуй","hello (to a friend)"]],
note:{title:"What will you do with the letter?",text:["Grammar books call the process verb imperfective (писа'ть) and the result verb perfective (написа'ть). From here on, so does this course.","For an activity or a habit, use the future of быть with an imperfective verb. Only the first word changes.","For a result, use a perfective verb on its own. Its endings look like present tense endings, but they point to the future."],rows:[["Я бу'ду писа'ть.","I'll be writing."],["Я напишу' отве'т.","I'll write a reply."],["Мы бу'дем отправля'ть по посы'лке в год.","We'll send one parcel a year."],["Мы отпра'вим посы'лку.","We'll post the parcel."],["Вы полу'чите письмо'.","You'll get the letter."]]},
fills:[
["За'втра я бу'ду _.","писа'ть",["написа'ть","пишу'"],"I'll be writing tomorrow.","Бу'ду needs the imperfective infinitive."],
["Мы _ отправля'ть пи'сьма ка'ждый год.","бу'дем",["бу'ду","бу'дут"],"We'll send letters every year.","Мы goes with бу'дем."],
["Я _ посы'лку за'втра.","отпра'влю",["отпра'вить","отпра'вишь"],"I'll post the parcel tomorrow.","Отпра'вить has a one-word future. With я it gains an л."],
["Ты бу'дешь _ отве'т?","ждать",["ждёшь","жду"],"Will you be waiting for a reply?","Бу'дешь already tells us who will wait."],
["Ни'на _ письмо' в суббо'ту.","полу'чит",["получу'","получи'ть"],"Nina will get the letter on Saturday.","For one result with она', use полу'чит."],
["Я иду' на _ за посы'лкой.","по'чту",["по'чте","по'чтой"],"I'm going to the post office to collect a parcel.","A destination after на takes the accusative."],
["Что вы бу'дете _ на по'чте?","покупа'ть",["купи'ть","ку'пите"],"What will you be buying at the post office?","Only the imperfective goes with бу'дете."],
["Мы _ Ни'не сего'дня.","отве'тим",["отве'тишь","отве'тить"],"We'll reply to Nina today.","Отве'тим is the perfective future for мы."]],
builds:[
["Я напишу' отве'т","I'll write a reply",["я ответ напишу","ответ я напишу","ответ напишу я","напишу я ответ","напишу ответ я"]],
["Где тут по'чта?","Where's the post office around here?",["где почта тут","тут где почта","тут почта где","почта тут где","почта где тут"]],
["Кто отпра'вит посы'лку?","Who'll post the parcel?",["кто посылку отправит","посылку кто отправит","посылку отправит кто","отправит посылку кто","отправит кто посылку"]],
["Две ма'рки, пожа'луйста","Two stamps, please",["пожалуйста две марки"]],
["Бу'дете писа'ть?","Will you be writing?",["писать будете"]],
["Письмо' до востре'бования","A letter for collection",["до востребования письмо"]],
["Когда' заберём посы'лку?","When shall we pick up the parcel?",["когда посылку заберём","посылку когда заберём","посылку заберём когда","заберём посылку когда","заберём когда посылку"]]],
scene:{who:"pavel",set:"Over tea in Vladivostok, Nina reads out the bit about Pavel's silence. He puts down his cup. Your next stop is the post office in Komsomolsk-on-Amur.",goal:"Find out where the replies went, then collect the first one for Nina.",turns:[
{say:["А я отве'тил, Са'ша.","But I did reply, Sasha."],opts:[["А где ваш отве'т?","Where's your reply, then?","Не оди'н отве'т. Я писа'л пятна'дцать лет.","There was more than one. I wrote for fifteen years.",1],["Ещё са'хара?","More sugar?","Спаси'бо, я без са'хара. Так вот, о письме'…","Thanks, I take it without. Now, about the letter...",0]]},
{say:["Ка'ждый год я отправля'л одно' письмо'.","Every year I posted one letter."],opts:[["Пятьдеся'т пи'сем?","So fifty letters?","Нет, пятьдеся'т лет письму' Ни'ны. А я писа'л пятна'дцать лет.","No, Nina's letter is fifty years old. I wrote for fifteen years.",0],["Пятна'дцать пи'сем? А куда'?","Fifteen letters? Where to?","А'дреса у меня' не' было. Отправля'л до востре'бования.","I had no address. I sent them for collection.",1]]},
{say:["Пятна'дцать городо'в. В ка'ждом по письму'. Заберёте их для Ни'ны?","Fifteen towns, one letter in each. Will you pick them up for Nina?"],opts:[["Да. Где пе'рвое?","Yes. Where's the first one?","В Комсомо'льске-на-Аму'ре.","In Komsomolsk-on-Amur.",1],["Я отпра'влю вам посы'лку.","I'll send you a parcel.","А что в ней бу'дет? Пи'сем у вас ещё нет.","What'll be in it? You haven't got the letters yet.",0]]},
{who:"vera",say:["Здра'вствуйте. Вы за посы'лкой?","Hello. Are you here for a parcel?"],opts:[["Да, за посы'лкой от Ни'ны.","Yes, a parcel from Nina.","От Ни'ны ничего' нет. А для неё есть.","Nothing from Nina. There is something for her.",0],["Нет, за письмо'м для Ни'ны. До востре'бования.","No, a letter for Nina. For collection.","А, вы Са'ша? Ни'на уже' звони'ла. Вот ва'ше письмо'.","Oh, are you Sasha? Nina rang earlier. Here's your letter.",1]]}]},
letter:["Ни'на, я три ра'за написа'л «Здра'вствуй».","Nina, I wrote “Hello” three times."],letterWrong:["Nina, I read your “Hello” three times.","Nina, you wrote “Hello” three times."],
read:{title:"Nina's note for the journey",lines:[
["Са'ша, мы с Па'влом е'дем в Петербу'рг.","Sasha, Pavel and I are going to St Petersburg."],
["У нас там бу'дет сва'дьба.","We're getting married there."],
["А вы пое'дете домо'й по се'верной ли'нии.","You'll be taking the northern line home."],
["В ка'ждом из пятна'дцати городо'в на по'чте вас ждёт письмо'.","There's a letter waiting at the post office in each of the fifteen towns."],
["Чита'йте мне пи'сьма по телефо'ну. Я хочу' знать, что там.","Read the letters to me over the phone. I'd like to know what's in them."],
["В Петербу'рге я хочу' прочита'ть все пятна'дцать пи'сем вме'сте с Па'влом.","In St Petersburg I want to read all fifteen letters with Pavel."],
["То'лько Па'влу пока' ничего' не говори'те.","Just don't tell Pavel anything yet."],
["Он уже' не по'мнит, что написа'л.","He can't remember what he wrote."]],qs:[
["Где Са'шу ждут Ни'на и Па'вел?", "В Петербу'рге.",["Во Владивосто'ке.","В Москве'."]],
["Кто не по'мнит, что написа'л в пи'сьмах?","Па'вел.",["Ни'на.","Са'ша."]],
["Кому' Са'ша бу'дет чита'ть пи'сьма?","Ни'не.",["То'лько Па'влу.","Ни'не и Па'влу вме'сте."]]]},
change:{word:"посы'лка",en:"parcel",forms:[
["посы'лка","Вот ва'ша _.","Here's your parcel.","The parcel is being introduced, so nominative."],
["посы'лку","Я отпра'влю одну' _.","I'll post one parcel.","The thing you send takes the accusative."],
["посы'лки","На по'чте нет мое'й _.","My parcel isn't at the post office.","Нет puts the missing parcel in the genitive."],
["посы'лке","Что в _?","What's in the parcel?","В for location takes the prepositional."],
["посы'лкой","Я за свое'й _.","I'm here to collect my parcel.","За takes the instrumental for what you've come to collect."]]}},
{ru:"Ты'нда",en:"Tynda",km:2600,level:2,art:"taiga",topic:"Going somewhere and going regularly",
words:[["ходи'ть","to go on foot regularly or in different directions"],["е'здить","to travel regularly or in different directions"],["пешко'м","on foot"],["авто'бус","bus"],["остано'вка","stop"],["на по'езде","by train"],["обы'чно","usually"],["ча'сто","often"],["ре'дко","rarely"],["рабо'та","work, job"],["домо'й","home, homewards"],["обра'тно","back"],["туда'","there, to that place"],["мину'та","minute"],["второ'й","second"],["да'льше","further, next"]],
note:{title:"One way or there and back?",text:["For one journey in a particular direction, use идти' on foot and е'хать by transport.","For habits or trips in both directions, use ходи'ть and е'здить. In the past these can describe a single visit and the trip back."],rows:[["Сейча'с я иду' на по'чту.","I'm walking to the post office now."],["Я ча'сто хожу' на по'чту.","I often walk to the post office."],["Мы е'дем домо'й на по'езде.","We're on the train home."],["Мы е'здим домо'й на по'езде.","We go home by train."],["Вчера' я ходи'л на по'чту.","I went to the post office yesterday and came back."],["Ты хо'дишь, ты е'здишь.","You go regularly, on foot or by transport."]]},
fills:[
["Я сейча'с _ пешко'м от вокза'ла к по'чте.","иду'",["е'ду","идёшь"],"I'm walking from the station to the post office now.","Пешко'м rules out transport. It's one walk in one direction."],
["Мы ка'ждую суббо'ту _ туда' и обра'тно на авто'бусе.","е'здим",["хо'дим","е'здит"],"Every Saturday we take the bus there and back.","A regular return trip by bus takes е'здим."],
["Ты ча'сто _ на рабо'ту пешко'м?","хо'дишь",["е'здишь","хожу'"],"Do you often walk to work?","For a habit on foot, use ходи'ть. With ты it's хо'дишь."],
["Она' сейча'с _ в Ты'нду на по'езде.","е'дет",["идёт","е'дут"],"She's on the train to Tynda now.","A passenger making one journey uses е'хать."],
["Вчера' мы _ пешко'м на по'чту и обра'тно.","ходи'ли",["е'здили","ходи'л"],"Yesterday we walked to the post office and back.","Ходи'ли covers both halves of the walk."],
["Вы ча'сто е'здите в Москву' на _?","по'езде",["по'езд","по'езду"],"Do you often go to Moscow by train?","На plus the prepositional names the means of transport."],
["От _ до по'чты пять мину'т пешко'м.","остано'вки",["остано'вку","остано'вка"],"It's a five-minute walk from the stop to the post office.","От marks the starting point and takes the genitive."],
["Как ты обы'чно е'здишь _ из Москвы'?","домо'й",["до'ма","до'му"],"How do you usually get home from Moscow?","Домо'й answers куда'. До'ма answers где."]],
builds:[
["Мы идём пешко'м","We're going on foot",["мы пешком идём","идём мы пешком","идём пешком мы","пешком мы идём","пешком идём мы"]],
["Куда' вы е'дете?","Where are you heading?",["куда едете вы","вы куда едете","вы едете куда","едете куда вы","едете вы куда"]],
["Ча'сто е'здишь домо'й?","Do you often go home?",["часто домой ездишь","ездишь часто домой","ездишь домой часто","домой часто ездишь","домой ездишь часто"]],
["Они' хо'дят вме'сте","They walk together",["они вместе ходят","ходят они вместе","ходят вместе они","вместе они ходят","вместе ходят они"]],
["Я е'ду на авто'бусе","I'm on the bus",["я на автобусе еду","на автобусе я еду","на автобусе еду я","еду я на автобусе","еду на автобусе я"]],
["До по'чты пять мину'т пешко'м","It's a five-minute walk to the post office",["пять минут пешком до почты","до почты пешком пять минут","пешком до почты пять минут","пять минут до почты пешком","пешком пять минут до почты"]],
["Мы е'здим туда' и обра'тно","We travel there and back",["мы туда и обратно ездим","туда и обратно мы ездим","туда и обратно ездим мы","ездим мы туда и обратно","ездим туда и обратно мы"]]],
scene:{who:"rita",set:"Rita, your new conductor, gives you twenty minutes in Tynda. From the carriage you can see a bus stop and the post office door.",goal:"Get the second letter on foot and be back before the bus comes.",turns:[
{say:["Вы куда', Са'ша? У нас два'дцать мину'т.","Where are you off to, Sasha? We've got twenty minutes."],opts:[["Я е'ду в Москву' и обра'тно.","I'm going to Moscow and back.","За два'дцать мину'т? На такси'?","In twenty minutes? By taxi?",0],["Иду' на по'чту за вторы'м письмо'м.","I'm off to the post office for the second letter.","По'чта там, напра'во.","The post office is over there on the right.",1]]},
{say:["До по'чты пять мину'т пешко'м. Авто'бус бу'дет че'рез три'дцать мину'т.","It's a five-minute walk. The bus will be here in thirty minutes."],opts:[["Тогда' иду' пешко'м.","I'll walk, then.","Хорошо'. И обра'тно то'же.","Good. Walk back too.",1],["Тогда' я бу'ду ждать авто'бус.","I'll wait for the bus, then.","А по'езд вас ждать не бу'дет.","The train won't wait for you.",0]]},
{who:"nina",say:["Са'ша, я звоню' из по'езда. Вы уже' на по'чте?","Sasha, I'm calling from the train. Are you at the post office yet?"],opts:[["Нет, жду авто'бус.","No, I'm waiting for the bus.","Са'ша, вы же идёте пешко'м!","Sasha, you're walking, remember?",0],["Да, и второ'е письмо' уже' у меня'.","Yes, and I've got the second letter.","Спаси'бо. Тепе'рь бы'стро обра'тно на вокза'л!","Thank you. Now hurry back to the station.",1]]},
{say:["Вы уже' тут? А где авто'бус?","Back already? Where's the bus?"],opts:[["Не зна'ю. Я обы'чно хожу' пешко'м.","No idea. I usually walk.","А я е'зжу на по'езде. Ка'ждый день.","I take the train. Every day.",1],["Он в моём чемода'не.","It's in my suitcase.","Тогда' вам ну'жно ещё одно' ме'сто.","You'll need another seat, then.",0]]}]},
letter:["А да'льше не знал, что тебе' написа'ть.","After that I didn't know what to write to you."],letterWrong:["Then I didn't know where to send your letter.","Then I didn't know what you'd write to me."],
read:{title:"A message from Timur to his mum",lines:[
["Ма'ма, я уже' в по'езде. Со мной е'дет кот.","Mum, I'm on the train now. There's a cat travelling with me."],
["В Ты'нде мы с ним ходи'ли на вокза'л.","In Tynda he and I went into the station."],
["Я шёл за ко'фе, а он за мной.","I was going for coffee and he was following me."],
["Обра'тно я шёл оди'н.","I walked back alone."],
["У ваго'на меня' ждала' Ри'та с мое'й су'мкой.","Rita was waiting by the carriage with my bag."],
["Я говорю' Ри'те: «Где кот?» А су'мка говори'т: «Мя'у».","I said to Rita, “Where's the cat?” The bag said, “Meow.”"],
["Тепе'рь я зна'ю, как он обы'чно е'здит.","Now I know how he usually travels."]],qs:[
["За чем Тиму'р ходи'л на вокза'л?","За ко'фе.",["За су'мкой.","За кото'м."]],
["Кто шёл за Тиму'ром на вокза'л?","Кот.",["Ри'та.","Ма'ма."]],
["Где был кот, когда' Тиму'р говори'л с Ри'той?","В су'мке Тиму'ра.",["В чемода'не Ри'ты.","В су'мке у ма'мы."]]]},
change:{word:"е'здить",en:"to travel regularly",forms:[
["е'зжу","Я ча'сто _ домо'й.","I often go home.","With я the зд changes to зж."],
["е'здишь","Ты _ туда' ка'ждый год?","Do you go there every year?","Ты takes the ending ишь."],
["е'здит","Ри'та ре'дко _ на авто'бусе.","Rita rarely takes the bus.","One person you're talking about takes ит."],
["е'здим","Мы _ вме'сте по суббо'там.","We travel together on Saturdays.","Мы takes им."],
["е'здят","Они' обы'чно _ на по'езде.","They usually travel by train.","Они' takes ят here."]]}},
{ru:"Северобайка'льск",en:"Severobaikalsk",km:3900,level:2,art:"baikal",topic:"Describing people and places in six cases",
words:[["ма'ленький","small"],["большо'й","big"],["высо'кий","tall, high"],["ни'зкий","short, low"],["молодо'й","young"],["ти'хий","quiet"],["све'тлый","light, bright"],["ну'жен","needed (masculine)"],["мужчи'на","man"],["же'нщина","woman"],["стол","table, desk"],["зал","hall"],["гита'ра","guitar"],["у окна'","by the window"],["тре'тий","third"],["наш","our"]],
note:{title:"Keep the adjective with its noun",text:["Once you know the noun's case, give its adjective the same case. The two endings often look quite different.","For a masculine person, the accusative looks like the genitive. For a masculine object it looks like the nominative."],rows:[["Вот молодо'й врач.","Here's a young doctor."],["Я ищу' молодо'го врача'.","I'm looking for a young doctor."],["Письмо' от молодо'го врача'.","A letter from a young doctor."],["Пишу' молодо'му врачу'.","I'm writing to a young doctor."],["Говорю' с молоды'м врачо'м.","I'm talking to a young doctor."],["Чита'ю о молодо'м враче'.","I'm reading about a young doctor."]]},
fills:[
["У окна' есть _ стол.","ма'ленький",["ма'леньким","ма'ленького"],"There's a small table by the window.","Стол is the subject, so use the masculine nominative."],
["Я ищу' _ же'нщину с гита'рой.","высо'кую",["высо'кая","высо'кой"],"I'm looking for a tall woman with a guitar.","The feminine accusative pairs ую with у."],
["Мы идём от _ до'ма к вокза'лу.","бе'лого",["бе'лому","бе'лым"],"We're walking from the white house to the station.","От puts both words in the genitive."],
["Ри'та идёт к _ столу' у окна'.","большо'му",["большо'го","большо'м"],"Rita is walking towards the big table by the window.","К takes the dative. Match ому with у."],
["Тиму'р говори'т с _ мужчи'ной.","высо'ким",["высо'кой","высо'кого"],"Timur is talking to a tall man.","Мужчи'на is masculine despite its final а."],
["Мы ждём по'езд в _ за'ле.","све'тлом",["све'тлый","све'тлому"],"We're waiting for the train in a bright hall.","В for location needs the prepositional."],
["Вы зна'ете э'того _ врача'?","молодо'го",["молодо'й","молоды'м"],"Do you know this young doctor?","The masculine accusative for a person looks like the genitive."],
["На _ у'лице есть ма'ленькая по'чта.","ти'хой",["ти'хую","ти'хая"],"There's a small post office on a quiet street.","The feminine prepositional ends in ой here."],
["Я ищу' _ конве'рт с ма'ркой.","си'ний",["си'него","си'нему"],"I'm looking for a blue envelope with a stamp.","A masculine thing keeps its nominative form in the accusative."]],
builds:[
["В большо'м за'ле ти'хо","It's quiet in the big hall",["тихо в большом зале"]],
["Где наш ма'ленький стол?","Where's our little table?",["наш маленький стол где","где маленький наш стол","маленький наш стол где","где наш стол маленький","наш стол маленький где"]],
["Письмо' от молодо'го врача'","A letter from a young doctor",["от молодого врача письмо"]],
["Она' живёт на ти'хой у'лице","She lives on a quiet street",["она на тихой улице живёт","на тихой улице она живёт","на тихой улице живёт она","живёт она на тихой улице","живёт на тихой улице она"]],
["Я ищу' высо'кого мужчи'ну","I'm looking for a tall man",["я высокого мужчину ищу","высокого мужчину я ищу","высокого мужчину ищу я","ищу я высокого мужчину","ищу высокого мужчину я"]],
["Кто там с гита'рой?","Who's there with a guitar?",["кто с гитарой там","там кто с гитарой","там с гитарой кто","с гитарой там кто","с гитарой кто там"]],
["Мы идём к ста'рому до'му","We're walking towards the old house",["мы к старому дому идём","к старому дому мы идём","к старому дому идём мы","идём мы к старому дому","идём к старому дому мы"]]],
scene:{who:"misha",set:"On the northern route west, you stop at the post office. A musician called Misha is holding two envelopes. Nina has asked him to meet you. Her instructions say to look for a tall man with a guitar and take the small blue envelope.",goal:"Check you've found Misha and collect the third letter.",turns:[
{say:["Вы кого' и'щете?","Who are you looking for?"],opts:[["Высо'кого мужчи'ну с гита'рой. Вы Ми'ша?","A tall man with a guitar. Are you Misha?","Да. А вы Са'ша?","Yes. So you must be Sasha?",1],["Ни'зкого мужчи'ну без гита'ры.","A short man without a guitar.","Без гита'ры мо'жно. А вот ни'зким я уже' не бу'ду.","I can manage without the guitar. Bit late to be short, though.",0]]},
{say:["У меня' два письма'. Одно' для Ни'ны, а второ'е для ма'мы. Вы от кого'?","I've got two letters. One for Nina and one for Mum. Who sent you?"],opts:[["От ва'шей ма'мы.","Your mum.","От ма'мы? Я ей ещё не отпра'вил письмо'!","Mum? I haven't even posted her letter yet.",0],["От Ни'ны. Она' вам звони'ла?","Nina. Did she phone you?","Да. Она' сказа'ла, что вы зна'ете, где её письмо'.","Yes. She said you'd know where her letter is.",1]]},
{say:["Большо'й бе'лый и'ли ма'ленький си'ний?","The big white one or the little blue one?"],opts:[["Большо'й бе'лый, пожа'луйста.","The big white one, please.","А вы не от ма'мы?","Are you here on Mum's behalf, then?",0],["Ма'ленький си'ний. Э'то тре'тье письмо'.","The little blue one. It's the third letter.","Вот оно'. А у меня' для ма'мы то'лько одно'.","Here it is. I've only got one for Mum.",1]]},
{say:["Где тут мо'жно написа'ть ещё одно' письмо'?","Where can I write another letter round here?"],opts:[["Там, за больши'м столо'м у окна'.","Over there, at the big table by the window.","Спаси'бо. На столе' и для гита'ры ме'сто есть.","Thanks. There's room on the table for the guitar too.",1],["В ма'леньком си'нем конве'рте.","Inside the little blue envelope.","Там уже' Па'вел всё написа'л.","Pavel's already done all the writing in there.",0]]}]},
letter:["Ты по'мнишь наш ма'ленький стол у окна'?","Do you remember our little table by the window?"],letterWrong:["Do you remember our little house by the sea?","Do you remember the little window by our table?"],
read:{title:"Misha's second letter home",lines:[
["Ма'ма, пе'рвое письмо' я писа'л в по'езде.","Mum, I wrote the first letter on the train."],
["А э'то пишу' на по'чте, в большо'м све'тлом за'ле.","I'm writing this one at the post office, in a big bright hall."],
["За ма'леньким столо'м у окна' сиди'т молода'я же'нщина.","There's a young woman sitting at the little table by the window."],
["Она' уже' три ра'за спроси'ла, ско'лько сто'ит моя' гита'ра.","She's asked me three times how much my guitar costs."],
["Я говорю': «Э'то пода'рок от ма'мы. Не продаю'».","I keep saying, “It's a present from Mum. It's not for sale.”"],
["А она' говори'т: «Я то'же хочу' купи'ть гита'ру сы'ну».","And she says, “I want to buy my son a guitar too.”"],
["Ма'ма, ско'лько сто'ит моя' гита'ра?","Mum, how much does my guitar cost?"]],qs:[
["Где Ми'ша написа'л второ'е письмо'?","На по'чте.",["В по'езде.","У ма'мы до'ма."]],
["От кого' у Ми'ши гита'ра?","От ма'мы.",["От же'нщины у окна'.","От Па'вла."]],
["Почему' Ми'ша хо'чет знать, ско'лько сто'ит гита'ра?","Он хо'чет отве'тить же'нщине.",["Он хо'чет купи'ть гита'ру ма'ме.","Он хо'чет купи'ть втору'ю гита'ру для Па'вла."]]]},
change:{word:"большо'й",en:"big",forms:[
["большо'й","Тут есть _ зал.","There's a big hall here.","The subject is masculine and singular."],
["большо'го","У _ за'ла две две'ри.","The big hall has two doors.","У takes the genitive."],
["большо'му","Иди'те к _ за'лу.","Walk towards the big hall.","К takes the dative."],
["больши'м","За _ за'лом есть ещё оди'н.","There's another hall behind the big one.","За meaning behind takes the instrumental for a location."],
["большо'м","Мы ждём вас в _ за'ле.","We're waiting for you in the big hall.","В for location takes the prepositional."]]}},
{ru:"Братск",en:"Bratsk",km:4600,level:2,art:"river",topic:"Comparing clothes and prices",
words:[["бо'льше","bigger, more"],["ме'ньше","smaller, less"],["лу'чше","better"],["тёплый","warm (describing a thing)"],["са'мый","the most"],["чем","than"],["деше'вле","cheaper"],["доро'же","more expensive"],["тепле'е","warmer"],["ку'ртка","jacket"],["ша'пка","hat"],["шарф","scarf"],["разме'р","size"],["приме'рить","to try on"],["взять","to take, to buy"],["в два ра'за","twice as much"]],
note:{title:"Which one is warmer?",text:["A short comparative such as тепле'е stays the same with any noun. Put a comma before чем when you name the other thing.","For the warmest one, put са'мый before the adjective. Both words change to match the noun."],rows:[["Шарф бо'льше, чем твой.","The scarf is bigger than yours."],["Э'та ша'пка лу'чше.","This hat is better."],["Ку'ртки деше'вле, чем в Москве'.","The jackets are cheaper than in Moscow."],["Са'мый тёплый шарф.","The warmest scarf."],["Я возьму' са'мую тёплую ку'ртку.","I'll take the warmest jacket."],["Са'мые тёплые ша'пки.","The warmest hats."]]},
fills:[
["Шарф сто'ит сто рубле'й, а ша'пка сто'ит две'сти. Ша'пка _ ша'рфа.","доро'же",["деше'вле","дорога'я"],"The scarf costs 100 roubles and the hat 200. The hat costs more than the scarf.","Without чем, the other item goes in the genitive."],
["Э'та ку'ртка тепле'е, _ моя'.","чем",["что","как"],"This jacket is warmer than mine.","Чем introduces the other jacket."],
["Мо'жно приме'рить _ тёплую ша'пку?","са'мую",["са'мая","са'мый"],"Can I try on the warmest hat?","Both words before ша'пку need the feminine accusative."],
["Где у вас _ ма'ленький разме'р?","са'мый",["са'мые","са'мую"],"Where can I find your smallest size?","Разме'р is masculine and singular."],
["У меня' три ша'пки, а у Ри'ты шесть. У неё в два ра'за _ ша'пок.","бо'льше",["ме'ньше","больши'е"],"I have three hats and Rita has six. She has twice as many hats.","Six is twice three. Бо'льше counts the hats here."],
["Вот _ тёплые ку'ртки в магази'не.","са'мые",["са'мую","са'мого"],"Here are the warmest jackets in the shop.","The plural ending ые appears twice."],
["У вас есть шарф деше'вле _? Э'тот сто'ит пятьсо'т рубле'й.","э'того",["э'тому","э'тим"],"Have you got a cheaper scarf than this one? This one costs 500 roubles.","Without чем, use the genitive of э'тот."],
["Мне в э'той ша'пке тепло', а в той хо'лодно. В э'той мне _.","тепле'е",["тёплой","тёплая"],"I'm warm in this hat and cold in that one. I'm warmer in this one.","Тепле'е compares how you feel in the two hats."],
["Я возьму' ку'ртку на разме'р _. Мне ну'жен разме'р пятьдеся'т, а э'то со'рок во'семь.","бо'льше",["ме'ньше","больша'я"],"I'll take a jacket one size bigger. I need a size 50 and this is a 48.","На разме'р бо'льше means one size up."]],
builds:[
["Э'та ша'пка лу'чше","This hat is better",["лучше эта шапка","шапка эта лучше","лучше шапка эта"]],
["Како'й шарф деше'вле?","Which scarf is cheaper?",["какой дешевле шарф","шарф какой дешевле","шарф дешевле какой","дешевле какой шарф","дешевле шарф какой"]],
["Мо'жно приме'рить э'ту ку'ртку?","Can I try on this jacket?",["можно эту куртку примерить","эту куртку можно примерить","эту куртку примерить можно","примерить эту куртку можно","примерить можно эту куртку"]],
["Мне на разме'р бо'льше, пожа'луйста","One size up for me, please",["мне пожалуйста на размер больше","на размер больше мне пожалуйста","на размер больше пожалуйста мне","пожалуйста мне на размер больше","пожалуйста на размер больше мне"]],
["Где са'мые тёплые ша'пки?","Where are the warmest hats?",["самые тёплые шапки где","шапки где самые тёплые","где шапки самые тёплые","шапки самые тёплые где"]],
["Я возьму' са'мый большо'й шарф","I'll take the biggest scarf",["я самый большой шарф возьму","самый большой шарф я возьму","самый большой шарф возьму я","возьму я самый большой шарф","возьму самый большой шарф я"]],
["Э'та ку'ртка в два ра'за доро'же","This jacket costs twice as much",["в два раза дороже эта куртка","куртка эта в два раза дороже","эта куртка дороже в два раза","куртка эта дороже в два раза","в два раза эта куртка дороже","дороже эта куртка в два раза","в два раза дороже куртка эта","в два раза куртка эта дороже","дороже в два раза эта куртка","дороже в два раза куртка эта"]]],
scene:{who:"rita",set:"You picked up letter four at the post office in Bratsk. Now Rita's helping you choose a hat. You've got 300 roubles and cold ears.",goal:"Buy the warmest hat you can afford and find the letter before you leave.",turns:[
{say:["Бе'лая ша'пка сто'ит две'сти рубле'й, си'няя сто'ит три'ста, а кра'сная сто'ит пятьсо'т. Каку'ю не бу'дем примеря'ть?","The white hat is 200 roubles, the blue 300 and the red 500. Which one shall we skip?"],opts:[["Бе'лую. Она' са'мая дорога'я.","The white one. It costs the most.","Две'сти уже' бо'льше пятисо'т?","Is 200 more than 500 now?",0],["Кра'сную. У меня' то'лько три'ста рубле'й.","The red one. I've only got 300 roubles.","Тогда' вот вам бе'лая и си'няя.","Here are the white one and the blue one, then.",1]]},
{say:["В бе'лой вам хо'лодно, а в си'ней тепло'. Каку'ю возьмёте?","You're cold in the white one and warm in the blue one. Which will you take?"],opts:[["Си'нюю. Она' тепле'е.","The blue one. It's warmer.","И как раз три'ста рубле'й.","And exactly 300 roubles.",1],["И бе'лую, и си'нюю. У меня' как раз три'ста рубле'й.","Both. I've got exactly 300 roubles.","На две ну'жно пятьсо'т. А голова' у вас одна'.","You need 500 for both. And you've only got one head.",0]]},
{say:["А где письмо' из Бра'тска? На по'чте вы его' уже' получи'ли.","Where's the letter from Bratsk? You picked it up at the post office."],opts:[["Оно' ещё на по'чте.","It's still at the post office.","Нет, в магази'не у вас ещё был конве'рт.","No, you still had the envelope in the shop.",0],["Мо'жет, в ша'пке?","Maybe it's in a hat?","В како'й? Вы же две примеря'ли.","Which one? You tried on two.",1]]},
{say:["В си'ней то'лько ва'ша голова'. Где бу'дем иска'ть?","There's only your head in the blue one. Where shall we look?"],opts:[["В бе'лой. Она' ещё на столе'.","In the white one. It's still on the table.","Вот и письмо'. А письму' в бе'лой ша'пке тепло'.","Here's the letter. The white hat kept the letter warm.",1],["В кра'сной. Мы её примеря'ли пе'рвой.","In the red one. We tried it on first.","Мы её не примеря'ли. Пятьсо'т рубле'й, по'мните?","We didn't try it on. Five hundred roubles, remember?",0]]}]},
letter:["Тепе'рь у меня' стол в два ра'за бо'льше.","Now my table is twice the size."],letterWrong:["Now I've got two tables the same size.","Now your table is twice the size of mine."],
read:{title:"Rita's shopping list, with additions",lines:[
["Мне ну'жен оди'н тёплый шарф. То'лько оди'н.","I need one warm scarf. Just one."],
["В пе'рвом магази'не са'мый тёплый шарф сто'ил шестьсо'т рубле'й.","In the first shop the warmest scarf cost 600 roubles."],
["Во второ'м тако'й же шарф сто'ил в два ра'за ме'ньше.","In the second shop the same scarf cost half as much."],
["Я купи'ла два. Оди'н мне, второ'й Тиму'ру.","I bought two. One for me and one for Timur."],
["Тиму'р сказа'л, что у него' уже' есть шарф.","Timur said he already had a scarf."],
["Тепе'рь у меня' два ша'рфа, а у Тиму'ра оди'н.","Now I've got two scarves and Timur has one."],
["За'втра куплю' себе' ещё одну' ша'пку. У меня' же два ша'рфа.","I'll buy myself another hat tomorrow. I do have two scarves."]],qs:[
["Ско'лько сто'или два ша'рфа во второ'м магази'не?","Шестьсо'т рубле'й.",["Три'ста рубле'й.","Две'сти рубле'й."]],
["Почему' у Ри'ты два ша'рфа?","У Тиму'ра уже' был шарф.",["Она' хоте'ла купи'ть два ша'рфа для себя'.","Тиму'р купи'л ей второ'й шарф."]],
["Почему' Ри'та хо'чет втору'ю ша'пку?","Она' хо'чет по ша'пке на ка'ждый шарф.",["У Тиму'ра нет ша'пки.","Ей хо'лодно в двух ша'пках."]]]},
change:{word:"са'мый",en:"the most",forms:[
["са'мый","Э'то _ тёплый шарф в магази'не.","This is the warmest scarf in the shop.","Шарф takes the masculine form."],
["са'мая","Вот _ ма'ленькая ку'ртка.","Here's the smallest jacket.","Ку'ртка is feminine and in the nominative."],
["са'мую","Мо'жно приме'рить _ ма'ленькую ку'ртку?","Can I try on the smallest jacket?","The jacket is the object, so ая becomes ую."],
["са'мой","Мне хо'лодно в _ тёплой ша'пке.","I'm cold in the warmest hat.","В for location puts the feminine adjective in the prepositional."],
["са'мые","У Ри'ты _ краси'вые ша'пки.","Rita has the prettiest hats.","All genders share the plural form."]]}},
{ru:"Томск",en:"Tomsk",km:6000,level:2,art:"firs",topic:"A student's day and verbs ending in -ся",
words:[["просыпа'ться","to wake up"],["умыва'ться","to wash your face"],["одева'ться","to get dressed"],["учи'ться","to study, to learn"],["занима'ться","to study, to practise"],["встреча'ться","to meet up"],["возвраща'ться","to come back"],["ложи'ться спать","to go to bed"],["начина'ться","to start (of a lesson or film)"],["конча'ться","to end"],["заня'тие","class, lesson"],["общежи'тие","hall of residence"],["библиоте'ка","library"],["у'тром","in the morning"],["ве'чером","in the evening"],["пя'тый","fifth"]],
note:{title:"The little ending after the ending",text:["Add ся after a consonant or ь and сь after a vowel. The usual verb ending still tells you who's doing what.","Sometimes the action comes back to you, as in одева'ться. Learn other verbs such as учи'ться whole."],rows:[["Я умыва'юсь.","I wash my face."],["Ты одева'ешься.","You get dressed."],["Он у'чится в То'мске.","He studies in Tomsk."],["Мы встреча'емся у библиоте'ки.","We meet outside the library."],["Вы занима'етесь ве'чером?","Do you study in the evening?"],["Они' возвраща'ются в общежи'тие.","They go back to their hall of residence."]]},
fills:[
["Ка'ждое у'тро я _ в семь, а Тиму'р просыпа'ется в во'семь.","просыпа'юсь",["просыпа'ется","просыпа'ться"],"Every morning I wake up at seven and Timur at eight.","The я ending ю is a vowel, so add сь."],
["Ты _ до ко'фе?","умыва'ешься",["умыва'юсь","умыва'етесь"],"Do you wash your face before coffee?","Keep the soft sign in ешь and add ся."],
["Пе'рвое заня'тие _ в де'вять утра'.","начина'ется",["начина'ются","начина'ться"],"The first class starts at nine in the morning.","One class takes ется, with no soft sign."],
["Мы бу'дем _ в библиоте'ке до пяти'.","занима'ться",["занима'емся","занима'ется"],"We'll study in the library until five.","After бу'дем keep the infinitive ending ться."],
["Где вы обы'чно _ с друзья'ми по суббо'там?","встреча'етесь",["встреча'ешься","встреча'ются"],"Where do you usually meet friends on Saturdays?","The вы ending ете takes сь."],
["Когда' заня'тия _, мы идём на по'чту.","конча'ются",["конча'ется","конча'ться"],"When classes finish, we walk to the post office.","Заня'тия is plural, so use ются."],
["Тиму'р хо'чет _ в То'мске и жить в общежи'тии.","учи'ться",["у'чится","у'чатся"],"Timur wants to study in Tomsk and live in halls.","Хо'чет needs an infinitive. Keep the soft sign before ся."],
["Когда' ты _ домо'й, кот тебя' ждёт?","возвраща'ешься",["возвраща'ется","возвраща'ются"],"When you get home, is the cat waiting for you?","Ты is the subject of the first verb, so use ешься."],
["Мы ре'дко _ спать до десяти' ве'чера.","ложи'мся",["ложа'тся","ложи'ться"],"We rarely go to bed before ten in the evening.","Мы takes им followed by ся."],
["Вчера' Ле'на _ до пяти' ве'чера.","занима'лась",["занима'лся","занима'лись"],"Yesterday Lena studied until five in the afternoon.","The feminine past ends in а, so add сь."]],
builds:[
["Когда' начина'ются заня'тия?","When do classes start?",["когда занятия начинаются","занятия когда начинаются","занятия начинаются когда","начинаются занятия когда","начинаются когда занятия"]],
["Я учу'сь в То'мске","I study in Tomsk",["я в томске учусь","в томске я учусь","в томске учусь я","учусь я в томске","учусь в томске я"]],
["Встреча'емся у библиоте'ки в пять","We're meeting outside the library at five",["встречаемся в пять у библиотеки","у библиотеки встречаемся в пять","у библиотеки в пять встречаемся","в пять встречаемся у библиотеки","в пять у библиотеки встречаемся"]],
["У'тром я умыва'юсь и одева'юсь","In the morning I wash my face and get dressed",["я утром умываюсь и одеваюсь","я умываюсь и одеваюсь утром","утром умываюсь и одеваюсь я","умываюсь и одеваюсь я утром","умываюсь и одеваюсь утром я"]],
["Во ско'лько ты ложи'шься спать?","What time do you go to bed?",["ты во сколько ложишься спать","ты ложишься спать во сколько","ложишься спать ты во сколько","спать ты во сколько ложишься","во сколько ты спать ложишься","ты во сколько спать ложишься","ты спать во сколько ложишься","спать во сколько ты ложишься","во сколько спать ложишься ты","спать ложишься ты во сколько","во сколько ложишься спать ты","ты спать ложишься во сколько","спать ложишься во сколько ты","во сколько ложишься ты спать","ложишься ты спать во сколько"]],
["Ве'чером возвраща'емся в общежи'тие","In the evening we go back to halls",["вечером в общежитие возвращаемся","в общежитие вечером возвращаемся","в общежитие возвращаемся вечером","возвращаемся вечером в общежитие","возвращаемся в общежитие вечером"]],
["Бу'дем чита'ть, когда' ко'нчится заня'тие","We'll read when the lesson ends",["будем читать когда занятие кончится","когда кончится занятие будем читать","когда занятие кончится будем читать","читать будем когда занятие кончится","читать будем когда кончится занятие","когда кончится занятие читать будем","когда занятие кончится читать будем"]]],
scene:{who:"timur",set:"Timur is visiting friends at the university in Tomsk. You've agreed to meet him outside the library after class and walk to the post office together.",goal:"Work out when to meet, collect letter five and get back to the station.",turns:[
{say:["Са'ша, я обы'чно просыпа'юсь в во'семь. Позвони'шь мне за'втра в семь?","Sasha, I usually wake up at eight. Will you ring me at seven tomorrow?"],opts:[["Хорошо', позвоню' в де'вять.","All right, I'll ring at nine.","В де'вять у них уже' начина'ются заня'тия.","Their classes start at nine.",0],["Хорошо', в семь утра'.","All right, seven in the morning.","Спаси'бо. Тогда' я ещё и ко'фе вы'пью.","Thanks. That gives me time for coffee too.",1]]},
{say:["У мои'х друзе'й заня'тия до трёх. С трёх до четырёх мы занима'емся в библиоте'ке. Во ско'лько встреча'емся?","My friends have classes until three. We study in the library from three till four. What time shall we meet?"],opts:[["В четы'ре у библиоте'ки.","At four outside the library.","Да, у две'ри. Я бу'ду там в четы'ре.","Yes, by the door. I'll be there at four.",1],["В три у по'чты.","At three outside the post office.","В три мы то'лько идём в библиоте'ку.","At three we're just heading to the library.",0]]},
{say:["Вот и четы'ре. Куда' идём? По'чта рабо'тает до пяти', а магази'н до восьми'.","It's four. Where shall we go first? The post office is open till five and the shop till eight."],opts:[["В магази'н, а в шесть на по'чту.","To the shop, then the post office at six.","В шесть по'чта уже' не рабо'тает.","The post office is closed by six.",0],["За письмо'м, пото'м в магази'н.","The letter first, then the shop.","Тогда' пря'мо до по'чты.","Straight on to the post office, then.",1]]},
{say:["Ну вот, письмо' у тебя'. В Бра'тске бы'ло четы'ре. А тепе'рь ско'лько?","Well, you've got the letter. You had four in Bratsk. How many now?"],opts:[["Э'то пя'тое. Ещё де'сять.","This is the fifth. Ten more to go.","А говори'шь, что не занима'ешься матема'тикой.","And you say you don't study maths.",1],["Пятна'дцать. Е'дем в Петербу'рг.","Fifteen. Let's go to St Petersburg.","За пять мину'т ещё де'сять пи'сем? Где ты их покупа'ешь?","Ten more letters in five minutes? Where do you buy them?",0]]},
{say:["Я возвраща'юсь в общежи'тие. А ты? Твой по'езд че'рез два'дцать мину'т.","I'm going back to halls. What about you? Your train leaves in twenty minutes."],opts:[["Я то'же. Бу'дем занима'ться до но'чи.","Me too. We'll study till late tonight.","А за'втра бу'дем покупа'ть но'вый биле'т?","And tomorrow we'll buy a new ticket?",0],["А я на вокза'л. До встре'чи, Тиму'р.","I'm off to the station. See you, Timur.","До встре'чи. И за'втра в семь не звони'!","See you. And don't ring at seven tomorrow!",1]]}]},
letter:["А чай я всё ещё пью оди'н.","And I still drink my tea alone."],letterWrong:["And I still make tea for two.","And I still drink tea with you."],
read:{title:"Timur's diary, a week later",lines:[
["В общежи'тии у нас одна' ко'мната на трои'х.","Three of us share a room in halls."],
["В семь мне звони'т Са'ша, и мы все просыпа'емся.","At seven Sasha rings me and we all wake up."],
["Я умыва'юсь, одева'юсь и иду' за ко'фе.","I wash my face, get dressed and go for coffee."],
["Когда' я возвраща'юсь, друзья' опя'ть спят.","When I get back, my friends are asleep again."],
["В во'семь звони'т ма'ма. Тепе'рь умыва'ются друзья'.","At eight Mum rings. Now it's my friends' turn to wash."],
["А я на мину'ту ложу'сь на крова'ть.","I lie down on the bed for a minute."],
["Просыпа'юсь в три. На столе' три ча'шки холо'дного ко'фе.","I wake up at three. There are three cups of cold coffee on the table."],
["Пишу' Са'ше: «За'втра звони' в семь, в во'семь и в во'семь пятна'дцать».","I text Sasha, “Tomorrow ring at seven, eight and quarter past eight.”"]],qs:[
["Почему' друзья' просыпа'ются в семь?","Са'ша звони'т Тиму'ру.",["Заня'тия начина'ются в семь.","Ма'ма звони'т в общежи'тие в семь."]],
["Что де'лают друзья', когда' Тиму'р возвраща'ется с ко'фе?","Опя'ть спят.",["Уже' занима'ются.","Пьют ко'фе."]],
["Почему' Са'ше ну'жно звони'ть ещё и в во'семь пятна'дцать?","Тиму'р в э'то вре'мя опя'ть спит.",["В семь он уже' в библиоте'ке.","В во'семь у него' конча'ются заня'тия."]]]},
change:{word:"учи'ться",en:"to study",forms:[
["учу'сь","Я _ в То'мске и живу' в общежи'тии.","I study in Tomsk and live in halls.","After у add сь."],
["у'чишься","Ты _ вме'сте с Тиму'ром?","Do you study with Timur?","Keep ишь and add ся."],
["у'чится","Моя' сестра' _ в Москве'.","My sister studies in Moscow.","The third person ends in тся without a soft sign."],
["у'чимся","Мы _ в одно'м университе'те.","We study at the same university.","The мы ending им takes ся."],
["у'читесь","Где вы _ сейча'с?","Where are you studying now?","Add сь after the final е."],
["у'чатся","Они' _ в То'мске, но ча'сто е'здят домо'й.","They study in Tomsk but often go home.","The plural ending ат takes ся."]]}},
{
    "ru": "Тобо'льск",
    "en": "Tobolsk",
    "km": 7700,
    "level": 2,
    "art": "kremlin",
    "topic": "Dates, times and a little family history",
    "words": [
      ["число'", "date, number"],
      ["да'же", "even"],
      ["пе'рвый", "first"],
      ["второ'й", "second"],
      ["тре'тий", "third"],
      ["май", "May"],
      ["год", "year"],
      ["час, кото'рый час?", "hour, what time is it?"],
      ["мину'та", "minute"],
      ["во ско'лько?", "at what time?"],
      ["ро'вно", "exactly, on the dot"],
      ["исто'рия", "history, story"],
      ["по'чта", "post office, post"],
      ["до востре'бования", "to be collected at the post office"],
      ["получи'ть", "to receive, collect"],
      ["тогда'", "then, back then"]
    ],
    "note": {
      "title": "Two ways to say the date",
      "text": ["For today's date, say пе'рвое ма'я. For something that happened on that day, say пе'рвого ма'я. The month stays in the genitive.", "In a year like 1974 only the last number changes to say “in 1974”, and год becomes году'. For the time, put в before the hour to say “at”."],
      "rows": [
        ["Сего'дня второ'е ма'я.", "Today is 2 May."],
        ["Мы прие'хали второ'го ма'я.", "We arrived on 2 May."],
        ["ты'сяча девятьсо'т се'мьдесят четвёртый год", "1974"],
        ["в ты'сяча девятьсо'т се'мьдесят четвёртом году'", "in 1974"],
        ["Сейча'с три часа' де'сять мину'т.", "It's ten past three."],
        ["В пять часо'в ве'чера.", "At five in the afternoon."]
      ]
    },
    "fills": [
      [
        "Како'е сего'дня _?",
        "число'",
        ["числа'", "числу'"],
        "What's the date today?",
        "Како'е goes with a neuter noun in the nominative here."
      ],
      [
        "Сего'дня _ ма'я.",
        "тре'тье",
        ["тре'тьему", "тре'тьим"],
        "Today is 3 May.",
        "The date names the day, so use the neuter form."
      ],
      [
        "Мы прие'хали _ ма'я.",
        "пе'рвого",
        ["пе'рвое", "пе'рвому"],
        "We arrived on 1 May.",
        "The date answers “when?”, so use the genitive."
      ],
      [
        "Э'то был ты'сяча девятьсо'т се'мьдесят _ год.",
        "четвёртый",
        ["четвёртом", "четвёртого"],
        "It was 1974.",
        "Год is masculine and names the year here."
      ],
      [
        "В ты'сяча девятьсо'т се'мьдесят _ году' мы бы'ли в Москве'.",
        "четвёртом",
        ["четвёртый", "четвёртому"],
        "We were in Moscow in 1974.",
        "Only the last part of the year takes the same case as году'."
      ],
      [
        "Сейча'с два _ дня.",
        "часа'",
        ["часо'в", "ча'су"],
        "It's two in the afternoon.",
        "Два takes the genitive singular. The stress in два часа' falls on the last vowel."
      ],
      [
        "По'езд прие'хал в пять _ утра'.",
        "часо'в",
        ["часа'", "часа'ми"],
        "The train arrived at five in the morning.",
        "Пять takes the genitive plural."
      ],
      [
        "До встре'чи де'сять _.",
        "мину'т",
        ["мину'ты", "мину'там"],
        "Ten minutes until we meet.",
        "After ten, мину'та loses its final vowel."
      ]
    ],
    "builds": [
      [
        "Како'е сего'дня число'?",
        "What's the date today?",
        ["сегодня какое число", "какое число сегодня", "число сегодня какое", "сегодня число какое", "число какое сегодня"]
      ],
      [
        "Сего'дня пе'рвое ма'я",
        "Today is 1 May",
        ["первое мая сегодня"]
      ],
      [
        "Во ско'лько по'езд?",
        "What time is the train?",
        ["поезд во сколько"]
      ],
      [
        "В пять часо'в утра'",
        "At five in the morning",
        []
      ],
      [
        "Э'то бы'ло второ'го ма'я",
        "It happened on 2 May",
        ["второго мая это было", "это второго мая было", "было это второго мая", "второго мая было это"]
      ],
      [
        "Где тут по'чта?",
        "Where's the post office round here?",
        ["где почта тут", "тут где почта", "почта тут где", "тут почта где", "почта где тут"]
      ],
      [
        "Я по'мню э'тот день",
        "I remember that day",
        ["этот день я помню", "я этот день помню", "помню я этот день", "этот день помню я", "помню этот день я"]
      ]
    ],
    "scene": {
      "who": "vera",
      "set": "Over tea, Pavel told you he wrote to Nina once a year for fifteen years. With no address, he sent each letter to a different post office for collection. On your way west, you stop in Tobolsk for the one dated 2 May 1974.",
      "goal": "Collect Pavel's letter and check the time of your train.",
      "turns": [
        {
          "say": ["Здра'вствуйте. Что вы хоти'те получи'ть?", "Hello. What have you come to collect?"],
          "opts": [
            ["Биле'т на по'езд.", "A train ticket.", "Э'то на вокза'ле. А у нас пи'сьма.", "Try the station. We've got letters here.", 0],
            ["Письмо' до востре'бования.", "A letter held for collection.", "Для Ни'ны? У нас два.", "For Nina? We've got two.", 1]
          ]
        },
        {
          "say": ["Одно' от сестры', второ'е от Па'вла. Вам како'е?", "One's from her sister, the other's from Pavel. Which do you want?"],
          "opts": [
            ["Второ'е, от Па'вла.", "The second one, from Pavel.", "А вы по'мните число'?", "Do you remember the date?", 1],
            ["Пе'рвое, от сестры'.", "The first one, from her sister.", "А Па'вел тогда' кто? Сестра'?", "What's Pavel, then? Her sister?", 0]
          ]
        },
        {
          "say": ["Пе'рвое и'ли второ'е ма'я?", "The first or the second of May?"],
          "opts": [
            ["Второ'е ма'я.", "2 May.", "Да, вот ва'ше письмо'.", "Yes, here's your letter.", 1],
            ["Пе'рвое ма'я.", "1 May.", "Э'то письмо' от сестры'.", "That's the one from her sister.", 0]
          ]
        },
        {
          "say": ["Сейча'с три часа'. А по'езд в четы'ре. Ско'лько у вас вре'мени?", "It's three now. The train's at four. How much time have you got?"],
          "opts": [
            ["Четы'ре часа'.", "Four hours.", "Тогда' по'езд бу'дет уже' далеко'.", "The train will be a long way away by then.", 0],
            ["Ро'вно час.", "Exactly an hour.", "Тогда' чай? У меня' есть лимо'н.", "Tea, then? I've got a lemon.", 1]
          ]
        }
      ]
    },
    "letter": ["Я по'мню да'же вре'мя на твоём биле'те.", "I even remember the time on your ticket."],
    "letterWrong": ["I still remember the date on your letter.", "I even remember the price of your ticket."],
    "read": {
      "title": "Two tickets and a cup of tea",
      "lines": [
        ["Звоню' Ни'не с по'чты.", "I ring Nina from the post office."],
        ["«Ни'на, а во ско'лько тогда' был по'езд?»", "“Nina, what time was the train back then?”"],
        ["«У меня' был биле'т на пять, а у него' на три».", "“I had a ticket for five and he had one for three.”"],
        ["«А в четы'ре вы ещё бы'ли вме'сте?»", "“And at four were you still together?”"],
        ["«Да, мы пи'ли чай на вокза'ле».", "“Yes, we were having tea at the station.”"],
        ["«А как же его' по'езд?»", "“But what about his train?”"],
        ["«Он ушёл в три. Ро'вно в три».", "“It left at three. Three on the dot.”"],
        ["«А Па'вел?»", "“And Pavel?”"],
        ["«А Па'вел купи'л ещё оди'н биле'т. На пять».", "“Pavel bought another ticket. For five.”"]
      ],
      "qs": [
        [
          "Кто был на вокза'ле в четы'ре?",
          "И Ни'на, и Па'вел.",
          ["То'лько Ни'на.", "То'лько Па'вел."]
        ],
        [
          "До по'езда Ни'ны ещё час. Кото'рый час?",
          "Четы'ре.",
          ["Пять.", "Три."]
        ],
        [
          "Почему' Па'вел купи'л второ'й биле'т?",
          "Его' по'езд уже' ушёл.",
          ["У Ни'ны не' было биле'та.", "Его' по'езд был в пять."]
        ]
      ]
    },
    "change": {
      "word": "пе'рвый",
      "en": "first",
      "forms": [
        ["пе'рвый", "Э'то мой _ биле'т.", "This is my first ticket.", "Биле'т is masculine."],
        ["пе'рвая", "Э'то на'ша _ встре'ча.", "This is our first meeting.", "Встре'ча is feminine."],
        ["пе'рвое", "Сего'дня _ ма'я.", "Today is 1 May.", "The implied word is neuter число'."],
        ["пе'рвого", "Мы прие'хали _ ма'я.", "We arrived on 1 May.", "A date answering “when?” takes the genitive."],
        ["пе'рвом", "Мы е'дем в _ ваго'не.", "We're in the first carriage.", "A location after в takes the prepositional."]
      ]
    }
  },
  {
    "ru": "Уфа'",
    "en": "Ufa",
    "km": 8800,
    "level": 2,
    "art": "river",
    "topic": "Finding a flat and following directions",
    "words": [
      ["прийти'", "to come, arrive on foot"],
      ["уйти'", "to leave on foot"],
      ["вы'йти", "to step out, get off"],
      ["войти'", "to go in"],
      ["подойти'", "to walk up to"],
      ["перее'хать", "to move house"],
      ["кварти'ра", "flat"],
      ["эта'ж", "floor, storey"],
      ["подъе'зд", "entrance to a block of flats"],
      ["но'мер", "number"],
      ["ря'дом", "nearby, next to"],
      ["напро'тив", "opposite"],
      ["че'рез пять мину'т", "in five minutes"],
      ["ключ", "key"],
      ["наза'д", "back, ago"],
      ["забра'ть", "to pick up, collect"]
    ],
    "note": {
      "title": "One door, two directions",
      "text": ["При tells you someone has arrived and у tells you they've left. В and вы take you through a door, in or out.", "Use к with the dative for the person or place you walk up to. For a move to a new flat, use перее'хать with в and the accusative."],
      "rows": [
        ["Он пришёл, она' ушла'.", "He arrived and she left."],
        ["Я вы'йду из до'ма.", "I'll go out of the house."],
        ["Я войду' в дом.", "I'll go into the house."],
        ["Я подойду' к две'ри.", "I'll walk up to the door."],
        ["Мы перее'хали в но'вую кварти'ру.", "We've moved to a new flat."],
        ["Ты придёшь? Я приду'.", "Are you coming? Yes, I'll come."]
      ]
    },
    "fills": [
      [
        "Вчера' Ве'ра _ к нам в пять.",
        "пришла'",
        ["пришёл", "придёт"],
        "Vera came to see us at five yesterday.",
        "Вчера' puts the arrival in the past and Vera takes the feminine form."
      ],
      [
        "Па'вел уже' _ с рабо'ты и сейча'с до'ма.",
        "ушёл",
        ["ушла'", "уйти'"],
        "Pavel has already left work and is at home now.",
        "Ушёл is the masculine past of уйти'."
      ],
      [
        "Я вы'йду из _ и подойду' к по'чте.",
        "подъе'зда",
        ["подъе'зду", "подъе'здом"],
        "I'll leave the building and walk up to the post office.",
        "Из takes the genitive for the place you leave."
      ],
      [
        "Мы вошли' в _ на тре'тьем этаже'.",
        "кварти'ру",
        ["кварти'ре", "кварти'рой"],
        "We went into the flat on the third floor.",
        "Войти' gives a direction, so use the accusative."
      ],
      [
        "Я подойду' к _ че'рез пять мину'т.",
        "подъе'зду",
        ["подъе'зда", "подъе'здом"],
        "I'll be at the entrance in five minutes.",
        "К takes the dative."
      ],
      [
        "В како'м году' вы _ в Уфу'?",
        "перее'хали",
        ["перее'хал", "перее'хать"],
        "What year did you move to Ufa?",
        "Even for one person, polite вы takes the plural past."
      ],
      [
        "По'чта напро'тив на'шего _.",
        "до'ма",
        ["до'му", "до'мом"],
        "The post office is opposite our house.",
        "Напро'тив takes the genitive."
      ],
      [
        "Ты _ за ключо'м в суббо'ту?",
        "придёшь",
        ["приду'", "придём"],
        "Will you come for the key on Saturday?",
        "The future form for ты ends in шь."
      ]
    ],
    "builds": [
      [
        "Кто пришёл?",
        "Who's arrived?",
        ["пришёл кто"]
      ],
      [
        "Когда' она' ушла'?",
        "When did she leave?",
        ["она когда ушла", "ушла она когда", "она ушла когда", "когда ушла она", "ушла когда она"]
      ],
      [
        "Вы'йди из ваго'на",
        "Get out of the carriage",
        ["из вагона выйди"]
      ],
      [
        "Мо'жно войти' в кварти'ру?",
        "May I come into the flat?",
        ["можно в квартиру войти", "в квартиру можно войти", "в квартиру войти можно", "войти в квартиру можно","войти можно в квартиру"]
      ],
      [
        "Подойди' к подъе'зду",
        "Walk up to the entrance",
        ["к подъезду подойди"]
      ],
      [
        "Мы перее'хали в Уфу'",
        "We've moved to Ufa",
        ["в уфу мы переехали", "мы в уфу переехали", "переехали мы в уфу", "в уфу переехали мы", "переехали в уфу мы"]
      ],
      [
        "На како'м этаже' кварти'ра?",
        "Which floor is the flat on?",
        ["квартира на каком этаже"]
      ]
    ],
    "scene": {
      "who": "anya",
      "set": "Anya has given you her old address in Ufa. Her old flat is opposite the post office. You're outside the station and the cat is already heading for the flats.",
      "goal": "Find the post office using Anya's old address and pick up the letter.",
      "turns": [
        {
          "say": ["Мы перее'хали год наза'д. У тебя' но'вый а'дрес и'ли ста'рый?", "We moved a year ago. Have you got the new address or the old one?"],
          "opts": [
            ["Ста'рый. Где там по'чта?", "The old one. Where's the post office there?", "Напро'тив до'ма. Дом но'мер пять.", "Opposite the building. Number five.", 1],
            ["У меня' то'лько но'вый.", "I've only got the new one.", "Но'вый в Москве'. Ты в Уфе'.", "The new one's in Moscow. You're in Ufa.", 0]
          ]
        },
        {
          "say": ["От вокза'ла иди' пря'мо, пото'м напра'во. Ты где?", "Go straight from the station, then right. Where are you?"],
          "opts": [
            ["Иду' нале'во.", "I'm going left.", "Нале'во вокза'л. Опя'ть.", "Left takes you to the station. Again.", 0],
            ["У до'ма но'мер пять.", "Outside number five.", "Хорошо'. Подойди' к подъе'зду.", "Good. Walk up to the entrance.", 1]
          ]
        },
        {
          "say": ["Кот уже' вошёл в дом? А ты?", "Has the cat gone inside already? What about you?"],
          "opts": [
            ["Я у подъе'зда. А где по'чта?", "I'm by the entrance. Where's the post office?", "Пря'мо напро'тив. Там два окна'.", "Straight across the street. There are two windows.", 1],
            ["Иду' на тре'тий эта'ж за письмо'м.", "I'm going up to the third floor for the letter.", "Там была' на'ша кварти'ра. По'чта в друго'м до'ме.", "That was our flat. The post office is in another building.", 0]
          ]
        },
        {
          "say": ["На по'чте подойди' ко второ'му окну'. К како'му окну' ты идёшь?", "Go to the second counter at the post office. Which one are you going to?"],
          "opts": [
            ["К пе'рвому.", "The first.", "Там пи'сем нет. Тебе' ко второ'му.", "No letters there. You need the second counter.", 0],
            ["Ко второ'му. Вот и письмо' Па'вла.", "The second. Here's Pavel's letter.", "Отли'чно. А тепе'рь забери' кота'.", "Good. Now go and collect the cat.", 1]
          ]
        }
      ]
    },
    "letter": ["Когда' ты ушла', я подошёл к окну'.", "When you left, I went over to the window."],
    "letterWrong": ["When I left, you went over to the window.", "When you came in, I stepped away from the window."],
    "read": {
      "title": "A message from Anya",
      "lines": [
        ["Са'ша, я зна'ю, почему' кот вошёл в дом.", "Sasha, I know why the cat went into the building."],
        ["На тре'тьем этаже' у нас была' кварти'ра но'мер семь.", "Our flat was number seven on the third floor."],
        ["Напро'тив нас жил Бори'с.", "Boris lived opposite us."],
        ["Мы перее'хали в Москву', а Бори'с никуда' не перее'хал.", "We moved to Moscow and Boris stayed put."],
        ["В пять часо'в он всегда' прихо'дит с рабо'ты.", "He always gets home from work at five."],
        ["В пять часо'в пять мину'т он уже' на ку'хне.", "By five past five he's in the kitchen."],
        ["И что он де'лает на ку'хне ка'ждую пя'тницу?", "And what does he do in the kitchen every Friday?"],
        ["Гото'вит ры'бу. Сего'дня пя'тница.", "He cooks fish. Today's Friday."]
      ],
      "qs": [
        [
          "Где сейча'с живёт А'ня?",
          "В Москве'.",
          ["В Уфе', в кварти'ре но'мер семь.", "В Уфе', напро'тив Бори'са."]
        ],
        [
          "К како'й две'ри идёт кот?",
          "К две'ри напро'тив кварти'ры но'мер семь.",
          ["К две'ри кварти'ры но'мер семь.", "К две'ри по'чты."]
        ],
        [
          "Почему' кот идёт к Бори'су в пя'тницу?",
          "Он хо'чет ры'бы.",
          ["У Бори'са сего'дня то'лько хлеб и чай.", "В пя'тницу Бори'с не рабо'тает и весь день до'ма."]
        ]
      ]
    },
    "change": {
      "word": "прийти'",
      "en": "to come",
      "forms": [
        ["приду'", "За'втра я _ за письмо'м в пять.", "I'll come for the letter at five tomorrow.", "For я, use the ending у."],
        ["придёшь", "Ты _ к нам за'втра?", "Will you come round tomorrow?", "Ты takes ёшь."],
        ["придём", "Мы _ вме'сте с А'ней.", "We'll come with Anya.", "Мы takes ём."],
        ["пришёл", "Вчера' Бори'с _ в пять.", "Boris came at five yesterday.", "The masculine past ends in шёл."],
        ["пришла'", "А'ня _ на по'чту пе'рвой.", "Anya was the first to arrive at the post office.", "The feminine past ends in шла."]
      ]
    }
  },
  {
    "ru": "Каза'нь",
    "en": "Kazan",
    "km": 9600,
    "level": 2,
    "art": "kremlin",
    "topic": "Friends, food and plural endings",
    "words": [
      ["мно'го", "many, a lot of"],
      ["ка'ждый, все", "each, everyone"],
      ["друзья'", "friends"],
      ["гость", "guest"],
      ["в го'сти", "for a visit"],
      ["пра'здник", "holiday, celebration"],
      ["день рожде'ния", "birthday"],
      ["Но'вый год", "New Year"],
      ["стол", "table"],
      ["пиро'г", "pie"],
      ["пирожо'к", "small pie"],
      ["я'блоко", "apple"],
      ["карто'шка", "potatoes"],
      ["гото'вить", "to cook"],
      ["хвата'ть", "to be enough"],
      ["дать", "to give"]
    ],
    "note": {
      "title": "How many friends are coming?",
      "text": ["After мно'го use the genitive plural for countable things and the genitive singular for uncountable substances. Some words add ов or ей. Others lose a vowel at the end, as in я'блоко and я'блок.", "Friends have a special plural, друзья'. Listen for the stressed ending as you go to see them, sit with them or talk about them."],
      "rows": [
        ["мно'го друзе'й и госте'й", "lots of friends and guests"],
        ["пять пирого'в, шесть я'блок", "five pies, six apples"],
        ["Идём в го'сти к друзья'м.", "We're going to visit friends."],
        ["Мы за столо'м с друзья'ми.", "We're at the table with friends."],
        ["Мы говори'м о друзья'х.", "We're talking about friends."],
        ["все го'сти, всем гостя'м", "all the guests, to all the guests"]
      ]
    },
    "fills": [
      [
        "На пра'здник к нам пришло' мно'го _.",
        "госте'й",
        ["го'сти", "гостя'м"],
        "Lots of guests came to our celebration.",
        "Мно'го takes the genitive plural."
      ],
      [
        "У Тиму'ра в Каза'ни мно'го _.",
        "друзе'й",
        ["друзья'", "друзья'ми"],
        "Timur has lots of friends in Kazan.",
        "The genitive plural of друг is друзе'й."
      ],
      [
        "На Но'вый год мы е'дем к _.",
        "друзья'м",
        ["друзе'й", "друзья'х"],
        "We're going to see friends for New Year.",
        "К points to the people you're visiting and takes the dative."
      ],
      [
        "Мы с _ гото'вим пиро'г для ма'мы.",
        "друзья'ми",
        ["друзья'м", "друзья'х"],
        "My friends and I are making a pie for Mum.",
        "С meaning “with” takes the instrumental."
      ],
      [
        "За столо'м Тиму'р говори'л о _ из Уфы'.",
        "друзья'х",
        ["друзья'ми", "друзе'й"],
        "At the table Timur talked about friends from Ufa.",
        "О takes the prepositional, here ending in ях."
      ],
      [
        "Для пирога' ну'жно пять _.",
        "я'блок",
        ["я'блоки", "я'блоками"],
        "We need five apples for the pie.",
        "The genitive plural of я'блоко has no final vowel."
      ],
      [
        "На столе' де'сять _ с карто'шкой.",
        "пирожко'в",
        ["пирожка'", "пирожка'ми"],
        "There are ten little potato pies on the table.",
        "After ten, use the genitive plural ending ов."
      ],
      [
        "Ма'ма пригото'вила пиро'г с _ на мой день рожде'ния.",
        "я'блоками",
        ["я'блоки", "я'блокам"],
        "Mum baked an apple pie for my birthday.",
        "С takes the instrumental here. Apples are plural, so use я'блоками."
      ],
      [
        "Я напишу' всем _ о пра'зднике.",
        "друзья'м",
        ["друзе'й", "друзья'ми"],
        "I'll write to all my friends about the celebration.",
        "The friends are receiving the news, so use the dative."
      ]
    ],
    "builds": [
      [
        "У Тиму'ра мно'го друзе'й",
        "Timur has lots of friends",
        ["много друзей у тимура", "у тимура друзей много", "друзей у тимура много", "много у тимура друзей", "друзей много у тимура"]
      ],
      [
        "Ско'лько бу'дет госте'й?",
        "How many guests will there be?",
        ["сколько гостей будет", "гостей сколько будет", "гостей будет сколько", "будет сколько гостей", "будет гостей сколько"]
      ],
      [
        "Идём в го'сти к друзья'м",
        "We're going to visit friends",
        ["идём к друзьям в гости", "в гости к друзьям идём", "к друзьям в гости идём", "в гости идём к друзьям", "к друзьям идём в гости"]
      ],
      [
        "Э'то пиро'г с я'блоками",
        "This is an apple pie",
        ["пирог это с яблоками", "это с яблоками пирог"]
      ],
      [
        "Пирожки' с карто'шкой, пожа'луйста",
        "Little potato pies, please",
        ["пожалуйста пирожки с картошкой", "пирожки пожалуйста с картошкой", "с картошкой пирожки пожалуйста", "пожалуйста с картошкой пирожки", "с картошкой пожалуйста пирожки"]
      ],
      [
        "Всем хва'тит пирога'",
        "There'll be enough pie for everyone",
        ["пирога хватит всем", "пирога всем хватит", "всем пирога хватит", "хватит пирога всем", "хватит всем пирога"]
      ],
      [
        "О каки'х друзья'х ты говори'шь?",
        "Which friends are you talking about?",
        ["ты о каких друзьях говоришь", "ты говоришь о каких друзьях", "о каких друзьях говоришь ты", "говоришь ты о каких друзьях"]
      ]
    ],
    "scene": {
      "who": "timur",
      "set": "You've collected Pavel's letter in Kazan. Timur has invited you home for his mum's birthday. There are six people at the table, including you.",
      "goal": "Help Timur give everyone two little pies and save the apple pie for Mum.",
      "turns": [
        {
          "say": ["У ма'мы сего'дня день рожде'ния. По'мнишь, для кого' пиро'г с я'блоками?", "It's Mum's birthday today. Remember who the apple pie is for?"],
          "opts": [
            ["Для твое'й ма'мы.", "For your mum.", "Да. А для госте'й у нас пирожки'.", "Yes. And we've got little pies for the guests.", 1],
            ["Для кота'.", "For the cat.", "А у него' то'же сего'дня день рожде'ния?", "Is it his birthday too?", 0]
          ]
        },
        {
          "say": ["Нас шесть. Всем по два пирожка'. Десяти' пирожко'в хва'тит?", "There are six of us. Two little pies each. Will ten be enough?"],
          "opts": [
            ["Да, нам ну'жно то'лько во'семь.", "Yes, we only need eight.", "Во'семь? Тогда' два челове'ка без пирожко'в.", "Eight? That leaves two people without pies.", 0],
            ["Нет, ну'жно ещё два.", "No, we need another two.", "Вот ещё два с карто'шкой.", "Here are two more with potato.", 1]
          ]
        },
        {
          "say": ["Э'ти два с карто'шкой для меня' и сестры'. Кому' их дать?", "These two potato ones are for me and my sister. Who gets them?"],
          "opts": [
            ["Тебе' и сестре'.", "You and your sister.", "Спаси'бо. А где пиро'г?", "Thanks. Where's the big pie?", 1],
            ["Па'пе и ма'ме.", "Your mum and dad.", "Они' хотя'т с мя'сом. А мы с карто'шкой.", "They want meat ones. We want potato.", 0]
          ]
        },
        {
          "say": ["Пиро'г ря'дом с кото'м. Кот уже' за столо'м. Что де'лать?", "The pie's next to the cat. He's already at the table. What shall we do?"],
          "opts": [
            ["Дать ему' пиро'г.", "Give him the pie.", "А ма'ме что? Кота'?", "What do we give Mum? The cat?", 0],
            ["Забра'ть пиро'г и дать его' ма'ме.", "Take the pie and give it to Mum.", "Ма'ма уже' сама' забрала' пиро'г.", "Mum's already taken it herself.", 1]
          ]
        }
      ]
    },
    "letter": ["На пра'здники у нас мно'го госте'й, а я жду тебя'.", "We have lots of guests over the holidays, but I'm waiting for you."],
    "letterWrong": ["We have lots of guests over the holidays, and you're waiting for me.", "We visit lots of friends over the holidays, but I miss you."],
    "read": {
      "title": "Timur's family recipe",
      "lines": [
        ["У нас есть кни'га реце'птов. Её начала' моя' ба'бушка.", "We've got a recipe book. My gran started it."],
        ["Вот её реце'пт пирога' с я'блоками.", "Here's her recipe for apple pie."],
        ["«На оди'н пиро'г ну'жно пять я'блок».", "“You need five apples for one pie.”"],
        ["Ма'ма написа'ла ря'дом: «Купи' семь».", "Mum wrote beside it, “Buy seven.”"],
        ["Два я'блока я всегда' съеда'л, пока' ма'ма гото'вила пиро'г.", "I always ate two apples while Mum was making the pie."],
        ["Пото'м у меня' появи'лась сестра'.", "Then my little sister came along."],
        ["Тепе'рь в кни'ге напи'сано: «Купи' де'вять».", "Now the book says, “Buy nine.”"],
        ["А реце'пт у нас всё тот же. И пиро'г оди'н.", "We still use the same recipe. And there's still just one pie."]
      ],
      "qs": [
        [
          "Ско'лько я'блок идёт в пиро'г сейча'с?",
          "Пять.",
          ["Семь.", "Де'вять."]
        ],
        [
          "Почему' ма'ма покупа'ла семь я'блок?",
          "Два я'блока ел Тиму'р.",
          ["Она' гото'вила два пирога'.", "Ба'бушка написа'ла в реце'пте «семь»."]
        ],
        [
          "Ско'лько я'блок из девяти' не идёт в пиро'г?",
          "Четы'ре.",
          ["Два.", "Пять."]
        ]
      ]
    },
    "change": {
      "word": "друг",
      "en": "friend",
      "forms": [
        ["друзья'", "На пра'здник пришли' мои' _.", "My friends came to the party.", "The friends are the subject."],
        ["друзе'й", "У сестры' мно'го _.", "My sister has lots of friends.", "Мно'го takes the genitive plural."],
        ["друзья'м", "Мы идём к _ на день рожде'ния.", "We're going to our friends' for a birthday party.", "К takes the dative."],
        ["друзья'ми", "Я гото'влю пиро'г с _.", "I'm making a pie with friends.", "С takes the instrumental for company."],
        ["друзья'х", "За столо'м мы говори'ли о _.", "We talked about friends at the table.", "О takes the prepositional."]
      ]
    }
  },
  {
    "ru": "Сама'ра",
    "en": "Samara",
    "km": 10200,
    "level": 2,
    "art": "bridge",
    "topic": "Describing friends with кото'рый",
    "words": [
      ["кото'рый", "who, which, that"],
      ["хара'ктер", "character, personality"],
      ["до'брый", "kind"],
      ["ти'хий", "quiet"],
      ["весёлый", "cheerful"],
      ["уро'к", "lesson"],
      ["скро'мный", "modest"],
      ["научи'ть", "to teach someone how"],
      ["прода'ть", "to sell"],
      ["помога'ть", "to help"],
      ["молча'ть", "to be silent"],
      ["шути'ть", "to joke"],
      ["музыка'нт", "musician"],
      ["игра'ть", "to play"],
      ["сам", "himself, on his own"],
      ["рассказа'ть", "to tell"]
    ],
    "note": {
      "title": "Who helped whom?",
      "text": ["Кото'рый borrows its gender and number from the person or thing you've just named. Its case comes from the job it does after the comma.", "Try the second part on its own. Я пишу' ему' gives you друг, кото'рому я пишу'. Keep any preposition in front of the new form."],
      "rows": [
        ["друг, кото'рый мне помога'ет", "the friend who helps me"],
        ["друг, кото'рому я помога'ю", "the friend I help"],
        ["друг, кото'рого я жду", "the friend I'm waiting for"],
        ["сестра', с кото'рой я е'ду", "the sister I'm travelling with"],
        ["пи'сьма, о кото'рых я говори'л", "the letters I was talking about"],
        ["письмо', кото'рое он получи'л", "the letter he received"]
      ]
    },
    "fills": [
      [
        "Э'то музыка'нт, _ игра'ет в на'шем ваго'не.",
        "кото'рый",
        ["кото'рому", "кото'рым"],
        "This is the musician who plays in our carriage.",
        "The musician does the playing, so use the nominative."
      ],
      [
        "Вот друг, _ я всегда' помога'ю.",
        "кото'рому",
        ["кото'рый", "кото'рым"],
        "Here's the friend I always help.",
        "Помога'ть takes the dative, just like помога'ть ему'."
      ],
      [
        "Где сестра' Тиму'ра, _ мы жда'ли у по'чты?",
        "кото'рую",
        ["кото'рая", "кото'рой"],
        "Where's Timur's sister, who we were waiting for outside the post office?",
        "She's the person we were waiting for. Use the feminine accusative."
      ],
      [
        "Ми'ша зна'ет врача', с _ я говорю' по телефо'ну.",
        "кото'рым",
        ["кото'рый", "кото'рому"],
        "Misha knows the doctor I'm speaking to on the phone.",
        "С meaning “with” takes the instrumental."
      ],
      [
        "Вот письмо', о _ мне рассказа'ла Ни'на.",
        "кото'ром",
        ["кото'рое", "кото'рому"],
        "Here's the letter Nina told me about.",
        "О takes the prepositional, even though the letter itself is neuter."
      ],
      [
        "Э'то друзья', к _ мы е'дем на пра'здники.",
        "кото'рым",
        ["кото'рых", "кото'рые"],
        "These are the friends we're going to see over the holidays.",
        "К needs the dative plural."
      ],
      [
        "Я зна'ю челове'ка, у _ есть ключ от кварти'ры.",
        "кото'рого",
        ["кото'рому", "кото'рым"],
        "I know someone who has a key to the flat.",
        "Think of у него' есть. У takes the genitive."
      ],
      [
        "Вот кни'га, _ Па'вел купи'л для Ни'ны.",
        "кото'рую",
        ["кото'рая", "кото'рой"],
        "Here's the book Pavel bought for Nina.",
        "The book is what he bought, so use the feminine accusative."
      ],
      [
        "Я пишу' друзья'м, _ всегда' пи'шут мне пе'рвыми.",
        "кото'рые",
        ["кото'рых", "кото'рым"],
        "I'm writing to friends who always write to me first.",
        "Друзья'м receives my letter, but the friends do the writing after the comma."
      ]
    ],
    "builds": [
      [
        "Како'й у него' хара'ктер?",
        "What's he like?",
        ["какой характер у него", "у него какой характер", "характер у него какой", "у него характер какой", "характер какой у него"]
      ],
      [
        "Вот друг, кото'рый мне помога'ет",
        "Here's the friend who helps me",
        ["вот друг который помогает мне"]
      ],
      [
        "Вот друг, кото'рому я помога'ю",
        "Here's the friend I help",
        ["вот друг которому помогаю я"]
      ],
      [
        "Где музыка'нт, кото'рого мы жда'ли?",
        "Where's the musician we were waiting for?",
        ["где музыкант которого ждали мы", "музыкант которого мы ждали где", "музыкант которого ждали мы где"]
      ],
      [
        "Э'то врач, с кото'рым я говорю'",
        "This is the doctor I'm speaking to",
        ["это врач с которым говорю я"]
      ],
      [
        "Вот пи'сьма, о кото'рых ты говори'шь",
        "Here are the letters you're talking about",
        ["вот письма о которых говоришь ты"]
      ],
      [
        "Э'то сестра', кото'рой он пи'шет",
        "This is the sister he writes to",
        ["это сестра которой пишет он"]
      ],
      [
        "Вот друзья', к кото'рым мы е'дем",
        "Here are the friends we're going to see",
        ["вот друзья к которым едем мы"]
      ]
    ],
    "scene": {
      "who": "misha",
      "set": "At the post office in Samara you collected Pavel's letter and Misha handed you one of his own. Now your bag's gone. Misha knows two men called Anton. The doctor found your bag.",
      "goal": "Identify the right Anton, recover your bag and check the letter you collected.",
      "turns": [
        {
          "say": ["Оди'н Анто'н рабо'тает в рестора'не, второ'й рабо'тает врачо'м. Кто тебе' ну'жен?", "One Anton works in a restaurant and the other is a doctor. Which one do you need?"],
          "opts": [
            ["Тот, кото'рый рабо'тает в рестора'не.", "The one who works in a restaurant.", "Он нашёл твой счёт. А су'мку нашёл врач.", "He found your bill. The doctor found your bag.", 0],
            ["Тот, кото'рый рабо'тает врачо'м.", "The one who's a doctor.", "Да, э'то он нашёл су'мку.", "Yes, he's the one who found the bag.", 1]
          ]
        },
        {
          "say": ["Врач ти'хий, а его' друг всегда' шу'тит. Вот они'. К кому' подойдём?", "The doctor's quiet and his friend is always joking. There they are. Who shall we go up to?"],
          "opts": [
            ["К тому', кото'рый молчи'т.", "The one who's quiet.", "Вот он. И су'мка у него'.", "There he is. And he's got the bag.", 1],
            ["К тому', кото'рый шу'тит.", "The one who's joking.", "Э'то наш друг из рестора'на. Он и за рабо'той шу'тит.", "That's our friend from the restaurant. He jokes at work too.", 0]
          ]
        },
        {
          "say": ["В су'мке два письма'. Одно' от Па'вла, а второ'е от меня'. Како'е из них с по'чты?", "There are two letters in the bag. One's from Pavel and one's from me. Which came from the post office?"],
          "opts": [
            ["То, кото'рое ты написа'л.", "The one you wrote.", "Моё я сам тебе' дал. У по'чты.", "I gave you mine myself. Outside the post office.", 0],
            ["То, кото'рое Па'вел написа'л Ни'не.", "The one Pavel wrote to Nina.", "Вот оно'. А моё мо'жно чита'ть в по'езде.", "Here it is. You can read mine on the train.", 1]
          ]
        },
        {
          "say": ["Кому' ты хо'чешь сказа'ть спаси'бо за су'мку?", "Who do you want to thank for the bag?"],
          "opts": [
            ["Врачу', кото'рый её нашёл.", "The doctor who found it.", "Он уже' ушёл. Я ему' позвоню'.", "He's gone already. I'll ring him.", 1],
            ["Анто'ну, кото'рый нашёл счёт.", "Anton, who found the bill.", "Он и сейча'с ждёт сто рубле'й.", "He's still waiting for a hundred roubles.", 0]
          ]
        }
      ]
    },
    "letter": ["Как же мне нра'вится, что с тобо'й мо'жно молча'ть.", "I do like being able to sit quietly with you."],
    "letterWrong": ["I do like the way you listen when I talk.", "I do like the way you know when to be quiet."],
    "read": {
      "title": "Misha's letter",
      "lines": [
        ["Са'ша, ты хо'чешь знать, како'й у Анто'на хара'ктер?", "Sasha, do you want to know what Anton's like?"],
        ["Вот исто'рия, о кото'рой он сам не расска'жет.", "Here's a story he won't tell you himself."],
        ["У меня' была' гита'ра, кото'рую я о'чень люби'л.", "I had a guitar I loved very much."],
        ["Пото'м заболе'ла ма'ма, и я про'дал гита'ру.", "Then Mum fell ill and I sold the guitar."],
        ["А на мой день рожде'ния Анто'н пришёл с гита'рой.", "On my birthday Anton turned up with a guitar."],
        ["Он сказа'л: «Научи' меня' игра'ть».", "He said, “Teach me to play.”"],
        ["Э'то была' моя' гита'ра. На ней бы'ло моё и'мя.", "It was my guitar. It had my name on it."],
        ["Вот уже' три го'да гита'ра у меня'.", "I've had the guitar for three years now."],
        ["А у Анто'на всё нет вре'мени на пе'рвый уро'к.", "And Anton still hasn't found time for his first lesson."]
      ],
      "qs": [
        [
          "Что сде'лал Анто'н для Ми'ши?",
          "Он верну'л Ми'ше гита'ру, кото'рую тот про'дал.",
          ["Он купи'л Ми'ше но'вую гита'ру.", "Он научи'л Ми'шу игра'ть."]
        ],
        [
          "Ско'лько уро'ков бы'ло у Анто'на за три го'да?",
          "Ни одного'.",
          ["Оди'н.", "Три."]
        ],
        [
          "Почему' мо'жно сказа'ть, что Анто'н скро'мный?",
          "Он помо'г дру'гу и сам об э'том не говори'т.",
          ["Он всем рассказа'л, как помо'г Ми'ше.", "Он не зна'ет, чья э'то гита'ра."]
        ]
      ]
    },
    "change": {
      "word": "кото'рый",
      "en": "who, which",
      "forms": [
        ["кото'рый", "Вот друг, _ мне звони'л.", "Here's the friend who rang me.", "He made the call, so use the nominative."],
        ["кото'рого", "Вот друг, _ я жду.", "Here's the friend I'm waiting for.", "A male friend as a direct object takes the animate accusative."],
        ["кото'рому", "Вот друг, _ я звоню'.", "Here's the friend I'm ringing.", "Звони'ть takes the dative."],
        ["кото'рым", "Вот друг, с _ я е'ду.", "Here's the friend I'm travelling with.", "С takes the instrumental for company."],
        ["кото'ром", "Вот друг, о _ я говорю'.", "Here's the friend I'm talking about.", "О takes the prepositional."]
      ]
    }
  },
  {
    "ru": "Волгогра'д",
    "en": "Volgograd",
    "km": 11100,
    "level": 2,
    "art": "river",
    "topic": "Asking for help and giving advice",
    "words": [
      ["по'мощь", "help"],
      ["помо'чь", "to help (perfective)"],
      ["позва'ть", "to fetch, call someone over"],
      ["позвони'ть", "to make a phone call"],
      ["забы'ть", "to forget"],
      ["е'сли", "if"],
      ["бо'льно", "painful, it hurts"],
      ["дава'ть", "to give regularly"],
      ["принести'", "to bring"],
      ["сесть", "to sit down"],
      ["продолжа'ть", "to continue"],
      ["отдыха'ть, отдохну'ть", "to rest, to have a rest"],
      ["гро'мко", "loudly"],
      ["ти'хо", "quietly"],
      ["лу'чше", "better"],
      ["го'рло", "throat"]
    ],
    "note": {
      "title": "A favour or a habit?",
      "text": ["For one result, try the perfective imperative, as in принеси' воды'. For a habit or an activity, use the imperfective, as in говори' ти'хо. Add те for polite вы or a group.", "To ask someone to stop or avoid an action, usually use не with the imperfective. A warning about a possible slip often takes the perfective, as in не забу'дь."],
      "rows": [
        ["Да'йте мне воды', пожа'луйста.", "Please give me some water."],
        ["Не дава'йте коту' ко'фе.", "Don't give the cat coffee."],
        ["Позвони' мне, когда' прие'дешь.", "Ring me when you arrive."],
        ["Звони' мне по суббо'там.", "Ring me on Saturdays."],
        ["Не говори'те так гро'мко.", "Don't speak so loudly."],
        ["Не забу'дь забра'ть письмо'.", "Don't forget to collect the letter."]
      ]
    },
    "fills": [
      [
        "Ри'та, _ мне, пожа'луйста, принести' воды'.",
        "помоги'те",
        ["помога'ть", "помогла'"],
        "Rita, please help me bring some water.",
        "Помоги'те asks politely for one favour."
      ],
      [
        "Ри'та, продолжа'йте, пожа'луйста, _ мне по суббо'там.",
        "звони'ть",
        ["позвони'ть", "позвони'те"],
        "Rita, please keep ringing me on Saturdays.",
        "After продолжа'йте, use the imperfective infinitive for an activity that continues."
      ],
      [
        "Ми'ша, когда' прие'дешь в Волгогра'д, не _ мне позвони'ть, пожа'луйста.",
        "забу'дь",
        ["забы'ла", "забы'ли"],
        "Misha, when you get to Volgograd, please don't forget to ring me.",
        "Не забу'дь warns a friend about one thing they might forget."
      ],
      [
        "У меня' боли'т голова'. Не _ так гро'мко, пожа'луйста.",
        "говори'те",
        ["скажу'", "говори'л"],
        "I've got a headache. Please don't speak so loudly.",
        "To ask people to stop doing something, use the imperfective imperative."
      ],
      [
        "Бори'с, _ вот тут, у окна', пожа'луйста. Я позову' врача'.",
        "ся'дьте",
        ["сесть", "ся'ду"],
        "Boris, please sit down here by the window. I'll fetch the doctor.",
        "Ся'дьте politely asks someone to take a seat."
      ],
      [
        "Ми'ша, у Ри'ты боли'т го'рло. _ ей, пожа'луйста, воды'.",
        "Принеси'",
        ["Принесу'", "Принесла'"],
        "Misha, Rita has a sore throat. Please bring her some water.",
        "Принеси' asks one friend to bring something once."
      ],
      [
        "Кот о'чень лю'бит ры'бу, но не _ ему' ничего' со стола', пожа'луйста.",
        "дава'йте",
        ["дала'", "дади'м"],
        "The cat loves fish, but please don't give him anything from the table.",
        "For a standing rule, use the imperfective imperative."
      ],
      [
        "До по'езда два часа'. _ немно'го, пожа'луйста, а я заберу' письмо'.",
        "Отдохни'те",
        ["Отдохну'", "Отдохну'ли"],
        "We've got two hours before the train. Please have a little rest and I'll collect the letter.",
        "Отдохни'те suggests one spell of rest."
      ],
      [
        "Е'сли вам не лу'чше, _ врача', пожа'луйста.",
        "позови'те",
        ["позову'", "позвала'"],
        "If you're no better, please call the doctor over.",
        "Позови'те asks for one result, getting the doctor here."
      ],
      [
        "Когда' бу'дете на по'чте, не забу'дьте _ письмо' от Па'вла.",
        "забра'ть",
        ["забери'те", "заберу'"],
        "When you're at the post office, don't forget to collect Pavel's letter.",
        "Use the infinitive after не забу'дьте."
      ]
    ],
    "builds": [
      [
        "Как вам помо'чь?",
        "How can I help you?",
        ["как помочь вам", "вам как помочь", "помочь вам как", "вам помочь как", "помочь как вам"]
      ],
      [
        "Не говори'те так гро'мко",
        "Don't speak so loudly",
        ["так громко не говорите", "не говорите громко так", "громко так не говорите"]
      ],
      [
        "Позови'те врача', пожа'луйста",
        "Please fetch the doctor",
        ["пожалуйста позовите врача", "позовите пожалуйста врача", "врача позовите пожалуйста", "пожалуйста врача позовите", "врача пожалуйста позовите"]
      ],
      [
        "Не забу'дь позвони'ть ма'ме",
        "Don't forget to ring Mum",
        ["не забудь маме позвонить", "маме не забудь позвонить", "маме позвонить не забудь", "позвонить маме не забудь", "позвонить не забудь маме"]
      ],
      [
        "Принеси' ей немно'го воды'",
        "Bring her a little water",
        ["ей принеси немного воды", "принеси немного воды ей", "немного воды ей принеси", "немного воды принеси ей", "ей немного воды принеси"]
      ],
      [
        "Ся'дьте и немно'го отдохни'те",
        "Sit down and have a little rest",
        ["сядьте и отдохните немного"]
      ],
      [
        "Позвони' мне, когда' прие'дешь",
        "Ring me when you arrive",
        ["мне позвони когда приедешь", "когда приедешь позвони мне", "когда приедешь мне позвони"]
      ],
      [
        "Не забу'дьте письмо', кото'рое вам дала' Ри'та",
        "Don't forget the letter Rita gave you",
        ["не забудьте письмо которое рита вам дала", "не забудьте письмо которое рита дала вам", "не забудьте письмо которое дала вам рита", "не забудьте письмо которое дала рита вам", "не забудьте письмо которое вам рита дала", "письмо которое вам дала рита не забудьте", "письмо которое рита вам дала не забудьте", "письмо которое рита дала вам не забудьте", "письмо которое дала вам рита не забудьте", "письмо которое дала рита вам не забудьте", "письмо которое вам рита дала не забудьте"]
      ]
    ],
    "scene": {
      "who": "rita",
      "set": "Back from the post office in Volgograd, you have Pavel's letter in your book. Rita is looking after Misha, who's lost his voice. His sister is waiting for a call.",
      "goal": "Find out what Misha needs, make the call for him and keep the carriage quiet.",
      "turns": [
        {
          "say": ["Ми'ше бо'льно говори'ть. Как узна'ть, что ему' ну'жно?", "It hurts Misha to talk. How can we find out what he needs?"],
          "opts": [
            ["Ми'ша, скажи' ещё раз, то'лько гро'мко.", "Misha, say it again, only loudly.", "Ему' и ти'хо говори'ть бо'льно.", "Even speaking quietly hurts.", 0],
            ["Ми'ша, напиши', пожа'луйста, что тебе' ну'жно.", "Misha, please write down what you need.", "Вот, он уже' пи'шет. И о'чень краси'во.", "Look, he's writing already. Lovely handwriting too.", 1]
          ]
        },
        {
          "say": ["Он написа'л: «Воды', пожа'луйста. И позови'те врача'». Я принесу' во'ду. А вы?", "He's written, “Water, please. And fetch the doctor.” I'll bring the water. What about you?"],
          "opts": [
            ["Я позову' врача', кото'рый е'дет с на'ми.", "I'll fetch the doctor who's travelling with us.", "Спаси'бо. Он в тре'тьем ваго'не.", "Thanks. He's in the third carriage.", 1],
            ["Я то'же принесу' во'ду. Врача' не бу'дем звать.", "I'll bring water too. Let's leave the doctor out of it.", "У нас бу'дет мно'го воды' и ни одного' врача'.", "We'll have lots of water and no doctor.", 0]
          ]
        },
        {
          "say": ["Врач уже' у Ми'ши. А вот ещё два сло'ва: «Позвони' сестре'». Чьей сестре' вы позвони'те?", "The doctor's with Misha now. Here are two more words, “Ring my sister.” Whose sister will you ring?"],
          "opts": [
            ["Свое'й. Она' ждёт.", "Mine. She's waiting.", "А его' сестра' то'же ждёт. У нас её но'мер.", "His sister's waiting too. We've got her number.", 0],
            ["Сестре' Ми'ши. Да'йте мне её но'мер, пожа'луйста.", "Misha's sister. Please give me her number.", "Вот но'мер. Позвони'те из друго'го ваго'на.", "Here's the number. Call from another carriage.", 1]
          ]
        },
        {
          "say": ["Ну как? Что сказа'ла сестра'? Она' зна'ет, что врач уже' тут?", "How did it go? What did his sister say? Does she know the doctor's here?"],
          "opts": [
            ["Да. Она' сказа'ла: «Спаси'бо за по'мощь».", "Yes. She said, “Thanks for your help.”", "А Ми'ша написа'л: «Спаси'бо за во'ду».", "And Misha wrote, “Thanks for the water.”", 1],
            ["Нет, я жду, когда' Ми'ша сам ей позвони'т.", "No, I'm waiting for Misha to ring her himself.", "Но ему' же бо'льно говори'ть.", "But it hurts him to talk.", 0]
          ]
        },
        {
          "say": ["Ми'ше лу'чше. Он отдыха'ет. А в ваго'не так гро'мко говоря'т. Что им сказа'ть?", "Misha's feeling better. He's resting. People in the carriage are talking so loudly. What shall we say to them?"],
          "opts": [
            ["Говори'те гро'мче, Ми'ша отдыха'ет.", "Speak up, Misha's resting.", "Тогда' он ско'ро бу'дет отдыха'ть на вокза'ле.", "He'll be resting at the station soon, then.", 0],
            ["Не говори'те так гро'мко, пожа'луйста. Тут челове'к отдыха'ет.", "Please keep your voices down. Someone's resting here.", "Спаси'бо. Тепе'рь так ти'хо, что да'же кот молчи'т.", "Thank you. It's so quiet now even the cat's stopped talking.", 1]
          ]
        }
      ]
    },
    "letter": ["Е'сли тебе' бу'дет пло'хо, по'мни, что я ря'дом.", "If you feel unwell, remember I'm close by."],
    "letterWrong": ["If I feel unwell, I'll remember you're close by.", "If you feel unwell, remember to ring me first."],
    "read": {
      "title": "A note in the book",
      "lines": [
        ["В по'езде я открыва'ю кни'гу, а там два письма'.", "On the train I open the book and find two letters."],
        ["Одно' от Па'вла, а второ'е от Ми'ши.", "One's from Pavel and the other's from Misha."],
        ["«Са'ша, мне уже' лу'чше. Спаси'бо за по'мощь.", "“Sasha, I'm feeling better now. Thanks for helping."],
        ["Не забу'дь позвони'ть Ни'не. Она' звони'ла, пока' тебя' не' было.", "Don't forget to ring Nina. She called while you were out."],
        ["Я не мог говори'ть, и телефо'н взяла' Ри'та.", "I couldn't speak, so Rita took the call."],
        ["Ни'на проси'ла привезти' все пятна'дцать пи'сем в Петербу'рг на их с Па'влом сва'дьбу.", "Nina asked you to bring all fifteen letters to St Petersburg for her wedding to Pavel."],
        ["А Ри'та спроси'ла, кто бу'дет игра'ть на сва'дьбе.", "And Rita asked who'd be playing at the wedding."],
        ["Са'ша, когда' бу'дешь звони'ть, скажи', что го'рло у меня' боли'т.", "Sasha, when you ring, tell her I've got a sore throat."],
        ["А ру'ки не боля'т».", "But my hands are fine.”"]
      ],
      "qs": [
        [
          "Кто говори'л с Ни'ной по телефо'ну?",
          "Ри'та.",
          ["Ми'ша.", "Па'вел."]
        ],
        [
          "Что Ни'на хо'чет получи'ть в Петербу'рге?",
          "Все пи'сьма Па'вла.",
          ["То'лько письмо' из Волгогра'да.", "То'лько письмо' Ми'ши."]
        ],
        [
          "Почему' Ми'ша пи'шет, что ру'ки у него' не боля'т?",
          "Он мо'жет игра'ть на гита'ре на сва'дьбе.",
          ["Он не мо'жет игра'ть на гита'ре.", "Он хо'чет, что'бы вме'сто него' игра'ла Ри'та."]
        ]
      ]
    },
    "change": {
      "word": "позвони'ть",
      "en": "to ring someone",
      "forms": [
        ["позвони'", "Ми'ша, отдохни' и _ мне, когда' тебе' бу'дет лу'чше.", "Misha, have a rest and ring me when you feel better.", "Use the short imperative with a friend."],
        ["позвони'те", "Ри'та, бу'дьте добры', _ мне, когда' прие'дет врач.", "Rita, please ring me when the doctor arrives.", "Add те for a polite request."],
        ["позвоню'", "Я _ его' сестре', когда' узна'ю но'мер.", "I'll ring his sister when I find out the number.", "The ending ю marks the first person singular of this perfective future."],
        ["позвони'шь", "Ты _ мне, когда' полу'чишь письмо'?", "Will you ring me when you get the letter?", "The future with ты ends in шь."],
        ["позвони'м", "Мы _ Ни'не, когда' прие'дем в Петербу'рг.", "We'll ring Nina when we arrive in St Petersburg.", "The ending им goes with мы."]
      ]
    }
  },
{
  "ru": "Воро'неж",
  "en": "Voronezh",
  "km": 11800,
  "art": "river",
  "level": 3,
  "topic": "If things go to plan, and if only",
  "words": [["е'сли","if"],
    ["е'сли бы","if only, if (imagining)"],
    ["бы","would (with a past form)"],
    ["мечта'","dream, wish"],
    ["мечта'ть","to dream"],
    ["жела'ние","wish"],
    ["сбы'ться","to come true"],
    ["успе'ть","to have time, to make it"],
    ["опозда'ть","to be late"],
    ["оста'ться","to stay"],
    ["ря'дом","next to, close by"],
    ["проси'ть","to ask for"],
    ["ка'ждый","each, every"],
    ["да'же","even"],
    ["полюби'ть","to grow to love"],
    ["сно'ва","again"]],
  "note": {"title":"Two ways to say if","text":["For a real possibility tomorrow, use the future after е'сли. English usually uses the present there.","To imagine things, put бы in both halves and use past forms. The dream can be about right now."],"rows":[["Е'сли успе'ю, зайду'.","If I have time, I'll pop in."],
    ["Е'сли бу'дет дождь, оста'немся до'ма.","If it rains, we'll stay at home."],
    ["Е'сли бы я мог, я бы оста'лся.","If I could, I'd stay. (a man speaking)"],
    ["Е'сли бы мы жи'ли ря'дом…","If only we lived near each other…"],
    ["Мы бы пи'ли чай вме'сте.","We'd have tea together."]]},
  "fills": [["Е'сли мы _, зайдём на по'чту.","успе'ем",["успе'ю","успе'ть"],"If we have time, we'll pop into the post office.","Use the мы form успе'ем for a real possibility."],
    ["Е'сли по'езд _, я позвоню'.","опозда'ет",["опозда'ешь","опозда'ть"],"If the train is late, I'll ring.","The train takes the same form as он."],
    ["Е'сли ты _ до'ма, я приду'.","оста'нешься",["оста'нусь","оста'ться"],"If you stay at home, I'll come round.","Look for шь before ся with ты."],
    ["Е'сли бы Па'вел _ а'дрес, он бы написа'л.","знал",["зна'ет","знать"],"If Pavel knew the address, he'd write.","Е'сли бы needs a past form here."],
    ["Е'сли бы Ни'на была' здесь, мы бы _ чай вме'сте.","пи'ли",["пьём","пить"],"If Nina were here, we'd have tea together.","The second half needs a plural past form for мы."],
    ["Е'сли бы у нас _ вре'мя, мы бы оста'лись.","бы'ло",["был","была'"],"If we had time, we'd stay.","Вре'мя is neuter, so use бы'ло."],
    ["Я мечта'ю о _ у мо'ря.","до'ме",["дом","до'мом"],"I dream of a house by the sea.","Мечта'ть о takes the prepositional."],
    ["А е'сли моя' мечта' _?","сбу'дется",["сбу'дутся","сбы'ться"],"What if my dream comes true?","One dream takes the singular future."]],
  "builds": [["О чём ты мечта'ешь?","What do you dream about?",["ты о чём мечтаешь","о чём мечтаешь ты","ты мечтаешь о чём","мечтаешь ты о чём"]],
    ["А е'сли опозда'ем?","What if we're late?",[]],
    ["Е'сли успе'ю, позвоню'","If I have time, I'll ring",["позвоню если успею"]],
    ["Мы бы оста'лись","We'd stay",["мы остались бы","остались бы мы"]],
    ["Е'сли бы ты зна'ла…","If only you knew… (to a woman)",["если бы знала ты"]],
    ["А е'сли мечта' сбу'дется?","What if the dream comes true?",["а если сбудется мечта"]],
    ["Е'сли бу'дет дождь, оста'немся до'ма","If it rains, we'll stay at home",["если дождь будет останемся дома","если будет дождь дома останемся","если дождь будет дома останемся","останемся дома если будет дождь","останемся дома если дождь будет","дома останемся если будет дождь","дома останемся если дождь будет"]]],
  "scene": {"who":"rita","set":"Ten envelopes in your bag. Rita is at the carriage door with a watch in one hand and your empty tea glass in the other.","goal":"Find time for letter eleven and get back to the train.","turns":[{"say":["До по'езда со'рок мину'т. Куда' вы?","Forty minutes till we leave. Where are you off to?"],"opts":[["На по'чту за письмо'м.","To the post office to collect a letter.","Тогда' пря'мо и напра'во.","Straight on and right, then.",1],
    ["За ча'ем в Москву'.","To Moscow for tea.","У меня' чай бли'же.","My tea's nearer.",0]]},
    {"say":["А е'сли вы опозда'ете?","What if you're late?"],"opts":[["По'езд меня' подождёт.","The train will wait for me.","Я бы подождала'. А по'езд не бу'дет.","I'd wait. The train won't.",0],
    ["Е'сли не успе'ю, позвоню'.","If I run out of time, I'll ring.","Вот мой но'мер.","Here's my number.",1]]},
    {"who":"vera","say":["Вам письмо' до востре'бования? Па'спорт, пожа'луйста.","Collecting a letter? Passport, please."],"opts":[["Вот па'спорт.","Here's my passport.","А вот и ва'ше письмо'.","And here's your letter.",1],
    ["Вот биле'т на по'езд.","Here's my train ticket.","Я бы то'же пое'хала. А па'спорт где?","I'd love to go too. Where's your passport?",0]]},
    {"say":["Ну вот, успе'ли. Ско'лько пи'сем тепе'рь?","There, you made it. How many letters now?"],"opts":[["Де'сять.","Ten.","Де'сять бы'ло ещё у'тром.","You had ten this morning.",0],
    ["Оди'ннадцать. А чай ещё есть?","Eleven. Is there any tea left?","Е'сли бы вы зна'ли, ско'лько у меня' ча'я…","If only you knew how much tea I've got…",1]]}]},
  "letter": ["Е'сли бы ты была' ря'дом, я бы да'же полюби'л дождь.","If you were here beside me, I'd even grow to like the rain."],
  "letterWrong": ["If you were here beside me, we'd even go out in the rain.","If you liked the rain, I'd stay here with you."],
  "read": {"title":"A wish by the window","lines":[["У ка'ждого в ваго'не есть мечта'.","Everyone in the carriage has a dream."],
    ["Тиму'р мечта'ет о до'ме у мо'ря.","Timur dreams of a house by the sea."],
    ["Ми'ша хо'чет жить в по'езде.","Misha wants to live on a train."],
    ["Ри'та говори'т, что уже' живёт в по'езде.","Rita says she already lives on a train."],
    ["Её мечта' про'ще.","Her dream is simpler."],
    ["«Е'сли бы хоть оди'н день мне не говори'ли про чай…»","“If only I could go one day without anyone mentioning tea…”"],
    ["Мы с Тиму'ром идём в ваго'н-рестора'н.","Timur and I go to the dining car."],
    ["Берём два ко'фе.","We get two coffees."],
    ["А у окна' сиди'т Ри'та и пьёт чай.","And there's Rita by the window, drinking tea."]],"qs":[["Кто мечта'ет жить так, как уже' живёт Ри'та?","Ми'ша",["Тиму'р","Ри'та"]],
    ["Где Тиму'р хоте'л бы жить?","У мо'ря",["В по'езде","На вокза'ле"]],
    ["Почему' мы не про'сим у Ри'ты чай?","Мы по'мним о её жела'нии.",["У неё нет ча'я.","Она' уже' до'ма."]],
    ["Что мы ви'дим в ваго'не-рестора'не?","Ри'та и сама' пьёт чай.",["Ри'та пьёт ко'фе с Тиму'ром.","Ри'та про'сит у нас чай."]]]},
  "change": {"word":"мечта'","en":"dream","forms":[["мечта'","У меня' есть одна' _.","I have one dream.","The dream is the subject."],
    ["мечты'","У него' нет тако'й _.","He has no such dream.","Нет puts the missing thing in the genitive."],
    ["мечту'","Я зна'ю твою' _.","I know what your dream is.","The dream is the direct object."],
    ["мечте'","Мы говори'м о твое'й _.","We're talking about your dream.","О takes the prepositional."]]}
},
{
  "ru": "Яросла'вль",
  "en": "Yaroslavl",
  "km": 12600,
  "art": "church",
  "level": 3,
  "topic": "Plans at work and what you want people to do",
  "words": [["что'бы","so that, in order to"],
    ["план","plan"],
    ["рабо'та","work, job"],
    ["нача'ть","to start"],
    ["зако'нчить","to finish"],
    ["переры'в","break"],
    ["выходно'й","day off"],
    ["петь","to sing"],
    ["игра'ть","to play"],
    ["договори'ться","to agree, to arrange"],
    ["помо'чь","to help"],
    ["встре'тить","to meet on arrival"],
    ["забы'ть","to forget"],
    ["записа'ть","to write down"],
    ["сыгра'ть","to play a piece of music"],
    ["пе'сня","song"]],
  "note": {"title":"One person or two?","text":["If you do both things, use что'бы and an infinitive to say why. Put a comma between the two parts.","When you want someone else to do something, give them a past form after что'бы. You can still be talking about tomorrow."],"rows":[["Я пришёл, что'бы помо'чь.","I came to help."],
    ["Я хочу' помо'чь.","I want to help."],
    ["Я хочу', что'бы ты помо'г.","I want you to help. (to a man)"],
    ["Я хочу', что'бы ты помогла'.","I want you to help. (to a woman)"],
    ["Мы хоти'м, что'бы вы пришли'.","We want you to come."]]},
  "fills": [["Я зайду' на по'чту, что'бы _ письмо'.","получи'ть",["получу'","получа'ю"],"I'll pop into the post office to collect a letter.","One person does both things, so use the infinitive."],
    ["Мы записа'ли а'дрес, что'бы не _ его'.","забы'ть",["забу'дем","забыва'ем"],"We wrote down the address so we wouldn't forget it.","Put не just before the infinitive."],
    ["Ми'ша, я хочу', что'бы ты _ пе'сню.","сыгра'л",["сыгра'ешь","сыгра'ть"],"Misha, I want you to play a song.","The past form agrees with Misha."],
    ["Я хочу', что'бы А'ня _ нас на вокза'ле.","встре'тила",["встре'тит","встре'тить"],"I want Anya to meet us at the station.","А'ня needs the ending ла after что'бы."],
    ["Па'вел про'сит, что'бы мы _ ему'.","помогли'",["помо'жем","помо'чь"],"Pavel is asking us to help him.","Use a plural past form for мы after что'бы."],
    ["Мы договори'лись _ рабо'ту в де'вять.","нача'ть",["начнём","на'чали"],"We agreed to start work at nine.","An infinitive says what you agreed to do."],
    ["Мне ну'жно зако'нчить рабо'ту до _.","переры'ва",["переры'в","переры'вом"],"I need to finish work before the break.","До takes the genitive."],
    ["Что'бы мы _ на по'езд, Ри'та вы'звала такси'.","успе'ли",["успе'ем","успе'ть"],"Rita called a taxi so we could catch the train.","Rita called, but we're catching the train. Give мы its own past form."]],
  "builds": [["Како'й у нас план?","What's our plan?",["какой план у нас","у нас какой план","у нас план какой","план у нас какой","план какой у нас"]],
    ["Когда' начнём рабо'ту?","When shall we start work?",["когда работу начнём","работу когда начнём","работу начнём когда","начнём работу когда"]],
    ["Я приду', что'бы помо'чь","I'll come to help",["приду я чтобы помочь","чтобы помочь я приду","чтобы помочь приду я"]],
    ["Запиши', что'бы не забы'ть","Write it down so you don't forget",["чтобы не забыть запиши"]],
    ["Хочу', что'бы ты оста'лся","I want you to stay (to a man)",["хочу чтобы остался ты"]],
    ["Мы договори'лись встре'титься","We agreed to meet",["договорились мы встретиться","встретиться мы договорились","мы встретиться договорились","договорились встретиться мы"]],
    ["А кто хо'чет, что'бы мы уе'хали?","And who wants us to leave?",["а кто хочет чтобы уехали мы"]]],
  "scene": {"who":"misha","set":"Misha has a guitar case and a plan for the wedding. Anya is on the phone. The post office closes for lunch at one.","goal":"Collect the twelfth letter before lunch and arrange a rehearsal for two.","turns":[{"say":["У меня' выходно'й. Хо'чешь, я сыгра'ю для тебя'?","It's my day off. Shall I play something for you?"],"opts":[["Да, дава'й до двух.","Yes, let's play till two.","А как же по'чта? В час переры'в.","What about the post office? Lunch is at one.",0],
    ["Хочу', но снача'ла мне ну'жно на по'чту.","Yes, but I need to go to the post office first.","Тогда' я с тобо'й.","I'll come with you, then.",1]]},
    {"who":"vera","say":["Вы за письмо'м? До переры'ва пять мину'т.","Here for a letter? Five minutes till lunch."],"opts":[["Да, вот мой па'спорт.","Yes, here's my passport.","Успе'ли. Вот письмо' но'мер двена'дцать.","Just in time. Here's letter number twelve.",1],
    ["Нет, мы пришли', что'бы сыгра'ть вам пе'сню.","No, we've come to play you a song.","Е'сли коро'ткую, то мо'жно. А письмо'?","A short one would be fine. What about the letter?",0]]},
    {"who":"anya","say":["Ба'бушка лю'бит э'ту пе'сню. Кто её сыгра'ет?","Gran loves this song. Who'll play it?"],"opts":[["Кот. Он как раз не рабо'тает.","The cat. He's off work just now.","Он и вчера' не рабо'тал.","He was off yesterday too.",0],
    ["Я хочу', что'бы Ми'ша её сыгра'л.","I'd like Misha to play it.","Тогда' я бу'ду петь.","Then I'll sing.",1]]},
    {"say":["Во ско'лько начнём? В два, как хоте'ла А'ня?","When shall we start? At two, as Anya wanted?"],"opts":[["Да, в два. Я запишу', что'бы не забы'ть.","Yes, at two. I'll write it down so I don't forget.","Договори'лись. То'лько не на письме'.","Agreed. Just don't write on the letter.",1],
    ["В час. У нас же переры'в.","At one. We've got a break then.","Переры'в у Ве'ры Ива'новны. А'ня про'сит в два.","Vera Ivanovna's the one on a break. Anya wants to start at two.",0]]}]},
  "letter": ["Хочу', что'бы у нас с тобо'й был выходно'й в оди'н и тот же день.","I want us to have the same day off."],
  "letterWrong": ["I want you to have a day off too.","I want us to work on the same day."],
  "read": {"title":"Anya's plan for two o'clock","lines":[["В два часа' я звоню' Ми'ше.","At two I ring Misha."],
    ["Мы договори'лись, что он бу'дет игра'ть, а я бу'ду петь.","We've agreed he'll play and I'll sing."],
    ["Я прошу' его' нача'ть.","I ask him to start."],
    ["Он игра'ет, но я не пою'.","He plays, but I don't sing."],
    ["За две'рью на ку'хне поёт ба'бушка.","Gran's singing behind the kitchen door."],
    ["Я выхожу' на у'лицу, что'бы спеть там без ба'бушки.","I go outside so I can sing without Gran."],
    ["Ба'бушка выхо'дит за мной.","Gran follows me out."],
    ["«А'ня, попроси' его' сыгра'ть ещё раз. Я забы'ла слова'».","“Anya, ask him to play it again. I've forgotten the words.”"],
    ["А я так и не спе'ла.","And I never did get to sing."]],"qs":[["Кто по пла'ну до'лжен был петь?","А'ня",["Ба'бушка","Ми'ша"]],
    ["Что де'лает ба'бушка, пока' Ми'ша игра'ет?","Поёт на ку'хне",["Звони'т Ми'ше","Чита'ет письмо'"]],
    ["Что А'ня хоте'ла сде'лать на у'лице?","Спеть без ба'бушки",["Встре'тить Ми'шу","Найти' телефо'н"]],
    ["Заче'м ба'бушка про'сит сыгра'ть ещё раз?","Она' хо'чет спеть сно'ва.",["Она' хо'чет, что'бы Ми'ша сыгра'л другу'ю пе'сню.","Она' не хо'чет, что'бы он игра'л э'ту пе'сню."]]]},
  "change": {"word":"помо'чь","en":"to help","forms":[["помо'чь","Я приду', что'бы _ тебе'.","I'll come to help you.","The same person does both things."],
    ["помогу'","Е'сли успе'ю, я _ тебе'.","If I have time, I'll help you.","Я takes the future ending у."],
    ["помо'жешь","Ты _ мне по'сле рабо'ты?","Will you help me after work?","Ты takes ешь and г changes to ж."],
    ["помогла'","Хочу', что'бы Ни'на _ нам.","I want Nina to help us.","The past form agrees with Nina."],
    ["помогли'","Он хо'чет, что'бы мы _ ему'.","He wants us to help him.","Мы takes a plural past form."]]}
},
{
  "ru": "Вели'кий Но'вгород",
  "en": "Veliky Novgorod",
  "km": 13400,
  "art": "kremlin",
  "level": 3,
  "topic": "Passing on news and questions",
  "words": [["но'вость","piece of news"],
    ["вопро'с","question"],
    ["спроси'ть","to ask a question"],
    ["ли","whether"],
    ["мне'ние","opinion"],
    ["отве'тить","to reply"],
    ["узна'ть","to find out, to recognise"],
    ["слы'шать","to hear"],
    ["чуть не","almost"],
    ["ка'жется","it seems"],
    ["пра'вда","truth, really"],
    ["ошиба'ться","to be mistaken"],
    ["ве'рить","to believe"],
    ["сва'дьба","wedding"],
    ["гость","guest"],
    ["пригласи'ть","to invite"]],
  "note": {"title":"Did he say it or ask it?","text":["Use что to pass on a statement. If the speaker said “I'm working”, you can keep the present in Russian when you report it.","For a yes or no question, put ли just after the word in question. If there's already a question word like где, keep it and leave out ли."],"rows":[["Он сказа'л, что рабо'тает.","He said he was working."],
    ["Он спроси'л, рабо'таю ли я.","He asked if I was working."],
    ["Он спроси'л, я ли э'то.","He asked if it was me."],
    ["Он спроси'л, где я рабо'таю.","He asked where I worked."],
    ["Интере'сно, пра'вда ли э'то.","I wonder if it's true."],
    ["А како'е у вас мне'ние?","And what do you think?"]]},
  "fills": [["А'ня сказа'ла, _ сва'дьба бу'дет в суббо'ту.","что",["ли","кото'рый"],"Anya said the wedding would be on Saturday.","Что introduces the news she gave us."],
    ["Ми'ша спроси'л, прие'дет _ Па'вел.","ли",["что'бы","е'сли"],"Misha asked whether Pavel would come.","Прие'дет is what Misha wants to check. Put ли straight after it."],
    ["Я не зна'ю, пра'вда _ э'то.","ли",["что'бы","кото'рую"],"I don't know whether it's true.","Here the question is about пра'вда."],
    ["Па'вел спроси'л, где мы _.","живём",["живёт","жить"],"Pavel asked where we lived.","Где stays in place and the verb agrees with мы."],
    ["Ри'та отве'тила, что не _ э'той но'вости.","слы'шала",["слы'шал","слы'шать"],"Rita replied that she hadn't heard the news.","The past form still refers to Rita."],
    ["Мне ка'жется, что вы _.","ошиба'етесь",["ошиба'юсь","ошиба'ться"],"I think you're mistaken.","Match the verb to вы, even when you're talking to one person."],
    ["Я ве'рю _, но хочу' спроси'ть Па'вла.","А'не",["А'ню","А'ней"],"I believe Anya, but I want to ask Pavel.","Ве'рить takes the dative for the person you believe."],
    ["Он спроси'л, кого' мы пригласи'ли на _.","сва'дьбу",["сва'дьбой","сва'дьба"],"He asked who we'd invited to the wedding.","An invitation is to an event, so use на with the accusative."]],
  "builds": [["Каки'е но'вости?","What's the news?",["новости какие"]],
    ["Э'то пра'вда и'ли нет?","Is it true or not?",["правда это или нет"]],
    ["Мне ка'жется, что э'то пра'вда","I think it's true",["кажется мне что это правда","мне кажется что правда это","кажется мне что правда это"]],
    ["Он сказа'л, что придёт","He said he'd come",["сказал он что придёт"]],
    ["Интере'сно, бу'дет ли дождь","I wonder if it'll rain",["будет ли дождь интересно"]],
    ["Она' спроси'ла, где сва'дьба","She asked where the wedding was",["спросила она где свадьба","она спросила свадьба где","спросила она свадьба где"]],
    ["Не зна'ю, пригласи'ли ли меня'","I don't know whether I've been invited",["пригласили ли меня не знаю"]],
    ["Я ду'маю, что он не ошиба'ется","I don't think he's mistaken",["думаю я что он не ошибается","я думаю что не ошибается он","думаю я что не ошибается он"]]],
  "scene": {"who":"timur","set":"At the post office Timur reads a message over your shoulder. By the time you reach the counter he has news for the whole carriage.","goal":"Collect letter thirteen and check what Anya actually said before Timur tells anyone.","turns":[{"say":["А'ня пи'шет: «Бу'дет ли на сва'дьбе кот?» Так его' то'же пригласи'ли?","Anya writes, “Will the cat be at the wedding?” So they've invited him too?"],"opts":[["Да, она' сказа'ла, что он придёт.","Yes, she said he'd come.","А почему' тогда' она' спра'шивает?","Why is she asking, then?",0],
    ["Она' то'лько спроси'ла, бу'дет ли он там.","She only asked if he'd be there.","А я уже' хоте'л ему' сказа'ть.","And I was about to tell him.",1]]},
    {"who":"vera","say":["Са'ша, вот ваш па'спорт и трина'дцатое письмо'. А что за но'вость?","Sasha, here's your passport and letter thirteen. What's the news?"],"opts":[["Спаси'бо. Мы пока' не зна'ем, пригласи'ли ли кота'.","Thanks. We don't know yet whether the cat's been invited.","Спроси'те у Ни'ны.","Ask Nina.",1],
    ["У нас уже' все пятна'дцать пи'сем.","We've got all fifteen letters now.","Тогда' у меня' для вас плоха'я но'вость. Э'то трина'дцатое.","Then I've got bad news for you. This is the thirteenth.",0]]},
    {"who":"nina","say":["Алло', Са'ша? У меня' к вам вопро'с. Кот ест ры'бу?","Hello, Sasha? I've got a question for you. Does the cat eat fish?"],"opts":[["Да. А вы его' пригласи'ли?","Yes. Have you invited him?","Коне'чно. Я для него' ры'бу купи'ла.","Of course. I've bought some fish for him.",1],
    ["Нет, он пьёт то'лько ко'фе.","No, he only drinks coffee.","А кто вчера' съел всю ры'бу? Ри'та мне звони'ла.","Then who ate all the fish yesterday? Rita rang me.",0]]},
    {"say":["Ну что она' сказа'ла? Мо'жно уже' сказа'ть коту'?","Well, what did she say? Can I tell the cat now?"],"opts":[["Да, она' сказа'ла, что купи'ла ему' ры'бу.","Yes, she said she'd bought him some fish.","Он слы'шал. Смотри', уже' сиди'т на чемода'не.","He heard. Look, he's already sitting on the suitcase.",1],
    ["Она' спроси'ла, пьёшь ли ты ко'фе.","She asked whether you drink coffee.","Я слы'шал про ры'бу. Про ко'фе то'лько ты говори'шь.","I heard something about fish. You're the only one talking about coffee.",0]]}]},
  "letter": ["Вчера' меня' спроси'ли, где мой дом. Я чуть не отве'тил: «Ря'дом с тобо'й».","Yesterday someone asked where my home was. I nearly said, “Beside you.”"],
  "letterWrong": ["Yesterday someone asked where you lived. I nearly said, “With me.”","Yesterday someone asked where my home was. I said, “Near the sea.”"],
  "read": {"title":"News from the next carriage","lines":[["У'тром Тиму'р спроси'л Ми'шу, бу'дет ли на сва'дьбе му'зыка.","In the morning Timur asked Misha if there'd be music at the wedding."],
    ["Ми'ша отве'тил, что возьмёт гита'ру.","Misha said he'd bring his guitar."],
    ["За обе'дом я слы'шу, как Тиму'р говори'т Ри'те про конце'рт.","At lunch I hear Timur telling Rita about a concert."],
    ["Ри'та спра'шивает, ско'лько сто'ят биле'ты.","Rita asks how much tickets cost."],
    ["Тиму'р не зна'ет и идёт к Ми'ше.","Timur doesn't know and goes to find Misha."],
    ["Ми'ша о'чень хо'чет узна'ть, кто бу'дет игра'ть.","Misha is keen to find out who'll be playing."],
    ["Тиму'р отвеча'ет: «Ты».","Timur replies, “You.”"],
    ["«А мне мо'жно про'сто прийти' на сва'дьбу?»","“Could I just come to the wedding?”"],
    ["Ве'чером у Ми'ши на ме'сте лежи'т биле'т.","That evening there's a ticket on Misha's seat."],
    ["На нём Ри'та написа'ла: «Гость. Мо'жно не рабо'тать».","Rita's written on it, “Guest. No need to work.”"]],"qs":[["Что Ми'ша отве'тил Тиму'ру у'тром?","Он возьмёт гита'ру.",["Он ку'пит биле'ты.","Он бу'дет петь с Ри'той."]],
    ["Почему' Тиму'р пошёл к Ми'ше?","Он хоте'л узна'ть, ско'лько сто'ят биле'ты.",["Он забы'л гита'ру.","Он хоте'л пригласи'ть Ри'ту."]],
    ["Как мы понима'ем, что Ми'ша не знал о своём конце'рте?","Он спроси'л, кто бу'дет игра'ть.",["Он сам купи'л всем биле'ты.","Он не пришёл на сва'дьбу."]],
    ["Что Ри'та хоте'ла сказа'ть Ми'ше?","Е'сли он не хо'чет игра'ть, мо'жно про'сто быть го'стем.",["Он до'лжен купи'ть биле'т.","Ему' нельзя' идти' на сва'дьбу."]]]},
  "change": {"word":"спроси'ть","en":"to ask","forms":[["спроси'ть","Хочу' _ у Ни'ны, кто придёт.","I want to ask Nina who's coming.","Хочу' takes an infinitive when I'm doing the asking."],
    ["спрошу'","Я _ у неё за'втра ве'чером.","I'll ask her tomorrow evening.","With я, с changes to ш."],
    ["спро'сишь","Ты _ у него', где гита'ра?","Will you ask him where the guitar is?","The stress moves back for ты."],
    ["спроси'л","Па'вел _, где мы.","Pavel asked where we were.","Pavel takes the masculine past form."],
    ["спроси'ли","Мы _, бу'дет ли му'зыка.","We asked whether there'd be music.","Мы takes the plural past form."]]}
},
{
  "ru": "Петрозаво'дск",
  "en": "Petrozavodsk",
  "km": 14000,
  "art": "firs",
  "level": 3,
  "topic": "By the lake, two actions in one sentence",
  "words": [["о'зеро","lake"],
    ["бе'рег","shore"],
    ["ве'тер","wind"],
    ["волна'","wave"],
    ["гроза'","thunderstorm"],
    ["ти'хо","quiet, quietly"],
    ["пожени'ться","to get married (as a couple)"],
    ["волнова'ться","to be nervous, to worry"],
    ["успоко'иться","to calm down"],
    ["го'лос","voice"],
    ["улыбну'ться","to smile"],
    ["чита'я","while reading"],
    ["прочита'в","having read"],
    ["услы'шав","on hearing"],
    ["напи'санный","written"],
    ["вслух","aloud"]],
  "note": {"title":"While you read or once you've finished?","text":["Чита'я means you're still reading. Прочита'в means you've finished. The same person must do both things, and a comma separates the extra action.","For now, just recognise participles. Their endings match the noun, and the instrumental can tell you who did the action."],"rows":[["Чита'я, он улыба'лся.","He smiled as he read."],
    ["Прочита'в письмо', он позвони'л.","Once he'd read the letter, he rang."],
    ["Услы'шав её го'лос, он успоко'ился.","Hearing her voice, he calmed down."],
    ["кни'га, напи'санная Ни'ной","a book written by Nina"],
    ["письмо', напи'санное Па'влом","a letter written by Pavel"],
    ["пе'сня, люби'мая все'ми","a song loved by everyone"]]},
  "fills": [["_ письмо', Ни'на улыба'лась.","Чита'я",["Чита'ет","Чита'ть"],"Nina smiled as she read the letter.","The smile comes during the reading."],
    ["_ письмо' до конца', Па'вел закры'л кни'гу.","Прочита'в",["Прочита'ть","Прочита'ет"],"After reading the letter to the end, Pavel closed the book.","The reading is complete before the book closes."],
    ["_ го'лос Ни'ны, я сра'зу успоко'юсь.","Услы'шав",["Услы'шишь","Услы'шать"],"I'll calm down as soon as I hear Nina's voice.","Услы'шав can come before a future action too."],
    ["Прочита'в письмо', _ позвони'ла Па'влу.","Ни'на",["Ни'не","Ни'ну"],"After reading the letter, Nina rang Pavel.","The person who read it must also make the call."],
    ["Чита'я письмо' вслух, мы _ о до'ме.","ду'мали",["ду'мал","ду'мать"],"As we read the letter aloud, we thought of home.","Чита'я stays the same. The main verb agrees with мы."],
    ["Мы стоя'ли на _ и смотре'ли на во'лны.","берегу'",["бе'регом","бе'рега"],"We stood on the shore watching the waves.","For a location, learn на берегу' as a pair."],
    ["По'сле _ на о'зере ста'ло ти'хо.","грозы'",["грозу'","грозо'й"],"After the storm the lake fell quiet.","По'сле needs the genitive."],
    ["В письме', напи'санном _, бы'ло всего' три сло'ва.","Па'влом",["Па'вел","Па'вла"],"There were just three words in the letter Pavel wrote.","Па'влом tells you who wrote it."],
    ["Услы'шав пе'сню, кото'рую лю'бит Ни'на, Па'вел _.","улыбну'лся",["улыбну'лась","улыбну'ться"],"Hearing the song Nina loves, Pavel smiled.","Look past the song to find the subject, Pavel."]],
  "builds": [["На о'зере ти'хо","It's quiet on the lake",["тихо на озере"]],
    ["А е'сли бу'дет гроза'?","What if there's a thunderstorm?",["а если гроза будет"]],
    ["Чита'я, она' улыба'лась","She smiled as she read",["читая улыбалась она","она читая улыбалась","она улыбалась читая","улыбалась она читая"]],
    ["Прочита'в письмо', позвони'","Ring once you've read the letter",["позвони прочитав письмо","письмо прочитав позвони","позвони письмо прочитав"]],
    ["Услы'шав пе'сню, он улыбну'лся","He smiled on hearing the song",["услышав песню улыбнулся он","он услышав песню улыбнулся","он улыбнулся услышав песню","улыбнулся он услышав песню","песню услышав он улыбнулся","он песню услышав улыбнулся","песню услышав улыбнулся он","он улыбнулся песню услышав"]],
    ["Я волну'юсь, когда' ты молчи'шь","I get worried when you're quiet",["я волнуюсь когда молчишь ты","когда ты молчишь я волнуюсь","когда ты молчишь волнуюсь я","когда молчишь ты я волнуюсь","я когда ты молчишь волнуюсь","волнуюсь я когда ты молчишь","волнуюсь я когда молчишь ты","когда молчишь ты волнуюсь я","я когда молчишь ты волнуюсь"]],
    ["Скажи', е'сли хо'чешь, что'бы я оста'лся","Tell me if you want me to stay (a man speaking)",["если хочешь чтобы я остался скажи","скажи если хочешь чтобы остался я","если хочешь чтобы остался я скажи"]]],
  "scene": {"who":"anya","set":"You collect letter fourteen at the post office and walk down to the lake. Anya rings. Pavel has written a speech for tomorrow and now won't say a word.","goal":"Find out why Pavel has gone quiet and give him a way to practise.","turns":[{"say":["Он написа'л, что хо'чет сказа'ть ба'бушке, а тепе'рь молчи'т. Что де'лать?","He wrote down what he wants to say to Gran and now he won't speak. What shall we do?"],"opts":[["Спроси' его', волну'ется ли он.","Ask him if he's nervous.","Говори'т, что нет. А са'хар в чай уже' три ра'за положи'л.","He says he isn't. But he's put sugar in his tea three times.",1],
    ["Скажи' ему', что сва'дьба была' вчера'.","Tell him the wedding was yesterday.","Тогда' и я начну' волнова'ться.","Then I'll start worrying too.",0]]},
    {"who":"pavel","say":["Са'ша, вы у о'зера? Что э'то я слы'шу? Ве'тер?","Sasha, are you by the lake? What's that I can hear? The wind?"],"opts":[["Нет, э'то кот игра'ет на гита'ре.","No, that's the cat playing the guitar.","А мо'жно попроси'ть его' сде'лать переры'в?","Could you ask him to take a break?",0],
    ["Ве'тер. Я сейча'с зайду' в кафе'.","The wind. I'll go into a café now.","Спаси'бо. Я хочу', что'бы вы меня' услы'шали.","Thank you. I want you to hear me.",1]]},
    {"who":"pavel","say":["Когда' я чита'ю э'то про себя', всё хорошо'. А вслух…","When I read it to myself, it's fine. But aloud…"],"opts":[["Прочита'йте мне. Я бу'ду молча'ть.","Read it to me. I'll keep quiet.","«Ни'на…» Вот. Да'льше не могу'.","“Nina…” There. I can't get any further.",1],
    ["Тогда' я прочита'ю. Где ваш текст?","Then I'll read it. Where's your text?","Здесь, у меня'. А вы у о'зера.","Here with me. And you're by the lake.",0]]},
    {"who":"pavel","say":["А е'сли я всё забу'ду? Да'же то, что написа'л?","What if I forget everything? Even what I wrote?"],"opts":[["Вы уже' забы'ли, как её зову'т.","You've already forgotten her name.","А что я то'лько что сказа'л?","What did I just say?",0],
    ["Скажи'те «Ни'на». Она' отве'тит.","Say “Nina”. She'll answer.","А я уви'жу, как она' улыбнётся. И успоко'юсь.","And I'll see her smile. Then I'll be all right.",1]]},
    {"say":["Ну как? Он уже' говори'т?","Well? Is he speaking yet?"],"opts":[["Да. А чай тепе'рь сде'лай ты.","Yes. You make the tea this time.","Уже' сде'лала. С лимо'ном.","Already done. With lemon.",1],
    ["Нет, мы с ним не говори'ли.","No, we didn't speak.","А я слы'шала, как он сказа'л «Ни'на».","But I heard him say “Nina”.",0]]}]},
  "letter": ["А что, е'сли нам пожени'ться? Я бы ка'ждое у'тро де'лал тебе' чай.","What if we got married? I'd make you tea every morning."],
  "letterWrong": ["What if we got married? You could make me tea every morning.","What if we got married? We could have tea together every evening."],
  "read": {"title":"A message from Nina after the storm","lines":[["Са'ша, у нас то'же была' гроза'.","Sasha, we had a storm too."],
    ["Я сиде'ла у окна' и ду'мала, что бу'дет, е'сли за'втра я не смогу' сказа'ть ни сло'ва.","I sat by the window wondering what would happen if I couldn't say a word tomorrow."],
    ["Услы'шав, как Па'вел на ку'хне сказа'л «Ни'на», я вста'ла.","When I heard Pavel say “Nina” in the kitchen, I got up."],
    ["А'ня ти'хо закры'ла пе'редо мной дверь.","Anya quietly shut the door in front of me."],
    ["«Ба'бушка, он не тебе'. Он по телефо'ну».","“Gran, he's not talking to you. He's on the phone.”"],
    ["Я сно'ва се'ла у окна'.","I sat down by the window again."],
    ["Че'рез мину'ту Па'вел сам откры'л дверь.","A minute later Pavel opened the door himself."],
    ["Па'вел сказа'л «Ни'на» и замолча'л.","“Nina,” said Pavel, and fell silent."],
    ["Я отве'тила: «Да».","“Yes,” I answered."],
    ["И тут мы о'ба успоко'ились.","And then we both felt calmer."]],"qs":[["О чём ду'мала Ни'на у окна'?","Она' волнова'лась, что за'втра не смо'жет говори'ть.",["Она' хоте'ла уе'хать до грозы'.","Она' забы'ла, когда' сва'дьба."]],
    ["Почему' А'ня закры'ла дверь?","Па'вел ещё говори'л по телефо'ну.",["Ни'на спала'.","Па'вел уже' ушёл."]],
    ["Как Ни'на поняла', что тепе'рь Па'вел говори'т с ней?","Он откры'л дверь и сказа'л её и'мя.",["Он позвони'л ей из кафе'.","А'ня прочита'ла ей письмо'."]],
    ["Почему' в конце' им обо'им ста'ло лу'чше?","Они' смогли' сказа'ть друг дру'гу хоть по сло'ву.",["А'ня сказа'ла, что сва'дьбы не бу'дет.","Они' уже' прочита'ли все пятна'дцать пи'сем."]]]},
  "change": {"word":"о'зеро","en":"lake","forms":[["о'зеро","Из окна' ви'дно _.","You can see the lake from the window.","The lake is what you see. The accusative looks like the nominative."],
    ["о'зера","Мы ждём вас у _.","We're waiting for you by the lake.","У takes the genitive."],
    ["о'зеру","По'сле грозы' мы пошли' к _.","After the storm we walked towards the lake.","К takes the dative."],
    ["о'зером","Над _ сно'ва со'лнце.","The sun's out over the lake again.","Над takes the instrumental."],
    ["о'зере","На _ сего'дня ти'хо.","It's quiet on the lake today.","На takes the prepositional for a location."]]}
},
{
  "ru": "Санкт-Петербу'рг",
  "en": "St Petersburg",
  "km": 14400,
  "art": "bridge",
  "level": 3,
  "topic": "The wedding, congratulations and a toast",
  "words": [["поздравля'ть","to congratulate"],
    ["поздравля'ю с…","congratulations on…"],
    ["жела'ть","to wish"],
    ["сча'стье","happiness"],
    ["здоро'вье","health"],
    ["согла'сна","I agree (a woman speaking)"],
    ["молодожёны","newlyweds"],
    ["неве'ста","bride"],
    ["жени'х","groom"],
    ["вы'йти за'муж","to get married (of a woman)"],
    ["тост","toast, short speech"],
    ["подня'ть","to raise"],
    ["бока'л","wine glass"],
    ["за вас","to you (in a toast)"],
    ["го'рько","bitter, also a call for a kiss"],
    ["подели'ться","to share"]],
  "note": {"title":"Three ways to start a toast","text":["Congratulate someone with поздравля'ю вас and add с plus the instrumental for the occasion. For a wish, switch to вам and put the thing you wish for in the genitive.","For a toast, use за and the accusative. Two words will do if everyone is looking at you."],"rows":[["Поздравля'ю вас со сва'дьбой!","Congratulations on your wedding!"],
    ["Жела'ю вам сча'стья.","I wish you happiness."],
    ["Жела'ю вам любви' и здоро'вья.","I wish you love and good health."],
    ["Подни'мем бока'лы за молодожёнов!","Let's raise our glasses to the newlyweds!"],
    ["За вас!","To you!"],
    ["Го'рько!","Kiss each other! (a wedding chant)"]]},
  "fills": [["Дороги'е молодожёны, поздравля'ю _ со сва'дьбой!","вас",["вам","вы"],"Dear newlyweds, congratulations on your wedding!","The people you congratulate are the direct object."],
    ["Мы хоти'м поздра'вить вас со _ и пожела'ть вам сча'стья.","сва'дьбой",["сва'дьбу","сва'дьбе"],"We'd like to congratulate you on your wedding and wish you happiness.","Со is a form of с. The occasion goes in the instrumental."],
    ["Я жела'ю _ всего' хоро'шего.","вам",["вас","вы"],"I wish you all the best.","The people receiving the wish take the dative."],
    ["Жела'ю вам _ и любви' на всю жизнь.","сча'стья",["сча'стьем","сча'стью"],"I wish you a lifetime of happiness and love.","What you wish for goes in the genitive."],
    ["Дава'йте подни'мем бока'лы за _!","молодожёнов",["молодожёнам","молодожёнами"],"Let's raise our glasses to the newlyweds!","За in a toast takes the accusative. For people in the plural it looks like the genitive."],
    ["Хочу', что'бы вы всегда' _ вме'сте, как сего'дня.","улыба'лись",["улыба'етесь","улыба'ться"],"I want you always to smile together as you're doing today.","After хочу', что'бы, give вы a plural past form."],
    ["Прочита'в после'днее письмо', Па'вел спроси'л, гото'ва _ Ни'на отве'тить.","ли",["что'бы","е'сли"],"Having read the last letter, Pavel asked if Nina was ready to answer.","Put ли straight after the word being checked."],
    ["Е'сли бы не э'та кни'га, мы бы с ва'ми не _.","встре'тились",["встре'тимся","встре'титься"],"If it weren't for this book, we'd never have met.","Е'сли бы не means “if it weren't for”. The result still takes бы and a past form."],
    ["Ни'на вы'шла за'муж за _, кото'рому когда'-то написа'ла письмо'.","челове'ка",["челове'ку","челове'ком"],"Nina married the man she once wrote a letter to.","Вы'йти за'муж за takes the accusative. Кото'рому has its own job as the recipient."]],
  "builds": [["Поздравля'ю вас со сва'дьбой!","Congratulations on your wedding!",["вас поздравляю со свадьбой","со свадьбой вас поздравляю","со свадьбой поздравляю вас","поздравляю со свадьбой вас","вас со свадьбой поздравляю"]],
    ["Жела'ю вам сча'стья и любви'","I wish you happiness and love",["желаю вам любви и счастья","вам желаю счастья и любви","вам желаю любви и счастья","счастья и любви вам желаю","любви и счастья вам желаю","счастья и любви желаю вам","любви и счастья желаю вам","желаю счастья и любви вам","желаю любви и счастья вам","вам счастья и любви желаю","вам любви и счастья желаю"]],
    ["Подни'мем бока'лы за молодожёнов!","Let's raise our glasses to the newlyweds!",["за молодожёнов поднимем бокалы","бокалы поднимем за молодожёнов","за молодожёнов бокалы поднимем","поднимем за молодожёнов бокалы","бокалы за молодожёнов поднимем"]],
    ["А кто бу'дет говори'ть тост?","And who's going to give a toast?",["а кто будет тост говорить","а кто тост будет говорить","а тост кто будет говорить","а тост говорить кто будет","а кто говорить тост будет","а говорить тост кто будет","а кто тост говорить будет","а тост кто говорить будет","а тост будет говорить кто"]],
    ["Она' сказа'ла, что согла'сна","She said she agreed",["сказала она что согласна"]],
    ["Я хочу', что'бы вы бы'ли сча'стливы","I want you to be happy",["я хочу чтобы вы счастливы были","я хочу чтобы были счастливы вы","хочу я чтобы вы были счастливы","хочу я чтобы вы счастливы были","хочу я чтобы были счастливы вы","я хочу чтобы счастливы были вы","хочу я чтобы счастливы были вы"]],
    ["Е'сли бы не вы, мы бы не встре'тились","If it weren't for you, we'd never have met",["если бы не вы мы не встретились бы","если бы не вы не встретились бы мы","мы бы не встретились если бы не вы","мы не встретились бы если бы не вы","не встретились бы мы если бы не вы","мы если бы не вы не встретились бы","мы бы если бы не вы не встретились"]],
    ["Спаси'бо, что вы сего'дня с на'ми","Thank you for being with us today",["спасибо что сегодня вы с нами","спасибо что вы с нами сегодня","спасибо что сегодня с нами вы","спасибо что с нами сегодня вы","спасибо что с нами вы сегодня"]]],
  "scene": {"who":"pavel","set":"You collect the fifteenth letter on your way from the station. Before the ceremony Pavel takes you aside. He has the old book under his arm.","goal":"Hand over all fifteen letters, help Pavel ask his question and give the first toast.","turns":[{"say":["Са'ша, у вас все пи'сьма? Я ведь ка'ждый год писа'л по одному'.","Sasha, have you got all the letters? I wrote one every year, you see."],"opts":[["Вот все пятна'дцать. После'днее ещё в конве'рте.","Here are all fifteen. The last one's still in its envelope.","Спаси'бо. Вот э'то я и хочу' прочита'ть ей сам.","Thank you. That's the one I want to read to her myself.",1],
    ["Да, вот письмо' Ни'ны. Оно' бы'ло в кни'ге.","Yes, here's Nina's letter. It was in the book.","Э'то я по'мню. А где мои' пятна'дцать?","I remember that. Where are my fifteen?",0]]},
    {"say":["Я не забы'л, что ну'жно сказа'ть. То'лько не зна'ю, с чего' нача'ть.","I haven't forgotten what to say. I just don't know how to start."],"opts":[["Начни'те с конца'. Скажи'те «Да».","Start at the end. Say “Yes”.","Мне ка'жется, э'то она' должна' сказа'ть.","I think that's her line.",0],
    ["Как вчера' по телефо'ну. Скажи'те «Ни'на».","Just like yesterday on the phone. Say “Nina”.","Ни'на…","Nina…",1]]},
    {"who":"nina","say":["Да, Па'ша? Са'ша, почему' он мне даёт четы'рнадцать пи'сем, а одно' не даёт?","Yes, Pasha? Sasha, why is he giving me fourteen letters and keeping one back?"],"opts":[["Потому' что он не зна'ет, где оно'.","Because he doesn't know where it is.","Как не зна'ет? Вот оно', у него' в руке'.","What do you mean? It's right there in his hand.",0],
    ["Он хо'чет сам прочита'ть вам после'днее.","He wants to read you the last one himself.","Тогда' я ся'ду ря'дом. Я то'же волну'юсь.","Then I'll sit beside him. I'm nervous too.",1]]},
    {"say":["«Ни'на, я люблю' тебя'. Ты вы'йдешь за меня' за'муж?» Ну вот, прочита'л. Са'ша, она' слы'шала?","“Nina, I love you. Will you marry me?” There, I've read it. Sasha, did she hear?"],"opts":[["Спроси'те её. Она' ведь ря'дом.","Ask her. She's right beside you.","Ни'на, ты слы'шала?","Nina, did you hear?",1],
    ["Нет, она' ещё во Владивосто'ке.","No, she's still in Vladivostok.","А кто тогда' де'ржит меня' за ру'ку?","Then who's holding my hand?",0]]},
    {"who":"nina","say":["Слы'шала. Да, Па'ша. А тепе'рь, Са'ша, пойдёмте. Вы ведь бу'дете на сва'дьбе?","I heard. Yes, Pasha. Now come along, Sasha. You'll be at the wedding, won't you?"],"opts":[["Нет, мне ещё ну'жно найти' Па'вла.","No, I still need to find Pavel.","Я его' то'лько что за ру'ку взяла'. Далеко' не уйдёт.","I've just taken his hand. He won't get far.",0],
    ["Коне'чно. Я уже' зна'ю, что скажу' за столо'м.","Of course. I know what I'm going to say at the table.","Хорошо'. Тогда' пе'рвый тост ваш.","All right. You get the first toast, then.",1]]},
    {"say":["Ну вот мы и муж с жено'й. У всех бока'лы? Са'ша, вам сло'во.","Well, we're husband and wife. Has everyone got a glass? Sasha, over to you."],"opts":[["Поздравля'ю вас со сва'дьбой. Жела'ю вам сча'стья. За вас!","Congratulations on your wedding. I wish you happiness. To you!","Спаси'бо, Са'ша. А тепе'рь за вас. Вы ведь то'же на'ша семья'.","Thank you, Sasha. Now here's to you. You're part of our family too.",1],
    ["За тех, кто наконе'ц получи'л письмо'. И за тех, кто отве'тил.","To those who finally got a letter. And to those who wrote back.","И за тех, кто привёз нам все э'ти пи'сьма. За вас, Са'ша!","And to those who brought us all these letters. To you, Sasha!",1]]}]},
  "letter": ["Ни'на, я люблю' тебя'. Ты вы'йдешь за меня' за'муж?","Nina, I love you. Will you marry me?"],
  "letterWrong": ["Nina, I love you. Will you come home with me?","Nina, I love you. Will you wait for me?"],
  "read": {"title":"The first page","lines":[["По'сле сва'дьбы Ни'на даёт мне ста'рую кни'гу.","After the wedding Nina hands me the old book."],
    ["«Тепе'рь она' ва'ша, Са'ша. Откро'йте».","“It's yours now, Sasha. Open it.”"],
    ["На пе'рвой страни'це, где ра'ньше бы'ло то'лько и'мя Па'вла, тепе'рь три и'мени.","There are three names on the first page where there used to be just Pavel's."],
    ["Под ни'ми два а'дреса.","Underneath are two addresses."],
    ["Оди'н я зна'ю. Дом на горе' у мо'ря.","I know one of them. The house on the hill by the sea."],
    ["А вот и мой а'дрес. Я узнаю' свой по'черк.","And there's my address. I recognise my handwriting."],
    ["«По'мните, я попроси'ла вас записа'ть а'дрес? Э'то бы'ло для Па'ши».","“Remember when I asked you to write down your address? That was for Pasha.”"],
    ["Ме'жду страни'цами лежи'т конве'рт. На нём моё и'мя.","There's an envelope between the pages. It's got my name on it."],
    ["В конве'рте одна' стро'чка, напи'санная Па'влом.","Inside is a single line in Pavel's handwriting."],
    ["«Са'ша, как вы дое'хали?»","“Sasha, how was your journey?”"],
    ["Я ещё здесь, а он уже' ждёт отве'та.","I'm still here and he's already waiting for a reply."]],"qs":[["Что тепе'рь на пе'рвой страни'це?","На два и'мени бо'льше, чем ра'ньше.",["Там тепе'рь то'лько и'мя Ни'ны.","Там бо'льше нет и'мени Па'вла."]],
    ["Заче'м Ни'на попроси'ла Са'шу записа'ть а'дрес?","Что'бы Па'вел знал, куда' писа'ть.",["Что'бы купи'ть дом у мо'ря.","Что'бы узна'ть, где бу'дет сва'дьба."]],
    ["Почему' на вопро'с Па'вла ещё ра'но отвеча'ть?","Са'ша ещё в Петербу'рге.",["Са'ша уже' год до'ма.","Са'ша уже' пи'шет отве'т."]],
    ["Для чего' Са'ше ну'жен а'дрес до'ма на горе'?","Что'бы отве'тить на письмо' Па'вла",["Что'бы узна'ть свой а'дрес","Что'бы найти' конве'рт в кни'ге"]]]},
  "change": {"word":"сча'стье","en":"happiness","forms":[["сча'стье","Како'е _, что вы здесь!","I'm so glad you're here!","The noun names the feeling. It's in the nominative."],
    ["сча'стья","Жела'ю вам _, любви' и здоро'вья.","I wish you happiness, love and good health.","Жела'ть puts the wish itself in the genitive."],
    ["сча'стью","К _, мы успе'ли на сва'дьбу.","Luckily we made it to the wedding.","К takes the dative in this little phrase."],
    ["сча'стьем","Она' хоте'ла подели'ться с на'ми свои'м _.","She wanted to share her happiness with us.","Подели'ться takes the instrumental for what you share."]]}
}
);
// A word is taught once, at the first station that has it.
{ const taught = new Set(); for (const s of STOPS) s.words = s.words.filter(([ru]) => !taught.has(ru) && taught.add(ru)); }

// The same extras for stations 1 to 15, in order.
[
  {
    "en": "Moscow",
    "read": {
      "title": "The view from my seat",
      "lines": [
        ["Вот мо'ре!", "There's the sea!"],
        ["Мо'ре? Тут?", "The sea? Here?"],
        ["Нет, там рестора'н «Мо'ре».", "No, that's a restaurant called The Sea over there."]
      ],
      "qs": [
        [
          "What caused the confusion?",
          "The name of a restaurant",
          ["The name of a theatre", "The name of a metro station"]
        ],
        [
          "What would you go there for?",
          "A meal",
          ["A swim", "A play"]
        ]
      ]
    },
    "letterWrong": ["Moscow. Morning. The theatre.", "Moscow. The sea. The metro."]
  },
  {
    "en": "Vladimir",
    "read": {
      "title": "At the carriage door",
      "lines": [
        ["Биле'т и па'спорт?", "Ticket and passport?"],
        ["Вот па'спорт.", "Here's my passport."],
        ["Спаси'бо. А биле'т?", "Thank you. And your ticket?"],
        ["А, вот биле'т!", "Ah, there's the ticket!"], ["Спаси'бо.", "Thank you."]
      ],
      "qs": [
        [
          "What does the passenger show first?",
          "Just the passport",
          ["Just the ticket", "Both documents"]
        ],
        [
          "Why does the conductor say thank you a second time?",
          "She can see both documents now.",
          ["She has been offered coffee.", "She has found the right carriage."]
        ]
      ]
    },
    "letterWrong": ["Hi, Nina! It's Pavel.", "Hi, Pavel! It's Lena."]
  },
  {
    "en": "Nizhny Novgorod",
    "read": {
      "title": "Boris takes orders",
      "lines": [
        ["Чай, пожа'луйста.", "Tea, please."],
        ["Чай и борщ?", "Tea and borscht?"],
        ["Нет, то'лько чай.", "No, just tea."],
        ["Хорошо'. А хлеб?", "All right. What about some bread?"]
      ],
      "qs": [
        [
          "What has the passenger agreed to have?",
          "A drink on its own",
          ["Soup and a drink", "Bread and soup"]
        ],
        [
          "What does Boris do when the passenger turns down the soup?",
          "He offers something else to eat.",
          ["He offers another drink.", "He says goodbye."]
        ]
      ]
    },
    "letterWrong": ["It's raining there, and I'm drinking tea.", "It's raining here, and I'm drinking coffee."]
  },
  {
    "en": "Kirov",
    "read": {
      "title": "Lena rings home",
      "lines": [
        ["Приве'т, ма'ма! Э'то Ле'на.", "Hi, Mum! It's Lena."],
        ["Тут Са'ша и Бори'с.", "Sasha and Boris are here."],
        ["Бори'с то'же из Ки'рова.", "Boris is from Kirov too."],
        ["Да, ма'ма. Хорошо'.", "Yes, Mum. All right."]
      ],
      "qs": [
        [
          "Who is at the other end of the call?",
          "Lena's mum",
          ["Sasha's mum", "Boris"]
        ],
        [
          "Which two people on the train are from Kirov?",
          "Lena and Boris",
          ["Sasha and Boris", "Lena and Sasha"]
        ]
      ]
    },
    "change": {
      "word": "ты",
      "en": "you",
      "forms": [
        ["ты", "Ле'на, _ из Ки'рова?", "Lena, are you from Kirov? (to a friend)", "Use ты for one friend."],
        ["тебя'", "Как _ зову'т?", "What's your name? (to a friend)", "In the name question, ты becomes тебя'."],
        ["вы", "Ле'на и Са'ша, отку'да _?", "Lena and Sasha, where are you from?", "Use вы for two people, even friends."],
        ["вас", "Как _ зову'т?", "What's your name? (to a stranger)", "In the polite name question, вы becomes вас."]
      ]
    },
    "letterWrong": ["How are you? Do you remember him?", "How are you? Do you know me?"]
  },
  {
    "en": "Perm",
    "read": {
      "title": "A name inside the cover",
      "lines": [
        ["Са'ша, э'то твоя' кни'га?", "Sasha, is this your book?"],
        ["Да, моя'.", "Yes, it's mine."],
        ["А тут и'мя: «Па'вел».", "But there's a name here. It says “Pavel”."],
        ["Са'ша, ты тепе'рь Па'вел?", "Sasha, are you Pavel now?"],
        ["Нет, Ле'на. Кни'га тепе'рь моя'.", "No, Lena. The book's mine now."]
      ],
      "qs": [
        [
          "Why does Lena tease Sasha?",
          "The name in the book is someone else's.",
          ["Sasha can't remember Lena's name.", "The book has no name in it."]
        ],
        [
          "What has changed, according to Sasha?",
          "Who owns the book",
          ["What Sasha is called", "What's written in the book"]
        ]
      ]
    },
    "change": {
      "word": "но'вый",
      "en": "new",
      "forms": [
        ["но'вый", "Где мой _ телефо'н?", "Where's my new phone?", "The phone is masculine, so keep the dictionary form."],
        ["но'вая", "Э'то твоя' _ су'мка?", "Is this your new bag?", "Use the feminine form to match the bag."],
        ["но'вое", "Вот моё _ ме'сто.", "Here's my new seat.", "The seat takes the neuter form."],
        ["но'вые", "Где мои' _ кни'ги?", "Where are my new books?", "All three genders share this plural form."]
      ]
    },
    "letterWrong": ["My book is yours now.", "Your bag is mine now."]
  },
  {
    "en": "Yekaterinburg",
    "read": {
      "title": "Three pies on the platform",
      "lines": [
        ["Ско'лько сто'ит пирожо'к?", "How much is a pie?"],
        ["Пятьдеся'т рубле'й. Вот три пирожка'.", "Fifty roubles. Here are three pies."],
        ["Два, пожа'луйста. Вот сто рубле'й.", "Two, please. Here's a hundred roubles."],
        ["Оди'н для меня', оди'н для Ле'ны.", "One for me, one for Lena."],
        ["А Бори'с?", "What about Boris?"]
      ],
      "qs": [
        [
          "How much change is due?",
          "Nothing",
          ["Fifty roubles", "A hundred roubles"]
        ],
        [
          "Who has no pie in this order?",
          "Boris",
          ["Lena", "The buyer"]
        ],
        [
          "What would it cost to buy all three?",
          "150 roubles",
          ["100 roubles", "200 roubles"]
        ]
      ]
    },
    "change": {
      "word": "биле'т",
      "en": "ticket",
      "forms": [
        ["биле'т", "Вот оди'н _.", "Here's one ticket.", "One takes the ordinary singular."],
        ["биле'та", "Вот два _.", "Here are two tickets.", "After two, three or four, add а here."],
        ["биле'тов", "Пять _, пожа'луйста.", "Five tickets, please.", "After five, this word ends in ов."],
        ["биле'ты", "Где мои' _?", "Where are my tickets?", "Without a number, use the ordinary plural in ы."]
      ]
    },
    "letterWrong": ["There are a hundred pages here, and two old tickets.", "There are two hundred pages here, and one new ticket."]
  },
  {
    "en": "Tyumen",
    "read": {
      "title": "Lena's reading lesson",
      "lines": [
        ["Я ещё не всё понима'ю.", "I don't understand everything yet."],
        ["Ле'на чита'ет письмо' ме'дленно.", "Lena reads the letter slowly."],
        ["Тепе'рь я всё понима'ю.", "Now I understand everything."],
        ["Тепе'рь чита'ю я.", "Now it's my turn to read."],
        ["Ле'на, ты понима'ешь?", "Lena, do you understand?"],
        ["Да, Са'ша. Но почему' ты говори'шь «борщ»? Тут «дождь».", "Yes, Sasha. But why are you saying “borscht”? It says “rain”."]
      ],
      "qs": [
        [
          "Whose reading needs a correction?",
          "Sasha's",
          ["Lena's", "Nina's"]
        ],
        [
          "What does Sasha turn the weather into?",
          "Something to eat",
          ["Something to drink", "Somewhere to sit"]
        ],
        [
          "Which is true of Sasha?",
          "Listening goes better than reading aloud.",
          ["Reading aloud goes better than listening.", "Neither reader makes any sense to Sasha."]
        ]
      ]
    },
    "change": {
      "word": "чита'ть",
      "en": "to read",
      "forms": [
        ["чита'ю", "Я _ ме'дленно.", "I read slowly.", "With я, use ю."],
        ["чита'ешь", "Что ты _?", "What are you reading?", "The ending ешь goes with ты."],
        ["чита'ет", "Бори'с _ письмо'.", "Boris is reading a letter.", "Boris is one person, so use ет."],
        ["чита'ем", "Мы _ ме'дленно.", "We're reading slowly.", "The ending ем goes with мы."],
        ["чита'ете", "Вы _ по-ру'сски?", "Do you read Russian?", "Use чита'ете for polite or plural you."],
        ["чита'ют", "Они' _ письмо'.", "They're reading a letter.", "With они', this verb ends in ют."]
      ]
    },
    "letterWrong": ["I don't understand why you're talking.", "I don't know why she's silent."]
  },
  {
    "en": "Omsk",
    "read": {
      "title": "Dinner for two",
      "lines": [
        ["Я хочу' ры'бу и сала'т.", "I'd like fish and salad."],
        ["А ты, Бори'с?", "And you, Boris?"],
        ["Я хочу' суп. И мя'со. И ры'бу.", "I'd like soup. And meat. And fish."],
        ["А сала'т?", "What about salad?"],
        ["Нет, спаси'бо. Я не о'чень голо'дный.", "No, thank you. I'm not very hungry."]
      ],
      "qs": [
        [
          "How many portions of fish are needed?",
          "Two",
          ["One", "Three"]
        ],
        [
          "What does only the first diner want?",
          "Salad",
          ["Meat", "Soup"]
        ],
        [
          "What's funny about Boris's last remark?",
          "He's ordered more dishes than his friend.",
          ["He's ordered exactly the same meal.", "He's turned down every dish."]
        ]
      ]
    },
    "change": {
      "word": "кни'га",
      "en": "book",
      "forms": [
        ["кни'га", "Где моя' _?", "Where's my book?", "The book is the subject, so keep а."],
        ["кни'гу", "Я чита'ю _.", "I'm reading a book.", "The book is what you read, so а becomes у."],
        ["кни'ги", "Вот мои' _.", "Here are my books.", "After г, spell the plural with и."],
        ["книг", "Вот пять _.", "Here are five books.", "After five, drop the final а here."]
      ]
    },
    "letterWrong": ["I want you to see the sea.", "I want to see the city and you."]
  },
  {
    "en": "Novosibirsk",
    "read": {
      "title": "The back of a photograph",
      "lines": [
        ["Вот моя' ма'ма.", "Here's my mum."],
        ["У неё есть брат Бори'с.", "She has a brother called Boris."],
        ["У него' есть сын и дочь.", "He has a son and a daughter."],
        ["Сын и дочь тут, а где Бори'с?", "His son and daughter are here, but where's Boris?"],
        ["Бори'с де'лает фо'то.", "Boris is taking the photo."]
      ],
      "qs": [
        [
          "How is Boris related to the writer?",
          "He's the writer's uncle.",
          ["He's the writer's father.", "He's the writer's brother."]
        ],
        [
          "Who are the two children to the writer?",
          "Cousins",
          ["A brother and a sister", "A son and a daughter"]
        ],
        [
          "Why isn't Boris in the picture?",
          "He's behind the camera.",
          ["He's in a different city.", "He's looking for his children."]
        ]
      ]
    },
    "change": {
      "word": "брат",
      "en": "brother",
      "forms": [
        ["брат", "У Ле'ны есть _.", "Lena has a brother.", "What someone has stays in the nominative."],
        ["бра'та", "У меня' нет _.", "I haven't got a brother.", "Use the genitive for what's missing."],
        ["бра'та", "Я зна'ю _ Ле'ны.", "I know Lena's brother.", "Here the brother is the person I know. The accusative looks just like the genitive after нет."],
        ["бра'тья", "Э'то мои' _.", "These are my brothers.", "The ordinary plural has an unusual ending."],
        ["бра'тьев", "У неё пять _.", "She has five brothers.", "Five takes the genitive plural."]
      ]
    },
    "letterWrong": ["I have an address, but no suitcase.", "I have a suitcase, but no ticket."]
  },
  {
    "en": "Krasnoyarsk",
    "read": {
      "title": "A message from the platform",
      "lines": [
        ["Ле'на, я иду' в магази'н.", "Lena, I'm walking to the shop."],
        ["Оле'г говори'т: «Пря'мо, пото'м напра'во».", "Oleg says, “Straight on, then right.”"],
        ["Я иду' пря'мо, пото'м нале'во.", "I go straight on, then left."],
        ["Тут река'.", "There's a river here."],
        ["Пече'нья нет.", "No biscuits."],
        ["Ле'на, ты ещё на вокза'ле?", "Lena, are you still at the station?"]
      ],
      "qs": [
        [
          "Where did the walk go wrong?",
          "At the turn",
          ["On the straight stretch", "Inside the shop"]
        ],
        [
          "Which way should Sasha have turned?",
          "Right",
          ["Left", "Straight on without turning"]
        ],
        [
          "What is Sasha still missing?",
          "Something to eat",
          ["Directions to the shop", "Someone to message"]
        ]
      ]
    },
    "change": {
      "word": "гости'ница",
      "en": "hotel",
      "forms": [
        ["гости'ница", "Где тут _?", "Where's the hotel around here?", "The hotel is the subject."],
        ["гости'ницу", "Я иду' в _.", "I'm walking to the hotel.", "A destination after в takes the accusative."],
        ["гости'нице", "Он живёт в _.", "He's staying in a hotel.", "A location after в takes the prepositional."],
        ["гости'ницы", "Я иду' из _.", "I'm walking from the hotel.", "Use the genitive after из."]
      ]
    },
    "letterWrong": ["You live in Vladivostok, in a house by the sea.", "You live in Moscow, in a house on a hill."]
  },
  {
    "en": "Irkutsk",
    "read": {
      "title": "A date in the margin",
      "lines": [
        ["Сего'дня суббо'та.", "Today's Saturday."],
        ["Ле'на чита'ет: «Вчера' я была' на вокза'ле».", "Lena reads, “Yesterday I was at the station.”"],
        ["Са'ша говори'т: «Вчера'? В пя'тницу?»", "Sasha says, “Yesterday? On Friday?”"],
        ["А когда' Ни'на писа'ла письмо'?", "But when was Nina writing the letter?"],
        ["Смотри', тут напи'сано: «Понеде'льник».", "Look, it says “Monday” here."],
        ["Са'ша молчи'т.", "Sasha says nothing."]
      ],
      "qs": [
        [
          "Когда' Ни'на была' на вокза'ле?",
          "В воскресе'нье.",
          ["В пя'тницу.", "В понеде'льник."]
        ],
        [
          "Когда' Ле'на чита'ет письмо'?",
          "В суббо'ту.",
          ["В понеде'льник.", "В воскресе'нье."]
        ],
        [
          "Кто чита'ет письмо' и кто пото'м молчи'т?",
          "Ле'на чита'ет, Са'ша молчи'т.",
          ["Са'ша чита'ет, Ле'на молчи'т.", "Ни'на чита'ет, Са'ша молчи'т."]
        ]
      ]
    },
    "change": {
      "word": "быть",
      "en": "to be",
      "forms": [
        ["был", "Вчера' Бори'с _ на вокза'ле.", "Boris was at the station yesterday.", "Use был for one man."],
        ["была'", "Где _ Ле'на?", "Where was Lena?", "For one woman, the stress falls on а."],
        ["бы'ло", "Письмо' _ в кни'ге.", "The letter was in the book.", "The letter is neuter, so use ло."],
        ["бы'ли", "Мы _ в Ирку'тске.", "We were in Irkutsk.", "Use ли for more than one person."]
      ]
    },
    "letterWrong": ["Yesterday I was on the train, waiting for you.", "Yesterday I was at the station, waiting for you."]
  },
  {
    "en": "Ulan-Ude",
    "read": {
      "title": "A plan for tomorrow",
      "lines": [
        ["Са'ша говори'т: «За'втра я напишу' письмо' для Па'вла».", "Sasha says, “Tomorrow I'll write a letter for Pavel.”"],
        ["Ле'на говори'т: «А а'дрес?»", "Lena says, “What about the address?”"],
        ["Са'ша говори'т: «Го'род мы зна'ем, а а'дреса у нас нет».", "Sasha says, “We know the city, but we haven't got the address.”"],
        ["«Тогда' за'втра я куплю' кни'гу».", "“Then I'll buy a book tomorrow.”"],
        ["Ле'на уже' понима'ет.", "Lena already understands."],
        ["«И в кни'ге бу'дет твоё письмо'?»", "“And will your letter be inside the book?”"]
      ],
      "qs": [
        [
          "Что Са'ша хо'чет сде'лать за'втра?",
          "Написа'ть письмо'.",
          ["Купи'ть биле'т.", "Прочита'ть кни'гу."]
        ],
        [
          "Они' зна'ют, где живёт Па'вел?",
          "Зна'ют го'род, но не у'лицу.",
          ["Зна'ют и го'род, и у'лицу.", "Зна'ют у'лицу, но не го'род."]
        ],
        [
          "Где, как ду'мает Ле'на, бу'дет письмо' Са'ши?",
          "В но'вой кни'ге.",
          ["В ста'рой кни'ге.", "В су'мке Ле'ны."]
        ]
      ]
    },
    "change": {
      "word": "купи'ть",
      "en": "to buy",
      "forms": [
        ["куплю'", "Я _ чай.", "I'll buy some tea.", "With я, an л appears before ю."],
        ["ку'пишь", "Ты _ хлеб?", "Will you buy bread?", "With ты, the stress moves to у."],
        ["ку'пит", "Ле'на _ кни'гу.", "Lena will buy a book.", "One person spoken about takes ит."],
        ["ку'пим", "Мы _ два биле'та.", "We'll buy two tickets.", "Use им with мы."],
        ["ку'пите", "Что вы _?", "What will you buy?", "With вы, the stress stays on the first vowel."],
        ["ку'пят", "Они' _ молоко'.", "They'll buy milk.", "Use ят with они'."]
      ]
    },
    "letterWrong": ["Tomorrow I'll buy a ticket and leave.", "Today I'll buy a ticket and come."]
  },
  {
    "en": "Chita",
    "read": {
      "title": "A photo for Mum",
      "lines": [
        ["На у'лице снег и со'лнце.", "There's snow and sunshine outside."],
        ["Ле'на в кра'сной ша'пке, я в си'ней.", "Lena's in a red hat and I'm in a blue one."],
        ["Бори'с де'лает фо'то.", "Boris takes a photo."],
        ["Я посыла'ю ма'ме фо'то и пишу': «Нам о'чень тепло'».", "I send Mum the photo and write, “We're lovely and warm.”"],
        ["Ма'ма звони'т: «Са'ша, а почему' у тебя' нос си'ний?»", "Mum rings. “Sasha, why is your nose blue?”"]
      ],
      "qs": [
        [
          "Кто в си'ней ша'пке?",
          "Са'ша.",
          ["Ле'на.", "Бори'с."]
        ],
        [
          "Почему' ма'ма ду'мает, что Са'ше хо'лодно?",
          "У Са'ши си'ний нос.",
          ["Са'ша без ша'пки.", "Са'ша пи'шет, что хо'лодно."]
        ],
        [
          "Кто сде'лал фо'то для ма'мы Са'ши?",
          "Бори'с.",
          ["Ле'на.", "Са'ша."]
        ]
      ]
    },
    "change": {
      "word": "Ле'на",
      "en": "Lena",
      "forms": [
        ["Ле'на", "_ чита'ет письмо'.", "Lena is reading a letter.", "Lena is doing the reading, so keep а."],
        ["Ле'ну", "Я зна'ю _.", "I know Lena.", "Lena is the person I know, so use the accusative."],
        ["Ле'ны", "У _ две ша'пки.", "Lena has two hats.", "Use the genitive after у."],
        ["Ле'не", "_ хо'лодно.", "Lena is cold.", "The person who feels cold takes the dative."],
        ["Ле'не", "Ма'ма пи'шет _.", "Mum is writing to Lena.", "The person getting the letter takes the dative too."]
      ]
    },
    "letterWrong": ["I'm cold, but I like this road.", "I'm scared, but I like this city."]
  },
  {
    "en": "Khabarovsk",
    "read": {
      "title": "A call from Boris",
      "lines": [
        ["Бори'с звони'т жене'.", "Boris phones his wife."],
        ["«У меня' боле'л живо'т, но сейча'с всё хорошо'».", "“I had a stomach ache, but I'm fine now.”"],
        ["«А врач в по'езде есть?»", "“Is there a doctor on the train?”"],
        ["«Да, мы с ним пьём чай».", "“Yes, we're having tea together.”"],
        ["«С лимо'ном?»", "“With lemon?”"],
        ["«Нет, с врачо'м».", "“No, with the doctor.”"]
      ],
      "qs": [
        [
          "Кому' звони'т Бори'с?",
          "Жене'.",
          ["Врачу'.", "До'чери."]
        ],
        [
          "Как сейча'с дела' у Бори'са?",
          "Всё хорошо'.",
          ["У него' боли'т живо'т.", "Ему' хо'лодно."]
        ],
        [
          "Кто э'то «мы»?",
          "Бори'с и врач.",
          ["Бори'с и жена'.", "Врач и жена' Бори'са."]
        ]
      ]
    },
    "change": {
      "word": "врач",
      "en": "doctor",
      "forms": [
        ["врач", "В по'езде есть _?", "Is there a doctor on the train?", "The doctor is the subject."],
        ["врача'", "У нас нет _.", "We haven't got a doctor.", "After нет, use the genitive."],
        ["врачу'", "Я звоню' _.", "I'm phoning the doctor.", "The person you phone takes the dative."],
        ["врачо'м", "Я говорю' с _.", "I'm talking to the doctor.", "For company, с takes the instrumental."],
        ["врачо'м", "Моя' сестра' рабо'тает _.", "My sister works as a doctor.", "Use the instrumental for a job after рабо'тать."]
      ]
    },
    "letterWrong": ["I want to drink tea with milk with you.", "I want to drink tea with lemon with him."]
  },
  {
    "en": "Vladivostok",
    "read": {
      "title": "One more ticket",
      "lines": [
        ["Ни'на чита'ет письмо', а Па'вел и'щет биле'т в кни'ге.", "Nina reads the letter while Pavel looks for the ticket in the book."],
        ["«Вот он, мой биле'т!»", "“Here's my ticket!”"],
        ["«Ваш? А где биле'т Ни'ны?»", "“Yours? Where's Nina's ticket?”"],
        ["Ни'на говори'т: «А мой вот где».", "Nina says, “Here's where mine is.”"],
        ["Она' открыва'ет па'спорт. Там ещё оди'н ста'рый биле'т.", "She opens her passport. There's another old ticket inside."],
        ["«Па'вел, ты по'мнишь, что ты сказа'л, когда' я прие'хала?»", "“Pavel, do you remember what you said when I arrived?”"],
        ["«Коне'чно. Биле'т и па'спорт, пожа'луйста».", "“Of course. Ticket and passport, please.”"]
      ],
      "qs": [
        [
          "Чей биле'т был в кни'ге?",
          "Па'вла.",
          ["Ни'ны.", "Са'ши."]
        ],
        [
          "Где был биле'т Ни'ны?",
          "В па'спорте.",
          ["В кни'ге.", "В письме'."]
        ],
        [
          "Когда' Па'вел сказа'л Ни'не: «Биле'т и па'спорт, пожа'луйста»?",
          "Когда' Ни'на прие'хала.",
          ["Когда' Ни'на писа'ла письмо'.", "Когда' Ни'на покупа'ла биле'т."]
        ]
      ]
    },
    "change": {
      "word": "Ни'на",
      "en": "Nina",
      "forms": [
        ["Ни'на", "_ чита'ет письмо'.", "Nina is reading the letter.", "The person doing the action takes the nominative."],
        ["Ни'ны", "Вот биле'т _.", "Here's Nina's ticket.", "The owner takes the genitive."],
        ["Ни'не", "Па'вел звони'т _.", "Pavel phones Nina.", "The person he phones takes the dative."],
        ["Ни'ну", "Мы и'щем _.", "We're looking for Nina.", "The person we're looking for takes the accusative."],
        ["Ни'ной", "Я пью чай с _.", "I'm having tea with Nina.", "Use the instrumental for the person with you."],
        ["Ни'не", "Па'вел говори'т о _.", "Pavel is talking about Nina.", "Use the prepositional after о for the topic."]
      ]
    },
    "letterWrong": ["See you at the station. Yours, Nina.", "See you by the sea. Yours, Pavel."]
  }
].forEach(({ en, ...extra }, i) => Object.assign(STOPS[i], extra));

// Pairs that English ears tend to merge: soft and hard consonants, ы and и, and stress alone.
const TWINS = [[["брат","brother"],["брать","to take"]], [["у'гол","corner"],["у'голь","coal"]], [["мат","checkmate"],["мать","mother"]], [["ест","eats"],["есть","there is"]], [["мел","chalk"],["мель","shallow water"]], [["вес","weight"],["весь","all"]], [["стал","became"],["сталь","steel"]], [["говори'т","speaks"],["говори'ть","to speak"]],
  [["по'лка","shelf"],["по'лька","Polish woman"]], [["ба'нка","jar"],["ба'нька","little bathhouse"]], [["лук","onion"],["люк","hatch"]], [["рад","glad"],["ряд","row"]], [["нос","nose"],["нёс","was carrying"]], [["суда'","ships"],["сюда'","to here"]],
  [["был","was"],["бил","was hitting"]], [["мы'шка","little mouse"],["ми'шка","teddy bear"]], [["мы'ло","soap"],["ми'ло","sweetly"]], [["за'мок","castle"],["замо'к","lock"]], [["му'ка","torment"],["мука'","flour"]]];
