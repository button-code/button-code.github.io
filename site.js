(()=>{const A=k=>D.A.find(a=>a.k===k),pad=n=>String(n).padStart(3,'0');
const icon=(a,v)=>`<svg class="h-6 w-6 shrink-0 transition duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a.i[v]}</svg>`;
function btn(k,n,attr=''){const a=A(k),s=D.S[n-1],f=D.F[s.f],st=s.vars?` style="${s.vars}"`:'',at=`type="button" aria-label="${a.n}"${attr}`;
 return f.fx?`<button ${at}${st} class="bx${s.f+1} ${D.K.FXBASE} ${D.K.FXC}"><span class="${D.K.FXIN} ${D.K.FXI}">${icon(a,s.v)}</span></button>`:`<button ${at}${st} class="${D.K.BASE} ${f.c}">${icon(a,s.v)}</button>`}
const look=n=>D.F[D.S[n-1].f],col=n=>D.C[D.S[n-1].ci];
const defn=(k,n)=>`${k}${pad(n)} is a ${A(k).n.toLowerCase()} button, style ${pad(n)}: ${col(n).toLowerCase()} colour, look ${D.S[n-1].f+1} “${look(n).en}” (${look(n).d.toLowerCase()}).`;
function snippet(k,n){const a=A(k),f=look(n),css=f.css.replace(D.K.PROP,'').trim();
 return `<!-- ${k}${pad(n)} ${a.n} / ${f.en} ${col(n)} -->\n${css?`<style>\n${css.includes('bx-rot')?D.K.PROP+'\n':''}${css}\n</style>\n`:''}${btn(k,n,` onclick="${a.js.replace(/"/g,'&quot;')}"`)}`}
const prompt=(k,n)=>`Add a ${A(k).n} button to my web page. Button code ${k}${pad(n)}: look “${look(n).en}” (${look(n).d.toLowerCase()}), ${col(n).toLowerCase()} colour.\nWhen pressed it ${A(k).do}.\nUse this Tailwind CSS code exactly as it is. Keep the aria-label. Only change the element id inside onclick to match my page.\n\n${snippet(k,n)}`;
let tt;const toast=t=>{const e=document.getElementById('toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),1600)};
const copy=async(t,m)=>{try{await navigator.clipboard.writeText(t);toast(m)}catch{toast('Select the text and copy')}};
const parse=v=>{const m=/^([A-Za-z]{2})(\d{1,3})$/.exec((v||'').trim());if(!m)return null;const k=m[1].toUpperCase(),n=+m[2];return A(k)&&n>=1&&n<=168?[k,n]:null};
const setPlan=n=>{try{const p=JSON.parse(localStorage.getItem('btnplan2'))||{};p.all=n;p.z={};p.b={};localStorage.setItem('btnplan2',JSON.stringify(p))}catch{}};
const K=document.body.dataset.k;
if(K){let cur=107,tab='code';const grid=document.querySelector('.grid'),out=document.getElementById('out');
 const page=p=>{grid.dataset.p=p;document.querySelectorAll('.pages button').forEach(b=>b.setAttribute('aria-selected',b.dataset.p==p))};
 const sel=(n,push)=>{cur=n;const s=D.S[n-1];page(s.ci);document.querySelectorAll('.cell').forEach(c=>c.classList.toggle('on',+c.dataset.n===n));
  const st=document.getElementById('stage');st.style.background=s.bg;st.innerHTML=btn(K,n);
  document.getElementById('dcode').textContent=K+pad(n);document.getElementById('cc').textContent=K+pad(n);document.getElementById('ddef').textContent=defn(K,n);
  out.textContent=tab==='code'?snippet(K,n):prompt(K,n);if(push)history.replaceState(null,'','#'+K+pad(n))};
 grid.addEventListener('click',e=>{const c=e.target.closest('.cell');if(c)sel(+c.dataset.n,1)});
 document.querySelectorAll('.pages button').forEach(b=>b.onclick=()=>{page(b.dataset.p);sel(+b.dataset.p*28+(cur-1)%28+1,1)});
 document.querySelectorAll('.dt button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;document.querySelectorAll('.dt button').forEach(x=>x.setAttribute('aria-selected',x===b));sel(cur)});
 document.getElementById('cp').onclick=()=>copy(out.textContent,tab==='code'?'Code copied':'Prompt copied');
 document.getElementById('plan').onclick=()=>setPlan(cur);
 document.getElementById('cpcode').onclick=()=>copy(K+pad(cur),'Copied '+K+pad(cur));
 const det=document.getElementById('detail'),z=document.getElementById('zoom');z.onclick=()=>{det.classList.toggle('big');z.textContent=det.classList.contains('big')?'✕':'⤢'};
 addEventListener('keydown',e=>{if(e.key==='Escape'&&det.classList.contains('big'))z.click();
  if(['ArrowRight','ArrowLeft'].includes(e.key)&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))sel((cur+(e.key==='ArrowRight'?0:166))%168+1,1)});
 const fromHash=()=>{const p=parse(location.hash.slice(1));sel(p&&p[0]===K?p[1]:cur)};addEventListener('hashchange',fromHash);fromHash();}
const f=document.getElementById('find');
if(f){const q=document.getElementById('q'),hit=document.getElementById('hit'),slug=k=>A(k).s;
 const show=()=>{const p=parse(q.value);if(!p){hit.innerHTML='<p>Not a code yet. Try FS107, NX009 or CL150.</p>';return}const [k,n]=p,c=k+pad(n);
  hit.innerHTML=`<div class="stagebox" style="background:${D.S[n-1].bg}">${btn(k,n)}</div><div><p>${defn(k,n)}</p><a href="${slug(k)}.html#${c}">Get the code and AI prompt for ${c} →</a></div>`};
 document.getElementById('planbig').onclick=()=>{const p=parse(q.value);if(p)setPlan(p[1])};
 f.onsubmit=e=>{e.preventDefault();const p=parse(q.value);if(p&&matchMedia('(max-width:820px)').matches){location.href=`${slug(p[0])}/#${p[0]+pad(p[1])}`;return}show()};q.oninput=()=>{if(parse(q.value))show()};show();}
})();
(function(){try{var S='buttoncode',q=location.search;if(/[?&]nt=1/.test(q))localStorage.setItem('vc-nt','1');if(localStorage.getItem('vc-nt'))return;var d=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Taipei'}),k='vc-'+S+'-'+d;if(localStorage.getItem(k))return;localStorage.setItem(k,'1');fetch('https://script.google.com/macros/s/AKfycbwaaGDeiywcLvpfQLHhl3dVi9zabM7cCq-796dW2G9WqoSPL6oQMo26179zSe8xPeps/exec',{method:'POST',mode:'no-cors',keepalive:true,body:JSON.stringify({s:S})}).catch(function(){})}catch(e){}})();
