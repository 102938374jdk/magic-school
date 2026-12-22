// 教室畫面。由 app.js 的 route() 呼叫 showClass(id)
const showClass=(()=>{
const $=i=>document.getElementById(i),pick=a=>a[Math.floor(Math.random()*a.length)],box=$('v-class');
const btns=(id,o,cur)=>`<div class="seg" id="${id}" role="group">${Object.entries(o).map(([k,v])=>`<button type="button" data-k="${k}" aria-pressed="${k===cur}">${v}</button>`).join('')}</div>`;
const table=(h,rows)=>`<table><thead><tr>${h.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const fold=(t,h,o)=>`<details class="fold"${o?' open':''}><summary>${t}</summary>${h}</details>`;
const hex=(bits,mv=[])=>`<svg class="hex" viewBox="0 0 120 132" role="img" aria-label="卦象">${[...bits].map((b,i)=>{const y=112-i*20;return(b==='1'?`<path d="M10 ${y}h100"/>`:`<path d="M10 ${y}h42M68 ${y}h42"/>`)+(mv.includes(i)?`<circle cx="60" cy="${y}" r="5"/>`:'')}).join('')}</svg>`;
const SI={權杖:'<path d="M42 92L62 28M58 40q14-4 14-16-14 0-14 16M52 58q-14-2-16-14 14 0 16 14"/>',聖杯:'<path d="M30 34h40q0 32-20 32T30 34ZM50 66v20M36 88h28"/>',寶劍:'<path d="M50 24v56M50 24l-6 10M50 24l6 10M36 72h28M50 80v12"/>',錢幣:'<circle cx="50" cy="58" r="26"/><path d="M50 38l12 36-31-22h38L38 74z"/>'};
const MI=['<circle cx="70" cy="34" r="9"/><path d="M20 88h34l6-14M30 88l12-40 14 26"/>','<path d="M32 40q9-14 18 0t18 0-18 0-18 0M50 54v36M30 90h40"/>','<path d="M32 30v60M68 30v60M42 62a10 10 0 1 0 14-12 12 12 0 0 1-14 12"/>','<path d="M50 88V56M50 60q-20 0-20-24 20 0 20 24 0-24 20-24 0 24-20 24"/>','<path d="M28 44l10 14 12-22 12 22 10-14v32H28zM28 86h44"/>','<path d="M50 26v64M38 40h24M34 54h32M30 68h40"/>','<path d="M50 88Q14 62 32 42q12-8 18 8 6-16 18-8 18 20-18 46Z"/>','<path d="M28 42h44v26H28z"/><circle cx="36" cy="80" r="9"/><circle cx="64" cy="80" r="9"/>','<circle cx="50" cy="58" r="16"/><path d="M50 26v10M50 80v10M18 58h10M72 58h10M28 36l7 7M65 73l7 7M72 36l-7 7M35 73l-7 7"/>','<path d="M38 44h24v32H38zM50 26v18M34 82h32M50 54v12"/>','<circle cx="50" cy="58" r="28"/><circle cx="50" cy="58" r="8"/><path d="M50 30v56M22 58h56M30 38l40 40M70 38L30 78"/>','<path d="M50 28v58M26 40h48M26 40l-8 24h16zM74 40l-8 24h16zM36 88h28"/>','<path d="M28 28h44M50 28v30M50 58l-14-10M50 58l14-10"/><circle cx="50" cy="74" r="10"/>','<path d="M34 90L62 30M62 30q-34-6-38 26 14-18 34-16"/>','<path d="M28 34h16l-4 18h-8zM56 66h16l-4 18h-8zM42 48q16 2 16 18"/>','<path d="M34 34l6 16h20l6-16M36 50q-4 26 14 34 18-8 14-34M44 62h2M56 62h2"/>','<path d="M36 90V46h28v44M32 46h36M58 24L46 40h10L46 58"/>','<path d="M50 26l8 24 24 2-19 14 7 24-20-14-20 14 7-24-19-14 24-2z"/>','<path d="M58 28a28 28 0 1 0 14 44 24 24 0 0 1-14-44"/>','<circle cx="50" cy="58" r="14"/><path d="M50 24v14M50 78v14M16 58h14M70 58h14M26 34l10 10M64 72l10 10M74 34L64 44M36 72L26 82"/>','<path d="M24 50l36-14v28zM60 36l14-8v44l-14-8M38 60v24"/>','<ellipse cx="50" cy="58" rx="24" ry="32"/><path d="M50 44v28M40 54h20"/>'];
const card=(c,rev)=>`<svg viewBox="0 0 100 150" role="img" aria-label="${c.n}${rev?'逆位':'正位'}"><g ${rev?'transform="rotate(180 50 75)"':''}><rect x="2" y="2" width="96" height="146" rx="6" fill="#fffaf0" stroke="#1d0f08" stroke-width="3"/><rect x="9" y="9" width="82" height="102" fill="${c.s==='大牌'?'#f5c52f':'#ffe9ac'}"/><g fill="none" stroke="#9c0d15" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${c.s==='大牌'?MI[c.k]:SI[c.s]}</g><text x="50" y="135" text-anchor="middle" font-size="17" fill="#1d0f08">${c.n}</text></g></svg>`;

// 對照表
const REF={
tarot:()=>fold('大阿爾克那 22 張',table(['牌','正位','逆位'],MAJOR),1)+Object.entries(SUIT).map(([s,v])=>fold(`${s}（${v[0]}）`,table(['牌','正位','逆位'],TAROT.filter(c=>c.s===s).map(c=>[c.n,c.u,c.r])))).join(''),
iching:()=>`<label class="f" style="max-width:340px">找卦名<input id="yq" type="search" placeholder="例如：謙" autocomplete="off"></label><div id="yl"></div>`,
'b-yi':()=>REF.iching(),
jiao:()=>table(['結果','樣子','意思'],[['聖筊','一平一凸','同意'],['笑筊','兩個平面朝上','沒說清楚，再問一次'],['陰筊','兩個凸面朝上','不同意']]),
rune:()=>`<table class="ru">${table(['符文','名稱','本意','占卜常見義'],RUNE).slice(7)}`,
astro:()=>fold('十二星座',table(['星座','起始日','元素','關鍵字'],[...SIGN.slice(2),...SIGN.slice(0,2)].map(x=>[x[0],`${x[1]}/${x[2]}`,x[3],x[4]])),1)+fold('十顆星',table(['星','代表'],PLANET))+fold('十二宮',table(['宮位','生活領域'],HOUSE.map((h,i)=>[`第 ${i+1} 宮`,h]))),
palm:()=>`<svg class="hand" viewBox="0 0 560 440" role="img" aria-label="手掌主線位置圖"><path d="M190 420Q176 360 160 300L104 236q-14-22 4-32 16-6 30 12l34 40V92q0-20 18-20t18 20l4 92 6-130q2-20 20-20t18 20l2 130 16-116q4-18 20-16t16 20l-8 124 24-72q8-16 22-10t10 24q-10 60-26 116q-2 54-16 90l-6 76z" fill="#ffe3b8" stroke="#1d0f08" stroke-width="4" stroke-linejoin="round"/><g fill="none" stroke="#9c0d15" stroke-width="5" stroke-linecap="round"><path d="M334 244Q270 262 226 214"/><path d="M176 262Q250 262 316 306"/><path d="M178 268Q246 300 220 408"/><path d="M262 400L258 236" stroke-dasharray="9 9"/></g><g fill="none" stroke="var(--ink)" stroke-width="2"><path d="M334 244L410 214M316 306L410 300M224 380L90 380M262 392L410 386"/></g><g font-size="24" fill="var(--ink)"><text x="418" y="222">感情線</text><text x="418" y="308">智慧線</text><text x="82" y="388" text-anchor="end">生命線</text><text x="418" y="394">命運線</text></g></svg>`,
num:()=>table(['數字','常見說法'],Object.entries(LIFE)),
wand:()=>table(['器具','元素','塔羅花色','代表'],[['杖','火','權杖','意志'],['杯','水','聖杯','情感'],['短劍','風','寶劍','思考'],['五芒星盤','土','錢幣','身體、物質']]),
candle:()=>table(['顏色','常見用意'],[['白','淨化、萬用'],['紅','勇氣、熱情'],['粉紅','友情、溫柔'],['綠','成長、金錢'],['藍','平靜、療癒'],['黃','學習、溝通'],['黑','放下、阻擋']]),
scry:()=>table(['圖案','常見說法'],[['鳥','消息'],['船','旅行、改變'],['心','感情'],['樹','成長'],['山','目標或阻礙'],['圓圈','完成'],['鑰匙','新機會'],['蛇','要小心，也象徵蛻變']]),
square:()=>table(['行星','大小','每行總和'],[['土星','3×3',15],['木星','4×4',34],['火星','5×5',65],['太陽','6×6',111],['金星','7×7',175],['水星','8×8',260],['月亮','9×9',369]])};
const guaRow=(y,i)=>`<details class="fold" name="yi"><summary><span class="gz">${String.fromCodePoint(0x4DC0+i)}</span>${i+1}　${y[0]}<small>${y[2]}</small></summary><p><b>卦辭</b>　${y[3]}</p><ol class="yao">${y.slice(4).map(t=>`<li>${t}</li>`).join('')}</ol></details>`;
const yl=()=>{const q=$('yq').value.trim();$('yl').innerHTML=YI.map((y,i)=>!q||(y[0]+y[2]+(i+1)).includes(q)?guaRow(y,i):'').join('')||'<p>找不到這個卦。</p>'};

// 試一次
let toss=[];
const TOOL={
tarot(){$('try').innerHTML=`<div class="acts"><button class="btn" id="t1" type="button">抽一張</button><button class="btn" id="t3" type="button">抽三張</button></div><label class="ck"><input type="checkbox" id="rv" checked>包含逆位</label><div id="res" class="cards" aria-live="polite"></div>`;
 const go=n=>{const d=[...TAROT],o=[];for(let i=0;i<n;i++)o.push([d.splice(Math.floor(Math.random()*d.length),1)[0],$('rv').checked&&Math.random()<.5]);
  $('res').innerHTML=o.map(([c,r],i)=>`<div>${n>1?`<p class="small">${['情況','阻礙','建議'][i]}</p>`:''}${card(c,r)}<b>${c.n}，${r?'逆位':'正位'}</b><p>${r?c.r:c.u}</p></div>`).join('')};
 $('t1').onclick=()=>go(1);$('t3').onclick=()=>go(3);go(1)},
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
 const half=(flat,x,r)=>`<g transform="translate(${x} 80) rotate(${r})"><path d="M-62 -10Q0 -74 62 -10Q74 14 48 16Q0 -14 -48 16Q-74 14 -62 -10Z" fill="${flat?'#ffb08a':'#9c0d15'}" stroke="#1d0f08" stroke-width="4"/>${flat?'':'<path d="M-46 -14Q0 -54 46 -14" stroke="#e8564e" stroke-width="6" fill="none" stroke-linecap="round"/>'}</g>`;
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

function land(){box.innerHTML=`<h1>魔法教室</h1>${Object.entries(GROUPS).map(([g,n])=>`<h2>${n}</h2><div class="rooms">${TEACH.filter(t=>t.g===g).map(t=>`<a href="#learn-${t.id}"><i>${t.c}</i><span><b>${t.n}</b><span>${t.d}</span></span></a>`).join('')}</div>`).join('')}`}
function show(t,tab){const tabs={how:'步驟'};if(REF[t.id])tabs.ref='對照表';if(TOOL[t.tool])tabs.try='試一次';
 box.innerHTML=`<a class="small backl" href="#class">‹ 回到教室</a><h1>${t.n}</h1>${Object.keys(tabs).length>1?btns('ct',tabs,tab):''}<div class="pane">${tab==='how'?`<p><b>準備</b>　${t.kit}</p><ol class="steps">${t.st.map(s=>`<li><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol><h2>先知道這些</h2><ul>${t.tip.map(x=>`<li>${x}</li>`).join('')}</ul><p class="small">延伸閱讀：${t.src.map(s=>`<a href="${s[1]}">${s[0]}</a>`).join('、')}</p>`:tab==='ref'?REF[t.id]():'<div id="try"></div>'}</div>`;
 if($('ct'))$('ct').onclick=e=>{const b=e.target.closest('button');if(b)show(t,b.dataset.k)};
 if($('yq')){$('yq').oninput=yl;yl()}if(tab==='try')TOOL[t.tool]()}
return id=>{const t=TEACH.find(x=>x.id===id);t?show(t,'how'):land()}})();
