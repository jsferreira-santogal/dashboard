/* Dashboard Deluxe 2.14 · 30/12/2026 · sem scroll: arruma o conteúdo em ecrãs, no computador e no telemóvel. */
(function(){
(function(){var d=document.getElementById('db');if(!d)return;function t(){document.documentElement.classList.toggle('nsOn',!!d.style.display&&d.style.display!=='none')}new MutationObserver(t).observe(d,{attributes:true,attributeFilter:['style','class']});t()})();
if(matchMedia('(max-width:899px),(max-height:500px)').matches){mobile();return}
var css=document.createElement('style');css.textContent=`
html.nsOn,html.nsOn body{height:100%;overflow:hidden!important}
html.nsOn #db.ns{display:flex!important;flex-direction:column;height:100vh;height:100dvh;overflow:hidden}
#db.ns>.topbar,#db.ns>.pbar,#nsNav{flex:0 0 auto;position:relative;top:auto}
#db.ns>.main{flex:1 1 auto;min-height:0;overflow:hidden;padding:6px 16px!important;max-width:none;width:100%;margin:0!important}
.ns .rkg{grid-template-columns:repeat(6,minmax(0,1fr))!important}
.ns .rkr{padding:4px 9px}.ns .rkt{padding:6px 10px}
#db.ns:not(.prem-mode)>footer{display:none}
#db.ns .main>.panel.active{height:100%;overflow:hidden}
#db.ns.prem-mode>.main{display:none}
#nsNav{display:flex;gap:6px;padding:6px 18px;flex-wrap:wrap;align-items:center;border-bottom:1px solid #ffffff1a}
#nsNav button{font:700 13px Barlow,system-ui,sans-serif;color:#efeaff;background:#ffffff12;border:1px solid #ffffff2b;border-radius:9px;padding:5px 14px;cursor:pointer}
#nsNav button.on{background:linear-gradient(90deg,#00d6a8,#35c3ff);color:#14083a;border-color:transparent}
#nsNav .v{margin-left:auto;font:700 12px Barlow,system-ui,sans-serif;color:#f5c842}
.ns .pg{display:none}.ns .pg.on{display:flow-root}
.ns .sdiv{display:none!important}
.ns .pg [style*="height:"]:has(>canvas){height:var(--ch,210px)!important}
.ns .pg canvas{max-width:100%}
.ns .kpi,.ns .cb,.ns .tbox{box-shadow:0 10px 22px -14px #000;background-image:linear-gradient(160deg,#ffffff10,transparent 55%)}
.ns .kpi{position:relative;overflow:hidden}.ns .kpi:after{content:'';position:absolute;right:-35px;top:-45px;width:110px;height:110px;border-radius:50%;background:var(--c,#35d6e8);opacity:.16;pointer-events:none}
`;document.head.appendChild(css);
var db=document.getElementById('db'),nav=document.createElement('div');nav.id='nsNav';
db.insertBefore(nav,db.querySelector('.main'));db.classList.add('ns');
var chosen={},busy=false,timer;
function panel(){return db.querySelector('.main>.panel.active')}
function cat(el,head){
  if(head.some(function(h){return /Projec/.test(h.textContent)}))return'Projecção';
  if(el.querySelector('.rkg')||el.matches('.rkg'))return'Rankings';
  if(el.querySelector('#g-fatmes,#g-segmes'))return'Evolução';
  if(el.querySelector('#g-proj')||/Projec/.test(el.textContent.slice(0,80)))return'Projecção';
  if(el.querySelector('canvas'))return el.querySelector('[id*="pack"]')?'Packs':(el.querySelector('table')?'Tabela':'Gráficos');
  if(el.querySelector('table'))return'Tabela';
  if(/Smart/.test(el.textContent)&&/Relax/.test(el.textContent))return'Packs';
  return'Resumo';
}
function isHead(el){return el.matches('.stag,.sti,.ssub,.leg,.legend')||(!el.children.length&&el.offsetHeight<60)||(!el.querySelector('canvas,table,.kpi,.rkg,.cb,.kr')&&!el.matches('.kr,.cg2,.cg3,.rkg,.cb,.tbox')&&el.textContent.length<160)}
function units(p){
  var root=p;while(root.children.length===1&&root.firstElementChild.children.length>1&&!root.firstElementChild.matches('.tbox,.cb,.kr'))root=root.firstElementChild;
  var out=[],head=[];
  Array.from(root.children).forEach(function(el){
    if(el.matches('.sdiv,style,script'))return;
    if(isHead(el)){head.push(el);return}
    out.push({els:head.concat(el),cat:cat(el,head)});head=[];
  });
  if(head.length)out.push({els:head,cat:'Resumo'});
  return{root:root,list:out};
}
function paginate(){
  if(!document.documentElement.classList.contains('nsOn'))return;
  var p=panel();if(!p||p.id==='p-premios'){nav.style.display='none';return}
  nav.style.display='flex';
  if(!p.querySelector(':scope .pg')){
    var u=units(p);if(!u.list.length)return;
    var groups={},order=['Resumo','Packs','Gráficos','Evolução','Projecção','Rankings','Tabela'];
    u.list.forEach(function(x){(groups[x.cat]=groups[x.cat]||[]).push(x)});
    order.forEach(function(c){
      var g=groups[c];if(!g)return;var size=c==='Gráficos'?2:99,n=Math.ceil(g.length/size);
      for(var i=0;i<n;i++){var d=document.createElement('div');d.className='pg';d.dataset.n=c+(n>1?' '+(i+1):'');
        d.dataset.rows=g.slice(i*size,i*size+size).filter(function(x){return x.els.some(function(e){return e.querySelector&&e.querySelector('canvas')})}).length;
        g.slice(i*size,i*size+size).forEach(function(x){x.els.forEach(function(e){d.appendChild(e)})});u.root.appendChild(d)}
    });
  }
  var pages=Array.from(p.querySelectorAll('.pg'));
  var cur=chosen[p.id];if(!pages.some(function(d){return d.dataset.n===cur}))cur=pages[0]&&pages[0].dataset.n;
  nav.innerHTML='';
  pages.forEach(function(d){var b=document.createElement('button');b.textContent=d.dataset.n;b.className=d.dataset.n===cur?'on':'';
    b.onclick=function(){chosen[p.id]=d.dataset.n;paginate()};nav.appendChild(b);d.classList.toggle('on',d.dataset.n===cur)});
  fit();
}
function fit(){
  var p=panel(),d=p&&p.querySelector('.pg.on');if(!d)return;
  var H=p.clientHeight,rows=+d.dataset.rows||0;d.style.zoom=1;
  if(rows){d.style.setProperty('--ch','150px');var base=d.scrollHeight;d.style.setProperty('--ch',Math.max(130,Math.min(300,150+(H-base-6)/rows))+'px')}
  var z=1;for(var i=0;i<14;i++){var r=d.getBoundingClientRect(),over=Math.max(r.height/(p.getBoundingClientRect().bottom-r.top-6),d.scrollWidth/d.clientWidth);if(over<=1.001)break;z=z/Math.min(over,1.12);d.style.zoom=z}
}
function later(){clearTimeout(timer);timer=setTimeout(function(){busy=true;paginate();setTimeout(function(){busy=false},30)},120)}
new MutationObserver(function(m){if(!busy&&m.some(function(x){return x.target!==nav&&!nav.contains(x.target)&&(x.type==='attributes'||x.addedNodes.length)}))later()}).observe(db.querySelector('.main'),{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
addEventListener('resize',later);
new MutationObserver(later).observe(db,{attributes:true,attributeFilter:['style','class']});
if(document.fonts){document.fonts.ready.then(later);document.fonts.addEventListener('loadingdone',later)}
setTimeout(later,2500);
later();

/* ===== TELEMÓVEL: os mesmos elementos, poucos de cada vez ===== */
function mobile(){
var css=document.createElement('style');css.textContent=`
html.nsOn,html.nsOn body{height:100%;width:100%;overflow:hidden!important;margin:0}
html.nsOn #db.ns{display:flex!important;flex-direction:column;height:100vh;height:100dvh;width:100%;overflow:hidden}
#db.ns>.topbar{flex:0 0 auto!important;position:relative!important;display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px!important;height:auto!important;min-height:0!important}
.ns .topbar .tb-brand{display:flex!important;align-items:center;gap:6px;flex:0 1 auto;min-width:0;order:1;width:auto!important}
.ns .topbar .tb-brand *:not(img){font-size:11px!important}
.ns .topbar .tb-sg{height:19px!important;width:auto!important}
.ns .topbar .tb-r{display:flex!important;order:2;flex:0 0 auto;width:auto!important;margin:0 0 0 auto!important;padding:0!important}
.ns .topbar .tb-r>*:not(.tb-f2m){display:none!important}
.ns .topbar .tb-f2m{height:19px!important;width:auto!important;display:block!important}
.ns .topbar .tnav,.ns>.pbar{display:none!important}
.ns .topbar .tnav.open{display:grid!important;grid-template-columns:1fr 1fr;gap:8px;position:fixed;left:0;right:0;top:var(--top);z-index:60;background:#22163f;padding:12px;overflow:visible!important;border-bottom:2px solid #00d6a8}
.ns .tnav.open .nb{width:100%;margin:0!important;border-radius:10px!important;min-height:44px;justify-content:center;text-align:center}
.ns>.pbar.open{display:grid!important;grid-template-columns:repeat(4,1fr);gap:8px!important;position:fixed;left:0;right:0;top:var(--top);z-index:60;background:#22163f!important;padding:12px!important;overflow:visible!important;border-bottom:2px solid #00d6a8}
.ns>.pbar.open .pb{width:100%;min-height:40px;margin:0}
.ns>.pbar.open .plbl,.ns>.pbar.open .ptxt,.ns>.pbar.open .warn-badge{grid-column:1/-1}
.ns>.pbar.open .psep{display:none}
.ns>.pbar.open [data-p=acum]{grid-column:1/-1}
#nsNav,#nsPg{flex:0 0 auto;display:flex;gap:8px;padding:6px 10px;align-items:center}
#nsNav button,#nsNav select,#nsPg button{font:700 14px Barlow,system-ui,sans-serif;color:#fff;background:#ffffff16;border:1px solid #ffffff33;border-radius:10px;min-height:40px;padding:4px 10px}
#nsNav button,#nsNav select{flex:1;min-width:0}#nsNav select{background:#00a887;color:#fff}
#nsPg{justify-content:space-between;border-top:1px solid #ffffff1f;font:600 13px Barlow,system-ui,sans-serif;color:#cfc6f2;padding-bottom:calc(6px + env(safe-area-inset-bottom))}
#nsPg button{min-width:96px}#nsPg button:disabled{opacity:.3}
#db.ns>.main{flex:1 1 auto;min-height:0;overflow:hidden;padding:4px 10px!important;margin:0!important;width:100%;max-width:none}
#db.ns:not(.prem-mode)>footer,.ns .sdiv{display:none!important}
#db.ns .main>.panel.active{height:100%;overflow:hidden;padding:0!important}
#db.ns.prem-mode>.main,#db.ns.prem-mode>#nsPg{display:none}
#db.ns.prem-mode #p-premios{flex:1 1 auto;min-height:0;display:block}
.ns .pg{display:none;width:100%}.ns .pg.on{display:flow-root}
.ns .pg>div{margin:0 0 7px!important;min-width:0}
.ns .pg .kr,.ns .pg .rkg{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:7px!important}
.ns .pg .kr.one,.ns .pg .kpi-seg{grid-column:1/-1}
.ns .pg .kr.one{grid-template-columns:minmax(0,1fr)!important}
.ns .pg .kpi{margin:0!important;min-width:0;padding:9px 10px!important}
.ns .pg .cp-ch{display:grid!important;grid-template-columns:minmax(0,1fr)!important;height:auto!important;gap:7px}
.ns .pg .cp-cv{height:200px!important;position:relative}
.ns .pg .cp-c{height:240px!important;overflow:hidden}
.ns .topbar .tb-brand *{white-space:nowrap}
@media(max-width:460px){.ns .topbar .tb-title,.ns .topbar .tb-bsep{display:none!important}}
.ns .pg [style*="height:"]:has(>canvas){height:190px!important}
.ns .pg canvas{max-width:100%}
.ns .pg table{width:100%!important;min-width:0!important;table-layout:fixed;font-size:11.5px}
.ns .pg th,.ns .pg td{padding:6px 3px!important;white-space:normal!important;overflow-wrap:anywhere;min-width:0!important}
.ns .pg .tsc{overflow:hidden!important}
#db.ns #p-comp.active{height:100%!important;display:block}
.ns .pg .nsT table{font-size:12px}.ns .pg .nsT td{padding:5px 6px!important;border-bottom:1px solid #ffffff14;text-align:right}.ns .pg .nsT th{padding:6px!important;text-align:right;color:#bfb5e6}.ns .pg .nsT td:first-child,.ns .pg .nsT th:first-child{text-align:left;width:44%}
#db.ns #p-comp .pg .cp-ch{display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-template-rows:none!important;grid-auto-rows:240px!important;height:auto!important;flex:none!important;gap:7px!important}
.ns .pg .rkr{padding:4px 7px;gap:4px}.ns .pg .rkbw{display:none}
`;document.head.appendChild(css);
var db=document.getElementById('db'),main=db.querySelector('.main'),top_=db.querySelector('.topbar'),tnav=db.querySelector('.tnav'),pbar=db.querySelector('.pbar');
db.classList.add('ns');
var nav=document.createElement('div');nav.id='nsNav';var bar=document.createElement('div');bar.id='nsPg';
db.insertBefore(nav,main);db.appendChild(bar);
var bT=document.createElement('button'),bP=document.createElement('button'),sel=document.createElement('select');
bT.type=bP.type='button';sel.setAttribute('aria-label','Secção');nav.append(bT,bP,sel);
var prev=document.createElement('button'),next=document.createElement('button'),info=document.createElement('span');
prev.textContent='‹ Anterior';next.textContent='Seguinte ›';bar.append(prev,info,next);
var state={},busy=false,timer;
function place(){document.documentElement.style.setProperty('--top',nav.offsetTop+nav.offsetHeight+'px')}
function close(){tnav.classList.remove('open');pbar.classList.remove('open')}
bT.onclick=function(){place();pbar.classList.remove('open');tnav.classList.toggle('open')};
bP.onclick=function(){place();tnav.classList.remove('open');pbar.classList.toggle('open')};
tnav.addEventListener('click',function(){setTimeout(function(){close();later()},0)});
pbar.addEventListener('click',function(e){if(e.target.closest('button'))setTimeout(function(){close();later()},0)});
function panel(){return main.querySelector('.panel.active')}
function catOf(el,head){
  if(head.some(function(h){return /Projec/.test(h.textContent)})||el.querySelector('#g-proj'))return'Projecção';
  if(el.matches('.rkb')||el.querySelector('.rkb'))return'Rankings';
  if(el.querySelector('table'))return'Tabela';
  if(el.querySelector('#g-fatmes,#g-segmes'))return'Evolução';
  if(el.querySelector('[id*="pack"]')||el.matches('.kpi-smart,.kpi-relax,.kpi-courtesy'))return'Packs';
  if(el.querySelector('canvas'))return'Gráficos';
  return'Resumo';
}
/* tabelas com cabeçalhos agrupados: no telemóvel trocam linhas por colunas */
function transpose(box){
  var t=box.querySelector('table'),hr=Array.from(t.tHead?t.tHead.rows:[]),br=Array.from(t.tBodies[0]?t.tBodies[0].rows:[]);
  if(!hr.length||!br.length||br.some(function(r){return Array.from(r.cells).some(function(c){return c.colSpan>1||c.rowSpan>1})}))return null;
  var grid=[];hr.forEach(function(r,y){grid[y]=grid[y]||[];var x=0;Array.from(r.cells).forEach(function(c){while(grid[y][x]!=null)x++;var txt=c.textContent.trim();
    for(var i=0;i<c.rowSpan;i++)for(var j=0;j<c.colSpan;j++){(grid[y+i]=grid[y+i]||[])[x+j]=txt}x+=c.colSpan})});
  var n=br[0].cells.length,out=[],per=2;
  function label(k){var l=[];grid.forEach(function(g){if(g[k]&&l.indexOf(g[k])<0)l.push(g[k])});return l.join(' · ')}
  for(var s=0;s<br.length;s+=per){
    var w=document.createElement('div');w.className='tbox nsT';var tb=document.createElement('table'),part=br.slice(s,s+per);
    var head=tb.createTHead().insertRow();head.appendChild(document.createElement('th')).textContent=label(0);
    part.forEach(function(r){head.appendChild(document.createElement('th')).textContent=r.cells[0].textContent.trim()});
    var body=tb.createTBody();
    for(var k=1;k<n;k++){var tr=body.insertRow();tr.insertCell().textContent=label(k);part.forEach(function(r){var c=tr.insertCell();c.innerHTML=r.cells[k]?r.cells[k].innerHTML:''})}
    w.appendChild(tb);out.push(w);
  }
  box.remove();return out;
}
function chunks(box){
  var t=box.querySelector('table');
  if(t.tHead&&Array.from(t.tHead.rows).some(function(r){return Array.from(r.cells).some(function(c){return c.colSpan>1})})){var tr=transpose(box);if(tr)return tr}
  var rows=Array.from(t.rows),n=Math.max.apply(null,rows.map(function(r){return r.cells.length}));
  if(n<=4||rows.some(function(r){return Array.from(r.cells).some(function(c){return c.colSpan>1||c.rowSpan>1})}))return[box];
  var out=[];
  for(var i=1;i<n;i+=3){
    var c=box.cloneNode(true),ct=c.querySelector('table');
    Array.from(ct.rows).forEach(function(r){Array.from(r.cells).forEach(function(cell,k){if(k!==0&&(k<i||k>=i+3))cell.remove()})});
    out.push(c);
  }
  box.remove();return out;
}
/* tabelas compridas: parte as linhas para a letra não encolher */
function porLinhas(list){
  var out=[];list.forEach(function(box){
    var t=box.querySelector('table'),b=t&&t.tBodies[0],n=b?b.rows.length:0,max=18;
    if(n<=max){out.push(box);return}
    var parts=Math.ceil(n/max),size=Math.ceil(n/parts);
    for(var i=0;i<parts;i++){var c=box.cloneNode(true);Array.from(c.querySelector('table').tBodies[0].rows).forEach(function(r,k){if(k<i*size||k>=(i+1)*size)r.remove()});out.push(c)}
    box.remove();
  });return out;
}
function atomise(p){
  var out=[],head=[],H=p.clientHeight;
  function push(el,wrap,cat){out.push({el:el,wrap:wrap,head:head,cat:cat||catOf(el,head)});head=[]}
  function walk(el){
    if(el.matches('.sdiv,style,script'))return;
    if(!el.textContent.trim()&&!el.matches('canvas,.cp-c,.cb')&&!el.querySelector('canvas,table,img'))return;
    if(el.matches('.stag,.sti,.ssub,.legbar,.seg-row-label')||(!el.matches('.kpi,.cb,.rkb,.kr,.rkg,.tbox')&&!el.querySelector('canvas,table,.kpi,.cb')&&el.children.length<2&&el.textContent.trim().length<60&&el.getBoundingClientRect().height<60)){head.push(el);return}
    if(el.matches('.kr,.rkg,.cg2,.cg3,.cp-ch')){var cls=el.className;var all=head.some(function(h){return /Projec/.test(h.textContent)})?'Projecção':el.querySelector('.kpi-smart')?'Packs':el.matches('.cp-ch')?'Gráficos':null;Array.from(el.children).forEach(function(k){
      var w=el.matches('.kr')?'kr':el.matches('.rkg')?'rkg':el.matches('.cp-ch')?'cp-ch':null;push(k,w,all)});return}
    var tables=el.querySelectorAll('table');
    if(tables.length===1&&!el.querySelector('canvas,.kpi,.cb')&&(el.matches('.tbox,.cp-tw')||el.children.length<3)){porLinhas(chunks(el)).forEach(function(c){push(c)});return}
    if(el.matches('.kpi,.cb,.rkb,.tbox,.cp-c')||!el.children.length){push(el);return}
    var deep=el.querySelectorAll('table,canvas,.kpi,.cb').length>1||el.getBoundingClientRect().height>H*0.8||tables.length;
    if(deep&&!el.matches('table,thead,tbody,tr')){Array.from(el.children).forEach(walk);return}
    push(el);
  }
  Array.from(p.children).forEach(walk);
  if(head.length){var d=document.createElement('div');out.push({el:d,head:head,cat:'Resumo'})}
  return out;
}
function build(p){
  var list=atomise(p),order=['Resumo','Packs','Gráficos','Evolução','Projecção','Rankings','Tabela'];
  var holder=document.createElement('div');p.textContent='';p.appendChild(holder);
  order.forEach(function(cat){
    var g=list.filter(function(a){return a.cat===cat});if(!g.length)return;
    var pg;
    function neu(){if(pg)pg.classList.remove('on');pg=document.createElement('div');pg.className='pg on';pg.dataset.c=cat;holder.appendChild(pg)}
    function add(a){var added=[];a.head.forEach(function(h){pg.appendChild(h);added.push(h)});
      if(a.wrap){var w=pg.lastElementChild;if(!w||w.dataset.w!==a.wrap){w=document.createElement('div');w.className=a.wrap;w.dataset.w=a.wrap;pg.appendChild(w);added.push(w)}w.appendChild(a.el);added.push(a.el)}
      else{pg.appendChild(a.el);added.push(a.el)}return added}
    neu();
    g.forEach(function(a){
      var had=pg.childElementCount,added=add(a);
      if(had&&pg.scrollHeight>p.clientHeight){added.reverse().forEach(function(x){x.remove()});neu();add(a)}
    });
    pg.classList.remove('on');
  });
}
function paginate(){
  if(!document.documentElement.classList.contains('nsOn'))return;
  var p=panel(),prem=!p||p.id==='p-premios';
  var act=tnav.querySelector('.nb.active');bT.textContent='☰ '+(act?act.textContent.trim():'Menu');
  var pt=document.getElementById('ptxt'),on=pbar.querySelectorAll('.pb.active,.pb.on');
  bP.textContent='📅 '+(pt?pt.textContent.replace(/^·\s*/,'').replace('1 Janeiro 2026 a','até').replace(/ 2026$/,''):'Período');
  bP.style.display=sel.style.display=prem?'none':'';bar.style.display=prem?'none':'flex';
  if(prem)return;
  if(!p.querySelector('.pg'))build(p);
  var pages=Array.from(p.querySelectorAll('.pg')),cats=[];
  pages.forEach(function(d){if(cats.indexOf(d.dataset.c)<0)cats.push(d.dataset.c)});
  var st=state[p.id]||(state[p.id]={c:cats[0],i:0});if(cats.indexOf(st.c)<0){st.c=cats[0];st.i=0}
  var mine=pages.filter(function(d){return d.dataset.c===st.c});st.i=Math.max(0,Math.min(st.i,mine.length-1));
  sel.innerHTML=cats.map(function(c){return'<option'+(c===st.c?' selected':'')+'>'+c+'</option>'}).join('');
  pages.forEach(function(d){d.classList.toggle('on',d===mine[st.i]);d.style.zoom=1});
  var d=mine[st.i],H=p.clientHeight,z=1;
  for(var k=0;k<10&&d;k++){var r=d.getBoundingClientRect(),over=Math.max(r.height/(p.getBoundingClientRect().bottom-r.top-4),d.scrollWidth/d.clientWidth);if(over<=1.005)break;z/=Math.min(over,1.12);d.style.zoom=z}
  info.textContent=(st.i+1)+' de '+mine.length;
  var ci=cats.indexOf(st.c);prev.disabled=!st.i&&!ci;next.disabled=st.i===mine.length-1&&ci===cats.length-1;
  prev.onclick=function(){if(st.i)st.i--;else{st.c=cats[ci-1];st.i=999}paginate()};
  next.onclick=function(){if(st.i<mine.length-1)st.i++;else{st.c=cats[ci+1];st.i=0}paginate()};
  sel.onchange=function(){st.c=sel.value;st.i=0;paginate()};
}
var x0=null;main.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
main.addEventListener('touchend',function(e){if(x0==null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>60){var b=dx<0?next:prev;if(!b.disabled)b.click()}},{passive:true});
function later(){clearTimeout(timer);timer=setTimeout(function(){busy=true;paginate();setTimeout(function(){busy=false},60)},250)}
new MutationObserver(function(){var p=panel();if(!busy&&p&&p.id!=='p-premios'&&!p.querySelector('.pg')&&p.childElementCount)later()}).observe(main,{childList:true,subtree:true});
new MutationObserver(later).observe(main,{subtree:true,attributes:true,attributeFilter:['class']});
new MutationObserver(later).observe(db,{attributes:true,attributeFilter:['style','class']});
if(document.fonts){document.fonts.ready.then(later);document.fonts.addEventListener('loadingdone',later)}
setTimeout(later,2500);
var W=innerWidth;addEventListener('resize',function(){if(Math.abs(innerWidth-W)>40){location.reload()}else later()});
later();
}
})();
