const R='/home/claude/bible-zukan/';global.window={};
require(R+'audio.js');require(R+'audio2.js');require(R+'tour.js');require(R+'nt/data.js');require(R+'nt/detail.js');try{require(R+'nt/detail2.js')}catch(e){}
const strip=s=>String(s).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const sent=t=>(t.match(/[^。！？]+[。！？」』）]*|[^。！？]+$/g)||[t]).map(s=>s.trim()).filter(Boolean);
const jobs={};
// OT people: items like auParse
for(const id of Object.keys(window.SCRIPTS)){const segs=[];
 window.SCRIPTS[id].forEach(l=>{
  if(l==='~')segs.push({k:'p',u:[]});
  else if(l[0]==='#'){const t=l.slice(1);segs.push({k:'h',u:t==='まめ知識'?['まめ知識です。']:t==='考えてみよう'?['考えてみましょう。']:[]})}
  else if(l[0]==='>'){const [t,r]=l.slice(1).split('|');segs.push({k:'v',u:[...sent(t),r+'。']})}
  else segs.push({k:'n',u:sent(l)})});
 jobs['ot_'+id]={voice:'tobu',segs}}
jobs.ot_tour={voice:'tobu',segs:window.TOUR.map(x=>({k:'n',u:sent(x[1])}))};
// NT people
const byId={};window.NT_PEOPLE.forEach(p=>byId[p.id]=p);
for(const id of window.NT_VOICE){const p=byId[id],D=window.NT_DETAIL[id];if(!D){console.error('nodetail',id);continue}
 const segs=[];
 segs.push({k:'n',u:[strip(p.n)+'。',...sent(strip(p.one))]});
 segs.push({k:'v',u:['聖書のことば。',...sent(strip(D.q)),strip(D.qr)+'。']});
 segs.push({k:'n',u:['どんな人？',...D.intro.flatMap(t=>sent(strip(t)))]});
 segs.push({k:'n',u:['あゆみ。',...D.life.flatMap(l=>[strip(l[0])+'。',...sent(strip(l[1])),...(l[2]?sent(strip(l[2])):[])])]});
 segs.push({k:'n',u:['家族・仲間。',...D.fam.map(f=>strip(f[0])+'、'+(byId[f[1]]?strip(byId[f[1]].n):strip(f[1]))+'。')]});
 segs.push({k:'n',u:['まめ知識。',...sent(strip(D.tri))]});
 segs.push({k:'n',u:['クイズ。',...sent(strip(D.quiz[0])),D.quiz[1].map(strip).join('、')+'。']});
 jobs['nt_'+id]={voice:'ueda',segs}}
const Y=window.YOMI.map(([a,b])=>typeof a==='string'?{s:a,b}:{r:a.source,f:a.flags,b});
require('fs').writeFileSync('/home/claude/vg/jobs.json',JSON.stringify({jobs,yomi:Y},null,0));
console.log(Object.keys(jobs).length);
