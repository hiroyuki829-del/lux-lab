// アプリ一覧データ
// 新しいアプリを追加するときは、この配列にブロックを1つ足してください。
// status: "live"（公開中）/ "soon"（準備中）
// category: "game"（ゲーム）/ "tool"（ツール）

window.APPS = [
  {
    id: "houkago-donuts-club",
    title: "放課後ドーナツ部",
    category: "game",
    status: "live",
    url: "https://houkago-donuts-club.vercel.app/",
    image: "assets/houkago-donuts.jpg",
    accent: "#e7548c",
    description:
      "注文どおりにパーツをタップしてドーナツを作る、90秒タイムアタック。菜月・ほの香・千紘の3人が相棒として応援してくれます。スマホでもPCでも、登録なしですぐ遊べます。",
    tags: ["ブラウザゲーム", "タイムアタック", "カード収集"],
    released: "2026-11-28",
    button: "遊んでみる",
  },
  {
    id: "chara-qr-maker",
    title: "キャラQRメーカー",
    category: "tool",
    status: "soon",
    url: "",
    image: "assets/chara-qr.jpg",
    accent: "#7c4dff",
    description:
      "好きなキャラクターが、あなたのURLのQRコードを持ってくれるイラストメーカー。URL・参照画像・好きな色を指定するだけ。無料で使えます（回数制限つき）。",
    tags: ["AIイラスト", "QRコード", "無料"],
    released: "",
    button: "近日公開",
  },
];

window.NEWS = [
  { date: "2026-12-21", text: "「キャラQRメーカー」を制作中です。公開までもう少しお待ちください。" },
  { date: "2026-11-28", text: "ブラウザゲーム「放課後ドーナツ部」を公開しました。" },
];
