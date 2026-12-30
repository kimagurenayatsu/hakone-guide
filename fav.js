'use strict';
// お気に入り（箱根とニューイヤー駅伝の両方で使う）。この端末のブラウザの中だけに保存し、どこにも送らない
function favStore(name){
  let list=[];
  try{const v=JSON.parse(localStorage.getItem(name));if(Array.isArray(v))list=v.filter(x=>typeof x==='string')}catch(e){/* 読めないときは、空から始める */}
  return {list:()=>list,has:id=>list.includes(id),
    toggle(id){list=list.includes(id)?list.filter(x=>x!==id):[...list,id];try{localStorage.setItem(name,JSON.stringify(list))}catch(e){/* 保存できなくても、開いている間は使える */}}};
}
const favEsc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const favText=on=>on?'★ お気に入りに入っています':'☆ お気に入りに入れる';
const favBtn=id=>`<button type="button" class="fvb" data-fav="${favEsc(id)}" aria-pressed="${FAV.has(id)}">${favText(FAV.has(id))}</button>`;
const favStar=id=>FAV.has(id)?'<i class="star" role="img" aria-label="お気に入り">★</i>':'';
// items は、保存した順に並べた一覧のHTML
const favBox=items=>`<section class="favs"><h2>お気に入り</h2>${items||'<p class="src">選手やチーム、大学のページの「☆ お気に入りに入れる」を押すと、ここに並びます。</p>'}${items?'<p class="src">この端末のブラウザの中だけに保存しています。</p>':''}</section>`;
document.addEventListener('click',e=>{const b=e.target.closest('.fvb');if(!b)return;FAV.toggle(b.dataset.fav);const on=FAV.has(b.dataset.fav);b.setAttribute('aria-pressed',on);b.textContent=favText(on)});
// 一覧のうち、お気に入りを上にまとめて強調する。is は、お気に入りに当たるかどうか
const favFirst=(a,is,draw)=>{const f=a.filter(is),r=a.filter(x=>!is(x));return f.length?`<div class="fvg"><h3 class="grade">★ お気に入り</h3>${f.map(draw).join('')}</div>${r.length?`<h3 class="grade">ほかの選手</h3>${r.map(draw).join('')}`:''}`:r.map(draw).join('')};
