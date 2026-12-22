/* =====================================================================
   計算JAWS 共通設定ファイル
   サービス紹介カードのリンクと文言は、このファイルだけで変えられます。

   【ASP審査に通ったら】
   1. 差し替えたいサービスの url: の " " の中を、ASPでもらったURLに変える
   2. GitHub上で保存（Commit changes）する → 数分で自動的に公開サイトへ反映
   ※ " " や , を消さないように注意。もし消してしまっても、
      公開中のサイトは前の状態のまま残ります。
   ※ url を "" （空）にすると、そのカードは表示されません。
   ===================================================================== */
export const config = {
  /* お問い合わせフォームの届け先（FormSubmit から届く、アドレスの代わりの文字列）
     ※このファイルは誰でも見られるので、メールアドレスそのものは書かないこと */
  contactFormId: "1580cac10673b147d3f6d727c9fa8a89",

  /* 案A：税金ページ（/tax/）  cta: はボタンの文字 */
  tax: [
    {
      rank: "1",
      name: "freee会計",
      tagline: "はじめての青色申告にいちばん優しい",
      price: "月1,200円〜（スターター）",
      badge: "初心者満足度 No.1",
      features: [
        "銀行・クレジットカードを自動連携",
        "質問に答えるだけで確定申告書が完成",
        "スマホだけで申告まで完結",
      ],
      cta: "無料で試してみる",
      url: "https://www.freee.co.jp/",
      highlight: true,
    },
    {
      rank: "2",
      name: "マネーフォワード クラウド確定申告",
      tagline: "会社員の副業申告と相性がいい定番",
      price: "月1,280円〜（パーソナルミニ）",
      badge: "副業会社員に人気",
      features: [
        "給与所得と副業所得をまとめて管理",
        "自動で仕訳、レシートはスマホ撮影",
        "青色申告決算書を自動作成",
      ],
      cta: "無料プランを見る",
      url: "https://biz.moneyforward.com/tax_return/",
      highlight: false,
    },
    {
      rank: "3",
      name: "やよいの青色申告オンライン",
      tagline: "電話サポート重視ならここ",
      price: "年1万円台〜（セルフプラン）",
      badge: "サポート充実",
      features: [
        "専門スタッフへの電話相談つき",
        "65万円控除の決算書をかんたん作成",
        "長年使われている安心の操作性",
      ],
      cta: "プランを確認する",
      url: "https://www.yayoi-kk.co.jp/products/aoiro_ol/",
      highlight: false,
    },
  ],

  /* 税金ページのバナー広告（A8.netのタグを、そのまま ` ` の間へ貼る） */
  taxBanners: [
    // freee会計（A8.net、336×280）
    `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW06+22F7EA+3SPO+9FHKUP" rel="nofollow">
<img border="0" width="336" height="280" alt="" src="https://www22.a8.net/svt/bgt?aid=261221766125&wid=001&eno=01&mid=s00000017718057021000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www11.a8.net/0.gif?a8mat=4BIW06+22F7EA+3SPO+9FHKUP" alt="">`,
    // マネーフォワード クラウド確定申告（A8.net、300×250）
    `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW06+402X6A+4JGQ+BYLJL" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www28.a8.net/svt/bgt?aid=261221766242&wid=001&eno=01&mid=s00000021185002009000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BIW06+402X6A+4JGQ+BYLJL" alt="">`,
    // やよいの青色申告 オンライン（A8.net、300×250）
    `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW06+49LUUQ+35XE+661TT" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www25.a8.net/svt/bgt?aid=261221766258&wid=001&eno=01&mid=s00000014765001036000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4BIW06+49LUUQ+35XE+661TT" alt="">`,
  ],

  /* 案B：転職ページ（/salary/）  cta: はボタンの文字 */
  salary: [
    {
      rank: "1",
      name: "リクルートエージェント",
      tagline: "求人数が多く、初めての転職でも動きやすい",
      price: "完全無料（転職成功時に企業が費用負担）",
      badge: "求人数 No.1クラス",
      features: [
        "非公開求人を含む幅広い求人を紹介",
        "キャリアアドバイザーが応募書類を添削",
        "年収交渉までサポートしてくれる",
      ],
      cta: "無料で相談してみる",
      url: "https://www.r-agent.com/",
      highlight: true,
    },
    {
      rank: "2",
      name: "ビズリーチ",
      tagline: "年収アップを狙うなら、スカウト型が有利",
      price: "登録無料（一部有料プランあり）",
      badge: "ハイクラスに強い",
      features: [
        "企業・ヘッドハンターから直接スカウト",
        "年収1,000万円以上の求人も豊富",
        "自分の市場価値を数値で確認できる",
      ],
      cta: "無料で登録する",
      url: "https://www.bizreach.jp/",
      highlight: false,
    },
    {
      rank: "3",
      name: "doda",
      tagline: "求人検索とエージェントを両方使える",
      price: "完全無料",
      badge: "使い分けがしやすい",
      features: [
        "自分で探す検索とエージェント支援の併用",
        "転職サイト・エージェント・スカウトが1つに",
        "書類添削や面接対策のノウハウが充実",
      ],
      cta: "求人を見てみる",
      url: "https://doda.jp/",
      highlight: false,
    },
  ],

  /* 転職ページのバナー広告（A8.netのタグを、そのまま ` ` の間へ貼る） */
  salaryBanners: [
    // doda チャレンジ＝障害のある方向けの転職サービス（A8.net、300×250）
    `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW0C+1VA04Y+47GS+5ZU29" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www25.a8.net/svt/bgt?aid=261221772113&wid=001&eno=01&mid=s00000019630001007000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4BIW0C+1VA04Y+47GS+5ZU29" alt="">`,
  ],

  /* 案C：法人DXページ（/dx/）  cta: はボタンの文字 */
  dx: [
    {
      rank: "1",
      name: "ジョブカン",
      tagline: "勤怠・経費・給与をまとめてクラウド化",
      price: "1人あたり月額300円前後〜（要見積）",
      badge: "導入社数 30万社以上",
      features: [
        "勤怠管理と給与計算の連携が標準装備",
        "打刻データから残業代を自動集計",
        "無料プランから段階的に拡張できる",
      ],
      cta: "無料で資料請求する",
      url: "https://jobcan.ne.jp/",
      highlight: true,
    },
    {
      rank: "2",
      name: "HRMOS勤怠・経費",
      tagline: "紙の経費精算と押印フローをなくす",
      price: "月額330円前後／1人（要見積）",
      badge: "バックオフィス一体型",
      features: [
        "領収書はスマホ撮影でそのまま申請",
        "勤怠・給与・経費を同一データで管理",
        "承認経路をテンプレート化して属人化を解消",
      ],
      cta: "無料で資料請求する",
      url: "https://hrmos.co/kintai/",
      highlight: false,
    },
    {
      rank: "3",
      name: "freee / マネーフォワード クラウド",
      tagline: "請求書・会計・給与の連携が強い定番",
      price: "スモールビジネス向け月額1,000円台〜",
      badge: "会計ソフト定番",
      features: [
        "請求書の発行から入金消込まで自動化",
        "銀行・カード明細の自動取込で仕訳が不要",
        "税理士・社労士とのデータ共有がしやすい",
      ],
      cta: "無料で資料請求する",
      url: "https://biz.moneyforward.com/",
      highlight: false,
    },
  ],

  /* 法人DXページのバナー広告（A8.netのタグを、そのまま ` ` の間へ貼る） */
  dxBanners: [
    // KANBEI SIGN＝電子契約（A8.net、300×250）
    `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW0C+6TW1MA+3SPO+BEUDPD" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www28.a8.net/svt/bgt?aid=261221772413&wid=001&eno=01&mid=s00000017718069006000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4BIW0C+6TW1MA+3SPO+BEUDPD" alt="">`,
    // Misoca＝弥生の請求書作成サービス（A8.net、336×280）
    `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW0C+7JHOMQ+2ZJ4+68EPD" rel="nofollow">
<img border="0" width="336" height="280" alt="" src="https://www22.a8.net/svt/bgt?aid=261221772456&wid=001&eno=01&mid=s00000013936001047000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4BIW0C+7JHOMQ+2ZJ4+68EPD" alt="">`,
  ],

  /* ふるさと納税ページのバナー広告（A8.netのタグを、そのまま ` ` の間へ貼る） */
  furusatoBanners: [
    // ふるさと本舗（A8.net、300×250）
    `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW0C+8VPSMQ+5IMU+601S1" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www24.a8.net/svt/bgt?aid=261221772537&wid=001&eno=01&mid=s00000025743001008000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www16.a8.net/0.gif?a8mat=4BIW0C+8VPSMQ+5IMU+601S1" alt="">`,
    // 希少ウイスキー＝ふるさと納税の返礼品（A8.net、300×250）
    `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW0C+9IXP82+5U6O+BXB8X" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www27.a8.net/svt/bgt?aid=261221772576&wid=001&eno=01&mid=s00000027240002003000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BIW0C+9IXP82+5U6O+BXB8X" alt="">`,
  ],

  /* 医療費控除ページのバナー広告（A8.netのタグを、そのまま ` ` の間へ貼る） */
  medicalBanners: [],

  /* 年収の壁ページ（/wall/） */
  wall: [
    {
      rank: "1",
      name: "タイミー",
      tagline: "1回数時間から働けて、年収を調整しやすい",
      price: "登録・利用すべて無料",
      badge: "スキマバイト",
      features: [
        "1勤務から応募でき、扶養内に収まるよう調整しやすい",
        "空いた時間に単発で働けるので年収の上乗せに向く",
        "勤務後に評価がわかるので次の仕事を選びやすい",
      ],
      cta: "スキマバイトを探す",
      url: "https://timee.co.jp/",
      highlight: true,
    },
    {
      rank: "2",
      name: "タウンワーク",
      tagline: "時給と週の勤務時間から、扶養内の求人を探せる",
      price: "登録・利用すべて無料",
      badge: "求人数が多い",
      features: [
        "「扶養内OK」「週3日から」などの条件で絞り込める",
        "自宅近くのパート・アルバイトをまとめて比較",
        "シフトの入り方を応募前に確認しやすい",
      ],
      cta: "扶養内の求人を見る",
      url: "https://townwork.net/",
      highlight: false,
    },
    {
      rank: "3",
      name: "リクルートスタッフィング",
      tagline: "社会保険の加入を見据えて働き方を相談できる",
      price: "登録・仕事紹介は無料",
      badge: "時短からフルタイムまで",
      features: [
        "週20時間以上の案件も豊富で加入条件を満たしやすい",
        "保険の加入条件を担当者に相談できる",
        "経験を活かして時給を上げやすい",
      ],
      cta: "働き方を相談する",
      url: "https://www.r-staffing.co.jp/",
      highlight: false,
    },
  ],

  /* 年収の壁ページのバナー広告（A8.netのタグを、そのまま ` ` の間へ貼る） */
  wallBanners: [],

  /* iDeCo・新NISAページ（/ideco-nisa/） */
  nisa: [
    {
      rank: "1",
      name: "SBI証券",
      tagline: "iDeCoもNISAも、手数料の安さで選ぶならここ",
      price: "iDeCo事務手数料 月額186円〜",
      badge: "ネット証券最大手",
      features: [
        "iDeCoの加入時・運用中の手数料が業界最低水準",
        "新NISAの投資信託・米国株の品ぞろえが豊富",
        "三井住友カードの積立でポイントが貯まる",
      ],
      cta: "無料で口座を開設する",
      url: "https://www.sbisec.co.jp/",
      highlight: true,
    },
    {
      rank: "2",
      name: "楽天証券",
      tagline: "楽天ポイントで、無理なく積立を続けたい人に",
      price: "iDeCo事務手数料 月額186円〜",
      badge: "初心者口座数No.1クラス",
      features: [
        "楽天ポイントを使って投資信託を購入できる",
        "iDeCoの掛金変更・運用商品の変更がWebで完結",
        "新NISAの積立設定がスマホだけで完了",
      ],
      cta: "無料で口座を開設する",
      url: "https://www.rakuten-sec.co.jp/",
      highlight: false,
    },
    {
      rank: "3",
      name: "マネックス証券",
      tagline: "米国株と長期積立を組み合わせたい人に",
      price: "iDeCo事務手数料 月額186円〜",
      badge: "米国株に強い",
      features: [
        "米国株の買付手数料が無料",
        "クレジットカードからの積立に対応",
        "分析レポートが豊富で勉強しながら始められる",
      ],
      cta: "無料で口座を開設する",
      url: "https://www.monex.co.jp/",
      highlight: false,
    },
  ],

  /* iDeCo・新NISAページのバナー広告（カードの下に表示）
     A8.netの広告タグを、1文字も変えずに ` ` の間へ貼る。[ ] の中を空にすると表示されない */
  nisaBanners: [
    // 松井証券 iDeCo（A8.net、300×250）
    `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW06+9QOC36+3XCC+BYT9D" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www29.a8.net/svt/bgt?aid=261221766589&wid=001&eno=01&mid=s00000018318002010000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www11.a8.net/0.gif?a8mat=4BIW06+9QOC36+3XCC+BYT9D" alt="">`,
    // DMM株＝日本株・米国株・NISA（A8.net、300×250）
    `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW0C+8NDQ5U+1WP2+15P77L" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www28.a8.net/svt/bgt?aid=261221772523&wid=001&eno=01&mid=s00000008903007004000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www11.a8.net/0.gif?a8mat=4BIW0C+8NDQ5U+1WP2+15P77L" alt="">`,
  ],

  /* 失業保険ページ（/unemployment/） */
  unemployment: [
    {
      rank: "1",
      name: "リクルートエージェント",
      tagline: "求人数が多く、退職前から動けるので再就職手当も狙いやすい",
      price: "完全無料（転職成功時に企業が費用負担）",
      badge: "求人数 No.1クラス",
      features: [
        "在職中でもキャリア相談・求人紹介ができる",
        "早期の内定で再就職手当の対象になりやすい",
        "給付の手続きと並行して活動できる",
      ],
      cta: "無料で相談してみる",
      url: "https://www.r-agent.com/",
      highlight: true,
    },
    {
      rank: "2",
      name: "doda",
      tagline: "求人検索とエージェント支援をまとめて使える",
      price: "完全無料",
      badge: "使い分けがしやすい",
      features: [
        "自分で探す検索とエージェント支援の併用",
        "書類添削・面接対策のノウハウが充実",
        "給与・勤務地・残業時間で比較しやすい",
      ],
      cta: "求人を見てみる",
      url: "https://doda.jp/",
      highlight: false,
    },
  ],

  /* 失業保険ページのバナー広告（A8.netのタグを、そのまま ` ` の間へ貼る） */
  unemploymentBanners: [
    // doda チャレンジ＝障害のある方向けの転職サービス（A8.net、300×250）
    `<a href="https://px.a8.net/svt/ejp?a8mat=4BIW0C+1VA04Y+47GS+5ZU29" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www25.a8.net/svt/bgt?aid=261221772113&wid=001&eno=01&mid=s00000019630001007000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4BIW0C+1VA04Y+47GS+5ZU29" alt="">`,
  ],
};
