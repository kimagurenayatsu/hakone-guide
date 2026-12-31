'use strict';
// 「もしかして：」（箱根とニューイヤー駅伝の両方で使う）。似た字、似た読み、1文字ちがいの選手を数人だけ出す
// 似た形の字と、読みが同じことの多い字。同じ組の中のちがいは、小さなちがいとして数える
const MS_K='大太犬 粟栗 土士 未末 千干 白臼 鳥島嶋 若苦 萩荻 菅管萱 掘堀 牛午 木本 池地 田由 坂板阪 崎埼 福副 輝揮 沼沿 間問 塚家 古吉 東藤 安阿 部倍辺 川河 中仲 佐左 沢澤 岡丘 斉済 原源 橋端 伊井 祐裕佑悠優勇雄友侑結有 翔祥昇将奨渉 陽洋遥葉暢 太汰多 斗人都登翔 介輔助祐佑亮 郎朗 也哉弥矢耶 樹紀輝希貴基生暉己喜 真慎信晋伸槙 健賢謙憲建研 涼亮遼凌諒良瞭 拓卓匠巧琢 直尚 智知朋友具 響恭 彰章明晃昭聡 隆孝貴崇高 蒼葵碧青 駿俊瞬竣隼舜 航渡 浩弘宏裕寛博大洋 龍竜隆琉流 廉蓮連 颯爽 圭慶啓恵敬桂佳 一市壱 成誠政聖清 正雅将昌真 吾悟梧 馬真摩磨 空宙 飛斐 光晄 武剛豪毅 文史 康泰靖'.split(' ');
const MS_R=['カガ','キギ','クグ','ケゲ','コゴ','サザ','シジ','スズヅツ','セゼ','ソゾ','タダ','チヂジ','テデ','トド','ハバパ','ヒビピ','フブプ','ヘベペ','ホボポ','アァ','イィエ','ウゥオー','エェ','オォ','ヤャ','ユュ','ヨョ','ッツ','ワハ','オヲ','ンム','ーア','ーイ','ーエ','ーオ'];
const msIn=(L,a,b)=>L.some(g=>g.includes(a)&&g.includes(b));
// 文字のちがいの大きさ。似た字は0.5、のばす音と小さい「ッ」のぬけも0.5、ほかは1
function msDist(a,b,L){
  const soft=c=>L===MS_R&&'ーウッ'.includes(c)?.5:1,D=[[0]];
  for(let j=1;j<=b.length;j++)D[0][j]=D[0][j-1]+soft(b[j-1]);
  for(let i=1;i<=a.length;i++){D[i]=[D[i-1][0]+soft(a[i-1])];
    for(let j=1;j<=b.length;j++){const x=a[i-1],y=b[j-1];
      D[i][j]=Math.min(D[i-1][j]+soft(x),D[i][j-1]+soft(y),D[i-1][j-1]+(x===y?0:msIn(L,x,y)?.5:1));
      if(i>1&&j>1&&x===b[j-2]&&a[i-2]===y)D[i][j]=Math.min(D[i][j],D[i-2][j-2]+1)}}
  return D[a.length][b.length];
}
const msKana=s=>s.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96));
// q：整えた検索の言葉。list：[{p:選手, n:整えた名前, f:整えた名字, r:[名字の読み, 名前の読み]}]。hit：ぴったり見つかった人数
function moshi(q,list,hit,max=5){
  q=msKana(q);if(q.length<2||q.length>14||hit>5)return [];
  const kana=/^[ァ-ヶー]+$/.test(q),l=q.length,out=[];
  for(const x of list){let d=9;
    if(kana){const lim=l<4?.5:l<7?1:1.5;
      for(const [t,m] of [[x.r[0],lim],[x.r.join(''),lim],[x.r[1]||'',lim]]){if(!t||Math.abs(t.length-l)>2)continue;const e=msDist(q,t,MS_R);if(e<=m)d=Math.min(d,e)}
      if(d>2&&x.r[1]&&l>x.r[0].length+1&&x.r[0].length>1&&q.startsWith(x.r[0]))d=2;
    }else{const full=msDist(q,x.n,MS_K);if(full<=(l<3?.5:l<4?1:1.5))d=full;
      if(l<4&&x.n.length>l)d=Math.min(d,msDist(q,x.n.slice(0,l),MS_K)<=.5?.5:9);
      if(d>2&&x.f&&x.f.length>1&&l>x.f.length&&q.startsWith(x.f))d=2}
    if(d>0&&d<=(hit?.5:2))out.push([d,x.p]);
  }
  // いちばん近い人と同じくらい近い人だけにする。2は、名字だけが合っている人
  out.sort((a,b)=>a[0]-b[0]);return out.filter(x=>x[0]<=out[0][0]+(out[0][0]===1?.5:0)).slice(0,max).map(x=>x[1]);
}
// item：選手 → [行き先, 名前, 所属]
const moshiBox=(L,item)=>L.length?`<div class="mo"><b>もしかして：</b>${L.map(p=>{const[u,n,s]=item(p).map(favEsc);return `<a href="${u}">${n}<small>${s}</small></a>`}).join('')}</div>`:'';
