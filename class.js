// 教室畫面。由 app.js 的 route() 呼叫 showClass(id)
// 遮蔽裸體：六張牌有加了衣服的版本（cards/NNc.webp），預設遮蔽；按鈕帶 data-cover，全站共用
const Cover={ids:[6,15,17,19,20,21],on:(()=>{try{return localStorage.getItem('magic-cover')!=='false'}catch{return true}})(),
 src(k){return`cards/${String(k).padStart(2,'0')}${this.on&&this.ids.includes(k)?'c':''}.webp`},
 btn(){return`<button type="button" class="cv" data-cover aria-pressed="${this.on}">遮蔽裸體：${this.on?'開':'關'}</button>`},
 flip(){this.on=!this.on;try{localStorage.setItem('magic-cover',this.on)}catch{}document.querySelectorAll('img[data-k]').forEach(i=>i.src=this.src(+i.dataset.k));document.querySelectorAll('[data-cover]').forEach(b=>{b.setAttribute('aria-pressed',this.on);b.textContent='遮蔽裸體：'+(this.on?'開':'關')})}};
document.addEventListener('click',e=>{if(e.target.closest('[data-cover]'))Cover.flip()});
const showClass=(()=>{
const $=i=>document.getElementById(i),pick=a=>a[Math.floor(Math.random()*a.length)],box=$('v-class');
const btns=(id,o,cur)=>`<div class="seg" id="${id}" role="group">${Object.entries(o).map(([k,v])=>`<button type="button" data-k="${k}" aria-pressed="${k===cur}">${v}</button>`).join('')}</div>`;
const hex=(bits,mv=[])=>`<svg class="hex" viewBox="0 0 120 132" role="img" aria-label="卦象">${[...bits].map((b,i)=>{const y=112-i*20;return(b==='1'?`<path d="M10 ${y}h100"/>`:`<path d="M10 ${y}h42M68 ${y}h42"/>`)+(mv.includes(i)?`<circle cx="60" cy="${y}" r="5"/>`:'')}).join('')}</svg>`;
// 牌面：cards/00–77.webp，順序同 TAROT（1909 年 Rider–Waite–Smith 原版掃描，公有領域）。deal：從牌背翻開
const card=(c,rev,deal)=>`<span class="tc${rev?' rev':''}${deal?' deal':''}">${deal?`<span class="tb">${scene.back()}</span>`:''}<img src="${Cover.src(TAROT.indexOf(c))}"${Cover.ids.includes(TAROT.indexOf(c))?` data-k="${TAROT.indexOf(c)}"`:''} alt="${c.n}牌面${rev?'，逆位':''}" width="384" height="672"${deal?'':' loading="lazy"'} decoding="async"></span>`;

// 圖鑑：分組 → [小圖, 名稱, 點開的內容]
const gl=x=>`<span class="glyph">${x}\uFE0E</span>`,ic=k=>scene.icon(k),Zs='♒♓♈♉♊♋♌♍♎♏♐♑',Ps='☉☽☿♀♂♃♄♅♆♇';
const REF={
tarot:()=>Object.fromEntries(['大牌',...Object.keys(SUIT)].map(s=>[s,TAROT.filter(c=>c.s===s).map(c=>[card(c),c.n,`<p><b>正位</b>　${c.u}</p><p><b>逆位</b>　${c.r}</p>`,1])])),
iching:()=>({'64 卦':YI.map((y,i)=>[hex(y[1]),y[0],`<p>${y[2]}</p><p class="cls">${y[3]}</p><details><summary>六條爻辭</summary><ol class="yao">${y.slice(4).map(t=>`<li>${t}</li>`).join('')}</ol></details>`])}),
'b-yi':()=>REF.iching(),
jiao:()=>({筊杯:[[ic('js'),'聖筊','<p>一平一凸：同意</p>'],[ic('jx'),'笑筊','<p>兩個平面：沒說清楚，再問一次</p>'],[ic('jy'),'陰筊','<p>兩個凸面：不同意</p>']]}),
rune:()=>({符文:RUNE.map(r=>[`<span class="stone">${r[0]}</span>`,r[2],`<p>${r[3]}</p><p class="small">${r[1]}</p>`])}),
astro:()=>({星座:[2,3,4,5,6,7,8,9,10,11,0,1].map(i=>{const x=SIGN[i];return[gl([...Zs][i]),x[0],`<p>${x[3]}象，${x[4]}</p><p class="small">${x[1]} 月 ${x[2]} 日起</p>`]}),行星:PLANET.map((x,i)=>[gl([...Ps][i]),x[0],`<p>${x[1]}</p>`]),宮位:HOUSE.map((h,i)=>[`<span class="glyph">${i+1}</span>`,h.split('、')[0],`<p>第 ${i+1} 宮：${h}</p>`])}),
palm:()=>({掌紋:[['palm1','感情線','怎麼表達感情'],['palm2','智慧線','怎麼想事情'],['palm3','生命線','活力，不是壽命'],['palm4','命運線','人生方向，不是人人都有'],['palm5','掌丘','手指下鼓起的地方']].map(x=>[ic(x[0]),x[1],`<p>${x[2]}</p>`])}),
num:()=>({數字:Object.entries(LIFE).map(([k,v])=>[`<span class="glyph">${k}</span>`,v.split('、')[0].split('（')[0],`<p>${v}</p>`])}),
wand:()=>({器具:[['wand','魔杖','火，意志，對應權杖'],['cup','聖杯','水，情感，對應聖杯'],['sword','短劍','風，思考，對應寶劍'],['disc','五芒星盤','土，身體與物質，對應錢幣']].map(x=>[ic(x[0]),x[1],`<p>${x[2]}</p>`])}),
candle:()=>({顏色:[['#fffaf0','白','淨化、萬用'],['#b3161c','紅','勇氣、熱情'],['#f2a0a8','粉紅','友情、溫柔'],['#5d8a3a','綠','成長、金錢'],['#3f7f95','藍','平靜、療癒'],['#f5c52f','黃','學習、溝通'],['#1d0f08','黑','放下、阻擋']].map(x=>[`<span class="dot" style="--c:${x[0]}"></span>`,x[1],`<p>${x[2]}</p>`])}),
scry:()=>({圖案:[['bird','鳥','消息'],['ship','船','旅行、改變'],['heart','心','感情'],['tree','樹','成長'],['mount','山','目標或阻礙'],['ring','圓圈','完成'],['key','鑰匙','新機會'],['snake','蛇','要小心，也象徵蛻變']].map(x=>[ic(x[0]),x[1],`<p>${x[2]}</p>`])})};
let rg='',ri=0;
function ref(t){const d=REF[t.id](),ks=Object.keys(d);if(!d[rg]){rg=ks[0];ri=0}const x=d[rg][ri];
 $('ref').innerHTML=(ks.length>1?btns('rg',Object.fromEntries(ks.map(k=>[k,k])),rg):'')+`<div class="now1${x[3]?' big':''}" id="now" aria-live="polite"></div><div class="album${x[3]?' tall':''}">${d[rg].map((x,i)=>`<button type="button" data-i="${i}">${x[0]}<span>${x[1]}</span></button>`).join('')}</div>`;
 const sel=i=>{ri=i;const x=d[rg][i];$('now').innerHTML=`<div>${x[0]}</div><div><h2>${x[1]}</h2>${x[2]}</div>`;$('ref').querySelectorAll('.album button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))};sel(ri);
 if($('rg'))$('rg').onclick=e=>{const b=e.target.closest('button');if(b){rg=b.dataset.k;ri=0;ref(t)}};
 $('ref').querySelector('.album').onclick=e=>{const b=e.target.closest('button');if(b){sel(+b.dataset.i);if($('now').getBoundingClientRect().top<0)$('now').scrollIntoView({block:'start'})}}}

// 試一次
let toss=[];
const TOOL={
tarot(){$('try').innerHTML=`<div class="acts"><button class="btn" id="t1" type="button">抽一張</button><button class="btn" id="t3" type="button">抽三張</button><button class="btn" id="t5" type="button">抽五張</button></div><label class="ck"><input type="checkbox" id="rv" checked>包含逆位</label><div id="res" class="cards" aria-live="polite"></div>`;
 const go=n=>{const d=[...TAROT],o=[];for(let i=0;i<n;i++)o.push([d.splice(Math.floor(Math.random()*d.length),1)[0],$('rv').checked&&Math.random()<.5]);
  $('res').innerHTML=o.map(([c,r],i)=>`<div>${n>1?`<p class="small">${(n>3?['現在','阻礙','過去','接下來','建議']:['情況','阻礙','建議'])[i]}</p>`:''}${card(c,r,1).replace('class="tc','style="animation-delay:'+i*.18+'s" class="tc')}<b>${c.n}，${r?'逆位':'正位'}</b><p>${r?c.r:c.u}</p></div>`).join('')+'<p class="keep"><button class="ghost" id="tk" type="button">記進日記</button></p>';
  $('tk').onclick=e=>{const b=e.currentTarget;b.disabled=true;b.textContent=Diary.add(n>1?{t:`塔羅${n>3?'五':'三'}張`,n:o.map(([c,r])=>c.n+(r?'逆位':'')).join('、')}:{t:'塔羅抽牌',c:TAROT.indexOf(o[0][0]),r:o[0][1]})?'已記進日記':'這個瀏覽器不能存檔'}};
 $('t1').onclick=()=>go(1);$('t3').onclick=()=>go(3);$('t5').onclick=()=>go(5);go(1)},
iching(){toss=[];const draw=()=>{const n=toss.length,NM={6:'老陰，會變',7:'少陽',8:'少陰',9:'老陽，會變'};
 let h=`<p>先想好一個問題，擲六次。由下往上排。</p><div class="acts"><button class="btn" id="yt" type="button">${n<6?`擲第 ${n+1} 次`:'重新開始'}</button></div>`;
 if(n){const bits=toss.map(t=>t%2?'1':'0').join(''),mv=toss.map((t,i)=>t===6||t===9?i:-1).filter(i=>i>=0);
  h+=`<div class="gua"><div>${hex(bits,mv)}</div><p>第 ${n} 次：${toss[n-1]}，${NM[toss[n-1]]}</p></div>`;
  if(n===6){const b2=toss.map(t=>t===6||t===7?'1':'0').join(''),A=YI.find(y=>y[1]===bits),B=YI.find(y=>y[1]===b2),k=mv.length,st=[0,1,2,3,4,5].filter(i=>!mv.includes(i));let rd;
   if(!k)rd=[['本卦卦辭',A[3]]];else if(k===1)rd=[['變爻',A[4+mv[0]]]];else if(k===2)rd=[['主要看上面這條',A[4+mv[1]]],['也參考',A[4+mv[0]]]];else if(k===3)rd=[['本卦卦辭',A[3]],['之卦卦辭',B[3]]];
   else if(k===4)rd=[['主要看之卦下面這條',B[4+st[0]]],['也參考',B[4+st[1]]]];else if(k===5)rd=[['之卦不變的爻',B[4+st[0]]]];else rd=A[10]?[['六爻全變',A[10]]]:[['之卦卦辭',B[3]]];
   h=h.replace(/<div class="gua">[\s\S]*$/,'')+`<div class="gua two"><div>${hex(bits,mv)}<b>本卦　${A[0]}</b><p>${A[2]}</p></div>${k?`<div>${hex(b2)}<b>之卦　${B[0]}</b><p>${B[2]}</p></div>`:''}</div><h3>這次該讀的句子</h3>${rd.map(r=>`<p><b>${r[0]}</b><br><span class="cls">${r[1]}</span></p>`).join('')}<p class="small">共 ${k} 個變爻，圓點標示的就是。卦名下的白話是本站整理。</p>`}}
 $('try').innerHTML=h;$('yt').onclick=()=>{if(toss.length>5)toss=[];else toss.push([0,0,0].reduce(s=>s+(Math.random()<.5?2:3),0));draw();$('yt').focus()}};draw()},
jiao(){let run=0;$('try').innerHTML=`<p>想一個是非題，再擲。</p><div class="acts"><button class="btn" id="jb" type="button">擲筊</button></div><div id="res" aria-live="polite"></div>`;
 const half=(flat,x,r)=>`<ellipse cx="${x}" cy="112" rx="66" ry="12" fill="url(#mSh)"/><g transform="translate(${x} 80) rotate(${r})"><path d="M-62 -10Q0 -74 62 -10Q74 14 48 16Q0 -14 -48 16Q-74 14 -62 -10Z" fill="url(#m${flat?'Flat':'Red'})" stroke="#2c160b" stroke-width="2.5" stroke-linejoin="round"/>${flat?'<path d="M-40 4Q0 -30 40 4" stroke="#d98a62" stroke-width="2" fill="none" stroke-linecap="round"/>':'<path d="M-46 -14Q0 -54 46 -14" stroke="#fff" stroke-opacity=".45" stroke-width="7" fill="none" stroke-linecap="round"/>'}</g>`;
 $('jb').onclick=()=>{const a=Math.random()<.5,b=Math.random()<.5,R=a!==b?['聖筊','同意']:a?['笑筊','沒說清楚，再問一次']:['陰筊','不同意'];run=a!==b?run+1:0;
  $('res').innerHTML=`<svg viewBox="0 0 320 160" style="max-width:360px" aria-hidden="true">${half(a,84,Math.random()*60-30)}${half(b,236,Math.random()*60-30)}</svg><h3>${R[0]}：${R[1]}</h3><p>${run>=3?'連續三次聖筊，求籤時就算確認了。':run?`連續聖筊 ${run} 次`:'連續聖筊重新計算'}</p>`};$('jb').click()},
rune(){$('try').innerHTML=`<div class="acts"><button class="btn" id="r1" type="button">抽一顆</button><button class="btn" id="r3" type="button">抽三顆</button></div><div id="res" class="cards" aria-live="polite"></div>`;
 const go=n=>{const d=[...RUNE],o=[];for(let i=0;i<n;i++)o.push(d.splice(Math.floor(Math.random()*d.length),1)[0]);$('res').innerHTML=o.map((r,i)=>`<div>${n>1?`<p class="small">${['情況','行動','可能的結果'][i]}</p>`:''}<div class="stone">${r[0]}</div><b>${r[1]}，${r[2]}</b><p>${r[3]}</p></div>`).join('')};$('r1').onclick=()=>go(1);$('r3').onclick=()=>go(3);go(3)},
astro(){$('try').innerHTML=`<div class="pair"><label class="f">月<select id="am">${HOUSE.map((_,i)=>`<option>${i+1}</option>`).join('')}</select></label><label class="f">日<select id="ad"></select></label></div><div id="res" aria-live="polite"></div>`;
 const days=()=>{const o=$('ad').value||1,n=new Date(2024,+$('am').value,0).getDate();$('ad').innerHTML=Array.from({length:n},(_,i)=>`<option>${i+1}</option>`).join('');$('ad').value=Math.min(o,n);go()};
 const go=()=>{const m=+$('am').value,d=+$('ad').value,s=[...SIGN].reverse().find(x=>m>x[1]||(m===x[1]&&d>=x[2]))||SIGN[11],k=SIGN.findIndex(x=>x[1]===m&&Math.abs(x[2]-d)<2);$('res').innerHTML=`<h3>太陽${s[0]}座</h3><p>${s[3]}象，常見關鍵字：${s[4]}。</p>${k>=0?'<p class="small">你在交界日，每年換座時刻不同，要用出生年份和時間查星盤才準。</p>':''}`};
 $('am').onchange=days;$('ad').onchange=go;days()},
num(){$('try').innerHTML=`<label class="f" style="max-width:340px">西元生日，8 個數字<input id="nb" inputmode="numeric" maxlength="8" value="20100517" autocomplete="off"></label><div id="res" aria-live="polite"></div>`;
 const go=()=>{const v=$('nb').value;if(!/^\d{8}$/.test(v)){$('res').innerHTML='<p>請輸入 8 個數字，例如 20100517。</p>';return}
  let s=[...v].map(Number),out=[],t=0;for(;;){t=s.reduce((a,b)=>a+b,0);out.push(`${s.join('＋')}＝${t}`);if(t<10||t===11||t===22||t===33)break;s=[...String(t)].map(Number)}
  $('res').innerHTML=out.map(x=>`<p>${x}</p>`).join('')+(LIFE[t]?`<h3>生命靈數 ${t}</h3><p>${LIFE[t]}</p>`:'<p>請檢查生日。</p>')};$('nb').oninput=go;go()},
square(){let k='土星';const go=()=>{const a=SQ[k],n=a.length,sum=n*(n*n+1)/2;$('try').innerHTML=btns('sq',Object.fromEntries(Object.keys(SQ).map(x=>[x,x])),k)+`<div class="sqr" style="grid-template-columns:repeat(${n},1fr)">${a.flatMap((r,i)=>r.map((v,j)=>`<button type="button" data-i="${i}" data-j="${j}">${v}</button>`)).join('')}</div><p id="res" aria-live="polite">點一格，看那一列加起來是多少。每行都是 ${sum}。</p>`;
 $('sq').onclick=e=>{const b=e.target.closest('button');if(b){k=b.dataset.k;go()}};
 $('try').querySelector('.sqr').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;$('try').querySelectorAll('.sqr button').forEach(x=>x.classList.toggle('on',+x.dataset.i===i));$('res').textContent=a[i].join('＋')+'＝'+a[i].reduce((x,y)=>x+y,0)}};go()}};

function land(){box.innerHTML=`<h1>想學哪一個？</h1>${Object.entries(GROUPS).map(([g,n])=>`<h2>${n}</h2><div class="rooms">${TEACH.filter(t=>t.g===g).map(t=>`<a href="#learn-${t.id}">${scene.icon(COVER[t.id])}<b>${t.n.replace('怎麼讀','')}</b></a>`).join('')}</div>`).join('')}`}
let st=0;
function slide(t){const n=t.st.length,end=st===n,[pic,line]=end?["ask mag",'']:PIC[t.id].split(';')[st].split('|');
 $('pane').innerHTML=`<div class="slide">${scene(pic,end?'':t.st[st][0])}<div><div class="bar" aria-label="第 ${st+1} 頁，共 ${n+1} 頁">${Array.from({length:n+1},(_,i)=>`<i class="${i<=st?'on':''}"></i>`).join('')}</div>${end?
 `<h2>最後提醒</h2><ul class="tips">${t.tip.map(x=>`<li>${x}</li>`).join('')}</ul><details><summary>延伸閱讀</summary><p>${t.src.map(s=>`<a href="${s[1]}">${s[0]}</a>`).join('<br>')}</p></details>`:
 `<h2>${t.st[st][0]}</h2><p class="line">${line}</p><details><summary>多說一點</summary><p>${t.st[st][1]}</p>${st?'':`<p>準備：${t.kit}</p>`}</details>`}
 <div class="acts">${st?'<button type="button" class="ghost" id="sb">上一步</button>':''}${end?(TOOL[t.tool]?'<button type="button" class="btn" id="sn">試一次</button>':'<a class="btn" href="#class">學下一個</a>'):'<button type="button" class="btn" id="sn">下一步</button>'}</div></div></div>`;
 if($('sb'))$('sb').onclick=()=>{st--;slide(t)};if($('sn'))$('sn').onclick=()=>{if(end)show(t,'try');else{st++;slide(t);$('sn')?.focus({preventScroll:true})}}}
function show(t,tab){const tabs={how:'學'};if(TOOL[t.tool])tabs.try='試一次';if(REF[t.id])tabs.ref='圖鑑';
 box.innerHTML=`<div class="top"><a href="#class" aria-label="回到教室">‹ 教室</a><h1>${t.n}</h1>${Object.keys(tabs).length>1?btns('ct',tabs,tab):''}</div>${t.id==='tarot'&&tab!=='how'?`<div class="cvr">${Cover.btn()}</div>`:''}<div class="pane" id="pane">${tab==='ref'?'<div id="ref"></div>':tab==='try'?'<div id="try"></div>':''}</div>`;
 if($('ct'))$('ct').onclick=e=>{const b=e.target.closest('button');if(b)show(t,b.dataset.k)};
 if(tab==='how')slide(t);else if(tab==='ref')ref(t);else TOOL[t.tool]()}
return Object.assign(id=>{const t=TEACH.find(x=>x.id===id);st=0;rg='';ri=0;t?show(t,'how'):land()},{card,hex,gl,Zs})})();
