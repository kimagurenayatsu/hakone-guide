'use strict';
// 元のページの元の位置に戻る（箱根とニューイヤー駅伝の両方で使う）。
// 履歴の1つずつに番号を付け、見ていた位置、検索の言葉、しぼり込みをこのタブの中だけに覚えておく
// o.draw：いまのアドレスのページを書く。o.get：ページの入力を読む。o.set：入力を戻す（新しく開いたときは null）
function backInit(o){
  const mem={},put=(k,v)=>{mem[k]=v;try{sessionStorage.setItem('bk:'+k,JSON.stringify(v))}catch(e){/* 保存できなくても、開いている間は戻れる */}},
    take=k=>{if(mem[k])return mem[k];try{return JSON.parse(sessionStorage.getItem('bk:'+k))}catch(e){return null}};
  const norm=x=>x==='#'||!x?'#/':x,mark=s=>{try{history.replaceState(s,'')}catch(e){/* 番号を付けられないときは、いちばん上から出す */}};
  let cur=null,at='',y=0,hit=null;
  const btn=document.createElement('button');btn.type='button';btn.className='bk';btn.textContent='‹ もどる';btn.onclick=()=>history.back();document.body.append(btn);
  const save=()=>{if(cur)put(cur.k,{y,hit,f:o.get()})};
  // 前に見ていた位置へ。押した行が同じ高さに来るように合わせる（お気に入りが増えて、ずれたときのため）
  const put2=s=>{scrollTo(0,s.y);if(s.hit){const d=[...document.querySelectorAll('main a')].filter(a=>a.getAttribute('href')===s.hit[0]).map(a=>a.getBoundingClientRect().top-s.hit[1]).sort((a,b)=>Math.abs(a)-Math.abs(b))[0];if(d)scrollBy(0,d)}y=scrollY};
  function nav(first){
    if(!first)save();
    let s=history.state;const old=s&&s.k?take(s.k):null;
    if(!s||!s.k){s={k:Date.now().toString(36)+Math.random().toString(36).slice(2,7),d:cur?cur.d+1:0,p:cur?at:''};mark(s)}
    cur=s;hit=null;o.set(old&&old.f);o.draw();at=norm(location.hash);
    btn.hidden=!s.d;document.body.classList.toggle('hasbk',!!s.d);
    if(old)put2(old);else{scrollTo(0,0);y=0}
    if(first&&old&&document.fonts){const y0=y;document.fonts.ready.then(()=>{if(Math.abs(scrollY-y0)<2)put2(old)})}
  }
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  addEventListener('scroll',()=>{y=scrollY},{passive:true});
  addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;
    y=scrollY;const u=a.getAttribute('href');hit=a.closest('main')?[u,a.getBoundingClientRect().top]:null;
    // 「‹ チーム」などの行き先が、すぐ前に見ていたページなら、そこへ戻る
    if(a.classList.contains('back')&&cur.d&&norm(cur.p)===norm(u)){e.preventDefault();history.back()}});
  addEventListener('hashchange',()=>nav());
  // 同じページのリンクを押すと番号が消えるので、付け直す
  addEventListener('popstate',()=>{if(!history.state&&norm(location.hash)===at)mark(cur)});
  addEventListener('pagehide',save);
  nav(1);
}
