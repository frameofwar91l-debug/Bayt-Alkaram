
const PHONE=""; // ضع رقم المطعم هنا
const D=[
["مشاوي مشكلة","مشاوي","img-8.jpg"],["سمك مشوي","مشاوي","img-2.jpg"],["سفرة السمك","سفرات","img-7.jpg"],["طبق على النار","شرقي","img-3.jpg"],
["يبرق باللحم","شرقي","img-19.jpg"],["رز بالمكسرات","شرقي","img-21.jpg"],["كرسبي مع بطاطا","غربي","img-16.jpg"],["رول دجاج مقلي","غربي","img-4.jpg"],
["بيتزا ووجبات مشكلة","غربي","img-5.jpg"],["بطاطا مقلية","غربي","img-10.jpg"],["سفرة المقبلات","سفرات","img-22.jpg"],["سفرة العائلة","سفرات","img-24.jpg"],
["سلطة خضراء","مقبلات","img-15.jpg"],["تشكيلة سلطات","مقبلات","img-26.jpg"],["رول حلو بالفستق","حلويات","img-6.jpg"],["كريب بالشوكولاتة","حلويات","img-9.jpg"],
["حلويات شرقية","حلويات","img-12.jpg"],["حلوى بالفستق","حلويات","img-17.jpg"],["مهلبية بالقرفة","حلويات","img-23.jpg"],["كأس آيس كريم","حلويات","img-25.jpg"],
["كوكتيل فواكه","مشروبات","img-20.jpg"],["كأس الفواكه","مشروبات","img-27.jpg"]];
const M={"المشاوي":"كباب حلبي,كباب خشخاش,كباب أورفلي,كباب اسكندروني,كباب أزمرلي,كباب هندي,كباب باذنجان,معجوقة,شيش طاووق,دجاج مشوي عالفحم,مشاوي بيت الكرم",
"الوجبات الغربية":"بروستد نصف دجاجة,وجبة دبوس,جوانح بروستد,وجبة سبايسي,وجبة ناغيت,وجبة كرسبي,وجبة مكسيكانو,رز بالدجاج",
"الشاورما والبيتزا":"شاورما,شاورما عربي,شاورما دبل,شاورما إكسترا,بيتزا مرغريتا,بيتزا سجق,بيتزا فطر,بيتزا فصول أربعة,بيتزا فطر وسجق"};
const $=s=>document.querySelector(s),grid=$('.grid'),tabs=$('.tabs'),box=$('#box');
const more=document.createElement('button');more.className='btn';more.textContent='المزيد';more.style.cssText='display:block;margin:28px auto 0;border:0';grid.after(more);
function show(c,all){grid.innerHTML='';const L=D.filter(d=>c=="الكل"||d[1]==c);more.hidden=all||L.length<=6;more.style.display=more.hidden?'none':'block';more.onclick=()=>show(c,true);L.slice(0,all?L.length:6).forEach(([n,,src])=>{const b=document.createElement('button');b.className='dish';b.innerHTML=`<img src="${src}" alt="${n}" loading="lazy"><h3>${n}</h3>`;b.onclick=()=>{box.querySelector('img').src=src;box.querySelector('h3').textContent=n;box.classList.add('on');box.querySelector('button').focus()};grid.append(b)});[...tabs.children].forEach(t=>t.classList.toggle('on',t.textContent==c))}
["الكل",...new Set(D.map(d=>d[1]))].forEach(c=>{const b=document.createElement('button');b.textContent=c;b.onclick=()=>show(c);tabs.append(b)});show("الكل");
const I={"المشاوي":["img-8.jpg","تقدم مع السلطة والبيواز والخضار المشوية"],"الوجبات الغربية":["img-16.jpg","تقدم مع البطاطا والصلصات"],"الشاورما والبيتزا":["img-5.jpg","شاورما وبيتزا بأنواعها"]};
const PIC={"كباب حلبي":"img-kb.jpg","مشاوي بيت الكرم":"img-8.jpg","بيتزا فصول أربعة":"img-pz.jpg","بروستد نصف دجاجة":"img-br.jpg","وجبة كرسبي":"img-16.jpg"};
function zoom(src,n){box.querySelector('img').src=src;box.querySelector('h3').textContent=n;box.classList.add('on')}
const icon=d=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#3a1016"/><g fill="none" stroke="#e6bd6a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`);
const SH=icon('<path d="M20 22L44 22 36 52Q32 56 28 52Z"/><path d="M20 22q3-10 9-4 4-9 10-1 6-4 5 5M24 34l15-6M27 43l10-4"/>'),DISH=icon('<path d="M12 44h40M16 44a16 16 0 0 1 32 0M32 28v-4M26 16q-3-3 0-6M36 16q-3-3 0-6"/>');
function like(n){if(n.startsWith("كباب"))return "img-kb.jpg";if(n=="شيش طاووق")return "img-8.jpg";if(n.startsWith("بيتزا"))return "img-pz.jpg";if(/دبوس|جوانح|سبايسي/.test(n))return "img-br.jpg";if(n.includes("ناغيت"))return "img-16.jpg"}
function menu(t){const c=$('.card');c.querySelector('img').src=I[t][0];c.querySelector('h3').textContent=t;c.querySelector('p').textContent=I[t][1];
c.querySelector('ul').innerHTML=M[t].split(',').map((x,k)=>{const[n,p]=x.split(':');return `<li style="animation-delay:${k*50}ms"><img loading="lazy" decoding="async" class="th${PIC[n]||like(n)?'':' no'}" src="${PIC[n]||like(n)||(n.startsWith('شاورما')?SH:DISH)}" alt="${n}"><span>${n}${!PIC[n]&&like(n)?'<small>صورة تقريبية</small>':''}</span><i></i>${p?`<b>${p}</b>`:''}</li>`}).join('');
c.querySelectorAll('.th:not(.no)').forEach(m=>m.onclick=()=>zoom(m.src,m.alt));
[...$('#mt').children].forEach(b=>b.classList.toggle('on',b.textContent==t))}
Object.keys(M).forEach(t=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>menu(t);$('#mt').append(b)});menu("المشاوي");
box.onclick=e=>{if(e.target.tagName!='IMG')box.classList.remove('on')};
onkeydown=e=>{if(e.key=='Escape')box.classList.remove('on')};
document.onselectstart=document.ondragstart=e=>e.preventDefault();
const root=document.documentElement;let manual=false;
function theme(day){root.classList.toggle('day',day);$('#mode').textContent=day?'☀️':'🌙'}
function auto(){const h=new Date().getHours();if(!manual)theme(h>=6&&h<18)}auto();setInterval(auto,60000);
$('#mode').onclick=()=>{manual=true;theme(!root.classList.contains('day'))};
for(let i=0;i<22;i++){const p=document.createElement('i');p.style.cssText=`right:${Math.random()*100}%;animation-duration:${9+Math.random()*10}s;animation-delay:${-Math.random()*19}s`;$('#sky').append(p)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('see');io.unobserve(e.target)}}));
document.querySelectorAll('h2,.hall img,.card,footer .btn').forEach(e=>{e.classList.add('rv');io.observe(e)});
if(PHONE){const a=$('#call');a.hidden=false;a.href='tel:'+PHONE}
