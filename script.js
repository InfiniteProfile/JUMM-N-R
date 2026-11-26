'use strict';
const $=s=>document.querySelector(s),app=$('#app');
/* ---------- IDs: exact string/BigInt, never Number ---------- */
const BASE=10n**17n,MUL=982451653n;
const idOf=n=>(BASE+BigInt(n)*MUL).toString();
const nOf=s=>{if(!/^\d{1,60}$/.test(s))return -1;const v=BigInt(s)-BASE;if(v<0n||v%MUL)return -1;const q=v/MUL;return q<1000000000000n?Number(q):-1};
/* ---------- deterministic engine ---------- */
const R=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const pk=(r,a)=>a[Math.floor(r()*a.length)],ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const sp=a=>a.split(';').map(x=>x.split('|'));
const CU=[
{m:'Abdullah,Yusuf,Omar,Khalid,Hamza,Salman,Faisal,Idris',f:'Maryam,Aisha,Layla,Noor,Hana,Salma,Reem,Zainab',s:'Al-Harbi,Al-Qahtani,Al-Zahrani,Al-Ghamdi,Al-Shehri,Haddad,Mansour',co:[['Saudi Arabia|السعودية','Riyadh|الرياض;Jeddah|جدة'],['Egypt|مصر','Cairo|القاهرة;Alexandria|الإسكندرية'],['Morocco|المغرب','Fez|فاس;Marrakesh|مراكش'],['UAE|الإمارات','Dubai|دبي;Abu Dhabi|أبوظبي']]},
{m:'Emre,Mehmet,Burak,Kerem,Yusuf,Mustafa',f:'Elif,Zeynep,Ayşe,Meryem,Esra,Hatice',s:'Yılmaz,Demir,Kaya,Çelik,Aydın',co:[['Türkiye|تركيا','Istanbul|إسطنبول;Konya|قونية']]},
{m:'Rahim,Tariq,Imran,Farhan,Sakib,Anis',f:'Fatima,Nusrat,Sadia,Ayesha,Tasnim,Rukhsana',s:'Rahman,Hossain,Khan,Chowdhury,Siddiqui,Ahmed',co:[['Bangladesh|بنغلاديش','Dhaka|داكا;Sylhet|سيلهت'],['Pakistan|باكستان','Lahore|لاهور;Karachi|كراتشي']]},
{m:'Ahmad,Irfan,Hakim,Syafiq,Fikri,Zaki',f:'Aisyah,Siti,Aminah,Farah,Nadia,Husna',s:'Hidayat,Ismail,Rahim,Abdullah,Saputra',co:[['Malaysia|ماليزيا','Kuala Lumpur|كوالالمبور;Penang|بينانغ'],['Indonesia|إندونيسيا','Jakarta|جاكرتا;Bandung|باندونغ']]},
{m:'Mamadou,Ibrahim,Abdi,Usman,Cheikh,Bilal',f:'Fatou,Amina,Halima,Khadija,Aissatou,Sumaya',s:'Diallo,Ndiaye,Bello,Warsame,Sow,Camara',co:[['Senegal|السنغال','Dakar|داكار;Touba|طوبى'],['Nigeria|نيجيريا','Kano|كانو;Abuja|أبوجا'],['Somalia|الصومال','Mogadishu|مقديشو;Hargeisa|هرجيسا']]}];
const PR=sp('Physician|طبيب;Architect|مهندس معماري;Teacher|معلم;Photographer|مصور;Chef|طاهٍ;Software Engineer|مهندس برمجيات;Calligrapher|خطاط;Pharmacist|صيدلاني;Travel Writer|كاتب رحلات;Gardener|بستاني;Journalist|صحفي;Carpenter|نجار;Librarian|أمين مكتبة;Graphic Designer|مصمم جرافيك');
const IN=sp('calligraphy|الخط العربي;hiking|المشي في الطبيعة;reading|القراءة;gardening|البستنة;coffee|القهوة;astronomy|الفلك;cooking|الطبخ;poetry|الشعر;architecture|العمارة;travel|السفر;tea|الشاي;volunteering|العمل التطوعي');
const BIO=[['{p} from {c}. Lover of {a} and {b}.','{p} من {c}. أحب {a} و{b}.'],['Quiet mornings, {a}, and long walks in {c}.','صباحات هادئة، و{a}، ومشاوير طويلة في {c}.'],['{p} by day, {a} enthusiast by night. {c}.','{p} نهارًا، ومحب لـ{a} ليلًا. {c}.'],['Collecting small joys: {a}, {b}. Based in {c}.','أجمع الأفراح الصغيرة: {a}، {b}. من {c}.']];
const CAP=sp('Morning light and a quiet heart.|ضوء الصباح وقلب هادئ.;Found a peaceful corner today.|وجدت اليوم ركنًا هادئًا.;Grateful for simple things.|ممتن للأشياء البسيطة.;Golden hour never gets old.|الساعة الذهبية لا تُمل.;A walk to clear the mind.|مشوار لصفاء الذهن.;Weekend plans: slow and calm.|خطط نهاية الأسبوع: هدوء وسكينة.;New pattern sketch, still working on it.|رسمة زخرفة جديدة، لا أزال أعمل عليها.;Tea, a window and a good book.|شاي ونافذة وكتاب جيد.;Sharing a little light from my day.|أشارك قليلًا من نور يومي.;Evening skies from the rooftop.|سماء المساء من السطح.');
const ISL=[
{ar:'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',en:'For indeed, with hardship [will be] ease. Indeed, with hardship [will be] ease.',ref:['Quran 94:5–6','القرآن الكريم 94:5–6']},
{ar:'فَاذْكُرُونِي أَذْكُرْكُمْ',en:'So remember Me; I will remember you.',ref:['Quran 2:152','القرآن الكريم 2:152']},
{ar:'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ',en:'O you who have believed, when the call is made for prayer on the day of Jumu\u2019ah, then proceed to the remembrance of Allah and leave trade.',ref:['Quran 62:9','القرآن الكريم 62:9']},
{ar:'خَيْرُ يَوْمٍ طَلَعَتْ عَلَيْهِ الشَّمْسُ يَوْمُ الْجُمُعَةِ',en:'The best day on which the sun has risen is Friday.',ref:['Sahih Muslim 854','صحيح مسلم 854']}];
const T={en:{tag:'ONE UNIVERSE. INFINITE PROFILES. ENDLESS LIGHT.',search:'Search ID, username, name, country, profession',jummah:'Jummah',profiles:'Profiles',pq:'Search all profiles, endlessly…',end:'No match found in the first 150,000 profiles.',photos:'Photos',videos:'Videos',audio:'Audio',timeline:'Timeline',none:'No match',jm:'Jummah Mubarak',age:'Age',id:'Profile ID',voice:'Voice note',nf:'Profile not found',posts:'posts',fri:'May your Friday be filled with light and peace.',loc:'Check your local mosque for Jummah prayer time.',note:'All profiles, posts and media are fictional and generated locally. Visuals are CSS artwork; video and audio playback is simulated.'},
ar:{tag:'كون واحد. ملفات لا نهائية. نور لا ينقطع.',search:'ابحث بالمعرّف أو الاسم أو البلد أو المهنة',jummah:'الجمعة',profiles:'الملفات',pq:'ابحث في جميع الملفات بلا نهاية…',end:'لا توجد نتيجة ضمن أول 150,000 ملف.',photos:'الصور',videos:'الفيديو',audio:'الصوت',timeline:'المنشورات',none:'لا نتائج',jm:'جمعة مباركة',age:'العمر',id:'معرّف الملف',voice:'رسالة صوتية',nf:'الملف غير موجود',posts:'منشور',fri:'جمعة مباركة مليئة بالنور والسلام.',loc:'راجع مسجدك المحلي لمعرفة وقت صلاة الجمعة.',note:'جميع الملفات والمنشورات والوسائط خيالية ومولَّدة محليًا. المرئيات رسومات CSS، وتشغيل الفيديو والصوت محاكاة.'}};
let L=localStorage.getItem('jl')||'en';const li=()=>L==='ar'?1:0,t=k=>T[L][k],b=p=>p[li()];
/* ---------- profiles & posts ---------- */
const cache=new Map();
function prof(n){let p=cache.get(n);if(p)return p;const r=R(n*2654435761+17),cu=pk(r,CU),g=r()<.5?'m':'f';
const fn=pk(r,cu[g].split(',')),sn=pk(r,cu.s.split(',')),co=pk(r,cu.co),city=pk(r,sp(co[1])),pr=pk(r,PR);
const i1=pk(r,IN);let i2=pk(r,IN);if(i2===i1)i2=IN[(IN.indexOf(i1)+1)%IN.length];
const un=(fn+'.'+sn).normalize('NFD').replace(/[^A-Za-z.]/g,'').toLowerCase()+'.'+n.toString(36);
p={n,id:idOf(n),g,fn,name:fn+' '+sn,un,co:sp(co[0])[0],city,pr,i:[i1,i2],age:ri(r,19,58),bio:Math.floor(r()*BIO.length),
h:g==='m'?ri(r,150,185):ri(r,160,200),h2:g==='m'?ri(r,172,190):ri(r,36,48),cs:Math.floor(r()*6),ch:ri(r,150,200),cx:ri(r,20,70)};
if(cache.size>20000)cache.clear();cache.set(n,p);return p}
const T0=Math.floor(Date.now()/864e5)*864e5;
function post(n,k){const r=R(n*7919+k*104729+3),F=k>=9e5;
const ty=F?'islamic':pk(r,['p1','p1','pN','v1','vN','pt','pt','vt','au','tx','tx','pv','mx','islamic']);
const o={n,k,t:ty,cap:Math.floor(r()*CAP.length),m:[]};
const mi=kd=>({kd,s:Math.floor(r()*6),h:ri(r,150,200),x:ri(r,20,70),d:ri(r,20,280)});
const c=(a,kd)=>{for(let i=0;i<a;i++)o.m.push(mi(kd))};
if(ty==='p1'||ty==='pt')c(1,'i');else if(ty==='pN')c(ri(r,2,3),'i');else if(ty==='v1'||ty==='vt')c(1,'v');else if(ty==='vN')c(2,'v');
else if(ty==='pv'){c(1,'i');c(1,'v')}else if(ty==='mx'){c(2,'i');c(1,'v')}else if(ty==='au')o.au=mi('a');else if(ty==='islamic'){o.vs=Math.floor(r()*ISL.length);c(1,'i');o.m[0].s=r()<.5?0:2}
o.bars=Array.from({length:30},()=>ri(r,15,100));
o.l=Math.floor(r()**3*5000);o.c=Math.floor(o.l*r()*.1);o.sh=Math.floor(o.l*r()*.04);
o.ts=T0-Math.floor(r()*400*864e5)-(F?0:k*36e5);return o}
/* ---------- rendering ---------- */
const dur=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const av=(p,sz)=>`<span class="av ${p.g}" style="--h:${p.h};--h2:${p.h2};--sz:${sz||46}px"><b>${p.fn[0].toUpperCase()}</b></span>`;
const art=(m,c)=>`<div class="art s${m.s} ${c||''}" style="--h:${m.h};--x:${m.x}%"></div>`;
const wave=(q,m)=>`<div class="au" style="--d:${m.d}s" data-a="pl"><button>▶</button><div class="wv">${q.bars.map((h,i)=>`<i style="--b:${h}%;--dl:${(i%7)*.1}s"></i>`).join('')}</div><span>${dur(m.d)}</span><div class="pg"></div></div>`;
function card(n,k){const p=prof(n),q=post(n,k),dt=new Date(q.ts).toLocaleDateString(L==='ar'?'ar':'en',{year:'numeric',month:'short',day:'numeric'});
let body='';
if(q.t==='islamic'){const v=ISL[q.vs];body=`<blockquote class="vs" dir="rtl" lang="ar">${v.ar}</blockquote>${L==='ar'?'':`<p class="txt" style="text-align:center">${v.en}</p>`}<cite>${b(v.ref)}</cite>`}
else if(q.t!=='pN'&&q.t!=='vN')body=`<p class="txt">${b(CAP[q.cap])}</p>`;
if(q.au)body+=wave(q,q.au);
if(q.m.length)body+=`<div class="mg g${q.m.length}">${q.m.map((m,i)=>`<div class="mi" data-a="vw" data-n="${n}" data-k="${k}" data-i="${i}">${art(m,m.kd==='v'?'vid':'')}${m.kd==='v'?`<span class="pb">▶ ${dur(m.d)}</span>`:''}</div>`).join('')}</div>`;
return`<article class="card"><a class="ph" href="#/p/${p.id}">${av(p)}<span><b>${p.name}</b><small>@${p.un} · ${b(p.co)} · ${dt}</small></span></a>${body}<div class="acts"><span>♡ ${q.l}</span><span>✎ ${q.c}</span><span>↗ ${q.sh}</span></div></article>`}
/* infinite list with bounded DOM */
let stop=()=>{};
function infinite(feed,sen,mk,step,spacer){let i=0,dead=false;const go=()=>{if(dead)return;let h='';for(let j=0;j<step;j++){const x=mk(i++);if(x===null){dead=true;break}h+=x}feed.insertAdjacentHTML('beforeend',h);
if(spacer&&feed.children.length>120){const kd=[...feed.children],d=kd[30].getBoundingClientRect().top-kd[0].getBoundingClientRect().top;kd.slice(0,30).forEach(e=>e.remove());spacer.style.height=(parseFloat(spacer.style.height)||0)+d+'px'}
if(i%300<step)pre(i);requestAnimationFrame(()=>{if(!dead&&sen.getBoundingClientRect().top<innerHeight+1800)go()})};
const io=new IntersectionObserver(e=>e[0].isIntersecting&&go(),{rootMargin:'1800px'});io.observe(sen);go();
return{stop:()=>{dead=true;io.disconnect()},add:h=>feed.insertAdjacentHTML('afterbegin',h)}}
/* ---------- local cache (IndexedDB) ---------- */
const DB=new Promise(res=>{try{const q=indexedDB.open('jummanur',1);q.onupgradeneeded=()=>q.result.createObjectStore('p');q.onsuccess=()=>res(q.result);q.onerror=()=>res(null)}catch(e){res(null)}});
const idb=async(m,k,v)=>{const d=await DB;if(!d)return;return new Promise(r=>{try{const s=d.transaction('p',m==='get'?'readonly':'readwrite').objectStore('p'),q=m==='get'?s.get(k):s.put(v,k);q.onsuccess=()=>r(q.result);q.onerror=()=>r()}catch(e){r()}})};
let pre0=-1;function pre(i){const bt=Math.floor(i/300)+1;if(bt<=pre0)return;pre0=bt;(window.requestIdleCallback||setTimeout)(()=>{const a=[];for(let n=bt*300;n<bt*300+300;n++)a.push(prof(n));idb('put','batch'+bt,a.map(x=>x.id))})}
/* ---------- views ---------- */
const jmBanner=()=>new Date().getDay()===5?`<div class="jb"><div class="ar" lang="ar" dir="rtl">جُمُعَة مُبَارَكَة</div><h2>${t('jm')}</h2><cite>${t('fri')}</cite></div>`:'';
function feedView(){app.className='';app.innerHTML=`${jmBanner()}<div class="hero">${t('tag')}</div><div id="sp"></div><div id="fd"></div><div id="sn" style="height:4px"></div>`;
const f=infinite($('#fd'),$('#sn'),i=>card(i,i%11===5?9e5+i%7:Math.floor(R(i+99)()*30)),12,$('#sp'));stop=f.stop;
let c=0;const iv=setInterval(()=>{if(!document.body.contains($('#fd'))){clearInterval(iv);return}if(scrollY<60)f.add(card(5e6+(c++),Math.floor(Math.random()*30)))},30000)}
const bioOf=p=>b(BIO[p.bio]).replace('{p}',b(p.pr)).replace(/\{c\}/g,b(p.city)+', '+b(p.co)).replace('{a}',b(p.i[0])).replace('{b}',b(p.i[1]));
const profCard=p=>`<a class="card pc" href="#/p/${p.id}">${av(p,56)}<span><b>${p.name}</b><small>@${p.un} · ${b(p.pr)} · ${b(p.city)}, ${b(p.co)}</small><em>${bioOf(p)}</em></span></a>`;
function profilesView(q0){app.className='';app.innerHTML=`<div class="hero">${t('tag')}</div><input id="pq" class="pq" type="search" autocomplete="off" placeholder="${t('pq')}" value="${q0.replace(/"/g,'&quot;')}"><div id="sp"></div><div id="fd"></div><div id="sn" style="height:4px"></div>`;
const go=q=>{stop();$('#fd').innerHTML='';$('#sp').style.height='0';q=q.trim().toLowerCase().replace(/^@/,'');let ns=0,found=0,done=0;
const mk=()=>{if(!q)return profCard(prof(ns++));
if(/^\d+$/.test(q)){if(done)return null;done=1;const n=nOf(q);return n>=0?profCard(prof(n)):`<p class="hero">${t('none')}</p>`}
if(ns>150000){if(found||done)return null;done=1;return `<p class="hero">${t('end')}</p>`}
for(let c=0;c<3000;c++){const p=prof(ns++);if((p.name+' '+p.un+' '+p.co.join(' ')+' '+p.pr.join(' ')+' '+p.city.join(' ')).toLowerCase().includes(q)){found++;return profCard(p)}}
return ''};
stop=infinite($('#fd'),$('#sn'),mk,10,$('#sp')).stop};
go(q0);let tm;$('#pq').oninput=e=>{clearTimeout(tm);tm=setTimeout(()=>go(e.target.value),250)}}
function profView(id){const n=nOf(id);if(n<0){app.innerHTML=`<p class="hero">${t('nf')}</p>`;return}
const p=prof(n);app.className='wide';const cv={s:p.cs,h:p.ch,x:p.cx};
app.innerHTML=`<div class="cv">${art(cv)}</div><section class="pf">${av(p,104)}<h1>${p.name}</h1><div>@${p.un}</div><div class="idc">${t('id')}: ${p.id}</div>
<p class="txt">${bioOf(p)}</p>
<div class="chips"><span>${b(p.co)}</span><span>${b(p.city)}</span><span>${t('age')} ${p.age}</span><span>${b(p.pr)}</span>${p.i.map(x=>`<span>${b(x)}</span>`).join('')}</div></section>
<div class="tabs">${['timeline','photos','videos','audio'].map((k,i)=>`<button data-a="tab" data-t="${k}" class="${i?'':'on'}">${t(k)}</button>`).join('')}</div><div id="pane" style="max-width:620px;margin:auto"></div>`;
const pane=$('#pane');window.tabTo=k=>{stop();document.querySelectorAll('.tabs button').forEach(e=>e.classList.toggle('on',e.dataset.t===k));
if(k==='timeline'){pane.innerHTML='<div id="fd"></div><div id="sn" style="height:4px"></div>';stop=infinite($('#fd'),$('#sn'),i=>card(n,i),8).stop;return}
let h='';for(let i=0;i<80;i++){const q=post(n,i);if(k==='audio'&&q.au)h+=`<div class="card">${wave(q,q.au)}<small>${t('voice')}</small></div>`;
else if(k!=='audio')q.m.forEach((m,j)=>{if((k==='photos')===(m.kd==='i'))h+=`<div class="mi" data-a="vw" data-n="${n}" data-k="${i}" data-i="${j}">${art(m,m.kd==='v'?'vid':'')}${m.kd==='v'?`<span class="pb">▶ ${dur(m.d)}</span>`:''}</div>`})}
pane.innerHTML=k==='audio'?h:`<div class="gal">${h}</div>`};tabTo('timeline')}
function jumView(){app.className='';app.innerHTML=`<div class="jb" style="display:block"><div class="ar" lang="ar" dir="rtl">جُمُعَة مُبَارَكَة</div><h2>${t('jm')}</h2><cite>${t('loc')}</cite></div><div class="vsec">${ISL.map(v=>`<div class="card"><blockquote class="vs" dir="rtl" lang="ar">${v.ar}</blockquote>${L==='ar'?'':`<p class="txt">${v.en}</p>`}<cite>${b(v.ref)}</cite></div>`).join('')}</div>`}
function route(){stop();stop=()=>{};const h=location.hash;scrollTo(0,0);
$('#q').placeholder=t('search');document.querySelector('[data-i=jummah]').textContent=t('jummah');document.querySelector('[data-i=profiles]').textContent=t('profiles');$('#ft').textContent=t('note');
document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';
const m=h.match(/^#\/p\/(\d+)$/);const pm=h.match(/^#\/profiles(?:\/(.*))?$/);if(m)profView(m[1]);else if(pm)profilesView(decodeURIComponent(pm[1]||''));else if(h==='#/jummah')jumView();else feedView()}
/* ---------- viewer ---------- */
let V=null;function view(n,k,i){V={n,k,i};const q=post(n,k),m=q.m[i];const vd=m.kd==='v';
const w=$('#vw');w.hidden=false;w.innerHTML=`<div class="vb"><button class="vx" data-a="x">×</button><div style="position:relative" id="vs" style="--d:${m.d}s">${art(m,vd?'vid':'')}${vd?`<div class="pg" style="--d:${m.d}s;bottom:0"></div>`:''}</div><div class="vc">${q.m.length>1?'<button data-a="nv" data-d="-1">‹</button>':''}${vd?'<button data-a="pl2">▶</button>':''}${q.m.length>1?'<button data-a="nv" data-d="1">›</button>':''}</div></div>`}
/* ---------- events ---------- */
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a){if(!e.target.closest('.sb'))$('#sr').hidden=true;return}const d=a.dataset;
if(d.a==='pl'){a.classList.toggle('run')}
else if(d.a==='vw')view(+d.n,+d.k,+d.i);
else if(d.a==='x')$('#vw').hidden=true;
else if(d.a==='pl2'){const s=$('#vs');s.classList.toggle('run');a.textContent=s.classList.contains('run')?'❚❚':'▶'}
else if(d.a==='nv'){const q=post(V.n,V.k);view(V.n,V.k,(V.i+ +d.d+q.m.length)%q.m.length)}
else if(d.a==='tab')tabTo(d.t)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#vw').hidden=true});
$('#lg').onclick=()=>{L=L==='ar'?'en':'ar';localStorage.setItem('jl',L);route()};
/* ---------- search (exact ID string match) ---------- */
let tm;$('#q').oninput=e=>{clearTimeout(tm);tm=setTimeout(()=>search(e.target.value.trim()),180)};
$('#q').onkeydown=e=>{if(e.key==='Enter'){$('#sr').hidden=true;location.hash='#/profiles/'+encodeURIComponent(e.target.value.trim())}};
function search(s){const sr=$('#sr');if(!s){sr.hidden=true;return}let res=[];
if(/^\d+$/.test(s)){const n=nOf(s);if(n>=0)res=[prof(n)]}
else{const q=s.toLowerCase().replace(/^@/,'');for(let n=0;n<3000&&res.length<8;n++){const p=prof(n);
if((p.name+' '+p.un+' '+p.co.join(' ')+' '+p.pr.join(' ')).toLowerCase().includes(q))res.push(p)}}
sr.hidden=false;sr.innerHTML=res.length?res.map(p=>`<a class="sx" href="#/p/${p.id}" onclick="$('#sr').hidden=true">${av(p,34)}<span>${p.name}<small>@${p.un} · ${b(p.pr)} · ${b(p.co)}</small></span></a>`).join(''):`<div class="sx">${t('none')}</div>`}
addEventListener('hashchange',route);
idb('get','batch0').then(()=>idb('put','visit',Date.now()));
for(let n=0;n<300;n++)prof(n);route();
