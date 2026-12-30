{
const Q=window.IQRO_DATA,N=77429;
/* Kazakh: every text is written in Russian in the code and looked up here */
const KK=window.IQRO_KK;
/* pen lines of every word: [box, letters, then dots and vowel signs]; made from the Quran font by wr.py */
const WR=window.IQRO_WR;
let lang="ru";try{lang=localStorage.getItem("iqro1lang")||(/^kk/i.test(navigator.language)?"kk":"ru")}catch(e){}document.documentElement.lang=lang;
const L=s=>lang==="kk"&&KK[s]||s,gl=w=>lang==="kk"?w[4]:w[1];
const M=[[103,1,3],[102,1,4],[102,5,8],[99,1,5],[99,6,8],[104,1,4],[104,5,9],[93,1,5],[93,6,11]].map(([s,f,t])=>({s,f,t,id:s+"-"+f}));
/* Episodes: v = shot, i = ice left, u = sun position 0..1 */
const EP={"103-1":{n:"Серия 1. Что он продаёт?",x:[
 {v:"wide",i:1,u:.1,w:"Полдень. Старый рынок",t:"Человек продаёт лёд. Покупателей пока нет."},
 {v:"two",i:.95,u:.2,w:"Проводник",t:"Как думаешь, что он продаёт?"},
 {v:"two",i:.9,u:.25,w:"Гость",t:"Лёд. Это же видно."},
 {v:"ice",i:.75,u:.35,w:"Проводник",t:"Смотри дольше. Он продаёт то, что уходит, даже когда он стоит на месте."},
 {v:"sky",i:.7,u:.55,a:1,t:"Клянусь временем."},
 {v:"sky",i:.7,u:.7,w:"Из тафсира",t:"«Аср» понимают как время вообще и как предвечерние часы, когда день уже уходит."},
 {v:"ice",i:.6,u:.75,w:"Гость",t:"Он что-то кричит. Слышишь?"}]},
"103-2":{n:"Серия 2. Крик продавца",x:[
 {v:"ice",i:.55,u:.75,w:"Продавец",t:"Сжальтесь над тем, чей капитал тает!"},
 {v:"two",i:.5,u:.8,w:"Гость",t:"Пусть подождёт. К вечеру кто-нибудь купит."},
 {v:"ice",i:.25,u:.85,w:"Проводник",t:"Он-то подождёт. Лёд не подождёт."},
 {v:"wide",i:.2,u:.9,a:2,t:"Поистине, человек в убытке."},
 {v:"ice",i:.15,u:.92,w:"Из тафсира ар-Рази",t:"Один из прежних учёных рассказывал: смысл этого аята он понял, услышав такого продавца."},
 {v:"two",i:.1,u:.95,w:"Гость",t:"Значит, проиграют все?"}]},
"103-3":{n:"Серия 3. Четыре огня",x:[
 {v:"wide",i:.08,u:1,w:"Проводник",t:"Все. Кроме тех, кто успел обменять."},
 {v:"lamp",l:1,u:1,w:"Первый огонь",t:"Те, кто уверовал."},
 {v:"lamp",l:2,u:1,w:"Второй огонь",t:"Кто совершал праведные дела."},
 {v:"lamp",l:3,u:1,w:"Третий огонь",t:"Кто заповедал другим истину."},
 {v:"lamp",l:4,u:1,w:"Четвёртый огонь",t:"И заповедал другим терпение."},
 {v:"lamp",l:4,u:1,a:3,t:""},
 {v:"lamp",l:4,u:1,w:"Из тафсира",t:"Первые два спасают тебя самого. Вторые два — о тех, кто рядом с тобой."}]},
"103-9":{n:"Финал. Твой лёд",x:[
 {v:"two",i:.05,u:1,w:"Гость",t:"Бедный продавец. Весь день, и лёд почти растаял."},
 {v:"two",i:.04,u:1,w:"Проводник",t:"А твой?"},
 {v:"ice",i:.03,u:1,w:"",t:"Этот урок забрал часть твоего времени: %T. Ты обменял её на суру."},
 {v:"ice",i:.02,u:1,w:"",t:"На что уйдёт остальное сегодня?"},
 {v:"black",w:"",t:"Подумай."}]},
"102-2":{n:"Серия 1. Человек, который считал",x:[
 {v:"wide",p:'coins',c:.1,u:.1,w:"Старый рынок",t:"Сегодня на прилавке нет льда. Сегодня здесь считают монеты."},
 {v:"ice",p:'coins',c:.25,u:.15,w:"Гость",t:"Была одна. Теперь целая горсть."},
 {v:"ice",p:'coins',c:.6,u:.3,w:"Проводник",t:"И будет больше. А ему всё мало."},
 {v:"wide",p:'coins',c:.8,u:.45,a:1,w:"",t:"Вас увлекла страсть к приумножению."},
 {v:"ice",p:'coins',c:1,u:.6,w:"Гость",t:"И когда он остановится?"},
 {v:"sky",p:'coins',c:1,u:.9,a:2,w:"",t:"Пока вы не посетили могилы."},
 {v:"two",p:'coins',c:1,u:.95,w:"Из тафсира",t:"Сказано «посетили». Посетитель не остаётся навсегда: после могилы будет воскрешение."}]},
"102-4":{n:"Серия 2. Что из этого твоё?",x:[
 {v:"ice",p:'coins',c:1,u:.3,w:"Гость",t:"Всё это его. Он сам говорит: моё."},
 {v:"two",p:'coins',c:1,u:.35,w:"Хадис. Муслим, 2958",t:"Пророк ﷺ читал эту суру и говорил о человеке, который повторяет: моё богатство, моё богатство."},
 {v:"ice",p:'coins',c:.7,u:.45,w:"Проводник",t:"Твоё то, что ты съел."},
 {v:"ice",p:'coins',c:.4,u:.55,w:"Проводник",t:"То, что ты износил."},
 {v:"ice",p:'coins',c:.15,u:.65,w:"Проводник",t:"И то, что отдал ради Аллаха. Оно ушло вперёд и ждёт тебя."},
 {v:"two",p:'coins',c:.15,u:.75,w:"Гость",t:"А остальное?"},
 {v:"wide",p:'coins',c:.15,u:.9,w:"Проводник",t:"Остальное он оставит людям."},
 {v:"sky",p:'coins',c:.15,u:.95,a:4,w:"",t:"И снова нет! Скоро вы узнаете."}]},
"102-7":{n:"Серия 3. Знать и увидеть",x:[
 {v:"two",p:'none',u:.6,w:"Гость",t:"Но я ведь и так знаю, что уйду отсюда."},
 {v:"two",p:'none',u:.7,w:"Проводник",t:"Знаешь. Тебе сказали, что за углом горит огонь. Это знание."},
 {v:"lamp",l:4,u:.9,w:"Проводник",t:"А теперь ты видишь его сам."},
 {v:"lamp",l:4,u:1,a:5,w:"",t:"Нет же! Если бы вы знали знанием достоверным."},
 {v:"lamp",l:4,u:1,a:7,w:"",t:"Потом вы увидите его оком достоверности."},
 {v:"two",p:'none',u:1,w:"Проводник",t:"Кто знает так, будто видит, тот и считает иначе."}]},
"102-8":{n:"Финал. Глоток воды",x:[
 {v:"ice",p:'cup',c:1,u:.1,w:"Гость",t:"Жарко. Дай мне воды."},
 {v:"ice",p:'cup',c:.45,u:.15,w:"Проводник",t:"Прохладная?"},
 {v:"two",p:'cup',c:.45,u:.2,w:"Гость",t:"Как хорошо."},
 {v:"wide",p:'cup',c:.45,u:.45,a:8,w:"",t:"Потом в тот день вас непременно спросят о благах."},
 {v:"ice",p:'cup',c:.45,u:.6,w:"Хадис. Ат-Тирмизи, 3358",t:"Первым спросят о здоровом теле и о прохладной воде."},
 {v:"two",p:'cup',c:.3,u:.75,w:"Гость",t:"О воде? Я думал, о золоте."},
 {v:"ice",p:'cup',c:.12,u:.9,w:"",t:"За какой глоток ты сегодня ещё не поблагодарил?"},
 {v:"black",w:"",t:"Подумай."}]},
"99-2":{n:"Серия 1. Земля дрогнула",x:[
 {v:"wide",p:'steps',c:0,u:.2,w:"Старый рынок",t:"Тихий день. Земля держит всех: и прилавок, и купца, и тебя."},
 {v:"two",p:'steps',u:.25,w:"Гость",t:"Она же никуда не денется."},
 {v:"wide",p:'steps',u:.5,q:1,a:1,w:"",t:"Когда земля сотрясётся своим сотрясением."},
 {v:"ground",p:'steps',u:.7,q:1,a:2,w:"",t:"И извергнет земля свою ношу."},
 {v:"two",p:'steps',u:.8,w:"Гость",t:"Что с ней?"},
 {v:"sky",p:'steps',u:.9,w:"Проводник",t:"Этот вопрос есть в суре. Его задаст человек."}]},
"99-5":{n:"Серия 2. Следы",x:[
 {v:"ground",p:'steps',c:.35,u:.35,w:"Гость",t:"Смотри, следы. Кто-то здесь прошёл."},
 {v:"ground",p:'steps',c:.7,u:.45,w:"Проводник",t:"Ветер их сотрёт. А земля запомнит."},
 {v:"wide",p:'steps',c:1,u:.6,a:4,w:"",t:"В тот день она расскажет свои вести."},
 {v:"sky",p:'steps',c:1,u:.7,a:5,w:"",t:"Потому что твой Господь внушит ей."},
 {v:"two",p:'steps',c:1,u:.8,w:"Гость",t:"Значит, и этот рынок расскажет?"},
 {v:"ground",p:'steps',c:1,u:.9,w:"Проводник",t:"И рынок. И твоя дорога домой."}]},
"99-7":{n:"Серия 3. Половина финика",x:[
 {v:"ice",p:'scales',c:.5,u:.2,w:"Гость",t:"Весы. Что он на них взвешивает?"},
 {v:"ice",p:'scales',c:.62,u:.25,w:"Проводник",t:"Пылинку."},
 {v:"two",p:'scales',c:.62,u:.3,w:"Гость",t:"Пылинка ничего не весит."},
 {v:"ice",p:'scales',c:1,u:.5,a:7,w:"",t:"Кто сделал добра весом с пылинку, увидит его."},
 {v:"ice",p:'scales',c:1,u:.65,w:"Хадис. Аль-Бухари, 1417",t:"Пророк ﷺ учил: берегитесь огня хотя бы половиной финика."},
 {v:"wide",p:'scales',c:1,u:.8,w:"Проводник",t:"Не жди, пока сможешь отдать много. Отдай половину финика."}]},
"99-8":{n:"Финал. Другая чаша",x:[
 {v:"ice",p:'scales',c:.5,u:.4,w:"Гость",t:"А другая чаша?"},
 {v:"ice",p:'scales',c:0,u:.6,a:8,w:"",t:"Кто сделал зла весом с пылинку, увидит его."},
 {v:"two",p:'scales',c:0,u:.7,w:"Гость",t:"Но это же мелочь."},
 {v:"ice",p:'scales',c:.2,u:.8,w:"Проводник",t:"На этих весах видно и мелочь."},
 {v:"ice",p:'scales',c:.5,u:.95,w:"",t:"Какую пылинку ты положишь сегодня?"},
 {v:"black",w:"",t:"Подумай."}]},
"104-1":{n:"Серия 1. За спиной",x:[
 {v:"two",p:'chest',c:0,u:.2,w:"Гость",t:"Видишь того торговца? Смешно он ходит."},
 {v:"two",p:'chest',c:0,u:.25,w:"Проводник",t:"Скажи ему это в лицо."},
 {v:"two",p:'chest',c:0,u:.3,w:"Гость",t:"Зачем? Он обидится."},
 {v:"wide",p:'chest',c:0,u:.45,w:"Хадис. Муслим, 2589",t:"Сказать о брате то, что ему неприятно, и есть злословие."},
 {v:"two",p:'chest',c:0,u:.55,w:"Гость",t:"Но я сказал правду!"},
 {v:"two",p:'chest',c:0,u:.65,w:"Проводник",t:"Если правда, это злословие. Если неправда, это клевета."},
 {v:"sky",p:'chest',c:0,u:.85,a:1,w:"",t:"Горе каждому хулителю и насмешнику."}]},
"104-4":{n:"Серия 2. Сундук",x:[
 {v:"ice",p:'chest',c:1,u:.3,a:2,w:"",t:"Он собрал богатство и пересчитывал его."},
 {v:"two",p:'chest',c:1,u:.4,w:"Гость",t:"Зачем столько раз?"},
 {v:"ice",p:'chest',c:.6,u:.5,w:"Проводник",t:"Пока считает, ему спокойно."},
 {v:"wide",p:'chest',c:.6,u:.65,a:3,w:"",t:"Он думает, что богатство увековечит его."},
 {v:"ice",p:'chest',c:0,u:.8,w:"Проводник",t:"Сундук переживёт хозяина."},
 {v:"lamp",l:1,u:1,a:4,w:"",t:"Нет же! Его непременно ввергнут в Сокрушающий огонь."}]},
"104-7":{n:"Серия 3. До самого сердца",x:[
 {v:"lamp",l:2,u:1,a:6,w:"",t:"Огонь Аллаха, разожжённый."},
 {v:"lamp",l:4,u:1,a:7,w:"",t:"Он поднимется до сердец."},
 {v:"two",p:'none',u:.95,w:"Гость",t:"Почему именно до сердец?"},
 {v:"two",p:'none',u:.95,w:"Проводник",t:"Подумай, где начиналась насмешка."},
 {v:"two",p:'none',u:.95,w:"Гость",t:"Не на языке?"},
 {v:"sky",p:'none',u:.9,w:"Проводник",t:"Язык только повторил. Сначала сердце решило, что оно лучше."}]},
"104-9":{n:"Финал. Пока крышка открыта",x:[
 {v:"ice",p:'chest',c:0,u:.8,a:8,w:"",t:"Он сомкнётся над ними."},
 {v:"two",p:'chest',c:0,u:.8,w:"Гость",t:"Закрыто. Уже ничего не вернуть."},
 {v:"ice",p:'chest',c:1,u:.6,w:"Проводник",t:"А твой день ещё открыт."},
 {v:"wide",p:'chest',c:1,u:.5,w:"Хадис. Аль-Бухари, 6477",t:"Человек говорит слово, не подумав, и падает из-за него в огонь."},
 {v:"two",p:'chest',c:1,u:.45,w:"Проводник",t:"Значит, одно слово стоит того, чтобы его удержать."},
 {v:"ice",p:'chest',c:1,u:.4,w:"",t:"О ком ты сегодня промолчишь?"},
 {v:"black",w:"",t:"Подумай."}]},
"93-3":{n:"Серия 1. Тихая ночь",x:[
 {v:"wide",p:'none',u:1,k:1,w:"Ночь. Старый рынок",t:"Рынок опустел. Не слышно ни одного голоса."},
 {v:"two",p:'none',u:1,k:1,w:"Гость",t:"Так тихо, будто о тебе забыли."},
 {v:"sky",p:'none',u:1,k:1,w:"Хадис. Аль-Бухари, 4950",t:"Пророк ﷺ заболел и две или три ночи не вставал на молитву. Одна женщина сказала, что он оставлен."},
 {v:"sky",p:'none',u:.5,k:.4,a:1,w:"",t:"Тогда пришли слова: клянусь утренним светом."},
 {v:"wide",p:'none',u:.35,k:0,a:3,w:"",t:"Не покинул тебя твой Господь и не возненавидел."}]},
"93-5":{n:"Серия 2. Сначала свет",x:[
 {v:"sky",p:'none',u:.3,k:.25,w:"Гость",t:"Ночь закончилась."},
 {v:"two",p:'none',u:.25,k:.1,w:"Проводник",t:"Ночь и не бывает навсегда."},
 {v:"wide",p:'none',u:.2,k:0,a:4,w:"",t:"Последующее для тебя лучше, чем первое."},
 {v:"sky",p:'none',u:.15,k:0,a:5,w:"",t:"И скоро твой Господь одарит тебя, и ты будешь доволен."},
 {v:"two",p:'none',u:.15,k:0,w:"Гость",t:"А если у меня сейчас темно?"},
 {v:"wide",p:'none',u:.1,k:0,w:"Проводник",t:"Вспомни порядок в этой суре: свет, ночь, а потом обещание."}]},
"93-8":{n:"Серия 3. Откуда тебя вывели",x:[
 {v:"lamp",l:1,u:1,k:.4,a:6,w:"Первый огонь",t:"Он нашёл тебя сиротой и дал приют."},
 {v:"lamp",l:2,u:1,k:.3,a:7,w:"Второй огонь",t:"Нашёл ищущим дорогу и повёл."},
 {v:"lamp",l:3,u:1,k:.2,a:8,w:"Третий огонь",t:"Нашёл в нужде и дал достаток."},
 {v:"two",p:'none',u:.9,k:0,w:"Гость",t:"Три напоминания подряд."},
 {v:"two",p:'none',u:.9,k:0,w:"Проводник",t:"Когда тяжело, вспомни, откуда Он уже вывел тебя."}]},
"93-11":{n:"Финал. Передай огонь",x:[
 {v:"two",p:'none',u:.9,k:.2,w:"Гость",t:"И что мне делать с тем, что мне дали?"},
 {v:"lamp",l:1,u:1,k:.3,a:9,w:"",t:"Сироту не притесняй."},
 {v:"lamp",l:2,u:1,k:.3,w:"Хадис. Аль-Бухари, 5304",t:"Кто заботится о сироте, будет в Раю рядом с Пророком ﷺ, как два соседних пальца."},
 {v:"lamp",l:3,u:1,k:.2,a:10,w:"",t:"Просящего не гони."},
 {v:"lamp",l:4,u:1,k:.1,a:11,w:"",t:"И рассказывай о милости твоего Господа."},
 {v:"wide",p:'none',u:.3,k:0,w:"Проводник",t:"Тебе дали приют, дорогу и достаток. Теперь передай дальше."},
 {v:"sky",p:'none',u:.2,k:0,w:"",t:"Кому ты сегодня передашь этот огонь?"},
 {v:"black",w:"",t:"Подумай."}]}};
/* podcast guests: a new episode is one more line at the end */
const POD=[["8DYX05dAx5A", "Юсуф кари", "Алматы", "Читай и поднимайся", 30],
["LrBIaHWCO5Q", "Жуманазар кари", "Астана", "Встать на путь кари", 43],
["utKa_KmUA0k", "Азамжан кари", "Астана", "Если жалеешь ребёнка, не жалей", 34],
["MFgwdciZdpA", "Акжолтай кари", "Алматы", "Что я сделал за 5 лет?", 47],
["MWcoUWcZI9M", "Абылай кари", "Алматы", "Вот бы мои родители пришли к намазу", 38],
["l2DfcPRYZ0s", "Садуакас кари", "Астана", "Свет Корана в трёх поколениях", 41],
["rR2tKUaJmnE", "Серик кари", "Астана", "Путь, ведущий к Корану", 49]],HH="M8 14C2 9.6 1 7.200 1 5.100 1 2.900 2.700 1.500 4.500 1.500 6 1.500 7.300 2.300 8 3.700 8.700 2.300 10 1.500 11.500 1.500 13.300 1.500 15 2.900 15 5.100 15 7.200 14 9.600 8 14Z",
podHtml=()=>`<section class="pod"><h2>${L("Те, кто уже прошёл этот путь")}</h2><p class="s">${L("Подкаст IQRO: сто человек, выучивших Коран, рассказывают о своей судьбе, испытаниях и о том, как справились.")}</p>
 <img class="h100" src="heart100.webp" alt="" loading="lazy"><svg class="hun" viewBox="0 0 400 100" role="img" aria-label="${POD.length} / 100">${Array.from({length:100},(_,i)=>`<path transform="translate(${i%20*20+2} ${Math.floor(i/20)*20+2})" d="${HH}" class="${i<POD.length?"on":""}"/>`).join("")}</svg><p class="cnt"><b>${POD.length}</b> ${lang==="kk"?"/ 100 жүрек":"из 100 сердец"}</p>
 ${POD.map((x,i)=>`<a class="ep" href="https://www.youtube.com/watch?v=${x[0]}" target="_blank" rel="noopener"><span class="no">${i+1}</span><span class="wh"><b>${L(x[3])}</b><span class="s">${L(x[1])}, ${x[2]}, ${x[4]} ${L("мин")}</span></span><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 4.500v15l12.500-7.500z" fill="currentColor"/></svg></a>`).reverse().join("")}
 <a class="all" href="https://www.youtube.com/@iqrokaz/videos" target="_blank" rel="noopener">${L("Все выпуски на YouTube")}</a></section>`;
const SN={103:"Продавец льда",102:"Монеты и глоток воды",99:"Земля помнит",104:"Закрытый сундук",93:"Утро после ночи"},
/* what stands on the stall and runs out during the match, one thing per surah */
TH={"103": ["ice", "Лёд тает.", "пока лёд не растаял", "Лёд растаял", "Лёд замер. Прочитай наизусть", "Лёд не тает."], "102": ["coins", "Монеты убывают.", "пока монеты не кончились", "Монеты кончились", "Счёт остановлен. Прочитай наизусть", "Монеты не убывают."], "99": ["scales", "Весы клонятся.", "пока весы не склонились", "Весы склонились", "Весы замерли. Прочитай наизусть", "Весы не двигаются."], "104": ["chest", "Крышка сундука закрывается.", "пока сундук не закрылся", "Сундук закрылся", "Крышка замерла. Прочитай наизусть", "Крышка не закрывается."], "93": ["lamp", "Лампа догорает.", "пока лампа не погасла", "Лампа погасла", "Лампа горит ровно. Прочитай наизусть", "Лампа не гаснет."]},th=()=>view==="in"?TH[103]:TH[mi(view!=="home"&&S&&S.m||pick||"103-1").s],eps=s=>Object.keys(EP).filter(k=>k.startsWith(s+"-")),opened=s=>eps(s).filter(k=>P.e[k]).length;
const GAP=[1,3,7,14,30],KEY="iqro1",app=document.getElementById("app"),$=i=>document.getElementById(i);
const day=(d=0)=>{const x=new Date();x.setDate(x.getDate()+d);return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,0)+"-"+String(x.getDate()).padStart(2,0)};
const nice=s=>{const[y,m,d]=s.split("-");return new Date(y,m-1,d).toLocaleDateString(lang==="kk"?"kk-KZ":"ru-RU",{day:"numeric",month:"long"})};
const load=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let P=load(KEY)||{m:{},l:{},g:[]},S=load(KEY+"s2"),pick=null,ref=null,saving=Promise.resolve(),G=null,tm=0,view="home",mute=load(KEY+"q")===1,ac=null;
P.e=P.e||{};P.t=P.t||{};
const esc=x=>String(x).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const merge=(a,b)=>{const m={...a.m};for(const k in b.m||{})if(!m[k]||b.m[k].n>m[k].n)m[k]=b.m[k];const g=new Map([...(a.g||[]),...(b.g||[])].map(x=>[x.t,x]));return{m,l:{...a.l,...b.l},e:{...a.e,...b.e},n:(a.n?.at||0)>=(b.n?.at||0)?a.n||b.n:b.n,t:Object.fromEntries([...new Set([...Object.keys(a.t||{}),...Object.keys(b.t||{})])].sort().slice(-60).map(k=>[k,Math.max(a.t?.[k]||0,b.t?.[k]||0)])),g:[...g.values()].sort((x,y)=>x.t-y.t).slice(-100)}};
const save=()=>{put(KEY,P);if(ref){const v=JSON.parse(JSON.stringify(P));saving=saving.then(()=>ref.set(v)).catch(()=>{})}};
const keep=()=>put(KEY+"s2",S);
const mi=id=>M.find(x=>x.id===id),ay=(s,a)=>Q[s].a[a-1],sn=s=>lang==="kk"?Q[s].kn:Q[s].n,name=m=>sn(m.s)+(m.f===1&&m.t===Q[m.s].a.length?"":lang==="kk"?", "+m.f+"–"+m.t+"-аяттар":", аяты "+m.f+"–"+m.t);
const pct=()=>{const c={};for(const s in Q)Q[s].a.flat().forEach(w=>c[w[2]]=w[3]);return Object.keys(P.l).reduce((x,k)=>x+(c[k]||0),0)/N*100};
const fmt=s=>String(Math.floor(s/60)).padStart(2,0)+":"+String(Math.floor(s%60)).padStart(2,0);
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* wooden knocks, no melody */
function knock(f,d=.07,v=.25){if(mute)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type="triangle";o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.5,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
const buzz=x=>{try{navigator.vibrate&&navigator.vibrate(x)}catch(e){}};
/* ---------- 3D ---------- */
let G3=null,lastShot=["hero",{}],flat=/[?&]flat\b/.test(location.search);
const g3=(v,o={})=>{const p=o.pr||th()[0];o={pr:p,q:0,nt:p==="lamp"?.42:0,...(p!=="ice"&&!o.pr?{c:o.ice??.85}:{}),...o};if(p==="lamp"&&o.u!=null&&!o.x)o.u=Math.max(o.u,.9);lastShot=[v,o];document.body.dataset.v=v;if(!G3&&v==="hero"){const n=TH[mi(pick||"103-1").s][0],s=n==="ice"?"":"-"+n,i=$("ph");if(i.dataset.n!==n){i.dataset.n=n;i.previousElementSibling.srcset="poster-wide"+s+".jpg";i.src="poster"+s+".jpg"}}G3&&G3.shot(v,o)};
const lit=()=>{if(!S||!S.st)return 0;const e=S.st.filter(x=>x.k==="ep").length||1;return S.st.slice(0,S.i).filter(x=>x.k==="ep").length/e};
const no3=()=>{document.body.classList.remove("g3");try{G3&&G3.stop()}catch(e){}G3=null};
async function load3(){if(flat||G3)return;try{const m=await import("./scene3d.js");if(flat||G3)return;const old=$("c3"),c=old.cloneNode();old.replaceWith(c);const g=m.start(c,()=>{no3();flat=true},TW);g.onready=()=>{G3=g;document.body.classList.add("g3");g.onstone=()=>{knock(70+Math.random()*70,.22,.35);buzz(10)};g.onbeat=k=>beat(k);if(HT)g.heart(...HT);g.shot(...lastShot);scr()};}catch(e){no3()}}
const scr=()=>G3&&G3.run(view!=="home"||scrollY<innerHeight*.62);addEventListener("scroll",scr,{passive:true});
const seg=(n,t,x)=>`<div class="seg">${esc(x)} ${Array.from({length:t},(_,i)=>`<i class="${i<n?"on":""}"></i>`).join("")}</div>`;
/* ---------- voice: Russian text only, the ayah itself is never synthesised ---------- */
let T=null,vt=0,src=null,how="";
const LN=["Человек продаёт лёд. Покупателей пока нет.","Как думаешь, что он продаёт?","Лёд. Это же видно.","Смотри дольше. Он продаёт то, что уходит, даже когда он стоит на месте.","Клянусь временем.","«Аср» понимают как время вообще и как предвечерние часы, когда день уже уходит.","Он что-то кричит. Слышишь?","Сжальтесь над тем, чей капитал тает!","Пусть подождёт. К вечеру кто-нибудь купит.","Он-то подождёт. Лёд не подождёт.","Поистине, человек в убытке.","Один из прежних учёных рассказывал: смысл этого аята он понял, услышав такого продавца.","Значит, проиграют все?","Все. Кроме тех, кто успел обменять.","Те, кто уверовал.","Кто совершал праведные дела.","Кто заповедал другим истину.","И заповедал другим терпение.","Первые два спасают тебя самого. Вторые два — о тех, кто рядом с тобой.","Бедный продавец. Весь день, и лёд почти растаял.","А твой?","Этот матч забрал","На что уйдёт остальное сегодня?","Подумай.","Лёд растаял, но ты ещё здесь. Начни снова, сынок.","Теперь не спеши. Читай так, чтобы услышало сердце.","Малое, но каждый день. Возвращайся завтра."];
const ctx=()=>ac=ac||new (window.AudioContext||window.webkitAudioContext)();
/* the grandfather recording, one file per phrase of LN */
const CL={},clip=i=>CL[i]=CL[i]||fetch("voice/"+String(i).padStart(2,0)+".mp3").then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).then(b=>ctx().decodeAudioData(b)).catch(e=>{delete CL[i];throw e});
const warm=()=>LN.reduce((p,_,i)=>p.then(()=>clip(i)).catch(()=>{}),Promise.resolve());
const hush=()=>{vt++;try{src&&src.stop()}catch(e){}src=null;try{T&&T.stop()}catch(e){}try{self.speechSynthesis&&speechSynthesis.cancel()}catch(e){}};
const late=(p,ms)=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j(Error("late")),ms))]);
const byRec=t=>{const i=LN.findIndex(x=>t.startsWith(x)),me=vt;if(i<0)return null;return (async()=>{const a=await late(clip(i),6000);if(me!==vt)return;const c=ctx();if(c.state!=="running")await late(c.resume(),1500);if(me!==vt)return;await late(new Promise(ok=>{src=c.createBufferSource();src.buffer=a;src.connect(c.destination);src.onended=ok;src.start()}),a.duration*1e3+4000)})()};
const byPhone=t=>late(new Promise((ok,no)=>{const y=self.speechSynthesis;if(!y||!self.SpeechSynthesisUtterance)return no(Error("none"));const v=y.getVoices().filter(x=>/^ru/i.test(x.lang)),m=v.find(x=>/yuri|юрий|male|dmitri|pavel|maxim/i.test(x.name)&&!/female/i.test(x.name))||v[0],s=new SpeechSynthesisUtterance(t);s.lang="ru-RU";if(m)s.voice=m;s.rate=.82;s.pitch=.6;let on=0;s.onstart=()=>on=1;s.onend=()=>on?ok():no(Error("silent"));s.onerror=no;setTimeout(()=>on||no(Error("nostart")),2500);y.cancel();y.speak(s);byPhone.k=s}),6000+t.length*170);
async function talk(text){hush();const me=vt;if(mute||!text||lang==="kk")return false; /* the recording is in Russian only */how="";
 for(const[n,f]of[["запись дедушки",()=>byRec(text)],["встроенный голос",()=>T&&late(T.speak(text,{voice:"buttery",rate:.82,language:"ru"}),6000+text.length*160)],["голос телефона",()=>byPhone(text)]]){const p=f();if(!p)continue;try{await p;if(me===vt)how=n;return me===vt}catch(e){if(me!==vt)return false;if(n==="встроенный голос"){try{T.stop()}catch(_){}T=null}}}return false}
(async()=>{try{T=await claude.use("tts")}catch(e){}})();
addEventListener("pointerup",()=>{try{ctx().resume();warm();if(self.speechSynthesis){const s=new SpeechSynthesisUtterance(" ");s.volume=0;speechSynthesis.speak(s)}}catch(e){}},{once:true});
/* ---------- drawing ---------- */
const man=(x,y,k,robe,head,o="")=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-26 110C-30 40-22 4 0 0C22 4 30 40 26 110Z" fill="${robe}"/><path d="M4 1C22 6 30 40 26 110H8Z" fill="#000" opacity=".18"/><circle cy="-14" r="15" fill="#5677b0"/>${head}${o}</g>`;
const turban='<path d="M-18-16C-20-36 20-36 18-16C8-22-8-22-18-16Z" fill="#c7d5ec"/><path d="M-15-22Q2-14 17-22" stroke="#91a4c4" stroke-width="3" fill="none"/>';
const hood='<path d="M-19 4C-24-36 24-36 19 4C10-2-10-2-19 4Z" fill="#2c4268"/>',hair='<path d="M-16-10C-20-36 20-36 16-10C8-4-8-4-16-10Z" fill="#141b28"/>';
const iceG=(k)=>`<g><ellipse class="pud" cx="0" cy="3" rx="64" ry="7" fill="#9fd6e4" opacity=".75" style="transform:scaleX(${1.15-k*.7})"/><g class="ice" style="transform:scale(${.25+k*.75},${.06+k*.94})"><path d="M-46 0L-42-66L-8-74L44-68L48 0Z" fill="#c9eef7"/><path d="M12 0L10-71L44-68L48 0Z" fill="#8fcbdc"/><path d="M-42-66L-8-74L44-68L10-62Z" fill="#f4fdff"/><path d="M-32-12L-24-50M-14-20L-10-44" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/></g></g>`;
const VB={hero:"0 0 360 330",wide:"0 -60 360 400",two:"-15 120 210 192",ice:"168 150 170 156",sky:"0 0 360 200",lamp:"60 90 250 230",black:"0 0 1 1"};
const prop=(p,c=1)=>p==="coins"?Array.from({length:Math.max(1,Math.round(c*28))},(_,i)=>`<ellipse cx="${(i%7)*13-39}" cy="${-3-Math.floor(i/7)*6}" rx="9" ry="4" fill="#f2c14e" stroke="#9a6a1c"/>`).join("")
 :p==="cup"?`<path d="M-20-46H20L14 0H-14Z" fill="#c9793f"/><ellipse cy="-46" rx="20" ry="6" fill="#7c3f1d"/><ellipse cy="${-46+(1-c)*8}" rx="${17-(1-c)*3}" ry="4.5" fill="#8fd4e6"/>`
 :p==="scales"?`<path d="M-3 0V-70H3V0ZM-22 0H22V-5H-22Z" fill="#b98a3a"/><g transform="translate(0 -68) rotate(${(c-.5)*24})"><path d="M-46-2H46V2H-46Z" fill="#d9a94e"/><path d="M-46 0L-58 30H-34ZM46 0L34 30H58Z" fill="none" stroke="#d9a94e" stroke-width="2"/><path d="M-60 30H-32Q-46 44-60 30ZM32 30H60Q46 44 32 30Z" fill="#c9973f"/><circle cx="-46" cy="27" r="4" fill="#3b2f2a"/><ellipse cx="46" cy="26" rx="7" ry="4" fill="#8a4a1e"/></g>`
 :p==="lamp"?`${c>.03?`<ellipse cy="-46" rx="${14+c*26}" ry="${14+c*24}" fill="#ffcf5c" opacity=".25"/><path transform="translate(0 -26) scale(${.3+c*.7})" d="M0-46C16-22 12-3 0 0C-12-3-16-22 0-46Z" fill="#ffc94d"/>`:""}<path d="M-34-24H34Q30 0 0 0Q-30 0-34-24Z" fill="#b0602f"/><ellipse cy="-24" rx="34" ry="6" fill="#7c3c1c"/>`
 :p==="chest"?`<path d="M-42-30H42V0H-42Z" fill="#7a4526"/>${c>.3?'<path d="M-36-30Q0-52 36-30Z" fill="#f2c14e"/><path d="M-42-34L-38-66H46L42-34Z" fill="#5b321a"/>':'<path d="M-42-30Q-42-50-24-50H24Q42-50 42-30Z" fill="#8f5530"/>'}<path d="M-5-34H5V-20H-5Z" fill="#e0b04a"/>`:"";
function scene(v,k=1,u=.2,l=0,p="ice",c=1){if(v==="ground")v="wide";if(v==="black")return `<svg viewBox="0 0 1 1"></svg>`;const n=u>.95;
 return `<svg viewBox="${VB[v]}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e7b572"/><stop offset="1" stop-color="#f3d6a0"/></linearGradient><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#3a2030"/><stop offset="1" stop-color="#c4562f"/></linearGradient></defs>
 <rect x="-200" y="-200" width="800" height="700" fill="url(#g1)"/><rect class="sky" x="-200" y="-200" width="800" height="700" fill="url(#g2)" opacity="${u}"/>
 <g class="sun" style="transform:translate(${70+u*190}px,${46+u*92}px)"><circle r="30" fill="#ffe9b0" opacity=".35"/><circle r="20" fill="#fff0c4"/></g>
 <path d="M-200 150H-20V120H40V146H70C70 118 118 118 118 146H150V128H214V150H250V112H300V138H600V360H-200Z" fill="${n?"#5a3527":"#c08a55"}"/>
 <path d="M-200 186H30V168H92V190H238V170H600V400H-200Z" fill="${n?"#472818":"#a56e3f"}"/><path d="M44 240V206C44 190 74 190 74 206V240ZM270 240V208C270 190 302 190 302 208V240Z" fill="#5b341d"/>
 <g class="wk" opacity=".55">${man(0,176,.5,"#6b452c",turban)}${man(34,180,.46,"#8a5a34",hood)}</g>
 <rect x="-200" y="236" width="800" height="300" fill="${n?"#5b3822":"#cf9d62"}"/><path d="M-200 262Q80 246 360 270T600 262V500H-200Z" fill="${n?"#4a2c1a":"#bd8850"}"/>
 ${v==="lamp"?[0,1,2,3].map(i=>`<g transform="translate(${122+i*42} 212)">${i<l?'<circle cy="-14" r="25" fill="#ffd77a" opacity=".28"/><path d="M0-34C14-18 11-4 0-2C-11-4-14-18 0-34Z" fill="#ffcf5c"/><path d="M0-22C6-14 5-5 0-4C-5-5-6-14 0-22Z" fill="#fff6d8"/>':""}<path d="M-17 2C-14 20 14 20 17 2Z" fill="#a9572c"/><path d="M4 2H17C14 16 8 16 2 15Z" fill="#7c3c1c"/><rect x="-6" y="14" width="12" height="60" fill="#5b341d"/></g>`).join("")
 :`<path d="M176 148H336L326 176H186Z" fill="#a8412a"/><path d="M196 148H220L216 176H200ZM246 148H270L268 176H246ZM296 148H318L310 176H294Z" fill="#e9d2a6"/><path d="M190 172V290M322 172V290" stroke="#5b341d" stroke-width="6"/>
 ${man(302,196,.68,"#e3cfa9",turban)}<g transform="translate(244 252)">${p!=="ice"?prop(p,c)+"<!--":iceG(k)}<path class="dr" d="M-30 6q4 8 0 10q-4-2 0-10" fill="#c9eef7"/><path class="dr" style="animation-delay:.7s" d="M22 6q4 8 0 10q-4-2 0-10" fill="#c9eef7"/>${p!=="ice"?"-->":""}</g><path d="M176 254H314V266H176Z" fill="#7a4a28"/><path d="M176 266H314V272H176Z" fill="#4e2c16"/><path d="M190 270V300M302 270V300" stroke="#4e2c16" stroke-width="8"/>
 ${man(62,206,.82,"#b9602f",hair)}${man(112,202,.86,"#7a4d2e",hood)}`}</svg>`}
/* ---------- intention, time, paper ---------- */
/* Meanings of hadith are our own short retellings; numbers and grades were checked on sunnah.com, 22950 in Musnad Ahmad */
const WHY=[["parents","Ради моих родителей","Родителей оденут в два одеяния, дороже всего земного, и скажут: это за то, что ваш ребёнок учил Коран.","Смысл хадиса. Ахмад, 22950. О степени достоверности учёные расходятся"],
["ahl","Хочу быть из людей Корана","Люди Корана — это люди Аллаха, Его приближённые.","Смысл хадиса. Ибн Маджа, 215, хасан"],
["crown","Ради венца чести","В Судный день Коран попросит украсить того, кто был с ним, и на него наденут венец чести и одеяние чести.","Смысл хадиса. Ат-Тирмизи, 2915, хасан"],
["rise","Подниматься с каждым аятом","Знатоку Корана скажут: читай и поднимайся. Его место там, где он прочтёт последний аят.","Смысл хадиса. Абу Дауд, 1464, хасан сахих"],
["shafa","Чтобы Коран заступился за меня","Коран придёт в День воскресения заступником за тех, кто его читал.","Смысл хадиса. Муслим, 804"],
["teach","Учиться и учить других","Лучшие из вас те, кто изучает Коран и обучает ему.","Смысл хадиса. Аль-Бухари, 5027"],
["hard","Мне трудно, но я хочу","Кто читает Коран с трудом и запинается, тому две награды.","Смысл хадиса. Муслим, 798"],
["mean","Понимать, что я читаю в намазе","Чтобы слова доходили до сердца, а не только до языка.",""]];
const GO=[[15,"один короткий урок"],[30,"один-два урока"],[60,"2 подхода по 25 минут"],[180,"6 подходов по 25 минут"],[300,"10 подходов по 25 минут"]];
let I=null,hold=0;
const mins=k=>lang==="kk"?(k<60?k+" минут":k/60+" сағат"):k<60?k+" минут":k===60?"1 час":k===180?"3 часа":"5 часов";
const base=()=>L("Я намереваюсь заучить Коран ради Аллаха и стать тем рабом, которого Он любит. Пусть этот путь поможет мне стать хафизом, понимать Коран и жить по нему, ин ша Аллах.");
function way(i=0){view="in";if(!I)I={w:[...(P.n?.w||[])],own:P.n?.own||"",text:P.n?.text||"",g:P.n?.g||30,re:!!P.n};I.i=i;hush();scrollTo(0,0);
 if(i===0){g3("wide",{cut:1,from:1,ice:.9,u:.55,lit:0});app.innerHTML=`<div class="low">${langs()}<h1>${L("Всё начинается с намерения")}</h1><p>${L("Дела оцениваются по намерениям, и каждому достанется то, что он намеревался.")}</p><p class="src">${L("Смысл хадиса. Аль-Бухари, 1")}</p><button class="go" id="w1">${L("Начать с намерения")}</button><button class="full" id="wskip">${L("Пропустить")}</button></div>`}
 if(i===1){g3("calm",{u:.55});app.innerHTML=`<div class="in">${top2(1)}<h1>${L("Почему ты хочешь выучить Коран?")}</h1><p class="s">${L("Выбери одно или несколько. Или напиши своими словами.")}</p><div class="why">${WHY.map(([k,t,d,s])=>`<button data-w="${k}" aria-pressed="${I.w.includes(k)}"><b>${L(t)}</b><span>${L(d)}</span>${s?`<span class="src">${L(s)}</span>`:""}</button>`).join("")}</div><label for="own">${L("Своими словами")}</label><textarea id="own" maxlength="400" placeholder="${L("Например: хочу читать своим детям")}">${esc(I.own)}</textarea><p class="s" style="margin-top:8px">${L("Это видишь только ты.")}</p><button class="full" id="clr" ${I.w.length||I.own?"":"hidden"} style="margin:0 0 10px">${L("Очистить и выбрать заново")}</button><button class="go" id="w2">${L("Дальше")}</button></div>`}
 if(i===2){g3("lamp",{cut:1,u:1,l:0,ice:.8,lit:.4});I.text=I.text||base();app.innerHTML=`<div class="low">${top2(2)}<h1>${L("Моё намерение")}</h1><label for="txt" class="s" style="font-weight:400;margin-top:0">${L("Прочитай про себя. Можешь изменить слова.")}</label><textarea id="txt" maxlength="600" style="min-height:190px">${esc(I.text)}</textarea><p class="s" style="margin:10px 0">${L("Намерение живёт в сердце. Запись нужна, чтобы возвращаться к нему.")}</p><button id="vow"><i></i><span>${L("Держи, пока не зажгутся огни")}</span></button></div>`}
 if(i===3){g3("calm",{u:.8,lit:1});app.innerHTML=`<div class="in">${top2(3)}<h1>${L("Сколько времени отдашь сегодня?")}</h1><p class="s">${L("Можно сидеть и три часа, и пять. Но не подряд, а подходами: 25 минут и пауза 5 минут. Начни с того, что сможешь делать каждый день.")}</p><div class="goal">${GO.map(([k,t])=>`<button data-g="${k}" aria-pressed="${I.g===k}"><b>${mins(k)}</b><span>${L(t)}</span></button>`).join("")}</div><button class="go" id="w4">${L("Дальше")}</button></div>`}
 if(i===4){g3("calm",{u:.8,lit:1});app.innerHTML=`<div class="in">${top2(4)}<h1>${L("Возьми листок и ручку")}</h1><ol><li>${L("Сядь там, где тебя не отвлекут. Выключи уведомления.")}</li><li>${L("Раздели листок на две части: слева смысл, справа арабский.")}</li><li>${L("Перед каждым аятом выпиши его слова рукой и проговори вслух.")}</li><li>${L("Потом играй: собери аят и прочитай его наизусть.")}</li></ol>${sheet(R(103,1,2),103)}<button class="go" id="w5">${L("Бисмиллях, начинаем")}</button></div>`}}
const top2=(n,x)=>`<div class="bar2"><button id="bk">← ${L(x||"Назад")}</button>${n?seg(n,4,""):""}</div>`;
/* one step back: used by the on-screen button and by the browser's own back */
function back(){clearInterval(tm);clearTimeout(tm);hold=0;hush();
 if(view==="in"){if(I.i>1)way(I.i-1);else if(I.i===1&&!I.re&&!load(KEY+"in"))way(0);else home()}
 else if(view==="pen")look(S.st[S.i]);
 else if(view==="write"){TB=null;home()}
 else{G=null;film.d=null;if(S&&S.fin)S=null;keep();home()}scrollTo(0,0)}
let armed=false;const arm=()=>{if(armed||view==="home"||(view==="in"&&I&&I.i===0))return;try{history.pushState({q:1},"");armed=true}catch(e){}};
addEventListener("popstate",()=>{armed=false;if(view!=="home")back()});
new MutationObserver(arm).observe(app,{childList:true});
const langs=()=>`<div class="two lang" role="group" aria-label="Тіл / Язык">${[["kk","Қазақша"],["ru","Русский"]].map(([k,n])=>`<button data-l="${k}" lang="${k}" aria-pressed="${lang===k}">${n}</button>`).join("")}</div>`;
const sheet=(rs,s,c="")=>`<div class="sheet ${c}">${rs.map(([a,i])=>{const w=ay(s,a)[i];return `<div><em>${esc(gl(w))}</em><span class="ar">${w[0]}</span></div>`}).join("")}</div>`;
function vowed(){P.n={w:I.w,own:I.own.trim(),text:I.text.trim()||base(),g:I.g,at:Date.now()};save();try{navigator.storage?.persist?.()}catch(e){}buzz([20,60,20]);knock(220,.3);way(3)}
function pen(c=""){view="pen";const s=S.st[S.i],m=mi(S.m);app.innerHTML=`<div class="in">${top2(0)}<h1>${L("Выпиши на листок")}</h1><p>${c?L("Вспомни закрытую часть вслух, потом открой и сверь."):L("Пиши рукой, не спеши. Каждое слово проговори вслух три раза.")}</p>${sheet(s.r,m.s,c)}<div class="two"><button data-p="${c==="a"?"":"a"}" aria-pressed="${c==="a"}">${c==="a"?L("Открыть"):L("Закрыть арабский")}</button><button data-p="${c==="b"?"":"b"}" aria-pressed="${c==="b"}">${c==="b"?L("Открыть"):L("Закрыть смысл")}</button></div><button class="go full" id="run">${L("Выписал, собирать")}</button></div>`}
/* time given to the Quran today: counted while the page is open and in use; writing on paper counts too */
let seenAt=Date.now(),tk=0;for(const x of ["pointerdown","keydown"])addEventListener(x,()=>seenAt=Date.now(),true);
setInterval(()=>{if(document.hidden||view==="home"||view==="rest"||view==="ps"||view==="in"||view==="heart")return;if(Date.now()-seenAt>(view==="pen"||view==="write"?6e5:12e4))return;const k=day();P.t[k]=(P.t[k]||0)+1;if(++tk%10===0)put(KEY,P)},1e3);
/* ---------- the heart: every learned word takes one stone away ---------- */
const NW=M.map(m=>Q[m.s].a.slice(m.f-1,m.t).flat().length),TW=NW.reduce((a,b)=>a+b),rng=i=>{const o=NW.slice(0,i).reduce((a,b)=>a+b,0);return Array.from({length:NW[i]},(_,k)=>o+k)};
let HT=null;const freed=()=>M.flatMap((m,i)=>P.m[m.id]?.won?rng(i):[]);
const stones=n=>lang==="kk"?n+" тас түсті":n+(n%10===1&&n%100!==11?" камень упал":n%10>1&&n%10<5&&(n%100<11||n%100>14)?" камня упало":" камней упало");
function flatHeart(off,fall){let sd=5;const R2=()=>(sd=sd*16807%2147483647)/2147483647,all=off.length+fall.length,n=46,gone=Math.round(off.length/TW*n),dn=Math.max(gone,Math.round(all/TW*n)),ps=[];let g=0;while(ps.length<n&&g++<4e3){const x=(R2()*2-1)*1.15,y=(R2()*2-1)*1.15,a=x*x+y*y-1;if(a*a*a-x*x*y*y*y<-.02&&!ps.some(p=>Math.hypot(p[0]-x,p[1]-y)<.2))ps.push([x,y])}
 return `<svg viewBox="-150 -140 300 300" class="fh" aria-hidden="true"><path d="M0 104C-120 26-118-66-58-84C-24-94-6-70 0-54C6-70 24-94 58-84C118-66 120 26 0 104Z" fill="#2258b4"/><path d="M-58-72C-86-62-92-34-84-10" stroke="#8fb0ea" stroke-width="9" fill="none" stroke-linecap="round" opacity=".7"/>${ps.map(([x,y],i)=>i<gone?"":`<path class="${i<dn?"dn":""}" style="animation-delay:${.8+(i-gone)*.12}s" d="M${x*92-17} ${-y*88+3}l7-15 15-3 11 11-4 15-17 5Z" fill="${["#8d8078","#8d94a1","#776b64"][i%3]}"/>`).join("")}</svg>`}
/* the heartbeat (made in code, soft) and the learned words that rise out of the heart on the beat */
const AW=M.flatMap(m=>Q[m.s].a.slice(m.f-1,m.t).flat()),HP=[[28,20],[71,33],[34,45],[71,18],[27,29],[66,46]];let HB=0,HL=[],hv=0;
function thump(k){if(mute)return;try{const c=ctx();if(c.state!=="running")return;const t=c.currentTime+.01,g=c.createGain(),f=c.createBiquadFilter();f.type="lowpass";f.frequency.value=k?330:260;f.connect(g).connect(c.destination);g.gain.setValueAtTime(1e-4,t);g.gain.exponentialRampToValueAtTime(k?.17:.26,t+.018);g.gain.exponentialRampToValueAtTime(1e-4,t+(k?.19:.27));[["sine",k?92:74,1],["triangle",k?205:165,.5]].forEach(([y,q,v])=>{const o=c.createOscillator(),a=c.createGain();o.type=y;o.frequency.setValueAtTime(q*1.35,t);o.frequency.exponentialRampToValueAtTime(q*.62,t+.2);a.gain.value=v;o.connect(a).connect(f);o.start(t);o.stop(t+.3)})}catch(e){}}
function beat(k){const b=$("hw");if(view!=="heart"||!b||document.hidden)return;thump(k);if(k)return;const f=document.querySelector(".fh");f&&f.animate&&!calmQ.matches&&f.animate([{transform:"scale(1)"},{transform:"scale(1.03)"},{transform:"scale(1)"}],420);
 if(HB++%2||HB<2||!HL.length)return;const n=(HB-3)/2,w=AW[HL[n%HL.length]],[x,y]=HP[n%6],e=document.createElement("div");e.className="hw";e.style.cssText=`left:${x}%;top:${y}vh;--x:${50-x}vw;--y:${28-y}vh`;e.innerHTML=`<b class="ar" lang="ar">${w[0]}</b><span>${lang==="kk"?w[4]:w[1]}</span>`;b.append(e);setTimeout(()=>e.remove(),6e3)}
const calmQ=matchMedia("(prefers-reduced-motion:reduce)");
function heartBeat(l){const seen={};HL=l.filter(i=>!seen[AW[i][0]]&&(seen[AW[i][0]]=1));HB=0;clearInterval(hv);try{ctx().resume()}catch(e){}hv=setInterval(()=>{if(view!=="heart")return clearInterval(hv);if(!G3){beat(0);setTimeout(()=>beat(1),210)}},952)}
function heartView(fall,done,off=freed().filter(x=>!fall.includes(x))){view="heart";HT=[off,fall];if(G3)G3.heart(off,fall);g3("heart",{cut:1});scr();heartView.d=done;const n=off.length+fall.length;
 app.innerHTML=`<div class="low hv"><div class="bar2">${fall.length?"<i></i>":`<button id="bk">← ${L("Назад")}</button>`}<button id="mu" style="margin-left:auto" aria-pressed="${mute}">${mute?L("Звук выкл"):L("Звук вкл")}</button></div><div id="hw" aria-hidden="true"></div><div class="fb">${flatHeart(off,fall)}</div><h1>${fall.length?stones(fall.length):L("Моё сердце")}</h1><p>${L("Каждый камень — слово аята, которое ещё не выучено.")} ${lang==="kk"?`Түскені: ${n} / ${TW}.`:`Упало: ${n} из ${TW}.`}</p><p class="ar" style="font-size:24px;line-height:2;color:var(--ice);margin:0;text-align:center">أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ</p><p class="src" style="text-align:center">${L("«Поминанием Аллаха успокаиваются сердца». Смысл аята 13:28")}</p><button class="go" id="hd">${L(fall.length?"Дальше":"К урокам")}</button></div>`;heartBeat(fall.length?fall:off)}
/* ---------- match plan ---------- */
const R=(s,f,t)=>{const r=[];for(let a=f;a<=t;a++)ay(s,a).forEach((w,i)=>r.push([a,i]));return r};
function plan(m){const st=[{k:"w"}];for(let a=m.f;a<=m.t;a++){const r=R(m.s,a,a),ch=r.length>5?[r.slice(0,Math.ceil(r.length/2)),r.slice(Math.ceil(r.length/2))]:[r];
  ch.forEach(c=>{st.push({k:"g",l:1,r:c});if(c.length>1)st.push({k:"g",l:2,r:c})});st.push({k:"g",l:3,r});st.push({k:"say",f:a,t:a});st.push({k:"ep",a})}
 st.push({k:"g",l:3,r:R(m.s,1,m.t),fin:1},{k:"say",f:1,t:m.t,fin:1});if(m.s===103)st.push({k:"ep",a:9,z:1});return st}
function begin(id,only){S={m:id,i:0,st:only?plan(mi(id)).filter(x=>x.fin):plan(mi(id)),el:0,h:0,best:0,T:6};keep();S.st[0].k==="w"?go():count(go)}
function count(cb){view="cnt";let n=3;const f=()=>{g3("calm",{ice:1,u:.2,lit:0});app.innerHTML=`<div class="mid"><p style="text-align:center">${["",L("Начали"),L("Только это"),L("Уберите всё лишнее")][n]||""}</p><div id="cnt">${n}</div>${P.n?`<p class="s" style="text-align:center;margin-top:22px">${esc(P.n.w.length?L(WHY.find(x=>x[0]===P.n.w[0])?.[1]||""):P.n.own||L("Ради Аллаха"))}</p>`:""}</div>`;knock(260+(3-n)*60)};f();clearInterval(tm);tm=setInterval(()=>{if(--n>0)f();else{clearInterval(tm);cb()}},800)}
/* ---------- workbook: the word is dotted, a pen shows the way, the finger writes over it ---------- */
let TB=null;const wordsOf=m=>{const u=new Set();return R(m.s,m.f,m.t).map(([a,i])=>ay(m.s,a)[i]).filter(w=>WR[w[0]]&&!u.has(w[0])&&u.add(w[0]))};
function write(m,done,i=0,solo){view="write";const ws=wordsOf(m);i=Math.min(i,ws.length-1);const w=ws[i],d=WR[w[0]],last=i===ws.length-1;g3("calm",{ice:1,u:.2,lit:0});
 app.innerHTML=`<div class="in wrt">${top2(0,solo?"Назад":"Выйти")}<h1>${L("Рабочая тетрадь")}</h1><p class="s">${L("Обведи слово по точкам, справа налево. Цифра показывает, откуда начать.")}</p>
 <div class="page"><p class="wm"><b>${esc(gl(w))}</b><span>${i+1} / ${ws.length}</span></p><canvas role="img" aria-label="${esc(w[0])}"></canvas><p class="wok" role="status"></p></div>
 <div class="two ctl"><button id="wsh">${L("Показать")}</button><button id="wcl">${L("Стереть")}</button><button id="wdt" aria-pressed="false">${L("Без точек")}</button></div>
 <button class="go full" id="wnx">${last?(!solo?L("Начать урок"):L("Готово")):L("Следующее слово")}</button>${last||solo?"":`<button class="full" id="wgo">${L("Сразу к уроку")}</button>`}</div>`;
 const c=app.querySelector("canvas"),x=c.getContext("2d"),dpr=Math.min(devicePixelRatio||1,2.5),W=c.clientWidth,H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;
 const [b,main,marks]=d,all=[...main,...marks],k=Math.min((W-44)/(b[2]-b[0]),(H-44)/(b[3]-b[1]),1.700),ox=W/2-(b[0]+b[2])/2*k,oy=H/2-(b[1]+b[3])/2*k,X=p=>ox+p[0]*k,Y=p=>oy+p[1]*k,near=Math.max(15,19*k);
 const layer=()=>{const e=document.createElement("canvas");e.width=c.width;e.height=c.height;const q=e.getContext("2d");q.scale(dpr,dpr);q.lineCap=q.lineJoin="round";return q},mask=layer(),tmp=layer(),glyph=layer();
 const t=TB={m,done,i,ws,ink:[],hit:all.map(s=>s[1].map(()=>0)),dots:true,ok:0,demo:0,ready:0};
 const face=()=>{glyph.clearRect(0,0,W,H);glyph.font=`${200*k}px "Amiri Quran"`;glyph.direction="rtl";glyph.textAlign="center";glyph.fillStyle="#1238b8";glyph.fillText(w[0],ox,oy);t.ready=1;draw()};
 const full=s=>s.reduce((a,v)=>a+v,0)/s.length,brush=s=>(s[0]*2+15)*k;
 const trail=(q,p,n)=>{q.beginPath();q.moveTo(X(p[0]),Y(p[0]));if(p.length===1||n===0)q.lineTo(X(p[0])+.01,Y(p[0]));const e=Math.floor(n);for(let j=1;j<=Math.min(e,p.length-1);j++)q.lineTo(X(p[j]),Y(p[j]));if(e<p.length-1&&n>0){const f=n-e,a=p[e],g=p[e+1];q.lineTo(X(a)+(X(g)-X(a))*f,Y(a)+(Y(g)-Y(a))*f)}q.stroke()};
 const reveal=()=>{tmp.clearRect(0,0,W,H);tmp.globalCompositeOperation="source-over";tmp.drawImage(mask.canvas,0,0,W,H);tmp.globalCompositeOperation="source-in";tmp.drawImage(glyph.canvas,0,0,W,H);x.drawImage(tmp.canvas,0,0,W,H)};
 function draw(tip){x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);x.lineCap=x.lineJoin="round";
  /* ruled lines: top of the tall letters, the writing line, the depth of the tails */
  for(const [y,l] of [[-112,.45],[0,1],[62,.45]]){x.globalAlpha=l;x.strokeStyle="#9dbbe8";x.lineWidth=l===1?1.600:1;x.setLineDash(l===1?[]:[5,5]);x.beginPath();x.moveTo(0,oy+y*k);x.lineTo(W,oy+y*k);x.stroke()}x.setLineDash([]);x.globalAlpha=1;
  if(t.ok){x.save();x.shadowColor="#38b9ff";x.shadowBlur=22*dpr*(1-Math.min(1,(performance.now()-t.ok)/1400));x.drawImage(glyph.canvas,0,0,W,H);x.restore();return}
  if(t.dots){x.globalAlpha=.09;x.drawImage(glyph.canvas,0,0,W,H);x.globalAlpha=1;x.fillStyle="#5b7fc9";for(const s of all){const g=s[1];if(g.length===1){x.beginPath();x.arc(X(g[0]),Y(g[0]),Math.max(3.500,6*k),0,7);x.stroke();x.fill();continue}let rest=0,gap=Math.max(7,9*k);for(let j=1;j<g.length;j++){const ax=X(g[j-1]),ay=Y(g[j-1]),dx=X(g[j])-ax,dy=Y(g[j])-ay,l=Math.hypot(dx,dy);for(;rest<l;rest+=gap){x.beginPath();x.arc(ax+dx*rest/l,ay+dy*rest/l,1.900,0,7);x.fill()}rest-=l}}}
  if(!t.demo){x.strokeStyle="#38a9ff";x.globalAlpha=.3;x.lineWidth=5;for(const s of t.ink){x.beginPath();s.forEach((p,j)=>j?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));if(s.length===1)x.lineTo(s[0][0]+.01,s[0][1]);x.stroke()}x.globalAlpha=1}
  reveal();
  if(t.dots&&!t.demo){const n=t.hit.findIndex(h=>full(h)<.6);if(n>=0){const g=all[n][1],a=Math.atan2(Y(g[Math.min(2,g.length-1)])-Y(g[0]),X(g[Math.min(2,g.length-1)])-X(g[0])),px=X(g[0]),py=Y(g[0]);x.fillStyle="#ff4f9a";x.beginPath();x.arc(px,py,10,0,7);x.fill();if(g.length>2){x.save();x.translate(px,py);x.rotate(a);x.beginPath();x.moveTo(20,0);x.lineTo(12,-6);x.lineTo(12,6);x.fill();x.restore()}x.fillStyle="#fff";x.font="700 13px system-ui";x.textAlign="center";x.textBaseline="middle";x.direction="ltr";x.fillText(n+1,px,py+.5);x.textBaseline="alphabetic"}}
  if(tip){/* reed pen */x.save();x.translate(tip[0],tip[1]);x.rotate(.62);x.shadowColor="#0a174055";x.shadowBlur=8*dpr;x.shadowOffsetX=6*dpr;x.fillStyle="#16307a";x.beginPath();x.moveTo(0,0);x.lineTo(-5,-20);x.lineTo(5,-20);x.fill();x.shadowColor="transparent";const g=x.createLinearGradient(-6,0,6,0);g.addColorStop(0,"#8ea6d4");g.addColorStop(.4,"#eef5ff");g.addColorStop(1,"#5f79b4");x.fillStyle=g;x.fillRect(-5.500,-112,11,93);x.fillStyle="#38b9ff";x.fillRect(-5.500,-30,11,5);x.restore()}}
 const clear=()=>{cancelAnimationFrame(t.raf);t.demo=0;t.ok=0;t.ink=[];t.hit=all.map(s=>s[1].map(()=>0));mask.clearRect(0,0,W,H);app.querySelector(".wok").textContent="";draw()};
 const show=()=>{clear();t.demo=1;let s=0,n=0,lift=0,prev=performance.now();const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;const f=now=>{if(TB!==t||view!=="write"||!t.demo)return;const dt=Math.max(0,Math.min(.05,(now-prev)/1e3));prev=now;if(s>=all.length){if((lift+=dt)>1.100){clear();return}draw();t.raf=requestAnimationFrame(f);return}
   const g=all[s][1],mk=s>=main.length;if(lift>0){lift-=dt;draw([X(g[0]),Y(g[0])-lift*60]);t.raf=requestAnimationFrame(f);return}
   n+=dt*(calm?400:mk?34:38);mask.strokeStyle="#000";mask.lineWidth=brush(all[s]);trail(mask,g,Math.min(n,g.length-1));const e=Math.min(n,g.length-1),j=Math.floor(e),q=g[Math.min(j+1,g.length-1)],o=e-j;draw([X(g[j])+(X(q)-X(g[j]))*o,Y(g[j])+(Y(q)-Y(g[j]))*o]);if(n>=g.length-1+(g.length===1?3:0)){s++;n=0;lift=s>=all.length?.01:mk||s===main.length?.1:.16}t.raf=requestAnimationFrame(f)};t.raf=requestAnimationFrame(f)};
 const at=e=>{const r=c.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};let cur=null;
 const add=p=>{const q=cur[cur.length-1];cur.push(p);mask.strokeStyle="#000";mask.lineWidth=Math.max(26,46*k);mask.beginPath();mask.moveTo(...(q||p));mask.lineTo(p[0]+.01,p[1]);mask.stroke();const a=q||p,l=Math.max(1,Math.ceil(Math.hypot(p[0]-a[0],p[1]-a[1])/6));for(let j=1;j<=l;j++){const px=a[0]+(p[0]-a[0])*j/l,py=a[1]+(p[1]-a[1])*j/l;all.forEach((s,n)=>s[1].forEach((g,m)=>{if(!t.hit[n][m]&&Math.hypot(X(g)-px,Y(g)-py)<near)t.hit[n][m]=1}))}};
 c.onpointerdown=e=>{e.preventDefault();if(t.ok)return;if(t.demo)clear();try{c.setPointerCapture(e.pointerId)}catch(_){}cur=[];t.ink.push(cur);add(at(e));draw()};
 c.onpointermove=e=>{if(!cur)return;e.preventDefault();const l=e.getCoalescedEvents?.()||[];for(const v of l.length?l:[e])add(at(v));draw()};
 c.onpointerup=c.onpointercancel=()=>{if(!cur)return;cur=null;const f=t.hit.flat();if(!t.ok&&full(f)>.86&&t.hit.every(h=>full(h)>.5)){t.ok=performance.now();app.querySelector(".wok").textContent=L("Красиво! Прочитай слово вслух.");knock(520);const g=()=>{if(TB!==t||!t.ok)return;draw();if(performance.now()-t.ok<1500)requestAnimationFrame(g)};g()}else draw()};
 t.clear=clear;t.show=show;t.next=()=>{cancelAnimationFrame(t.raf);if(last){TB=null;return done()}if(!solo&&S)S.wi=i+1,keep();write(m,done,i+1,solo);scrollTo(0,0)};t.flip=()=>{t.dots=!t.dots;const e=$("wdt");e.textContent=t.dots?L("Без точек"):L("С точками");e.setAttribute("aria-pressed",!t.dots);clear()};
 (document.fonts?.load?document.fonts.load('40px "Amiri Quran"',w[0]):Promise.resolve()).catch(()=>{}).then(()=>{if(TB!==t)return;face();show()})}
function step(){S.i++;keep();go()}
function go(){hush();clearInterval(tm);clearTimeout(tm);G=null;scrollTo(0,0);const s=S.st[S.i];if(!s)return end();if(s.k==="w")return write(mi(S.m),()=>{S.i++;keep();count(go)},S.wi||0);if(s.k==="g")return s.l===1?look(s):wave(s);if(s.k==="say")return say(s);film(mi(S.m).s+"-"+s.a,step,null,s.a)}
const line=(r,g)=>{const s=mi(S.m).s;return `<div class="text">${r.map(([a,i])=>{const w=ay(s,a)[i];return `<span class="w ar">${w[0]}${g?`<small>${esc(gl(w))}</small>`:""}</span>${i===ay(s,a).length-1?`<span class="num">${a}</span>`:""}`}).join("")}</div>`};
const day3=()=>S&&S.st?.12+.75*S.i/S.st.length:.35;
function look(s){view="look";g3("calm",{ice:1,u:day3(),lit:lit()});app.innerHTML=`<div class="mid">${top2(0,"Выйти")}<h1>${L("Прочитай вслух и запомни")}</h1>${line(s.r,1)}<p class="s">${lang==="kk"?"Кейін сөздер базарға шашылып кетеді. "+L(th()[2])+" ретімен жина.":"Потом слова разбегутся по рынку. Собирай их по порядку, "+th()[2]+"."}</p><button class="go" id="pen">${L("Сначала выписать на листок")}</button><button class="full" id="run">${L("Сразу собирать")}</button><p class="s" style="margin-top:14px"><a href="https://quran.com/${mi(S.m).s}/${s.r[0][0]}" target="_blank" rel="noopener">${L("Послушать чтеца на quran.com")}</a></p></div>`}
/* ---------- what to do, said once per lesson before each kind of round; the clock is not running yet ---------- */
const TASK={1:["Найди слово по переводу","Вверху будет перевод. Нажми арабское слово с таким значением."],2:["Собери аят по порядку","Нажимай слова так, как они идут в аяте: первое, потом второе, потом третье. Перевода вверху не будет."],3:["Собери аят по порядку","Нажимай слова аята одно за другим. Среди них есть чужие, не из этого аята: их не трогай."],4:["Собери весь отрывок по порядку","Нажимай слова всех аятов подряд, от начала до конца. Чужие слова не трогай."]};
function task(k){view="task";S.tkk=k;g3("calm",{ice:1,u:day3(),lit:lit()});app.innerHTML=`<div class="mid">${top2(0,"Выйти")}<p class="tag">${L("Задание")}</p><h1>${L(TASK[k][0])}</h1><p>${L(TASK[k][1])}</p><div class="tdemo" aria-hidden="true">${k===1?`<span class="q">${L("перевод")}</span><b>→</b><span class="w y">✓</span><span class="w">…</span>`:`<span class="w y">1</span><b>←</b><span class="w y">2</span><b>←</b><span class="w y">3</span>${k>2?'<span class="w n">✕</span>':""}`}</div><button class="go" id="tgo">${L("Понятно, начать")}</button></div>`}
/* ---------- real-time wave ---------- */
function wave(s){view="play";const sr=mi(S.m).s,q=s.r.map(([a,i])=>ay(sr,a)[i]),has=new Set(q.map(w=>w[0]));
 let dec=Q[sr].a.flat().filter(w=>!has.has(w[0]));if(dec.length<2)dec=Object.values(Q).flatMap(x=>x.a.flat()).filter(w=>!has.has(w[0]));const dn=s.l===3||q.length<3?2:0,kind=s.fin?4:s.l===1?1:dn?3:2;if(!(S.tk=S.tk||{})[kind])return task(kind);
 G={s,q,p:0,ice:100,co:S.co||0,cards:{},free:shuf([0,1,2,3,4,5]),dec:shuf(dec).slice(0,dn),t0:0,bad:0,last:performance.now(),at:performance.now(),pause:0};
 const eps=S.st.filter(x=>x.k==="ep"&&!x.z).length,ep0=S.st.slice(0,S.i).filter(x=>x.k==="ep"&&!x.z).length;g3("play",{ice:1,from:1,u:day3(),lit:lit()});
 app.innerHTML=`<div class="play fast" id="pl"><div class="hud"><button id="ps">${L("Пауза")}</button><b id="ck">${fmt(S.el)}</b><button id="mu" aria-pressed="${mute}">${mute?L("Звук выкл"):L("Звук вкл")}</button></div><div class="icebox"><svg viewBox="-150 -86 300 104" role="img" aria-label="${L("Ваш запас времени")}">${th()[0]==="ice"?iceG(1):`<g id="tp">${prop(th()[0],1)}</g>`}<path d="M-90 8H90V16H-90Z" fill="#2e4874"/></svg>${seg(ep0+1,eps+1,s.fin?L("Финал"):L("Аят")+" "+s.r[0][0])}<div id="cb"></div></div><div id="ask"><span class="s" id="as"></span><strong id="aw"></strong><div id="got" class="ar"></div></div><div id="fld"></div></div>`;
 deal();ask();cancelAnimationFrame(tm);requestAnimationFrame(tick)}
function deal(){const g=G,want={};for(let i=g.p;i<Math.min(g.p+6-g.dec.length,g.q.length);i++)want["s"+i]=g.q[i];g.dec.forEach((w,i)=>want["d"+i]=w);
 for(const k in g.cards)if(!want[k]){g.free.push(g.cards[k].o);g.cards[k].el.remove();delete g.cards[k]}
 shuf(g.free);for(const k of shuf(Object.keys(want)))if(!g.cards[k]){const o=g.free.shift(),b=document.createElement("button");b.className="c ar";b.dataset.c=k;b.textContent=want[k][0];b.style.left=o%2?"calc(50% + 5px)":"5px";b.style.top=`calc(${Math.floor(o/2)*33.3}% + 6px)`;$("fld").append(b);g.cards[k]={el:b,o,w:want[k],ph:Math.random()*6}}}
function ask(){const g=G,one=g.s.l===1;clearTimeout(g.say);$("as").classList.remove("err");$("as").textContent=one?L("Найди слово"):(lang==="kk"?`${g.q.length} сөздің ${g.p+1}-сі`:`Слово ${g.p+1} из ${g.q.length}`);$("aw").textContent=one?gl(g.q[g.p]):L(g.s.fin?"Собери весь отрывок по порядку":"Собери аят по порядку");$("got").textContent=g.q.slice(0,g.p).slice(-4).map(w=>w[0]).join(" ")}
/* a wrong tap is explained in words */
function wrong(k){const g=G,e=$("as");e.classList.add("err");e.textContent=g.bad>1?L("Подсказка: нужное слово светится"):k[0]==="d"?L("Этого слова нет в аяте"):g.s.l===1?L("Это другое слово аята"):L("Это слово из аята, но его очередь позже");clearTimeout(g.say);g.say=setTimeout(()=>{if(G===g&&g.p<g.q.length)ask()},2600)}
function hint(){const c=G.cards["s"+G.p];if(c&&!c.gl){c.gl=1;c.el.classList.add("glow");S.h++}}
function tick(n){const g=G;if(!g||view!=="play")return;const d=Math.min((n-g.last)/1e3,.1);g.last=n;if(!g.pause&&!document.hidden){S.el+=d;g.t0+=d;g.ice-=d*100/(S.T*4.5);
  for(const k in g.cards){const c=g.cards[k];c.ph+=d*(.9+g.co*.04);c.el.style.transform=`translate(${Math.sin(c.ph)*4}px,${Math.cos(c.ph*1.3)*4}px)`}
  if(g.t0>S.T*1.6)hint();const k=Math.max(g.ice,0)/100;G3&&G3.ice(k);const e=document.querySelector(".ice"),tp=$("tp"),kq=Math.round(k*40)/40;if(e){e.style.transform=`scale(${.25+k*.75},${.06+k*.94})`;document.querySelector(".pud").style.transform=`scaleX(${1.15-k*.7})`}else if(tp&&!G3&&g.kq!==kq){g.kq=kq;tp.innerHTML=prop(th()[0],kq)}$("pl").style.background=k<.3?"#182f58":"";$("ck").textContent=fmt(S.el);
  if(g.ice<=0){S.T=Math.min(S.T*1.35,11);S.co=0;G=null;knock(90,.4);buzz(200);view="melt";g3("calm",{ice:0,heat:.8});th()[0]==="ice"?talk("Лёд растаял, но ты ещё здесь. Начни снова, сынок."):hush();app.innerHTML=`<div class="mid">${top2(0,"Выйти")}<h1>${L(th()[3])}</h1><p>${L("Посмотри на аят ещё раз. Рынок станет чуть спокойнее.")}</p>${line(g.s.r,1)}<button class="go" id="run">${L("Ещё раз")}</button></div>`;return}}
 requestAnimationFrame(tick)}
function tap(b){const g=G,k=b.dataset.c,c=g.cards[k];if(!c||g.pause||g.p>=g.q.length)return;const w=g.q[g.p];
 if(c.w[0]===w[0]){const me="s"+g.p;if(k!==me){const x=g.cards[me];g.cards[k]=x;if(x)x.el.dataset.c=k;g.cards[me]=c}
  S.T=Math.max(1.8,Math.min(11,S.T*.75+Math.min(g.t0,8)*1.9*.25));g.t0=0;g.bad=0;clearTimeout(g.say);$("as").classList.remove("err");g.p++;g.co++;S.co=g.co;S.best=Math.max(S.best||0,g.co);g.ice=Math.min(100,g.ice+24);P.l[w[2]]=1;knock(300+Math.min(g.co,14)*28);buzz(12);G3&&G3.hit();
  const cb=$("cb");cb.innerHTML=g.co>1?`${g.co}<small>${L("подряд")}</small>`:"";cb.classList.remove("p");void cb.offsetWidth;cb.classList.add("p");
  if(g.p===g.q.length){$("got").textContent=g.q.slice(-4).map(x=>x[0]).join(" ");$("as").textContent=L("Собрано");$("aw").textContent="";deal();g.pause=1;save();setTimeout(()=>{if(G===g)step()},650);return}
  deal();ask()}
 else{g.bad++;g.co=S.co=0;$("cb").textContent="";g.ice-=13;G3&&G3.miss();knock(120,.16);buzz([30,40,30]);b.classList.add("no");setTimeout(()=>b.classList.remove("no"),260);if(g.bad>1)hint();wrong(k)}}
function say(s,open){view="say";g3("calm",{ice:1,u:day3(),lit:lit()});if(open)hush();else if(!s.n)talk("Теперь не спеши. Читай так, чтобы услышало сердце.");const m=mi(S.m);app.innerHTML=`<div class="mid">${top2(0,"Выйти")}<h1>${open?L("Сравни с тем, что прочитал"):L(th()[4])}</h1>${open?line(R(m.s,s.f,s.t)):`<p>${lang==="kk"?(s.f===s.t?s.f+"-аят":s.f+"–"+s.t+"-аяттар"):s.f===s.t?"Аят "+s.f:"Аяты "+s.f+"–"+s.t}${L(", вслух, не торопясь. Здесь скорость не важна.")}</p>`}${open?`<div class="two"><button id="bad">${L("Была ошибка")}</button><button class="go" id="ok" style="min-height:48px;font-size:17px">${L("Без ошибок")}</button></div>`:`<button class="go" id="op">${L("Прочитал, проверить")}</button>`}</div>`}
function said(ok){const s=S.st[S.i],m=mi(S.m);if(s.fin)S.win=ok;else if(!ok&&(s.n||0)<2)S.st.splice(S.i+1,0,{k:"g",l:1,r:R(m.s,s.f,s.t).slice(0,99)},{...s,n:(s.n||0)+1});step()}
/* ---------- story ---------- */
function film(id,done,words,a){view="film";const e=EP[id];if(!e){g3("calm",{lit:lit()});app.innerHTML=`<div class="mid"><h1>${lang==="kk"?a+"-аят ашылды":"Аят "+a+" открыт"}</h1><p class="s">${L("Смысл по словам. История продолжится чуть дальше.")}</p>${line(R(mi(S.m).s,a,a),1)}<button class="go" id="sk">${L("Дальше")}</button></div>`;film.d=done;return}
 P.e[id]=1;save();film.d=done;let i=0;const su=+id.split("-")[0],no=eps(su).indexOf(id)+1;const sh=()=>{const x=e.x[i];if(!x||view!=="film")return;const p=e.x[i-1]||x,t=L(x.t).replace("%T",lang==="kk"?(S?Math.max(1,Math.round(S.el/60))+" минут":"бірнеше минут"):S?(k=>k+(k%10===1&&k%100!==11?" минуту":k%10>1&&k%10<5&&(k%100<11||k%100>14)?" минуты":" минут"))(Math.max(1,Math.round(S.el/60))):"несколько минут");
  g3(x.v,{cut:!i||p.v!==x.v,from:!i||p.v!==x.v?p.i??0:null,ice:x.i??0,u:x.u??1,l:x.l||0,lit:opened(su)/4,pr:x.p||(x.v==="lamp"?"none":"ice"),c:x.c,q:x.q||0,nt:x.k||0,x:1});scr();
  app.innerHTML=`<div class="film ${x.v==="black"?"blk":""}"><div style="overflow:hidden;position:relative">${seg(no,4,lang==="kk"?"4-тен "+no+"-бөлім":"Серия "+no+" из 4")}<button id="vo" ${lang==="kk"?"hidden":""} aria-pressed="${!mute}" style="position:absolute;right:12px;top:12px;font-size:15px">${mute?L("Голос выкл"):L("Голос вкл")}</button><button id="sk" style="position:absolute;right:12px;top:${lang==="kk"?12:66}px;font-size:15px">${L("Пропустить")}</button>${scene(x.v,p.i??1,p.u??0,x.l,x.p,x.c)}</div><div class="cap"><div class="t">${x.a?`<p class="ar">${ay(su,x.a).map(w=>w[0]).join(" ")}</p>`:""}<em>${esc(L(x.w||""))}</em><strong ${x.v==="black"?'style="font-size:40px;text-align:center;padding-top:30px"':""}>${esc(t)}</strong></div><div class="tl" role="group" aria-label="${L("Перемотка истории")}">${e.x.map((_,n)=>`<button data-t="${n}" class="${n<i?"was":n===i?"cur":""}" aria-label="${n+1} / ${e.x.length}" ${n===i?'aria-current="step"':""}><i></i></button>`).join("")}</div><div class="two ctl"><button id="pv">← ${L("Назад")}</button><button id="hl" aria-pressed="false">${L("Пауза")}</button><button id="nx">${i<e.x.length-1?L("Дальше")+" →":L("Готово")}</button></div></div></div>`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const I=document.querySelector(".ice"),u=x.u??1,k=x.i??0;if(I){I.style.transform=`scale(${.25+k*.75},${.06+k*.94})`;document.querySelector(".pud").style.transform=`scaleX(${1.15-k*.7})`}const y=document.querySelector(".sun");if(y){y.style.transform=`translate(${70+u*190}px,${46+u*92}px)`;document.querySelector(".sky").style.opacity=u}}));
  clearTimeout(tm);film.z=0;const run=film.k=(film.k||0)+1,min=Math.max(3400,1700+(t.length+(x.a?50:0))*62),t0=Date.now(),nxt=()=>{if(view==="film"&&run===film.k&&film.d===done)film.n()};
  if(mute||!t||lang==="kk"){hush();tm=setTimeout(nxt,min)}else (/^Этот урок/.test(t)?(hush(),Promise.resolve(false)):talk(t)).then(ok=>{if(view!=="film"||run!==film.k||film.d!==done)return;tm=setTimeout(nxt,ok?(x.v==="black"?1800:900)+(x.a?1500:0):Math.max(600,min-(Date.now()-t0)))})};
 film.n=()=>{clearTimeout(tm);hush();if(++i<e.x.length)sh();else{const d=film.d;film.d=null;d&&d()}};
 /* go to a line and tell it again; hold stops the voice and the clock on the same line */
 film.to=n=>{film.k++;clearTimeout(tm);hush();i=Math.max(0,Math.min(n,e.x.length-1));sh()};film.b=()=>film.to(i-1);film.r=()=>film.to(i);
 film.h=()=>{if(film.z)return film.r();film.z=1;film.k++;clearTimeout(tm);hush();const b=$("hl");b.textContent=L("Слушать");b.setAttribute("aria-pressed",true)};
 clearInterval(tm);sh()}
function end(){view="end";g3("calm",{ice:.3,u:.9,lit:1});const m=mi(S.m);if(!S.fin){S.fin=Date.now();const o=P.m[m.id]||{n:0,lv:0},due=!o.won||!o.next||o.next<=day(),lv=S.win?(o.won?Math.min(o.lv+(due?1:0),4):0):0;S.nw=!!S.win&&!o.won;/* an extra repeat before the day does not push the date away */P.m[m.id]={n:o.n+1,lv,won:!!S.win||!!o.won,next:S.win&&!due?o.next:day(GAP[lv])};P.g.push({t:S.fin,v:2,m:m.id,s:Math.round(S.el),h:S.h,b:S.best||0,w:S.win?1:0});save();keep()}
 if(S.nw&&!S.hv){S.hv=1;keep();return heartView(rng(M.indexOf(m)),()=>end())}
 const g=P.g.find(x=>x.t===S.fin)||{};if(!S.tk){S.tk=1;talk("Малое, но каждый день. Возвращайся завтра.")}app.innerHTML=`<div class="pad"><h1>${S.win?L("Отрывок ваш"):L("Почти. Завтра закрепим")}</h1><p class="s">${esc(name(m))}. ${L("Следующий повтор")}: ${nice(P.m[m.id].next)}.</p><div class="stat"><div><b>${fmt(S.el)}</b><span class="s">${L("в потоке")}</span></div><div><b>${S.best||0}</b><span class="s">${L("лучшая серия подряд")}</span></div><div><b>${S.h}</b><span class="s">${L("подсказок")}</span></div></div><h2>${L("Хочется ещё урок?")}</h2><div class="two">${[L("Да, хочу ещё"),L("Нет, хватит")].map((x,i)=>`<button data-f="${i}" aria-pressed="${g.f===i}" ${g.f===i?'style="background:var(--sand);color:#0b1527"':""}>${x}</button>`).join("")}</div><button class="go full" id="hm">${L("На рынок")}</button><button class="full" id="br">${L("Перерыв 3 минуты")}</button></div>`}
function rest(){view="rest";g3("sky",{u:.8});document.body.dataset.v="calm";S=null;keep();const e=Date.now()+18e4;app.innerHTML=`<div class="mid"><h1>${L("Встаньте от телефона")}</h1><div id="t">03:00</div><p>${L("Пройдитесь, потяните спину, посмотрите вдаль.")}</p><button class="go" id="hm">${L("К следующему уроку")}</button></div>`;clearInterval(tm);tm=setInterval(()=>{const l=Math.max(0,(e-Date.now())/1e3);if($("t"))$("t").textContent=fmt(Math.ceil(l));if(!l)clearInterval(tm)},500)}
function home(){view="home";I=null;setTimeout(scr);clearInterval(tm);clearTimeout(tm);G=null;const un=S&&!S.fin;if(!pick)pick=un?S.m:!P.g.some(x=>x.v===2)&&!home.x?"103-1":(M.find(m=>!P.m[m.id])||M[0]).id;home.x=1;g3("hero",{ice:.85,u:.42,lit:opened(mi(pick||"103-1").s)/4});const m=mi(pick),lr=M.filter(x=>P.m[x.id]).sort((a,b)=>P.m[a.id].next<P.m[b.id].next?-1:1),fr=freed().length,ep=eps(m.s);
 app.innerHTML=`<div class="hero"><img class="lg" src="logo-home.webp" alt="IQRO"></div><div class="pad home${P.n?"":" non"}">${langs()}${P.n?`<div class="day"><p><span>${L("Сегодня с Кораном")}</span><b>${Math.floor((P.t[day()]||0)/60)} / ${P.n.g} ${lang==="kk"?"мин":"мин"}</b></p><div><i style="width:${Math.min(100,(P.t[day()]||0)/.6/P.n.g)}%"></i></div></div>`:""}<h1>${esc(name(m))}</h1><p>${L(th()[1])} ${L("Собирай слова аята по порядку, читай наизусть и открывай историю.")}</p>
 ${P.n?"":`<button class="nyt" id="wre"><img src="heart100.webp" alt=""><span><i>${L("Рекомендуем")}</i><b>${L("Начать с намерения")}</b><em>${L("Реши, ради чего ты учишь Коран. С этим легче не бросить.")}</em></span></button>`}${un&&S.m===pick?`<button class="go" id="cont">${L("Продолжить урок")}</button><button class="full" id="play">${L("Начать заново")}</button>`:`<button class="go" id="play">${L("Играть")}</button>${un?`<button class="full" id="cont">${L("Продолжить:")} ${esc(name(mi(S.m)))}</button>`:""}`}<button class="full" id="wbk">${L("Рабочая тетрадь")}</button><button class="full" id="know">${L("Уже знаю, сразу финал")}</button>
 ${P.n?`<blockquote>${esc(P.n.text)}${P.n.w.length||P.n.own?`<p class="src" style="margin:10px 0 0">${esc([...P.n.w.map(k=>L(WHY.find(x=>x[0]===k)?.[1]||"")),P.n.own].filter(Boolean).join(". "))}</p>`:""}<button id="wre">${L("Изменить намерение и время")}</button></blockquote>`:""}
 <button class="full hb" id="ht"><span>${L("Моё сердце")}</span><b>${lang==="kk"?`${fr} / ${TW} тас түсті`:`упало ${fr} из ${TW} камней`}</b></button>
 <h2>${L("Голос")}</h2><p class="s" id="vs" role="status">${lang==="kk"?"Қазақша дауыс әлі жазылмаған. Хикая әзірге жазумен жүреді.":L("Историю и советы рассказывает дедушка.")}</p><button class="full" style="margin-top:0" id="vt" ${lang==="kk"?"hidden":""}>${mute?L("Включить и проверить"):L("Проверить голос")}</button>
 <h2>${lang==="kk"?"«"+L(SN[m.s])+"» хикаясы":"История «"+SN[m.s]+"»"}</h2><div class="list">${ep.map(k=>`<button data-e="${k}" ${P.e[k]?"":"disabled style=opacity:.55"}><span>${esc(L(EP[k].n))}</span><span class="s">${P.e[k]?L("смотреть"):k==="103-9"?L("за всю суру"):lang==="kk"?k.split("-")[1]+"-аят үшін":"за аят "+k.split("-")[1]}</span></button>`).join("")}</div><p class="s">${m.s===103?L("Рассказ о продавце приводит ар-Рази в тафсире. Диалог Гостя и Проводника придуман."):L("Хадисы переданы по смыслу, номера указаны в сериях. Диалог Гостя и Проводника придуман.")}</p>
 ${podHtml()}
 ${lr.length?`<h2>${L("Мои уроки")}</h2><p class="s">${L("Повторять можно в любой день, сколько хочешь.")}</p>${lr.map(x=>{const n=P.m[x.id].next<=day();return `<div class="les ${n?"now":""}"><b>${esc(name(x))}</b><span class="s">${n?L("пора повторить"):L("следующий повтор")+" "+nice(P.m[x.id].next)}</span><div class="two"><button data-r="${x.id}">${L("Прочитать наизусть")}</button><button data-full="${x.id}">${L("Пройти заново")}</button></div></div>`}).join("")}`:""}
 <h2>${L("Другие отрывки")}</h2><div class="list">${M.map(x=>`<button data-m="${x.id}" aria-pressed="${x.id===pick}"><span>${esc(name(x))}</span><span class="s">${esc(L(SN[x.s]))}</span></button>`).join("")}</div>
 <div class="stat"><div><b>${Object.keys(P.l).length}</b><span class="s">${L("слов встретили")}</span></div><div><b>≈${pct().toFixed(1).replace(".",",")}%</b><span class="s">${L("текста Корана из этих слов")}</span></div><div><b>${P.g.length}</b><span class="s">${L("уроков")}</span></div></div>
 ${P.g.length?`<button class="full" id="copy">${L("Скопировать мои результаты")}</button>`:""}<p class="s" style="margin-top:14px">${L("Пробная версия. Перевод слов и тексты серий должен проверить устаз.")}</p></div>`}
app.addEventListener("pointerdown",e=>{const b=e.target.closest(".c");if(b&&G){e.preventDefault();tap(b)}});
app.addEventListener("input",e=>{if(!I)return;if(e.target.id==="own"){I.own=e.target.value;$("clr").hidden=!I.w.length&&!I.own}if(e.target.id==="txt")I.text=e.target.value});
/* press and hold: the fires light one by one */
const letGo=()=>{if(!hold)return;hold=0;const i=document.querySelector("#vow i");if(i)i.style.transform="";G3&&G3.shot("lamp",{l:0})};
app.addEventListener("pointerdown",e=>{if(!e.target.closest("#vow"))return;e.preventDefault();document.activeElement?.blur?.();const t0=hold=performance.now();let n=0;const f=t=>{if(hold!==t0||view!=="in")return;const p=Math.min(1,(t-t0)/3200),i=document.querySelector("#vow i");if(i)i.style.transform=`scaleX(${p})`;const l=Math.min(4,Math.floor(p*4.2));if(l>n){n=l;knock(200+l*50,.12);buzz(15);G3&&G3.shot("lamp",{l})}if(p<1)requestAnimationFrame(f);else{hold=0;setTimeout(()=>view==="in"&&vowed(),700)}};requestAnimationFrame(f)});
for(const x of ["pointerup","pointercancel"])addEventListener(x,letGo);
/* swipe the picture or use the arrow keys to move through the story */
let sw=null;app.addEventListener("pointerdown",e=>{sw=view==="film"&&film.d&&$("nx")&&!e.target.closest("button")?[e.clientX,e.clientY]:null});
addEventListener("pointerup",e=>{if(!sw||view!=="film"||!$("nx"))return;const x=e.clientX-sw[0],y=e.clientY-sw[1];sw=null;if(Math.abs(x)>50&&Math.abs(x)>Math.abs(y)*1.5)x<0?film.n():film.b()});
addEventListener("keydown",e=>{if(view!=="film"||!$("nx"))return;if(e.key==="ArrowRight")film.n();else if(e.key==="ArrowLeft")film.b()});app.addEventListener("contextmenu",e=>{if(e.target.closest("#vow"))e.preventDefault()});
app.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.w){const k=I.w.indexOf(d.w);k<0?I.w.push(d.w):I.w.splice(k,1);b.setAttribute("aria-pressed",k<0);$("clr").hidden=!I.w.length&&!I.own}else if(d.g){I.g=+d.g;for(const x of app.querySelectorAll("[data-g]"))x.setAttribute("aria-pressed",x===b)}else if(d.t!=null)film.to(+d.t);else if(d.p!=null)pen(d.p);else if(b.id==="vow"){if(e.detail===0)vowed()}
 else if(d.l){lang=d.l;try{localStorage.setItem("iqro1lang",lang)}catch(x){}document.documentElement.lang=lang;hush();view==="in"?way(0):home()}else if(d.c){if(e.detail===0&&G)tap(b)}else if(d.m){pick=d.m;home();scrollTo(0,0)}else if(d.r)begin(d.r,1);else if(d.full)begin(d.full);else if(d.e)film(d.e,()=>{home()});
 else if(d.f){const g=P.g.find(x=>x.t===S.fin);if(g){g.f=+d.f;save()}end()}
 else({ht:()=>heartView([],()=>{home();scrollTo(0,0)}),hd(){const f=heartView.d;HT=null;f&&f()},bk:back,clr(){I.w=[];I.own="";I.text="";way(1)},w1:()=>way(1),w2:()=>way(2),w4(){if(P.n){P.n.g=I.g;save()}way(4)},w5(){put(KEY+"in",1);home();scrollTo(0,0)},wskip(){put(KEY+"in",1);home()},wre:()=>way(1),pen:()=>pen(),wsh:()=>TB.show(),wcl:()=>TB.clear(),wdt:()=>TB.flip(),wnx:()=>TB.next(),wgo(){const d=TB.done;TB=null;d()},wbk(){write(mi(pick),()=>{home();scrollTo(0,0)},0,1);scrollTo(0,0)},play:()=>begin(pick),know:()=>begin(pick,1),cont:()=>count(go),run:()=>{hush();wave(S.st[S.i])},tgo(){(S.tk=S.tk||{})[S.tkk]=1;keep();wave(S.st[S.i])},op:()=>say(S.st[S.i],1),ok:()=>said(true),bad:()=>said(false),nx:()=>film.n(),pv:()=>film.b(),hl:()=>film.h(),sk(){clearTimeout(tm);hush();const f=film.d;film.d=null;f&&f()},hm(){if(S&&S.fin)S=null;keep();pick=null;home()},br:rest,
  async vt(){mute=false;put(KEY+"q",0);const o=$("vs");o.textContent=L("Говорю…");const ok=await talk("Малое, но каждый день. Возвращайся завтра.");if($("vs")!==o)return;o.textContent=ok?L("Прозвучало: ")+how+L(". Не слышно? Прибавьте громкость и выключите беззвучный режим."):L("Не получилось включить голос. Проверьте интернет и попробуйте ещё раз.")},
  vo(){mute=!mute;put(KEY+"q",mute?1:0);if(mute)hush();b.textContent=mute?L("Голос выкл"):L("Голос вкл");if(!mute&&view==="film")film.r()},
  mu(){mute=!mute;put(KEY+"q",mute?1:0);b.textContent=mute?L("Звук выкл"):L("Звук вкл");b.setAttribute("aria-pressed",mute)},
  ps(){if(!G)return;G=null;keep();view="ps";app.innerHTML=`<div class="mid"><h1>${L("Пауза")}</h1><p>${L(th()[5])}</p><button class="go" id="cont">${L("Продолжить")}</button><button class="full" id="hm">${L("Выйти, урок сохранится")}</button></div>`},
  copy(){const x=P.g.map(g=>`${new Date(g.t).toLocaleString("ru-RU")}; ${name(mi(g.m))}; ${fmt(g.s)}; ${g.v===2?"серия "+g.b:"на боссе "+g.b}; подсказок ${g.h}; ${g.w?"взят":"не взят"}; ещё урок: ${g.f===0?"да":g.f===1?"нет":"—"}`).join("\n");navigator.clipboard.writeText(x).then(()=>b.textContent=L("Скопировано"),()=>b.textContent=L("Не удалось скопировать"))}}[b.id]||(()=>{}))()});
if(S&&S.fin)S=null;if(!P.n&&!load(KEY+"in")&&!P.g.length)way(0);else home();(window.__intro||Promise.resolve()).then(load3);
(async()=>{try{const u=await claude.use("user"),db=await claude.use("db");if(!u||!db)return;const id=await u.id();if(!id)return;const r=db.doc("data/users/"+id+"/state"),x=await r.get();if(x.metadata?.fromCache&&!x.exists)return;if(x.exists)P=merge(P,x.data());ref=r;if(P.g.length||Object.keys(P.l).length)save();if(view==="home"||(view==="in"&&I&&!I.i&&P.n))home()}catch(e){}})();
window.__t={get G3(){return G3},WR,get TB(){return TB},LN,get how(){return how},get G(){return G},get v(){return view},get S(){return S}};
}