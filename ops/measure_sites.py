"""python3 ops/measure_sites.py <folder of cloned sites>  (needs: python3 -m http.server 8790 running in that folder)
Measures whether each home page fits one screen at 4 sizes. Pass = scrollHeight <= innerHeight + 4."""
import os,sys,json,asyncio
from playwright.async_api import async_playwright
R=os.path.abspath(sys.argv[1]);SZ={'phone_up':(390,664),'phone_side':(844,390),'laptop':(1366,768),'desktop':(1920,994)}
JS='''()=>{const d=document.documentElement,b=document.body,h=innerHeight,w=innerWidth;const cs=getComputedStyle(b),hs=getComputedStyle(d);
const lock=/hidden|clip/.test(cs.overflowY)||/hidden|clip/.test(hs.overflowY);
const sh=Math.max(d.scrollHeight,b.scrollHeight);let cut=0,ex='';
for(const e of document.querySelectorAll('h1,h2,h3,p,button,a,li,td,label')){if(!e.innerText||!e.innerText.trim())continue;const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(r.width<4||r.height<4||s.visibility=='hidden'||s.opacity==0)continue;if(r.top>=h||r.bottom>h+4){let p=e.parentElement,sc=false,hid=false;while(p&&p!==b){const q=getComputedStyle(p);if(/auto|scroll/.test(q.overflowY)&&p.scrollHeight>p.clientHeight+2)sc=true;if(q.position=='fixed'&&q.display=='none')hid=true;if(q.opacity==0||q.visibility=='hidden')hid=true;p=p.parentElement}if(!sc&&!hid){cut++;if(!ex)ex=e.innerText.trim().slice(0,30)}}}
return {h,sh,lock,scroll:!lock&&sh>h+4,wide:d.scrollWidth>w+4,cut,ex,screens:+(sh/h).toFixed(2)}}'''
async def main():
  out={}
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for n in sorted(os.listdir(R)):
      out[n]={}
      for k,(w,h) in SZ.items():
        c=await b.new_context(viewport={'width':w,'height':h},is_mobile=k.startswith('phone'),has_touch=k.startswith('phone'))
        pg=await c.new_page()
        await pg.route('**/*',lambda r:r.continue_() if r.request.url.startswith('http://localhost') else r.abort())
        try:
          await pg.goto(f'http://localhost:8790/{n}/index.html',wait_until='load',timeout=15000);await pg.wait_for_timeout(900)
          out[n][k]=await pg.evaluate(JS)
        except Exception as e: out[n][k]={'err':str(e)[:80]}
        await c.close()
    await b.close()
  json.dump(out,open('measure.json','w'),indent=1)
  for n,v in out.items():
    print(n.ljust(22),' '.join(f"{k}:{'ERR' if 'err' in x else ('SCROLL' if x['scroll'] else 'ok')+(' '+str(x['screens']))+(' W' if x['wide'] else '')+(f' cut{x['cut']}' if x['cut'] else '')}" for k,x in v.items()))
asyncio.run(main())
