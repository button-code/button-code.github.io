/* Page templates (the syllabus strip on top of a page) + user-defined zones + teaching sample data.
   Loaded after buttons.js and en.js. */
const LESSON={title:'Build a web page with AI in 5 steps',cur:2,sub:1,
 st:[['Goal',['Who it is for','One result']],['Plan',['Sections','Sketch']],['Build',['Prompt','Buttons','Style']],['Check',['Phone','Desktop']],['Share',['Link','Feedback']]]};
/* k code, n name, c = can change colour scheme, o = moving object */
const TPL=[
 ['A','Metro stops',0,'▶'],['B','Flight board',0,'✈'],['C','Circuit board',0,'●'],['D','Neon sign',0,'✦'],['E','Magazine',0,''],
 ['F','Gold flare',1,'◆'],['G','Carnival',1,'✸'],['H','Dimension flip',1,'◈'],['I','Constellation',1,'✦'],['J','Match grid',1,'＋'],['K','Radar scan',1,'◎'],['L','Particle swarm',1,'•'],
 ['M','Footprints',0,'❚❚'],['N','Map pins',1,'⌖'],['O','Shoebox tags',0,'⌂'],['P','Zebra crossing',0,'▲'],['Q','Night street lamp',1,'☾'],['R','House numbers',0,'⌂'],
 ['S','Projector beam',0,'▼'],['T','Story bars',0,''],['U','Laser pointer',0,'●'],['V','Film strip',0,'▶'],['W','Thumb wheel',0,'◐'],['X','Stage curtain',0,'★'],
 ['Y','Clapperboard',0,'▶'],['Z','Self-driving route',0,'▲'],['AA','Sound-wave wall',0,'≋'],['AB','Pressure pipe',0,'◉'],['AC','Time card',0,'▮'],['AD','Seedling line',0,'✿'],
 ['AE','Gold ribbon',0,'∿'],['AF','Storage aisle',0,'▭'],['AG','Ore vein',0,'◆']
].map(([k,n,c,o])=>({k,n,c,o}));
const SCHEMES=[['Gold navy','#c9962c','#17283d'],['Green gold','#f3d58b','#102115'],['Rainbow','#ff6b5b','#4fb6ff'],['Flame','#ff6a00','#4a1c10'],['Neon','#00f0ff','#ff00d4'],['Mono red','#f2f2f2','#ff3b30']];
if(!plan.T||!TPL.some(t=>t.k===plan.T.k))plan.T={k:'K',c:2};
plan.zones=plan.zones||{};
for(const L in plan.zones)if(LAYOUTS[L]&&Array.isArray(plan.zones[L])&&plan.zones[L].length)LAYOUTS[L][2]=plan.zones[L];
const TP=k=>TPL.find(t=>t.k===k)||TPL[0];
const tplText=()=>{const t=TP(plan.T.k);return `Page template: ${t.k} ${t.n}`+(t.c?` · colour ${plan.T.c} ${SCHEMES[plan.T.c-1][0]}`:'')+` · ${plan.L==='pro'?'2 layers (stations + sub-pages)':'1 layer (stations)'} · fits one screen on desktop, phone upright and phone sideways`};
/* one syllabus strip; layers = 1 or 2 */
function strip(k,c,layers,small){const t=TP(k),N=LESSON.st.length,x=(LESSON.cur+.5)/N*100;
 return `<div class="syl${small?' sm':''}" data-t="${t.k}" data-c="${t.c?c:0}" style="--x:${x}%">`+
  `<div class="rail"><i class="fill"></i></div>${t.o?`<b class="obj" aria-hidden="true">${t.o}</b>`:''}`+
  `<div class="sts">${LESSON.st.map((s,i)=>`<div class="st ${i<LESSON.cur?'done':i===LESSON.cur?'cur':''}" style="--sc:${['#ff6b5b','#ffd84a','#3fd6a4','#4fb6ff','#c79cff'][i]}"><i>${i+1}</i><span>${s[0]}</span>${layers>1?`<div class="sb">${s[1].map((u,j)=>`<u class="${i===LESSON.cur&&j===LESSON.sub?'on':''}">${u}</u>`).join('')}</div>`:''}</div>`).join('')}</div></div>`}
/* the template picker */
function tplButton(){const t=TP(plan.T.k);return `<button type="button" class="tplb foc" id="tplb" aria-expanded="${tplOpen}"><i>${t.k}</i><span><b>Template</b><small>${t.n}</small></span><em>${tplOpen?'▴':'▾'}</em></button>`}
let tplOpen=false;
function tplPanel(){let p=document.getElementById('tplp');if(!tplOpen){p&&p.remove();return}
 if(!p){p=document.createElement('div');p.id='tplp';p.className='tplp';document.getElementById('z4').append(p)}
 const t=TP(plan.T.k),layers=plan.L==='pro'?2:1;
 p.innerHTML=`<div class="tph"><b>Page templates · ${TPL.length}</b><span class="ok">✓ Every template fits one screen</span><span class="ly">${layers===2?'Detailed = 2 layers: stations + sub-pages':'Simple = 1 layer: stations only'}</span>
  ${t.c?`<span class="cs">${SCHEMES.map((s,i)=>`<button type="button" data-sc="${i+1}" aria-pressed="${plan.T.c===i+1}" title="${s[0]}" aria-label="Colour ${s[0]}" style="--s1:${s[1]};--s2:${s[2]}"></button>`).join('')}</span>`:'<span class="cs mu">Fixed colours</span>'}
  <button type="button" class="act" id="tplx">Done</button></div>
  <div class="tpg">${TPL.map(x=>`<button type="button" class="tc ${x.k===t.k?'on':''}" data-tpl="${x.k}"><div class="tcv">${strip(x.k,x.k===t.k?plan.T.c:(x.c?2:0),layers,1)}</div><p><b>${x.k}</b> ${x.n}${x.c?' <em>colours</em>':''}</p></button>`).join('')}</div>`;
 fitCards()}
function fitCards(){document.querySelectorAll('.tcv').forEach(v=>{const s=v.clientWidth/520;v.firstElementChild.style.transform=`scale(${s})`;v.style.height=(v.firstElementChild.offsetHeight*s)+'px'})}
addEventListener('resize',()=>tplOpen&&fitCards());
/* zone editor */
function zoneEditor(){let d=document.getElementById('zed');if(!d){d=document.createElement('dialog');d.id='zed';document.body.append(d)}
 const L=plan.L,Z=ZS();
 d.innerHTML=`<h2>Zones · ${LAYOUTS[L][0]} layout</h2><p class="mu">Name each zone and pick its buttons. 1–6 zones. Everything still fits one screen.</p>
 <div class="zl">${Z.map((z,i)=>`<div class="zr" data-i="${i}"><b>${i+1}</b><input value="${z[1].replace(/"/g,'&quot;')}" maxlength="18" aria-label="Zone ${i+1} name"><div class="zk">${ACTIONS.map(a=>`<button type="button" data-k="${a.k}" aria-pressed="${z[2].includes(a.k)}" title="${a.en}">${a.k}</button>`).join('')}</div><button type="button" class="zx" aria-label="Remove zone ${i+1}" ${Z.length<2?'disabled':''}>✕</button></div>`).join('')}</div>
 <div class="zf"><button type="button" class="act" id="zadd" ${Z.length>5?'disabled':''}>+ Add zone</button><button type="button" class="act" id="zrst">Reset</button><span style="flex:1"></span><button type="button" class="act go" id="zok">Done</button></div>`;
 if(!d.open)d.showModal()}
function zonesFromEditor(){return [...document.querySelectorAll('#zed .zr')].map((r,i)=>[i+1,r.querySelector('input').value.trim()||`Zone ${i+1}`,[...r.querySelectorAll('.zk [aria-pressed=true]')].map(b=>b.dataset.k)])}
const ZDEF={pro:JSON.parse(JSON.stringify(LAYOUTS.pro[2])),sim:JSON.parse(JSON.stringify(LAYOUTS.sim[2]))};
function setZones(Z,reset){const L=plan.L;LAYOUTS[L][2]=Z;if(reset)delete plan.zones[L];else plan.zones[L]=Z;
 for(const k in plan.z)if(k.startsWith(L+'-'))delete plan.z[k];for(const k in plan.b)if(k.startsWith(L+'-'))delete plan.b[k];store.set('btnplan2',plan)}
document.addEventListener('click',e=>{const d=e.target.closest('#zed');if(!d)return;
 if(e.target.closest('.zk [data-k]')){const b=e.target.closest('[data-k]');b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')}
 else if(e.target.closest('.zx')){const Z=zonesFromEditor();Z.splice(+e.target.closest('.zr').dataset.i,1);setZones(Z.map((z,i)=>[i+1,z[1],z[2]]));zoneEditor();window.redraw&&redraw()}
 else if(e.target.id==='zadd'){const Z=zonesFromEditor();Z.push([Z.length+1,`Zone ${Z.length+1}`,['OP']]);setZones(Z);zoneEditor();window.redraw&&redraw()}
 else if(e.target.id==='zrst'){setZones(JSON.parse(JSON.stringify(ZDEF[plan.L])),1);zoneEditor();window.redraw&&redraw()}
 else if(e.target.id==='zok'){setZones(zonesFromEditor());d.close();window.redraw&&redraw()}});
document.addEventListener('change',e=>{if(e.target.closest('#zed input'))setZones(zonesFromEditor())});
/* plan text gets the template line */
{const pt=planText;planText=function(){return pt()+'\n'+tplText()+'.\nSample content: '+LESSON.title+' ('+LESSON.st.map(s=>s[0]).join(' → ')+').'}}
