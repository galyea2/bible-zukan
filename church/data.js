// 聖書図鑑 Vol.4 中世の教会と宗教改革：時代と人物（380年〜1563年）
// 生没年・できごとは Wikipedia／Wikidata／ブリタニカで裏取り済み（2026-12-06）。年は「ごろ」が多いので、そのまま「ごろ」と書く。
window.EC_ERAS=[
 {id:'c1',ja:'帝国の教会と教父たち',en:'Church of the Empire',yr:'380〜600年ごろ',txt:'キリスト教は帝国の宗教になりました。けれども西のローマ帝国は弱り、410年にはローマが略奪されます。そのなかで教父たちが信仰のことばを整え、公会議で「キリストはまことの神、まことの人」と告白しました。'},
 {id:'c2',ja:'修道院と宣教',en:'Monks & Missions',yr:'500〜800年ごろ',txt:'修道院が、祈りと労働と学びの場になります。修道士たちはアイルランドやイングランド、ゲルマンの森へと、海や山をこえて福音を運びました。'},
 {id:'c3',ja:'東と西の分かれ道',en:'East and West',yr:'800〜1054年',txt:'西ではカール大帝が皇帝の冠を受け、東では聖像をめぐる論争がおこります。スラブの人々にも福音が伝わりますが、1054年、東と西の教会はたがいを破門して分かれていきました。'},
 {id:'c4',ja:'十字軍と大聖堂の時代',en:'Crusades & Cathedrals',yr:'1054〜1300年ごろ',txt:'十字軍の遠征、天に向かってそびえるゴシックの大聖堂、そして大学。いっぽうで、財産を捨てて貧しい人々とともに生きる修道士たちも現れました。'},
 {id:'c5',ja:'揺らぐ教会',en:'A Church Shaken',yr:'1300〜1450年ごろ',txt:'教皇庁はフランスのアヴィニョンへ移り、やがて教皇が何人も並び立つ「大分裂」がおこります。そのなかで「聖書に立ち返ろう」と声をあげる人々が現れました。'},
 {id:'c6',ja:'ルネサンスと印刷',en:'Renaissance & Printing',yr:'1450〜1517年',txt:'活版印刷で聖書が刷られ、学者たちは古いギリシア語の写本にさかのぼって聖書を読みはじめます。ローマではミケランジェロが、礼拝堂の天井に創世記を描きました。'},
 {id:'c7',ja:'宗教改革とカトリック改革',en:'Reformations',yr:'1517〜1563年',txt:'1517年、ルターの問いかけから宗教改革が始まり、プロテスタントの教会が生まれます。カトリック教会でもイエズス会やトリエント公会議による改革が進み、宣教師は日本にもやってきました。'}
];

// st:1 は「基本セット」（くわしい紹介あり）。trad:1 は生涯の多くが伝承によるもの。
// link があれば前の巻の人物へ飛ぶ。
window.EC_PEOPLE=[
 {id:'augustine',era:0,st:1,n:'アウグスティヌス',en:'Augustine of Hippo',one:'ローマ略奪のあと『神の国』を書いた、北アフリカの司教。Vol.3 の続き。'},
 {id:'leo',era:0,st:1,n:'レオ1世',en:'Pope Leo I',one:'452年、イタリアに攻め込んだアッティラに会いに行った教皇。'},
 {id:'patrick',era:0,trad:1,n:'パトリック',en:'Saint Patrick',one:'少年のころアイルランドに連れ去られ、のちに宣教者として戻った人。'},
 {id:'simeon',era:0,n:'柱頭行者シメオン',en:'Simeon Stylites',one:'柱の上で祈り続けたシリアの修道者。各地から人が訪ねた。'},
 {id:'justinian',era:0,n:'ユスティニアヌス1世',en:'Justinian I',one:'東ローマ皇帝。ハギア・ソフィア大聖堂を建てた。'},
 {id:'benedict',era:1,st:1,trad:1,n:'ヌルシアのベネディクト',en:'Benedict of Nursia',one:'祈りと労働を重んじる修道規則を書き、西方の修道院の手本になった。'},
 {id:'gregory',era:1,st:1,n:'グレゴリウス1世',en:'Pope Gregory I',one:'疫病と戦乱のローマを支え、イングランドへ宣教者を送った教皇。'},
 {id:'columba',era:1,n:'コルンバ',en:'Columba',one:'アイルランドからアイオナ島へ渡り、修道院を開いた修道士。'},
 {id:'augustinec',era:1,n:'カンタベリーのアウグスティヌス',en:'Augustine of Canterbury',one:'グレゴリウスに送られ、イングランドで宣教した修道士。'},
 {id:'bede',era:1,n:'ベーダ',en:'Bede',one:'修道院で学び、『イングランド教会史』を書いた学者。'},
 {id:'boniface',era:1,st:1,n:'ボニファティウス',en:'Saint Boniface',one:'ゲルマンの地で宣教し、殉教したイングランドの修道士。'},
 {id:'charlemagne',era:2,st:1,n:'カール大帝',en:'Charlemagne',one:'800年に皇帝として戴冠。学校と写本づくりを広めた。'},
 {id:'alcuin',era:2,n:'アルクイン',en:'Alcuin of York',one:'カール大帝の宮廷で学問を導いた学者。'},
 {id:'johndamascene',era:2,n:'ダマスコのヨアンネス',en:'John of Damascus',one:'聖像を守る論を書いた東方の神学者。'},
 {id:'cyrilmethodius',era:2,st:1,n:'キュリロスとメトディオス',en:'Cyril and Methodius',one:'スラブの人々のための文字をつくり、聖書と礼拝を訳した兄弟。'},
 {id:'vladimir',era:2,n:'ウラジーミル1世',en:'Vladimir the Great',one:'988年ごろ洗礼を受けたキエフの大公。'},
 {id:'schism1054',era:2,n:'フンベルトゥスとケルラリオス',en:'Humbert and Cerularius',one:'1054年、たがいを破門した教皇の使節と、コンスタンティノープルの総主教。'},
 {id:'urban2',era:3,n:'ウルバヌス2世',en:'Pope Urban II',one:'1095年、第1回十字軍を呼びかけた教皇。'},
 {id:'bernard',era:3,st:1,n:'クレルヴォーのベルナルドゥス',en:'Bernard of Clairvaux',one:'シトー会の修道院長。祈りと説教で知られる。'},
 {id:'hildegard',era:3,st:1,n:'ビンゲンのヒルデガルト',en:'Hildegard of Bingen',one:'幻と音楽と薬草の本を残した修道女。'},
 {id:'innocent3',era:3,n:'インノケンティウス3世',en:'Pope Innocent III',one:'教皇の力がもっとも強かった時代の教皇。'},
 {id:'francis',era:3,st:1,n:'アッシジのフランチェスコ',en:'Francis of Assisi',one:'財産を捨て、貧しい人々とともに生きた。小さき兄弟会を始める。'},
 {id:'clare',era:3,n:'アッシジのクララ',en:'Clare of Assisi',one:'フランチェスコに続き、女性の修道会を始めた。'},
 {id:'dominic',era:3,n:'ドミニコ',en:'Saint Dominic',one:'説教者兄弟会（ドミニコ会）を始めた。'},
 {id:'aquinas',era:3,st:1,n:'トマス・アクィナス',en:'Thomas Aquinas',one:'信仰と理性をつなぐ『神学大全』を書いた。'},
 {id:'wycliffe',era:4,st:1,n:'ジョン・ウィクリフ',en:'John Wycliffe',one:'聖書を英語に訳す運動を起こしたオックスフォードの神学者。'},
 {id:'catherine',era:4,n:'シエナのカタリナ',en:'Catherine of Siena',one:'教皇にローマへ戻るよう手紙で説いた女性。'},
 {id:'julian',era:4,n:'ノリッジのジュリアン',en:'Julian of Norwich',one:'「すべてはよくなる」と書いた、英語で本を残した最初の女性。'},
 {id:'hus',era:4,st:1,n:'ヤン・フス',en:'Jan Hus',one:'プラハで改革を説き、コンスタンツ公会議で火刑になった。'},
 {id:'kempis',era:4,n:'トマス・ア・ケンピス',en:'Thomas à Kempis',one:'『キリストにならいて』を書いたとされる修道士。'},
 {id:'gutenberg',era:5,st:1,n:'グーテンベルク',en:'Johannes Gutenberg',one:'活版印刷で聖書を刷った（1455年ごろ）。'},
 {id:'savonarola',era:5,n:'サヴォナローラ',en:'Girolamo Savonarola',one:'フィレンツェで悔い改めを説き、処刑された修道士。'},
 {id:'erasmus',era:5,st:1,n:'エラスムス',en:'Erasmus',one:'ギリシア語の新約聖書を出版した学者（1516年）。'},
 {id:'michelangelo',era:5,st:1,n:'ミケランジェロ',en:'Michelangelo',one:'システィーナ礼拝堂の天井に創世記を描いた芸術家。'},
 {id:'leo10',era:5,n:'レオ10世',en:'Pope Leo X',one:'サン・ピエトロ大聖堂の建設のため贖宥状を広めた教皇。'},
 {id:'luther',era:6,st:1,n:'マルティン・ルター',en:'Martin Luther',one:'1517年に95か条の論題。聖書をドイツ語に訳した。'},
 {id:'melanchthon',era:6,n:'メランヒトン',en:'Philip Melanchthon',one:'ルターの協力者。アウクスブルク信仰告白を書いた。'},
 {id:'zwingli',era:6,st:1,n:'ツヴィングリ',en:'Huldrych Zwingli',one:'チューリッヒで改革を進めた牧師。'},
 {id:'tyndale',era:6,st:1,n:'ウィリアム・ティンダル',en:'William Tyndale',one:'新約聖書を英語に訳し、殉教した学者。'},
 {id:'calvin',era:6,st:1,n:'ジャン・カルヴァン',en:'John Calvin',one:'ジュネーヴで改革を進め、『キリスト教綱要』を書いた。'},
 {id:'menno',era:6,n:'メノー・シモンズ',en:'Menno Simons',one:'再洗礼派をまとめた牧師。のちのメノナイト。'},
 {id:'knox',era:6,n:'ジョン・ノックス',en:'John Knox',one:'スコットランドの改革者。'},
 {id:'ignatius',era:6,st:1,n:'イグナティウス・デ・ロヨラ',en:'Ignatius of Loyola',one:'イエズス会を始め、カトリックの改革を進めた。'},
 {id:'xavier',era:6,st:1,n:'フランシスコ・ザビエル',en:'Francis Xavier',one:'1549年、日本に初めてキリスト教を伝えたイエズス会の宣教師。'},
 {id:'teresa',era:6,n:'アビラのテレサ',en:'Teresa of Ávila',one:'カルメル会を改革した修道女。'}
];

// 届いた切り抜き画像（img/c_*.webp）。ここにない人物は仮の絵（ph_m / ph_f）で表示する。
window.EC_HASIMG=['leo','patrick','simeon','augustine','justinian','bede','augustinec','columba','gregory','benedict','vladimir','cyrilmethodius','johndamascene','alcuin','charlemagne','boniface','francis','innocent3','bernard','urban2','schism1054','hildegard','julian','catherine','wycliffe','aquinas','dominic','clare','michelangelo','erasmus','savonarola','gutenberg','kempis','hus','calvin','tyndale','zwingli','melanchthon','luther','leo10','teresa','xavier','ignatius','knox','menno'];

// 身長（cm）。集合写真の大きさをそろえるのに使う。
window.EC_SIZE={
 augustine:[168,0],leo:[170,0],patrick:[170,0],simeon:[160,0],justinian:[172,0],
 benedict:[168,0],gregory:[168,0],columba:[175,0],augustinec:[175,0],bede:[165,0],boniface:[170,0],
 charlemagne:[190,0],alcuin:[165,0],johndamascene:[168,0],cyrilmethodius:[172,0],vladimir:[178,0],schism1054:[170,0],
 urban2:[170,0],bernard:[175,0],hildegard:[158,0],innocent3:[170,0],francis:[160,0],clare:[158,0],dominic:[168,0],aquinas:[185,0],
 wycliffe:[170,0],catherine:[155,0],julian:[155,0],hus:[172,0],kempis:[165,0],
 gutenberg:[175,0],savonarola:[168,0],erasmus:[168,0],michelangelo:[165,0],leo10:[170,0],
 luther:[170,0],melanchthon:[160,0],zwingli:[172,0],tyndale:[170,0],calvin:[168,0],menno:[170,0],knox:[170,0],ignatius:[158,0],xavier:[170,0],teresa:[160,0]
};

// 各人物をひとことで
window.EC_WORD={augustine:'神の国',leo:'交渉',patrick:'帰還',simeon:'柱の上',justinian:'大聖堂',
benedict:'戒律',gregory:'しもべ',columba:'島の修道院',augustinec:'海を渡る',bede:'歴史',boniface:'樫の木',
charlemagne:'学校',alcuin:'小文字',johndamascene:'聖像',cyrilmethodius:'文字',vladimir:'洗礼',schism1054:'分裂',
urban2:'十字軍',bernard:'黙想',hildegard:'緑',innocent3:'権威',francis:'貧しさ',clare:'静けさ',dominic:'説教',aquinas:'信仰と理性',
wycliffe:'英語聖書',catherine:'手紙',julian:'すべてはよくなる',hus:'真理',kempis:'ならう',
gutenberg:'印刷',savonarola:'悔い改め',erasmus:'原典',michelangelo:'天井画',leo10:'贖宥状',
luther:'信仰のみ',melanchthon:'告白',zwingli:'聖書の説教',tyndale:'鋤をひく少年',calvin:'綱要',menno:'平和',knox:'スコットランド',ignatius:'霊操',xavier:'日本へ',teresa:'内なる城'};

// 章のとびらの絵（img/ch_*.webp）
window.EC_HASCH=['c1','c2','c3','c4','c5','c6','c7'];

// 年表の場面の絵（img/s*.webp）
window.EC_HASSCENE=['s451','s476','s500','s910','s1099','s1163','s1309','s1378','s1453','s1521','s1545','s1555','s1563'];
