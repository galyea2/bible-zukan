// 聖書図鑑 Vol.3 初代教会：時代と人物（30年ごろ〜380年）
// 生没年・できごとは Web で裏取り済み（2026-11-29）。年は「ごろ」が多いので、そのまま「ごろ」と書く。
window.EC_ERAS=[
 {id:'c1',ja:'使徒たちのあと',en:'After the Apostles',yr:'30〜100年',txt:'使徒たちが世を去ったあとも、教会は手紙を書き合い、はげまし合いながら地中海の町々へ広がっていきます。70年には、エルサレムの神殿がこわされました。'},
 {id:'c2',ja:'迫害と殉教',en:'Persecution & Martyrs',yr:'100〜250年',txt:'「皇帝の神々を拝まない者」として、キリスト者は各地で捕らえられます。それでも信仰を捨てなかった人々の勇気が、語りつがれました。'},
 {id:'c3',ja:'広がる教会',en:'The Growing Church',yr:'200年代',txt:'信じる人はふえつづけ、学者や監督たちが聖書を学び、教会を導きます。皇帝デキウスとウァレリアヌスによる、帝国全体の迫害もおこりました。'},
 {id:'c4',ja:'最後の大迫害',en:'The Great Persecution',yr:'303〜311年',txt:'皇帝ディオクレティアヌスのもとで、もっとも激しい迫害がはじまります。教会はこわされ、聖書を焼くようにという命令も出されました。'},
 {id:'c5',ja:'信仰の自由',en:'Freedom of Faith',yr:'313年〜',txt:'313年、皇帝コンスタンティヌスたちが信仰の自由を認めます。325年にはニカイアに監督たちが集まり、「イエスはまことの神」と告白しました。'},
 {id:'c6',ja:'国の宗教へ',en:'The Faith of the Empire',yr:'〜380年',txt:'古い神々を復活させようとする皇帝もあらわれますが、380年、テオドシウス帝がキリスト教を帝国の宗教と定めます。そして次の時代へ。'}
];

// st:1 は「基本セット」（くわしい紹介あり）。trad:1 は生涯の多くが伝承によるもの。
// link があれば新約サイトの人物へ飛ぶ。doc:1 は人物ではなく資料のコラム。
window.EC_PEOPLE=[
 {id:'clement',era:0,st:1,n:'ローマのクレメンス',en:'Clement of Rome',one:'コリントの教会に、仲直りをすすめる手紙を書いたローマ教会の指導者。'},
 {id:'ignatius',era:0,st:1,n:'イグナティオス',en:'Ignatius of Antioch',one:'ローマへ護送される旅の途中、7通の手紙を書いたアンティオキアの監督。'},
 {id:'jamesb',era:0,n:'主の兄弟ヤコブ',en:'James the Just',one:'エルサレム教会の柱。62年ごろ殉教。くわしくは新約バージョンへ。',link:'https://galyea2.github.io/bible-zukan/nt/#p/jamesb'},
 {id:'didache',era:0,doc:1,n:'ディダケー',en:'The Didache',one:'「十二使徒の教訓」。最初期の教会の礼拝と暮らしのきまりを伝える書物。'},
 {id:'polycarp',era:1,st:1,n:'ポリュカルポス',en:'Polycarp',one:'使徒ヨハネの弟子と伝えられる、スミルナの監督。86年仕えた主を捨てなかった。'},
 {id:'justin',era:1,st:1,n:'ユスティノス',en:'Justin Martyr',one:'哲学者から信仰へ。皇帝に向けてキリスト教を弁明した人。'},
 {id:'blandina',era:1,st:1,n:'ブランディナ',en:'Blandina',one:'リヨンの迫害の中で、最後まで仲間をはげました女奴隷。'},
 {id:'irenaeus',era:1,st:1,n:'エイレナイオス',en:'Irenaeus of Lyons',one:'ポリュカルポスに学び、使徒から受けついだ教えを守ったリヨンの監督。'},
 {id:'perpetua',era:1,st:1,n:'ペルペトゥアとフェリキタス',en:'Perpetua & Felicity',one:'カルタゴで殉教した若い母親と女奴隷。獄中の日記が残る。'},
 {id:'tertullian',era:1,n:'テルトゥリアヌス',en:'Tertullian',one:'カルタゴの著述家。「殉教者の血は教会の種」という言葉で知られる。'},
 {id:'clementa',era:1,n:'アレクサンドリアのクレメンス',en:'Clement of Alexandria',one:'学問の町アレクサンドリアで、信仰を教えた教師。'},
 {id:'origen',era:2,st:1,n:'オリゲネス',en:'Origen',one:'6つの訳を並べた聖書『ヘクサプラ』を作った、聖書研究の大学者。'},
 {id:'cyprian',era:2,st:1,n:'キプリアヌス',en:'Cyprian of Carthage',one:'迫害と疫病の中で教会を導き、殉教したカルタゴの監督。'},
 {id:'laurence',era:2,trad:1,n:'ラウレンティウス',en:'Laurence of Rome',one:'「教会の宝は貧しい人々です」と答えたと伝わる、ローマの助祭。'},
 {id:'gregoryt',era:2,trad:1,n:'不思議を行うグレゴリオス',bn:'不思議を行う|グレゴリオス',en:'Gregory Thaumaturgus',one:'オリゲネスに学び、小アジアで多くの人を信仰に導いた監督。'},
 {id:'agnes',era:3,st:1,trad:1,n:'アグネス',en:'Agnes of Rome',one:'12〜13歳で信仰を守りとおした、ローマの少女。'},
 {id:'alban',era:3,trad:1,n:'アルバヌス',en:'Alban',one:'追われる司祭をかくまったと伝わる、ブリタニア最初の殉教者。'},
 {id:'eusebius',era:3,st:1,n:'エウセビオス',en:'Eusebius of Caesarea',one:'迫害を生きのび、最初の『教会史』を書いた「教会史の父」。'},
 {id:'constantine',era:4,st:1,n:'コンスタンティヌス',en:'Constantine the Great',one:'ミラノ勅令で信仰の自由を認め、ニカイア公会議を開いた皇帝。'},
 {id:'helena',era:4,st:1,n:'ヘレナ',en:'Helena',one:'コンスタンティヌスの母。80歳近くで聖地を旅し、教会を建てた。'},
 {id:'athanasius',era:4,st:1,n:'アタナシオス',en:'Athanasius',one:'「イエスはまことの神」と語りつづけ、5回追放されたアレクサンドリアの監督。'},
 {id:'arius',era:4,n:'アレイオス',en:'Arius',one:'「御子は造られた者」と教え、ニカイアで退けられた司祭。'},
 {id:'nicholas',era:4,st:1,trad:1,n:'ニコラオス',en:'Nicholas of Myra',one:'そっと贈り物をした話から、サンタクロースのもとになったミラの監督。'},
 {id:'antony',era:4,st:1,n:'アントニオス',en:'Antony the Great',one:'財産を手ばなし、エジプトの砂漠で祈りに生きた「修道生活の父」。'},
 {id:'pachomius',era:4,n:'パコミオス',en:'Pachomius',one:'みんなで一緒に暮らす修道院を、エジプトではじめた人。'},
 {id:'basil',era:5,st:1,n:'バシレイオス',en:'Basil the Great',one:'病院と貧しい人のための家「バシレイアス」を作った、カッパドキアの監督。'},
 {id:'macrina',era:5,st:1,n:'マクリナ',en:'Macrina the Younger',one:'弟たちを信仰の道へ導いた、バシレイオスの姉。'},
 {id:'gregoryn',era:5,n:'ナジアンゾスのグレゴリオス',en:'Gregory of Nazianzus',one:'三位一体の神を語り、「神学者」と呼ばれたバシレイオスの親友。'},
 {id:'gregoryny',era:5,n:'ニュッサのグレゴリオス',en:'Gregory of Nyssa',one:'バシレイオスとマクリナの弟。姉の伝記を書いた。'},
 {id:'ambrose',era:5,st:1,n:'アンブロシウス',en:'Ambrose of Milan',one:'皇帝にも悔い改めを求めた、賛美歌を愛するミラノの監督。'},
 {id:'theodosius',era:5,st:1,n:'テオドシウス',en:'Theodosius I',one:'380年、キリスト教をローマ帝国の宗教と定めた皇帝。'},
 {id:'augustine',era:5,st:1,n:'アウグスティヌスとヒエロニムス',en:'Augustine & Jerome',one:'次の時代へ。『告白』を書いた人と、聖書をラテン語に訳した人。'}
];

// 対立する側の皇帝たち（年表・コラム用）
window.EC_EMPERORS=[
 ['ネロ','54〜68','64年のローマ大火のあと、キリスト者を迫害。ペテロとパウロの殉教もこのころと伝わる。'],
 ['トラヤヌス','98〜117','総督プリニウスへの手紙で、キリスト者の扱い方を示す。イグナティオスはこの時代に殉教。'],
 ['マルクス・アウレリウス','161〜180','哲学者の皇帝。リヨンの迫害（177年）はこの時代。'],
 ['デキウス','249〜251','帝国のすべての人に、神々へのいけにえを命じる。'],
 ['ウァレリアヌス','253〜260','監督や司祭をねらった迫害。キプリアヌスが殉教。'],
 ['ディオクレティアヌス','284〜305','303年から、最後で最大の迫害。'],
 ['ユリアヌス','361〜363','古い神々を復活させようとした「背教者」。']
];

// 年表（Story の帯に使う）
window.EC_TIMELINE=[
 ['30ごろ','五旬節。エルサレムで教会が生まれる'],
 ['64','ローマ大火。ネロの迫害'],
 ['70','エルサレム神殿がこわされる'],
 ['155ごろ','ポリュカルポスの殉教'],
 ['250','デキウス帝の迫害'],
 ['303','最後の大迫害がはじまる'],
 ['313','ミラノ勅令。信仰の自由'],
 ['325','ニカイア公会議'],
 ['380','テサロニケ勅令。帝国の宗教に']
];

// ChatGPTで作った素材を img/ に入れたら、ここにファイル名を追加（無いものは仮の絵で表示）
window.EC_ASSETS=[];
// 人物画像が届いたら id を追加（img/c_{id}.webp と img/c_{id}_s.webp）
window.EC_HASIMG=['clement','ignatius','jamesb','didache','polycarp','justin','blandina','irenaeus','perpetua','tertullian','clementa','origen','cyprian','laurence','gregoryt','agnes','alban','eusebius','constantine','helena','athanasius','arius','nicholas','antony','pachomius','basil','macrina','gregoryn','gregoryny','ambrose','theodosius','augustine'];

// 実寸（cm、頭のてっぺんまで）と、画像の中の頭の位置（上から何割か）。全員同じ倍率で表示する。
window.EC_SIZE={
 clement:[165,0],ignatius:[165,0],jamesb:[165,0],didache:[120,0],
 polycarp:[158,0],justin:[168,0],blandina:[150,0],irenaeus:[166,0],perpetua:[160,0],tertullian:[166,0],clementa:[165,0],
 origen:[166,0],cyprian:[168,0],laurence:[166,0],gregoryt:[165,0],
 agnes:[145,0],alban:[170,0],eusebius:[166,0],
 constantine:[180,0],helena:[150,0],athanasius:[160,0],arius:[172,0],nicholas:[165,0],antony:[158,0],pachomius:[166,0],
 basil:[168,0],macrina:[155,0],gregoryn:[165,0],gregoryny:[165,0],ambrose:[166,0],theodosius:[174,0],augustine:[168,0]
};

// 各人物をひとことで
window.EC_WORD={clement:'和解',ignatius:'手紙',jamesb:'祈り',didache:'教え',
polycarp:'忠実',justin:'弁明',blandina:'不屈',irenaeus:'継承',perpetua:'勇気',tertullian:'論客',clementa:'教師',
origen:'学問',cyprian:'一致',laurence:'宝',gregoryt:'宣教',
agnes:'純潔',alban:'かくまう',eusebius:'記録',
constantine:'公認',helena:'巡礼',athanasius:'不動',arius:'論争',nicholas:'贈り物',antony:'砂漠',pachomius:'共同体',
basil:'あわれみ',macrina:'導き',gregoryn:'神学',gregoryny:'思索',ambrose:'賛美',theodosius:'国教',augustine:'次の時代'};
