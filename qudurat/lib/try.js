// محركات «جرّب»: توقع ثم نشاط ثم خلاصة. الأنواع: lab, sort, order, match, fix
(function(){
const NS='http://www.w3.org/2000/svg',COL={ink:'#1d1914',sec:'var(--sec)',red:'#b8321b',green:'#2f7a2c',blue:'#2a5aa0',gold:'#c98a2a',gray:'#8b8780',light:'#e4e7ee',orange:'#de861e',purple:'#6a3d8a'};
const col=c=>COL[c]||c||COL.ink;
const M=el=>AR.M(el),DG=AR.DG;
const mk=(tag,cls,h,p)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(h!=null)e.innerHTML=h;p&&p.append(e);return e};
const fmt=(x,d=2)=>{const q=10**d,v=Math.round(x*q)/q;return String(v===0?0:v).replace('-','−').replace('.',',')};
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function Kit(svg){
 const k={W:640,H:400,x0:0,x1:16,y0:0,y1:10};
 const X=x=>(x-k.x0)/(k.x1-k.x0)*k.W,Y=y=>k.H-(y-k.y0)/(k.y1-k.y0)*k.H;k.X=X;k.Y=Y;k.h=[];
 const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const n in a)if(a[n]!=null)e.setAttribute(n,a[n]);(p||svg).append(e);return e};
 const st=(o,w)=>({stroke:col(o.c),'stroke-width':o.w||w||3,'stroke-dasharray':o.dash?'7 6':null,fill:o.fill?col(o.fill):'none','fill-opacity':o.fa,opacity:o.op,'stroke-linecap':'round','stroke-linejoin':'round'});
 k.clear=()=>{svg.innerHTML='';k.h=[];svg.setAttribute('viewBox',`0 0 ${k.W} ${k.H}`)};
 k.view=(x0,x1,y0,y1,H)=>{Object.assign(k,{x0,x1,y0,y1});if(H)k.H=H;svg.setAttribute('viewBox',`0 0 ${k.W} ${k.H}`)};
 k.eq=(x0,x1,yc,H)=>{k.H=H||400;const u=(x1-x0)/k.W*k.H/2;k.view(x0,x1,yc-u,yc+u,k.H)}; // مقياس متساو على المحورين
 k.line=(a,b,c,d,o={})=>{const e=el('line',Object.assign({x1:X(a),y1:Y(b),x2:X(c),y2:Y(d)},st(o)));if(o.arrow){const g=Math.atan2(Y(d)-Y(b),X(c)-X(a)),L=6+(o.w||3)*2.4,x=X(c),y=Y(d);if(Math.hypot(x-X(a),y-Y(b))>L){e.setAttribute('x2',x-Math.cos(g)*L*.7);e.setAttribute('y2',y-Math.sin(g)*L*.7);el('path',{d:`M${x} ${y}L${x-L*Math.cos(g-.42)} ${y-L*Math.sin(g-.42)}L${x-L*Math.cos(g+.42)} ${y-L*Math.sin(g+.42)}Z`,fill:col(o.c)})}}return e};
 k.poly=(P,o={})=>el('path',Object.assign({d:'M'+P.map(p=>X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('L')+(o.close===false?'':'Z')},st(o)));
 k.rect=(x,y,w,h,o={})=>el('rect',Object.assign({x:X(x),y:Y(y+h),width:Math.max(0,X(x+w)-X(x)),height:Math.max(0,Y(y)-Y(y+h)),rx:o.r||0},st(o,2)));
 k.circ=(x,y,r,o={})=>el('circle',Object.assign({cx:X(x),cy:Y(y),r:Math.abs(X(x+r)-X(x))},st(o)));
 k.ell=(x,y,a,b,o={})=>el('ellipse',Object.assign({cx:X(x),cy:Y(y),rx:Math.abs(X(x+a)-X(x)),ry:Math.abs(Y(y+b)-Y(y))},st(o)));
 k.arc=(x,y,r,a0,a1,o={})=>{const P=[],n=Math.max(8,Math.ceil(Math.abs(a1-a0)/4));for(let i=0;i<=n;i++){const t=(a0+(a1-a0)*i/n)*Math.PI/180;P.push([x+r*Math.cos(t),y+r*Math.sin(t)])}return k.poly(P,Object.assign({close:false},o))};
 k.txt=(x,y,s,o={})=>{s=DG(String(s).replace(/(\d)\.(\d)/g,'$1,$2'));const t=el('text',{x:X(x)+(o.dx||0),y:Y(y)+(o.dy||0),'font-size':o.size||19,'font-weight':o.bold===false?500:700,fill:col(o.c),'text-anchor':o.a||'middle','dominant-baseline':'central','font-family':'Cairo,Tahoma,sans-serif',direction:'rtl',stroke:o.halo===false?null:'#fff','stroke-width':o.halo===false?null:4,'paint-order':'stroke','pointer-events':'none'});if(o.a==='start'||o.a==='end'){t.setAttribute('text-anchor',o.a==='start'?'end':'start')}t.textContent=String(s);return t};
 // كسر داخل الرسم
 k.frac=(x,y,a,b,o={})=>{const z=o.size||19,w=Math.max(String(a).length,String(b).length)*z*.62+6;const F='f'+(k._fc=(k._fc||0)+1);k.txt(x,y,a,{...o,dy:(o.dy||0)-z*.68}).dataset.f=F;k.txt(x,y,b,{...o,dy:(o.dy||0)+z*.68}).dataset.f=F;el('line',{x1:X(x)+(o.dx||0)-w/2,x2:X(x)+(o.dx||0)+w/2,y1:Y(y)+(o.dy||0),y2:Y(y)+(o.dy||0),stroke:col(o.c),'stroke-width':2})};
 k.pt=(x,y,s,o={})=>{el('circle',{cx:X(x),cy:Y(y),r:o.r||6,fill:o.open?'#fff':col(o.c||'orange'),stroke:o.open?col(o.c||'orange'):'#fff','stroke-width':o.open?3:1.5});if(s)k.txt(x,y,s,{dx:o.dx==null?0:o.dx,dy:o.dy==null?-18:o.dy,size:o.size||17,c:o.tc||'ink',a:o.a})};
 k.grid=(s=1,sy)=>{sy=sy||s;for(let x=Math.ceil(k.x0/s)*s;x<=k.x1+1e-9;x+=s)k.line(x,k.y0,x,k.y1,{c:'light',w:1});for(let y=Math.ceil(k.y0/sy)*sy;y<=k.y1+1e-9;y+=sy)k.line(k.x0,y,k.x1,y,{c:'light',w:1})};
 k.axes=(o={})=>{const s=o.step||1,sy=o.stepy||s;if(o.grid!==false)k.grid(s,sy);const ax=Math.min(k.x1,Math.max(k.x0,0)),ay=Math.min(k.y1,Math.max(k.y0,0));k.line(k.x0,ay,k.x1,ay,{c:'#555',w:2,arrow:1});k.line(ax,k.y0,ax,k.y1,{c:'#555',w:2,arrow:1});if(o.nums!==false){const e=o.every||1;for(let x=Math.ceil(k.x0/(s*e))*s*e;x<k.x1-s*.4;x+=s*e)if(Math.abs(x)>1e-9&&x>k.x0+s*.3)k.txt(x,ay,o.fx?o.fx(x):fmt(x),{dy:14,size:14,bold:false,c:'#555'});for(let y=Math.ceil(k.y0/(sy*e))*sy*e;y<k.y1-sy*.4;y+=sy*e)if(Math.abs(y)>1e-9&&y>k.y0+sy*.3)k.txt(ax,y,o.fy?o.fy(y):fmt(y),{dx:-14,size:14,bold:false,c:'#555'})}};
 k.fn=(f,o={})=>{const a=o.from==null?k.x0:o.from,b=o.to==null?k.x1:o.to,n=360,m=(k.y1-k.y0);let d='',pen=false,py=null;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;let y=NaN;try{y=f(x)}catch(e){}const bad=!isFinite(y)||y>k.y1+m||y<k.y0-m||(py!=null&&Math.abs(y-py)>m*.9);if(bad){pen=false;py=isFinite(y)?y:null;continue}d+=(pen?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);pen=true;py=y}return el('path',Object.assign({d},st(Object.assign({c:'sec',w:4},o))))};
 k.drag=(x,y,fn,o={})=>{const g=el('g',{style:'cursor:grab;touch-action:none'});el('circle',{cx:X(x),cy:Y(y),r:22,fill:col(o.c||'orange'),opacity:.18},g);el('circle',{cx:X(x),cy:Y(y),r:10,fill:col(o.c||'orange'),stroke:'#fff','stroke-width':2},g);g.dataset.h=k.h.length;k.h.push(fn)};
 k.bar=(x,y,w,h,s,o={})=>{k.rect(x,y,w,h,Object.assign({fill:o.fill||'blue',c:o.fill||'blue',r:3},o));if(s)k.txt(x+w/2,y+h,s,{dy:-14,size:o.size||16})};
 k.fmt=fmt;k.svg=svg;return k}
function goalText(g){return M(g)}
const E={};
E.lab=(T,box,fin)=>{const lab=mk('div','lab',null,box),gl=mk('div','goal',null,lab),sv=document.createElementNS(NS,'svg');sv.setAttribute('role','img');sv.setAttribute('aria-label',T.title);lab.append(sv);const say=mk('div','say',null,lab),ps=mk('div',null,null,lab),k=Kit(sv),p={};k.say=h=>{say.innerHTML=h;M(say)};
 T.par.forEach(q=>p[q.id]=q.v);const ctl={};let gi=0,moved=false,ended=false;
 const draw=()=>{k.clear();T.draw(k,p);T.par.forEach(q=>{const c=ctl[q.id];if(!c)return;if(q.ch)c.forEach((b,i)=>b.setAttribute('aria-pressed',i===p[q.id]));else{c[0].value=p[q.id];c[1].textContent=fmt(p[q.id],3)+(q.u?' '+q.u:'')}})};
 const goal=()=>{const g=T.goals[gi];gl.classList.remove('ok');gl.innerHTML=`<small>المهمة ${gi+1} من ${T.goals.length}</small><br>${g.t}`;M(gl);const b=mk('button','b q','أرني الحل',gl);b.onclick=()=>{Object.assign(p,g.sol);draw();check()}};
 const check=()=>{if(ended)return;const g=T.goals[gi];if(!g.ok(p))return;gl.classList.add('ok');gl.innerHTML='<b>✓ '+(g.done||'أحسنت.')+'</b>';M(gl);if(gi<T.goals.length-1){const b=mk('button','b main','المهمة التالية',mk('div','row',null,gl));ended='w';b.onclick=()=>{ended=false;gi++;goal()}}else{ended=true;fin()}};
 const snap=(q,v)=>{const s=q.step||1;v=Math.round((v-q.min)/s)*s+q.min;return+Math.min(q.max,Math.max(q.min,v)).toFixed(6)};
 T.par.forEach(q=>{if(q.hide)return;if(q.ch){const r=mk('div','par ch',null,ps);mk('span',null,q.name,r);const w=mk('div','row',null,r);ctl[q.id]=q.ch.map((c,i)=>{const b=mk('button','b',c,w);b.onclick=()=>{p[q.id]=i;draw();check()};return b});M(r);return}
  const r=mk('div','par',null,ps);const n=mk('label',null,q.name,r),i=mk('input',null,null,r);i.type='range';i.min=q.min;i.max=q.max;i.step=q.step||1;i.value=q.v;i.setAttribute('aria-label',n.textContent.replace(/\[\[|\]\]/g,''));M(n);const o=mk('output',null,'',r);ctl[q.id]=[i,o];i.oninput=()=>{p[q.id]=+i.value;draw()};i.onchange=check});
 let dr=null;const pos=e=>{const m=sv.getScreenCTM();const x=(e.clientX-m.e)/m.a,y=(e.clientY-m.f)/m.d;return[k.x0+x/k.W*(k.x1-k.x0),k.y0+(k.H-y)/k.H*(k.y1-k.y0)]};
 sv.addEventListener('pointerdown',e=>{const g=e.target.closest('[data-h]');if(!g)return;dr=+g.dataset.h;try{sv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
 sv.addEventListener('pointermove',e=>{if(dr==null)return;const[x,y]=pos(e),r=k.h[dr](x,y);for(const n in r){const q=T.par.find(q=>q.id===n);p[n]=snap(q,r[n])}draw()});
 ['pointerup','pointercancel'].forEach(n=>sv.addEventListener(n,()=>{if(dr!=null){dr=null;check()}}));
 draw();goal();return{p,draw,check,sol:()=>{while(ended!==true){if(ended==='w'){ended=false;gi++;goal()}Object.assign(p,T.goals[gi].sol);draw();const b=gi;check();if(!ended&&gi===b)return false}return true}}};
E.sort=(T,box,fin)=>{const c=mk('div','card','',box),r=mk('div','row',null,box),m=mk('div',null,null,box),ul=mk('ul','done-l',null,box);let q=mix(T.items),bad=0;const n=q.length;
 const next=()=>{if(!q.length){c.remove();r.remove();mk('div','msg','صنفتها كلها'+(bad?`، وأخطأت في ${bad} منها أول مرة.`:' من أول مرة. ممتاز!'),m);fin();return}c.innerHTML=q[0][0]+`<br><small style="font-weight:500;font-size:14px">بقي ${q.length} من ${n}</small>`;M(c)};
 const go=i=>{const it=q.shift(),ok=i===it[1];m.innerHTML='';const d=mk('div','msg'+(ok?'':' no'),(ok?'✓ صحيح. ':'✗ لا. ')+(it[2]||''),m);M(d);if(ok){const l=mk('li',null,it[0]+' ← <b>'+T.bins[i]+'</b>',ul);M(l)}else{bad++;q.push(it)}next()};
 T.bins.forEach((b,i)=>{const x=mk('button','b',b,r);x.onclick=()=>go(i)});M(r);next();return{sol:()=>{while(q.length)go(q[0][1]);return true}}};
E.order=(T,box,fin)=>{const ol=mk('ol','done-l',null,box),w=mk('div','cols',null,box),m=mk('div',null,null,box);w.style.gridTemplateColumns='1fr';const g=mk('div',null,null,w);let at=0,bad=0;const bs={};
 const go=(i,b)=>{if(i===at){at++;b.remove();const l=mk('li',null,T.items[i],ol);M(l);m.innerHTML='';if(at===T.items.length){mk('div','msg','رتبتها كلها'+(bad?`، بعد ${bad} من المحاولات الخاطئة.`:' من أول مرة. ممتاز!'),m);fin()}}else{bad++;b.classList.add('no');setTimeout(()=>b.classList.remove('no'),700);m.innerHTML='';const d=mk('div','msg no',(T.hints&&T.hints[at])||'ليست هذه. ما الذي يجب أن يحدث قبلها؟',m);M(d)}};
 mix(T.items.map((_,i)=>i)).forEach(i=>{const b=mk('button','it',T.items[i],g);M(b);bs[i]=b;b.onclick=()=>go(i,b)});return{sol:()=>{T.items.forEach((_,i)=>go(i,bs[i]));return at===T.items.length}}};
E.match=(T,box,fin)=>{const w=mk('div','cols',null,box),A=mk('div',null,null,w),B=mk('div',null,null,w),m=mk('div',null,null,box);let s=null,n=0,bad=0;const a={},b={};
 const pick=(i,e)=>{if(e.classList.contains('ok'))return;Object.values(a).forEach(x=>x.classList.remove('sel'));e.classList.add('sel');s=i};
 const go=(j,e)=>{if(e.classList.contains('ok'))return;m.innerHTML='';if(s==null){mk('div','msg no','اختر أولا من العمود الأيمن.',m);return}const ok=j===s||T.pairs[j][1]===T.pairs[s][1];const why=T.pairs[s][2]||'';if(ok){a[s].classList.remove('sel');a[s].classList.add('ok');e.classList.add('ok');n++;M(mk('div','msg','✓ '+(why||'صحيح.'),m));s=null;if(n===T.pairs.length){mk('div','msg','وصلتها كلها'+(bad?`، بعد ${bad} من المحاولات الخاطئة.`:' من أول مرة. ممتاز!'),m);fin()}}else{bad++;e.classList.add('no');setTimeout(()=>e.classList.remove('no'),700);mk('div','msg no','✗ لا يناسبه. جرب غيره.',m)}};
 mix(T.pairs.map((_,i)=>i)).forEach(i=>{a[i]=M(mk('button','it',T.pairs[i][0],A));a[i].onclick=()=>pick(i,a[i])});mix(T.pairs.map((_,i)=>i)).forEach(i=>{b[i]=M(mk('button','it',T.pairs[i][1],B));b[i].onclick=()=>go(i,b[i])});
 return{sol:()=>{T.pairs.forEach((_,i)=>{pick(i,a[i]);go(i,b[i])});return n===T.pairs.length}}};
E.fix=(T,box,fin)=>{const g=mk('div','cols',null,box);g.style.gridTemplateColumns='1fr';const w=mk('div',null,null,g),m=mk('div',null,null,box);let end=false;const go=(i,b)=>{if(end)return;m.innerHTML='';if(i===T.bad){end=true;b.classList.add('no');M(mk('div','msg','✓ وجدته. '+T.why,m));M(mk('div','msg','<b>الصواب:</b> '+T.right,m));fin()}else{M(mk('div','msg no','✗ هذا السطر صحيح. '+((T.notes&&T.notes[i])||'انظر إلى الذي يليه أو يسبقه.'),m))}};
 const bs=T.lines.map((l,i)=>{const b=M(mk('button','it',`<b>${i+1})</b> `+l,w));b.onclick=()=>go(i,b);return b});return{sol:()=>{go(T.bad,bs[T.bad]);return end}}};
// اضغط على الموضع المطلوب في الجملة أو النص: القرينة، أو الكلمة التي تفسد المعنى، أو جملة الدليل
E.tap=(T,box,fin)=>{let n=0,bad=0;const h=mk('div','goal',null,box),w=mk('div','tap',null,box),m=mk('div',null,null,box);const bs=[];
 const show=()=>{const R=T.rounds[n];h.innerHTML=`<small>${n+1} من ${T.rounds.length}</small><br>${R.t||T.q||''}`;w.innerHTML='';m.innerHTML='';bs.length=0;R.w.forEach((x,i)=>{const b=mk('button','tw',x,w);b.onclick=()=>go(i);bs.push(b);w.append(' ')});M(h);M(w)};
 const go=i=>{const R=T.rounds[n];if(bs[R.a].classList.contains('ok'))return;m.innerHTML='';if(i===R.a){bs[i].classList.add('ok');M(mk('div','msg','✓ '+R.yes,m));if(n<T.rounds.length-1){const b=mk('button','b main','التالي',m);b.onclick=()=>{n++;show()}}else{mk('div','msg','انتهيت'+(bad?`، بعد ${bad} من المحاولات الخاطئة.`:' من أول مرة. ممتاز!'),m);fin()}}else{bad++;bs[i].classList.add('no');M(mk('div','msg no','✗ '+((R.no&&R.no[i])||R.hint||'ليس هذا. اقرأ الجملة كلها مرة أخرى.'),m))}};
 show();return{sol:()=>{for(;;){go(T.rounds[n].a);if(n>=T.rounds.length-1)return true;n++;show()}}}};
window.TRY_ENGINES=E;window.KIT=Kit;window.TRY_M=M;
window.mountTry=(T,box,saved,onDone)=>{box.innerHTML='';mk('h2',null,'جرّب: '+T.title,box);if(T.ask)mk('p',null,T.ask,box);let pk=null;const PB=[];const slot=mk('div',null,null,box),body=mk('div',null,null,box),tail=mk('div',null,null,box);let api=null;
 const fin=()=>{tail.innerHTML='';if(T.pred&&pk!=null){const ok=pk===T.pred.a;mk('div','msg'+(ok?'':' no'),(ok?'<b>توقعك صحيح.</b> ':'<b>التجربة تصحح توقعك.</b> ')+(ok?T.pred.ok:T.pred.no),tail)}if(T.end)mk('div','msg end','<b>الخلاصة:</b> '+T.end,tail);const b=mk('button','b q','أعد النشاط',tail);b.onclick=()=>mountTry(T,box,true,onDone);M(tail);onDone&&onDone()};
 const start=()=>{api=E[T.type](T,body,fin);M(body)};
 if(T.pred){const d=mk('div','pred','<b>توقع أولا:</b> '+T.pred.q,slot),r=mk('div','row',null,d);mix(T.pred.c.map((_,i)=>i)).forEach(i=>{const c=T.pred.c[i],b=PB[i]=mk('button','b',c,r);b.onclick=()=>{pk=i;d.innerHTML='سجلنا توقعك: <b>'+c+'</b>. الآن جرب بنفسك لتتأكد.';M(d);start()}});}
 else start();
 M(box);return{get api(){return api},pick:i=>PB[i]?.click(),tail}};
})();
