// 練習區。由 app.js 的 route() 呼叫 showPlay(id)；日記與收藏也放這裡。資料存 localStorage：magic-play、magic-diary、magic-fav
const Store={get(k,d){try{return JSON.parse(localStorage.getItem('magic-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('magic-'+k,JSON.stringify(v));return true}catch{return false}}};
const today=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const Fav={all:()=>Store.get('fav',[]),has:id=>Fav.all().includes(id),flip(id){const a=Fav.all(),i=a.indexOf(id);i<0?a.push(id):a.splice(i,1);Store.set('fav',a);return i<0}};
// 日記一則：{i:編號, d:日期, t:標題, c:塔羅編號或 null, r:逆位, n:心得, v:null 未回顧／1 說中／0 沒中}
const Diary={all:()=>Store.get('diary',[]),add(o){const a=Diary.all();a.unshift({i:Date.now(),d:today(),c:null,r:false,n:'',v:null,...o});return Store.set('diary',a)}};
const showPlay=(()=>{
const box=document.getElementById('v-play'),$=i=>document.getElementById(i),{card,hex,gl,Zs}=showClass;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),rnd=n=>Math.floor(Math.random()*n);
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const P=()=>({best:{},pair:{},sort:0,rune:0,days:[],...Store.get('play',{})}),save=f=>{const p=P();f(p);Store.set('play',p)};
const seg=(id,o,cur)=>`<div class="seg" id="${id}" role="group" aria-label="選擇主題">${Object.entries(o).map(([k,v])=>`<button type="button" data-k="${k}" aria-pressed="${k===cur}">${v}</button>`).join('')}</div>`;
const onSeg=(id,f)=>$(id).onclick=e=>{const b=e.target.closest('button');if(b)f(b.dataset.k)};
const stone=c=>`<span class="stone">${c}</span>`;
const bar=(n,all)=>`<div class="bar" aria-label="第 ${n+1} 題，共 ${all} 題">${Array.from({length:all},(_,i)=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div>`;
let run=0; // 換頁就加一，讓上一頁的計時器失效

// 今日一牌：每台裝置每天固定一張
const G={};
G.day=pane=>{const t=today();let s=Store.get('seed');if(!s){s=1+rnd(1e9);Store.set('seed',s)}
 let h=s;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;h=(h^h>>>15)>>>0;const k=h%78,c=TAROT[k];
 const open=deal=>{const kept=Diary.all().some(x=>x.d===t&&x.t==='今日一牌');
  pane.innerHTML=`<div class="daily"><div>${card(c,false,deal)}</div><div><h2>${c.n}</h2><p class="line">${c.u}</p>${kept?'<p>今天已經記進日記了。</p><a class="btn" href="#play-diary">看日記</a>':'<label class="f">今天想提醒自己什麼？<textarea id="dn" rows="3" maxlength="300"></textarea></label><div class="acts"><button class="btn" id="dk" type="button">記進日記</button></div>'}</div></div>`;
  if($('dk'))$('dk').onclick=()=>{if(Diary.add({t:'今日一牌',c:k,n:$('dn').value.trim()}))open();else $('dk').textContent='這個瀏覽器不能存檔'}};
 if(P().days.includes(t))return open();
 pane.innerHTML=`<div class="daily"><div><span class="tc bk">${scene.back()}</span></div><div><h2>今天的牌還沒翻開</h2><p>每天一張，明天會換。</p><button class="btn" id="df" type="button">翻開</button></div></div>`;
 $('df').onclick=()=>{save(p=>p.days.push(t));open(1)}};

// 猜猜看：[圖, 答案, 答對後顯示, 題目]
const tq='這張牌在說什麼？',BANK={
 大牌:()=>TAROT.slice(0,22).map(c=>[card(c),c.u,c.n,tq]),小牌:()=>TAROT.slice(22).map(c=>[card(c),c.u,c.n,tq]),
 符文:()=>RUNE.map(r=>[stone(r[0]),r[3],`${r[1]}，${r[2]}`,'這顆符文代表什麼？']),
 星座:()=>SIGN.map((s,i)=>[gl([...Zs][i]),s[0]+'座',`${s[3]}象，${s[4]}`,'這是哪個星座？']),
 易經:()=>YI.map(y=>[hex(y[1]),y[0]+'卦',y[2],'這是哪一卦？'])};
let topic='綜合';
G.quiz=pane=>{const N=10;let n=0,ok=0,Q;
 const make=()=>{const ks=Object.keys(BANK),used=new Set();Q=Array.from({length:N},(_,i)=>{const k=topic==='綜合'?ks[i%ks.length]:topic,b=BANK[k]();let x;do x=b[rnd(b.length)];while(used.has(x[0]));used.add(x[0]);
   const o=new Set([x[1]]);while(o.size<4)o.add(b[rnd(b.length)][1]);return{x,o:mix(o)}});if(topic==='綜合')Q=mix(Q)};
 const draw=()=>{const head=seg('qt',Object.fromEntries(['綜合',...Object.keys(BANK)].map(k=>[k,k])),topic);
  if(n===N){const old=P().best[topic]||0;save(p=>p.best[topic]=Math.max(old,ok));pane.innerHTML=head+`<div class="end"><h2>答對 ${ok} / ${N} 題</h2><p>${ok===N?'全對！':ok>=7?'很不錯，再一次就全對。':'到教室的圖鑑看一看，再來一次。'}最佳紀錄 ${Math.max(old,ok)} 題。</p><button class="btn" id="ag" type="button">再玩一次</button></div>`;$('ag').onclick=()=>G.quiz(pane)}
  else{const{x,o}=Q[n];pane.innerHTML=head+`<div class="ask"><div class="show">${x[0]}</div><div>${bar(n,N)}<h2>${x[3]}</h2><div class="opts" id="op">${o.map((t,i)=>`<button type="button" data-i="${i}">${t}</button>`).join('')}</div><div id="fb" aria-live="polite"></div></div></div>`;
   $('op').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const hit=o[b.dataset.i]===x[1];ok+=hit;
    [...$('op').children].forEach((y,i)=>{y.disabled=true;if(o[i]===x[1])y.classList.add('ok')});if(!hit)b.classList.add('no');
    $('fb').innerHTML=`<p><b>${hit?'答對了。':'差一點。'}</b>${x[2]}</p><button class="btn" id="nq" type="button">${n===N-1?'看成績':'下一題'}</button>`;$('nq').onclick=()=>{n++;draw()};$('nq').focus({preventScroll:true})}}
  onSeg('qt',k=>{topic=k;G.quiz(pane)})};make();draw()};

// 翻牌配對：左為圖、右為字
const PAIR={塔羅:()=>TAROT.slice(0,22).map(c=>[card(c),c.n,c.n+'牌面']),符文:()=>RUNE.filter(r=>r[2]!=='意義不明').map(r=>[stone(r[0]),r[2].split(/[（、]/)[0],r[1]+'符文']),星座:()=>SIGN.map((s,i)=>[gl([...Zs][i]),s[0]+'座',s[0]+'座符號'])};let pt='塔羅';
G.pair=pane=>{const me=++run,D=mix(mix(PAIR[pt]()).slice(0,6).flatMap((x,i)=>[{i,h:x[0],l:x[2]},{i,h:`<b>${x[1]}</b>`,l:x[1]}])),old=P().pair[pt];let up=[],got=0,n=0,lock=false;
 pane.innerHTML=seg('pt',Object.fromEntries(Object.keys(PAIR).map(k=>[k,k])),pt)+`<p id="pm" aria-live="polite">把圖和名字配成一對。${old?`最佳紀錄 ${old} 次。`:''}</p><div class="mem">${D.map((_,i)=>`<button type="button" data-i="${i}" aria-label="第 ${i+1} 張，蓋著">${scene.back()}</button>`).join('')}</div><div id="pe"></div>`;
 onSeg('pt',k=>{pt=k;G.pair(pane)});const M=pane.querySelector('.mem'),B=[...M.children];
 const face=(i,on)=>{B[i].innerHTML=on?`<span class="fc">${D[i].h}</span>`:scene.back();B[i].classList.toggle('up',on);B[i].setAttribute('aria-label',on?D[i].l:`第 ${i+1} 張，蓋著`)};
 M.onclick=e=>{const b=e.target.closest('button');if(!b||lock)return;const i=+b.dataset.i;if(b.classList.contains('up'))return;face(i,true);up.push(i);if(up.length<2)return;
  n++;const[a,c]=up;up=[];if(D[a].i===D[c].i){B[a].classList.add('hit');B[c].classList.add('hit');got++;$('pm').textContent=`配對 ${got} / 6，翻了 ${n} 次`;
   if(got===6){save(p=>p.pair[pt]=Math.min(p.pair[pt]||999,n));$('pe').innerHTML=`<div class="end"><h2>全部配對成功</h2><p>翻了 ${n} 次，最佳紀錄 ${P().pair[pt]} 次。</p><button class="btn" id="ag" type="button">再玩一次</button></div>`;$('ag').onclick=()=>G.pair(pane)}}
  else{lock=true;$('pm').textContent=`配對 ${got} / 6，翻了 ${n} 次`;setTimeout(()=>{if(me!==run)return;face(a,false);face(c,false);lock=false},1000)}}};

// 黑白分類
G.sort=pane=>{const N=10,T={w:'白魔法',g:'灰色地帶',b:'黑魔法'},Q=mix(['w','w','w','b','b','b','g','g','g','wgb'[rnd(3)]].map((k,i,a)=>[k,a.slice(0,i).filter(x=>x===k).length]).map((()=>{const d={};for(const k in T)d[k]=mix(ITEMS.filter(x=>x[4]===k));return([k,i])=>d[k][i]})()));let n=0,ok=0;
 const draw=()=>{if(n===N){save(p=>p.sort=Math.max(p.sort,ok));pane.innerHTML=`<div class="end"><h2>分對 ${ok} / ${N} 則</h2><p>很多法術同時能救人也能害人，灰色地帶本來就難分。</p><button class="btn" id="ag" type="button">再玩一次</button></div>`;$('ag').onclick=()=>G.sort(pane);return}
  const x=Q[n];pane.innerHTML=`<div class="one">${bar(n,N)}<h2>${x[1]}</h2><p class="line">${x[6]}</p><div class="opts three" id="op">${Object.entries(T).map(([k,v])=>`<button type="button" data-k="${k}">${v}</button>`).join('')}</div><div id="fb" aria-live="polite"></div></div>`;
  $('op').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const hit=b.dataset.k===x[4];ok+=hit;[...$('op').children].forEach(y=>{y.disabled=true;if(y.dataset.k===x[4])y.classList.add('ok')});if(!hit)b.classList.add('no');
   $('fb').innerHTML=`<p><b>${hit?'分對了。':`本站歸在${T[x[4]]}。`}</b>${x[7]}</p><button class="btn" id="nq" type="button">${n===N-1?'看成績':'下一則'}</button>`;$('nq').onclick=()=>{n++;draw()};$('nq').focus({preventScroll:true})}};draw()};

// 符文寫名字：古弗薩克 24 字母的近似對音
const FU={TH:'ᚦ',NG:'ᛜ',A:'ᚨ',B:'ᛒ',C:'ᚲ',D:'ᛞ',E:'ᛖ',F:'ᚠ',G:'ᚷ',H:'ᚺ',I:'ᛁ',J:'ᛃ',K:'ᚲ',L:'ᛚ',M:'ᛗ',N:'ᚾ',O:'ᛟ',P:'ᛈ',Q:'ᚲ',R:'ᚱ',S:'ᛊ',T:'ᛏ',U:'ᚢ',V:'ᚹ',W:'ᚹ',X:'ᚲᛊ',Y:'ᛃ',Z:'ᛉ'};
G.write=pane=>{pane.innerHTML=`<label class="f" style="max-width:420px">用英文字母寫名字<input id="wn" maxlength="20" placeholder="例如：MEILING" autocomplete="off" spellcheck="false"></label><div id="wo" class="names" aria-live="polite"></div><details><summary>這樣寫準嗎？</summary><p>符文記的是聲音，不是英文字母。古代沒有 C、Q、V、X，這裡用最接近的音代替，所以是現代寫法。</p></details>`;
 const go=()=>{const s=$('wn').value.normalize('NFD').toUpperCase().replace(/[^A-Z ]/g,''),a=s.match(/TH|NG|[A-Z]| /g)||[];if($('wn').value.trim()&&!s.trim()){$('wo').innerHTML='<p>這裡要用英文字母，可以寫拼音。</p>';return}
  if(s.trim())save(p=>p.rune=1);$('wo').innerHTML=(a.length?a:['M','E','I','L','I','NG']).map(k=>k===' '?'<i></i>':`<span>${[...FU[k]].map(stone).join('')}<small>${k}</small></span>`).join('')};$('wn').oninput=go;go()};

// 占卜日記
G.diary=pane=>{const a=Diary.all(),seen=a.filter(x=>x.v!==null),hit=seen.filter(x=>x.v===1).length;
 pane.innerHTML=`<p>${seen.length?`回頭看了 ${seen.length} 則，說中 ${hit} 則。`:'先寫下來，過幾天再回頭看準不準。'}</p><details id="nw"><summary class="btn">寫一則</summary><label class="f">問題或心得<textarea id="dt" rows="3" maxlength="300"></textarea></label><div class="acts"><button class="btn" id="ds" type="button">存起來</button></div></details><div class="diary">${a.map(x=>`<article data-i="${x.i}"><div>${TAROT[x.c]?card(TAROT[x.c],x.r):scene.icon('note')}</div><div><p class="small">${esc(x.d)}</p><h3>${esc(x.t)}${TAROT[x.c]?'：'+TAROT[x.c].n+(x.r?'逆位':''):''}</h3>${x.n?`<p>${esc(x.n)}</p>`:''}<div class="seg"><button type="button" data-v="1" aria-pressed="${x.v===1}">說中了</button><button type="button" data-v="0" aria-pressed="${x.v===0}">沒說中</button><button type="button" class="plain" data-v="x">刪除</button></div></div></article>`).join('')}</div><p class="small">日記只存在這台裝置的瀏覽器裡。共用電腦時，別人也看得到。</p>`;
 $('ds').onclick=()=>{const n=$('dt').value.trim();if(!n){$('dt').focus();return}if(Diary.add({t:'心得',n}))G.diary(pane);else $('ds').textContent='這個瀏覽器不能存檔'};
 pane.querySelector('.diary').onclick=e=>{const b=e.target.closest('button');if(!b)return;const id=+b.closest('article').dataset.i,v=b.dataset.v;let l=Diary.all();
  if(v==='x'){if(!b.dataset.a){b.dataset.a=1;b.textContent='再按一次刪除';return}l=l.filter(x=>x.i!==id)}else l.forEach(x=>{if(x.i===id)x.v=x.v===+v?null:+v});Store.set('diary',l);G.diary(pane)}};

// 徽章
const BADGE=()=>{const p=P(),d=Store.get('done',[]).length,D=Diary.all();return[
 ['初學徒','學完 1 課','book',d>0],['滿月','學完 8 課','moon',d>7],['今日一牌','翻開 1 天','card',p.days.length>0],['七日之約','翻開 7 天','cal',p.days.length>6],
 ['火眼金睛','猜猜看 10 題全對','eye',Object.values(p.best).some(x=>x>9)],['好記性','完成一次配對','back',Object.keys(p.pair).length>0],['明辨黑白','分類對 8 則以上','seal',p.sort>7],
 ['刻石人','用符文寫一個名字','stone',p.rune>0],['收藏家','收藏 5 則典藏','star',Fav.all().length>4],['誠實紀錄','回顧 3 則日記','note',D.filter(x=>x.v!==null).length>2]]};
G.badge=pane=>{const b=BADGE();pane.innerHTML=`<p>拿到 ${b.filter(x=>x[3]).length} / ${b.length} 枚</p><div class="badges">${b.map(x=>`<div class="${x[3]?'':'off'}"><span>${scene.icon(x[2])}</span><b>${x[0]}</b><small>${x[3]?'已拿到':x[1]}</small></div>`).join('')}</div>`};

const LIST=[['day','今日一牌','card'],['quiz','猜猜看','ask'],['pair','翻牌配對','back'],['sort','黑白分類','moon'],['write','符文寫名字','stone'],['diary','占卜日記','note'],['badge','我的徽章','star']];
return id=>{run++;const g=LIST.find(x=>x[0]===id);
 if(!g){box.innerHTML=`<h1>想玩哪一個？</h1><div class="rooms big">${LIST.map(x=>`<a href="#play-${x[0]}">${scene.icon(x[2])}<b>${x[1]}</b></a>`).join('')}</div>`;return}
 box.innerHTML=`<div class="top"><a href="#play" aria-label="回到練習">‹ 練習</a><h1>${g[1]}</h1></div><div class="pane"></div>`;G[id](box.querySelector('.pane'))}})();
