// الأعداد العربية والكسور والأسس والجذور من كتابة مبسطة: 3//4 و 2^5 و r(49) و [[تعبير]]
(function(){
const DG=s=>s.replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const T='(?:\\{[^{}]*\\}|√‹[^‹›]*›|[0-9٠-٩]+(?:,[0-9٠-٩]+)?|[ء-ي](?![ء-ي])|ط)+';
const RX=/\[\[|\]\]|\/\/|\^|(^|[^A-Za-z])r\(/;
function fx(s){ // نص مهرب
 const H=[],k=h=>{H.push(h);return'\uE000'+String.fromCharCode(0xE100+H.length-1)};
 const P='(?:\\{[^{}]*\\}|(?:\\uE000[\\uE100-\\uF8FF]|[0-9]+(?:,[0-9]+)?|[ء-ي](?![ء-ي]))+)';
 for(let i=0;i<3;i++)s=s.replace(/(^|[^A-Za-z])r\(([^()]*)\)/g,(m,a,b)=>a+k('<span class="rt">'+b+'</span>'));
 for(let i=0;i<2;i++)s=s.replace(/(\([^()]*\)|[0-9]+(?:,[0-9]+)?|[ء-ي]|\uE000[\uE100-\uF8FF])\^(\{[^{}]*\}|[0-9]+|[ء-ي](?![ء-ي])|−[0-9]+)/g,(m,a,b)=>k(a+'<sup>'+b.replace(/[{}]/g,'')+'</sup>'));
 s=s.replace(new RegExp('('+P+')//('+P+')','g'),(m,a,b)=>k('<span class="fr"><span>'+a.replace(/^\{|\}$/g,'')+'</span><span>'+b.replace(/^\{|\}$/g,'')+'</span></span>'));
 s=s.replace(/\[\[/g,'<span class="mm">').replace(/\]\]/g,'</span>');
 for(let i=0;i<6&&/\uE000/.test(s);i++)s=s.replace(/\uE000([\uE100-\uF8FF])/g,(m,c)=>H[c.charCodeAt(0)-0xE100]);
 return DG(s)}
const skip=n=>{const p=n.parentElement;return!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName)};
function node(n){if(skip(n))return;const v=n.nodeValue;if(RX.test(v)&&!n.parentElement.closest('svg,option')){const t=document.createElement('template');t.innerHTML=fx(esc(v));n.replaceWith(t.content)}else if(/[0-9]/.test(v))n.nodeValue=DG(v)}
// تعبير تفصل وسوم HTML بين طرفيه لا يستعمل. كل [[ ]] في عقدة نص واحدة
function M(el){if(!el)return el;const w=document.createTreeWalker(el,4),A=[];while(w.nextNode())A.push(w.currentNode);A.forEach(node);return el}
window.AR={DG,M,fx};
new MutationObserver(R=>{for(const r of R){if(r.type==='characterData')node(r.target);else r.addedNodes.forEach(n=>n.nodeType===3?node(n):n.nodeType===1&&M(n))}}).observe(document.documentElement,{childList:true,characterData:true,subtree:true});
})();
