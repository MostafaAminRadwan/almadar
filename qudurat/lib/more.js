// التدريب الموسع: أسئلة مكتوبة على كلام الأعلام، تصحح نفسها بعد كل جواب
(function(){
const L='أبجد',LV=['','سهل','متوسط','صعب'];
window.mountMore=function(G,box,store,id,M){
 const st=store.get('more.'+id,{}),save=()=>store.set('more.'+id,st),all=[];let n=0;
 G.forEach(g=>g.q.forEach(q=>all.push(q)));
 const gl=m=>m&&m.length?`<p class="gl"><b>معاني الكلمات:</b> ${m.map(([a,b])=>`<b>${a}:</b> ${b}`).join(' ')}</p>`:'';
 box.innerHTML=`<h2>التدريب الموسع: ${all.length} سؤالا</h2><p class="hint" style="margin-inline:0"></p><div class="row"><button class="b q ag">أعد ما أخطأت فيه</button><button class="b q rs">ابدأ من جديد</button></div>`+G.map(g=>(g.t?`<div class="psg"><p class="ow">من كلام: ${g.s}</p>${g.t.map((t,i)=>`<p><span class="pn">${i+1}</span>${t}</p>`).join('')}${gl(g.m)}</div>`:'')+g.q.map(()=>`<div class="mq" data-n="${++n}"></div>`).join('')).join('');
 const hint=box.querySelector('.hint');
 const sc=()=>{const d=all.filter((q,i)=>st[i+1]!=null).length,ok=all.filter((q,i)=>st[i+1]===q.a).length;hint.textContent=d?`أجبت عن ${d} من ${all.length}، والصحيح ${ok}.`:'اضغط على جوابك، فيظهر الحل وسبب كل خيار.';box.querySelector('.ag').hidden=!all.some((q,i)=>st[i+1]!=null&&st[i+1]!==q.a)};
 const draw=k=>{const q=all[k-1],d=box.querySelector(`.mq[data-n="${k}"]`),c=st[k],f=c!=null;
  d.innerHTML=`<div class="mh"><span class="pn">${k}</span><div>${q.p}</div><small class="lv l${q.d}">${LV[q.d]}</small></div>${q.s?`<p class="ow">${q.s}</p>`:''}<div class="mo">${q.o.map((o,i)=>`<button class="it${f&&i===q.a?' ok':f&&i===c?' no':''}"${f?' disabled':''}><b>${L[i]})</b> ${o}</button>`).join('')}</div>`+(f?`<div class="ms ${c===q.a?'':'no'}"><p><b>${c===q.a?'أصبت.':'الجواب الصحيح '+L[q.a]+'.'}</b></p>${q.x.map(x=>`<p>${x}</p>`).join('')}<div class="why">${[0,1,2,3].filter(i=>i!==q.a).map(i=>`<p><b>لماذا ليس ${L[i]}؟</b> ${q.w[i]}</p>`).join('')}</div>${gl(q.m)}</div>`:`<details><summary>تلميح</summary>${q.h}</details>`);
  if(!f)d.querySelectorAll('.it').forEach((b,i)=>b.onclick=()=>{st[k]=i;save();draw(k);sc()});M(d)};
 const go=()=>{all.forEach((q,i)=>draw(i+1));sc()};
 box.querySelector('.ag').onclick=()=>{all.forEach((q,i)=>{if(st[i+1]!=null&&st[i+1]!==q.a)delete st[i+1]});save();go()};
 box.querySelector('.rs').onclick=()=>{for(const k in st)delete st[k];save();go()};M(box);go();window.__more={all,st}};
})();
