// エゼキエル特集：文章で読む生涯＋時代と地域（イラストは img/ezekiel/s*.webp）
window.EZF={
 lead:'エルサレムの祭司の家に生まれ、遠いバビロンへ連れて行かれたエゼキエル。ふるさとも神殿も失った人々に、神さまのことばを語りつづけました。',
 life:[
  {y:'前623年ごろ',t:'祭司の家に生まれる',img:'s2-c',f:'50% 4%',
   p:'祭司ブジの子として、エルサレムの神殿に仕える家に生まれました（1章3節）。'},
  {y:'前597年',t:'バビロンへ連れて行かれる',img:'x-march',f:'50% 50%',
   p:'25歳ごろ、ヨヤキン王たちとともにバビロンへ。ケバル川のほとりの村テル・アビブで暮らします（3章15節）。'},
  {y:'前593年',t:'30歳、神の幻を見る',img:'s1-c',f:'50% 30%',
   q:'天が開けて、神の幻を見た。',qr:'1章1節',
   p:'神殿から遠い外国の川べりで、輝く主の栄光を見ました。神さまはどこにでもおられるのです。'},
  {y:'前593年〜',t:'見守る者として語る',img:'s4-b',f:'50% 40%',
   q:'人の子よ、わたしはあなたをイスラエルの家のために見守る者とした。',qr:'3章17節',
   p:'町の見張りのように人々に警告し、かわらに町を描くなど体を使った「しるし」でも語りました。'},
  {y:'前588年ごろ',t:'妻を失う',img:'s1-b',f:'15% 92%',
   p:'最愛の妻を突然失います。それは、民がまもなく神殿を失う悲しみを表す「しるし」でした（24章）。'},
  {y:'前586年',t:'エルサレム陥落',img:'s2-b',f:'40% 95%',
   p:'エルサレムと神殿は破壊されました。知らせが届くと（33章21節）、彼のことばは「さばき」から「希望」へ変わります。'},
  {y:'前586年〜',t:'枯れた骨の谷',img:'s5-c',f:'50% 40%',
   q:'息はこれにはいった。すると彼らは生き、その足で立ち、はなはだ大いなる群衆となった。',qr:'37章10節',
   p:'「もう終わりだ」と嘆く民に、神さまは必ずふるさとへ帰すと約束されました。'},
  {y:'前573年',t:'いのちの川の幻',img:'s6-c',f:'20% 45%',
   q:'この川の流れる所では、すべてのものが生きている。',qr:'47章9節',
   p:'新しい神殿から流れ出る川の幻。最後の預言は前571年、その後の生涯はわかっていません。'}
 ],
 timeline:[
  ['前612','アッシリアの都ニネベが陥落',''],
  ['前605','ネブカドネザル王が即位。第1回捕囚（ダニエルたち）',''],
  ['前597','第2回捕囚。エゼキエルもバビロンへ','me'],
  ['前593','エゼキエルが預言者となる','me'],
  ['前586','エルサレムと神殿が破壊される','big'],
  ['前573','エゼキエルが新しい神殿の幻を見る','me'],
  ['前539','ペルシアのキュロス王がバビロンを征服',''],
  ['前538','ふるさとへの帰還が始まる','big']
 ],
 people:[['jeremiah','エルサレムで同じ時代に預言しました。'],
         ['daniel','バビロンの王宮で仕えた若者。'],
         ['nebuchadnezzar','エルサレムを攻めたバビロンの王。']],
 trivia:[
  ['名前の意味','「神が強くしてくださる」'],
  ['「人の子よ」','神さまは90回以上こう呼びかけています。'],
  ['48章の書','前半はさばき、後半は希望のメッセージ。']
 ]
};
window.ezFeature=function(H){const {esc,byId,picS}=H,D=window.EZF,I='img/ezekiel/';
 const X=lo=>((lo-33)*60).toFixed(1),Y=la=>((38-la)*75).toFixed(1),P=a=>a.map(([lo,la])=>X(lo)+','+Y(la)).join(' ');
 const coast=[[33,36.3],[34.0,36.3],[35.0,36.8],[36.17,36.6],[35.95,36.0],[35.78,35.52],[35.85,34.43],[35.5,33.9],[35.2,33.27],[34.98,32.8],[34.75,32.05],[34.45,31.5],[34.2,31.3],[33.8,31.15],[33,31.1]];
 const sea='M0,0 L'+P(coast).split(' ').join(' L')+' L0,'+Y(31.1)+' Z';
 const gulf='M'+P([[47.6,30.0],[48.0,30.4],[48.6,30.2],[49,30.0],[49,29],[47.9,29.0],[47.6,29.5]]).split(' ').join(' L')+' Z';
 const euph=P([[38.6,38],[38.05,36.83],[38.25,36.1],[39.0,35.95],[40.15,35.33],[40.9,34.5],[41.95,34.4],[42.7,33.9],[43.6,33.35],[44.1,32.9],[44.42,32.54],[45.0,32.0],[45.9,31.3],[46.6,31.0],[47.4,30.6],[47.9,30.1]]);
 const tig=P([[41.0,38.0],[42.4,37.3],[43.15,36.36],[43.6,35.4],[44.0,34.5],[44.4,33.4],[45.2,32.5],[46.2,31.9],[47.2,31.2],[47.6,30.7]]);
 const route=P([[35.23,31.78],[35.6,32.6],[36.29,33.51],[36.55,34.45],[36.75,35.13],[37.16,36.2],[38.05,36.6],[38.4,36.0],[39.0,35.9],[40.15,35.25],[40.9,34.45],[41.95,34.32],[42.7,33.82],[43.6,33.27],[44.1,32.82],[44.42,32.54],[45.0,32.25]]);
 const cities=[['エルサレム',35.23,31.78,'big','r'],['ダマスコ',36.29,33.51,'','r'],['リブラ',36.55,34.45,'','r'],['カルケミシュ',38.0,36.83,'','l'],['ハラン',39.03,36.86,'','r'],['ニネベ',43.15,36.36,'','r'],['バビロン',44.42,32.54,'big','l'],['ニップル',45.23,32.13,'','r'],['ツロ',35.2,33.27,'','l']];
 const map=`<svg class="ezmap" viewBox="0 0 960 675" role="img" aria-label="エルサレムからバビロンへの道のりの地図">
  <rect width="960" height="675" fill="#efe2bf"/>
  <path d="M0,${Y(37.2)} Q300,${Y(36.6)} 960,${Y(36.9)} L960,0 L0,0Z" fill="#e3d3a9" opacity=".6"/>
  <path d="${sea}" fill="#a9cbd6"/><path d="${gulf}" fill="#a9cbd6"/>
  <text x="${X(33.5)}" y="${Y(33.6)}" class="sea">地中海</text><text x="${X(48.3)}" y="${Y(29.25)}" class="sea" text-anchor="end">ペルシア湾</text>
  <text x="${X(39.6)}" y="${Y(31.6)}" class="dsrt">アラビアの砂漠</text>
  <ellipse cx="${X(35.5)}" cy="${Y(31.5)}" rx="5" ry="16" fill="#a9cbd6"/><ellipse cx="${X(35.58)}" cy="${Y(32.82)}" rx="4" ry="7" fill="#a9cbd6"/>
  <path d="M${X(35.6)},${Y(33.0)} L${X(35.55)},${Y(31.75)}" stroke="#7fb0c2" stroke-width="2" fill="none"/>
  <polyline points="${euph}" fill="none" stroke="#5f9fb6" stroke-width="5" stroke-linejoin="round"/>
  <polyline points="${tig}" fill="none" stroke="#5f9fb6" stroke-width="4" stroke-linejoin="round"/>
  <text x="${X(40.5)}" y="${Y(35.25)}" class="rv" transform="rotate(-24 ${X(40.5)} ${Y(35.25)})">ユーフラテス川</text>
  <text x="${X(43.75)}" y="${Y(35.2)}" class="rv" transform="rotate(62 ${X(43.75)} ${Y(35.2)})">チグリス川</text>
  <line x1="${X(35.23)}" y1="${Y(31.78)}" x2="${X(44.42)}" y2="${Y(32.54)}" stroke="#8b6b3a" stroke-width="2" stroke-dasharray="3 7" opacity=".7"/>
  <text x="${X(39.6)}" y="${Y(32.35)}" class="dist">直線では約870km</text>
  <polyline class="rt" points="${route}" fill="none" stroke="#c0392b" stroke-width="5" stroke-dasharray="14 9" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="${X(37.3)}" y="${Y(35.1)}" class="rtl">捕囚の人々が歩いた道（約1,400km）</text>
  <path d="M${X(45.0)},${Y(32.25)} m-14,-12 l16,12 l-18,8" fill="none" stroke="#c0392b" stroke-width="5" stroke-linecap="round"/>
  <circle cx="${X(45.05)}" cy="${Y(32.3)}" r="9" fill="#f4c542" stroke="#1d1a17" stroke-width="2.5"/>
  <text x="${X(45.5)}" y="${Y(31.55)}" class="tel" text-anchor="middle">ケバル川・テル・アビブ</text><text x="${X(45.5)}" y="${Y(31.3)}" class="tel2" text-anchor="middle">（場所は推定）</text>
  ${cities.map(([n,lo,la,b,a])=>`<circle cx="${X(lo)}" cy="${Y(la)}" r="${b?8:5}" fill="${b?'#c0392b':'#1d1a17'}" stroke="#fff" stroke-width="2"/><text x="${+X(lo)+(a==='r'?12:-12)}" y="${+Y(la)+5}" text-anchor="${a==='r'?'start':'end'}" class="${b?'cb':'cn'}">${n}</text>`).join('')}
 </svg>`;
 const life=D.life.map((c,i)=>`<li class="ezl${i%2?' rv':''}"><div class="ezimg"><img src="${I}${c.img}.webp" alt="" loading="lazy" style="object-position:${c.f||'50% 50%'}"></div><div class="eztx"><span class="ezy">${esc(c.y)}</span><h3>${esc(c.t)}</h3>${c.q?`<blockquote>「${esc(c.q)}」<cite>エゼキエル書${esc(c.qr)}（口語訳）</cite></blockquote>`:''}<p>${esc(c.p)}</p></div></li>`).join('');
 const tl=D.timeline.map(([y,t,k])=>`<li class="${k}"><b>${esc(y)}</b><span>${esc(t)}</span></li>`).join('');
 const ppl=D.people.filter(([id])=>byId[id]).map(([id,t])=>`<a class="ezp" href="#${id}"><img src="${picS(byId[id])}" alt="" loading="lazy"><span><b>${esc(byId[id].n.replace(/（.*）/,''))}</b><small>${esc(t)}</small></span></a>`).join('');
 const tv=D.trivia.map(([a,b])=>`<div class="eztv"><b>${esc(a)}</b><p>${esc(b)}</p></div>`).join('');
 return `<section class="sec2 ezf" id="ezfeature"><div class="wrap">
  <div class="ezhead"><span class="ezbadge">★ 今週のPICK UP</span><h2><span>エゼキエルをもっと知ろう</span></h2><p class="ezlead">${esc(D.lead)}</p>
   <nav class="eztoc"><a href="#ez-life">生涯</a><a href="#ez-era">時代</a><a href="#ez-map">地図</a><a href="#ez-bab">バビロン</a><a href="#ez-exile">捕囚の暮らし</a></nav></div>
  <h3 class="ezh" id="ez-life"><i>1</i>エゼキエルの生涯</h3><ol class="ezlife">${life}</ol>
  <h3 class="ezh" id="ez-era"><i>2</i>エゼキエルの時代</h3>
  <p class="ezp1">大国アッシリアがほろび、新バビロニア帝国が台頭した時代。小さなユダの国は、ついにバビロンにほろぼされました。</p>
  <ol class="eztl">${tl}</ol>
  <p class="ezsm">年代はおおよそ。<span class="k me">■</span>エゼキエルのできごと <span class="k big">■</span>大きな転機</p>
  <div class="ezpeople"><h4>同じ時代を生きた人たち</h4>${ppl}</div>
  <h3 class="ezh" id="ez-map"><i>3</i>エルサレムからバビロンへ</h3>
  <figure class="ezfig"><div class="ezmapbox"><div class="ezmapw" onscroll="this.nextElementSibling.classList.add('gone')">${map}</div><div class="ezhint"><b><i>👆</i>横にスワイプして見てね</b></div></div><p class="ezswipe">◀ 地図は左右に動かせます ▶</p><figcaption>砂漠を避けて、川沿いの道を北へ大きく回りました。徒歩で約4か月の旅です（エズラ記7章9節）。</figcaption></figure>
  <h3 class="ezh" id="ez-bab"><i>4</i>バビロンの都</h3>
  <div class="ez2"><figure class="ezfig"><img src="${I}x-babylon.webp" alt="バビロンのイシュタル門" loading="lazy"><figcaption>イシュタル門と行列の道（イメージ）</figcaption></figure><div><p>ユーフラテス川の両岸に広がる、当時世界最大級の都です。</p>
   <ul class="ezul"><li><b>イシュタル門</b>　青いれんがに竜と牛。ベルリンの博物館に復元があります。</li><li><b>行列の道</b>　ライオンの壁が並ぶ大通り。</li><li><b>ジッグラト</b>　高い階段状の塔。バベルの塔のモデルとも。</li></ul></div></div>
  <h3 class="ezh" id="ez-exile"><i>5</i>捕囚の人々の暮らし</h3>
  <div class="ez2 r"><figure class="ezfig"><img src="${I}s4-a.webp" alt="" loading="lazy"><figcaption>ケバル川のほとりの捕囚の村（イメージ）</figcaption></figure><div>
   <p>人々は牢屋ではなく、ニップル近くのケバル運河のほとりに住まわされ、家を建て、畑をたがやして暮らしました。</p><p>けれども神殿のない外国で、人々は深い悲しみの中にいました（詩篇137篇）。そこでエゼキエルは「神さまはここにもおられる」と語りつづけたのです。</p></div></div>
  <div class="eztvs"><h4>エゼキエル　まめ知識</h4>${tv}</div>
 </div></section>`};
