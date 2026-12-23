// Dashboard Santogal Rent v1.4
const MES=['JANEIRO','FEVEREIRO','MARÇO','ABRIL','MAIO','JUNHO','JULHO','AGOSTO','SETEMBRO','OUTUBRO','NOVEMBRO','DEZEMBRO'];
const CURTO=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const LOC=['Cacém','Abrunheira','Cascais','Alves Redol','Visconde Valmor','Alfragide','Loures'].map(n=>({n}));
// URL /exec do Apps Script (Código.gs) deste dashboard
const API='https://script.google.com/macros/s/AKfycbwPluRrpIHiKOOodf2C0X7LsrNm5D8OyduCtRX0ZmCxss_NJCtqyFzBabDOa6lT3rx8/exec';

// meses fechados de um ano (para médias e comparações justas)
const fechados=(y,hoje=new Date())=>MES.map((_,m)=>m).filter(m=>new Date(y,m+1,1)<=hoje);
function soma(data,y,locs,meses){
  const o={renda:0,fat:0,ext:0,apv:0,dias:0};
  for(const i of locs){ const d=data[y+'|'+i]; if(!d||!d.m) continue; for(const m of meses){ const r=d.m[m]; if(!r) continue; for(const k in o) o[k]+=r[k]||0; } }
  return o;
}
function ocup(data,y,locs){
  const f=fechados(y); const a=[];
  for(const i of locs){ const d=data[y+'|'+i]; if(!d||!d.m) continue; const t=f.map(m=>d.m[m]).filter(r=>r&&(r.renda||r.fat||r.dias)).map(r=>r.taxa).filter(v=>v!=null); if(t.length) a.push(t.reduce((s,v)=>s+v,0)/t.length); }
  return a.length?a.reduce((s,v)=>s+v,0)/a.length:null;
}
if(typeof module!=='undefined') module.exports={LOC,soma,ocup,fechados};

if(typeof document!=='undefined') (function(){
const $=id=>document.getElementById(id);
const TODOS=LOC.map((_,i)=>i), MESES=MES.map((_,i)=>i);
const agora=new Date().getFullYear();
let ANOS=[]; for(let y=2025;y<=Math.max(2027,agora);y++) ANOS.push(y);
let ano=Math.max(2025,agora), sel=-1, erroGeral='', lido=0, aLer=false;
let data={}, vista='mapa';
const GUARDA='stgrent.dados';
const eur=v=>v==null?'—':v.toLocaleString('pt-PT',{minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:'always'})+' €';
const curto=v=>v==null?'—':Math.round(v).toLocaleString('pt-PT',{useGrouping:'always'})+' €';
const pct=v=>v==null||!isFinite(v)?'—':(v*100).toLocaleString('pt-PT',{maximumFractionDigits:1})+'%';
const delta=(a,b)=>!b?null:a/b-1;
const tag=d=>d==null?'':'<span class="'+(d>=0?'up':'dn')+'">'+(d>=0?'▲ ':'▼ ')+pct(Math.abs(d))+'</span>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function usar(r){ if(!r||!r.d) throw new Error('resposta'); data=r.d; lido=r.lido; if(r.anos) ANOS=r.anos; }
// pedido normal; se o telemóvel o bloquear, tenta por <script> (JSONP), como no Deluxe
function jsonp(url){ return new Promise((ok,mau)=>{ const cb='cb'+Date.now(), s=document.createElement('script');
  const fim=()=>{ clearTimeout(t); delete window[cb]; s.remove(); };
  const t=setTimeout(()=>{fim();mau(new Error('tempo'))},60000);
  window[cb]=r=>{fim();ok(r)}; s.onerror=()=>{fim();mau(new Error('rede'))};
  s.src=url+(url.includes('?')?'&':'?')+'callback='+cb; document.head.append(s); }); }
async function carregar(fresco){
  if(!API){ erroGeral='Falta ligar o Apps Script a esta página.'; desenha(); return; }
  if(aLer) return; aLer=true; desenha();
  const url=API+(fresco?'?fresh=1':'');
  try{
    let r; try{ r=await fetch(url,{cache:'no-store'}).then(x=>x.json()); }catch(_){ r=await jsonp(url); }
    usar(r); erroGeral='';
    try{ localStorage.setItem(GUARDA,JSON.stringify(r)); }catch(_){}
  }catch(_){ erroGeral=lido?'Não foi possível atualizar. Os valores mostrados são da última leitura.':'Não foi possível ler os valores. Carrega em “Atualizar” para tentar de novo.'; }
  aLer=false; desenha();
}
function desenha(){
  const prev=ano-1, tem=ANOS.includes(prev), f=fechados(ano), locs=sel<0?TODOS:[sel];
  const cmp=(key,ls)=>{ if(!tem||!f.length) return null; const ok=ls.filter(i=>data[ano+'|'+i]?.m&&data[prev+'|'+i]?.m); const a=soma(data,ano,ok,f), b=soma(data,prev,ok,f);
    return ok.length?delta(a[key],b[key]):null; };
  const periodo=f.length?(f.length===12?'':' (Jan–'+CURTO[f.length-1]+')'):'';
  $('years').innerHTML=ANOS.map(y=>'<button class="hb" data-y="'+y+'" aria-pressed="'+(y===ano)+'">'+y+'</button>').join('');
  $('chips').innerHTML=[-1,...TODOS].map(i=>'<button class="ch" data-i="'+i+'" aria-pressed="'+(i===sel)+'">'+(i<0?'Todos':LOC[i].n)+'</button>').join('');
  $('msg').style.display=erroGeral?'block':'none'; $('msg').textContent=erroGeral;
  const há=locs.some(i=>data[ano+'|'+i]?.m);
  const t=soma(data,ano,locs,MESES), res=t.fat-t.renda, oc=ocup(data,ano,locs);
  const vs=d=>d==null?'':tag(d)+' vs '+prev+periodo;
  let dres=null; if(tem&&f.length){ const ok=locs.filter(i=>data[ano+'|'+i]?.m&&data[prev+'|'+i]?.m); const a=soma(data,ano,ok,f), b=soma(data,prev,ok,f); dres=(a.fat-a.renda)-(b.fat-b.renda); if(!ok.length) dres=null; }
  const oa=tem&&f.length?ocup(data,prev,locs):null;
  const K=(l,v,s,cls='')=>'<div class="k"><span>'+l+'</span><b class="'+cls+'">'+(há?v:'—')+'</b><small>'+(há?s:'')+'&nbsp;</small></div>';
  $('kpis').innerHTML=
    K('Faturado',eur(t.fat),vs(cmp('fat',locs)))+
    K('Rendas',eur(t.renda),vs(cmp('renda',locs)).replace('class="up"','class=""').replace('class="dn"','class=""'))+
    K('Resultado (faturado − rendas)',eur(res),dres==null?'':'<span class="'+(dres>=0?'up':'dn')+'">'+(dres>=0?'+':'')+curto(dres)+'</span> vs '+prev+periodo,res<0?'dn':'up')+
    K('Faturado / Rendas',pct(t.renda?t.fat/t.renda:null),'APV interno '+curto(t.apv))+
    K('Clientes a pagar',eur(t.ext),pct(t.fat?t.ext/t.fat:null)+' do faturado')+
    K('Taxa de ocupação',pct(oc),(oa!=null&&oc!=null?((oc-oa)>=0?'<span class="up">▲ ':'<span class="dn">▼ ')+Math.abs((oc-oa)*100).toLocaleString('pt-PT',{maximumFractionDigits:1})+' pts</span> · ':'')+t.dias.toLocaleString('pt-PT',{useGrouping:'always'})+' dias');
  $('vista').innerHTML=[['resumo','Por balcão'],['mapa','Mapa mensal']].map(([v,t])=>'<button class="ch" data-v="'+v+'" aria-pressed="'+(v===vista)+'">'+t+'</button>').join('');
  $('mapa').hidden=false; $('kpis').hidden=vista==='mapa';
  mapa(locs);
  evolucao(locs);
  grafico(locs,prev,tem);
  const sem=TODOS.filter(i=>data[ano+'|'+i]?.sem).map(i=>LOC[i].n), mau=TODOS.filter(i=>data[ano+'|'+i]?.falha).map(i=>LOC[i].n);
  const emCurso=ano===agora?'* Ano em curso: os totais incluem o mês em curso; as variações e a ocupação só contam meses fechados.':'';
  $('note').textContent=[aLer?'A ler as folhas…':'',mau.length?'Total incompleto, sem leitura de: '+mau.join(', ')+'.':'',sem.length?'Sem separador de '+ano+': '+sem.join(', ')+'.':'',emCurso].filter(Boolean).join('  ');
  $('when').textContent=aLer?'a atualizar…':lido?'atualizado '+(new Date(lido).toDateString()===new Date().toDateString()?'às ':'em '+new Date(lido).toLocaleDateString('pt-PT')+' às ')+new Date(lido).toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'}):'';
}
// mapa mensal acumulado, com as colunas das folhas
function mapa(locs){
  const nome=sel<0?'Todos os balcões':LOC[sel].n, ok=locs.filter(i=>data[ano+'|'+i]?.m), hoje=new Date();
  const f2=v=>v.toLocaleString('pt-PT',{minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:'always'})+' €';
  const p0=v=>v==null||!isFinite(v)?'—':Math.round(v*100)+'%';
  const sinal=(v,lim)=>v==null||!isFinite(v)?['','']:v>=lim?['g1','up']:['r1','dn'];
  const cel=(t,[bg,cor]=['',''])=>'<td class="'+bg+' '+cor+'">'+t+'</td>';
  const bal=vista==='resumo', comp=ANOS.includes(ano-1)&&fechados(ano).length;
  const vs=ls=>{ if(!comp) return ''; const c=ls.filter(i=>data[ano+'|'+i]?.m&&data[(ano-1)+'|'+i]?.m), f=fechados(ano); return '<td>'+tag(delta(soma(data,ano,c,f).fat,soma(data,ano-1,c,f).fat))+'</td>'; };
  const linha=(rot,s,taxa,vazio,extra='',tr='<tr>')=>{
    if(vazio) return tr+'<td>'+rot+'</td>'+'<td>—</td>'.repeat(10)+extra+'</tr>';
    const res=s.fat-s.renda, obj=s.renda?s.fat/s.renda:null;
    return tr+'<td>'+rot+'</td>'+cel(f2(s.renda))+cel(f2(s.fat))+cel(f2(s.ext))+cel(p0(s.fat?s.ext/s.fat:0),['','dn'])+cel(f2(s.apv))+cel(p0(s.fat?s.apv/s.fat:0),['','up'])
      +cel(p0(obj),sinal(obj,1))+cel(f2(res),sinal(res,0))+cel(p0(taxa),sinal(taxa,0.7))+cel(s.dias.toLocaleString('pt-PT',{useGrouping:'always'}))+extra+'</tr>'; };
  const porBalcao=()=>TODOS.map(i=>{ const tr='<tr data-i="'+i+'" style="cursor:pointer">', d=data[ano+'|'+i];
    return linha(LOC[i].n,soma(data,ano,[i],MESES),ocup(data,ano,[i]),!d?.m,comp?vs([i])||'<td>—</td>':'',tr); }).join('');
  const linhas=bal?porBalcao():MES.map((m,k)=>{
    const s=soma(data,ano,ok,[k]);
    const t=ok.map(i=>data[ano+'|'+i].m[k]).filter(r=>r&&(r.renda||r.fat||r.dias)&&r.taxa!=null).map(r=>r.taxa);
    const aberto=ano===hoje.getFullYear()&&k===hoje.getMonth()?'<span class="ab">EM ABERTO</span>':'';
    // variação do mês face ao mesmo mês do ano anterior (só meses fechados)
    let v='';
    if(comp){ const c=ok.filter(i=>data[(ano-1)+'|'+i]?.m);
      v='<td>'+(fechados(ano).includes(k)?tag(delta(soma(data,ano,c,[k]).fat,soma(data,ano-1,c,[k]).fat))||'—':'—')+'</td>'; }
    return linha(m+aberto,s,t.length?t.reduce((a,b)=>a+b,0)/t.length:null,!(s.renda||s.fat||s.dias),v); }).join('');
  const msg=!ok.length?(locs.every(i=>data[ano+'|'+i]?.sem)?'Sem separador de '+ano+'.':aLer?'A ler…':'Sem valores para mostrar.'):'';
  $('mapa').innerHTML='<div class="t"><span>FACTURAÇÃO</span><span>'+nome.toUpperCase()+'</span><span>'+ano+'</span></div><div class="w">'+(msg?'<p style="padding:12px">'+msg+'</p>':
    '<table><thead><tr>'+[bal?'Balcão':'Mês','Rendas','Faturação','Clientes a Pagar','Clientes a Pagar %','APV Interno','APV Interno %','Objetivo Renda','Resultado','Taxa Ocup','Dias de Aluguer',...(comp?['vs '+(ano-1)]:[])].map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+linhas+'</tbody><tfoot>'+linha(ano,soma(data,ano,ok,MESES),ocup(data,ano,ok),false,vs(ok))+'</tfoot></table>')+'</div>';
}
// evolução por anos: totais de cada ano e variação face ao anterior (mesmos meses fechados)
function evolucao(locs){
  const linhas=ANOS.map(y=>{
    const ok=locs.filter(i=>data[y+'|'+i]?.m), s=soma(data,y,ok,MESES), res=s.fat-s.renda, f=fechados(y);
    const c=ok.filter(i=>data[(y-1)+'|'+i]?.m), a=soma(data,y,c,f), b=soma(data,y-1,c,f);
    const v=k=>ANOS.includes(y-1)&&f.length&&c.length?tag(delta(a[k],b[k]))||'—':'—';
    const vazio=!(s.renda||s.fat);
    return '<tr class="'+(y===ano?'sel':'')+'" data-y="'+y+'" style="cursor:pointer"><td>'+y+(y===agora?' *':'')+'</td>'+
      (vazio?'<td>—</td>'.repeat(8):'<td>'+curto(s.renda)+'</td><td>'+v('renda').replace(/class="(up|dn)"/,'')+'</td><td>'+curto(s.fat)+'</td><td>'+v('fat')+'</td><td class="'+(res<0?'dn':'up')+'">'+curto(res)+'</td><td>'+pct(s.renda?s.fat/s.renda:null)+'</td><td>'+pct(ocup(data,y,ok))+'</td><td>'+s.dias.toLocaleString('pt-PT',{useGrouping:'always'})+'</td>')+'</tr>'; }).join('');
  $('th').textContent='Evolução por anos · '+(sel<0?'Todos':LOC[sel].n);
  $('evo').innerHTML='<table><thead><tr><th>Ano</th><th>Rendas</th><th>Var.</th><th>Faturação</th><th>Var.</th><th>Resultado</th><th>Objetivo</th><th>Ocup.</th><th>Dias</th></tr></thead><tbody>'+linhas+'</tbody></table>';
}
function grafico(locs,prev,tem){
  const box=$('chart'), W=box.clientWidth, H=box.clientHeight; if(!W||!H) return;
  const mes=y=>MESES.map(m=>soma(data,y,locs,[m]).fat);
  const a=mes(ano), b=tem?mes(prev):MESES.map(()=>0);
  const max=Math.max(1,...a,...b); const passo=(()=>{const p=Math.pow(10,Math.floor(Math.log10(max/4)));return [1,2,2.5,5,10].map(x=>x*p).find(x=>x*4>=max)})(); const top=passo*4;
  if(H<40) return; const l=46,r=4,tp=6,bt=18,w=(W-l-r)/12,h=H-tp-bt, Y=v=>tp+h-Math.max(0,v)/top*h;
  const bw=Math.max(3,Math.min(18,(w-8)/2));
  const bar=(x,v,c)=>{ if(v<=0) return ''; const y=Y(v), rr=Math.min(4,bw/2,tp+h-y); return '<path fill="var('+c+')" d="M'+x+' '+(tp+h)+'V'+(y+rr)+'q0 -'+rr+' '+rr+' -'+rr+'h'+(bw-2*rr)+'q'+rr+' 0 '+rr+' '+rr+'V'+(tp+h)+'Z"/>'; };
  let s='';
  for(let i=0;i<=4;i++){ const v=passo*i; s+='<line x1="'+l+'" x2="'+(W-r)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="var(--line)"/><text x="'+(l-6)+'" y="'+(Y(v)+4)+'" text-anchor="end">'+(v>=1000?(v/1000).toLocaleString('pt-PT')+'k':v)+'</text>'; }
  MESES.forEach(m=>{ const x=l+w*m+w/2; s+=bar(x-bw-1,b[m],'--prev')+bar(x+1,a[m],'--cur')+'<text x="'+x+'" y="'+(H-4)+'" text-anchor="middle">'+CURTO[m]+'</text><rect data-m="'+m+'" x="'+(l+w*m)+'" y="0" width="'+w+'" height="'+H+'" fill="transparent"/>'; });
  box.querySelector('svg')?.remove();
  box.insertAdjacentHTML('afterbegin','<svg width="'+W+'" height="'+H+'" role="img" aria-label="Faturado por mês">'+s+'</svg>');
  $('ct').textContent='Faturado por mês'+(sel<0?'':' · '+LOC[sel].n);
  $('leg').innerHTML=(tem?'<i style="background:var(--prev)"></i>'+prev:'')+'<i style="background:var(--cur)"></i>'+ano;
  box.onmousemove=e=>{ const m=e.target.dataset?.m, tip=$('tip'); if(m==null){tip.style.display='none';return}
    tip.innerHTML='<b>'+CURTO[m]+'</b><br>'+ano+': '+eur(a[m])+(tem?'<br>'+prev+': '+eur(b[m]):''); tip.style.display='block';
    const R=box.getBoundingClientRect(); tip.style.left=Math.min(e.clientX-R.left+12,W-tip.offsetWidth)+'px'; tip.style.top=Math.max(0,e.clientY-R.top-50)+'px'; };
  box.onmouseleave=()=>$('tip').style.display='none';
}
document.addEventListener('click',e=>{
  const y=e.target.closest('[data-y]'), i=e.target.closest('[data-i]'), v=e.target.closest('[data-v]');
  if(y){ ano=+y.dataset.y; desenha(); }
  else if(v){ vista=v.dataset.v; desenha(); }
  else if(i){ sel=+i.dataset.i; vista='mapa'; desenha(); }
});
$('ref').onclick=()=>carregar(true);
addEventListener('resize',()=>desenha());
try{ usar(JSON.parse(localStorage.getItem(GUARDA))); }catch(_){}
carregar(false);
setInterval(()=>{ if(!document.hidden) carregar(false); },300000);
})();
