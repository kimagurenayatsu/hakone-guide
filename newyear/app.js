const T=window.N,$=document.getElementById('app');
const h=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TBS='https://newsdig.tbs.co.jp/articles/-/3190529',HAK='https://www.hakone-ekiden.jp/record/';
const WAY=[['12.3km','群馬県庁から高崎市役所'],['21.9km','高崎市役所から伊勢崎市役所'],['15.3km','伊勢崎市役所から三菱電機群馬工場'],['7.6km','三菱電機群馬工場から太田市役所'],['15.9km','太田市役所から桐生市役所'],['9.3km','桐生市役所からやまひろ群馬工場'],['17.7km','やまひろ群馬工場から群馬県庁']];
const key=s=>s.normalize('NFKC').replace(/[\s・･]/g,'').toLowerCase().replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)).replace(/髙/g,'高').replace(/﨑/g,'崎').replace(/[濵濱]/g,'浜').replace(/[邉邊]/g,'辺').replace(/[齋齊斎]/g,'斉').replace(/澤/g,'沢').replace(/國/g,'国').replace(/學/g,'学').replace(/廣/g,'広').replace(/豫/g,'予');
const cut=n=>n==='日本体育大学'?'日体大':n.replace(/大[学學]$/,'大');
const P=[],SEL=/選抜|連合/;
const ZEN='https://daigaku-ekiden.com/datafile/',IZU='https://www.izumo-ekiden.jp/';
// 出雲の各大会の区間記録のページ（年度で置き場所がちがう）
const izu=(k,s)=>IZU+(k>=23?`${k}/record/${s}b.html`:`${k===20?'08':k<20?'0'+(k-12):k}/ke_${s}b.html`);
T.forEach((t,i)=>{t.ps=t.p.map(([n,s,k,z,m,dup])=>{const a=[...new Set([...k,...z,...m].map(x=>x[3]))],b=a.filter(x=>!SEL.test(x)),p={id:P.length,t:i,n,s,k,z,m,dup,q:key(n),u:b.length?b:a};P.push(p);return p})});
// 地域と都道府県。「福岡」「ふくおか」でもチームが見つかる
const PY={東京:'とうきょう',埼玉:'さいたま',千葉:'ちば',愛知:'あいち',広島:'ひろしま',福岡:'ふくおか',宮崎:'みやざき',神奈川:'かながわ',長崎:'ながさき',群馬:'ぐんま',兵庫:'ひょうご',徳島:'とくしま',滋賀:'しが',佐賀:'さが',大阪:'おおさか',三重:'みえ',富山:'とやま'},REG=['東日本','北陸','中部','関西','中国','九州'];
T.forEach(t=>{const a=t.a=AREA[t.n];t.q=[t.n,...a[1].split('・'),a[2],...a[1].split('・').map(x=>PY[x.slice(0,-1)]),a[0]+'地区'].map(key)});
const tq=(t,k)=>t.q.some(x=>x.includes(k));
// 読みでもさがせるようにする。「吉居やまと」のように、名字だけ漢字でもよい
P.forEach(p=>{const r=(KANA[T[p.t].n]||{})[p.n],y=r?r[1].split(' ').map(key):[key(p.n)];p.ms={p,n:p.q,f:r&&r[0]?key(p.n.slice(0,r[0])):'',r:y.length>1?[y[0],y.slice(1).join('')]:[y[0]]};if(r)p.q+=' '+y.join('')+(r[0]?' '+key(p.n.slice(0,r[0]))+y.slice(1).join(''):'')});
const mo=(k,L,hit)=>moshiBox(moshi(k,L.map(p=>p.ms),hit),p=>['#/p/'+p.id,p.n,T[p.t].n]);
// 当日の変更を反映する。外れた選手は「変更で外れた」と出す
CHANGES.forEach(c=>{const t=T.find(t=>t.n===c.team),a=t.ps.find(p=>p.n===c.out),b=t.ps.find(p=>p.n===c.in);a.s=0;a.off=1;b.s=c.sec;b.on=1});
// 年齢は公表されている資料で確かめた分だけ。1月3日時点（箱根のガイドと同じ日）
const age=p=>(AGE[T[p.t].n]||{})[p.n],ages=p=>age(p)?age(p)[0]+'歳':'',AGN='年齢は1月3日時点。書いていない選手は、公表されている資料で確認できていません。';
// ふりがな。カタカナの名前には付けない（箱根のガイドと同じ）
const yomi=p=>{const r=(KANA[T[p.t].n]||{})[p.n];return !r||/^[ァ-ヶー・\s]+$/.test(p.n)?'':r[1].replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))};
const ym=p=>yomi(p)?`<small class="yomi">${h(yomi(p))}</small>`:'';
// 大会の結果（result.js）。まだないときは、どこにも何も出さない
const SOK='https://gold.jaic.org/jaic/res2027/nyeki/pcsp/rel001.html',sR=[SOK,'大会公式の記録速報サイト（結果）'];
const jt=s=>{const a=s.split(':').map(Number);return a.length===3?`${a[0]}時間${a[1]}分${a[2]}秒`:a.length===2?`${a[0]}分${a[1]}秒`:h(s)};
const hg=s=>h(s).replace('グループ','<span style="white-space:nowrap">グループ</span>');
const rt=t=>RES&&RES.t[t.n],rp=p=>p.s&&rt(T[p.t])?rt(T[p.t])[3][p.s-1]:null,nrec=x=>/NSR/.test(x||'')?' <i class="nr">区間新</i>':'';
const rpos=x=>x[0]===1?'<b>区間1位</b>':x[0]?`区間${x[0]}位`:'順位なし';
const rline=p=>{const x=rp(p);return x?`<span class="rz">結果　${rpos(x)} ${jt(x[1])}${nrec(x[3])}</span>`:''};
const rank=()=>T.map((t,i)=>[t,i,rt(t)]).filter(x=>x[2]).sort((a,b)=>(a[2][0]||99)-(b[2][0]||99));
const rrow=([t,i,v])=>`<li${v[0]===1?' class="w"':''}><a href="#/t/${i}"><i class="num">${v[0]||'―'}</i><b>${hg(t.n)}${FAV.has(tid(t))?favStar(tid(t)):''}</b><span class="num">${h(v[1]||'記録なし')}${/NGR/.test(v[2])?'<small>大会新</small>':''}</span></a></li>`;
const resTop=()=>RES?`<section><h2>大会の結果</h2><ol class="rk">${rank().slice(0,8).map(rrow).join('')}</ol><p class="more" style="padding:10px 0 0"><a href="#/result">全チームの順位と区間賞を見る ›</a></p></section>`:'';
const legWin=n=>T.map(t=>t.ps.find(p=>p.s===n)).filter(p=>p&&rp(p)&&rp(p)[0]===1);
const resPage=()=>`<section><h1 style="font-size:30px;margin-bottom:8px">大会の結果</h1><p class="more" style="padding:0"><a href="#/result" onclick="document.getElementById('kusho').scrollIntoView({behavior:'smooth'});event.stopPropagation();return false">区間賞を見る ↓</a></p><h2 style="margin-top:22px">総合順位</h2><ol class="rk">${rank().map(rrow).join('')}</ol></section>
 <section id="kusho"><h2>区間賞</h2>${WAY.map((w,i)=>legWin(i+1).map(p=>`<a class="row" href="#/p/${p.id}"><span class="ly2 y"><span class="legn">${i+1}区</span><span>${ym(p)}<b>${h(p.n)}</b>${favStar(pid(p))}<small>${hg(T[p.t].n)}</small></span></span><span class="num">${jt(rp(p)[1])}${nrec(rp(p)[3])}</span></a>`).join('')).join('')}<p class="src">${h(RES.at)}に更新された公式の記録です。</p>${src(sR)}</section>`;
const leg=p=>p.s?p.s+'区':p.off?'変更で外れた':'補欠';
const pos=x=>x[2]?x[2]===1?'<b>1位</b>':x[2]+'位':'参考';
const hk=(p,all)=>{if(!p.u.length)return '';const ln=(t,a)=>a.length?`<br>${t} ${a.map(x=>`<span style="white-space:nowrap">${x[1]}区${pos(x)}</span>`).join('、')}`:'';if(all)return `<span class="hk">${h(p.u.map(cut).join('、'))}${ln('箱根',p.k)}${ln('全日本',p.z)}${ln('出雲',p.m)}</span>`;const o=[p.z.length&&`全日本${p.z.length}回`,p.m.length&&`出雲${p.m.length}回`].filter(Boolean).join('、');
 return `<span class="hk">${h(p.u.map(cut).join('、'))}${p.k.length?`<br>箱根 ${p.k.map(x=>`<span style="white-space:nowrap">${x[1]}区${pos(x)}</span>`).join('、')}`:''}${o?`<br><span class="oth">${o}</span>`:''}</span>`};
const FAV=favStore('newyear-fav'),tid=t=>'t:'+t.n,pid=p=>'p:'+T[p.t].n+'|'+p.n,uid=u=>'u:'+u;
// 選手か、そのチームか、出身の大学がお気に入り
const isFav=p=>FAV.has(pid(p))||FAV.has(tid(T[p.t]))||p.u.some(u=>FAV.has(uid(u)));
const line=(u,n,s)=>`<a class="row" href="${u}"><span><b>${h(n)}</b><small>${s}</small></span><span aria-hidden="true">›</span></a>`;
const favs=()=>favBox(FAV.list().map(i=>{const t=T.findIndex(t=>tid(t)===i),u=U.findIndex(u=>uid(u[0])===i),p=P.find(p=>pid(p)===i);return t>=0?line('#/t/'+t,T[t].n,'チーム'):u>=0?line('#/univ/'+u,U[u][0],`大学駅伝を走った選手 ${U[u][1].length}人`):p?row(p,{team:1}):''}).join(''));
const row=(p,o={})=>`<a class="row" href="#/p/${p.id}"><span${o.leg?` class="ly2${yomi(p)?' y':''}"`:''}>${o.leg?`<span class="legn">${p.s?p.s+'区':''}</span><span>`:''}${ym(p)}<b>${h(p.n)}</b>${favStar(pid(p))}${p.on?'<i class="tag" style="font-style:normal">当日変更</i>':''}${o.team?`<small>${h(T[p.t].n)}　${leg(p)}${age(p)?'　'+ages(p):''}</small>`:p.off||age(p)?`<small>${[p.off?'当日の変更で外れました':'',ages(p)].filter(Boolean).join('　')}</small>`:''}${rline(p)}${hk(p,o.all)}${o.leg?'</span>':''}</span><span aria-hidden="true">›</span></a>`;
const src=(...a)=>`<p class="src">出典：${a.map(([u,n])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('、')}</p>`;
const sT=[TBS,'TBS NEWS DIG'],sH=[HAK,'箱根駅伝公式サイト'],sZ=[ZEN,'全日本大学駅伝公式サイト'],sI=[IZU+'data/index.html','出雲駅伝公式サイト'];
const chg=f=>{const c=CHANGES.filter(f);return c.length?`<h3 class="grade">当日の変更</h3><ul class="list">${c.map(x=>`<li>${h(x.team)} ${x.sec}区<br>${h(x.out)} から <b>${h(x.in)}</b> へ</li>`).join('')}</ul>`:''};
const sun=`<svg viewBox="0 -26 390 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="300" cy="104" r="38" fill="#d3222f"/><path d="M0 224v-52l40-22 30 10 34-34 22 12 26-30 20 16 22-10 34 40 30-8 40 34 40-12 52 30v26z" fill="#3d5f86"/><path d="M0 224v-26q70-22 150-8t240-8v42z" fill="#27435f"/><path d="M0 224v-12q90-12 200-3t190-5v20z" fill="#fffaf3"/></svg>`;
const n1=P.filter(p=>p.k.length).length;
const ARN='拠点が確認できないチームは、会社などがある都道府県をのせています。';
function topPage(){return `<header class="hero">${sun}<div><h1>ニューイヤー駅伝<br>選手ガイド</h1><p>2027年1月1日 9:15スタート</p></div></header>
 <p class="lead">第71回全日本実業団対抗駅伝競走大会に出る37チーム、${P.length}人の区間と、箱根駅伝、全日本大学駅伝、出雲駅伝での記録がわかります。箱根を走った選手は${n1}人います。</p>
 ${resTop()}${liveLink}
 <form class="find" onsubmit="location.hash='#/search/'+encodeURIComponent(this.q.value);return false"><input name="q" type="search" aria-label="選手やチームをさがす" placeholder="選手名、チーム、大学"><button>さがす</button></form>
 <p class="more"><a href="#/search">大学時代の記録でしぼる ›</a></p>
 ${favs()}
 <section><p class="wait">${h(UPDATED)}当日の変更で、走る選手が変わることがあります。</p>${chg(()=>1)}</section>
 <section><h2>出場する37チーム</h2><div class="chips reg" role="radiogroup" aria-label="地域でしぼる">${['',...REG].map(g=>`<label><input type="radio" name="reg" value="${g}"${g===reg?' checked':''} onchange="regs(this.value)"><span>${g||'すべて'}<i>${T.filter(t=>!g||t.a[0]===g).length}</i></span></label>`).join('')}</div><ul class="teams" id="tl"></ul><p class="src">地域は、予選の地区です。都道府県は、チームが活動する拠点です。${ARN}</p>${src(sT,sH,sZ,sI)}</section>
 <section class="share"><button type="button" onclick="share(this)">このサイトを共有する</button></section>
 ${banner}`}
const banner=`<a class="bnr" href="../"><svg viewBox="0 0 390 120" preserveAspectRatio="xMaxYMax meet" aria-hidden="true"><circle cx="358" cy="24" r="16" fill="#d3222f"/><g transform="translate(76 26) scale(.8)"><path d="M196 120l72-68q6-5 12 0 6-4 12 1l78 67z" fill="#3d5f86"/><path d="M252 67l16-15q6-5 12 0 6-4 12 1l16 14-9-2-6 7-8-8-7 9-7-8-8 6-4-7z" fill="#fff"/></g><path d="M-900 120v-8q1000-14 1300-6v14z" fill="#27435f"/></svg><span><small>1月2日・3日は箱根駅伝</small><b>箱根駅伝選手ガイド</b><i>21チーム、336人を紹介 ›</i></span></a>`;
const LINKS=[['大会',[['ニューイヤー駅伝 公式サイト（TBS）','https://www.tbs.co.jp/newyearekiden/'],['TBS陸上の公式X（@athleteboo）','https://x.com/athleteboo'],['日本実業団陸上競技連合','http://www.jita-trackfield.jp/'],['区間エントリーの記事（TBS NEWS DIG）',TBS]]],
['大学駅伝の記録',[['箱根駅伝 公式サイト',HAK],['全日本大学駅伝 公式サイト','https://daigaku-ekiden.com/'],['出雲駅伝 公式サイト',IZU]]],
['サイト主（きまぐれなやつ）',[['動画「箱根を沸かせた9人、元日はどこを走る？」','https://youtube.com/shorts/nayhpVDM4rU'],['動画「我が母の注目選手たち！」','https://youtube.com/shorts/7nCLJMwfw9o'],['YouTubeチャンネル','https://www.youtube.com/@kimagurenayatsu'],['X（@kimagurena82）','https://x.com/kimagurena82']]]];
const linkPage=()=>`<section><h1 style="font-size:30px">リンク集</h1></section>${LINKS.map(([k,a])=>`<section><h2>${k}</h2><ul class="list">${a.map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul></section>`).join('')}`;
async function share(b){const url='https://kimagurenayatsu.github.io/hakone-guide/newyear/';try{if(navigator.share)await navigator.share({title:'ニューイヤー駅伝選手ガイド',url});else{await navigator.clipboard.writeText(url);b.textContent='リンクをコピーしました'}}catch(e){if(e.name!=='AbortError')b.textContent=url}}
function team(t){const r=t.ps.filter(p=>p.s).sort((a,b)=>a.s-b.s),s=t.ps.filter(p=>!p.s);
 return `<header class="band"><a class="back" href="#/">‹ チームをえらぶ</a><h1>${h(t.n)}</h1>${rt(t)?`<p class="rb">今回の結果　<b>${rt(t)[0]?`総合${rt(t)[0]}位`:'順位なし'}</b>　${jt(rt(t)[1])}${/NGR/.test(rt(t)[2])?' <i class="nr">大会新</i>':''}</p>`:''}<p>${h(t.note)}</p><p>${h(t.a[0])}地区　${h(t.a[2])}<small>${t.a[4]?'（会社などの所在地）':'（活動の拠点）'}</small></p>${favBtn(tid(t))}</header>
 <section style="padding-top:0"><h2>区間</h2>${r.map(p=>row(p,{leg:1})).join('')}${chg(c=>c.team===t.n)}</section>
 <section><h2>補欠</h2>${s.map(p=>row(p)).join('')}<p class="src">${AGN}</p>${src(sT,sH,sZ,sI,['https://gold.jaic.org/jaic/res2027/nyeki/pcsp/rel001.html','大会の公式リスト（地区）'],[t.a[3],(t.a[4]?'所在地':'活動の拠点')])}</section>`}
function player(p){const t=T[p.t],ids=[...new Set(p.k.map(x=>x[5]))];
 return `<header class="band"><a class="back" href="#/t/${p.t}">‹ ${h(t.n)}</a>${yomi(p)?`<p class="yk">${h(yomi(p))}</p>`:''}<h1 style="font-size:38px">${h(p.n)}</h1>${age(p)?`<p>${ages(p)}（1月3日時点）</p>`:''}${favBtn(pid(p))}</header>
 <section style="padding-top:0"><h2>今回の区間</h2>${p.s?`<p class="big"><b class="num">${p.s}区</b><a href="#/sec/${p.s}">${WAY[p.s-1][0]} ${WAY[p.s-1][1]}</a></p>${rp(p)?`<p class="say">${rpos(rp(p))}　${jt(rp(p)[1])}${nrec(rp(p)[3])}</p>`:''}`:`<p class="wait">${p.off?'当日の変更で外れました。':'補欠です。当日の変更で走ることがあります。'}</p>`}${src(...(rp(p)?[sR]:[]),...(age(p)?[sT,age(p)[1]?[AGESRC[age(p)[1]-1][1],AGESRC[age(p)[1]-1][0]+'（年齢）']:['https://www.hakone-ekiden.jp/topics/','箱根駅伝公式サイトのエントリー一覧（年齢）']]:[sT]))}</section>
 ${p.dup?'<section><h2>大学駅伝のあしあと</h2><p class="wait">同じ名前の選手が2つの大学にいて、どちらの記録か確認できていないため、のせていません。</p></section>':foot(p)}`}
// 大学駅伝の記録。y は大会の回を年に直す数
const res=(x,y,m,u)=>`<li>第${x[0]}回（${x[0]+y}年） <b>${x[1]}区</b> ${x[2]?`区間${x[2]}位`:m}<br>${h(x[4])}${u?`　${h(x[3])}`:''}</li>`;
const uniq=a=>[...new Map(a.map(x=>[x[0],x])).values()];
function foot(p){const all=[...p.k,...p.z,...p.m];
 if(!all.length)return `<section><h2>大学駅伝のあしあと</h2><p>箱根、全日本、出雲の区間成績に、同じ名前は見つかりませんでした。${/[ァ-ヶ]{3}/.test(p.n)?'大会の記録では別の書き方で載っていることがあるため、出場の有無は確認できていません。':''}</p>${src(sH,sZ,sI)}</section>`;
 const u=new Set(all.map(x=>x[3])).size>1,ids=[...new Set(p.k.map(x=>x[5]))],none='<p>記録は見つかりませんでした。</p>';
 const sec=(t,b)=>`<section><h2>${t}</h2>${b}</section>`,ul=(a,y,m)=>`<ul class="list">${a.map(x=>res(x,y,m,u)).join('')}</ul>`;
 return `<section><h2>学生時代の所属</h2><p class="say">${h(p.u.join('、'))}</p><p class="src">大学駅伝を走ったときのチームです。</p></section>`
 +sec('箱根のあしあと',p.k.length?ul(p.k,1924,'参考記録')+src(...ids.map((r,i)=>[HAK+'record06.php?rid='+r,'箱根駅伝公式サイトの選手ページ'+(ids.length>1?i+1:'')])):none)
 +sec('全日本のあしあと',(p.z.length?ul(p.z,1968,'順位なし'):none)+'<p class="src">調べたのは第44回（2012年）からです。</p>'+src(sZ))
 +sec('出雲のあしあと',p.m.length?ul(p.m,1988,'順位なし')+src(...uniq(p.m).map(x=>[izu(x[0],x[1]),`第${x[0]}回の記録`])):none+src(sI))}
// その区間を走る選手のうち、お気に入りの人数
const favs7=n=>P.filter(p=>p.s===n&&isFav(p)).length;
let only=false,reg='';
function regs(v){reg=v;teamList()}
const teamList=()=>{document.getElementById('tl').innerHTML=T.map((t,i)=>reg&&t.a[0]!==reg?'':`<li><a href="#/t/${i}"><b>${h(t.n)}</b><small>${h(t.a[1])}</small><small>箱根経験者 ${t.ps.filter(p=>p.k.length).length}人</small></a></li>`).join('')};
function sec(n){const w=WAY[n-1],L=T.map(t=>t.ps.find(p=>p.s===n)).filter(Boolean).sort((a,b)=>RES?((rp(a)||[])[0]||99)-((rp(b)||[])[0]||99):0),K=L.filter(p=>p.k.length);
 return `<header class="sech"><h1>${n}区</h1><p class="big"><b class="num">${w[0]}</b><span>${w[1]}</span></p></header><div class="pick p7">${WAY.map((_,i)=>`<a href="#/sec/${i+1}" ${i+1===n?'aria-current="page"':''} aria-label="${i+1}区${favSay(favs7(i+1))}">${i+1}${favNum(favs7(i+1))}</a>`).join('')}</div>
 <section><h2>${n}区を${RES?"走った":"走る"}選手</h2><label class="tgl"><input type="checkbox" ${only?'checked':''} onchange="only=this.checked;const y=scrollY;go();scrollTo(0,y)">箱根を走った選手だけ（${K.length}人）</label>${favFirst(only?K:L,isFav,p=>row(p,{team:1}))}${chg(c=>c.sec===n)}<p class="src">${AGN}</p>${src(sT,sH,sZ,sI)}</section>`}
const U=[...new Set(P.flatMap(p=>p.u))].map(u=>[u,P.filter(p=>p.u.includes(u))]).sort((a,b)=>SEL.test(a[0])-SEL.test(b[0])||b[1].length-a[1].length);
function univ(i){const x=U[i];if(!x)return `<section><h1 style="font-size:30px;margin-bottom:8px">大学からさがす</h1><p class="sum">箱根、全日本、出雲のどれかを走ったときの大学で分けています。</p><ul class="teams">${U.map((u,i)=>`<li><a href="#/univ/${i}"><b>${h(u[0])}</b><small>${u[1].length}人</small></a></li>`).join('')}</ul>${src(sH,sZ,sI)}</section>`;
 return `<header class="band"><a class="back" href="#/univ">‹ 大学をえらぶ</a><h1>${h(x[0])}</h1><p>${SEL.test(x[0])?'連合や選抜チームで走り、大学がわからない選手':'大学駅伝を走った選手'} ${x[1].length}人</p>${SEL.test(x[0])?'':favBtn(uid(x[0]))}</header><section style="padding-top:0">${[...x[1]].sort((a,b)=>!a.s-!b.s||a.s-b.s).map(p=>row(p,{team:1})).join('')}${src(sT,sH,sZ,sI)}</section>`}
// さがす：言葉と、大学時代の出場記録（大会、大学、区、順位）でしぼる
const F={q:'',r:[],u:'',s:0,m:0},RACE=[['k','箱根',10],['z','全日本',8],['m','出雲',6]];
const on=()=>F.r.length||F.u||F.s||F.m;
const match=p=>{const ok=x=>(!F.u||x[3]===F.u)&&(!F.s||x[1]===F.s)&&(!F.m||x[2]&&x[2]<=F.m),has=k=>p[k].some(ok);return F.r.length?F.r.every(has):RACE.some(r=>has(r[0]))};
const opt=(v,t,c)=>`<option value="${h(v)}"${v===c?' selected':''}>${h(t)}</option>`;
function search(){return `<section><h1 style="font-size:30px;margin-bottom:14px">さがす</h1><div class="find" style="margin:0"><input id="q" type="search" value="${h(F.q)}" aria-label="選手やチームをさがす" placeholder="選手名、チーム、大学"></div>
 <p class="more" style="padding:12px 0 0"><a href="#/univ">大学の一覧から選ぶ ›</a></p>
 <div class="flt"><h2>大学時代の記録でしぼる</h2><div class="chips" role="group" aria-label="走った大会">${RACE.map(r=>`<label><input type="checkbox" value="${r[0]}"${F.r.includes(r[0])?' checked':''}><span>${r[1]}</span></label>`).join('')}</div>
 <div class="sels"><label>大学<select id="fu">${opt('','すべて',F.u)}${U.map(u=>opt(u[0],u[0],F.u)).join('')}</select></label><label>走った区<select id="fs">${opt(0,'すべて',F.s)}${[...Array(10)].map((_,i)=>opt(i+1,i+1+'区',F.s)).join('')}</select></label><label>区間順位<select id="fm">${[[0,'すべて'],[1,'1位'],[3,'3位以内'],[10,'10位以内']].map(x=>opt(...x,F.m)).join('')}</select></label></div>
 <button type="button" id="fc">しぼり込みを消す</button></div><p id="cnt" role="status"></p><div id="res"></div></section>`}
function bind(){const g=i=>document.getElementById(i);g('q').oninput=e=>{F.q=e.target.value;hits()};
 $.querySelectorAll('.chips input').forEach(c=>c.onchange=()=>{F.r=[...$.querySelectorAll('.chips input:checked')].map(x=>x.value);hits()});
 g('fu').onchange=e=>{F.u=e.target.value;hits()};g('fs').onchange=e=>{F.s=+e.target.value;hits()};g('fm').onchange=e=>{F.m=+e.target.value;hits()};
 g('fc').onclick=()=>{F.r=[];F.u='';F.s=F.m=0;$.querySelectorAll('.chips input').forEach(c=>c.checked=false);g('fu').value='';g('fs').value=g('fm').value=0;hits()};hits()}
const AL={青学:'青山学院',日体:'日本体育',農:'東京農業',東農:'東京農業',中:'中央',早:'早稲田',明:'明治',順:'順天堂',駒:'駒沢',山学:'山梨学院'};
function hits(){const k=key(F.q),r=document.getElementById('res'),c=document.getElementById('cnt');document.getElementById('fc').hidden=!on();c.textContent='';
 const uk=k.replace(/大学?$/,'')||k,al=AL[uk]||uk,us=k?U.map((u,i)=>[u,i]).filter(([u])=>key(u[0]).includes(al)):[];
 if(on()){const tm=T.map(t=>tq(t,k)),un=us.map(([u])=>u[0]),L=P.filter(p=>match(p)&&(!k||p.q.includes(k)||tm[p.t]||p.u.some(u=>un.includes(u))));
  c.innerHTML=`<b>${L.length}人</b>が見つかりました`;const m=k&&!un.length&&!tm.includes(true)?mo(k,P.filter(match).filter(p=>!L.includes(p)),L.length):'';r.innerHTML=(L.length?'':m)+L.map(p=>row(p,{team:1,all:1})).join('')+(L.length?m:'');return}
 if(!k){r.innerHTML='<p class="src">選手の名前は、ひらがなでもさがせます。大会を2つ以上えらぶと、その全部を走った選手が出ます。</p>';return}
 const ts=T.map((t,i)=>[t,i]).filter(([t])=>tq(t,k)),ps=P.filter(p=>p.q.includes(k));
 const m=ts.length||us.length?'':mo(k,P.filter(p=>!ps.includes(p)),ps.length);
 r.innerHTML=(ps.length?'':m)+(ts.map(([t,i])=>`<a class="row" href="#/t/${i}"><span><b>${h(t.n)}</b><small>チーム　${h(t.a[1])}</small></span><span aria-hidden="true">›</span></a>`).join('')+us.map(([u,i])=>`<a class="row" href="#/univ/${i}"><span><b>${h(u[0])}</b><small>大学駅伝を走った選手 ${u[1].length}人</small></span><span aria-hidden="true">›</span></a>`).join('')+ps.map(p=>row(p,{team:1})).join('')||'<p>見つかりませんでした。名字だけでもさがせます。</p>')+(ps.length?m:'')}
const LIVE={res:()=>!!RES,days:[{name:'大会',at:'2027-01-01T09:15+09:00',end:'群馬県庁',legs:[[1,'9:50'],[2,'10:50'],[3,'11:35'],[4,'11:55'],[5,'12:40'],[6,'13:05'],[7,'14:00']]}],
 go:[['ニューイヤー駅伝 公式サイト','中継するTBSの公式サイト','https://www.tbs.co.jp/newyearekiden/'],['TBS陸上のX','@athleteboo','https://x.com/athleteboo'],['日本実業団陸上競技連合','大会のあとに、公式の記録がのるサイト','http://www.jita-trackfield.jp/']],
 note:'第70回（2026年）の記録から計算し、5分きざみにしています。今回は6区と7区の距離が前回とちがうため、6区の終わりは距離で計算した時刻です。出典：<a href="http://www.jita-trackfield.jp/topics/in-p-2/" target="_blank" rel="noopener">日本実業団陸上競技連合</a>',
 fav:favs7,rows:n=>favFirst(T.map(t=>t.ps.find(p=>p.s===n)).filter(Boolean),isFav,p=>row(p,{team:1}))};
LIVE.days[0].legs.forEach(l=>l.push(`${WAY[l[0]-1][1]} ${WAY[l[0]-1][0]}`));
function go(){const [,p,a]=location.hash.split('/');let v=a,c='top';try{v=a&&decodeURIComponent(a)}catch{}
 const id=/^\d+$/.test(v)?+v:-1;
 if(p==='t'&&T[id])$.innerHTML=team(T[id]);else if(p==='p'&&P[id])$.innerHTML=player(P[id]);
 else if(p==='sec'){c='sec';$.innerHTML=sec(Math.min(7,Math.max(1,id)))}
 else if(p==='live'){c='live';$.innerHTML=livePage(LIVE)}
 else if(p==='result'&&RES)$.innerHTML=resPage();
 else if(p==='links'){c='links';$.innerHTML=linkPage()}
 else if(p==='univ'){c='search';$.innerHTML=univ(id)}
 else if(p==='search'){c='search';if(v){Object.assign(F,{q:v,r:[],u:'',s:0,m:0});history.replaceState(history.state,'','#/search')}$.innerHTML=search();bind()}
 else{$.innerHTML=topPage();teamList()}
 document.querySelectorAll('.tab a').forEach(x=>x.dataset.p===c?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));scrollTo(0,0);
 const H=$.querySelector('h1');document.title=($.querySelector('.hero')?'':H.innerText+'｜')+'ニューイヤー駅伝選手ガイド'}
// 戻ったときに、検索の言葉、しぼり込み、「箱根を走った選手だけ」も元どおりにする
backInit({draw:go,get:()=>({F:{...F},only,reg}),set:s=>{if(s){Object.assign(F,s.F);only=s.only;reg=s.reg||''}}});liveWatch(LIVE,go);
