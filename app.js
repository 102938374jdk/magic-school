{
const $=i=>document.getElementById(i),NS=['home','lesson','library','class','play','workshop','sources'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const mem={get(k,d){try{return JSON.parse(localStorage.getItem('magic-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('magic-'+k,JSON.stringify(v))}catch{}}};
let done=mem.get('done',[]);
// 月亮亮面：f 為亮面比例，left 為 true 時亮左側（月漸缺）
const lit=(r,f,left)=>`<path ${left?'transform="scale(-1 1)"':''} d="M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${r*Math.abs(1-2*f)} ${r} 0 0 ${f>.5?1:0} 0 ${-r}Z" fill="url(#mMoon)"/>`;
const CR=[[-60,-70,26],[50,-30,18],[-20,40,34],[75,60,22],[-95,30,14],[20,-105,13],[30,105,16],[105,-5,9]];
const orb=(r,f,left,dark="url(#mInk)")=>`<circle r="${r}" fill="${dark}"/>${lit(r,f,left)}${r>40?CR.map(([x,y,q])=>`<circle cx="${x*r/165}" cy="${y*r/165}" r="${q*r/165}" fill="#8b6b4a" opacity=".2"/>`).join(''):''}`;

function home(){
 const n=done.length,f=(n+1)/9,next=LESSONS.findIndex((_,i)=>!done.includes(i));
 $('go').textContent=next<0?'逛逛魔法典藏':n?`繼續：${LESSONS[next].t}`:'開始第一課';
 $('go').href=next<0?'#library':'#lesson-'+(next+1);
 $('prog').textContent=next<0?'八課都學完了，月亮圓了。':n?`已學完 ${n} / 8 課`:'';
 
 $('moon').innerHTML=`<g transform="translate(320 320)"><g stroke="var(--red)" stroke-width="3" fill="none"><circle r="250" stroke-width="2"/></g>
 <circle r="205" fill="url(#mGlow)" opacity=".7"/><circle r="168" fill="#2c160b" opacity=".35"/><clipPath id="mc"><circle r="165"/></clipPath><g clip-path="url(#mc)">${orb(165,f,false,"url(#mDark)")}
 <path d="M-170 118Q-90 70 -20 112T170 92V170H-170Z" fill="var(--hill2)"/><path d="M-170 142Q-60 104 40 136T170 124V170H-170Z" fill="var(--hill)"/>
 <g fill="#1d0f08"><path d="M-10 128L6 72L12 60L16 73L34 128Z"/><path d="M-6 74Q12 64 32 76L18 68L20 40L8 66Z"/><path d="M40 130V58" stroke="#1d0f08" stroke-width="4"/><circle cx="40" cy="55" r="6" fill="#f5c52f"/><path d="M26 88L41 94L40 99L24 98Z"/><path d="M-52 131q-2-16 8-20l0-9 5 4 5-4 2 9q0 5-4 6 6 6 4 14z"/><path d="M-50 129q-14 0-10-14" stroke="#1d0f08" stroke-width="3" fill="none"/></g></g>
 ${LESSONS.map((l,i)=>{const a=(i*45-90)*Math.PI/180,ok=done.includes(i),cur=i===next;return `<a href="#lesson-${i+1}" aria-label="第 ${i+1} 課：${l.t}${ok?'（已學完）':''}"><g transform="translate(${250*Math.cos(a)} ${250*Math.sin(a)})"><circle class="n" r="46" fill="${ok?'#fffaf0':cur?'#1d0f08':'var(--panel)'}" stroke="${cur?'var(--red)':'none'}" stroke-width="${cur?6:3}"/><text text-anchor="middle" y="9" font-size="27" fill="${ok?'#1d0f08':cur?'#ffe38a':'var(--ink)'}">${l.s}</text></g></a>`}).join('')}</g>`;
}

// 課程插圖：漸層取自 pics.js 的共用材質（id 為 m 開頭）
const K='#2c160b',RS='#b3161c',YS='#f2c12e',WS='#fffaf0',U=k=>`url(#m${k})`,R=U('Red'),Y=U('Gold'),W=U('Paper'),O=U('Wood'),IN=U('Ink');
const wall=k=>`<path d="M0 0H400V300H0Z" fill="${U(k)}"/>`,desk=(y,f=O)=>`<path d="M0 ${y}H400V300H0Z" fill="${f}"/><path d="M0 ${y}H400" stroke="#fff" stroke-opacity=".28" stroke-width="3"/><path d="M0 ${y+18}H400M0 ${y+40}H400" stroke="#000" stroke-opacity=".08" stroke-width="2"/>`,shd=(x,y,rx)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx*.16}" fill="${U('Sh')}"/>`;
const ART=[
wall('Bg')+desk(240)+shd(150,246,84)+shd(336,244,44)+`<g fill="${W}" stroke="${K}" stroke-width="3" stroke-linejoin="round"><path d="M118 130Q80 140 62 172Q72 190 88 180L118 166L112 240H146L150 200L154 240H188L182 166L212 180Q228 190 238 172Q220 140 182 130Z"/><circle cx="150" cy="86" r="46"/></g><path d="M118 62Q130 46 150 44" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/><path d="M128 78l14 14m0-14l-14 14M160 78l14 14m0-14l-14 14M134 108h32m-26-5v10m10-10v10m10-10v10M150 132v66" stroke="${K}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M160 158c-6-12-22-2-10 12l10 9 10-9c12-14-4-24-10-12z" fill="${R}" stroke="${K}" stroke-width="1.5"/><path d="M178 60Q270 20 300 90T330 200" stroke="${RS}" stroke-width="4" fill="none" stroke-dasharray="10 8" stroke-linecap="round"/><path d="M314 200q14-30 36 0" stroke="${K}" stroke-width="7" fill="none"/><path d="M306 240q-10-40 24-44t30 44z" fill="${IN}" stroke="${K}" stroke-width="2"/><path d="M314 226q-2-18 12-22" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".3"/>`,
wall('Bg')+desk(236)+shd(118,240,70)+shd(292,240,66)+`<path d="M60 240V92Q60 46 118 46T176 92V240Z" fill="${IN}" stroke="${K}" stroke-width="2"/><path d="M118 72a14 14 0 1 1 0 28 14 14 0 1 1 0-28M104 108h28l8 60h-44zM98 168h16v44H98zM122 168h16v44h-16z" fill="${U('Coin')}" stroke="#7a4a0c" stroke-width="1.5"/><path d="M76 120q14 14 0 28t0 28M160 120q-14 14 0 28t0 28" stroke="${YS}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M230 110L336 98L350 232L236 240Z" fill="${W}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>${[0,1,2,3,4,5].map(r=>[0,1,2,3,4].map(c=>`<path d="M${244+c*19+r} ${124+r*18-c*2}l10-2-5 9z" fill="${K}"/>`).join('')).join('')}`,
wall('Red')+`<path d="M0 190Q50 170 100 190T200 190T300 190T400 190V300H0Z" fill="${O}"/><path d="M0 230Q50 210 100 230T200 230T300 230T400 230V300H0Z" fill="${IN}"/><g transform="rotate(-9 200 120)"><ellipse cx="204" cy="188" rx="120" ry="12" fill="#000" opacity=".25"/><path d="M90 54L306 48L314 176L96 184Q84 120 90 54Z" fill="${U('Stone')}" stroke="${K}" stroke-width="2"/><path d="M306 48L314 176L298 176L292 50Z" fill="#6f695f"/><path d="M98 62L290 56" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/>${[0,1,2,3,4].map(r=>`<path d="M112 ${76+r*22}l12 12 8-14 10 14 12-12 6 12 14-13 8 13 12-12 12 12 8-13 14 13 12-12 10 12 14-12" stroke="${K}" stroke-width="3.5" fill="none" stroke-linejoin="round"/>`).join('')}<path d="M196 10h22l-6 12-3 92-4 0-3-92z" fill="${U('Steel')}" stroke="${K}" stroke-width="2" stroke-linejoin="round"/></g>`,
wall('Wood')+`<path d="M60 36H160V282H60Z" fill="#000" opacity=".22"/><path d="M56 30H156V276H56Z" fill="${U('Bg')}" stroke="#8a5a12" stroke-width="1.5"/><g stroke="${RS}" fill="none" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M80 56h52M106 44v44M84 88h44v24H84zM78 128q28-16 56 0t-28 26-28 20 56 6M106 180v56M86 204q20 18 40 0M82 246q24-22 48 0"/></g>${shd(290,262,84)}<path d="M214 236q70-22 150 0v22H214z" fill="${IN}" stroke="${K}" stroke-width="2"/><path d="M236 238q50-12 106 0" stroke="#fff" stroke-width="3" fill="none" opacity=".25" stroke-linecap="round"/><path d="M286 40l14 44h46l-37 27 14 44-37-27-37 27 14-44-37-27h46z" fill="none" stroke="${WS}" stroke-width="7" stroke-linejoin="round"/><path d="M200 214L330 176" stroke="${K}" stroke-width="11" stroke-linecap="round"/><path d="M204 213L328 177" stroke="#8a4513" stroke-width="5" stroke-linecap="round"/><path d="M200 214l-28 16 22-24z" fill="${R}" stroke="${K}" stroke-width="1.5" stroke-linejoin="round"/>`,
wall('Bg')+desk(244,R)+shd(200,252,176)+`<path d="M40 90Q120 60 200 96Q280 60 360 90V246Q280 216 200 250Q120 216 40 246Z" fill="${IN}"/><path d="M52 82Q126 54 200 88V236Q126 204 52 232Z" fill="${W}"/><path d="M348 82Q274 54 200 88V236Q274 204 348 232Z" fill="${W}"/><path d="M200 88V236Q230 222 240 222V80Q216 82 200 88Z" fill="#8a7650" opacity=".22"/><path d="M200 88V236Q170 222 160 222V80Q184 82 200 88Z" fill="#8a7650" opacity=".12"/><g fill="none" stroke="${RS}" stroke-width="4" stroke-linejoin="round"><circle cx="126" cy="144" r="46"/><circle cx="126" cy="144" r="36"/><path d="M126 108l31 54H95zM126 180l-31-54h62z"/></g>${[0,1,2,3,4,5,6].map(r=>`<path d="M224 ${106+r*17}q50-18 ${r%3==2?60:100}-6" stroke="#4a342a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join('')}`,
wall('Ink')+`<circle cx="200" cy="130" r="150" fill="${U('Glow')}" opacity=".16"/>`+desk(250,R)+`<path d="M200 50V244M110 82H290" stroke="${YS}" stroke-width="9" stroke-linecap="round"/><path d="M197 54V240" stroke="#fff" stroke-width="2" opacity=".5"/><path d="M150 250h100l-20-16h-60z" fill="${Y}"/><circle cx="200" cy="48" r="11" fill="${U('Coin')}"/><path d="M110 82L70 176H150ZM290 82L250 146H330Z" fill="none" stroke="${YS}" stroke-width="2.5"/><path d="M62 176h96q-10 30-48 30t-48-30zM242 146h96q-10 30-48 30t-48-30z" fill="${U('Cop')}"/><path d="M78 174l24-12 8-44 14 40 22 12-4 4z" fill="${W}"/><path d="M264 142q26-14 52 0l-6-22h-40z" fill="${W}"/><path d="M270 120q-4-32 20-32t20 32" fill="${R}"/>`,
wall('Red')+`<circle cx="200" cy="138" r="150" fill="${U('Glow')}" opacity=".35"/><circle cx="200" cy="138" r="104" fill="${U('Coin')}"/><path d="M0 252Q100 226 200 246T400 240V300H0Z" fill="${IN}"/><path d="M200 44l55 170-145-105h180L145 214z" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>${[60,110,290,340].map((x,i)=>`<circle cx="${x}" cy="${i%3?178:164}" r="30" fill="${U('Glow')}"/><path d="M${x-9} ${i%3?196:182}h18v66h-18z" fill="${U('Wax')}"/><path d="M${x} ${i%3?160:146}q15 20 0 32q-15-12 0-32z" fill="${U('Flame')}"/>`).join('')}`,
wall('Bg')+desk(226)+shd(186,262,82)+shd(300,262,40)+`<path d="M146 96h78v30q28 10 28 42v92H118v-92q0-32 28-42z" fill="${U('Glass')}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><path d="M121 196l24-14 20 10 26-16 24 14 34-10v77H121z" fill="#eadfc6" opacity=".9"/><path d="M140 72h90v28h-90z" fill="${IN}" stroke="${K}" stroke-width="2"/><path d="M134 168h102v58H134z" fill="${R}" stroke="${K}" stroke-width="1.5"/><path d="M185 176q20 0 20 18 0 8-7 12v10h-26v-10q-7-4-7-12 0-18 20-18z" fill="${WS}"/><circle cx="177" cy="195" r="5" fill="${RS}"/><circle cx="193" cy="195" r="5" fill="${RS}"/><path d="M130 150q0-14 14-20" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/><path d="M290 250L352 118l12 6L304 256z" fill="${U('Steel')}" stroke="${K}" stroke-width="1.5" stroke-linejoin="round"/><ellipse cx="294" cy="256" rx="30" ry="15" fill="${U('Steel')}" stroke="${K}" stroke-width="1.5"/><path d="M270 252q22-26 46 0z" fill="${WS}"/>`];

let step=0,cur=0;
function lesson(i,s){cur=i;step=s;const l=LESSONS[i],last=s===3;
 $('v-lesson').innerHTML=`<div class="lesson"><svg viewBox="0 0 400 300" aria-hidden="true">${ART[i]}</svg><div><div class="dots"><span>第 ${i+1} 課　${l.t}</span></div><div class="dots" aria-label="第 ${s+1} 步，共 4 步">${[0,1,2,3].map(k=>`<i class="${k<=s?'on':''}"></i>`).join('')}</div>${last?
 `<h1 style="font-size:32px">${l.q}</h1><div class="opts" id="opts">${l.o.map((o,k)=>[o,k]).sort((a,b)=>(a[1]+i)%3-(b[1]+i)%3).map(([o,k])=>`<button type="button" data-k="${k}">${o}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`:
 `<h1>${l.p[s][0]}</h1><p>${l.p[s][1]}</p>`}<div class="acts">${last?'':`<button class="btn" id="nx" type="button">${s===2?'考考我':'下一步'}</button>`}${s?'<button class="plain" id="bk" type="button">上一步</button>':''}</div></div></div>`;
 if($('nx'))$('nx').onclick=()=>lesson(i,s+1);if($('bk'))$('bk').onclick=()=>lesson(i,s-1);
 if(last)$('opts').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.k!=='0'){b.classList.add('no');b.disabled=true;$('fb').innerHTML='<p>不是這個，再選一次。</p>';return}
  b.classList.add('ok');document.querySelectorAll('#opts button').forEach(x=>x.disabled=true);
  if(!done.includes(i)){done.push(i);mem.set('done',done)}
  $('fb').innerHTML=`<p><b>答對了。</b>${l.w}</p><p class="small">延伸：${l.see.map(id=>`<a href="#item-${id}">${ITEMS.find(x=>x[0]===id)[1]}</a>`).join('、')}</p><a class="btn" href="#home">看看月亮</a>`;};
}

const TONE={a:'全部',w:'白魔法',g:'灰色地帶',b:'黑魔法'},FR={w:1,g:.5,b:0};let tone='a',hall='';
const IC={amulet:'eye',divine:'ball',heal:'bowl',curse:'tablet',book:'book',path:'seal',people:'hat',thing:'cat',daily:'knot'};
function list(){const q=$('q').value.trim().toLowerCase(),land=!hall&&!q;
 $('halls').hidden=!land;$('sub').hidden=land;
 $('libT').textContent=land?'魔法典藏':q?'搜尋結果':hall==='fav'?'我的收藏':HALLS[hall][0];$('back').hidden=land;$('dice').hidden=!land;$('dice').parentNode.hidden=!!hall&&!q;$('favA').hidden=!land;$('favA').textContent=`我的收藏 ${Fav.all().length}`;
 if(land){$('halls').innerHTML=Object.entries(HALLS).map(([k,v])=>`<a href="#hall-${k}">${scene.icon(IC[k])}<span><b>${v[0]}</b><span>${v[1]}</span></span><i>${ITEMS.filter(x=>x[9]===k).length}</i></a>`).join('');return}
 const base=ITEMS.filter(x=>q?x.slice(0,8).join(' ').toLowerCase().includes(q):hall==='fav'?Fav.has(x[0]):x[9]===hall),n=k=>k==='a'?base.length:base.filter(x=>x[4]===k).length;
 if(!n(tone))tone='a';$('tone').hidden=base.length>0&&['w','g','b'].filter(n).length<2;
 $('tone').innerHTML=Object.entries(TONE).filter(([k])=>n(k)).map(([k,v])=>`<button type="button" data-k="${k}" aria-pressed="${k===tone}">${v} ${n(k)}</button>`).join('')||(q?'<p>找不到，換個關鍵字試試。</p>':'<p>還沒有收藏。點開任何一則，按「收藏」就會放進來。</p>');
 $('list').innerHTML=base.filter(x=>tone==='a'||x[4]===tone).map(x=>`<details name="it" id="d-${x[0]}"><summary><svg viewBox="-17 -17 34 34" role="img" aria-label="${TONE[x[4]]}">${orb(15,FR[x[4]])}<circle r="15" fill="none" stroke="var(--ink)" stroke-width="2"/></svg><b>${x[1]}</b></summary><p>${x[6]}</p><p class="now"><b>今天怎麼看</b>${x[7]}</p>${TO[x[0]]?`<p><a href="#learn-${TO[x[0]]}"><b style="display:inline;font-size:16px">看詳細教學</b></a></p>`:''}<p class="small">${x[3]}，${x[5]}<br>原名：${x[2]}<br>出處：${x[8]?`<a href="${SRC[x[8]][1]}">${SRC[x[8]][0]}</a>`:'待查證'}</p><button type="button" class="ghost fv" data-id="${x[0]}" aria-pressed="${Fav.has(x[0])}">${Fav.has(x[0])?'★ 已收藏':'☆ 收藏'}</button></details>`).join('');}
$('tone').onclick=e=>{const b=e.target.closest('button');if(b){tone=b.dataset.k;list()}};$('q').oninput=()=>{tone='a';list()};
$('list').onclick=e=>{const b=e.target.closest('.fv');if(b){const on=Fav.flip(b.dataset.id);b.setAttribute('aria-pressed',on);b.textContent=on?'★ 已收藏':'☆ 收藏'}};
$('back').onclick=()=>{$('q').value='';if(location.hash==='#library'){hall='';list()}};
$('dice').onclick=()=>{location.hash='item-'+ITEMS[Math.floor(Math.random()*ITEMS.length)][0]};

// 工坊
const TABS={tri:'護符三角',sig:'願望符印',hour:'行星時',luna:'今晚月相'};
function tab(k){if(!TABS[k])k='tri';mem.set('tab',k);for(const t in TABS)$('t-'+t).hidden=t!==k;$('tabs').innerHTML=Object.entries(TABS).map(([t,v])=>`<button type="button" data-k="${t}" aria-pressed="${t===k}">${v}</button>`).join('')}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)tab(b.dataset.k)};
function tri(){const c=[...$('tri').value.trim()];mem.set('tri',$('tri').value);$('triOut').innerHTML=c.map((_,i)=>`<div>${esc(c.slice(0,c.length-i).join(''))}</div>`).join('')||'先寫一個字詞'}
function sig(){mem.set('sig',$('sig').value);const u=[...new Set([...$('sig').value.toUpperCase()].filter(c=>/[\p{L}\p{N}]/u.test(c)))];
 $('sigKeep').textContent=u.length?'留下的字：'+u.join(' '):'';
 const pt=u.map((c,i)=>{const n=c.codePointAt(0),k=/[A-Z]/.test(c)?n-65:n%26,a=(k/26*360-90)*Math.PI/180,r=[130,88,48][i%3];return[r*Math.cos(a),r*Math.sin(a)]});
 if(pt.length<2){$('sigOut').textContent='至少寫兩個不同的字';return}
 const [a,b]=pt.slice(-2),d=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2,x=14*Math.cos(d),y=14*Math.sin(d);
 $('sigOut').innerHTML=`<svg viewBox="-170 -170 340 340" role="img" aria-label="由願望產生的符印"><g fill="none" stroke="var(--red)" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><circle r="156" stroke-width="4"/><path d="M${pt.map(p=>p.map(v=>v.toFixed(1))).join('L')}"/><circle cx="${pt[0][0]}" cy="${pt[0][1]}" r="10" fill="var(--panel)"/><path d="M${b[0]-x} ${b[1]-y}L${b[0]+x} ${b[1]+y}"/></g></svg>`}
const CITY={台北:[25.04,121.56],台中:[24.15,120.67],高雄:[22.63,120.3],花蓮:[23.98,121.6],澎湖:[23.57,119.58]};
$('city').innerHTML=Object.keys(CITY).map(c=>`<option>${c}</option>`).join('');
const rad=Math.PI/180,DAY=864e5,TZ=8*36e5;
function sun(day,[la,lo]){ // day＝台灣日期自 1970 起的天數；回傳 [日出, 日落] 毫秒
 const J=day-10957-lo/360,M=(357.5291+.98560028*J)*rad,L=M+(1.9148*Math.sin(M)+.02*Math.sin(2*M)+282.9372)*rad;
 const tr=10957.5+J+.0053*Math.sin(M)-.0069*Math.sin(2*L),sd=Math.sin(L)*Math.sin(23.44*rad),w=Math.acos((Math.sin(-.833*rad)-Math.sin(la*rad)*sd)/(Math.cos(la*rad)*Math.cos(Math.asin(sd))))/rad/360;
 return[(tr-w)*DAY,(tr+w)*DAY]}
const PL=['土星','木星','火星','太陽','金星','水星','月亮'],US=['約束、結束','擴展、好運','勇氣、競爭','成功、健康','愛情、美','學習、溝通','夢、直覺'],FIRST=[3,6,2,5,1,4,0];
function hours(){mem.set('city',$('city').value);const c=CITY[$('city').value],now=Date.now();let d=Math.floor((now+TZ)/DAY);if(now<sun(d,c)[0])d--;
 const [r,s]=sun(d,c),r2=sun(d+1,c)[0],st=FIRST[(d+4)%7],hm=t=>new Date(t+TZ).toISOString().slice(11,16);let h='';
 for(let i=0;i<24;i++){const n=i>11,a=n?s+(r2-s)/12*(i-12):r+(s-r)/12*i,b=a+(n?r2-s:s-r)/12,p=(st+i)%7,on=now>=a&&now<b;
  if(i%12===0)h+=`<h3>${n?'夜晚':'白天'}</h3>`;h+=`<div class="h${on?' now':''}"><b>${PL[p]}</b>${hm(a)} 起</div>`;if(on)$('hourNow').innerHTML=`現在是<b>${PL[p]}時</b>，到 ${hm(b)} 為止。傳統上對應：${US[p]}。`}
 $('hourOut').innerHTML=h}
function luna(){const age=((Date.now()-Date.UTC(2000,0,6,18,14))/DAY%29.530588+29.530588)%29.530588,p=age/29.530588,f=(1-Math.cos(2*Math.PI*p))/2;
 const n=['新月','眉月','上弦月','盈凸月','滿月','虧凸月','下弦月','殘月'][Math.round(p*8)%8];
 $('lunaTxt').innerHTML=`<b>${n}</b>，亮面約 ${Math.round(f*100)}%。${p<.5?'月亮正在變圓，傳統上適合開始一件事。':'月亮正在變缺，傳統上適合整理和放下。'}`;
 $('lunaOut').innerHTML=`<svg viewBox="-110 -110 220 220" role="img" aria-label="${n}">${orb(100,f,p>.5)}</svg>`}
for(const k of['tri','sig','city']){const v=mem.get(k);if(v!=null&&(k!=='city'||CITY[v]))$(k).value=v}
$('tri').oninput=tri;$('sig').oninput=sig;$('city').onchange=hours;
$('src').innerHTML=Object.values(SRC).map(([t,u])=>`<li><a href="${u}">${t}</a></li>`).join('');
$('reset').onclick=e=>{const b=e.target;if(b.dataset.a){done=[];mem.set('done',done);delete b.dataset.a;b.textContent='已清除';home()}else{b.dataset.a=1;b.textContent='再按一次就清除'}};

function route(){let h=location.hash.slice(1)||'home',v=h;const L=h.match(/^lesson-([1-8])$/),I=h.match(/^item-(.+)$/),H=h.match(/^hall-(.+)$/),it=I&&ITEMS.find(x=>x[0]===I[1]);
 if(L){v='lesson';lesson(L[1]-1,0)}else if(it||(H&&(HALLS[H[1]]||H[1]==='fav'))||h==='library'){v='library';tone='a';$('q').value='';hall=it?it[9]:H?H[1]:'';list()}else if(h==='class'||/^learn-/.test(h)){v='class';showClass(h.slice(6))}else if(/^play(-|$)/.test(h)){v='play';showPlay(h.slice(5))}else if(!NS.includes(h)||h==='lesson')v='home';
 if(v==='home')home();if(v==='workshop'){hours();luna()}
 for(const n of NS)$('v-'+n).hidden=n!==v;
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+(v==='lesson'?'home':v)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 scrollTo(0,0);const d=I&&$('d-'+I[1]);if(d){d.open=true;d.scrollIntoView({block:'center'})}}
{const b=document.querySelector('footer [data-cover]');b.setAttribute('aria-pressed',Cover.on);b.textContent='遮蔽裸體：'+(Cover.on?'開':'關')}
tab(mem.get('tab','tri'));tri();sig();addEventListener('hashchange',route);route();
}
