// 12/29の区間発表と、当日の変更はここだけ直す
window.ENTRY={
  announced:false,           // 発表を入れたら true
  updated:'',                // 例 '12月29日 17:00'
  // 例 '青山学院大学':{'1区':'小河原陽琉','2区':'飯田 翔大'}
  sections:{},
  // 例 {team:'青山学院大学',sec:'4区',out:'○○',in:'△△',day:'1月2日'}
  changes:[]
};
