import { useState } from "react";

const CATEGORIES = ["子ども用品", "家電", "家具", "キッチン", "ファッション", "本・雑誌", "スポーツ", "その他"];
const AREAS = ["さいたま市", "川口市", "所沢市", "熊谷市", "越谷市", "春日部市", "深谷市", "川越市", "志木市", "朝霞市"];

const CATEGORY_EMOJI = {
  "子ども用品": "🧸", "家電": "📺", "家具": "🪑", "キッチン": "🍳",
  "ファッション": "👗", "本・雑誌": "📚", "スポーツ": "⚽", "その他": "📦"
};

const INITIAL_ITEMS = [
  { id: 1, name: "深谷ねぎ大量（家庭菜園）", price: 300, category: "その他", area: "深谷市", spot: "深谷駅近く", emoji: "🧅", likes: 12, time: "10分前" },
  { id: 2, name: "鉄道模型セット Nゲージ", price: 8000, category: "その他", area: "さいたま市", spot: "大宮駅近く", emoji: "🚃", likes: 34, time: "1時間前" },
  { id: 3, name: "コナン君の自転車（美品）", price: 2500, category: "子ども用品", area: "所沢市", spot: "所沢駅近く", emoji: "🚲", likes: 8, time: "3時間前" },
  { id: 4, name: "浦和レッズ ユニフォーム L", price: 3000, category: "スポーツ", area: "さいたま市", spot: "浦和駅近く", emoji: "👕", likes: 21, time: "昨日" },
  { id: 5, name: "こたつ机（正方形・60cm）", price: 1500, category: "家具", area: "川口市", spot: "西川口駅近く", emoji: "🍵", likes: 5, time: "昨日" },
  { id: 6, name: "ムーミン絵本セット 10冊", price: 800, category: "本・雑誌", area: "越谷市", spot: "南越谷駅近く", emoji: "📚", likes: 17, time: "2日前" },
  { id: 7, name: "たこ焼き器（ほぼ未使用）", price: 500, category: "キッチン", area: "春日部市", spot: "春日部駅近く", emoji: "🐙", likes: 9, time: "2日前" },
];

function ItemCard({ item, onLike }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-orange-100 active:scale-95 transition-transform">
      <div className="h-36 flex items-center justify-center text-5xl relative"
        style={{ background: "linear-gradient(135deg, #fff7ed 0%, #fef3c7 100%)" }}>
        <span>{item.emoji}</span>
        <span className="absolute top-2 right-2 text-xs bg-white/80 backdrop-blur rounded-full px-2 py-0.5 text-gray-500 font-medium">
          {item.category}
        </span>
      </div>
      <div className="p-3">
        <p className="font-bold text-gray-800 text-sm leading-tight mb-1 line-clamp-2">{item.name}</p>
        <p className="text-red-600 font-black text-lg">¥{item.price.toLocaleString()}</p>
        <div className="flex items-center justify-between mt-2">
          <div>
            <p className="text-xs text-gray-500">📍 {item.spot}</p>
            <p className="text-xs text-gray-400">{item.time}</p>
          </div>
          <button onClick={() => onLike(item.id)}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-400 transition-colors">
            <span>🤍</span>
            <span>{item.likes}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function HomeTab({ items, onLike }) {
  const [filterArea, setFilterArea] = useState("すべて");
  const filtered = filterArea === "すべて" ? items : items.filter(i => i.area === filterArea);

  return (
    <div className="pb-24">
      {/* Hero */}
      <div className="px-4 py-5" style={{ background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 60%, #7f1d1d 100%)" }}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">🧅</span>
          <span className="text-white font-black text-xl tracking-wide">ネギたま</span>
        </div>
        <p className="text-red-200 text-xs">埼玉のご近所フリマ・手数料ずっと0円</p>
        <div className="mt-3 bg-white/20 rounded-xl flex items-center px-3 py-2 gap-2">
          <span className="text-white/70 text-sm">🔍</span>
          <span className="text-white/60 text-sm">商品を探す...</span>
        </div>
      </div>

      {/* Area filter */}
      <div className="px-4 py-3">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {["すべて", ...AREAS].map(area => (
            <button key={area}
              onClick={() => setFilterArea(area)}
              className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full font-medium transition-all ${
                filterArea === area
                  ? "bg-red-600 text-white shadow-sm"
                  : "bg-gray-100 text-gray-600"
              }`}>
              {area}
            </button>
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <div className="mx-4 mb-4 bg-orange-50 rounded-xl p-3 flex justify-around text-center">
        <div><p className="font-black text-red-600 text-lg">{items.length}</p><p className="text-xs text-gray-500">出品中</p></div>
        <div className="w-px bg-orange-200"/>
        <div><p className="font-black text-red-600 text-lg">0円</p><p className="text-xs text-gray-500">手数料</p></div>
        <div className="w-px bg-orange-200"/>
        <div><p className="font-black text-red-600 text-lg">{AREAS.length}</p><p className="text-xs text-gray-500">対応市町村</p></div>
      </div>

      <div className="px-4">
        <p className="text-xs text-gray-400 mb-3 font-medium">
          {filterArea === "すべて" ? "✨ 新着順" : `📍 ${filterArea}の出品`}（{filtered.length}件）
        </p>
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <p className="text-4xl mb-2">😢</p>
            <p className="text-sm">この地域の出品はまだありません</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map(item => <ItemCard key={item.id} item={item} onLike={onLike} />)}
          </div>
        )}
      </div>
    </div>
  );
}

function SellTab({ onPost }) {
  const [form, setForm] = useState({ name: "", price: "", category: "その他", area: "さいたま市", spot: "" });
  const [done, setDone] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.name || !form.price) return;
    onPost({
      id: Date.now(), name: form.name, price: parseInt(form.price),
      category: form.category, area: form.area,
      spot: form.spot || `${form.area}駅近く`,
      emoji: CATEGORY_EMOJI[form.category] || "📦",
      likes: 0, time: "たった今"
    });
    setDone(true);
    setTimeout(() => { setDone(false); setForm({ name: "", price: "", category: "その他", area: "さいたま市", spot: "" }); }, 2000);
  };

  if (done) return (
    <div className="flex flex-col items-center justify-center h-96 gap-4">
      <div className="text-6xl animate-bounce">🎉</div>
      <p className="font-black text-xl text-red-600">出品完了！</p>
      <p className="text-sm text-gray-500">ホームに追加されました</p>
    </div>
  );

  return (
    <div className="pb-24">
      <div className="px-4 pt-6 pb-4 border-b border-orange-100">
        <h2 className="font-black text-xl text-gray-800">🧅 出品する</h2>
        <p className="text-xs text-gray-400 mt-1">手数料ずっと0円・近所で手渡し</p>
      </div>

      <div className="px-4 py-5 space-y-5">
        {/* Photo area */}
        <div className="h-36 rounded-2xl border-2 border-dashed border-orange-300 flex flex-col items-center justify-center gap-2 bg-orange-50 cursor-pointer active:bg-orange-100 transition-colors">
          <span className="text-3xl">📷</span>
          <p className="text-sm text-orange-400 font-medium">写真を追加</p>
          <p className="text-xs text-gray-400">タップして選択</p>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-600 mb-1.5 block">商品名 *</label>
          <input value={form.name} onChange={e => set("name", e.target.value)}
            placeholder="例：深谷ねぎ、子ども用自転車..."
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 bg-gray-50" />
        </div>

        <div>
          <label className="text-xs font-bold text-gray-600 mb-1.5 block">価格（円）*</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">¥</span>
            <input type="number" value={form.price} onChange={e => set("price", e.target.value)}
              placeholder="0"
              className="w-full border border-gray-200 rounded-xl pl-8 pr-4 py-3 text-sm focus:outline-none focus:border-red-400 bg-gray-50" />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-600 mb-2 block">カテゴリ</label>
          <div className="grid grid-cols-4 gap-2">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => set("category", cat)}
                className={`rounded-xl py-2 px-1 text-xs font-medium transition-all flex flex-col items-center gap-1 ${
                  form.category === cat ? "bg-red-600 text-white shadow-sm" : "bg-gray-100 text-gray-600"
                }`}>
                <span>{CATEGORY_EMOJI[cat]}</span>
                <span className="leading-tight">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-600 mb-1.5 block">受け渡しエリア</label>
          <select value={form.area} onChange={e => set("area", e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 bg-gray-50">
            {AREAS.map(a => <option key={a}>{a}</option>)}
          </select>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-600 mb-1.5 block">受け渡し場所のヒント（任意）</label>
          <input value={form.spot} onChange={e => set("spot", e.target.value)}
            placeholder="例：大宮駅東口のコンビニ前"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 bg-gray-50" />
        </div>

        <button onClick={handleSubmit}
          disabled={!form.name || !form.price}
          className="w-full py-4 rounded-2xl font-black text-white text-base transition-all disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 shadow-md"
          style={{ background: !form.name || !form.price ? "#ccc" : "linear-gradient(135deg, #dc2626, #b91c1c)" }}>
          🧅 出品する（手数料0円）
        </button>
      </div>
    </div>
  );
}

function MyPageTab({ items }) {
  const myItems = items.slice(-3);
  return (
    <div className="pb-24">
      <div className="px-4 pt-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
            style={{ background: "linear-gradient(135deg, #fef3c7, #fed7aa)" }}>
            🧡
          </div>
          <div>
            <p className="font-black text-lg text-gray-800">さいたまユーザー</p>
            <p className="text-xs text-gray-400">📍 さいたま市 · 2024年から利用</p>
            <div className="flex items-center gap-1 mt-1">
              {"⭐⭐⭐⭐⭐".split("").map((s, i) => <span key={i} className="text-xs">{s}</span>)}
              <span className="text-xs text-gray-500 ml-1">4.9（23件）</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "出品数", value: items.length, icon: "📦" },
            { label: "取引完了", value: "12", icon: "✅" },
            { label: "いいね！", value: items.reduce((s, i) => s + i.likes, 0), icon: "🤍" },
          ].map(s => (
            <div key={s.label} className="bg-orange-50 rounded-2xl p-3 text-center">
              <p className="text-xl mb-1">{s.icon}</p>
              <p className="font-black text-red-600 text-lg">{s.value}</p>
              <p className="text-xs text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Recent listings */}
        <p className="font-bold text-gray-700 mb-3 text-sm">最近の出品</p>
        <div className="space-y-3">
          {myItems.map(item => (
            <div key={item.id} className="flex items-center gap-3 bg-white rounded-2xl p-3 border border-orange-100 shadow-sm">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: "linear-gradient(135deg, #fff7ed, #fef3c7)" }}>
                {item.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-800 truncate">{item.name}</p>
                <p className="text-xs text-gray-500">📍 {item.area}</p>
              </div>
              <p className="text-red-600 font-black text-sm flex-shrink-0">¥{item.price.toLocaleString()}</p>
            </div>
          ))}
        </div>

        {/* Menu */}
        <div className="mt-6 space-y-2">
          {["🔔 通知設定", "⭐ お気に入り一覧", "📋 取引履歴", "🛡️ 安心・安全ガイド", "❓ ヘルプ"].map(m => (
            <button key={m} className="w-full flex items-center justify-between bg-white rounded-xl px-4 py-3 text-sm text-gray-700 border border-gray-100 active:bg-gray-50">
              <span>{m}</span>
              <span className="text-gray-300">›</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("home");
  const [items, setItems] = useState(INITIAL_ITEMS);

  const handleLike = (id) => setItems(prev => prev.map(i => i.id === id ? { ...i, likes: i.likes + 1 } : i));
  const handlePost = (item) => { setItems(prev => [item, ...prev]); setTab("home"); };

  const tabs = [
    { id: "home", label: "ホーム", icon: "🏠" },
    { id: "sell", label: "出品", icon: "➕" },
    { id: "mypage", label: "マイページ", icon: "👤" },
  ];

  return (
    <div className="min-h-screen bg-orange-50" style={{ maxWidth: 390, margin: "0 auto", fontFamily: "'Hiragino Sans', 'Yu Gothic', sans-serif" }}>
      <div className="relative">
        {tab === "home" && <HomeTab items={items} onLike={handleLike} />}
        {tab === "sell" && <SellTab onPost={handlePost} />}
        {tab === "mypage" && <MyPageTab items={items} />}
      </div>

      {/* Bottom nav */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full bg-white border-t border-orange-100 shadow-lg z-50"
        style={{ maxWidth: 390 }}>
        <div className="flex">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex-1 flex flex-col items-center py-3 gap-0.5 transition-all ${
                tab === t.id ? "text-red-600" : "text-gray-400"
              }`}>
              <span className="text-xl">{t.icon}</span>
              <span className={`text-xs font-medium ${tab === t.id ? "font-bold" : ""}`}>{t.label}</span>
              {tab === t.id && <div className="w-1 h-1 rounded-full bg-red-600 mt-0.5"/>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
