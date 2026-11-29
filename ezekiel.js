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
  <figure class="ezfig"><div class="ezmapbox"><div class="ezmapw" onscroll="this.nextElementSibling.classList.add('gone')"><img src="${I}x-map.webp" alt="エルサレムからバビロンへの道のりの地図" loading="lazy"></div><div class="ezhint"><b><i>👆</i>横にスワイプして見てね</b></div></div><p class="ezswipe">◀ 地図は左右に動かせます ▶</p><figcaption><b style="color:#c0392b">赤い点線</b>＝捕囚の人々が歩いた道（約1,400km）、<b style="color:#7a5a32">茶色の点線</b>＝直線距離（約870km）。砂漠を避けて川沿いを北へ大きく回る、徒歩で約4か月の旅でした（エズラ記7章9節）。</figcaption></figure>
  <h3 class="ezh" id="ez-bab"><i>4</i>バビロンの都</h3>
  <div class="ez2"><figure class="ezfig"><img src="${I}x-babylon.webp" alt="バビロンのイシュタル門" loading="lazy"><figcaption>イシュタル門と行列の道（イメージ）</figcaption></figure><div><p>ユーフラテス川の両岸に広がる、当時世界最大級の都です。</p>
   <ul class="ezul"><li><b>イシュタル門</b>　青いれんがに竜と牛。ベルリンの博物館に復元があります。</li><li><b>行列の道</b>　ライオンの壁が並ぶ大通り。</li><li><b>ジッグラト</b>　高い階段状の塔。バベルの塔のモデルとも。</li></ul></div></div>
  <h3 class="ezh" id="ez-exile"><i>5</i>捕囚の人々の暮らし</h3>
  <div class="ez2 r"><figure class="ezfig"><img src="${I}s4-a.webp" alt="" loading="lazy"><figcaption>ケバル川のほとりの捕囚の村（イメージ）</figcaption></figure><div>
   <p>人々は牢屋ではなく、ニップル近くのケバル運河のほとりに住まわされ、家を建て、畑をたがやして暮らしました。</p><p>けれども神殿のない外国で、人々は深い悲しみの中にいました（詩篇137篇）。そこでエゼキエルは「神さまはここにもおられる」と語りつづけたのです。</p></div></div>
  <div class="eztvs"><h4>エゼキエル　まめ知識</h4>${tv}</div>
 </div></section>`};
