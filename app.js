const {teams,players,sections,links}=window.D,E=window.ENTRY,$=document.getElementById('app');
const h=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const st=t=>`--c:${t.col[0]};--e:${t.col[1]};--t:${t.col[2]}`;
const cut=n=>n.replace(/大[学學]$/,'');
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch{return ''}};
const src=(...u)=>{u=[...new Set(u.filter(Boolean).flatMap(x=>x.split(/\s+/)))];return u.length?`<p class="src">出典：${u.map(x=>`<a href="${h(x)}" target="_blank" rel="noopener">${h(host(x))}</a>`).join('、')}</p>`:''};
const rk=t=>/^\d+$/.test(t.rank)?`前回${t.rank}位`:/^\d+$/.test(t.yosen)?`予選${t.yosen}位`:'参考';
const hira=s=>s.normalize('NFKC').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/\s/g,'').toLowerCase();
const old=s=>s.replace(/[髙]/g,'高').replace(/[﨑]/g,'崎').replace(/[濵濱]/g,'浜').replace(/[邉邊]/g,'辺').replace(/[齋齊斎]/g,'斉').replace(/澤/g,'沢').replace(/𠮷/g,'吉').replace(/𣘺/g,'橋').replace(/國/g,'国').replace(/學/g,'学').replace(/廣/g,'広');
const key=s=>old(hira(s));
players.forEach(p=>{const t=teams[p.t],y=p.k.split(/\s+/).map(key);p.ms={p,n:key(p.n),f:/\s/.test(p.n)?key(p.n.split(/\s+/)[0]):'',r:[y[0],y.slice(1).join('')].map(msKana)};p.q=key(p.n+' '+p.k+' '+((p.ep||'').match(/呼び名：([^。]*)/)||['',''])[1]);p.tq=key(t.name+' '+t.alias)});
// 呼び名は「・」や空白のちがいがあっても見つかるようにする
const ykey=x=>key(x).replace(/[・･「」『』“”"、,]/g,'');
YOBINA.forEach(y=>y.q=[y.n,...y.k.split(' '),...y.who.split(' ')].map(ykey));
const nick=y=>`<div class="nick"><small>呼び名</small><b>${h(y.n)}</b><p>${h(y.t)}</p>${(y.now||[]).map(n=>row(players.find(p=>key(p.n)===key(n)),1)).join('')}${src(...y.s)}</div>`;
// 当日変更を反映した、いまの区間
const eff=name=>{const o={...(E.sections[name]||{})};E.changes.filter(c=>c.team===name).forEach(c=>{o[c.sec]=c.in});return o};
const nowSec=p=>{const o=eff(teams[p.t].name);return Object.keys(o).find(k=>o[k]===p.n)};
const chg=f=>{const c=E.changes.filter(f);return c.length?`<h3 class="grade">当日の変更</h3><ul class="list">${c.map(x=>`<li>${h(x.day)}　${h(cut(x.team))} ${h(x.sec)}<br>${h(x.out)} から <b>${h(x.in)}</b> へ</li>`).join('')}</ul>`:''};
const said=s=>{const a=s.split(/。?(?=(?:^|(?<=。))[^。：]{2,22}：)/).map(x=>x.replace(/。$/,'').match(/^([^。：]{2,22})：([\s\S]+)$/)||[0,'',x.replace(/。$/,'')]);return a.map(x=>`<div class="said">${x[1]?`<small>${h(x[1].replace(/（要旨）$/,'')+(/（要旨）$/.test(x[1])?'（短くまとめています）':''))}</small>`:''}<p>${h(x[2])}</p></div>`).join('')};
// ふりがな。選手の読みはシートのD列。カタカナの名前には付けない
const yomi=p=>/^[ァ-ヶー・\s]+$/.test(p.n)?'':`<small class="yomi">${h(p.k)}</small>`;
const TY={'青山学院大学':'あおやまがくいんだいがく','國學院大學':'こくがくいんだいがく','順天堂大学':'じゅんてんどうだいがく','早稲田大学':'わせだだいがく','中央大学':'ちゅうおうだいがく','駒澤大学':'こまざわだいがく','城西大学':'じょうさいだいがく','創価大学':'そうかだいがく','帝京大学':'ていきょうだいがく','日本大学':'にほんだいがく','中央学院大学':'ちゅうおうがくいんだいがく','東海大学':'とうかいだいがく','神奈川大学':'かながわだいがく','東洋大学':'とうようだいがく','日本体育大学':'にっぽんたいいくだいがく','山梨学院大学':'やまなしがくいんだいがく','東京農業大学':'とうきょうのうぎょうだいがく','大東文化大学':'だいとうぶんかだいがく','関東学生連合':'かんとうがくせいれんごう','専修大学':'せんしゅうだいがく','法政大学':'ほうせいだいがく'};
// 読みにくい言葉だけに付ける
const RB={'往路':'おうろ','復路':'ふくろ','六郷橋':'ろくごうばし','権太坂':'ごんたざか','相模湾':'さがみわん','標高':'ひょうこう','湘南新道':'しょうなんしんどう','鶴見中継所':'つるみちゅうけいじょ'};
const rb=x=>h(x).replace(new RegExp(Object.keys(RB).join('|'),'g'),w=>`<ruby>${w}<rt>${RB[w]}</rt></ruby>`);
// 大学のページの選手の欄に出す、いちばん新しい箱根での記録
const ran=p=>{const L=[...(p.e||'').matchAll(/第(\d+)回 (\d+)区 (?:区間(\d+)位|参考)/g)];if(!L.length)return '';const m=L[L.length-1];return `<small class="ran">${m[1]==='102'?'前回':`第${m[1]}回`} ${m[2]}区${m[3]?m[3]+'位':'（参考）'}${L.length>1?`<i>ほか${L.length-1}回</i>`:''}</small>`};
const FAV=favStore('hakone-fav'),tid=t=>'t:'+t.name,pid=p=>'p:'+teams[p.t].name+'|'+p.n;
// 選手か、そのチームがお気に入り
const isFav=p=>FAV.has(pid(p))||FAV.has(tid(teams[p.t]));
const trow=t=>`<a class="row" href="#/t/${t.id}"><span><b>${h(t.name)}</b><small>${rk(t)}</small></span></a>`;
const favs=()=>favBox(FAV.list().map(i=>{const t=teams.find(t=>tid(t)===i),p=t?0:players.find(p=>pid(p)===i);return t?trow(t):p?row(p,1):''}).join(''));
// 今大会の結果と、一斉スタート、繰り上げスタートの目印（result.js）
const RS=window.RES,rt=t=>RS&&RS.t[t.name],sc=x=>x.split(':').reduce((a,b)=>a*60+ +b,0),ms=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const isUp=(t,n)=>!!(RS&&(RS.up[n]||[]).includes(t.name)),isAll=t=>!!(rt(t)||[])[3];
const mk=(t,n)=>(n>5&&isAll(t)?'<em class="mk al">一斉</em>':'')+(isUp(t,n)?'<em class="mk up">繰上</em>':'');
const mkNote=(all,up)=>(all?`<p class="mkn"><em class="mk al">一斉</em>往路で先頭と10分を超える差があり、8時10分にいっせいにスタートする大学です。復路では、見た目の順番と実際の順位がちがうことがあります。</p>`:'')+(up?`<p class="mkn"><em class="mk up">繰上</em>前の走者を待たずに、繰り上げでスタートした大学です。</p>`:'');
const leg=(p,n)=>{const x=p&&rt(teams[p.t]);return x&&x[4][n-1]};
const lr=x=>x[1]?`区間${x[1]}位`:'参考';
const gap=t=>sc(rt(t)[1])-Math.min(...Object.values(RS.t).map(x=>sc(x[1])));
// 一斉スタートの大学で、見た目の差に足す秒数。復路で繰り上げになったあとは合わなくなるので、区間の一覧には出さない（mita）
const plus=t=>gap(t)-(sc(rt(t)[2])-28800);
const mita=(t,n)=>n>5&&isAll(t)&&![7,8,9,10].some(k=>k<=n&&isUp(t,k))?`<small class="ten">見た目＋${ms(plus(t))}</small>`:'';
// 当日用ページの、往路の結果と復路のスタート
const oro=()=>{if(!RS)return '';const L=teams.filter(rt).sort((a,b)=>sc(rt(a)[1])-sc(rt(b)[1])||rt(a)[0]-rt(b)[0]);
 return `<section><h2>往路の結果と復路のスタート</h2><ol class="oro">${L.map(t=>{const x=rt(t),g=gap(t),d=plus(t);return `<li><a href="#/t/${t.id}"${FAV.has(tid(t))?' class="my"':''}><i class="num">${x[0]||'<small>参考</small>'}</i><span class="nm" style="${st(t)}">${h(cut(t.name).replace(/^関東/,''))}</span><span class="tm">往路 ${x[1]}${isAll(t)?`<br>${mk(t,6)}<u>見た目＋${ms(d)}</u>`:''}</span><span class="num">${x[2]}<small>${g?'先頭と '+ms(g):'先頭'}</small></span></a></li>`}).join('')}</ol>${mkNote(1,0)}<p class="src">右の大きな数字が、復路のスタートの時刻です。「見た目＋」は、いっせいにスタートするため、走っている見た目の差に足して考える時間です。公式の速報記録から計算しました。</p>${src(RS.src,'https://www.hakone-ekiden.jp/_assets/2026/103hakone_competition%20implementation%20guidelines.pdf')}</section>`};
// 大学のまざる一覧では、左に大学名入りのたすきを付ける
const JN=['青学','國學院','順大','早大','中大','駒大','城西','創価','帝京','日大','中学大','東海','神大','東洋','日体大','山学大','農大','大東大','連合','専大','法大'];
// 大学を押すと、下の一覧のその大学の選手へ動く
const jump=n=>`<div class="jmp" role="group" aria-label="大学でさがす">${teams.map(t=>`<button type="button" style="${st(t)}" aria-label="${h(cut(t.name))}の選手へ" onclick="jmp(${t.id})">${JN[t.id]}${mk(t,n)}</button>`).join('')}</div>`;
function jmp(i){const a=document.querySelector(`.runs .row[data-t="${i}"]`);if(!a)return;a.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});document.querySelectorAll('.row.hit').forEach(x=>x.classList.remove('hit'));a.classList.add('hit')}
const tsk=(p,n)=>{const w=cut(teams[p.t].name).replace(/^関東/,'');const s=`<i class="tsk${w.length>3?' l':''}" style="${st(teams[p.t])}">${h(w)}</i>`,m=n?mk(teams[p.t],n):'';return m?`<span class="tsw">${s}${m}</span>`:s};
// team：1は大学のまざる一覧、2は区間の一覧（自己ベストは出さず、区間の記録か復路のスタート時刻だけ）
const row=(p,team,ten)=>{const N=parseInt(nowSec(p))||0,x=team===2&&leg(p,N),R=rt(teams[p.t]);return `<a class="row${team?' tk':''}" data-t="${p.t}" href="#/p/${p.id}">${team?tsk(p,N):''}<span>${yomi(p)}<b>${h(p.n)}</b>${favStar(pid(p))}${p.cap?'<i class="tag" style="font-style:normal">主将</i>':''}${nowSec(p)?`<i class="tag" style="font-style:normal;background:var(--sun)">${nowSec(p)}</i>`:''}<small>${p.y}年 ${h(p.h)}</small>${ten?`<small class="ten">${ten}</small>`:''}${team===2?mita(teams[p.t],N):''}${team?'':ran(p)}</span><span class="num">${x?`${x[0]}<small class="lr${x[1]===1?' w':''}">${lr(x)}</small>`:team===2?(N===6&&R?`${R[2]}<small class="lr">スタート</small>`:''):`${p.r[1]||'―'}<small>10000m</small>`}</span></a>`};
const fuji=`<svg viewBox="0 -26 390 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="330" cy="22" r="30" fill="#d3222f"/><path d="M106 224 236 104q9-8 18 0 9-6 18 2L414 224z" fill="#3d5f86"/><path d="M213 126 236 104q9-8 18 0 9-6 18 2l25 21-13-3-9 11-12-12-10 14-10-13-12 9-6-11z" fill="#fff"/><path d="M0 224v-34q60-26 128-10t140 8 122-10v46z" fill="#27435f"/><path d="M0 224v-16q90-14 200-4t190-6v26z" fill="#fffaf3"/></svg>`;
function topPage(){
 return `<header class="hero">${fuji}<div><h1>箱根駅伝<br>選手ガイド</h1></div></header><p class="to">箱根駅伝を心から愛する<br>母に贈るサイト</p>
 ${liveLink}
 <form class="find" onsubmit="location.hash='#/search/'+encodeURIComponent(this.q.value);return false"><input name="q" type="search" aria-label="選手や大学をさがす" placeholder="選手名、青学、駒大 など"><button>さがす</button></form>
 ${favs()}
 <section><h2>第103回に出る21チーム</h2><p style="margin:-4px 0 12px">第103回東京箱根間往復大学駅伝競走（箱根駅伝）に出る全チームです。たすきを押すと、選手が見られます。</p><ul class="rail" style="padding:0">${teams.map(t=>{const n=cut(t.name);return `<li><a class="hang" href="#/t/${t.id}"><span class="sash${n.length>4?' l':''}" style="${st(t)}">${h(n)}</span><small>${rk(t)}</small></a></li>`}).join('')}</ul></section>
 <section><h2>区間エントリー</h2>${E.announced?`<p>${h(E.updated)}に更新しました。大学か区間をえらぶと見られます。</p>${chg(()=>1)}`:'<p class="wait">12月29日の発表のあと、各大学のページに1区から10区までの選手がのります。</p>'}</section>
 ${banner}
 <section class="share"><button type="button" onclick="share(this)">このサイトを共有する</button></section>`}
const banner=`<a class="bnr" href="newyear/"><svg viewBox="0 0 390 120" preserveAspectRatio="xMaxYMax meet" aria-hidden="true"><circle cx="325" cy="58" r="24" fill="#d3222f"/><path d="M180 120v-14l30-14 20 6 24-26 18 9 20-22 16 12 18-7 26 28 20-5 18 15v18z" fill="#3d5f86"/><path d="M-900 120v-8q1000-14 1300-6v14z" fill="#27435f"/></svg><span><small>元日 9:15スタート</small><b>ニューイヤー駅伝<br>選手ガイド</b></span></a>`;
async function share(b){const url='https://kimagurenayatsu.github.io/hakone-guide/';try{if(navigator.share)await navigator.share({title:'箱根駅伝選手ガイド',url});else{await navigator.clipboard.writeText(url);b.textContent='リンクをコピーしました'}}catch(e){if(e.name!=='AbortError')b.textContent=url}}
function team(t){const ps=players.filter(p=>p.t===t.id),o=E.sections[t.name]&&eff(t.name);
 const past=t.past.split(' / ').map(x=>x.match(/^第(\d+)回 (.+)$/)).filter(Boolean);
 const f=[['監督',t.coach],['短い呼び方',t.short],['実況での呼び方',t.live],['チームの色',t.color],['出場',t.times&&t.times+'回目'],['優勝',t.wins&&t.wins+'回'],['最高順位',t.best&&t.best+'位'],['前回の往路',/^\d/.test(t.out)?t.out+'位':t.out],['前回の復路',/^\d/.test(t.back)?t.back+'位':t.back]].filter(x=>x[1]);
 return `<header class="band"><a class="back" href="#/">‹ 大学をえらぶ</a><div class="sashw" style="${st(t)}"><small class="yomi">${TY[t.name]||""}</small><h1>${h(t.name)}</h1></div></header>
 <section style="padding-top:6px">${favBtn(tid(t))}${t.feat?`<p class="say" style="margin-bottom:8px">${h(t.feat)}</p>`:''}<dl class="facts">${f.map(x=>`<div><dt>${rb(x[0])}</dt><dd>${h(x[1])}</dd></div>`).join('')}</dl>${t.color?'':'<p class="src">たすきの色は、出典を確認中のため仮の色です。</p>'}${src(t.src,t.ssrc,t.psrc)}</section>
 ${rt(t)?`<section><h2>今回の往路</h2><dl class="facts"><div><dt>往路の順位</dt><dd>${rt(t)[0]?rt(t)[0]+'位':'参考'}</dd></div><div><dt>往路のタイム</dt><dd>${rt(t)[1]}</dd></div><div><dt>復路のスタート</dt><dd>${rt(t)[2]}</dd></div><div><dt>先頭との差</dt><dd>${gap(t)?ms(gap(t)):'先頭'}</dd></div></dl>${mkNote(isAll(t),0)}${src(RS.src)}</section>`:''}
 <section><h2>過去5回の総合順位</h2><div class="past">${past.reverse().map(m=>{const r=m[2].match(/^(\d+)位/);return `<div><small>第${m[1]}回</small><b class="num ${r?'':'w'}">${r?r[1]:h(m[2].replace('出場',''))}</b></div>`}).join('')}</div>${src(t.psrc)}</section>
 <section><h2>${o?'区間エントリー':'エントリー16人'}</h2>${o?Object.keys(o).sort((a,b)=>parseInt(a)-parseInt(b)).map(k=>{const p=ps.find(p=>p.n===o[k]);return `<a class="row leg" href="${p?'#/p/'+p.id:'#/t/'+t.id}"><span class="ly"><i class="num">${k}</i><span>${p?yomi(p):''}<b>${h(o[k])}</b>${isUp(t,parseInt(k))?mk(t,parseInt(k)):''}</span></span>${leg(p,parseInt(k))?`<span class="num">${leg(p,parseInt(k))[0]}<small>${lr(leg(p,parseInt(k)))}</small></span>`:`<span>${p?p.y+'年':''}</span>`}</a>`}).join('')+chg(c=>c.team===t.name)+'<h2 style="margin-top:30px">エントリー16人</h2>':'<p class="wait">走る区間は12月29日の発表後にのせます。</p>'}${[4,3,2,1].map(y=>{const q=ps.filter(p=>p.y==y);return q.length?`<h3 class="grade">${y}年</h3>${q.map(p=>row(p)).join('')}`:''}).join('')}${src(o&&E.src,ps[0].src,'https://www.hakone-ekiden.jp/record/')}</section>
 <section><h2>公式ページ</h2><ul class="list">${[['大学の公式サイト',t.site],['駅伝部のページ',t.club]].filter(x=>x[1]).map(x=>`<li><a href="${h(x[1])}" target="_blank" rel="noopener">${x[0]}</a></li>`).join('')}</ul></section>`}
function player(p){const t=teams[p.t],s=nowSec(p),hist=/^第/.test(p.e)?p.e.split(' / '):null;
 return `<header class="pl"><a class="sash" href="#/t/${t.id}" style="${st(t)}">${h(cut(t.name))}</a><div><p class="k">${h(p.k)}</p><h1>${h(p.n)}</h1><p>${p.y}年${p.role||p.cap?`<i class="tag" style="font-style:normal">${h(p.role||'主将')}</i>`:''}<br>${h(p.f)}${/専門$/.test(p.f)?'学群':'学部'}<br>${h(p.h)}${/[)）]$|^科技高/.test(p.h)?'':'高校'}出身${p.from_?`（${h(p.from_)}）`:''}<br>${p.a}歳（1月3日時点）</p></div></header>
 <section style="padding-top:16px">${favBtn(pid(p))}</section>
 <section><h2>自己ベスト</h2><div class="pb">${['5000m','10000m','ハーフ'].map((n,i)=>`<div><small>${n}</small><b class="num">${p.r[i]||'―'}</b></div>`).join('')}</div>${src(p.src)}</section>
 ${p.ep?`<section><h2>この選手のこと</h2>${said(p.ep)}${src(p.esrc)}</section>`:''}
 <section><h2>今回の区間</h2>${s?`<p class="big"><b class="num">${s}</b><a href="#/sec/${parseInt(s)}">コースを見る</a></p>${leg(p,parseInt(s))?`<p>${leg(p,parseInt(s))[0]}（${lr(leg(p,parseInt(s)))}）</p>${src(`https://www.hakone-ekiden.jp/recordPdf/2026/${parseInt(s)}${encodeURIComponent('区区間記録')}.PDF`)}`:''}`:`<p class="wait">${E.announced?'区間エントリーには入っていません。当日の変更で走ることがあります。':'12月29日の発表後にのせます。'}</p>`}</section>
 <section><h2>箱根のあしあと</h2>${hist?`<ul class="list">${hist.map(x=>`<li>${h(x)}</li>`).join('')}</ul>${src('https://www.hakone-ekiden.jp/record/')}`:`<p>${p.e==='なし'?'これまでの出場はありません。':h(p.e)||'確認中です。'}</p>`}</section>
 ${p.res?`<section><h2>ほかの記録</h2><ul class="list">${p.res.split(' / ').map(x=>`<li>${h(x.replace(/^自己ベスト：/,''))}</li>`).join('')}</ul>${src(p.esrc)}</section>`:''}`}
const km=[21.3,23.1,21.4,20.9,20.8],pt=[[0,4],[17,4],[21.3,6],[34,14],[36.5,52],[40,24],[44.4,58],[54,10],[65.8,6],[80,16],[86.7,34],[92,110],[97,420],[102.9,874],[106,735],[107.5,725]];
function prof(n){const X=k=>k/107.5*390,Y=m=>126-m*.105-(m>0?4:0);const i=n>5?10-n:n-1;let a=0;for(let j=0;j<i;j++)a+=km[j];const b=a+km[i];
 const at=k=>{for(let j=1;j<pt.length;j++)if(k<=pt[j][0]){const[p,q]=[pt[j-1],pt[j]];return p[1]+(q[1]-p[1])*(k-p[0])/(q[0]-p[0])}return 725};
 const path=(s,e)=>`M${X(s)} 150V${Y(at(s))}`+pt.filter(p=>p[0]>s&&p[0]<e).map(p=>`L${X(p[0])} ${Y(p[1])}`).join('')+`L${X(e)} ${Y(at(e))}V150z`;
 return `<svg viewBox="0 0 390 150" role="img" aria-label="大手町から芦ノ湖までの高低差の図"><path d="${path(0,107.5)}" fill="#27435f"/><path d="${path(a,b)}" fill="#d3222f"/><g font-family="Zen Kaku Gothic New" font-weight="700" font-size="12" fill="#14202f"><text x="8" y="104">大手町</text><text x="382" y="22" text-anchor="end">芦ノ湖</text></g></svg>`}
// 区間の一覧の並べ替え。teams はもともと前回の順位の順（前回出ていない大学と関東学生連合は後ろ）
// 最初は今回の順位の順（往路はその区間を終えた順位、復路は往路の順位）
let SO='oro';
// leg と tot は今回の結果の順で、往路（1〜5区）だけ。oro は往路の順位の順で、復路（6〜10区）だけ。参考記録の関東学生連合は最後
const byRes=i=>(a,n)=>a.map(p=>[(leg(p,n)||[])[i]||99,p]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const SORT={leg:['今回の区間順位',byRes(1)],tot:['今回の総合順位',byRes(2)],oro:['今回の往路順位',a=>a.map(p=>[(rt(teams[p.t])||[])[0]||99,p]).sort((x,y)=>x[0]-y[0]).map(x=>x[1])],rank:['前回の順位',a=>a],ten:['1万mの速さ',a=>a.map(p=>[p.r[1]?sc(p.r[1]):1e9,p]).sort((x,y)=>x[0]-y[0]).map(x=>x[1])],kana:['あいうえお',a=>[...a].sort((x,y)=>hira(x.k).localeCompare(hira(y.k),'ja'))]};
const SG=n=>!RS?[['rank','ten','kana']]:n<6?[['leg','tot'],['rank','ten','kana']]:[['oro','rank'],['ten','kana']];
// その区間にない並びを選んでいたときは、近いものにする
const so=n=>[SO,SO==='oro'?'tot':'oro','rank'].find(k=>SG(n).flat().includes(k));
const slist=n=>{const k=so(n);return favFirst(SORT[k][1](runs(n),n),isFav,p=>row(p,2,k==='ten'?`1万m ${p.r[1]||'記録なし'}`:k==='oro'?`往路 ${rt(teams[p.t])[0]?rt(teams[p.t])[0]+'位':'参考'}`:k==='tot'&&leg(p,n)?`${n}区を終えて ${leg(p,n)[2]?leg(p,n)[2]+'位':'参考'}`:''))};
const sorter=n=>`<div class="so" role="group" aria-label="並べ替え"><small>並べ替え</small>${SG(n).map(g=>`<div>${g.map(k=>`<button type="button" data-k="${k}" aria-pressed="${k===so(n)}" onclick="resort('${k}',${n})">${SORT[k][0]}</button>`).join('')}</div>`).join('')}</div>`;
function resort(k,n){SO=k;document.querySelectorAll('.so button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));document.getElementById('sl').innerHTML=slist(n)}
function sec(n){const s=sections[n-1],ex=players.map(p=>[p,(p.e||'').split(' / ').filter(x=>x.includes(` ${n}区 `))]).filter(x=>x[1].length);
 const go=teams.map(t=>[t,eff(t.name)[n+'区']]).filter(x=>x[1]);
 return `<header class="prof"><h1>${n}区</h1>${prof(n)}<p class="note">高さはイメージです。復路はこの道を戻ります。</p></header><div class="pick">${sections.map((_,i)=>`<a href="#/sec/${i+1}" ${i+1==n?'aria-current="page"':''} aria-label="${i+1}区${favSay(favs10(i+1))}">${i+1}${favNum(favs10(i+1))}</a>`).join('')}</div>
 <section><p class="big"><b class="num">${s.km}</b><span>${rb(s.way)}</span></p><ul class="list" style="margin-top:10px">${[s.feat,s.see].filter(Boolean).map(x=>`<li>${rb(x)}</li>`).join('')}</ul><dl class="facts" style="grid-template-columns:1fr"><div><dt>歴代1位の記録</dt><dd>${h(s.rec)}</dd></div></dl>${src(s.src)}</section>
 <section class="runs"><h2>今回この区間を${teams.some(t=>rt(t)&&rt(t)[4][n-1])?'走った':'走る'}選手</h2>${go.length?jump(n)+sorter(n)+(n>5&&teams.some(isAll)?`<p class="mkn top"><em class="mk al">一斉</em>8時10分にいっせいにスタートする大学です。先にスタートした大学との実際の差は、見た目の差に「見た目＋」の時間を足したものです。</p>`:'')+`<div id="sl">${slist(n)}</div>`:'<p class="wait">12月29日の発表後にのせます。</p>'}${chg(c=>c.sec===n+'区')}${mkNote(0,teams.some(t=>isUp(t,n)))}${go.length?`<p class="src">左のたすきの色のうち、${teams.filter(t=>!t.color).map(t=>h(cut(t.name))).join('、')}は、出典を確認中のため仮の色です。</p>`+src(E.src,RS&&(n<7)&&(n<6?`https://www.hakone-ekiden.jp/recordPdf/2026/${n}${encodeURIComponent('区区間記録')}.PDF`:RS.src.split(' ')[1])):''}</section>
 ${ex.length?`<section><h2>${n}区を走ったことがある選手</h2>${ex.map(([p,x])=>`<a class="row tk" href="#/p/${p.id}">${tsk(p)}<span>${yomi(p)}<b>${h(p.n)}</b><small>${p.y}年</small></span><span class="num" style="font-size:16px">${x.map(y=>h(y.replace(` ${n}区`,''))).join('<br>')}</span></a>`).join('')}${src('https://www.hakone-ekiden.jp/record/')}</section>`:''}`}
function search(q){return `<section><h1 style="font-size:30px;margin-bottom:14px">さがす</h1><div class="find" style="margin:0"><input id="q" type="search" value="${h(q)}" aria-label="選手や大学をさがす" placeholder="選手名、青学 など"></div><div id="res" style="margin-top:14px"></div></section>`}
function hits(q){const k=key(q),r=document.getElementById('res');if(!k){r.innerHTML='<p>名前はひらがなでもさがせます。大学は短い呼び方でも、選手は「山の神」「三羽烏」のような呼び名でもさがせます。</p>';return}
 const ts=teams.filter(t=>key(t.name+' '+t.alias).includes(k)),yk=ykey(q),ys=yk.length>1?YOBINA.filter(y=>y.q.some(x=>x.includes(yk))):[],seen=ys.flatMap(y=>(y.now||[]).map(key)),ps=players.filter(p=>p.q.includes(k)&&!seen.includes(key(p.n)));
 const m=ts.length||ys.length?'':moshiBox(moshi(k,players.filter(p=>!ps.includes(p)).map(p=>p.ms),ps.length),p=>['#/p/'+p.id,p.n,cut(teams[p.t].name)]);
 r.innerHTML=(ps.length?'':m)+(ts.map(t=>`<a class="row" href="#/t/${t.id}"><span><b>${h(t.name)}</b><small>${rk(t)}</small></span></a>`).join('')+ys.map(nick).join('')+ps.slice(0,60).map(p=>row(p,1)).join('')||'<p>見つかりませんでした。名字だけでもさがせます。</p>')+(ps.length?m:'')}
const more=[['中継','日本テレビ 箱根駅伝のX（@hakone_ntv）','https://x.com/hakone_ntv'],['サイト主（きまぐれなやつ）','動画「全21チーム紹介」','https://youtu.be/wXbhKXuaET8'],['サイト主（きまぐれなやつ）','動画「区間エントリー 1区から10区」','https://youtu.be/I5RPBbFfDrc'],['サイト主（きまぐれなやつ）','動画「当日変更の予想」','https://youtu.be/1_6X8LVc0i8'],['サイト主（きまぐれなやつ）','YouTubeチャンネル','https://www.youtube.com/@kimagurenayatsu'],['サイト主（きまぐれなやつ）','X（@kimagurena82）','https://x.com/kimagurena82']].map(([kind,name,url])=>({kind,name,url}));
function linkp(){const links=[...window.D.links,...more],g=[...new Set(links.map(l=>l.kind))];return `<section><h1 style="font-size:30px">リンク集</h1></section>${g.map(k=>`<section><h2>${h(k)}</h2><ul class="list">${links.filter(l=>l.kind===k).map(l=>`<li><a href="${h(l.url)}" target="_blank" rel="noopener">${h(l.name)}</a></li>`).join('')}</ul></section>`).join('')}<section><h2>各大学</h2><ul class="list">${teams.map(t=>`<li><b>${h(t.name)}</b><br><a href="${h(t.site)}" target="_blank" rel="noopener">公式サイト</a>${t.club?`　<a href="${h(t.club)}" target="_blank" rel="noopener">駅伝部</a>`:''}</li>`).join('')}</ul></section>`}
const LIVE={days:[{name:'往路',at:'2027-01-02T08:00+09:00',end:'芦ノ湖',legs:[[1,'9:00'],[2,'10:05'],[3,'11:05'],[4,'12:05'],[5,'13:20']]},{name:'復路',at:'2027-01-03T08:00+09:00',end:'大手町',legs:[[6,'9:00'],[7,'10:00'],[8,'11:05'],[9,'12:10'],[10,'13:20']]}],
 go:[['読売新聞の速報','箱根駅伝公式サイトが、速報として案内しているページ','https://www.yomiuri.co.jp/hakone-ekiden/'],['日本テレビ 箱根駅伝','中継する日本テレビの公式サイト','https://www.ntv.co.jp/hakone/'],['日本テレビ 箱根駅伝のX','@hakone_ntv','https://x.com/hakone_ntv'],['箱根駅伝 公式サイト','関東学生陸上競技連盟など','https://www.hakone-ekiden.jp/']],
 note:`第102回（2026年）の区間成績から計算し、5分きざみにしています。出典：<a href="https://www.hakone-ekiden.jp/record/" target="_blank" rel="noopener">箱根駅伝公式サイト</a>`,
 ex:oro,fav:n=>favs10(n),rows:n=>favFirst(runs(n),isFav,p=>row(p,2))};
LIVE.days.forEach(d=>d.legs.forEach(l=>l.push(`${sections[l[0]-1].way} ${sections[l[0]-1].km}`)));
// その区間を走る選手のうち、お気に入りの人数
const favs10=n=>runs(n).filter(isFav).length;
const runs=n=>teams.map(t=>players.find(p=>p.t===t.id&&p.n===eff(t.name)[n+'区'])).filter(Boolean);
function go(){const [,p,a]=location.hash.split('/');let v=a,c='top';try{v=a&&decodeURIComponent(a)}catch{}
 const id=/^\d+$/.test(v)?v:-1;
 if(p==='t'&&teams[id])$.innerHTML=team(teams[id]);else if(p==='p'&&players[id])$.innerHTML=player(players[id]);
 else if(p==='sec'){c='sec';$.innerHTML=sec(Math.min(10,Math.max(1,+v||1)))}
 else if(p==='search'){c='search';$.innerHTML=search(SQ??(v||''));const q=document.getElementById('q');q.oninput=()=>hits(q.value);hits(q.value)}
 else if(p==='live'){c='live';$.innerHTML=livePage(LIVE)}
 else if(p==='links'){c='links';$.innerHTML=linkp()}else $.innerHTML=topPage();
 document.querySelectorAll('.tab a').forEach(x=>x.dataset.p===c?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));scrollTo(0,0);const H=$.querySelector('h1');document.title=(c==='top'&&!/^[tp]$/.test(p)||$.querySelector('.hero')?'':(H&&p?H.innerText.replace(/\s+/g,' ')+'｜':''))+'箱根駅伝選手ガイド'}
// 戻ったときに、検索の言葉も元どおりにする
let SQ=null;
backInit({draw:go,get:()=>{const q=document.getElementById('q');return {q:q?q.value:null}},set:s=>{SQ=s?s.q:null}});liveWatch(LIVE,go);
