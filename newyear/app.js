const T=window.N,$=document.getElementById('app');
const h=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TBS='https://newsdig.tbs.co.jp/articles/-/3190529',HAK='https://www.hakone-ekiden.jp/record/';
const WAY=[['12.3km','群馬県庁から高崎市役所'],['21.9km','高崎市役所から伊勢崎市役所'],['15.3km','伊勢崎市役所から三菱電機群馬工場'],['7.6km','三菱電機群馬工場から太田市役所'],['15.9km','太田市役所から桐生市役所'],['9.3km','桐生市役所からやまひろ群馬工場'],['17.7km','やまひろ群馬工場から群馬県庁']];
const key=s=>s.normalize('NFKC').replace(/[\s・･]/g,'').toLowerCase().replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)).replace(/髙/g,'高').replace(/﨑/g,'崎').replace(/[濵濱]/g,'浜').replace(/[邉邊]/g,'辺').replace(/[齋齊斎]/g,'斉').replace(/澤/g,'沢').replace(/國/g,'国').replace(/學/g,'学').replace(/廣/g,'広').replace(/豫/g,'予');
const cut=n=>n==='日本体育大学'?'日体大':n.replace(/大[学學]$/,'大');
const REN='関東学生連合',P=[];
T.forEach((t,i)=>{t.ps=t.p.map(([n,s,k])=>{const p={id:P.length,t:i,n,s,k,q:key(n),u:[...new Set(k.map(x=>x[3]))]};P.push(p);return p})});
// 当日の変更を反映する。外れた選手は「変更で外れた」と出す
CHANGES.forEach(c=>{const t=T.find(t=>t.n===c.team),a=t.ps.find(p=>p.n===c.out),b=t.ps.find(p=>p.n===c.in);a.s=0;a.off=1;b.s=c.sec;b.on=1});
const leg=p=>p.s?p.s+'区':p.off?'変更で外れた':'補欠';
const pos=x=>x[2]?x[2]===1?'<b>1位</b>':x[2]+'位':'参考';
const hk=p=>p.k.length?`<span class="hk">${h(p.u.map(cut).join('、'))}<br>箱根 ${p.k.map(x=>`<span style="white-space:nowrap">${x[1]}区${pos(x)}</span>`).join('、')}</span>`:'';
const row=(p,o={})=>`<a class="row" href="#/p/${p.id}"><span>${o.leg?`<span class="legn">${p.s?p.s+'区':''}</span>`:''}<b>${h(p.n)}</b>${p.on?'<i class="tag" style="font-style:normal">当日変更</i>':''}${o.team?`<small>${h(T[p.t].n)}　${leg(p)}</small>`:p.off?'<small>当日の変更で外れました</small>':''}${hk(p)}</span><span aria-hidden="true">›</span></a>`;
const src=(...a)=>`<p class="src">出典：${a.map(([u,n])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('、')}</p>`;
const sT=[TBS,'TBS NEWS DIG'],sH=[HAK,'箱根駅伝公式サイト'];
const chg=f=>{const c=CHANGES.filter(f);return c.length?`<h3 class="grade">当日の変更</h3><ul class="list">${c.map(x=>`<li>${h(x.team)} ${x.sec}区<br>${h(x.out)} から <b>${h(x.in)}</b> へ</li>`).join('')}</ul>`:''};
const sun=`<svg viewBox="0 -26 390 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="300" cy="104" r="38" fill="#d3222f"/><path d="M0 224v-52l40-22 30 10 34-34 22 12 26-30 20 16 22-10 34 40 30-8 40 34 40-12 52 30v26z" fill="#3d5f86"/><path d="M0 224v-26q70-22 150-8t240-8v42z" fill="#27435f"/><path d="M0 224v-12q90-12 200-3t190-5v20z" fill="#fffaf3"/></svg>`;
const n1=P.filter(p=>p.k.length).length;
function topPage(){return `<header class="hero">${sun}<div><h1>ニューイヤー駅伝<br>選手ガイド</h1><p>2027年1月1日 9:15スタート</p></div></header>
 <p class="lead">第71回全日本実業団対抗駅伝競走大会に出る37チーム、${P.length}人の区間と、箱根駅伝での記録がわかります。箱根を走った選手は${n1}人います。</p>
 <form class="find" onsubmit="location.hash='#/search/'+encodeURIComponent(this.q.value);return false"><input name="q" type="search" aria-label="選手やチームをさがす" placeholder="選手名、チーム、大学"><button>さがす</button></form>
 <section><p class="wait">${h(UPDATED)}当日の変更で、走る選手が変わることがあります。</p>${chg(()=>1)}</section>
 <section><h2>出場する37チーム</h2><ul class="teams">${T.map((t,i)=>`<li><a href="#/t/${i}"><b>${h(t.n)}</b><small>箱根経験者 ${t.ps.filter(p=>p.k.length).length}人</small></a></li>`).join('')}</ul>${src(sT,sH)}</section>
 <section class="share"><button type="button" onclick="share(this)">このサイトを共有する</button></section>
 <section><h2>こちらもどうぞ</h2><ul class="list"><li><a href="../">箱根駅伝選手ガイド</a></li></ul></section>`}
async function share(b){const url='https://kimagurenayatsu.github.io/hakone-guide/newyear/';try{if(navigator.share)await navigator.share({title:'ニューイヤー駅伝選手ガイド',url});else{await navigator.clipboard.writeText(url);b.textContent='リンクをコピーしました'}}catch(e){if(e.name!=='AbortError')b.textContent=url}}
function team(t){const r=t.ps.filter(p=>p.s).sort((a,b)=>a.s-b.s),s=t.ps.filter(p=>!p.s);
 return `<header class="band"><a class="back" href="#/">‹ チームをえらぶ</a><h1>${h(t.n)}</h1><p>${h(t.note)}</p></header>
 <section style="padding-top:0"><h2>区間</h2>${r.map(p=>row(p,{leg:1})).join('')}${chg(c=>c.team===t.n)}</section>
 <section><h2>補欠</h2>${s.map(p=>row(p)).join('')}${src(sT,sH)}</section>`}
function player(p){const t=T[p.t],ids=[...new Set(p.k.map(x=>x[5]))];
 return `<header class="band"><a class="back" href="#/t/${p.t}">‹ ${h(t.n)}</a><h1 style="font-size:38px">${h(p.n)}</h1></header>
 <section style="padding-top:0"><h2>今回の区間</h2>${p.s?`<p class="big"><b class="num">${p.s}区</b><a href="#/sec/${p.s}">${WAY[p.s-1][0]} ${WAY[p.s-1][1]}</a></p>`:`<p class="wait">${p.off?'当日の変更で外れました。':'補欠です。当日の変更で走ることがあります。'}</p>`}${src(sT)}</section>
 <section><h2>箱根のあしあと</h2>${p.k.length?`<p class="sum">${h(p.u.join('、'))}</p><ul class="list">${p.k.map(x=>`<li>第${x[0]}回（${x[0]+1924}年） <b>${x[1]}区</b> ${x[2]?`区間${x[2]}位`:'参考記録'}<br>${h(x[4])}${p.u.length>1?`　${h(x[3])}`:''}</li>`).join('')}</ul>${src(...ids.map((r,i)=>[HAK+'record06.php?rid='+r,'箱根駅伝公式サイトの選手ページ'+(ids.length>1?i+1:'')]))}`:`<p>箱根駅伝の区間成績に、同じ名前は見つかりませんでした。${/[ァ-ヶ]{3}/.test(p.n)?'箱根の記録では別の書き方で載っていることがあるため、出場の有無は確認できていません。':''}</p>${src(sH)}`}</section>`}
let only=false;
function sec(n){const w=WAY[n-1],L=T.map(t=>t.ps.find(p=>p.s===n)).filter(Boolean),K=L.filter(p=>p.k.length);
 return `<header class="sech"><h1>${n}区</h1><p class="big"><b class="num">${w[0]}</b><span>${w[1]}</span></p></header><div class="pick p7">${WAY.map((_,i)=>`<a href="#/sec/${i+1}" ${i+1===n?'aria-current="page"':''} aria-label="${i+1}区">${i+1}</a>`).join('')}</div>
 <section><h2>${n}区を走る選手</h2><label class="tgl"><input type="checkbox" ${only?'checked':''} onchange="only=this.checked;const y=scrollY;go();scrollTo(0,y)">箱根を走った選手だけ（${K.length}人）</label>${(only?K:L).map(p=>row(p,{team:1})).join('')}${chg(c=>c.sec===n)}${src(sT,sH)}</section>`}
const U=[...new Set(P.flatMap(p=>p.u))].map(u=>[u,P.filter(p=>p.u.includes(u))]).sort((a,b)=>(a[0]===REN)-(b[0]===REN)||b[1].length-a[1].length);
function univ(i){const x=U[i];if(!x)return `<section><h1 style="font-size:30px;margin-bottom:8px">大学からさがす</h1><p class="sum">箱根駅伝を走ったときの大学で分けています。</p><ul class="teams">${U.map((u,i)=>`<li><a href="#/univ/${i}"><b>${h(u[0])}</b><small>${u[1].length}人</small></a></li>`).join('')}</ul>${src(sH)}</section>`;
 return `<header class="band"><a class="back" href="#/univ">‹ 大学をえらぶ</a><h1>${h(x[0])}</h1><p>${x[0]===REN?'連合チームの一員として箱根を走った選手':'箱根を走った選手'} ${x[1].length}人</p></header><section style="padding-top:0">${[...x[1]].sort((a,b)=>!a.s-!b.s||a.s-b.s).map(p=>row(p,{team:1})).join('')}${src(sT,sH)}</section>`}
function search(q){return `<section><h1 style="font-size:30px;margin-bottom:14px">さがす</h1><div class="find" style="margin:0"><input id="q" type="search" value="${h(q)}" aria-label="選手やチームをさがす" placeholder="選手名、チーム、大学"></div><div id="res" style="margin-top:14px"></div></section>`}
function hits(q){const k=key(q),r=document.getElementById('res');if(!k){r.innerHTML='<p>選手の名前は漢字で入れてください。チーム名や大学名でもさがせます。</p>';return}
 const uk=k.replace(/大学?$/,'')||k;
 const al={青学:'青山学院',日体:'日本体育',農:'東京農業',東農:'東京農業',中:'中央',早:'早稲田',明:'明治',順:'順天堂',駒:'駒沢',山学:'山梨学院',国学院:'国学院'}[uk]||uk;
 const ts=T.map((t,i)=>[t,i]).filter(([t])=>key(t.n).includes(k)),us=U.map((u,i)=>[u,i]).filter(([u])=>key(u[0]).includes(al)),ps=P.filter(p=>p.q.includes(k));
 r.innerHTML=(ts.map(([t,i])=>`<a class="row" href="#/t/${i}"><span><b>${h(t.n)}</b><small>チーム</small></span><span aria-hidden="true">›</span></a>`).join('')+us.map(([u,i])=>`<a class="row" href="#/univ/${i}"><span><b>${h(u[0])}</b><small>箱根を走った選手 ${u[1].length}人</small></span><span aria-hidden="true">›</span></a>`).join('')+ps.slice(0,60).map(p=>row(p,{team:1})).join(''))||'<p>見つかりませんでした。名字だけでもさがせます。</p>'}
function go(){const [,p,a]=location.hash.split('/');let v=a,c='top';try{v=a&&decodeURIComponent(a)}catch{}
 const id=/^\d+$/.test(v)?+v:-1;
 if(p==='t'&&T[id])$.innerHTML=team(T[id]);else if(p==='p'&&P[id])$.innerHTML=player(P[id]);
 else if(p==='sec'){c='sec';$.innerHTML=sec(Math.min(7,Math.max(1,id)))}
 else if(p==='univ'){c='univ';$.innerHTML=univ(id)}
 else if(p==='search'){c='search';$.innerHTML=search(v||'');const q=document.getElementById('q');q.oninput=()=>hits(q.value);hits(q.value)}
 else $.innerHTML=topPage();
 document.querySelectorAll('.tab a').forEach(x=>x.dataset.p===c?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));scrollTo(0,0);
 const H=$.querySelector('h1');document.title=($.querySelector('.hero')?'':H.innerText+'｜')+'ニューイヤー駅伝選手ガイド'}
addEventListener('hashchange',go);go();
