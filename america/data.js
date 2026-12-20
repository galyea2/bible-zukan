// 聖書図鑑 Vol.5 アメリカ開拓とキリスト教：時代と人物（1607年〜1899年）
// 生没年・できごとは Wikipedia／ブリタニカ／米国立公園局（NPS）／議会図書館／各大学・教会の公式資料で裏取り（2026-12-19）。
// 年に幅があるものや、資料によって数がちがうもの（タブマンが救った人数など）は「ごろ」「およそ」と書く。
window.EC_ERAS=[
 {id:'c1',ja:'植民地と巡礼者',en:'Colonies & Pilgrims',yr:'1607〜1700年ごろ',txt:'イギリスから、信仰の自由をもとめる人々が大西洋をわたりました。メイフラワー号の巡礼者、ボストンのピューリタン、そして「良心の自由」をうったえて追い出された人々。先住民の言葉で聖書を訳した人もいました。けれども、もともと住んでいた人々の土地と命が、大きく失われていった時代でもあります。'},
 {id:'c2',ja:'大覚醒',en:'The Great Awakening',yr:'1700〜1770年ごろ',txt:'植民地の町や村で、「信仰がよみがえった」と言われる大きなうねりがおこります。教会の中だけでなく野外にも何万人もの人が集まり、身分や肌の色をこえて、神のことばに耳をかたむけました。'},
 {id:'c3',ja:'独立と新しい国',en:'A New Nation',yr:'1770〜1800年ごろ',txt:'アメリカは独立戦争をへて、新しい国になります。国は特定の教会を定めず、信仰は一人ひとりにまかされました。馬に乗った巡回伝道者が開拓地をめぐり、黒人たちは自分たちの教会を建てます。西のカリフォルニアでは、スペインの修道士が伝道所を開いていました。'},
 {id:'c4',ja:'第二次大覚醒と西へ',en:'Second Awakening & the West',yr:'1800〜1850年ごろ',txt:'森を切りひらいた開拓地で、何日も続く野外集会が開かれました。信仰のめざめは、学校づくり、禁酒、奴隷制への反対などの社会の運動にもつながります。アメリカから海外へ出ていく宣教師もあらわれ、幌馬車で大陸をこえる人々もいました。'},
 {id:'c5',ja:'奴隷制と南北戦争',en:'Slavery & the Civil War',yr:'1830〜1865年',txt:'「すべての人は平等に造られている」と宣言した国で、何百万もの人が奴隷とされていました。聖書を読んだ人々の中から、奴隷制に立ち向かう声があがります。国は南北に分かれて戦い、1865年、ついに奴隷制は終わりました。'},
 {id:'c6',ja:'大陸横断と海の向こうへ',en:'Across the Continent & Beyond',yr:'1859〜1899年',txt:'鉄道が大陸を結び、大都市が育ちます。町では大集会や賛美歌が人々の心をとらえました。そしてアメリカの宣教師や教師は太平洋をわたり、開国したばかりの日本にもやってきます。'}
];

// st:1 は「基本セット」（くわしい紹介あり）。pair:1 は二人で一つのページ。
window.EC_PEOPLE=[
 {id:'bradford',era:0,st:1,n:'ウィリアム・ブラッドフォード',en:'William Bradford',one:'1620年、メイフラワー号でわたった巡礼者たちのリーダー。プリマス植民地の総督。'},
 {id:'winthrop',era:0,st:1,n:'ジョン・ウィンスロップ',en:'John Winthrop',one:'「丘の上の町」をめざしてボストンを開いた、マサチューセッツ湾植民地の総督。'},
 {id:'williams',era:0,st:1,n:'ロジャー・ウィリアムズ',en:'Roger Williams',one:'「良心の自由」をうったえて追放され、だれもが自由に信じられる町プロヴィデンスを開いた牧師。'},
 {id:'hutchinson',era:0,n:'アン・ハッチンソン',en:'Anne Hutchinson',one:'自宅の集まりで聖書を語り、ボストンを追放された女性。'},
 {id:'eliot',era:0,st:1,n:'ジョン・エリオット',en:'John Eliot',one:'先住民マサチューセット族の言葉で聖書を訳した牧師。アメリカで最初に印刷された聖書になった。'},
 {id:'penn',era:0,st:1,n:'ウィリアム・ペン',en:'William Penn',one:'クエーカー教徒。信仰の自由を守る「聖なる実験」として、ペンシルベニアを開いた。'},
 {id:'edwards',era:1,st:1,n:'ジョナサン・エドワーズ',en:'Jonathan Edwards',one:'大覚醒を導いたニューイングランドの牧師。アメリカを代表する神学者。'},
 {id:'whitefield',era:1,st:1,n:'ジョージ・ホイットフィールド',en:'George Whitefield',one:'植民地じゅうを旅して、野外で何万人に語ったイギリスの説教者。'},
 {id:'brainerd',era:1,n:'デイヴィッド・ブレイナード',en:'David Brainerd',one:'先住民の村々で伝道し、29歳で亡くなった若い宣教師。その日記は多くの人を動かした。'},
 {id:'wheatley',era:1,st:1,n:'フィリス・ホイートリー',en:'Phillis Wheatley',one:'アフリカから連れてこられた少女。アフリカ系アメリカ人として初めて詩集を出した。'},
 {id:'serra',era:2,n:'フニペロ・セラ',en:'Junípero Serra',one:'カリフォルニアに九つの伝道所を開いたスペインの修道士。評価は今も分かれる。'},
 {id:'witherspoon',era:2,n:'ジョン・ウィザースプーン',en:'John Witherspoon',one:'独立宣言に署名したただ一人の牧師。プリンストンの学長。'},
 {id:'asbury',era:2,st:1,n:'フランシス・アズベリー',en:'Francis Asbury',one:'馬に乗って開拓地をめぐりつづけた、アメリカ・メソジストの最初の監督。'},
 {id:'allen',era:2,st:1,n:'リチャード・アレン',en:'Richard Allen',one:'奴隷から自由を勝ちとり、黒人のための教会を建てた牧師。アフリカン・メソジスト監督教会の初代監督。'},
 {id:'carroll',era:2,n:'ジョン・キャロル',en:'John Carroll',one:'アメリカで最初のカトリック司教。ジョージタウン大学を開いた。'},
 {id:'seton',era:3,n:'エリザベス・アン・シートン',en:'Elizabeth Ann Seton',one:'夫を亡くしたあと修道会を始め、学校をつくった。アメリカ生まれ初の聖人。'},
 {id:'cartwright',era:3,n:'ピーター・カートライト',en:'Peter Cartwright',one:'西部の開拓地を半世紀以上めぐったメソジストの巡回伝道者。'},
 {id:'judsons',era:3,st:1,pair:1,n:'アドニラムとアン・ジャドソン',en:'Adoniram & Ann Judson',one:'アメリカから海外へ出た最初の宣教師たち。ビルマ（今のミャンマー）で聖書を訳した夫婦。'},
 {id:'finney',era:3,st:1,n:'チャールズ・フィニー',en:'Charles Finney',one:'弁護士から伝道者に。リバイバルを広げ、のちにオーバリン大学の学長になった。'},
 {id:'whitmans',era:3,pair:1,n:'マーカスとナルシッサ・ホイットマン',en:'Marcus & Narcissa Whitman',one:'幌馬車の道でロッキー山脈をこえ、オレゴンで伝道所を開いた医師と妻。'},
 {id:'stowe',era:4,st:1,n:'ハリエット・ビーチャー・ストウ',en:'Harriet Beecher Stowe',one:'『アンクル・トムの小屋』で、奴隷制の苦しみを国じゅうに伝えた作家。'},
 {id:'douglass',era:4,st:1,n:'フレデリック・ダグラス',en:'Frederick Douglass',one:'奴隷の身から逃れ、言葉の力で奴隷制とたたかった演説家・著述家。'},
 {id:'truth',era:4,n:'ソジャーナ・トゥルース',en:'Sojourner Truth',one:'「旅する真理」と名のり、奴隷制の廃止と女性の権利をうったえた説教者。'},
 {id:'tubman',era:4,st:1,n:'ハリエット・タブマン',en:'Harriet Tubman',one:'「地下鉄道」で、奴隷とされた人々を北へみちびいた女性。「彼女たちのモーセ」とよばれた。'},
 {id:'lincoln',era:4,st:1,n:'エイブラハム・リンカーン',en:'Abraham Lincoln',one:'南北戦争のさなかに奴隷解放宣言を出した、第16代大統領。'},
 {id:'moody',era:5,st:1,n:'ドワイト・L・ムーディ',en:'Dwight L. Moody',one:'靴屋の店員から伝道者に。シカゴから世界へ福音を語り、聖書学校を開いた。'},
 {id:'crosby',era:5,st:1,n:'ファニー・クロスビー',en:'Fanny Crosby',one:'赤ちゃんのときに視力を失い、8000以上の賛美歌の詞を書いた詩人。'},
 {id:'hepburn',era:5,st:1,n:'ジェームス・カーティス・ヘボン',en:'James Curtis Hepburn',one:'1859年に来日した医師・宣教師。和英辞典とヘボン式ローマ字、聖書の日本語訳。'},
 {id:'clark',era:5,st:1,n:'ウィリアム・スミス・クラーク',en:'William S. Clark',one:'札幌農学校で教え、「少年よ、大志を抱け」のことばを残した教育者。'},
 {id:'niijima',era:5,st:1,n:'新島襄',en:'Joseph Hardy Neesima',one:'国の禁を破ってアメリカで学び、帰国して京都に同志社を開いた日本人。'}
];

// 各人物をひとことで
window.EC_WORD={bradford:'メイフラワー誓約',winthrop:'丘の上の町',williams:'良心の自由',hutchinson:'追放',eliot:'先住民の聖書',penn:'聖なる実験',
edwards:'神の美しさ',whitefield:'野外説教',brainerd:'日記',wheatley:'詩集',
serra:'伝道所',witherspoon:'独立宣言',asbury:'馬の上',allen:'ベテル教会',carroll:'最初の司教',
seton:'学校',cartwright:'開拓地',judsons:'ビルマ語聖書',finney:'リバイバル',whitmans:'オレゴン',
stowe:'小説',douglass:'言葉の力',truth:'旅する真理',tubman:'地下鉄道',lincoln:'解放',
moody:'大集会',crosby:'賛美歌',hepburn:'辞書',clark:'大志',niijima:'同志社'};

// 身長（cm）。集合写真の大きさをそろえるのに使う。
window.EC_SIZE={bradford:[172,0],winthrop:[172,0],williams:[170,0],hutchinson:[160,0],eliot:[170,0],penn:[178,0],
edwards:[185,0],whitefield:[170,0],brainerd:[172,0],wheatley:[155,0],
serra:[160,0],witherspoon:[172,0],asbury:[172,0],allen:[172,0],carroll:[172,0],
seton:[158,0],cartwright:[178,0],judsons:[170,0],finney:[188,0],whitmans:[175,0],
stowe:[155,0],douglass:[185,0],truth:[180,0],tubman:[152,0],lincoln:[193,0],
moody:[170,0],crosby:[150,0],hepburn:[175,0],clark:[180,0],niijima:[160,0]};

// 章扉の絵（img/ch_*.webp）と年表の場面の絵（img/s*.webp）のうち、届いたもの
window.EC_HASCH=['c1','c2','c3','c4','c5','c6'];
window.EC_HASSCENE=['s1607', 's1741', 's1791', 's1838', 's1861', 's1865', 's1869', 's1886'];

// 地平線の影絵（img/l_c*.webp）のうち、届いたもの
window.EC_HASL=['c1','c2','c3','c4','c5','c6'];
