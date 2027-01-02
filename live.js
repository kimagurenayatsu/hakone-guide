'use strict';
// 当日用ページ（箱根とニューイヤー駅伝の両方で使う）。時計だけで動く目安で、実際の順位やタイムは読みこまない
// L.days：[{name,at:スタートの日時,end:ゴール地点,legs:[[区,目安の終わりの時刻,コース],…]}]
const liveMs=(d,t)=>Date.parse(`${d.at.slice(0,10)}T${t.padStart(5,'0')}:00+09:00`);
const liveDay=d=>{const p=new Date(Date.parse(d.at)+324e5);return `${p.getUTCMonth()+1}月${p.getUTCDate()}日`};
const liveTime=d=>d.at.slice(11,16).replace(/^0/,'');
// いまの状態。key が変わったときだけ画面を書き直す
function liveNow(L,now=Date.now()){
  for(let i=0;i<L.days.length;i++){const d=L.days[i],s=Date.parse(d.at);
    if(now<s)return {key:'b'+i,st:'before',d,i,today:new Date(now+324e5).toISOString().slice(0,10)===d.at.slice(0,10),prev:L.days[i-1]};
    const k=d.legs.findIndex(l=>now<liveMs(d,l[1]));
    if(k>=0)return {key:'r'+i+'-'+k,st:'run',d,i,k,leg:d.legs[k][0],from:k?d.legs[k-1][1]:liveTime(d),to:d.legs[k][1]};
    if(now<liveMs(d,d.legs[d.legs.length-1][1])+36e5)return {key:'g'+i,st:'goal',d,i,next:L.days[i+1]};
  }
  return {key:'end',st:'end'};
}
function liveCard(L,n){
  const c=(small,big,p)=>`<div class="now"><small>${small}</small><b>${big}</b><p>${p}</p></div>`;
  if(n.st==='run'){const e=n.k===n.d.legs.length-1;return c('いま、先頭はおおよそ',`${n.leg}区`,`${n.d.legs[n.k][2]}<br>${n.k?n.from+'ごろ':n.from}から${n.to}ごろまで<br>${e?'このあとゴールです。':`次は${n.d.legs[n.k+1][0]}区です。`}`)}
  if(n.st==='goal')return c('いま、先頭はおおよそ','ゴールのころ',`${n.d.end}に着くころです。${n.next?`${n.next.name}は${liveDay(n.next)} ${liveTime(n.next)}スタートです。`:''}`);
  if(n.st==='before')return c(n.prev?`${n.prev.name}は終わりました`:'スタート前です',`${n.today?'きょう':liveDay(n.d)} ${liveTime(n.d)}`,`${n.d.name==='大会'?'':n.d.name+'の'}スタートの時刻です。始まると、ここに何区のころかが出ます。`);
  return c('大会は','終わりました',L.res&&L.res()?'<a href="#/result">結果を見る ›</a>':'結果は、下の公式サイトをごらんください。');
}
function livePage(L){const n=liveNow(L);
  return `<section class="live" data-key="${n.key}"><h1>当日用ページ</h1>${liveCard(L,n)}<p class="wait">前回の先頭の通過タイムから計算した、おおよその目安です。実際の順位やタイムではありません。うしろのチームは、まだ前の区を走っていることがあります。</p></section>
 <section><h2>速報を見る</h2><p class="go">${L.go.map(([t,s,u])=>`<a href="${u}" target="_blank" rel="noopener"><b>${t}</b><small>${s}</small></a>`).join('')}</p></section>
 ${L.ex?L.ex():''}
 <section><h2>先頭が通るころ</h2>${L.days.map((d,i)=>`${L.days.length>1?`<h3 class="grade">${d.name}　${liveDay(d)}</h3>`:''}<ol class="tt">${d.legs.map((l,k)=>`<li${n.st==='run'&&n.i===i&&n.k===k?' aria-current="true"':''}><a href="#/sec/${l[0]}"><b>${l[0]}区</b><span>${k?d.legs[k-1][1]+'ごろ':liveTime(d)}から</span>${favNum(L.fav(l[0]))}</a></li>`).join('')}<li class="gl"><b>ゴール</b><span>${d.legs[d.legs.length-1][1]}ごろ</span></li></ol>`).join('')}<p class="src">${L.note}</p></section>
 ${n.st==='run'?`<section><h2>${n.leg}区を走る選手</h2>${L.rows(n.leg)}</section>`:''}`;
}
// 開いたままでも切りかわるようにする。L は当日用ページの内容
function liveWatch(L,draw){const f=()=>{const e=document.querySelector('.live');if(e&&e.dataset.key!==liveNow(L).key){const y=scrollY;draw();scrollTo(0,y)}};
  setInterval(f,15e3);document.addEventListener('visibilitychange',f)}
const liveLink='<a class="lv" href="#/live"><b>当日用ページ</b><small>いま何区のころかの目安と、速報へのリンク</small></a>';
