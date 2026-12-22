/* =====================================================================
   計算JAWS 共通設定ファイル
   広告とリンクは、このファイルだけで変えられます。

   【広告を差し替えるとき】
   1. ads: の中から、そのサービスを探す
   2. tag: の ` ` の間を、A8.netのタグ（1文字も変えない）に入れ替える
   3. GitHub上で保存（Commit changes）する → 数分で公開サイトへ反映
   ※ " " や ` ` や , を消さないように注意。もし消してしまっても、
      公開中のサイトは前の状態のまま残ります。
   ※ 「テキスト」のタグは、そのサービスに textTag: ` `, の行を足して入れると、ボタンの形で出ます。
   ※ tag を `` （空）にすると、その広告は表示されません。
   どの計算結果で、どの広告を出すかは src/pages/○○/components/ の中で決めています。
   ===================================================================== */
export const config = {
  /* お問い合わせフォームの届け先（FormSubmit から届く、アドレスの代わりの文字列）
     ※このファイルは誰でも見られるので、メールアドレスそのものは書かないこと */
  contactFormId: "1580cac10673b147d3f6d727c9fa8a89",

  /* 広告（A8.net）。押されて成果が出ると報酬が入るのは、ここにあるものだけ */
  ads: {
    freee: {
      name: "freee会計",
      tag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW06+22F7EA+3SPO+9FHKUP" rel="nofollow">
<img border="0" width="336" height="280" alt="" src="https://www22.a8.net/svt/bgt?aid=261221766125&wid=001&eno=01&mid=s00000017718057021000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www11.a8.net/0.gif?a8mat=4BIW06+22F7EA+3SPO+9FHKUP" alt="">`,
    },
    moneyforward: {
      name: "マネーフォワード クラウド確定申告",
      tag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW06+402X6A+4JGQ+BYLJL" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www28.a8.net/svt/bgt?aid=261221766242&wid=001&eno=01&mid=s00000021185002009000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BIW06+402X6A+4JGQ+BYLJL" alt="">`,
    },
    yayoi: {
      name: "やよいの青色申告 オンライン",
      tag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW06+49LUUQ+35XE+661TT" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www25.a8.net/svt/bgt?aid=261221766258&wid=001&eno=01&mid=s00000014765001036000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4BIW06+49LUUQ+35XE+661TT" alt="">`,
    },
    matsui: {
      name: "松井証券のiDeCo",
      tag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW06+9QOC36+3XCC+BYT9D" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www29.a8.net/svt/bgt?aid=261221766589&wid=001&eno=01&mid=s00000018318002010000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www11.a8.net/0.gif?a8mat=4BIW06+9QOC36+3XCC+BYT9D" alt="">`,
    },
    dmmkabu: {
      name: "DMM 株",
      tag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW0C+8NDQ5U+1WP2+15P77L" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www28.a8.net/svt/bgt?aid=261221772523&wid=001&eno=01&mid=s00000008903007004000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www11.a8.net/0.gif?a8mat=4BIW0C+8NDQ5U+1WP2+15P77L" alt="">`,
    },
    misoca: {
      name: "Misoca（ミソカ）",
      tag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW0C+7JHOMQ+2ZJ4+68EPD" rel="nofollow">
<img border="0" width="336" height="280" alt="" src="https://www22.a8.net/svt/bgt?aid=261221772456&wid=001&eno=01&mid=s00000013936001047000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4BIW0C+7JHOMQ+2ZJ4+68EPD" alt="">`,
    },
    kanbei: {
      name: "KANBEI SIGN",
      tag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW0C+6TW1MA+3SPO+BEUDPD" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www28.a8.net/svt/bgt?aid=261221772413&wid=001&eno=01&mid=s00000017718069006000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4BIW0C+6TW1MA+3SPO+BEUDPD" alt="">`,
    },
    furusatohonpo: {
      name: "ふるさと本舗",
      tag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW0C+8VPSMQ+5IMU+601S1" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www24.a8.net/svt/bgt?aid=261221772537&wid=001&eno=01&mid=s00000025743001008000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www16.a8.net/0.gif?a8mat=4BIW0C+8VPSMQ+5IMU+601S1" alt="">`,
    },
    whisky: {
      name: "希少ウイスキーの返礼品",
      tag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW0C+9IXP82+5U6O+BXB8X" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www27.a8.net/svt/bgt?aid=261221772576&wid=001&eno=01&mid=s00000027240002003000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BIW0C+9IXP82+5U6O+BXB8X" alt="">`,
    },
    dodachallenge: {
      name: "dodaチャレンジ",
      tag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW0C+1VA04Y+47GS+5ZU29" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www25.a8.net/svt/bgt?aid=261221772113&wid=001&eno=01&mid=s00000019630001007000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4BIW0C+1VA04Y+47GS+5ZU29" alt="">`,
    },
  },

  /* 案B：転職ページ（/salary/） いちばん目立つボタン。提携できたら url: を広告リンクに変える
     ※広告リンクの行き先が「年収査定」でない場合は、cta: と points: の文も行き先に合わせること */
  salaryMain: {
    name: "dodaの年収査定",
    cta: "自分の適正年収を調べる",
    note: "無料・約3分。dodaの会員登録が必要です",
    points: [
      "自分の経歴なら、年収いくらが相場か",
      "今後30年間の年収の見通し",
      "経歴が近い人の転職例",
    ],
    url: "https://assess.doda.jp/",
  },

  /* 転職ページの「ほかの進め方」（文字だけの小さなリンク） */
  salary: [
    {
      purpose: "担当者に相談しながら進めたい",
      name: "リクルートエージェント",
      url: "https://www.r-agent.com/",
    },
    {
      purpose: "企業からのスカウトを待ちたい",
      name: "ビズリーチ",
      url: "https://www.bizreach.jp/",
    },
  ],

  /* 法人DXページ（/dx/）の「ほかの業務を減らす」（文字だけの小さなリンク） */
  dx: [
    { purpose: "勤怠の集計を減らしたい", name: "ジョブカン", url: "https://jobcan.ne.jp/" },
    { purpose: "経費精算を減らしたい", name: "HRMOS", url: "https://hrmos.co/kintai/" },
  ],

  /* 年収の壁ページ（/wall/） 広告が見つかったら ads: に足して入れ替える */
  wall: {
    /* 扶養の範囲に収まっている人へ */
    within: {
      name: "タイミー",
      cta: "数時間だけの仕事を探す",
      note: "登録無料。1回ごとに働く日を選べます",
      url: "https://timee.co.jp/",
    },
    /* 社会保険料を払っている人へ */
    over: {
      name: "リクルートスタッフィング",
      cta: "時給の高い仕事を相談する",
      note: "登録無料の派遣サービスです",
      url: "https://www.r-staffing.co.jp/",
    },
    others: [{ purpose: "近所のパート・アルバイトから選びたい", name: "タウンワーク", url: "https://townwork.net/" }],
  },
};
