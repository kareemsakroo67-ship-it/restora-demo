/* RESTORA demo: menu, floor, orders, kitchen, reports. Sample data, browser storage only.
   Bilingual: Arabic (default, RTL) and English. */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const S={get(k,d){try{const v=localStorage.getItem('restora.'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('restora.'+k,JSON.stringify(v))}catch(e){}}};

let L=S.get('lang','ar');
if(L!=='ar'&&L!=='en')L='ar';

const T={
 en:{
  bar:'Working demo · sample menu and sample orders. Nothing here is a real restaurant.',
  foot:'Demo system · sample menu, sample orders. Data stays in this browser.',
  dashboard:'Dashboard',floor:'Floor',kitchen:'Kitchen',menu:'Menu',
  todayTitle:'Today at a glance',todaySub:'What is open, what is ready and what the day has taken so far.',
  openFloor:'Open the floor',openTables:'Open tables',covers:'Covers',seatedNow:'guests seated now',
  revenue:'Revenue',closedBills:'closed bills',avgTicket:'Average ticket',perBill:'per closed bill',
  liveOrders:'Live orders',open:'open',topItems:'Top items',allOrders:'all orders',
  guests:'guests',opened:'opened',none:'none',noOpen:'No open tables.',
  neww:'new',cooking:'cooking',ready:'ready',openBtn:'Open',
  floorSub:'Twelve tables. Tap a free table to seat guests, or an open one to take the order.',
  kitchenScreen:'Kitchen screen',seats:'seats',free:'Free',readyServe:'Ready to serve',seated:'Seated',
  tapSeat:'tap to seat',seatGuests:'Seat guests',guestsLbl:'Guests',cancel:'Cancel',openTable:'Open table',
  seatsAt:'seats at this table',
  freeTable:'That table is free. Seat guests first.',backFloor:'Back to the floor',
  orderSub:'Add items, send them to the kitchen, then close the bill.',unavailable:'unavailable',
  order:'Order',items:'items',servedBtn:'Served',emptyOrder:'Nothing on this order yet.',
  subtotal:'Subtotal',service:'Service 12%',total:'Total',send:'Send to kitchen',closeBill:'Close bill',
  stillKitchen:'item(s) still with the kitchen.',
  kitchenTitle:'Kitchen',kitchenSub:'Every ticket on one screen. Front of house sees the same states.',
  colNew:'New',colPrep:'Preparing',colReady:'Ready',startCooking:'Start cooking',nothingHere:'Nothing here.',
  menuTitle:'Menu',menuSub:'Prices and availability here feed the order screen immediately.',
  available:'available',offMenu:'off menu',addItem:'Add item',name:'Name',price:'Price',category:'Category',addToMenu:'Add to menu',
  priceUpdated:'Price updated',sentKitchen:'item(s) sent to the kitchen',nothingToSend:'Nothing to send',
  billClosed:'Bill closed',addedMenu:'Added to the menu',
  st_draft:'draft',st_new:'new',st_prep:'cooking',st_ready:'ready',st_served:'served',
  langBtn:'العربية'
 },
 ar:{
  bar:'تجربة شغالة · منيو وأوردرات نموذجية. مفيش مطعم حقيقي هنا.',
  foot:'نظام تجريبي · منيو وأوردرات نموذجية. البيانات بتفضل على المتصفح ده.',
  dashboard:'النظرة العامة',floor:'الصالة',kitchen:'المطبخ',menu:'المنيو',
  todayTitle:'اليوم في نظرة',todaySub:'إيه المفتوح، وإيه الجاهز، وإيه اللي اليوم عمله لحد دلوقتي.',
  openFloor:'افتح الصالة',openTables:'ترابيزات مفتوحة',covers:'عدد الضيوف',seatedNow:'ضيف قاعدين دلوقتي',
  revenue:'الإيراد',closedBills:'فاتورة مقفولة',avgTicket:'متوسط الفاتورة',perBill:'لكل فاتورة مقفولة',
  liveOrders:'أوردرات شغالة',open:'مفتوح',topItems:'الأكثر طلباً',allOrders:'كل الأوردرات',
  guests:'ضيف',opened:'اتفتحت',none:'مفيش',noOpen:'مفيش ترابيزات مفتوحة.',
  neww:'جديد',cooking:'تحت التحضير',ready:'جاهز',openBtn:'افتح',
  floorSub:'اتناشر ترابيزة. دوس على ترابيزة فاضية تقعّد ضيوف، أو على واحدة مفتوحة تاخد الأوردر.',
  kitchenScreen:'شاشة المطبخ',seats:'كرسي',free:'فاضية',readyServe:'جاهزة للتقديم',seated:'قاعدين',
  tapSeat:'دوس للقعاد',seatGuests:'قعّاد ضيوف',guestsLbl:'عدد الضيوف',cancel:'إلغاء',openTable:'افتح الترابيزة',
  seatsAt:'كرسي على الترابيزة دي',
  freeTable:'الترابيزة دي فاضية. قعّد ضيوف الأول.',backFloor:'رجوع للصالة',
  orderSub:'ضيف أصناف، ابعتها للمطبخ، وبعدين اقفل الفاتورة.',unavailable:'غير متاح',
  order:'الأوردر',items:'صنف',servedBtn:'اتقدّم',emptyOrder:'مفيش حاجة على الأوردر لسه.',
  subtotal:'الإجمالي قبل الخدمة',service:'خدمة ١٢٪',total:'الإجمالي',send:'ابعت للمطبخ',closeBill:'اقفل الفاتورة',
  stillKitchen:'صنف لسه في المطبخ.',
  kitchenTitle:'المطبخ',kitchenSub:'كل التذاكر على شاشة واحدة. الصالة شايفة نفس الحالات.',
  colNew:'جديد',colPrep:'بيتحضّر',colReady:'جاهز',startCooking:'ابدأ التحضير',nothingHere:'مفيش حاجة هنا.',
  menuTitle:'المنيو',menuSub:'الأسعار والتوفر هنا بيأثروا على شاشة الأوردر على طول.',
  available:'متاح',offMenu:'برة المنيو',addItem:'أضف صنف',name:'الاسم',price:'السعر',category:'القسم',addToMenu:'ضيف للمنيو',
  priceUpdated:'السعر اتحدّث',sentKitchen:'صنف اتبعت للمطبخ',nothingToSend:'مفيش حاجة تتبعت',
  billClosed:'الفاتورة اتقفلت',addedMenu:'اتضاف للمنيو',
  st_draft:'مسودة',st_new:'جديد',st_prep:'تحت التحضير',st_ready:'جاهز',st_served:'اتقدّم',
  langBtn:'English'
 }
};
function t(k){return (T[L]&&T[L][k])!==undefined?T[L][k]:k}
function loc(){return L==='ar'?'ar-EG':'en-US'}
function num(n){return Number(n).toLocaleString(loc())}
function money(n){return num(n)+' '+(L==='ar'?'ج.م':'EGP')}
function tm(s){if(!s||L!=='ar')return s||'';return s.split(':').map(x=>Number(x).toLocaleString('ar-EG',{minimumIntegerDigits:2,useGrouping:false})).join(':')}
function catName(m){return (L==='ar'&&m.catAr)?m.catAr:m.cat}
function itemName(mid,fallback){const m=menu().find(x=>x.id===mid);return m?((L==='ar'&&m.nameAr)?m.nameAr:m.name):fallback}

function menu(){let m=S.get('menu',null);if(!m||!m.length||m[0].nameAr===undefined){m=JSON.parse(JSON.stringify(MENU_SEED));S.set('menu',m)}return m}
function saveMenu(m){S.set('menu',m)}
function tables(){return TABLES_SEED}
function orders(){let o=S.get('orders',null);if(!o){o=JSON.parse(JSON.stringify(ORDERS_SEED));S.set('orders',o)}return o}
function saveOrders(o){S.set('orders',o)}
function openOrderFor(tb){return orders().find(o=>o.table===tb&&!o.closedAt)}
function now(){const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
function toast(msg){let el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),1800)}
function orderTotal(o){const sub=o.items.reduce((a,i)=>a+i.price*i.qty,0);return{sub,service:Math.round(sub*SERVICE_RATE),total:Math.round(sub*(1+SERVICE_RATE))}}

function openTable(tb,guests){
  const o={id:'o'+Date.now(),table:tb,guests:guests,openedAt:now(),closedAt:null,items:[]};
  const all=orders();all.unshift(o);saveOrders(all);return o;
}
function addItem(tb,mid){
  const all=orders();const o=all.find(x=>x.table===tb&&!x.closedAt);if(!o)return;
  const m=menu().find(x=>x.id===mid);if(!m||!m.available)return;
  const line=o.items.find(i=>i.mid===mid&&i.status==='draft');
  if(line){line.qty++}else{o.items.push({mid:m.id,name:m.name,price:m.price,qty:1,status:'draft'})}
  saveOrders(all);
}
function chQty(tb,mid,delta){
  const all=orders();const o=all.find(x=>x.table===tb&&!x.closedAt);if(!o)return;
  const i=o.items.find(x=>x.mid===mid&&x.status==='draft');if(!i)return;
  i.qty+=delta;if(i.qty<1)o.items=o.items.filter(x=>!(x.mid===mid&&x.status==='draft'));
  saveOrders(all);
}
function sendToKitchen(tb){
  const all=orders();const o=all.find(x=>x.table===tb&&!x.closedAt);if(!o)return 0;
  let n=0;o.items.forEach(i=>{if(i.status==='draft'){i.status='new';n++}});saveOrders(all);return n;
}
function setItemStatus(tb,mid,st){
  const all=orders();const o=all.find(x=>x.table===tb&&!x.closedAt);if(!o)return;
  o.items.forEach(i=>{if(i.mid===mid)i.status=st});saveOrders(all);
}
function closeBill(tb){
  const all=orders();const o=all.find(x=>x.table===tb&&!x.closedAt);if(!o)return null;
  const tt=orderTotal(o);o.closedAt=now();o.paid=true;o.sub=tt.sub;o.service=tt.service;o.total=tt.total;saveOrders(all);return o;
}
function tableState(tb){
  const o=openOrderFor(tb);
  if(!o)return{st:'free'};
  const ready=o.items.some(i=>i.status==='ready');
  return{st:ready?'ready':'open',order:o};
}
function setLang(l){L=l;S.set('lang',l);document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';render()}

/* ---------- views ---------- */
function nav(active){
  const items=[['dashboard',t('dashboard'),'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'],
               ['floor',t('floor'),'M4 20V8l8-5 8 5v12M9 20v-6h6v6'],
               ['kitchen',t('kitchen'),'M4 4h16v6H4zM4 14h16v6H4z'],
               ['menu',t('menu'),'M4 6h16M4 12h16M4 18h10']];
  return `<aside class="side">
    <div class="logo"><svg viewBox="0 0 64 64" aria-hidden="true"><g fill="#fff"><rect x="8" y="10" width="20" height="8" rx="4"/><rect x="36" y="10" width="20" height="8" rx="4"/><rect x="8" y="28" width="48" height="8" rx="4" opacity=".7"/><rect x="8" y="46" width="28" height="8" rx="4"/></g></svg>RESTORA</div>
    ${items.map(([k,l,d])=>`<a href="#/${k}" class="${active===k?'on':''}"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="${d}"/></svg>${l}</a>`).join('')}
    <div class="side__sp"></div>
    <div class="side__foot">${t('foot')}</div>
  </aside>`;
}

function dashboard(){
  const os=orders();const open=os.filter(o=>!o.closedAt);const closed=os.filter(o=>o.closedAt);
  const covers=open.reduce((a,o)=>a+o.guests,0);
  const revenue=closed.reduce((a,o)=>a+(o.total||orderTotal(o).total),0);
  const avg=closed.length?Math.round(revenue/closed.length):0;
  const tops={};os.forEach(o=>o.items.forEach(i=>{const n=itemName(i.mid,i.name);tops[n]=(tops[n]||0)+i.qty}));
  const top=Object.entries(tops).sort((a,b)=>b[1]-a[1]).slice(0,5);
  return `${nav('dashboard')}<main class="main">
    <div class="head"><div><h1>${t('todayTitle')}</h1><p>${t('todaySub')}</p></div>
      <div class="head__right"><a class="btn btn--primary" href="#/floor">${t('openFloor')}</a></div></div>
    <div class="kpis">
      <div class="kpi"><span>${t('openTables')}</span><b>${num(open.length)} / ${num(tables().length)}</b><small>${open.length?open.map(o=>o.table).join(L==='ar'?'، ':', '):t('none')}</small></div>
      <div class="kpi"><span>${t('covers')}</span><b>${num(covers)}</b><small>${t('seatedNow')}</small></div>
      <div class="kpi"><span>${t('revenue')}</span><b>${money(revenue)}</b><small>${num(closed.length)} ${t('closedBills')}</small></div>
      <div class="kpi"><span>${t('avgTicket')}</span><b>${money(avg)}</b><small>${t('perBill')}</small></div>
    </div>
    <div class="opanel" style="grid-template-columns:1.2fr .8fr">
      <div class="card">
        <div class="panelhead"><h3>${t('liveOrders')}</h3><span class="pill">${num(open.length)} ${t('open')}</span></div>
        ${open.length?open.map(o=>{const tt=orderTotal(o);const c={new:0,prep:0,ready:0};o.items.forEach(i=>{if(c[i.status]!==undefined)c[i.status]++});
          return `<div class="mrow"><div class="mrow__n">${o.table}<div class="mrow__c">${num(o.guests)} ${t('guests')} · ${t('opened')} ${tm(o.openedAt)}</div></div>
          <span class="pill new">${num(c.new)} ${t('neww')}</span><span class="pill prep">${num(c.prep)} ${t('cooking')}</span><span class="pill ready">${num(c.ready)} ${t('ready')}</span>
          <b style="color:var(--ink)">${money(tt.total)}</b>
          <a class="btn btn--ghost btn--sm" href="#/order/${o.table}">${t('openBtn')}</a></div>`}).join(''):`<div class="empty">${t('noOpen')}</div>`}
      </div>
      <div class="card">
        <div class="panelhead"><h3>${t('topItems')}</h3><span class="pill">${t('allOrders')}</span></div>
        ${top.map(([n,q])=>`<div class="sumrow"><span>${n}</span><b style="color:var(--ink)">${num(q)}</b></div>`).join('')}
      </div>
    </div>
  </main>`;
}

function floor(){
  const cards=tables().map(tb=>{const s=tableState(tb.id);const o=s.order;const tot=o?orderTotal(o).total:0;
    return `<button class="tbl ${s.st}" data-table="${tb.id}">
      <b>${tb.id}</b><span class="seats">${num(tb.seats)} ${t('seats')}</span>
      <span class="st">${s.st==='free'?t('free'):s.st==='ready'?t('readyServe'):t('seated')}</span>
      ${o?`<span class="amt">${money(tot)} · ${num(o.guests)} ${t('guests')}</span>`:`<span class="amt muted" style="color:var(--muted);font-weight:400">${t('tapSeat')}</span>`}
    </button>`}).join('');
  return `${nav('floor')}<main class="main">
    <div class="head"><div><h1>${t('floor')}</h1><p>${t('floorSub')}</p></div>
      <div class="head__right"><a class="btn btn--ghost btn--sm" href="#/kitchen">${t('kitchenScreen')}</a></div></div>
    <div class="tgrid">${cards}</div>
  </main>
  <div class="modal" id="seatModal"><div class="modal__box">
    <h3 style="margin-bottom:4px" id="seatTitle">${t('seatGuests')}</h3>
    <p class="mrow__c" style="margin-bottom:14px" id="seatSub"></p>
    <div class="field"><label>${t('guestsLbl')}</label><input id="guests" type="number" min="1" value="2"></div>
    <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn btn--ghost btn--sm" id="cancelSeat">${t('cancel')}</button><button class="btn btn--primary btn--sm" id="doSeat">${t('openTable')}</button></div>
  </div></div>`;
}

function orderView(tb){
  const o=openOrderFor(tb);
  if(!o)return `${nav('floor')}<main class="main"><div class="head"><div><h1>${tb}</h1><p>${t('freeTable')}</p></div></div><a class="btn btn--primary" href="#/floor">${t('backFloor')}</a></main>`;
  const tt=orderTotal(o);
  const cats=[...new Set(menu().map(m=>m.cat))];
  const activeCat=window._cat&&cats.includes(window._cat)?window._cat:cats[0];
  const list=menu().filter(m=>m.cat===activeCat);
  const drafts=o.items.filter(i=>i.status==='draft').length;
  const blocking=o.items.filter(i=>i.status==='new'||i.status==='prep').length;
  const catLabel=c=>{const m=menu().find(x=>x.cat===c);return m?catName(m):c};
  return `${nav('floor')}<main class="main">
    <div class="head"><div><h1>${tb} · ${num(o.guests)} ${t('guests')}</h1><p>${t('opened')} ${tm(o.openedAt)}. ${t('orderSub')}</p></div>
      <div class="head__right"><a class="btn btn--ghost btn--sm" href="#/floor">${t('floor')}</a><a class="btn btn--ghost btn--sm" href="#/kitchen">${t('kitchen')}</a></div></div>
    <div class="opanel">
      <div class="card">
        <div class="menu-cats">${cats.map(c=>`<button class="cat ${c===activeCat?'on':''}" data-cat="${c}">${catLabel(c)}</button>`).join('')}</div>
        <div class="items">${list.map(m=>`<button class="mitem ${m.available?'':'out'}" data-add="${m.id}">
          <b>${L==='ar'&&m.nameAr?m.nameAr:m.name}</b><span>${money(m.price)}${m.available?'':' · '+t('unavailable')}</span></button>`).join('')}</div>
      </div>
      <div class="card">
        <div class="panelhead"><h3>${t('order')}</h3><span class="pill">${num(o.items.reduce((a,i)=>a+i.qty,0))} ${t('items')}</span></div>
        ${o.items.length?o.items.map(i=>`<div class="line">
          <span class="line__n">${itemName(i.mid,i.name)}</span>
          ${i.status==='draft'?`<span class="qty"><button data-dec="${i.mid}">−</button><span>${num(i.qty)}</span><button data-inc="${i.mid}">+</button></span>`:`<span class="mono" style="color:var(--ink)">×${num(i.qty)}</span>`}
          <span class="pill ${i.status}">${t('st_'+i.status)}</span>
          <b class="mono" style="color:var(--ink);min-width:78px;text-align:end">${money(i.price*i.qty)}</b>
          ${i.status==='ready'?`<button class="btn btn--ghost btn--sm" data-served="${i.mid}">${t('servedBtn')}</button>`:''}
        </div>`).join(''):`<div class="empty">${t('emptyOrder')}</div>`}
        <div style="margin-top:14px">
          <div class="sumrow"><span>${t('subtotal')}</span><span class="mono">${money(tt.sub)}</span></div>
          <div class="sumrow"><span>${t('service')}</span><span class="mono">${money(tt.service)}</span></div>
          <div class="sumrow total"><span>${t('total')}</span><span class="mono">${money(tt.total)}</span></div>
        </div>
        <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">
          <button class="btn btn--primary" id="send" ${drafts?'':'disabled'}>${t('send')}${drafts?' ('+num(drafts)+')':''}</button>
          <button class="btn btn--ghost" id="close" ${blocking?'disabled':''}>${t('closeBill')}</button>
        </div>
        ${blocking?`<p style="font-size:12px;color:var(--muted);margin-top:8px">${num(blocking)} ${t('stillKitchen')}</p>`:''}
      </div>
    </div>
  </main>`;
}

function kitchen(){
  const os=orders().filter(o=>!o.closedAt);
  const col=(title,st)=>`<div class="kcol"><h4><span>${title}</span><span>${num(os.reduce((a,o)=>a+o.items.filter(i=>i.status===st).length,0))}</span></h4>
    ${os.map(o=>o.items.filter(i=>i.status===st).map(i=>`<div class="ticket"><b>${itemName(i.mid,i.name)} ×${num(i.qty)}</b>
      <div class="meta">${o.table} · ${num(o.guests)} ${t('guests')} · ${t('opened')} ${tm(o.openedAt)}</div>
      <div class="acts">${st==='new'?`<button class="btn btn--ghost btn--sm" data-st="prep" data-t="${o.table}" data-m="${i.mid}">${t('startCooking')}</button>`:''}
      ${st==='prep'?`<button class="btn btn--primary btn--sm" data-st="ready" data-t="${o.table}" data-m="${i.mid}">${t('ready')}</button>`:''}
      ${st==='ready'?`<button class="btn btn--ghost btn--sm" data-st="served" data-t="${o.table}" data-m="${i.mid}">${t('servedBtn')}</button>`:''}
      </div></div>`).join('')).join('')||`<div class="empty">${t('nothingHere')}</div>`}
  </div>`;
  return `${nav('kitchen')}<main class="main">
    <div class="head"><div><h1>${t('kitchenTitle')}</h1><p>${t('kitchenSub')}</p></div>
      <div class="head__right"><a class="btn btn--ghost btn--sm" href="#/floor">${t('floor')}</a></div></div>
    <div class="kcols">${col(t('colNew'),'new')}${col(t('colPrep'),'prep')}${col(t('colReady'),'ready')}</div>
  </main>`;
}

function menuAdmin(){
  const rows=menu().map(m=>`<div class="mrow">
    <div class="mrow__n">${L==='ar'&&m.nameAr?m.nameAr:m.name}<div class="mrow__c">${catName(m)}</div></div>
    <input class="field" style="width:96px;padding:7px 9px;border:1px solid var(--line-2);border-radius:8px" data-price="${m.id}" value="${m.price}" inputmode="numeric">
    <button class="toggle ${m.available?'on':''}" data-avail="${m.id}" aria-label="${t('available')}"></button>
    <span class="pill ${m.available?'ready':'served'}">${m.available?t('available'):t('offMenu')}</span>
  </div>`).join('');
  return `${nav('menu')}<main class="main">
    <div class="head"><div><h1>${t('menuTitle')}</h1><p>${t('menuSub')}</p></div></div>
    <div class="opanel" style="grid-template-columns:1.3fr .7fr">
      <div class="card">${rows}</div>
      <div class="card">
        <div class="panelhead"><h3>${t('addItem')}</h3></div>
        <div class="field"><label>${t('name')}</label><input id="nName"></div>
        <div class="two">
          <div class="field"><label>${t('price')}</label><input id="nPrice" inputmode="numeric" placeholder="${L==='ar'?'١٢٠':'120'}"></div>
          <div class="field"><label>${t('category')}</label><select id="nCat">${[...new Set(menu().map(m=>m.cat))].map(c=>{const m=menu().find(x=>x.cat===c);return `<option value="${c}">${m?catName(m):c}</option>`}).join('')}</select></div>
        </div>
        <button class="btn btn--primary" id="addItem" style="margin-top:4px">${t('addToMenu')}</button>
      </div>
    </div>
  </main>`;
}

/* ---------- render + events ---------- */
function render(){
  const h=location.hash||'#/dashboard';
  const parts=h.replace('#/','').split('/');
  const view=parts[0];
  let html='';
  if(view==='floor')html=floor();
  else if(view==='order')html=orderView(parts[1]);
  else if(view==='kitchen')html=kitchen();
  else if(view==='menu')html=menuAdmin();
  else html=dashboard();
  $('#app').innerHTML=`<div class="demo"><b>RESTORA</b> · ${t('bar')} <button class="lang" id="langBtn">${t('langBtn')}</button></div>${html}<div class="toast" id="toast"></div>`;

  {const _b=document.querySelector('.demo');if(_b)document.documentElement.style.setProperty('--demoh',_b.offsetHeight+'px');}
  if($('#langBtn'))$('#langBtn').onclick=()=>setLang(L==='ar'?'en':'ar');
  $$('[data-cat]').forEach(b=>b.onclick=()=>{window._cat=b.dataset.cat;render()});
  $$('[data-add]').forEach(b=>b.onclick=()=>{addItem(parts[1],b.dataset.add);render()});
  $$('[data-inc]').forEach(b=>b.onclick=()=>{chQty(parts[1],b.dataset.inc,1);render()});
  $$('[data-dec]').forEach(b=>b.onclick=()=>{chQty(parts[1],b.dataset.dec,-1);render()});
  $$('[data-served]').forEach(b=>b.onclick=()=>{setItemStatus(parts[1],b.dataset.served,'served');render()});
  $$('[data-st]').forEach(b=>b.onclick=()=>{setItemStatus(b.dataset.t,b.dataset.m,b.dataset.st);render()});
  $$('[data-avail]').forEach(b=>b.onclick=()=>{const m=menu();const x=m.find(y=>y.id===b.dataset.avail);x.available=!x.available;saveMenu(m);render()});
  $$('[data-price]').forEach(inp=>inp.onchange=()=>{const m=menu();const x=m.find(y=>y.id===inp.dataset.price);x.price=Math.max(0,parseInt(inp.value||'0',10));saveMenu(m);toast(t('priceUpdated'));render()});
  if($('#send'))$('#send').onclick=()=>{const n=sendToKitchen(parts[1]);toast(n?num(n)+' '+t('sentKitchen'):t('nothingToSend'));render()};
  if($('#close'))$('#close').onclick=()=>{const o=closeBill(parts[1]);if(o){toast(t('billClosed')+' · '+money(o.total));location.hash='#/dashboard'}render()};
  if($('#addItem'))$('#addItem').onclick=()=>{
    const n=$('#nName').value.trim();const p=parseInt($('#nPrice').value,10);
    if(!n||!p){$('#nName').style.borderColor='var(--red)';return}
    const m=menu();m.push({id:'n'+Date.now(),name:n,nameAr:n,cat:$('#nCat').value,price:p,available:true});saveMenu(m);toast(t('addedMenu'));render()};

  const modal=$('#seatModal');
  if(modal){
    $$('[data-table]').forEach(b=>b.onclick=()=>{
      const tb=b.dataset.table;const s=tableState(tb);
      if(s.order){location.hash='#/order/'+tb;return}
      modal.classList.add('show');$('#seatTitle').textContent=t('seatGuests')+' '+tb;
      $('#seatSub').textContent=num((tables().find(x=>x.id===tb)||{}).seats)+' '+t('seatsAt');
      $('#guests').value=(tables().find(x=>x.id===tb)||{}).seats||2;
      $('#doSeat').onclick=()=>{openTable(tb,Math.max(1,parseInt($('#guests').value||'1',10)));modal.classList.remove('show');location.hash='#/order/'+tb};
      $('#cancelSeat').onclick=()=>modal.classList.remove('show');
    });
  }
}
document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';
window.addEventListener('hashchange',render);
render();
