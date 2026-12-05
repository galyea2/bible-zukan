// 旧約の残りの人物の音声台本を、ページのデータ（data.js）から作る → audio2.js
const R=__dirname+'/../../';global.window={};
require(R+'data.js');require(R+'audio.js');
const P=window.PEOPLE,S=window.SCRIPTS,by={};P.forEach(p=>by[p.id]=p);
const nm=p=>p.n.replace(/（.*）/,'');
const end=t=>/[。！？」]$/.test(t)?t:t+'。';
const out={};
for(const p of P){ if(S[p.id])continue;
  const L=['#はじめに',`${nm(p)}。`+end(p.one)];
  L.push('#聖書のことば','聖書のことばです。',`>${p.q}|${p.qr}`);
  L.push('#あゆみ','あゆみです。',...p.life.map(l=>`${l[1]}。`+end(l[2])));
  if(p.fam.length)L.push('#家族・仲間','家族と仲間です。'+p.fam.map(f=>`${f[0]}、${by[f[1]]?nm(by[f[1]]):f[1]}。`).join(''));
  L.push('#まめ知識',end(p.tri));
  L.push('#クイズ','クイズです。'+end(p.quiz[0].replace(/？$/,'？')),p.quiz[1].join('、')+'。','答えは、ページのクイズで確かめてみてください。');
  out[p.id]=L;
}
const js='// 自動生成：tools/voice/ot_auto.js（data.js の内容から作った音声の台本）\nObject.assign(window.SCRIPTS,'+JSON.stringify(out,null,0).replace(/\],"/g,'],\n"')+');\n';
require('fs').writeFileSync(R+'audio2.js',js);
console.log(Object.keys(out).length);
