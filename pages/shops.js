import Layout from '../components/Layout'
import { useState } from 'react'

export default function Shops() {
  // サンプルの参加店舗データ
  const [shops] = useState([
    {
      id: 1,
      name: "居酒屋 常滑港",
      category: "居酒屋",
      description: "伊勢湾の新鮮な海の幸と愛知の地酒が自慢の老舗居酒屋",
      speciality: "アナゴの白焼き",
      drink: "知多の地酒",
      address: "常滑市栄町3-15",
      phone: "0569-35-XXXX",
      hours: "17:00-23:00",
      closedDay: "月曜日",
      tags: ["海鮮", "地酒", "老舗"]
    },
    {
      id: 2,
      name: "炭火焼鳥 やきとり横丁",
      category: "焼鳥・居酒屋",
      description: "炭火でじっくり焼き上げる絶品やきとりと常滑焼の器で飲むビール",
      speciality: "名古屋コーチンの焼き鳥",
      drink: "生ビール（常滑焼ジョッキ）",
      address: "常滑市鯉江本町5-168",
      phone: "0569-34-XXXX",
      hours: "18:00-24:00",
      closedDay: "日曜日",
      tags: ["焼鳥", "ビール", "名古屋コーチン"]
    },
    {
      id: 3,
      name: "Bar 土管通り",
      category: "バー",
      description: "やきもの散歩道沿いの隠れ家的バー。カクテルとおつまみでゆったり",
      speciality: "常滑チーズ盛り合わせ",
      drink: "季節のカクテル",
      address: "常滑市栄町4-7",
      phone: "0569-36-XXXX",
      hours: "19:00-02:00",
      closedDay: "火曜日",
      tags: ["バー", "カクテル", "チーズ"]
    },
    {
      id: 4,
      name: "立ち飲み 煙突",
      category: "立ち飲み",
      description: "気軽に立ち寄れる立ち飲み屋。地元の常連客との交流も楽しめる",
      speciality: "どて煮",
      drink: "赤味噌ハイボール",
      address: "常滑市陶郷町3-22",
      phone: "0569-37-XXXX",
      hours: "16:00-22:00",
      closedDay: "木曜日",
      tags: ["立ち飲み", "どて煮", "地元密着"]
    },
    {
      id: 5,
      name: "カフェ&バー 招き猫",
      category: "カフェ・バー",
      description: "昼はカフェ、夜はバーの二面性。常滑焼の器でいただく料理が人気",
      speciality: "常滑焼プレート",
      drink: "コーヒー酎ハイ",
      address: "常滑市栄町2-30",
      phone: "0569-38-XXXX",
      hours: "11:00-23:00",
      closedDay: "水曜日",
      tags: ["カフェ", "常滑焼", "昼夜営業"]
    },
    {
      id: 6,
      name: "和食処 陶器蔵",
      category: "和食・割烹",
      description: "常滑の歴史を感じる蔵を改装した和食店。季節の会席料理が絶品",
      speciality: "知多牛の陶板焼き",
      drink: "日本酒利き酒セット",
      address: "常滑市陶郷町1-8",
      phone: "0569-39-XXXX",
      hours: "17:30-22:00",
      closedDay: "月曜日",
      tags: ["和食", "知多牛", "日本酒"]
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState("全て");
  const categories = ["全て", "居酒屋", "焼鳥・居酒屋", "バー", "立ち飲み", "カフェ・バー", "和食・割烹"];

  const filteredShops = selectedCategory === "全て" 
    ? shops 
    : shops.filter(shop => shop.category === selectedCategory);

  return (
    <Layout title="参加店一覧 | 酔いどれ散歩道 | 常滑市">
      {/* ヒーローセクション */}
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">参加店一覧</h1>
          <p className="page-subtitle">
            常滑市内の厳選された飲食店が、特別な「せんべろセット」でお待ちしています
          </p>
        </div>
      </section>

      {/* フィルターセクション */}
      <section className="section filter-section">
        <div className="container">
          <div className="filter-tabs">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-tab ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 参加店舗一覧 */}
      <section className="section shops-list">
        <div className="container">
          <div className="shops-grid">
            {filteredShops.map(shop => (
              <div key={shop.id} className="shop-card-detailed">
                <div className="shop-header">
                  <h3 className="shop-name">{shop.name}</h3>
                  <span className="shop-category">{shop.category}</span>
                </div>
                
                <p className="shop-description">{shop.description}</p>
                
                <div className="senberro-set">
                  <h4>せんべろセット（¥1,000）</h4>
                  <div className="set-items">
                    <div className="set-item">
                      <i className="fas fa-wine-glass"></i>
                      <span>{shop.drink}</span>
                    </div>
                    <div className="set-item">
                      <i className="fas fa-utensils"></i>
                      <span>{shop.speciality}</span>
                    </div>
                  </div>
                </div>

                <div className="shop-info">
                  <div className="info-item">
                    <i className="fas fa-map-marker-alt"></i>
                    <span>{shop.address}</span>
                  </div>
                  <div className="info-item">
                    <i className="fas fa-phone"></i>
                    <span>{shop.phone}</span>
                  </div>
                  <div className="info-item">
                    <i className="fas fa-clock"></i>
                    <span>{shop.hours}</span>
                  </div>
                  <div className="info-item">
                    <i className="fas fa-calendar-times"></i>
                    <span>定休日: {shop.closedDay}</span>
                  </div>
                </div>

                <div className="shop-tags">
                  {shop.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 地図セクション */}
      <section className="section map-section">
        <div className="container">
          <h2 className="section-title">参加店舗マップ</h2>
          <div className="map-container">
            <div className="map-placeholder">
              <i className="fas fa-map-marked-alt"></i>
              <h3>常滑市参加店舗マップ</h3>
              <p>各参加店舗の位置と散歩ルートをご確認いただけます</p>
              <button className="btn">
                Googleマップで見る
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 利用案内 */}
      <section className="section usage-guide">
        <div className="container">
          <h2 className="section-title">ご利用案内</h2>
          <div className="guide-grid">
            <div className="guide-item">
              <div className="guide-icon">
                <i className="fas fa-yen-sign"></i>
              </div>
              <h3>統一価格</h3>
              <p>全参加店舗で「せんべろセット」は1000円（税込）の統一価格です。</p>
            </div>
            
            <div className="guide-item">
              <div className="guide-icon">
                <i className="fas fa-calendar-check"></i>
              </div>
              <h3>予約不要</h3>
              <p>事前予約は不要です。各店舗に直接お越しいただき、「せんべろセット」をご注文ください。</p>
            </div>
            
            <div className="guide-item">
              <div className="guide-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>営業時間</h3>
              <p>各店舗の営業時間は異なります。事前に営業時間をご確認の上お越しください。</p>
            </div>
            
            <div className="guide-item">
              <div className="guide-icon">
                <i className="fas fa-walking"></i>
              </div>
              <h3>街歩き</h3>
              <p>やきもの散歩道を歩きながら、複数の店舗をめぐってお楽しみください。</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>参加方法を確認しませんか？</h2>
            <p>
              気になる店舗は見つかりましたか？<br />
              詳しい参加方法や注意事項をご確認ください。
            </p>
            <div className="cta-buttons">
              <a href="/how-to-join" className="btn btn-large">
                参加方法を見る
              </a>
              <a href="/about" className="btn btn-secondary btn-large">
                企画について
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}