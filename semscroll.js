/* Dashboard Deluxe 2.18 · 01/01/2027 · tudo numa página que desce, no computador e no telemóvel; nada para os lados. */
(function(){
var db=document.getElementById('db');if(!db)return;
var main=db.querySelector('.main'),tel=matchMedia('(max-width:899px),(max-height:500px)').matches;
db.classList.add('ns');
var css=document.createElement('style');
css.textContent=tel?`
html,body{max-width:100%;overflow-x:hidden}
.ns *{box-sizing:border-box}
#db.ns{width:100%;max-width:100%;overflow-x:clip}
.ns .topbar{position:static!important;display:flex!important;flex-wrap:wrap!important;align-items:center;justify-content:space-between;gap:8px;height:auto!important;padding:8px 10px!important}
.ns .topbar .tb-brand{order:1;display:flex!important;align-items:center;gap:6px;width:auto!important;min-width:0}
.ns .topbar .tb-brand *{white-space:nowrap}
@media(max-width:460px){.ns .topbar .tb-title,.ns .topbar .tb-bsep{display:none!important}}
.ns .topbar .tb-sg{height:19px!important;width:auto!important}
.ns .topbar .tb-r{order:2;display:flex!important;width:auto!important;margin:0 0 0 auto!important;padding:0!important}
.ns .topbar .tb-r>*:not(.tb-f2m){display:none!important}
.ns .topbar .tb-f2m{display:block!important;height:19px!important;width:auto!important}
.ns .topbar .tnav{order:3;display:grid!important;flex:0 0 100%!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:100%!important;max-width:100%!important;overflow:visible!important;margin:0!important;padding:0!important}
.ns .topbar .tnav .nb{width:100%;min-width:0;margin:0!important;border-radius:9px!important;min-height:40px;justify-content:center;text-align:center;white-space:normal!important;font-size:12px!important;line-height:1.2;padding:4px!important}
.ns>.pbar{position:static!important;display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px!important;overflow:visible!important;padding:8px 10px!important}
.ns>.pbar .pb{width:100%;min-width:0;margin:0;min-height:36px;padding:4px!important}
.ns>.pbar .plbl,.ns>.pbar .ptxt,.ns>.pbar .warn-badge{grid-column:1/-1}
.ns>.pbar .psep{display:none}.ns>.pbar [data-p=acum]{grid-column:1/-1}
.ns>.main{padding:10px!important;width:100%;max-width:100%;margin:0!important}
.ns .main *{min-width:0}
.ns .main canvas{max-width:100%!important}
.ns .main .cg2,.ns .main .cg3{grid-template-columns:minmax(0,1fr)!important}
.ns .main .kr{grid-template-columns:repeat(2,minmax(0,1fr))!important}
.ns .main .kpi-seg{grid-column:1/-1}
.ns .main .rkg{grid-template-columns:repeat(2,minmax(0,1fr))!important}
.ns .main .rkr{padding:4px 7px;gap:4px}.ns .main .rkbw{display:none}
.ns .main table{width:100%!important;min-width:0!important;table-layout:fixed;font-size:11.5px;margin-bottom:8px}
.ns .main th,.ns .main td{padding:6px 3px!important;white-space:normal!important;overflow-wrap:anywhere;min-width:0!important}
.ns .main .tsc,.ns .main .cp-tw{overflow:visible!important}
.ns .nsT table{font-size:12px}.ns .nsT td{border-bottom:1px solid #ffffff14;text-align:right}.ns .nsT th{text-align:right;color:#bfb5e6}.ns .nsT td:first-child,.ns .nsT th:first-child{text-align:left;width:44%}
`:`
html,body{max-width:100%;overflow-x:hidden}
.ns .topbar .tnav{flex-wrap:wrap!important;overflow:visible!important;row-gap:4px}
.ns .topbar .tb-f2m{display:block!important}
.ns .main .tsc,.ns .main .cp-tw{overflow:visible!important}
.ns .main canvas{max-width:100%!important}
.ns .main table.nsFit{width:100%!important;min-width:0!important;font-size:11px}
.ns .main table.nsFit th,.ns .main table.nsFit td{padding:6px 3px!important;white-space:normal!important;min-width:0!important}
.ns .main table.nsFit.nsFit2{table-layout:fixed;font-size:10px}.ns .main table.nsFit2 th,.ns .main table.nsFit2 td{padding:5px 1px!important;overflow-wrap:anywhere;letter-spacing:0!important}.ns .main table.nsFit2 *{min-width:0!important;letter-spacing:0!important;font-size:10px!important}
`;
document.head.appendChild(css);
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
var timer;
/* telemóvel: tabelas largas passam a várias tabelas estreitas, umas por baixo das outras */
function partir(){
  Array.from(main.querySelectorAll('table')).forEach(function(t){
    if(t.dataset.ns)return;
    var box=t.closest('.tbox');
    if(!box||box.querySelectorAll('table').length>1){box=document.createElement('div');t.parentNode.insertBefore(box,t);box.appendChild(t)}
    var mark=document.createComment('ns');box.parentNode.insertBefore(mark,box);
    var list=chunks(box),ref=mark;
    list.forEach(function(x){Array.from(x.querySelectorAll('table')).forEach(function(y){y.dataset.ns=1});ref.parentNode.insertBefore(x,ref.nextSibling);ref=x});
    mark.remove();
  });
}
/* computador: só aperta a tabela que não couber na largura */
function apertar(){
  Array.from(main.querySelectorAll('table')).forEach(function(t){
    if(t.offsetParent&&t.offsetWidth>t.parentNode.clientWidth+1)t.classList.add('nsFit');
    if(t.offsetParent&&t.offsetWidth>t.parentNode.clientWidth+1)t.classList.add('nsFit2');
  });
}
function later(){clearTimeout(timer);timer=setTimeout(tel?partir:apertar,120)}
new MutationObserver(later).observe(main,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
addEventListener('resize',later);
if(document.fonts)document.fonts.ready.then(later);
later();
})();
