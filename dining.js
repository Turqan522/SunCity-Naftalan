const diningGroups=['Hamısı|All|Все','Səhər yeməyi|Breakfast|Завтрак','Salatlar və qəlyanaltılar|Salads & starters|Салаты и закуски','İsti yeməklər|Hot dishes|Горячее','Desertlər|Desserts|Десерты','Meyvələr|Fruit|Фрукты']
const dishes=[
[1,42,'İsti səhər bufeti|Hot breakfast selection|Горячий завтрак',1.55,70,55],
[3,31,'Brüssel kələmi|Brussels sprouts|Брюссельская капуста',2,66,69],
[2,40,'Ağ pendir|White cheese|Брынза',2.5,4,48],
[4,49,'Tiramisu|Tiramisu|Тирамису',2.1,90,54],
[5,41,'Ağ və qırmızı gilas|Yellow and red cherries|Жёлтая и красная черешня',2,55,74],
[3,33,'Ət və düyü|Meat and rice|Мясо с рисом',1.7,64,62],
[1,35,'Qatıq|Yoghurt|Йогурт',1.9,56,60],
[2,40,'Servelat kolbasası|Cervelat slices|Сервелат',2.1,53,47],
[3,46,'Doldurulmuş qabaq|Stuffed courgette|Фаршированный кабачок',1.5,49,64],
[4,39,'Kremli pirojnalar|Cream pastries|Пирожные с кремом',1.9,24,62],
[5,49,'Portağal dilimləri|Orange slices|Дольки апельсина',2,40,40],
[1,42,'Sosislər|Breakfast sausages|Сосиски',2.4,94,62],
[2,35,'Xiyar və pomidor|Cucumber and tomato|Огурцы и помидоры',2.4,85,75],
[3,44,'Bişmiş tərəvəzlər|Cooked vegetables|Овощи горячего буфета',1.85,60,60],
[4,37,'Şokoladlı tort|Chocolate cake|Шоколадный торт',2.2,82,70],
[5,49,'Çiyələk|Strawberries|Клубника',2.7,39,19],
[1,45,'Çörək və un məmulatları|Bread and baked goods|Хлеб и выпечка',1.8,25,54],
[2,35,'Yaşıl salat yarpaqları|Mixed salad leaves|Салатная зелень',2.1,78,40],
[4,38,'Qədəhdə desertlər|Dessert cups|Десерты в бокалах',1.7,61,46],
[1,40,'Xama|Sour cream|Сметана',2.5,30,62],
[5,49,'Qreypfrut|Grapefruit|Грейпфрут',2.6,29,65],
[4,37,'Şirin rulet|Sweet roll|Сладкий рулет',2.8,52,79],
[2,40,'Dilimlənmiş pendir|Sliced cheese|Сырная нарезка',2.5,85,34],
[4,39,'Çiyələkli şirniyyat|Strawberry pastry|Выпечка с клубникой',2.4,64,72]]
const selectedDishes=new Set()
let dishGroup=0,menuPart=0
const menuNote='Fotolar otelin açıq bufetindən nümunələrdir. Gündəlik çeşid və qiymətlər dəyişə bilər. Tərkibi və allergenləri restoranla dəqiqləşdirin.|Photos show examples from the hotel buffet. Daily selection and prices may vary. Confirm ingredients and allergens with the restaurant.|На фото примеры шведского стола. Ассортимент и цены меняются. Состав и аллергены уточняйте в ресторане.'
function dishPhoto(i){const [,p,name,z,x,y]=dishes[i];return `<div class="dishpic"><img loading="lazy" src="qalereya${p}.webp" alt="${L(name)}" style="transform:scale(${z});transform-origin:${x}% ${y}%;object-position:${x}% ${y}%"></div>`}
function drawDishes(k){dishGroup=k;buttons('dishgroups',diningGroups,k,'drawDishes');const text=$('dishquery').value.trim().toLocaleLowerCase(document.documentElement.lang)
$('dishgrid').innerHTML=dishes.map(([g,p,name],i)=>!k||g===k?L(name).toLocaleLowerCase(document.documentElement.lang).includes(text)?`<article><button class="dishmain" onclick="dishDetail(${i})">${dishPhoto(i)}<span>${L(name)} ↗</span></button><button class="pickdish" aria-pressed="${selectedDishes.has(i)}" onclick="pickDish(${i})">${selectedDishes.has(i)?'✓ '+L('Seçildi|Selected|Выбрано'):'+ '+L('Sorğuya əlavə et|Add to enquiry|В запрос')}</button></article>`:'':'').join('')||`<p>${L('Uyğun yemək tapılmadı.|No matching dishes.|Блюдо не найдено.')}</p>`
$('mealbtn').textContent=L('Restorana sorğu|Dining enquiry|Запрос в ресторан')+' ('+selectedDishes.size+') ↗'}
function pickDish(i){if(selectedDishes.has(i))selectedDishes.delete(i);else selectedDishes.add(i);drawDishes(dishGroup)}
function dishDetail(i){const [g,p,n]=dishes[i];openModal(`<div class="panel"><small>${L(diningGroups[g])}</small><h3>${L(n)}</h3><img class="mealphoto" src="qalereya${p}.webp" alt="${L(n)}"><p class="note">${L(menuNote)}</p><button class="gold" onclick="pickDish(${i});modal.close()">${L(selectedDishes.has(i)?'Sorğudan sil|Remove from enquiry|Убрать из запроса':'Sorğuya əlavə et|Add to enquiry|Добавить в запрос')}</button></div>`)}
const mealSlots=['Səhər yeməyi · 07:30–10:00|Breakfast · 07:30–10:00|Завтрак · 07:30–10:00','Nahar · 13:00–15:00|Lunch · 13:00–15:00|Обед · 13:00–15:00','Şam yeməyi · 18:30–20:30|Dinner · 18:30–20:30|Ужин · 18:30–20:30']
function mealEnquiry(){
openModal(`<form class="panel" id="mealForm"><h3>${L('Restorana sorğu|Dining enquiry|Запрос в ресторан')}</h3><label>${L('Tarix|Date|Дата')}<input id="mealDate" type="date" required min="${today}" value="${$('arrival').value||today}"></label><label>${L('Yemək vaxtı|Meal|Время')}<select id="mealTime">${mealSlots.map(n=>`<option>${L(n)}</option>`).join('')}</select></label><label>${L('Qonaq sayı|Guests|Гости')}<select id="mealN">${selectN(1,20,+$('guests').value)}</select></label><div class="topics" id="mealList"></div><p class="note">${L('WhatsApp-da mesaj açılacaq. Yeməkləri, qiyməti və masanı restoran təsdiqləyir.|WhatsApp will open a draft. The restaurant confirms dishes, prices and the table.|Откроется черновик WhatsApp. Блюда, цену и столик подтверждает ресторан.')}</p><button class="gold">WhatsApp ↗</button></form>`)
function mealList(){$('mealList').innerHTML=[...selectedDishes].map(i=>`<button type="button" data-id="${i}">${L(dishes[i][2])} ×</button>`).join('')}
mealList();$('mealList').onclick=e=>{if(e.target.dataset.id){pickDish(+e.target.dataset.id);mealList()}}
$('mealForm').onsubmit=e=>{e.preventDefault();wa([L('Salam, bu tarixdə masa, menyu və qiymətləri dəqiqləşdirmək istəyirəm.|Hello, please confirm table availability, menu and prices.|Здравствуйте, уточните наличие столика, меню и цены.'),$('mealDate').value,$('mealTime').value,guest(+$('mealN').value),...[...selectedDishes].map(i=>L(dishes[i][2]))].join('\n'))}}
function renderDining(k){
menuPart=k;buttons('mealnav',['Foto menyu|Photo menu|Фотоменю','Saatlar və məkanlar|Hours & venues|Время и залы','Xüsusi menyu|Dietary options|Особое меню'],k,'renderDining')
$('visualmenu').hidden=k!==0;$('venues').hidden=k!==1;$('food').querySelector('.moreinfo').hidden=k!==2
if(k===0)drawDishes(dishGroup)}
function diningInit(){
if(!$('mealnav')){
const old=$('food').querySelector('div')
$('food').insertAdjacentHTML('afterbegin','<div id="foodtop"></div><div class="topics" id="mealnav"></div><div id="visualmenu"><div id="menufilter"><input type="search" id="dishquery"><button class="gold" id="mealbtn" onclick="mealEnquiry()"></button></div><div class="topics" id="dishgroups"></div><p id="menuwarning"></p><div id="dishgrid"></div></div><div id="venues"><div id="venueinfo"></div></div>')
$('venues').prepend(old);$('food').querySelector(':scope > img').remove();$('dishquery').oninput=()=>drawDishes(dishGroup)}
$('foodtop').innerHTML=`<small>Sun City · Naftalan</small><h2>${L('Restoran menyusu|Restaurant menu|Меню ресторана')}</h2>`
$('dishquery').placeholder=L('Yemək axtar|Search dishes|Поиск блюд');$('dishquery').setAttribute('aria-label',$('dishquery').placeholder)
$('menuwarning').textContent=L(menuNote)
$('venueinfo').innerHTML=`<img src="qalereya34.webp" alt="Sun City">${facts([['Əsas zal · 300|Main hall · 300|Главный зал · 300','Səhər və axşam bufeti|Breakfast and dinner buffet|Шведский стол утром и вечером'],['Bağ terası · 80|Garden terrace · 80|Терраса · 80','Ayrıca menyu ilə nahar|À la carte lunch|Обед по меню'],['Hovuz barı · 40|Pool bar · 40|Бар у бассейна · 40','Şirələr və qəlyanaltılar|Juices and snacks|Соки и закуски'],['Lobbi barı · 20|Lobby bar · 20|Лобби-бар · 20','Çay, qəhvə və sərin içkilər|Tea, coffee and soft drinks|Чай, кофе и напитки']])}`
$('venues').querySelector('h2').textContent=L('Yemək saatları|Meal times|Время питания')
$('food').querySelector('.moreinfo button.outline').onclick=mealEnquiry
renderDining(menuPart)}
const renderV3=render
render=function(){renderV3();hotelPage(hotelIndex);offerInit();diningInit()}
$('language').onchange=render;render()

for(const [group,ids] of [[4,Array.from({length:20},(_,i)=>31+i)],[3,[54,59,67,70,74,76]],[1,[77]]]){
for(const id of ids){const idx=photos.push(qpic(id))-1;galleryGroups[group][1].push(idx);galleryGroups[0][1].push(idx)}}
gallery(gindex)
