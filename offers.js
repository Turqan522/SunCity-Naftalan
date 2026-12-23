packs[2][2]='qalereya54'
packs.push(
['Yeddi gecəlik şəfa|Seven-night wellness stay|Семь ночей в Нафталане','2026 təklifi · Ən azı 7 gecə. Tam pansion, konsultasiya və həkim təyinatı ilə prosedurlar.|2026 offer · At least 7 nights. Full board, consultation and clinician-directed procedures.|Предложение 2026 · От 7 ночей. Полный пансион, консультация и процедуры по назначению.', 'qalereya67'],
['Erkən rezervasiya|Early booking|Раннее бронирование','30 gün əvvəl sifariş üçün 15% endirimi soruşun. Təklif 31.12.2026-dək göstərilib.|Ask about 15% off for booking 30 days ahead. Offer listed through 31 Dec 2026.|Уточните скидку 15% за 30 дней. Предложение указано до 31.12.2026.', 'qalereya13'],
['Ailəvi istirahət|Family escape|Семейный отдых','Fərdi sorğu · Ailə svitası, uşaq bufeti və əlavə yataq üçün qiymət alın.|Custom request · Ask for a family suite, children’s buffet and extra bed.|По запросу · Семейный люкс, детский буфет и дополнительное место.', 'qalereya16'],
['İki nəfərlik SPA|Spa for two|СПА для двоих','Fərdi sorğu · Balkonlu otaq, iki nəfərlik masaj vaxtı və şam yeməyini birlikdə soruşun.|Custom request · Enquire about a balcony room, massages for two and dinner.|По запросу · Номер с балконом, массаж для двоих и ужин.',15],
['Aktiv həftəsonu|Active weekend|Активные выходные','Fərdi sorğu · İki gecə, səhər yeməyi, fitnes və qrup məşqləri üçün plan qurun.|Custom request · Plan two nights, breakfast, gym access and a group class.|По запросу · Две ночи, завтрак, зал и групповое занятие.', 'qalereya76'])
const offerFacts=[
['Səhər bufeti|Breakfast buffet|Завтрак','Qapalı hovuz, sauna və fitnes|Indoor pool, sauna and gym|Крытый бассейн, сауна и зал','Nahar və şam yeməyinin qiymətini ayrıca soruşun.|Ask about lunch and dinner prices separately.|Обед и ужин уточняйте отдельно.'],
['Gündə 3 yemək|Three meals a day|Три приёма пищи','07:30–10:00 · 13:00–15:00 · 18:30–20:30','İçkilərin və ayrıca menyunun qiymətə daxil olub-olmadığını soruşun.|Check drinks and à la carte charges.|Уточните напитки и блюда по меню.'],
['Fərdi təklif|Individual quote|По запросу','İlkin müayinə və konsultasiya|Initial examination and consultation|Осмотр и консультация','Otaq və prosedurların qiymətlərini ayrı alın.|Ask for room and treatment costs separately.|Запросите раздельную стоимость номера и процедур.'],
['7+ gecə · Tam pansion|7+ nights · Full board|От 7 ночей · Пансион','Gəncə hava limanından transfer təklifdə göstərilib.|The offer lists transfer from Ganja airport.|Указан трансфер из аэропорта Гянджи.','Tanışlıq proqramıdır. Seans sayını həkim təyin edir. 2027 tarixlərini ayrıca təsdiqləyin.|Introductory stay. The doctor sets session counts. Confirm 2027 dates separately.|Ознакомительная программа. Число сеансов определяет врач. Уточните даты 2027 года.'],
['30+ gün əvvəl|30+ days ahead|За 30+ дней','Səhər yeməyi · Bütün otaq növləri|Breakfast · All room types|Завтрак · Все категории','Boş yerlər məhduddur. Pulsuz ləğv gəlişə ən azı 30 gün qalmış mümkündür. Endirim büdcədən çıxılmır.|Limited availability. Free cancellation at least 30 days before arrival. Estimate excludes discount.|Места ограничены. Бесплатная отмена минимум за 30 дней. Скидка в расчёт не входит.'],
['6 nəfərədək|Up to six guests|До шести гостей','İki otaq və oyun meydançası|Two rooms and a playground|Две комнаты и площадка','Beşik və əlavə yataq yaşa və mövcudluğa görə verilir.|Cots and extra beds depend on age and availability.|Кроватки и места зависят от возраста и наличия.'],
['2 qonaq|2 guests|2 гостя','Deluxe Queen · Sunshine SPA','Masaj vaxtını, qiymətini və masa sifarişini otel təsdiqləyir.|The hotel confirms massage times, fees and dining reservations.|Отель подтвердит время массажа, цену и столик.'],
['2 gecə|2 nights|2 ночи','Fitnes və hovuz|Gym and pool|Зал и бассейн','Yoqa və aerobika üçün həftəlik cədvəli və ödənişi soruşun.|Ask for weekly yoga and aerobics times and fees.|Уточните расписание йоги и аэробики и стоимость.']]
const offerGroups=[['Hamısı|All|Все',[0,1,3,5,6,7,2,4]],['Qalma və yemək|Room & meals|Проживание',[0,1]],['Otelin təklifləri|Hotel offers|Акции отеля',[3,4]],['Fərdi sorğular|Custom requests|По запросу',[2,5,6,7]]]
let offerGroup=0
function offerList(k){offerGroup=k;buttons('offernav',offerGroups.map(g=>g[0]),k,'offerList')
$('packcards').innerHTML=offerGroups[k][1].map(i=>{let [n,d,p]=packs[i],f=offerFacts[i];return `<article class="packcard"><img loading="lazy" src="${p}.webp" alt="${L(n)}"><div><small>${L(offerGroups.find((g,j)=>j&&g[1].includes(i))[0])}</small><h3>${L(n)}</h3><p>${L(d)}</p><ul>${f.map(x=>`<li>${L(x)}</li>`).join('')}</ul>${[3,4].includes(i)?`<a class="link" href="https://suncitynaftalan.az/az/teklifler/${i===3?'yeddi-gecelik-sefa-paketi':'erken-rezervasiya-15-endirim'}" target="_blank" rel="noopener">${L('Rəsmi şərtlər ↗|Official terms ↗|Условия отеля ↗')}</a>`:''}<button class="gold" onclick="planOffer(${i})">${L('Tarix seç →|Select dates →|Выбрать даты →')}</button></div></article>`}).join('')}
function planOffer(i){journey(i,({5:5,6:1})[i]??-1);if(i===6)draft.adults=2;if(i===5)draft.adults=Math.max(2,draft.adults);adjustOffer(i);wizard()}
function adjustOffer(i){
draft.pack=i
const addDays=(s,n)=>date(new Date(Date.parse(s)+86400000*n))
const duration=Math.max(1,night(draft.start,draft.end)||1)
if(i===4&&draft.start<addDays(today,30)){draft.start=addDays(today,30);draft.end=addDays(draft.start,duration)}
if(i===3&&duration<7)draft.end=addDays(draft.start,7)
if(i===7)draft.end=addDays(draft.start,2)
}
function offerValid(){return !(draft.pack===3&&night(draft.start,draft.end)<7||draft.pack===4&&night(today,draft.start)<30||draft.pack===7&&night(draft.start,draft.end)!==2||draft.pack===6&&draft.adults+draft.children!==2)}
function offerRule(){return L(['','','','Bu təklif üçün ən azı 7 gecə seçin.|Choose at least seven nights.|Выберите минимум 7 ночей.','Gəliş ən azı 30 gün sonra olmalıdır.|Choose arrival at least 30 days ahead.|До заезда должно быть не менее 30 дней.','','Bu sorğu iki qonaq üçündür.|This request is for two guests.|Запрос для двоих.','Bu plan iki gecə üçündür.|This plan is for two nights.|План на две ночи.'][draft.pack])}
function offerInit(){if(!$('offernav'))$('packcards').insertAdjacentHTML('beforebegin','<div class="topics" id="offernav"></div>');offerList(offerGroup)}
const priorWizard=wizard
wizard=function(){priorWizard();const el=$('request')||$('content').querySelector('.panel')
if(step===0||step===1||step===3)el.querySelector('.steps').insertAdjacentHTML('afterend',`<div class="notice"><b>${L(packs[draft.pack][0])}</b> · ${L(offerFacts[draft.pack][0])} · ${draft.start} — ${draft.end} <br>${L(offerFacts[draft.pack][2])}</div>`)
if(step===1&&!offerValid()){el.querySelector('.wizard-nav button.gold').disabled=true;el.querySelector('.wizard-nav').insertAdjacentHTML('beforebegin',`<div class="notice">${offerRule()} <button class="link" onclick="goStep(0)">${L('Tarixlərə qayıt|Edit dates|Изменить даты')}</button></div>`)}}

