const $=id=>document.getElementById(id)
const icons={date:'M3 5h18v16H3z M3 10h18 M7 3v4 M17 3v4',person:'M3 21a8 8 0 0 1 16 0 M11 3a4 4 0 1 0 .01 0 M18 4q6 4 0 8 M20 15q3 2 3 6',globe:'M12 2a10 10 0 1 0 .01 0 M12 2q-9 10 0 20q9-10 0-20 M2 12h20',left:'M22 12H2l7-7 M2 12l7 7',right:'M2 12h20l-7-7 M22 12l-7 7',grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'}
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[e.dataset.i]+'"/></svg>')
$('sun').innerHTML='<g stroke="currentColor" fill="none" stroke-width="1.6"><path d="M4 37H76 M13 42H67 M23 33a17 17 0 0 1 34 0"/>'+Array.from({length:17},(_,i)=>'<path transform="rotate('+((i-8)*10)+' 40 34)" d="M40 13V'+(i%2?6:1)+'"/>').join('')+'</g>'
$('hamb').onclick=()=>$('menu').classList.toggle('open')
$('menu').onclick=()=>$('menu').classList.remove('open')
let current=0,photo=0,lang=0,filter=0,tab=0
const t=s=>s.split('|')[lang]||s.split('|')[0], photos=['qalereya13',3,31,'qalereya1','qalereya6',29,17,'qalereya10','qalereya16','restoran4',28,13,15,14,'qalereya11','qalereya9','restoran3','qalereya15',5,6,7,8,9,10,16]
function slide(n){current=(current+n+4)%4;$('scene').innerHTML='<img src="'+photos[current]+'.webp" alt="Sun City Naftalan">';$('num').textContent='0'+(current+1);document.querySelector('.track div').style.width=(current+1)*25+'%'}
function openModal(html,cls=''){$('modal').className=cls;$('content').innerHTML=html;if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0}
function showPhoto(n){photo=(n+photos.length)%photos.length;openModal('<img src="'+photos[photo]+'.webp" alt="Sun City '+(photo+1)+'"><div class="controls"><button class="circle" onclick="showPhoto(photo-1)">←</button>'+(photo+1)+' / '+photos.length+'<button class="circle" onclick="showPhoto(photo+1)">→</button></div>','photo')}
document.onkeydown=e=>{if($('modal').open&&$('modal').className==='photo'&&['ArrowRight','ArrowLeft'].includes(e.key))showPhoto(photo+(e.key==='ArrowRight'?1:-1))}
$('modal').onclick=e=>{if(e.target===$('modal'))$('modal').close()}
const rooms=[
['Standard',2,23,135,'İki ayrı çarpayı|Twin beds|Две отдельные кровати'],
['Deluxe Queen',2,25,222,'Balkon və ikinəfərlik çarpayı|Balcony and queen bed|Балкон и двуспальная кровать'],
['Superior',2,23,205,'Bağ mənzərəsi|Garden view|Вид на сад'],
['Triple Room',3,27,254,'Üç nəfərlik otaq, bağ mənzərəsi|Three sleeping places, garden view|Три спальных места, вид на сад'],
['Deluxe Triple',3,27,254,'Hovuz və park mənzərəsi|Pool and park view|Вид на бассейн и парк'],
['Family Suite',6,50,380,'İki otaq, hovuz və park mənzərəsi|Two rooms, pool and park view|Две комнаты с видом на бассейн и парк']]
const services=[
['Naftalan','Naftalan vannaları|Naftalan baths|Нафталановые ванны','Proqram həkim konsultasiyası ilə başlayır. Həkim müayinədən sonra prosedurların uyğunluğunu və seansların sayını müəyyən edir.|The programme begins with a consultation. A doctor assesses suitability and sets the number of sessions.|Программа начинается с консультации. Врач определяет, подходят ли процедуры, и назначает число сеансов.',16],
['SPA','Sunshine SPA','Masaj üçün vaxt seçin, türk hamamı və fin saunasından istifadə şərtlərini öyrənin. Masajın qiymətini rezervasiya zamanı dəqiqləşdirin.|Ask about massage times, the Turkish bath and Finnish sauna. Confirm massage fees when booking.|Уточните время массажа и условия посещения хаммама и финской сауны. Стоимость массажа уточняйте при бронировании.',15],
['Hovuzlar|Pools|Бассейны','Açıq və qapalı hovuzlar|Indoor and outdoor pools|Крытые и открытый бассейны','Açıq hovuz mövsümi işləyir. İlboyu fəaliyyət göstərən qızdırılan qapalı hovuz böyüklər üçündür.|The outdoor pool is seasonal. The heated indoor pool is open year-round for adults.|Открытый бассейн работает в сезон. Крытый бассейн с подогревом доступен взрослым круглый год.',3],
['Tibbi mərkəz|Medical centre|Медцентр','Sun Medical','Mərkəzdə həkim konsultasiyası, fizioterapiya, palçıq və parafin prosedurları təklif olunur. Paketə daxil olan xidmətləri əvvəlcədən soruşun.|The centre offers consultations, physiotherapy, mud and paraffin treatments. Check which services your package includes.|В центре доступны консультации, физиотерапия, грязевые и парафиновые процедуры. Уточните состав пакета заранее.',14]]
const questions=[
['Gəliş və çıxış saatları necədir?|When is check-in and check-out?|Во сколько заезд и выезд?','Gəliş saat 14:00-dan başlayır. Çıxışı 12:00-a planlaşdırın. Gec çıxış üçün qəbul şöbəsi ilə danışın.|Check-in starts at 14:00. Plan to check out by noon. Ask reception about late check-out.|Заезд с 14:00. Планируйте выезд к 12:00. Поздний выезд согласуйте с администрацией.'],
['Qiymətə nə daxildir?|What is included?|Что входит в цену?','Standart tarifə səhər yeməyi, qapalı hovuz, sauna və idman zalı daxildir. Tam pansion və tibbi xidmətlər seçilən paketdən asılıdır.|The standard rate includes breakfast, indoor pool, sauna and gym. Full board and medical services depend on your package.|Стандартный тариф включает завтрак, крытый бассейн, сауну и тренажёрный зал. Пансион и процедуры зависят от пакета.'],
['Uşaqlar üçün şərait varmı?|Are children welcome?|Можно ли с детьми?','Oyun meydançası və uşaq guşəsi var. Beşik və əlavə çarpayı üçün yaşları bildirərək əvvəlcədən sorğu göndərin.|There is a playground and a children’s corner. Request cots or extra beds in advance, specifying ages.|Есть площадка и детский уголок. Заранее запросите кроватку или дополнительное место, указав возраст детей.'],
['Transfer və parkinq varmı?|Transfers and parking?|Трансфер и парковка?','Bakı və Gəncədən transfer sifariş etmək mümkündür. Otelin yaxınlığında ödənişsiz parkinq var.|Request a transfer from Baku or Ganja. Free parking is available nearby.|Можно заказать трансфер из Баку или Гянджи. Рядом есть бесплатная парковка.'],
['Rezervasiyanı ləğv edə bilərəm?|Can I cancel?|Можно отменить бронь?','Otelin ümumi qaydasına görə gəlişə ən azı 72 saat qalmış ləğv pulsuzdur. Xüsusi tariflərin şərtlərini ayrıca yoxlayın.|The general policy allows free cancellation at least 72 hours before arrival. Check promotional rates separately.|По общему правилу отмена бесплатна минимум за 72 часа до заезда. У специальных тарифов могут быть другие условия.']]
const guest=n=>n+' '+t('qonaq|'+(n==1?'guest':'guests')+'|'+(n==1?'гость':n<5?'гостя':'гостей'))
const date=d=>d.toISOString().slice(0,10),next=s=>date(new Date(Date.parse(s)+86400000))
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Baku'}).format(new Date())
$('arrival').min=$('arrival').value=today;$('departure').min=$('departure').value=next(today)
function linkDates(a,b){$(a).onchange=()=>{if($(a).value){$(b).min=next($(a).value);if($(b).value<$(b).min)$(b).value=$(b).min}}}
linkDates('arrival','departure')
function guests(n){return [1,2,3,4,5,6].map(i=>'<option value="'+i+'" '+(n==i?'selected':'')+'>'+guest(i)+'</option>').join('')}
function buttons(id,items,sel,fn){$(id).innerHTML=items.map((item,i)=>'<button class="'+(sel===i?'active':'')+'" onclick="'+fn+'('+i+')">'+t(item)+'</button>').join('')}
function renderRooms(f){filter=f;buttons('filters',['Hamısı|All|Все',guest(2),guest(3),guest(6),t('Seçimim|My stay|Мой выбор')+' · '+guest($('guests').value)],f,'renderRooms')
$('cards').innerHTML=rooms.map(([name,n,size,price,desc],i)=>f===0||(f===4?n>=+$('guests').value:n===[0,2,3,6][f])?'<button onclick="reserve('+i+')"><img loading="lazy" src="'+(i+5)+'.webp" alt="'+name+'"><h3>'+name+'</h3><p>'+guest(n)+' · '+size+' m²<br>'+t(desc)+'</p><strong>'+t(price+' ₼-dan|From '+price+' ₼|От '+price+' ₼')+'<span>↗</span></strong></button>':'').join('')}
$('guests').onchange=()=>renderRooms(4)
$('bar').onsubmit=e=>{e.preventDefault();renderRooms(4);$('rooms').scrollIntoView()}
function service(i){tab=i;buttons('tabs',services.map(x=>x[0]),i,'service');let [,name,desc,pic]=services[i];$('service').src=pic+'.webp';$('st').textContent=t(name);$('sd').textContent=t(desc);$('ask').onclick=()=>reserve(-1,t(name))}
function render(){lang=$('language').selectedIndex;document.documentElement.lang=['az','en','ru'][lang];document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('guests').innerHTML=guests($('guests').value||2);renderRooms(filter);service(tab)
$('times').innerHTML=['Səhər yeməyi|Breakfast|Завтрак','Nahar|Lunch|Обед','Şam yeməyi|Dinner|Ужин'].map((v,i)=>'<div>'+t(v)+'<span>'+['07:30 – 10:00','13:00 – 15:00','18:30 – 20:30'][i]+'</span></div>').join('')
$('questions').innerHTML=questions.map(([q,a])=>'<details><summary>'+t(q)+'</summary><p>'+t(a)+'</p></details>').join('')}
$('grid').innerHTML=[1,2,4,8,9,10].map(i=>'<button onclick="showPhoto('+i+')"><img loading="lazy" src="'+photos[i]+'.webp" alt="Sun City '+(i+1)+'"></button>').join('')
$('language').onchange=render;render()
function reserve(i=-1,topic=''){
let n=+$('guests').value
openModal('<form id="request" class="panel"><h3>'+t('Rezervasiya sorğusu|Booking enquiry|Запрос на бронь')+'</h3>'+topic+'<label>'+t('Gəliş|Arrival|Заезд')+'<input type="date" id="start" required min="'+today+'" value="'+$('arrival').value+'"></label><label>'+t('Çıxış|Departure|Выезд')+'<input type="date" id="end" required value="'+$('departure').value+'"></label><label>'+t('Qonaqlar|Guests|Гости')+'<select id="count">'+guests(n)+'</select></label><label>'+t('Otaq|Room|Номер')+'<select id="choice"></select></label><div id="summary"></div><p class="note">'+t('WhatsApp-da hazır mesaj açılacaq. Rezervasiya otelin təsdiqindən sonra qüvvəyə minir.|WhatsApp will open a draft. Your reservation requires hotel confirmation.|В WhatsApp откроется черновик. Бронь действительна только после подтверждения отелем.')+'</p><button class="gold">'+t('WhatsApp-da soruşun|Ask on WhatsApp|Спросить в WhatsApp')+' ↗</button></form>')
linkDates('start','end');$('start').onchange()
function choices(){
$('choice').innerHTML=rooms.map(([name,cap],j)=>'<option value="'+j+'" '+(j==i?'selected':'')+'>'+name+' · '+guest(cap)+'</option>').join('');if(i<0)$('choice').value=rooms.findIndex(r=>r[1]>=n);summary()}
function summary(){const j=+$('choice').value;const [,cap,size,price,desc]=rooms[j];$('summary').innerHTML='<img alt="'+rooms[j][0]+'" src="'+(j+5)+'.webp"><p>'+size+' m² · '+t(desc)+'</p>'+(cap<+$('count').value?t('Bir otaq kifayət etmir. Daha böyük otaq seçin.|Choose a larger room for this group.|Выберите более вместительный номер.'):'');$('request').querySelector('button').disabled=cap<+$('count').value}
choices();$('choice').onchange=summary;$('count').onchange=summary
$('request').onsubmit=e=>{e.preventDefault();const msg=[t('Salam! Bu tarixlər üçün boş yer və yekun qiyməti bildirə bilərsiniz?|Hello! Please confirm availability and the total price for this stay.|Здравствуйте! Подскажите наличие и итоговую стоимость проживания.'),rooms[+$('choice').value][0],$('start').value+' — '+$('end').value,guest($('count').value),topic].join('\n');window.open('https://wa.me/994102558444?text='+encodeURIComponent(msg),'_blank','noopener')}}

