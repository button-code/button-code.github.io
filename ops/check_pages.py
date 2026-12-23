"""Run in the repo root: python3 ops/check_pages.py [page.html ...]
Checks every page and every guide section at 5 screen sizes: no page scroll, nothing cut off."""
import asyncio,sys,glob,threading,functools
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.async_api import async_playwright
P=sys.argv[1:] or ['index.html','guides.html','fullscreen.html','codes.html','track.html']+sorted(glob.glob('guide-*.html'))
SZ=[(1366,768),(1920,994),(390,664),(844,390),(360,640)]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();bad=0
    for w,h in SZ:
      g=await b.new_page(viewport={'width':w,'height':h});er=[]
      g.on('pageerror',lambda e:er.append(str(e)))
      await g.route('**/*',lambda r:r.continue_() if 'localhost' in r.request.url else r.abort())
      for f in P:
        for st in ([1,2,3,4,5,6] if f.startswith('guide-') else [0]):
          await g.goto('about:blank');await g.goto(f'http://localhost:8765/{f}'+(f'#p{st}' if st else ''));await g.wait_for_timeout(250)
          r=await g.evaluate('''()=>{const d=document.documentElement,o=[];if(d.scrollHeight>innerHeight+1&&getComputedStyle(document.body).overflowY!='hidden')o.push('pageY');if(document.body.scrollWidth>innerWidth+1)o.push('X'+document.body.scrollWidth);
           const S=document.querySelector('.sx.on');if(S&&S.scrollHeight>S.clientHeight+2)o.push('inner scroll '+(S.scrollHeight-S.clientHeight));if(S){const st=document.querySelector('.stage').getBoundingClientRect();for(const e of S.querySelectorAll('p,b,a,img,.vs,.bars,button')){const r=e.getBoundingClientRect();let q=e.parentElement,sc=/auto/.test(getComputedStyle(S).overflowY)?1:0;while(q&&q!==S){if(/auto/.test(getComputedStyle(q).overflowY))sc=1;q=q.parentElement}if(!sc&&r.height&&r.bottom>st.bottom+1){o.push('cut:'+(e.innerText||e.className).slice(0,20)+Math.round(r.bottom-st.bottom))}}
            for(const c of S.querySelectorAll('.cards>div')){if(c.scrollHeight>c.clientHeight+2)o.push('card '+c.innerText.slice(0,15))}}
           for(const e of document.querySelectorAll('.gx a, .gx h1,.gx img,.gx strong,.gx small,.gx .big,.top a.guide-link,.top a.plan-link,.rl')){const r=e.getBoundingClientRect();if(r.right>innerWidth+1||r.bottom>innerHeight+1)o.push('off '+(e.innerText||'img').slice(0,18));}
           for(const a of document.querySelectorAll('.glist a')){if(a.scrollHeight>a.clientHeight+2)o.push('row '+a.innerText.slice(0,12))}
           const L=document.querySelector('.lead1');if(L&&L.scrollHeight>L.clientHeight+2)o.push('lead1 over');return o}''')
          if r or er: bad+=1;print(w,h,f,st,r[:4],er[:2]);er.clear()
      await g.close()
    await b.close();print('issues',bad)
class H(SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
sv=ThreadingHTTPServer(("",8765),H);threading.Thread(target=sv.serve_forever,daemon=True).start()
asyncio.run(main())
