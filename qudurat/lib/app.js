// تطبيق الكتاب التفاعلي: صفحة الدرس = جرّب، ثم صفحة الشرح، ثم صفحة التدريب بأزرار فوق حروف الخيارات
(function(){
const B=window.BOOK,D=B.lessons,LET='أبجد',KEY='qudurat.'+B.subj+'.';
const store={get(k,d){try{const v=localStorage.getItem(KEY+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(KEY+k,JSON.stringify(v))}catch(e){}}};
const $=(s,r=document)=>r.querySelector(s),M=window.TRY_M,DAY=864e5,WHY=B.subj==='lafzi'?['معنى كلمة','العلاقة أو القرينة','قراءة السؤال','خياران قريبان','عجلة']:['فكرة','حساب','قراءة السؤال','رسم','عجلة'];
const picked=store.get('picked',{}),log=store.get('log',[]),TM=store.get('time',{}),tried=store.get('tried',{});
const due=e=>e.st<2&&!e.rv&&Date.now()-e.d>=(e.st?7:3)*DAY;
const when=e=>new Date(e.d+(e.st?7:3)*DAY).toLocaleDateString('ar-SA-u-ca-gregory-nu-arab',{weekday:'long',day:'numeric',month:'long'});
const rs=r=>`left:${r[0]*100}%;top:${r[1]*100}%;width:${r[2]*100}%;height:${r[3]*100}%`;
let cur=0,stops=[];
const idx=h=>D.findIndex(l=>'#'+l.id===h);
const doneQ=(l,q)=>{const m=(picked[l.id]||{})[q];return!!m&&(m.t.includes(l.q[q].a)||m.t.length>=2)};
const doneL=l=>[1,2,3,4,5,6].every(q=>doneQ(l,q));
function surface(stage){const z=$('.z',stage);let s=1,tx=0,ty=0;const pts=new Map();let pinch=null,drag=null,last=0;const W=()=>stage.clientWidth,H=()=>stage.clientHeight,no='button,input,.solc,.pad';
 const apply=a=>{s=Math.min(4,Math.max(1,s));tx=Math.min(0,Math.max(W()-W()*s,tx));ty=Math.min(0,Math.max(H()-H()*s,ty));z.style.transition=a?'transform .35s ease':'none';z.style.transform=s===1&&!tx&&!ty?'none':`translate(${tx}px,${ty}px) scale(${s})`;stage.style.touchAction=s>1.01?'none':'pan-y'};
 const at=(ns,cx,cy,a)=>{tx=cx-(cx-tx)*ns/s;ty=cy-(cy-ty)*ns/s;s=ns;apply(a)},rel=e=>{const r=stage.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 stage.addEventListener('pointerdown',e=>{if(e.target.closest(no))return;pts.set(e.pointerId,rel(e));if(pts.size===2){const[a,b]=[...pts.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),s,cx:(a[0]+b[0])/2,cy:(a[1]+b[1])/2}}else if(s>1.01){drag={x:e.clientX,y:e.clientY,tx,ty};stage.setPointerCapture(e.pointerId)}});
 stage.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,rel(e));if(pinch&&pts.size===2){const[a,b]=[...pts.values()];at(Math.min(4,Math.max(1,pinch.s*Math.hypot(a[0]-b[0],a[1]-b[1])/pinch.d)),pinch.cx,pinch.cy)}else if(drag){tx=drag.tx+e.clientX-drag.x;ty=drag.ty+e.clientY-drag.y;apply()}});
 ['pointerup','pointercancel'].forEach(n=>stage.addEventListener(n,e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=null;if(!pts.size)drag=null;if(n==='pointerup'&&!e.target.closest(no)){const t=performance.now();if(t-last<320){const[x,y]=rel(e);if(s>1.4){s=1;tx=ty=0;apply(true)}else at(2.2,x,y,true)}last=t}}));
 stage.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();const[x,y]=rel(e);at(s*Math.exp(-e.deltaY*.0018),x,y)},{passive:false});
 const api={zoomTo(fx,fy,fw,fh){s=Math.min(3.4,.97/fw,.97/fh);tx=-fx*W()*s+(W()-fw*W()*s)/2;ty=-fy*H()*s+Math.min(20,(H()-fh*H()*s)/2);apply(true);const r=stage.getBoundingClientRect();scrollTo({top:scrollY+r.top-70,behavior:'smooth'})},reset(){s=1;tx=ty=0;apply(true)},get s(){return s}};
 stage.insertAdjacentHTML('beforeend','<div class="tools"><button aria-label="تكبير">+</button><button aria-label="تصغير">−</button><button aria-label="الصفحة كاملة">⤢</button></div>');const tb=stage.querySelectorAll('.tools button');
 tb[0].onclick=()=>at(s*1.4,W()/2,H()/2,true);tb[1].onclick=()=>at(s/1.4,W()/2,H()/2,true);tb[2].onclick=api.reset;const ro=new ResizeObserver(()=>apply());ro.observe(stage);stops.push(()=>ro.disconnect());return api}
function tabs(){const L=D[cur],dl=l=>log.some(e=>e.l===l.id&&due(e));
 $('#sec').innerHTML=B.secs.map(([n,s])=>`<option value="${n}"${L.s===n?' selected':''}>${n}. ${s}${D.some(l=>l.s===n&&dl(l))?' • مراجعة':''}</option>`).join('');
 $('#les').innerHTML=D.map((l,i)=>l.s===L.s?`<option value="${i}"${i===cur?' selected':''}>${l.s}.${l.t} ${l.title}${doneL(l)?' ✓':''}${dl(l)?' •':''}</option>`:'').join('');
 $('#prev').disabled=cur===0;$('#next').disabled=cur===D.length-1;
 const p=$('.path');if(p){p.children[0]?.firstChild.classList.toggle('done',!!tried[L.id]);p.querySelector('[href="#train"]').classList.toggle('done',doneL(L))}}
function show(i){stops.forEach(f=>f());stops=[];cur=i;const L=D[i],T=(window.TRY||{})[L.id],X=(window.MORE||{})[L.id];store.set('lesson',L.id);if(location.hash!=='#'+L.id)history.replaceState(null,'','#'+L.id);document.title=`${L.s}.${L.t} ${L.title} · القدرات التفاعلي`;
 const go=(h,t)=>`<li><a href="${h}">${t}</a></li>`;
 $('main').innerHTML=`<ul class="path">${T?go('#try','1. جرّب'):''}${go('#read',(T?'2':'1')+'. افهم')}${go('#train',(T?'3':'2')+'. تدرّب')}${X?go('#more',(T?'4':'3')+'. توسّع'):''}</ul>
 ${T?'<section class="box" id="try"></section>':''}${T&&T.g?'<section class="box" id="gq"></section>':''}
 <p class="hint">للتكبير: إصبعان، أو ضغطتان على الصفحة، أو زر +.</p>
 <div class="stage" id="read"><div class="z"><img src="p/${L.id}-e.webp" alt="صفحة الشرح: ${L.title}"></div></div>
 <div class="trw"><div class="score"><span class="t"></span><span><button class="b q lg">سجل أخطائي</button><button class="b q rst">من جديد</button></span></div><div id="lgp"></div>
 <div class="stage" id="train"><div class="z"><img loading="lazy" src="p/${L.id}-t.webp" alt="صفحة التدريب: ${L.title}"></div></div></div>
 ${X?'<section class="box" id="more"></section>':''}
 <div class="row" style="justify-content:center">${window.SRCS?'<button class="b q sr">مصادر النصوص</button>':''}${i<D.length-1?'<button class="b main nx">الدرس التالي: '+D[i+1].name+'</button>':''}</div>`;
 $('main').querySelectorAll('.path a').forEach(a=>a.onclick=e=>{e.preventDefault();$(a.getAttribute('href')).scrollIntoView()});
 if(T){window.__try=mountTry(T.try,$('#try'),0,()=>{tried[L.id]=1;store.set('tried',tried);tabs()});
  if(T.g){$('#gq').innerHTML='<h2>سؤالان وأنت تقرأ صفحة الشرح</h2>'+T.g.map((g,k)=>`<div class="gq"><b>${k+1}.</b> ${g.q}<div class="row"><button class="b">أظهر الجواب</button></div><div class="a" hidden>${g.a}</div></div>`).join('');$('#gq').querySelectorAll('.gq').forEach(d=>$('.b',d).onclick=e=>{const a=$('.a',d);a.hidden=!a.hidden;e.target.textContent=a.hidden?'أظهر الجواب':'أخف الجواب'})}}
 surface($('#read'));answers(L,surface($('#train')));if(X)mountMore(X,$('#more'),store,L.id,M);const sr=$('.sr');if(sr)sr.onclick=()=>{let p=$('#srcs');if(p){p.remove();return}p=document.createElement('section');p.className='box';p.id='srcs';p.innerHTML='<h2>مصادر النصوص والأبيات</h2><p>الجمل والأبيات والنصوص في التدريب الموسع من كلام أصحابها، والأسئلة والشروح من تأليفنا. نقلنا النصوص من نسخها في ويكي مصدر العربية.</p><ul>'+SRCS.map(([a,b,f])=>`<li><b>${a}</b>، ${b}${f.length?': '+f.map(x=>'«'+x+'»').join('، '):''}</li>`).join('')+'</ul>';$('main').append(p);p.scrollIntoView()};const nx=$('.nx');if(nx)nx.onclick=()=>{show(cur+1);scrollTo(0,0)};M($('main'));tabs()}
function answers(L,st){const id=L.id,z=$('#train .z'),mine=picked[id]||(picked[id]={}),Q=[1,2,3,4,5,6],S=L.q;
 const save=()=>{store.set('picked',picked);store.set('log',log);store.set('time',TM)},done=q=>doneQ(L,q),first=q=>!!mine[q]&&mine[q].t[0]===S[q].a,small=()=>$('#train').clientWidth<760;
 const el=(cls,style,html,tag='div',p=z)=>{const e=document.createElement(tag);e.className=cls;if(style)e.style.cssText=style;if(html!=null)e.innerHTML=html;p.append(e);return e};
 const mmss=ms=>{const s=Math.max(0,Math.round(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
 const ck=el('clock',rs(L.clock));const clock=()=>{const T=TM[id];ck.style.display=T?'':'none';if(!T)return;const ms=(T.e||Date.now())-T.s;ck.classList.toggle('late',ms>L.min*6e4);ck.textContent=T.e?'أنهيت في '+mmss(ms):'⏱ '+mmss(ms)+' من '+L.min+':00'};
 if(TM[id]&&!TM[id].e&&Date.now()-TM[id].s>45*6e4)delete TM[id];const iv=setInterval(clock,1000);stops.push(()=>clearInterval(iv));
 // الكتابة بالإصبع في مساحة الحساب
 if(L.pad){const c=el('pad',rs(L.pad),null,'canvas');c.width=1500;c.height=Math.round(1500*L.pad[3]*1.4142/L.pad[2]);const g=c.getContext('2d');g.lineWidth=4;g.lineCap=g.lineJoin='round';g.strokeStyle='#2a4f8f';let on=false,has=false;c.style.pointerEvents='none';
  const bar=el('padb',`left:${(L.pad[0]+.008)*100}%;top:${(L.pad[1]+.006)*100}%`,'<button aria-pressed="false">✎ اكتب هنا</button><button hidden>امسح</button>'),[w,x]=bar.children;
  w.onclick=()=>{const a=c.style.pointerEvents==='none';c.style.pointerEvents=a?'auto':'none';w.textContent=a?'أنهيت الكتابة':'✎ اكتب هنا';w.setAttribute('aria-pressed',a)};x.onclick=()=>{g.clearRect(0,0,c.width,c.height);x.hidden=true};
  const p=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*c.width,(e.clientY-r.top)/r.height*c.height]};
  c.onpointerdown=e=>{on=true;c.setPointerCapture(e.pointerId);g.beginPath();g.moveTo(...p(e));e.preventDefault()};c.onpointermove=e=>{if(!on)return;g.lineTo(...p(e));g.stroke();x.hidden=false};c.onpointerup=c.onpointercancel=()=>on=false}
 const reveal=q=>{const m=mine[q]||(mine[q]={t:[]});m.s=true;save();draw()};
 const answer=(q,k)=>{if(!TM[id])TM[id]={s:Date.now()};const m=mine[q]||(mine[q]={t:[]});m.t.push(k);const a=S[q].a;
  if(k!==a&&m.t.length===1){if(!log.some(e=>e.l===id&&e.q===q&&e.st<2))log.push({l:id,q,d:Date.now(),st:0,why:null});reveal(q);return}
  const e=log.find(e=>e.l===id&&e.q===q&&e.rv);if(e){e.rv=false;if(m.t[0]===a)e.st++;else{e.d=Date.now();e.st=0}}
  if(Q.every(done)&&!TM[id].e)TM[id].e=Date.now();save();draw();const h=setTimeout(()=>sol(q),500);stops.push(()=>clearTimeout(h))};
 const sol=q=>{z.querySelectorAll('.solc').forEach(e=>e.remove());const c=L.cards[q-1],m=mine[q],a=S[q].a;
  const head=m.t[0]===a?'أصبت من أول محاولة، الجواب '+LET[a]:m.t[1]===a?'أصبت في المحاولة الثانية، الجواب '+LET[a]:'الجواب الصحيح '+LET[a];const e=m.t[0]!==a?log.filter(e=>e.l===id&&e.q===q).pop():null;
  const hh=Math.max(c[3],.2),r=[c[0],Math.min(c[1],.965-hh),c[2],hh],d=el('solc',rs(r),`<h3>السؤال ${q}: ${head}</h3><div class="bd">${e?`<div class="why5">لماذا أخطأت أول مرة؟ ${WHY.map(w=>`<button aria-pressed="${e.why===w}">${w}</button>`).join('')}</div>`:''}${S[q].h}</div><button class="back">عودة إلى الصفحة</button>`);
  if(e)d.querySelectorAll('.why5 button').forEach(b=>b.onclick=()=>{e.why=b.textContent;save();d.querySelectorAll('.why5 button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  M(d);$('.back',d).onclick=()=>{d.remove();if(small())st.reset()};if(small())st.zoomTo(...r)};
 const draw=()=>{z.querySelectorAll('.opt,.badge,.ccue,.strip').forEach(e=>e.remove());const act=Q.find(q=>!done(q));
  Q.forEach(q=>{const m=mine[q],c=L.cards[q-1],a=S[q].a,fin=done(q);if(q===act)el('ccue',rs(c));
   L.opts[q-1].forEach(([x,y,d],k)=>{const b=el('opt',`left:${x*100}%;top:${y*100}%;width:${d*145}%`,null,'button');b.setAttribute('aria-label',`السؤال ${q}، الجواب ${LET[k]}`);const t=!!m&&m.t.includes(k);if(fin&&k===a)b.classList.add('good');else if(t)b.classList.add('pick');if(t&&!fin)b.classList.add('used');b.onclick=()=>done(q)?sol(q):answer(q,k)});
   if(!(m&&m.s)&&!fin&&L.steps[q-1]){const s=el('strip',rs(L.steps[q-1]),'اكشف الخطوة الأولى','button');s.onclick=()=>reveal(q)}
   let t=null,bc='ok';if(fin){t=first(q)?'صح':m.t.includes(a)?'صح في الثانية':'خطأ';bc=first(q)?'ok':m.t.includes(a)?'acc':'bad'}else if(m&&m.t.length){t='حاول مرة أخرى';bc='acc'}
   if(t)el('badge',`background:var(--${bc});left:${(c[0]+.012)*100}%;top:${(c[1])*100}%`,t)});
  const n=Q.filter(done).length;$('.score .t').textContent=n?`من أول محاولة: ${Q.filter(first).length} من ${n}`:'تدرّب: اضغط على حرف جوابك';clock();tabs()};
 const panel=()=>{const p=$('#lgp');if(p.innerHTML){p.innerHTML='';return}const cnt={};log.forEach(e=>{if(e.why)cnt[e.why]=(cnt[e.why]||0)+1});const most=Object.entries(cnt).sort((a,b)=>b[1]-a[1]);
  const rows=log.map((e,j)=>{const l=D[idx('#'+e.l)];return l?`<tr><td>${l.s}.${l.t} ${l.title}، السؤال ${e.q}</td><td>${e.why||'لم تحدد'}</td><td>${e.st>=2?'أتقنته ✓':due(e)?`<button class="b" data-j="${j}">راجعه الآن</button>`:e.rv?'تراجعه الآن':when(e)}</td></tr>`:''}).join('');
  p.innerHTML=`<div class="box"><h2>سجل أخطائي في ${B.name}</h2>${rows?`<table class="log"><tr><th>السؤال</th><th>السبب</th><th>موعد المراجعة</th></tr>${rows}</table>`:'<p>لا أخطاء مسجلة. كل سؤال تخطئ فيه من أول محاولة يدخل هذا السجل، ثم يعود إليك بعد 3 أيام، ثم بعد أسبوع.</p>'}${most.length?`<p>أكثر أسباب أخطائك: ${most.map(([w,c])=>w+' ('+c+')').join('، ')}</p>`:''}</div>`;
  p.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const e=log[+b.dataset.j];e.rv=true;if(picked[e.l])delete picked[e.l][e.q];save();const i=idx('#'+e.l);show(i);$('#train').scrollIntoView()})};
 $('.score .lg').onclick=panel;
 $('.score .rst').onclick=()=>{for(const k in mine)delete mine[k];delete TM[id];z.querySelectorAll('.solc').forEach(e=>e.remove());log.forEach(e=>{if(e.l===id)e.rv=false});save();draw()};
 window.__ans={answer,sol,mine};draw()}
document.documentElement.style.setProperty('--sec',B.color);
document.body.innerHTML=`<header><h1><a href="../index.html">القدرات التفاعلي</a>: ${B.name}</h1><div class="pick"><button id="prev">السابق</button><select id="sec" aria-label="القسم"></select><select id="les" aria-label="الدرس"></select><button id="next">التالي</button></div></header><main></main>`;
$('#sec').onchange=e=>show(D.findIndex(l=>l.s===+e.target.value));$('#les').onchange=e=>show(+e.target.value);$('#prev').onclick=()=>{if(cur>0){show(cur-1);scrollTo(0,0)}};$('#next').onclick=()=>{if(cur<D.length-1){show(cur+1);scrollTo(0,0)}};
addEventListener('hashchange',()=>{const i=idx(location.hash);if(i>=0&&i!==cur)show(i)});
window.__app={D,show,store};let i0=idx(location.hash);if(i0<0)i0=idx('#'+store.get('lesson',''));show(Math.max(0,i0));
})();
