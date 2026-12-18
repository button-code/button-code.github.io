/* English layer for the page planner: loaded right after buttons.js */
(()=>{const N={FS:'Fullscreen',SH:'Exit fullscreen',MN:'Minimize',RS:'Restore',OP:'Open',CL:'Close',EX:'Expand',CO:'Collapse',NX:'Next',PV:'Previous',PL:'Play',CP:'Copy',SE:'Search',DL:'Download'};
const DO={FS:'makes a chosen area fill the whole screen',SH:'leaves fullscreen and goes back to normal size',MN:'hides a window to the bottom',RS:'brings a hidden window back',OP:'opens a dialog',CL:'closes a dialog',EX:'opens hidden content below',CO:'folds content away',NX:'moves to the next slide',PV:'moves to the previous slide',PL:'plays a video, press again to pause',CP:'copies text to the clipboard',SE:'puts the cursor in the search box',DL:'downloads a file'};
ACTIONS.forEach(a=>{a.zh=N[a.k];a.en=N[a.k];a.say=DO[a.k]});
STYLES.forEach(s=>{s.zh=s.en});COLORS.forEach(c=>{c[0]=c[1]});
LAYOUTS.pro[0]='Detailed';LAYOUTS.pro[1]='multi-layer course';['Goal','Map','Diary','Workspace','Bottom rows'].forEach((t,i)=>LAYOUTS.pro[2][i][1]=t);
LAYOUTS.sim[0]='Simple';LAYOUTS.sim[1]='slide proposal';['Top bar','Key card','Dialogue','Page turn'].forEach((t,i)=>LAYOUTS.sim[2][i][1]=t);
})();
function snippet(k,n,label){const a=A(k),s=S(n);
 return `<!-- ${code(k,n)} ${a.en} / ${s.en} -->\n${s.css?`<style>\n${s.css}\n</style>\n`:''}${btn(k,n,{label,attr:`onclick="${a.js}"`})}`}
function planText(){const L=plan.L,Y=LAYOUTS[L],zs=ZS().filter(z=>plan.z[L+'-'+z[0]]).map(z=>`zone ${z[0]} ${z[1]} ${pad(plan.z[L+'-'+z[0]])}`),bs=ZS().flatMap(z=>z[2].filter(k=>plan.b[`${L}-${z[0]}-${k}`]).map(k=>`zone ${z[0]} ${A(k).en} ${code(k,plan.b[`${L}-${z[0]}-${k}`])}`));
 return `Button plan (${Y[0]} layout, ${Y[1]}): whole page style ${pad(plan.all)} ${S(plan.all).en}`+(zs.length?`; zones: ${zs.join(', ')}`:'')+(bs.length?`; single buttons: ${bs.join(', ')}`:'')+'.\nButtons per zone: '+ZS().map(z=>`zone ${z[0]} ${z[1]}: `+z[2].map(k=>code(k,eff(z[0],k))).join(', ')).join('; ')+`.\nButtons show: ${label?'icon + text':'icon only'}.`}
function planPrompt(){return `Build the buttons of my web page from this plan. The page must fit one screen on a computer, a phone held upright and a phone held sideways.\n${planText()}\n\nWhat each button does:\n${[...new Set(ZS().flatMap(z=>z[2]))].map(k=>`- ${A(k).en}: ${A(k).say}`).join('\n')}\n\nUse the Tailwind CSS code below exactly as it is. Keep every aria-label. Only change the element ids inside onclick to match my page.\n\n${planCode()}`}
