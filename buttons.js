/* 按鈕圖鑑資料：14 種類，每種 168 款風格（28 造型 × 6 配色）。編號 = 種類碼 + 三位款號，例如 FS009 */
const ACTIONS = [
 {k:'FS',zh:'全螢幕',en:'Fullscreen',g:0,mv:'group-hover:scale-125',say:'把指定區塊放大到整個螢幕',js:"document.getElementById('box').requestFullscreen()",
  i:['<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>','<path d="M13 11l7-7M14 4h6v6M11 13l-7 7M4 14v6h6"/>','<path d="M11 5H4v15h15v-7M14 4h6v6M20 4l-9 9"/>']},
 {k:'SH',zh:'縮小',en:'Shrink',g:0,mv:'group-hover:scale-75',say:'離開全螢幕，縮回原本大小',js:"document.fullscreenElement && document.exitFullscreen()",
  i:['<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>','<path d="M20 4l-7 7M13 5v6h6M4 20l7-7M5 13h6v6"/>','<path d="M11 5H4v15h15v-7M20 4l-8 8M12 6v6h6"/>']},
 {k:'MN',zh:'最小化',en:'Minimize',g:0,mv:'group-hover:translate-y-1',say:'把視窗收到下方',js:"document.getElementById('box').classList.add('hidden')",
  i:['<path d="M5 18h14"/>','<path d="M12 4v10M8 10l4 4 4-4M5 20h14"/>','<path d="M4 5h16v14H4z"/><path d="M8 15.5h8" stroke-width="3"/>']},
 {k:'RS',zh:'還原',en:'Restore',g:0,mv:'group-hover:-translate-y-1',say:'把收起的視窗放回來',js:"document.getElementById('box').classList.remove('hidden')",
  i:['<path d="M4 9h11v11H4zM9 9V4h11v11h-5"/>','<path d="M12 15V5M8 9l4-4 4 4M5 20h14"/>','<path d="M8 4L4 8l4 4M4 8h10a5 5 0 010 11H8"/>']},
 {k:'OP',zh:'開啟',en:'Open',g:1,mv:'group-hover:scale-110',say:'打開彈出視窗',js:"document.getElementById('dialog').showModal()",
  i:['<path d="M4 4h16v16H4zM12 8v8M8 12h8"/>','<path d="M3 19V5h6l2 3h8v3M3 19l3-8h16l-3 8z"/>','<path d="M4 7h16M4 12h16M4 17h16"/>']},
 {k:'CL',zh:'關閉',en:'Close',g:1,mv:'group-hover:rotate-90',say:'關掉彈出視窗',js:"document.getElementById('dialog').close()",
  i:['<path d="M6 6l12 12M18 6L6 18"/>','<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>','<path d="M4 4h16v16H4zM9 9l6 6M15 9l-6 6"/>']},
 {k:'EX',zh:'展開',en:'Expand',g:1,mv:'group-hover:translate-y-1',say:'把收起的內容往下打開',js:"document.getElementById('more').classList.remove('hidden')",
  i:['<path d="M5 9l7 7 7-7"/>','<path d="M12 5v14M5 12h14"/>','<path d="M6 5l6 6 6-6M6 13l6 6 6-6"/>']},
 {k:'CO',zh:'折疊',en:'Collapse',g:1,mv:'group-hover:-translate-y-1',say:'把內容往上收起來',js:"document.getElementById('more').classList.add('hidden')",
  i:['<path d="M5 15l7-7 7 7"/>','<path d="M5 12h14"/>','<path d="M6 11l6-6 6 6M6 19l6-6 6 6"/>']},
 {k:'NX',zh:'下一頁',en:'Next',g:2,mv:'group-hover:translate-x-1',say:'往右翻一頁',js:"const s=document.getElementById('slides');s.scrollBy({left:s.clientWidth,behavior:'smooth'})",
  i:['<path d="M9 5l7 7-7 7"/>','<path d="M4 12h16M14 6l6 6-6 6"/>','<path d="M6 5l8 7-8 7zM18 5v14"/>']},
 {k:'PV',zh:'上一頁',en:'Back',g:2,mv:'group-hover:-translate-x-1',say:'往左翻一頁',js:"const s=document.getElementById('slides');s.scrollBy({left:-s.clientWidth,behavior:'smooth'})",
  i:['<path d="M15 5l-7 7 7 7"/>','<path d="M20 12H4M10 6l-6 6 6 6"/>','<path d="M18 5l-8 7 8 7zM6 5v14"/>']},
 {k:'PL',zh:'播放',en:'Play',g:2,mv:'group-hover:scale-110',say:'播放影片，再按一次暫停',js:"const v=document.getElementById('video');v.paused?v.play():v.pause()",
  i:['<path d="M7 4l13 8-13 8z"/>','<path d="M7 4l13 8-13 8z" fill="currentColor"/>','<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z" fill="currentColor"/>']},
 {k:'CP',zh:'複製',en:'Copy',g:2,mv:'group-hover:-translate-y-0.5',say:'把文字複製起來',js:"navigator.clipboard.writeText(document.getElementById('text').innerText)",
  i:['<path d="M9 9h11v11H9zM5 15H4V4h11v1"/>','<path d="M8 5H5v16h14V5h-3M8 3h8v4H8zM9 12h6M9 16h6"/>','<path d="M9 9h11v11H9zM5 15H4V4h11v1M14.5 12v5M12 14.5h5"/>']},
 {k:'SE',zh:'搜尋',en:'Search',g:2,mv:'group-hover:scale-110',say:'把游標放進搜尋框',js:"document.getElementById('search').focus()",
  i:['<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>','<circle cx="13" cy="11" r="6.5"/><path d="M8 16l-5 5M10.5 11h5M13 8.5v5"/>','<path d="M4 5h16M4 11h5M4 17h5"/><circle cx="15" cy="14" r="4"/><path d="M18 17l3 3"/>']},
 {k:'DL',zh:'下載',en:'Download',g:2,mv:'group-hover:translate-y-1',say:'下載指定的檔案',js:"const a=document.createElement('a');a.href='file.pdf';a.download='';a.click()",
  i:['<path d="M12 4v11M7 10l5 5 5-5M4 17v3h16v-3"/>','<path d="M12 3v11M8 10l4 4 4-4M5 8H3v13h18V8h-2"/>','<path d="M6 3h8l5 5v13H6zM12.5 10v7M9.5 14l3 3 3-3"/>']}
];
const GROUPS = [['視窗','Window'],['開關','Toggle'],['動作','Action']];

const BASE='group relative isolate inline-flex h-12 min-w-12 items-center justify-center gap-2 whitespace-nowrap px-3 text-sm font-bold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 motion-reduce:transition-none motion-reduce:animate-none';
const FXBASE='group relative isolate inline-flex h-12 min-w-12 whitespace-nowrap rounded-xl text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-sky-500';
const FXIN='relative flex h-full w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-3';
const PROP=`@property --r{syntax:'<angle>';initial-value:0deg;inherits:false}
@keyframes bx-rot{to{--r:360deg}}`;
const CALM=n=>`@media (prefers-reduced-motion:reduce){.bx${n},.bx${n} *,.bx${n}::before,.bx${n}::after{animation:none!important}}`;
/* 配色：a 主色、b 深色、d 淺色、e 亮色、n 近黑 */
const PAL={ink:['墨','#27272a','#09090b','#e4e4e7','#e5e7eb','#0a0a0c'],blue:['藍','#2563eb','#1e3a8a','#cfe0ff','#7cb3ff','#060d24'],green:['綠','#047857','#064e3b','#b9efd0','#4ade80','#03150e'],rose:['玫','#be185d','#831843','#ffc9dc','#f78fc2','#1c0511'],amber:['橙','#c2410c','#7c2d12','#ffd9b0','#fda55a','#1c0a03'],violet:['紫','#6d28d9','#4c1d95','#e0d4ff','#c79bff','#0f0524'],cyan:['青','#0e7490','#164e63','#bdf0fa','#22d3ee','#0b0420'],red:['紅','#b91c1c','#7f1d1d','#ffd0cc','#ff8f86','#1c0404'],gold:['金','#8a5a12','#17283d','#fff3c9','#f2cc6b','#17283d']};
const COLORS=[['原色','Original','#f2cc6b'],['藍','Blue','#2563eb'],['綠','Green','#047857'],['玫','Rose','#be185d'],['橙','Orange','#c2410c'],['紫','Violet','#6d28d9']];
const PAGE=['','blue','green','rose','amber','violet'],SWAP={blue:'cyan',green:'ink',rose:'red',amber:'gold',violet:'cyan'};
/* 28 種造型。o 原色；g 底色：W 白 L 淺 S 主色 D 深 G 漸層；v 圖示款 */
const FAMS=[
 {zh:'極簡線框',en:'Line',v:0,o:'ink',g:'W',d:'細框透明底，滑過反白',c:'rounded-lg border-2 border-[color:var(--b)] text-[color:var(--b)] hover:bg-[color:var(--b)] hover:text-white active:scale-90'},
 {zh:'實心膠囊',en:'Pill',v:1,o:'blue',g:'L',d:'圓膠囊加柔光陰影，滑過浮起',c:'rounded-full bg-[color:var(--a)] text-white shadow-[0_10px_18px_-4px_var(--a)] hover:-translate-y-1 hover:bg-[color:var(--b)] active:translate-y-0'},
 {zh:'毛玻璃',en:'Glass',v:2,o:'cyan',g:'G',d:'半透明霧面玻璃、上緣亮線',c:'rounded-2xl border border-white/50 bg-white/20 text-white shadow-[inset_0_1px_0_rgba(255,255,255,.8),0_8px_24px_rgba(0,0,0,.3)] backdrop-blur-md hover:bg-white/40 active:scale-95'},
 {zh:'立體按壓',en:'Press',v:1,o:'green',g:'L',d:'厚底按鈕，按下去真的會沉',c:'rounded-xl bg-[color:var(--a)] text-white shadow-[0_6px_0_var(--b)] hover:brightness-110 active:translate-y-1.5 active:shadow-[0_0_0_var(--b)]'},
 {zh:'果凍',en:'Jelly',v:0,o:'rose',g:'L',d:'亮面果凍，滑過會 Q 彈',c:'rounded-[20px] bg-[color:var(--a)] text-white shadow-[inset_0_4px_6px_rgba(255,255,255,.5),inset_0_-4px_6px_rgba(0,0,0,.2),0_5px_0_var(--b)] hover:animate-[bx-jelly_.7s_ease-in-out]',css:`@keyframes bx-jelly{30%{transform:scale(1.15,.82)}50%{transform:scale(.9,1.12)}70%{transform:scale(1.05,.96)}}`},
 {zh:'鍵盤鍵帽',en:'Keycap',v:2,o:'ink',g:'S',d:'白色鍵帽、厚下緣，按下變薄',c:'rounded-lg border border-b-[6px] border-zinc-400 bg-gradient-to-b from-white to-zinc-200 text-[color:var(--b)] shadow-md hover:to-white active:translate-y-1 active:border-b-2'},
 {zh:'霓虹管',en:'Neon',v:0,o:'cyan',g:'D',d:'燈管發光，滑過整顆點亮',c:'rounded-md border-2 border-[color:var(--e)] text-[color:var(--e)] shadow-[0_0_16px_var(--e),inset_0_0_12px_var(--a)] hover:bg-[color:var(--e)] hover:text-black hover:shadow-[0_0_34px_var(--e)] active:scale-95'},
 {zh:'漫畫貼紙',en:'Sticker',v:1,o:'comic',g:'S',d:'粗黑框、硬陰影，按下貼平',c:'border-[3px] border-black bg-[color:var(--e)] text-black shadow-[5px_5px_0_#000] hover:-rotate-6 active:translate-x-[5px] active:translate-y-[5px] active:rotate-0 active:shadow-none'},
 {zh:'流光外框',en:'Flow',v:0,o:'gold',g:'L',d:'光邊旋轉、掃光劃過',fx:1,css:`${PROP}
.bx9::before,.bx9::after{content:"";position:absolute;inset:-4px;z-index:-1;border-radius:15px;background:conic-gradient(from var(--r),var(--a),var(--e),var(--a),var(--d),var(--a));animation:bx-rot 3s linear infinite}
.bx9::after{filter:blur(11px);opacity:.8}
.bx9>span::after{content:"";position:absolute;inset:-10px auto -10px -60%;width:35%;background:rgba(255,255,255,.55);transform:skewX(-25deg);animation:bx-sweep 2.4s ease-in-out infinite}
@keyframes bx-sweep{60%,100%{left:150%}}
${CALM(9)}`},
 {zh:'烈焰爆發',en:'Flare',v:1,o:'gold',g:'D',d:'光暈閃動、強力抖動、光波擴散',fx:1,css:`${PROP}
.bx10{animation:bx-punch 2s ease-in-out infinite}
.bx10::before,.bx10::after{content:"";position:absolute;inset:-4px;z-index:-1;border-radius:15px;background:conic-gradient(from var(--r),var(--a),var(--e),var(--a),var(--d),var(--a),var(--e),var(--a));animation:bx-rot 1.4s linear infinite}
.bx10::after{inset:-11px;filter:blur(15px);animation:bx-rot 1.2s linear infinite,bx-flare .9s ease-in-out infinite alternate}
.bx10>span{animation:bx-wave 1.3s ease-out infinite}
@keyframes bx-punch{0%,62%,100%{transform:none}68%{transform:scale(1.1) rotate(-4deg)}74%{transform:scale(1.1) rotate(4deg)}80%{transform:scale(1.06) rotate(-2deg)}}
@keyframes bx-flare{to{opacity:.45;transform:scale(1.12,1.2)}}
@keyframes bx-wave{from{box-shadow:0 0 0 0 var(--e)}to{box-shadow:0 0 0 20px transparent}}
${CALM(10)}`},
 {zh:'嘉年華煙火',en:'Carnival',v:2,o:'gold',g:'L',d:'跑馬燈外框、彩點噴發、大彈跳',fx:1,css:`${PROP}
.bx11{animation:bx-party 1.6s ease-in-out infinite}
.bx11::before{content:"";position:absolute;inset:-6px;z-index:-1;border-radius:17px;background:repeating-conic-gradient(from var(--r),#fff 0 10deg,var(--a) 10deg 20deg);animation:bx-rot 4s linear infinite}
.bx11::after{content:"";position:absolute;inset:-26px;z-index:-2;border-radius:50%;background:radial-gradient(circle,var(--a) 3px,transparent 4px) 0 0/23px 21px,radial-gradient(circle,var(--b) 3px,transparent 4px) 9px 11px/29px 25px;animation:bx-boom 1.6s ease-out infinite}
@keyframes bx-party{0%,100%{transform:none}20%{transform:translateY(-7px) rotate(-7deg) scale(1.1)}40%{transform:scale(1.12,.88)}60%{transform:translateY(-4px) rotate(7deg) scale(1.06)}80%{transform:scale(.96,1.04)}}
@keyframes bx-boom{from{transform:scale(.4);opacity:1}to{transform:scale(1.4);opacity:0}}
${CALM(11)}`},
 {zh:'突破次元',en:'Dimension',v:0,o:'gold',g:'D',d:'整顆 3D 翻轉、放射光束',fx:1,css:`${PROP}
.bx12{animation:bx-flip 3.2s cubic-bezier(.6,-.3,.3,1.3) infinite}
.bx12::before{content:"";position:absolute;inset:-4px;z-index:-1;border-radius:15px;background:conic-gradient(from var(--r),var(--d),var(--a),var(--b),var(--e),var(--b),var(--d));animation:bx-rot 1.2s linear infinite}
.bx12::after{content:"";position:absolute;inset:-34px;z-index:-2;border-radius:50%;background:repeating-conic-gradient(from var(--r),var(--e) 0 6deg,transparent 6deg 18deg);-webkit-mask:radial-gradient(closest-side,#000 40%,transparent);mask:radial-gradient(closest-side,#000 40%,transparent);animation:bx-rot 6s linear infinite}
@keyframes bx-flip{0%,60%{transform:perspective(300px) rotateX(0)}72%{transform:perspective(300px) rotateX(180deg) scale(1.25)}86%,100%{transform:perspective(300px) rotateX(360deg)}}
${CALM(12)}`},
 {zh:'雙線框',en:'Double',v:1,o:'blue',g:'W',d:'雙層細框，滑過外框張開',c:'border-[6px] border-double border-[color:var(--a)] text-[color:var(--b)] hover:bg-[color:var(--d)] hover:shadow-[0_0_0_5px_var(--a)] active:scale-95'},
 {zh:'皮革縫線',en:'Stitch',v:0,o:'amber',g:'L',d:'實色底加一圈縫線',c:'rounded-xl border-2 border-dashed border-[color:var(--d)] bg-[color:var(--b)] text-[color:var(--d)] shadow-[0_0_0_5px_var(--b),0_10px_14px_rgba(0,0,0,.35)] hover:border-solid active:scale-95'},
 {zh:'軟浮雕',en:'Emboss',v:2,o:'ink',g:'L',d:'和底色同色的凸起，按下凹進去',c:'rounded-2xl bg-[color:var(--d)] text-[color:var(--b)] shadow-[6px_6px_12px_rgba(0,0,0,.28),-6px_-6px_12px_rgba(255,255,255,.95)] hover:text-[color:var(--a)] active:shadow-[inset_5px_5px_9px_rgba(0,0,0,.28),inset_-5px_-5px_9px_rgba(255,255,255,.95)]'},
 {zh:'科技切角',en:'Chamfer',v:1,o:'cyan',g:'D',d:'兩個切角的科幻面板',c:'bg-[color:var(--e)] text-black [clip-path:polygon(12px_0,100%_0,100%_calc(100%-12px),calc(100%-12px)_100%,0_100%,0_12px)] hover:bg-white active:scale-90 focus-visible:bg-white'},
 {zh:'蜂巢六角',en:'Hexagon',v:2,o:'amber',g:'L',d:'六角形，滑過轉一下',c:'bg-[color:var(--a)] px-4 text-white [clip-path:polygon(14px_0,calc(100%-14px)_0,100%_50%,calc(100%-14px)_100%,14px_100%,0_50%)] hover:rotate-12 hover:bg-[color:var(--b)] active:scale-90 focus-visible:bg-[color:var(--b)]'},
 {zh:'底線升起',en:'Rise',v:0,o:'green',g:'W',d:'只有底線，滑過顏色往上長滿',c:'border-b-4 border-[color:var(--a)] text-[color:var(--b)] before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-[color:var(--a)] before:transition-transform hover:text-white hover:before:scale-y-100 active:scale-95'},
 {zh:'滑入填色',en:'Slide',v:1,o:'violet',g:'L',d:'空心膠囊，滑過顏色從左邊滑入',c:'overflow-hidden rounded-full border-2 border-[color:var(--a)] bg-white text-[color:var(--a)] before:absolute before:inset-0 before:-z-10 before:-translate-x-full before:bg-[color:var(--a)] before:transition-transform before:duration-300 hover:text-white hover:before:translate-x-0 active:scale-95'},
 {zh:'流動漸層',en:'Gradient',v:2,o:'violet',g:'D',d:'深淺漸層，滑過顏色流動',c:'rounded-2xl bg-[linear-gradient(110deg,var(--b),var(--a),var(--b),var(--a))] bg-[length:300%_100%] text-white shadow-[0_0_0_2px_var(--e)] duration-700 hover:bg-[position:100%_0] active:scale-95'},
 {zh:'像素遊戲',en:'Pixel',v:0,o:'green',g:'D',d:'八位元方塊邊，按下往下一格',c:'bg-[color:var(--e)] text-black shadow-[0_-4px_0_#fff,0_4px_0_var(--a),-4px_0_0_var(--e),4px_0_0_var(--e)] hover:brightness-125 active:translate-y-1'},
 {zh:'票券缺口',en:'Ticket',v:1,o:'red',g:'L',d:'兩側有圓形缺口的票券',c:'bg-[color:var(--a)] px-5 text-white [mask:radial-gradient(circle_8px_at_0_50%,transparent_98%,#000)_left/51%_100%_no-repeat,radial-gradient(circle_8px_at_100%_50%,transparent_98%,#000)_right/51%_100%_no-repeat] hover:bg-[color:var(--b)] active:scale-95 focus-visible:bg-[color:var(--b)]'},
 {zh:'雙色對切',en:'Split',v:2,o:'red',g:'W',d:'斜切兩色，滑過對調',c:'rounded-full bg-[linear-gradient(135deg,var(--a)_50%,var(--b)_50%)] text-white shadow-lg hover:-scale-x-100 hover:[&>*]:-scale-x-100 active:opacity-80'},
 {zh:'呼吸燈',en:'Breathe',v:0,o:'blue',g:'D',d:'光暈慢慢亮、慢慢暗',c:'rounded-full bg-[color:var(--a)] text-white animate-[bx-breathe_2.4s_ease-in-out_infinite] hover:bg-[color:var(--b)] active:scale-90',css:`@keyframes bx-breathe{0%,100%{box-shadow:0 0 0 0 var(--e)}50%{box-shadow:0 0 22px 8px var(--e)}}`},
 {zh:'雷達波紋',en:'Radar',v:1,o:'red',g:'L',d:'一圈圈波紋往外擴散',c:'rounded-full bg-[color:var(--a)] text-white before:absolute before:inset-0 before:-z-10 before:animate-ping before:rounded-full before:bg-[color:var(--a)] before:opacity-60 hover:bg-[color:var(--b)] active:scale-90 motion-reduce:before:animate-none'},
 {zh:'手繪塗鴉',en:'Sketch',v:0,o:'ink',g:'W',d:'歪歪的手畫框，滑過晃一下',c:'border-[3px] border-[color:var(--a)] text-[color:var(--b)] [border-radius:255px_15px_225px_15px/15px_225px_15px_255px] hover:-rotate-6 hover:bg-[color:var(--d)] hover:[border-radius:15px_225px_15px_255px/255px_15px_225px_15px] active:scale-90'},
 {zh:'金屬拉絲',en:'Metal',v:2,o:'ink',g:'D',d:'金屬反光條紋，滑過反光移動',c:'rounded-lg bg-[linear-gradient(100deg,var(--d),#fff_18%,var(--e)_38%,var(--d)_55%,#fff_72%,var(--e))] bg-[length:200%_100%] text-black shadow-[inset_0_0_0_1px_#fff,0_5px_12px_rgba(0,0,0,.6)] duration-500 hover:bg-[position:100%_0] active:translate-y-0.5'},
 {zh:'液態水滴',en:'Liquid',v:1,o:'cyan',g:'L',d:'形狀像水一樣慢慢變形',c:'bg-[color:var(--a)] text-white animate-[bx-blob_4s_ease-in-out_infinite] [border-radius:60%_40%_45%_55%/55%_45%_55%_45%] shadow-[inset_4px_5px_8px_rgba(255,255,255,.4)] hover:bg-[color:var(--b)] active:scale-90',css:`@keyframes bx-blob{33%{border-radius:40% 60% 60% 40%/50% 60% 40% 50%}66%{border-radius:55% 45% 35% 65%/40% 50% 50% 60%}}`}
];
const NF=FAMS.length;
/* 168 款：款號 = 配色頁 × 28 + 造型，1–12 和第一版同編號 */
const STYLES=COLORS.flatMap((col,ci)=>FAMS.map((f,fi)=>{
 let p=ci?PAGE[ci]:f.o;if(ci&&p===f.o)p=SWAP[p];if(ci&&f.o==='comic'&&p==='amber')p='cyan';
 let [cz,a,b,d,e,n]=p==='comic'?['','#ff5c39','#000000','#ffe0d6','#fde047','#000']:PAL[p];
 if(p==='gold'&&f.fx){a='#c9962c'}
 const bg={W:'#ffffff',L:p==='gold'?'#f3ead3':d,S:fi===5&&!ci?'#8b93a1':a,D:n,G:`linear-gradient(135deg,${b},${a} 55%,${p==='ink'?'#52525b':'#be185d'})`}[f.g];
 const ink={W:b,L:b,S:fi===5&&!ci||p==='comic'?'#000000':'#ffffff',D:e,G:'#ffffff'}[f.g];
 const used=f.fx?'abde':[...'abde'].filter(x=>((f.c||'')+(f.css||'')).includes(`--${x}`)).join(''),V={a,b,d,e};
 return {n:ci*NF+fi+1,f:fi,ci,v:f.v,fx:f.fx,c:f.c,css:f.css,d:f.d,bg,ink,pal:V,zh:f.zh+(ci?'・'+cz:''),short:f.zh,en:f.en+(ci?' '+COLORS[ci][1]:''),vars:[...used].map(x=>`--${x}:${V[x]}`).join(';')}}));
const FXC='text-[color:var(--d)]',FXI='bg-[linear-gradient(90deg,var(--b),color-mix(in_srgb,var(--b)_72%,white),var(--b))]';
const A=k=>ACTIONS.find(a=>a.k===k), S=n=>STYLES[n-1], pad=n=>String(n).padStart(3,'0'), code=(k,n)=>k+pad(n);
const PAUSE='<path d="M8 5v14M16 5v14" stroke-width="4"/>', TICK='<path d="M4 12l6 6L20 6"/>';
function icon(a,n,alt){return `<svg class="h-6 w-6 shrink-0 transition duration-200 ${a.mv}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${alt||a.i[S(n).v]}</svg>`}
/* 一顆按鈕的 HTML；o.label 含文字、o.attr 額外屬性、o.alt 換圖示、o.text 換文字 */
function btn(k,n,o={}){const a=A(k),s=S(n),t=o.text||a.zh,inner=icon(a,n,o.alt)+(o.label?`<span>${t}</span>`:''),at=`type="button" aria-label="${o.aria||t}"${o.attr?' '+o.attr:''}`;
 const st=s.vars?` style="${s.vars}"`:'';
 return s.fx?`<button ${at}${st} class="bx${s.f+1} ${FXBASE} ${FXC}"><span class="${FXIN} ${FXI}">${inner}</span></button>`:`<button ${at}${st} class="${BASE} ${s.c}">${inner}</button>`}
function snippet(k,n,label){const a=A(k),s=S(n);
 return `<!-- ${code(k,n)} ${a.zh} ${a.en} / ${s.zh} ${s.en} -->\n${s.css?`<style>\n${s.css}\n</style>\n`:''}${btn(k,n,{label,attr:`onclick="${a.js}"`})}`}
function aiPrompt(k,n,label){const a=A(k),s=S(n);
 return `請在我的網頁加一顆「${a.zh} ${a.en}」按鈕，編號 ${code(k,n)}，風格「${s.zh} ${s.en}」：${s.d}。\n按下後：${a.say}。\n請直接使用下面的 Tailwind 程式碼，不要改樣式，只把 onclick 裡的 id 換成我網頁的區塊：\n\n${snippet(k,n,label)}`}
/* 我的組合 */
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let kit=store.get('btnkit',{}), label=store.get('btnkit-label',false);
for(const k in kit) if(!A(k)||!S(kit[k])) delete kit[k];
function kitText(){return '按鈕指定：'+ACTIONS.filter(a=>kit[a.k]).map(a=>`${a.zh} ${code(a.k,kit[a.k])}（${S(kit[a.k]).zh}）`).join('、')+`。形式：${label?'圖示＋文字':'只有圖示'}。`}
/* 整組程式碼：特效樣式只留一份 */
function kitCode(){const list=ACTIONS.filter(a=>kit[a.k]),css=[...new Set(list.map(a=>S(kit[a.k]).css).filter(Boolean))].map(c=>c.replace(PROP,'').trim()).join('\n');
 return (css?`<style>\n${css.includes('bx-rot')?PROP+'\n':''}${css}\n</style>\n`:'')+list.map(a=>snippet(a.k,kit[a.k],label).replace(/<style>[\s\S]*?<\/style>\n/,'')).join('\n')}
function kitPrompt(){return `請在我的網頁加上這些按鈕。\n${kitText()}\n\n每顆按下後：\n${ACTIONS.filter(a=>kit[a.k]).map(a=>`- ${a.zh}：${a.say}`).join('\n')}\n\n請直接使用下面的 Tailwind 程式碼，不要改樣式，只把 onclick 裡的 id 換成我網頁的區塊：\n\n${kitCode()}`}
const kitN=()=>ACTIONS.filter(a=>kit[a.k]).length;
const mini=(a,v=0)=>`<svg class="mini" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a.i[v]}</svg>`;
/* 效果：14 種動作 × 168 款風格的爆發 */
const calm=matchMedia('(prefers-reduced-motion:reduce)');
/* [顆數, 大小, 圓角, 距離倍率, 毫秒]；顆數 0 = 光圈 */
const BURST=[[0,3,50,1,500],[0,14,50,1,700],[8,16,4,1,700],[6,20,6,.7,450],[12,16,50,.9,750],[10,12,3,.8,420],[14,4,50,1.3,600],[12,24,0,1,480],[14,8,50,1,900],[0,10,12,1.4,800],[26,9,2,1.4,950],[20,5,0,1.6,700]];
function burst(t,n){const q=S(n),B=BURST[q.f%12],[c0,z,r,d0,ms]=B,c=c0&&c0+(q.f>11?4:0)+q.ci,d=d0*(q.f>23?1.25:1),dk=/^#0|^#1/.test(q.bg),col=dk?[q.pal.e,'#ffffff']:[q.pal.a,q.pal.b],w=Math.min(t.offsetWidth,t.offsetHeight,190),box=document.createElement('i');box.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:4';t.append(box);
 const put=(css,f,delay=0)=>{const e=document.createElement('i');e.style.cssText='position:absolute;left:50%;top:50%;opacity:0;'+css;box.append(e);e.animate(f,{duration:ms,delay,easing:'cubic-bezier(.1,.7,.3,1)'})};
 if(!c)for(let i=0;i<(q.f===9?3:2);i++)put(`width:50px;height:50px;margin:-25px;border:${z}px solid ${col[0]};border-radius:${r}%`,[{transform:'scale(.6)',opacity:1},{transform:`scale(${d*w/36})`,opacity:0}],i*130);
 else for(let i=0;i<c;i++){const a=i/c*360,k=w*.55*d*(q.f===10?.5+(i*7%10)/10:1),long=q.f%12===11||q.f%12===6;put(`width:${long?z*5:z}px;height:${z}px;margin:${-z/2}px;background:${col[i%col.length]};border-radius:${r}%`,[{transform:`rotate(${a}deg) translateX(20px) rotate(0deg)`,opacity:1},{transform:`rotate(${a}deg) translateX(${k}px) rotate(${long?0:q.f===10?540:90}deg)`,opacity:0}])}
 setTimeout(()=>box.remove(),ms+450)}
async function play(t,k,n,wall){if(calm.matches)return;const W=wall.getBoundingClientRect(),r=t.getBoundingClientRect(),z=Math.min(W.width/r.width,W.height/r.height),x=W.left+W.width/2-r.left-r.width/2,y=W.top+W.height/2-r.top-r.height/2,o='none',big=`translate(${x}px,${y}px) scale(${z})`,down='translateY(45%) scale(.3)';
 const F={FS:[o,big,big],SH:[o,'scale(.3)','scale(.3)'],MN:[o,down,down],RS:[down,'scale(1.08)',o],OP:['scale(0)','scale(1.12)',o],CL:[o,'scale(0) rotate(90deg)','scale(0) rotate(90deg)'],EX:['scaleY(.15)','scaleY(1.08)',o],CO:[o,'scaleY(.12)','scaleY(.12)'],NX:[o,'translateX(45%)','translateX(45%)'],PV:[o,'translateX(-45%)','translateX(-45%)'],PL:[o,'scale(1.12)',o,'scale(1.12)',o],CP:[o,'translate(14px,-14px)',o],SE:[o,'scale(1.2) rotate(-4deg)',o],DL:[o,'translateY(30%)',o]}[k];
 const z0=t.style.zIndex,b0=t.style.background;t.style.zIndex=5;t.style.background=S(n).bg;burst(t,n);
 try{await t.animate(F.map(f=>({transform:f})),{duration:k==='FS'?850:650,easing:'cubic-bezier(.3,1.1,.5,1)'}).finished}catch{}t.style.zIndex=z0;t.style.background=b0}
/* 版型：每個版型的區與每區的按鈕 */
const LAYOUTS={pro:['複雜型','多層課程',[[1,'終點',['OP','CP']],[2,'地圖',['PV','NX','SE']],[3,'日記',['EX','CO','DL']],[4,'工作區',['FS','SH','PL','CL']],[5,'收合列',['MN','RS','EX']]]],
 sim:['簡單型','純提案簡報',[[1,'頂列',['OP','CP','FS']],[2,'重點卡',['EX','CO']],[3,'對話',['PL','DL']],[4,'翻頁',['PV','NX']]]]};
/* plan.all 全區；plan.z["pro-4"] 分區；plan.b["pro-4-FS"] 分區裡的單顆。優先順序：單顆 > 分區 > 全區 */
let plan=store.get('btnplan2',null);if(!plan||!S(plan.all))plan={all:9,z:{},b:{}};plan.L='sim'; /* 每次進來預設簡單型 */plan.z=plan.z||{};plan.b=plan.b||{};
const ZS=()=>LAYOUTS[plan.L][2],eff=(z,k)=>plan.b[`${plan.L}-${z}-${k}`]||plan.z[`${plan.L}-${z}`]||plan.all;
function planText(){const L=plan.L,Y=LAYOUTS[L],zs=ZS().filter(z=>plan.z[L+'-'+z[0]]).map(z=>`區${z[0]} ${z[1]} ${pad(plan.z[L+'-'+z[0]])}`),bs=ZS().flatMap(z=>z[2].filter(k=>plan.b[`${L}-${z[0]}-${k}`]).map(k=>`區${z[0]} ${A(k).zh} ${code(k,plan.b[`${L}-${z[0]}-${k}`])}`));
 return `按鈕指定（${Y[0]}・${Y[1]}）：全區 ${pad(plan.all)} ${S(plan.all).zh}`+(zs.length?`；分區：${zs.join('、')}`:'')+(bs.length?`；單顆：${bs.join('、')}`:'')+'。\n各區按鈕：'+ZS().map(z=>`區${z[0]} ${z[1]} `+z[2].map(k=>code(k,eff(z[0],k))).join('、')).join('；')+'。'}
function planCode(){const seen=new Set(),pairs=[];ZS().forEach(z=>z[2].forEach(k=>{const n=eff(z[0],k),id=k+n;if(!seen.has(id)){seen.add(id);pairs.push([k,n])}}));
 const css=[...new Set(pairs.map(p=>S(p[1]).css).filter(Boolean))].map(c=>c.replace(PROP,'').trim()).join('\n');
 return (css?`<style>\n${css.includes('bx-rot')?PROP+'\n':''}${css}\n</style>\n`:'')+pairs.map(p=>snippet(p[0],p[1],label).replace(/<style>[\s\S]*?<\/style>\n/,'')).join('\n')}
function planPrompt(){return `請照這份指定，做網頁的按鈕（電腦、手機直式、手機橫式都一個畫面）。\n${planText()}\n\n每顆按下後：\n${[...new Set(ZS().flatMap(z=>z[2]))].map(k=>`- ${A(k).zh}：${A(k).say}`).join('\n')}\n\n請直接使用下面的 Tailwind 程式碼，不要改樣式，只把 onclick 裡的 id 換成我網頁的區塊：\n\n${planCode()}`}
function installCss(){const e=document.createElement('style'),seen=FAMS.map(s=>(s.css||'').replace(PROP,'')).join('\n');e.textContent=PROP+'\n'+seen;document.head.append(e)}
installCss();
let toastT;function toast(t){const e=document.getElementById('toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),1900)}
async function copy(t,msg){try{await navigator.clipboard.writeText(t);toast(msg);return true}catch{showText('Copy by hand',t);return false}}
function showText(title,t){const d=document.getElementById('sheet');d.querySelector('h2').textContent=title;d.querySelector('textarea').value=t;if(!d.open)d.showModal()}
document.getElementById('sheet').addEventListener('click',e=>{const d=e.currentTarget;if(e.target===d||e.target.closest('[data-x]'))d.close();
 if(e.target.closest('[data-cp]')){const x=d.querySelector('textarea');x.select();navigator.clipboard.writeText(x.value).then(()=>toast('Copied'),()=>toast('Press Ctrl+C'))}});
