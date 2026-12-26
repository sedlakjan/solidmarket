'use strict';
const {store, products, categories} = window.SOLID;
const $ = selector => document.querySelector(selector);
const panel = $('#panel');
const words = {
  sk:{
    gallery:'U nás v predajni', enlarge:'Zväčšiť fotku', prevPhoto:'Predchádzajúca fotka', nextPhoto:'Ďalšia fotka',
    home:'Domov', range:'Sortiment', shop:'E-shop', store:'Predajňa', contact:'Kontakt', bag:'Košík', search:'Hľadať', menu:'Menu',
    days:'Po – Pi', sat:'So', sunday:'Nedeľa', closed:'Zatvorené', weekday:'Pondelok – piatok', saturday:'Sobota',
    eyebrow:'Váš obchod v Nesvadoch', title:'Všetko pre dom,<br>dielňu aj <em>záhradu.</em>',
    intro:'Po štetec až do Zámkov? Farby, náradie aj drobnosti do domácnosti kúpite u nás.',
    browse:'Pozrieť sortiment', visit:'Ako k nám', rangeTitle:'Náš sortiment', all:'Všetky produkty', tip:'Výber z regálov',
    stop:'Zastavte sa u nás', hours:'Otváracie hodiny', route:'Naplánovať trasu', call:'Zavolajte nám', holiday:'Počas sviatkov sa otváracie hodiny môžu líšiť.',
    local:'Máme to na predajni?', help:'Ak hľadáte konkrétny odtieň alebo rozmer, zavolajte nám pred cestou. Pri výbere pomôže aj fotka alebo vzorka.',
    demo:'Ukážkový e-shop', note:'Produkty a ceny sú ilustračné. Dostupnosť si overte v predajni.', see:'Pozrieť e-shop', allFilter:'Všetko',
    back:'Späť', close:'Zavrieť', add:'Pridať do košíka', more:'Ďalší nákup', continue:'Pokračovať v nákupe',
    empty:'Váš košík je prázdny', emptyText:'Vyberte si z našej ukážkovej ponuky.', total:'Spolu', print:'Vytlačiť zoznam', minus:'Ubrať', plus:'Pridať', remove:'Odstrániť',
    list:'Nákupný zoznam', offline:'Košík slúži ako nákupný zoznam. Objednávku ani platbu zatiaľ nie je možné odoslať.',
    placeholder:'Čo hľadáte? Napríklad štetec', suggested:'Mohlo by sa vám hodiť', none:'Nič sme nenašli. Skúste kratší názov alebo nám zavolajte.',
    matches:'Výsledky', find:'Vyhľadať produkt', nav:'Hlavná navigácia', lang:'Jazyk', open:'Zobraziť produkt', counter:'Množstvo', pop:'Obľúbené kategórie', preview:'Ukážka', prev:'Predchádzajúce', next:'Ďalšie'
  },
  hu:{
    gallery:'Nézzen körül nálunk!', enlarge:'Kép nagyítása', prevPhoto:'Előző kép', nextPhoto:'Következő kép',
    home:'Főoldal', range:'Kínálat', shop:'Webáruház', store:'Üzletünk', contact:'Kapcsolat', bag:'Kosár', search:'Keresés', menu:'Menü',
    days:'H – P', sat:'Szo', sunday:'Vasárnap', closed:'Zárva', weekday:'Hétfő – péntek', saturday:'Szombat',
    eyebrow:'Az Ön boltja Naszvadon', title:'Minden a házhoz,<br>a műhelybe és<br><em>a kertbe.</em>',
    intro:'Egy ecsetért Érsekújvárig? Festékeket, szerszámokat és háztartási apróságokat nálunk is talál.',
    browse:'Kínálatunk', visit:'Útvonal', rangeTitle:'Kínálatunk', all:'Összes termék', tip:'Válogatás a polcainkról',
    stop:'Térjen be hozzánk!', hours:'Nyitvatartás', route:'Útvonaltervezés', call:'Hívjon minket!', holiday:'Ünnepnapokon a nyitvatartás eltérhet.',
    local:'Kapható az üzletben?', help:'Ha konkrét árnyalatot vagy méretet keres, indulás előtt hívjon minket. A választásban egy fénykép vagy minta is segíthet.',
    demo:'Webáruház bemutató', note:'A termékek és az árak tájékoztató jellegűek. Az elérhetőségről érdeklődjön üzletünkben.', see:'Irány a webáruház', allFilter:'Mind',
    back:'Vissza', close:'Bezárás', add:'Kosárba teszem', more:'Vásárlás', continue:'Vásárlás folytatása',
    empty:'A kosár üres', emptyText:'Válogasson bemutató kínálatunkból.', total:'Összesen', print:'Lista nyomtatása', minus:'Csökkentés', plus:'Hozzáadás', remove:'Eltávolítás',
    list:'Bevásárlólista', offline:'A kosár bevásárlólistaként használható. Rendelés és fizetés egyelőre nem lehetséges.',
    placeholder:'Mit keres? Például ecset', suggested:'Ezek is érdekelhetik', none:'Nincs találat. Próbáljon rövidebb keresőkifejezést, vagy hívjon minket.',
    matches:'Találatok', find:'Termékkeresés', nav:'Főmenü', lang:'Nyelv', open:'Termék megtekintése', counter:'Mennyiség', pop:'Népszerű kategóriák', preview:'Bemutató', prev:'Előző', next:'Következő'
  }
};
const icons = {
  expand:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
  phone:'<path d="M3 4q0-1.6 2-1.6h3l2 5-2.5 2a16 16 0 0 0 7 7l2-2.5 5 2v3c0 1.4-.7 2-2 2C11 21 3 13 3 4Z"/>',
  arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
  diagonal:'<path d="M5 19 19 5M6 5h13v13"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5.5 5.5"/>',
  bag:'<path d="M2 3h3l3 13h11l3-10H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
  menu:'<path d="M2 5h20M2 12h20M2 19h20"/>', close:'<path d="m5 5 14 14M5 19 19 5"/>',
  plus:'<path d="M4 12h16M12 4v16"/>', minus:'<path d="M4 12h16"/>',
  print:'<path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v8H6z"/>',
  remove:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15m-9 4v7m4-7v7"/>'
};
function icon(name){
  return `<svg class="icon ${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}
const save=(key,value)=>{try {localStorage.setItem('solid.'+key,JSON.stringify(value))} catch {}};
const read=key=>{try {return JSON.parse(localStorage.getItem('solid.'+key))} catch {return null}};
let lang=read('lang')==='hu'?'hu':'sk', t=words[lang];
const product=id=>products.find(p=>p.sku===id);
const category=id=>categories.find(c=>c.id===id);
const cart={};
const initial=read('cart');
for (const p of products) {
  const n=initial?.[p.sku];
  if(Number.isInteger(n) && n>0 && n<=99) cart[p.sku]=n;
}
const count=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const amount=cents=>(cents/100).toFixed(2).replace('.',',')+' €';
const phone=store.phone.replaceAll(' ','');
const external='target="_blank" rel="noopener noreferrer"';
const isShop=()=>location.hash.split('/')[0]==='#eshop';
const art=p=>`<span aria-hidden="true" class="art img${p.image}" style="--x:${p.image%4*100/3}%;--y:${Math.floor(p.image/4)*100/3}%"></span>`;
const logo=(dark=false)=>`<a class="logo" href="#domov"><img alt="SOLID MARKET" src="brand/${dark?'negativ':'solid-market'}.svg"></a>`;
function header(){
  $('#header').innerHTML=`
    <div class="top"><div class="wrap">
      <a href="#navsteva">${icon('pin')}Novozámocká 1, Nesvady</a>
      <a href="#hodiny" class="time">${icon('clock')}${t.days} ${store.hours[0]} <i></i> ${t.sat} ${store.hours[1]}</a>
      <a class="phoneLink" href="tel:${phone}">${icon('phone')}${store.phone}</a>
      <div class="langs" role="group" aria-label="${t.lang}">${['sk','hu'].map(l=>`<button data-lang="${l}" lang="${l}" aria-pressed="${lang===l}">${l.toUpperCase()}</button>`).join('<i></i>')}</div>
    </div></div>
    <div class="wrap bar">${logo()}
      <nav id="nav" aria-label="${t.nav}">
        <a href="#domov" class="${!isShop()?'current':''}">${t.home}</a>
        <div class="rangeMenu"><button data-act="range" aria-expanded="false" aria-controls="dropdown">${t.range} ${icon('down')}</button>
        <div id="dropdown" hidden><a href="#sortiment">${t.rangeTitle}${icon('arrow')}</a>${categories.map(c=>`<a href="#eshop/${c.id}">${c[lang]}</a>`).join('')}</div></div>
        <a href="#eshop" class="${isShop()?'current':''}">${t.shop}</a>
        <a href="#predajna">${t.store}</a>
        <a href="#kontakt">${t.contact}</a>
      </nav>
      <div class="actions">
        <button data-act="search" aria-label="${t.search}">${icon('search')}</button>
        <button data-act="cart" aria-label="${t.bag} (${count()})">${icon('bag')}<span>${t.bag}</span><b>${count()}</b></button>
        <button data-act="menu" aria-label="${t.menu}" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>
      </div>
    </div>`;
}
function home(){
  const spot=(sku,x,y)=>`<button class="spot" style="left:${x}%;top:${y}%" data-id="${sku}" aria-label="${t.open} – ${product(sku)[lang]}">${icon('plus')}<span>${product(sku)[lang]}</span></button>`;
  return `
    <section class="hero">
      <div class="picture">
        <img src="assets/hero.webp" width="1536" height="1024" alt="">
        ${spot('N02',26,44)}${spot('F01',55,57)}${spot('Z02',80,25)}${spot('N03',87,68)}
      </div>
      <div class="wrap">
        <div class="eyebrow">${t.eyebrow}</div>
        <h1>${t.title}</h1>
        <p>${t.intro}</p>
        <div class="buttons"><a class="btn" href="#sortiment">${t.browse}${icon('arrow')}</a><a class="btn outline" href="#navsteva">${icon('pin')}${t.visit}</a></div>
      </div>
    </section>
    <section class="wrap section" id="sortiment">
      <div class="row"><h2>${t.rangeTitle}</h2><a class="link" href="#eshop">${t.all}${icon('arrow')}</a></div>
      <div class="grid cats">${categories.map(c=>`
        <a class="category" style="background:${c.color}" href="#eshop/${c.id}">
          <h3>${c[lang]}</h3><span class="round">${icon('diagonal')}</span>
          ${art(products.find(p=>p.category===c.id))}
        </a>`).join('')}</div>
    </section>
    <section class="wrap section picks">
      <div class="row"><h2>${t.tip}</h2><a class="link" href="#eshop">${t.see}${icon('arrow')}</a></div>
      <p class="notice"><b>${t.demo}</b> ${t.note}</p>
      <div class="grid">${['F02','N03','Z02','D02'].map(id=>card(product(id))).join('')}</div>
    </section>`;
}
function card(p){
  return `<article class="card">
    <button class="product" data-id="${p.sku}">${art(p)}<strong>${p[lang]}</strong><small>${p.spec[lang]}</small><b>${amount(p.cents)}</b></button>
    <button class="round" data-add="${p.sku}" aria-label="${t.add} – ${p[lang]}">${icon('plus')}</button>
  </article>`;
}
function shop(){
  const group=category(location.hash.split('/')[1]);
  return `<section class="wrap section shop">
    <div class="crumb"><a href="#domov">${t.home}</a> / ${t.shop}</div>
    <h1>${group?group[lang]:t.shop}</h1>
    <p class="notice"><b>${t.demo}</b> ${t.note}</p>
    <div class="filters">
      ${[{id:'',sk:t.allFilter,hu:t.allFilter},...categories].map(c=>`<a class="${c.id===(group?.id||'')?'active':''}" href="#eshop${c.id?'/'+c.id:''}">${c[lang]}</a>`).join('')}
      <button data-act="search">${icon('search')}${t.search}</button>
    </div>
    <div class="grid">${products.filter(p=>!group||p.category===group.id).map(card).join('')}</div>
  </section>`;
}
// Poradie na filmovom páse. Fotku priečelia pridaj na začiatok zoznamu.
const photos = [
  {file:'d', wide:true, sk:'Interiérové farby', hu:'Beltéri falfestékek'},
  {file:'t', sk:'Štetce a valčeky', hu:'Ecsetek és hengerek'},
  {file:'q', sk:'Dielenské potreby', hu:'Műhelyfelszerelés'},
  {file:'r', wide:true, sk:'Autolaky a spreje', hu:'Autófestékek és spray-k'},
  {file:'e', sk:'Brúsne kotúče', hu:'Csiszolókorongok'},
  {file:'w', sk:'Bazénová chémia', hu:'Medencevegyszerek'},
  {file:'b', wide:true, sk:'Farby a nátery', hu:'Festékek és bevonatok'},
  {file:'unnamed', sk:'Tmely a silikóny', hu:'Tömítők és szilikonok'},
  {file:'c', sk:'Tónovacie farby', hu:'Színezőfestékek'},
  {file:'a', sk:'Bazény a doplnky', hu:'Medencék és tartozékok'}
];
const photoNumber=i=>String(i+1).padStart(2,'0');
const photoUrl=p=>`assets/predajna/${p.file}.jpg`;
function photoArrows(){
  return `<div class="photoArrows">
    <button class="round" data-step="-1" aria-label="${t.prevPhoto}">${icon('arrow')}</button>
    <button class="round" data-step="1" aria-label="${t.nextPhoto}">${icon('arrow')}</button>
  </div>`;
}
function gallery(){
  return `<section class="gallery section" id="predajna" aria-labelledby="galleryTitle">
    <div class="wrap">
      <div class="eyebrow">Novozámocká 1 · ${lang==='hu'?'Naszvad':'Nesvady'}</div>
      <div class="row"><h2 id="galleryTitle">${t.gallery}</h2>${photoArrows()}</div>
      <div class="film">
        <div class="frames">${photos.map((p,i)=>`
          <button class="frame" data-photo="${i}" aria-label="${t.enlarge} – ${p[lang]}">
            <img loading="lazy" src="${photoUrl(p)}" alt="" width="${p.wide?680:382}" height="510">
            <span class="caption"><b>${photoNumber(i)}</b>${p[lang]}</span>
            ${icon('expand')}
          </button>`).join('')}
        </div>
      </div>
    </div>
  </section>`;
}
function initFilm(){
  const strip=$('.frames');
  const film=strip.closest('.film');
  const prev=$('.gallery [data-step="-1"]'), next=$('.gallery [data-step="1"]');
  function update(){
    const distance=strip.scrollWidth-strip.clientWidth;
    const position=strip.scrollLeft;
    prev.disabled=position<2;
    next.disabled=position>=distance-2;
    const progress=prev.disabled?0:next.disabled?1:position/distance;
    film.style.setProperty('--progress',progress);
  }
  strip.onscroll=update;
  window.onresize=update;
  update();
}
function moveStrip(step){
  const strip=$('.frames');
  const frames=Array.from(strip.children);
  const target=step>0 ? frames.find(f=>f.offsetLeft>strip.scrollLeft+2)
    : frames.reverse().find(f=>f.offsetLeft<strip.scrollLeft-2);
  if(target) strip.scrollTo({left:target.offsetLeft});
}
let photoIndex=0;
function showPhoto(index){
  photoIndex=(index+photos.length)%photos.length;
  const p=photos[photoIndex];
  if(!panel.open){
    openPanel('viewer',t.gallery,`
      <img class="fullPhoto" alt="">
      <div class="photoBar"><div aria-live="polite" aria-atomic="true"></div>${photoArrows()}</div>`);
    const image=panel.querySelector('.fullPhoto');
    let start;
    image.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
    image.ontouchend=e=>{
      if(!start) return;
      const end=e.changedTouches[0], dx=end.clientX-start.clientX;
      if(Math.abs(dx)>Math.max(45,Math.abs(end.clientY-start.clientY))) showPhoto(photoIndex-Math.sign(dx));
      start=null;
    };
  }
  const image=panel.querySelector('.fullPhoto');
  image.src=photoUrl(p);
  image.alt=p[lang];
  panel.querySelector('.photoBar [aria-live]').innerHTML=`<b>${photoNumber(photoIndex)} / ${photos.length}</b>${p[lang]}`;
}
function info(){
  return `<section id="navsteva" class="info"><div class="wrap">
    <div><div class="eyebrow">Solid Market</div><h2>${t.stop}</h2>
      <p>${store.address}</p><a class="btn" ${external} href="${store.directions}">${icon('pin')}${t.route}${icon('diagonal')}</a>
    </div>
    <div id="hodiny"><h3>${t.hours}</h3>
      <dl>${[t.weekday,t.saturday,t.sunday].map((day,i)=>`<div><dt>${day}</dt><dd>${store.hours[i]||t.closed}</dd></div>`).join('')}</dl>
      <small>${t.holiday}</small>
    </div>
    <div id="kontakt"><h3>${t.local}</h3><p>${t.help}</p>
      <a class="link" href="tel:${phone}">${icon('phone')}${store.phone}</a>
    </div>
  </div></section>`;
}
function render(){
  document.documentElement.lang=lang;
  document.title=(isShop()?t.shop+' · ':'')+'SOLID MARKET · Nesvady';
  header();
  $('#main').innerHTML=(isShop()?shop():home())+gallery()+info();
  initFilm();
  $('#footer').innerHTML=`<div class="wrap">${logo(true)}<small>© SOLID MARKET Nesvady s.r.o.</small><a ${external} href="${store.facebook}">Facebook ${icon('diagonal')}</a></div>`;
}


function openPanel(mode,title,html) {
  panel.className=mode;
  panel.innerHTML=`<div class="panelHead"><h2 id="panelTitle">${title}</h2><button class="round" data-act="close" aria-label="${t.close}">${icon('close')}</button></div>${html}`;
  if(!panel.open) panel.showModal();
  panel.scrollTop=0;
  panel.querySelector('input, [autofocus], [data-act="close"]').focus();
}
const stepper=(id,n)=>`<div class="stepper" role="group" aria-label="${t.counter}">
  <button data-change="-1" data-sku="${id}" aria-label="${t.minus}" ${n<=1?'disabled':''}>${icon('minus')}</button>
  <output>${n}</output><button data-change="1" data-sku="${id}" aria-label="${t.plus}" ${n>=99?'disabled':''}>${icon('plus')}</button>
</div>`;
let quantity=1;
function detail(p){
  quantity=1;
  openPanel('detail',category(p.category)[lang],`
    ${art(p)}<h3>${p[lang]}</h3><p>${p.spec[lang]}</p><strong>${amount(p.cents)}</strong>
    <div class="buttons">${stepper('',1)}<button class="btn" data-add="${p.sku}">${icon('bag')}${t.add}</button></div>
    <p class="notice"><b>${t.demo}</b> ${t.note}</p>`);
}
function basket(focus){
  const scroll=focus?panel.scrollTop:0;
  let total=0;
  const lines=Object.entries(cart).map(([id,n])=>{
    const p=product(id);
    total+=p.cents*n;
    return `<div class="item">${art(p)}
      <div><strong>${p[lang]}</strong><small>${p.spec[lang]}</small>${stepper(id,n)}</div>
      <div><b>${amount(n*p.cents)}</b><button data-delete="${id}" aria-label="${t.remove} – ${p[lang]}">${icon('remove')}</button></div>
    </div>`;
  }).join('');
  openPanel('basket',t.bag+' ('+count()+')',lines?`
    <div class="printOnly">SOLID MARKET · ${store.address} · ${t.list}</div>
    <p class="notice"><b>${t.demo}</b> ${t.offline}</p>${lines}
    <div class="row"><strong>${t.total}</strong><strong>${amount(total)}</strong></div>
    <button class="btn" data-act="print">${icon('print')}${t.print}</button>
    <button class="link" data-act="close">${t.continue}</button>`:`
    <div class="empty">${icon('bag')}<h3>${t.empty}</h3><p>${t.emptyText}</p><a class="btn" href="#eshop">${t.see}${icon('arrow')}</a></div>`);
  if(focus){
    panel.scrollTop=scroll;
    panel.querySelector(focus)?.focus({preventScroll:true});
  }
}
function updateCart(id,n,focus){
  if(n>0) cart[id]=Math.min(n,99);
  else delete cart[id];
  save('cart',cart);
  const trigger=$('[data-act="cart"]');
  trigger.setAttribute('aria-label',t.bag+' ('+count()+')');
  trigger.querySelector('b').textContent=count();
  basket(focus);
}
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
function searchResults(value){
  const q=normalize(value);
  const hits=q?products.filter(p=>normalize([p.sk,p.hu,p.spec.sk,p.spec.hu,category(p.category).sk,category(p.category).hu].join(' ')).includes(q)):products.slice(0,4);
  $('#results').innerHTML=`<p>${q?t.matches+' ('+hits.length+')':t.suggested}</p>`+
    (hits.length?hits.map(p=>`<button data-id="${p.sku}">${art(p)}<span>${p[lang]}<small>${p.spec[lang]}</small></span><b>${amount(p.cents)}</b></button>`).join(''):`<p>${t.none}</p><a class="link" href="tel:${phone}">${store.phone}</a>`);
}
function search(){
  openPanel('searchPanel',t.find,`<label>${icon('search')}<input type="search" aria-label="${t.search}" placeholder="${t.placeholder}" maxlength="80" autofocus></label><div id="results" aria-live="polite"></div>`);
  const input=panel.querySelector('input');
  input.oninput=()=>searchResults(input.value);
  input.focus();
  searchResults('');
}
function menu(show){
  $('#nav').classList.toggle('visible',show);
  const b=$('[data-act="menu"]');
  b.setAttribute('aria-expanded',show);
  b.innerHTML=icon(show?'close':'menu');
}
function range(show){
  $('#dropdown').hidden=!show;
  $('[data-act="range"]').setAttribute('aria-expanded',show);
}
const anchors=['#predajna','#navsteva','#kontakt','#hodiny','#sortiment'];
function scrollToRoute(smooth=false){
  const target=anchors.includes(location.hash)?$(location.hash):null;
  const behavior=smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant';
  if(target) target.scrollIntoView({behavior});
  else window.scrollTo({top:0,behavior});
}
function navigate(hash){
  const same=isShop()===(hash.split('/')[0]==='#eshop');
  if(location.hash!==hash) history.pushState(null,'',hash);
  if(!same||isShop()) render();
  if(!same||isShop()) $('#main').focus({preventScroll:true});
  scrollToRoute(same&&!isShop());
}
window.addEventListener('popstate',()=>{
  panel.close();
  render();
  scrollToRoute();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){ range(false); menu(false); }
  if(panel.matches('.viewer[open]') && ['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();
    showPhoto(photoIndex+(e.key==='ArrowRight'?1:-1));
  }
});
document.addEventListener('click',event=>{
  const el=event.target.closest('button,a');
  const data=el?.dataset||{};
  if(!event.target.closest('.rangeMenu')) range(false);
  if(!event.target.closest('#nav')&&data.act!=='menu') menu(false);
  if(event.target===panel){
    const box=panel.getBoundingClientRect();
    if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom) panel.close();
  }
  if(!el)return;
  if(el.matches('a[href^="#"]')&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey){
    event.preventDefault();
    panel.close(); menu(false); range(false);
    navigate(el.getAttribute('href'));
  }else if(data.lang){
    const anchor=anchors.includes(location.hash);
    lang=data.lang; t=words[lang]; save('lang',lang); render();
    if(anchor) scrollToRoute();
  }else if(data.photo!==undefined) showPhoto(Number(data.photo));
  else if(data.step){
    if(panel.open) showPhoto(photoIndex+Number(data.step));
    else moveStrip(Number(data.step));
  }else if(data.id) detail(product(data.id));
  else if(data.add) updateCart(data.add,(cart[data.add]||0)+(panel.open?quantity:1));
  else if(data.delete) updateCart(data.delete,0);
  else if(data.change){
    const delta=Number(data.change);
    if(data.sku){
      updateCart(data.sku,cart[data.sku]+delta,`[data-sku="${data.sku}"][data-change="${delta}"]`);
    }else{
      quantity=Math.max(1,Math.min(99,quantity+delta));
      panel.querySelector('.stepper').outerHTML=stepper('',quantity);
      panel.querySelector(`[data-change="${delta}"]`).focus();
    }
  }else switch(data.act){
    case 'menu': menu(!$('#nav').classList.contains('visible')); break;
    case 'range': range($('#dropdown').hidden); break;
    case 'cart': basket(); break;
    case 'search': search(); break;
    case 'print': window.print(); break;
    case 'close': panel.close(); break;
  }
});
render();
if(location.hash) window.addEventListener('load',()=>scrollToRoute());

