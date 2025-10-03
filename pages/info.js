import Layout from '../components/Layout'
import Link from 'next/link'

export default function Info() {
  const newsItems = [
    {
      id: 1,
      date: "2024.12.01",
      category: "お知らせ",
      title: "酔いどれ散歩道イベント開催決定！",
      summary: "常滑市内での「酔いどれ散歩道」イベントの開催が正式に決定いたしました。参加店舗も順次発表予定です。",
      isNew: true
    },
    {
      id: 2,
      date: "2024.11.28",
      category: "参加店舗",
      title: "新規参加店舗「和食処 陶器蔵」が決定",
      summary: "常滑の歴史を感じる蔵を改装した和食店「和食処 陶器蔵」の参加が決定しました。知多牛の陶板焼きが自慢です。",
      isNew: true
    },
    {
      id: 3,
      date: "2024.11.25",
      category: "参加店舗",
      title: "参加店舗「カフェ&バー 招き猫」が追加",
      summary: "昼はカフェ、夜はバーの二面性を持つ「カフェ&バー 招き猫」が参加決定。常滑焼の器でいただく料理が人気です。",
      isNew: false
    },
    {
      id: 4,
      date: "2024.11.20",
      category: "イベント",
      title: "やきもの散歩道での特別企画について",
      summary: "酔いどれ散歩道期間中は、やきもの散歩道で特別な案内ツアーも開催予定です。詳細は後日発表いたします。",
      isNew: false
    },
    {
      id: 5,
      date: "2024.11.15",
      category: "参加店舗",
      title: "「立ち飲み 煙突」の参加が決定",
      summary: "気軽に立ち寄れる立ち飲み屋「立ち飲み 煙突」の参加が決定。名物のどて煮と赤味噌ハイボールをお楽しみください。",
      isNew: false
    }
  ];

  return (
    <Layout title="インフォメーション | 酔いどれ散歩道 | 常滑市">
      {/* ヒーローセクション */}
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">インフォメーション</h1>
          <p className="page-subtitle">
            酔いどれ散歩道の最新情報・お知らせ
          </p>
        </div>
      </section>

      {/* 最新ニュース */}
      <section className="section news-section">
        <div className="container">
          <h2 className="section-title">最新ニュース</h2>
          <div className="news-grid">
            {newsItems.map(news => (
              <article key={news.id} className="news-card">
                <div className="news-header">
                  <time className="news-date">{news.date}</time>
                  <span className={`news-category ${news.category === 'お知らせ' ? 'announcement' : news.category === '参加店舗' ? 'shop' : 'event'}`}>
                    {news.category}
                  </span>
                  {news.isNew && <span className="new-badge">NEW</span>}
                </div>
                <h3 className="news-title">{news.title}</h3>
                <p className="news-summary">{news.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* イベント概要 */}
      <section className="section event-overview">
        <div className="container">
          <h2 className="section-title">イベント概要</h2>
          <div className="overview-grid">
            <div className="overview-card">
              <div className="overview-icon">
                <i className="fas fa-calendar-alt"></i>
              </div>
              <h3>開催期間</h3>
              <p>
                <strong>通年開催</strong><br />
                各参加店舗の営業時間内でお楽しみいただけます
              </p>
            </div>

            <div className="overview-card">
              <div className="overview-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <h3>開催場所</h3>
              <p>
                <strong>愛知県常滑市内</strong><br />
                やきもの散歩道エリアを中心とした参加店舗
              </p>
            </div>

            <div className="overview-card">
              <div className="overview-icon">
                <i className="fas fa-yen-sign"></i>
              </div>
              <h3>参加費用</h3>
              <p>
                <strong>せんべろセット 1,000円</strong><br />
                ドリンク1杯＋お店自慢のフード
              </p>
            </div>

            <div className="overview-card">
              <div className="overview-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>参加対象</h3>
              <p>
                <strong>20歳以上の方</strong><br />
                常滑市民・観光客どなたでも
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 交通・アクセス */}
      <section className="section access-section">
        <div className="container">
          <h2 className="section-title">交通・アクセス</h2>
          <div className="access-content">
            <div className="access-main">
              <h3>常滑市へのアクセス</h3>
              <div className="access-methods">
                <div className="access-method">
                  <div className="method-icon">
                    <i className="fas fa-train"></i>
                  </div>
                  <div className="method-info">
                    <h4>電車（推奨）</h4>
                    <p>名鉄常滑線「常滑駅」下車</p>
                    <ul>
                      <li>名古屋駅から約30分</li>
                      <li>金山駅から約25分</li>
                      <li>中部国際空港から約5分</li>
                    </ul>
                  </div>
                </div>

                <div className="access-method">
                  <div className="method-icon">
                    <i className="fas fa-car"></i>
                  </div>
                  <div className="method-info">
                    <h4>自動車</h4>
                    <p>知多半島道路「常滑IC」から市内へ</p>
                    <ul>
                      <li>名古屋市内から約40分</li>
                      <li>市内各所に有料駐車場あり</li>
                    </ul>
                    <p className="warning">
                      ⚠️ 飲酒される方は公共交通機関をご利用ください
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="access-map">
              <div className="map-placeholder">
                <i className="fas fa-map"></i>
                <h4>常滑市アクセスマップ</h4>
                <p>詳しい交通案内とルート検索</p>
                <button className="btn btn-outline">
                  Googleマップで見る
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* お問い合わせ */}
      <section className="section contact-section">
        <div className="container">
          <h2 className="section-title">お問い合わせ</h2>
          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <h3>一般のお問い合わせ</h3>
              <p>
                酔いどれ散歩道に関するご質問・ご意見は<br />
                以下のメールアドレスまでお気軽にお寄せください。
              </p>
              <div className="contact-info">
                <p><strong>Email:</strong> info@yoinosanpo-tokoname.jp</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-store"></i>
              </div>
              <h3>店舗様向けお問い合わせ</h3>
              <p>
                新規参加をご希望の店舗様、<br />
                参加店舗様からのお問い合わせはこちら。
              </p>
              <div className="contact-info">
                <p><strong>Email:</strong> shop@yoinosanpo-tokoname.jp</p>
                <Link href="/for-shops" className="btn btn-outline btn-small">
                  詳細はこちら
                </Link>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-phone"></i>
              </div>
              <h3>緊急時連絡先</h3>
              <p>
                イベント参加中の緊急時は、<br />
                最寄りの参加店舗スタッフまたは<br />
                以下にご連絡ください。
              </p>
              <div className="contact-info">
                <p><strong>TEL:</strong> 0569-XX-XXXX</p>
                <p className="contact-note">（平日 9:00-17:00）</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 注意事項 */}
      <section className="section notices-section">
        <div className="container">
          <h2 className="section-title">重要なお知らせ</h2>
          <div className="notices-content">
            <div className="notice-item important">
              <div className="notice-icon">
                <i className="fas fa-exclamation-triangle"></i>
              </div>
              <div className="notice-text">
                <h3>飲酒運転は絶対禁止</h3>
                <p>
                  アルコールを摂取される方は、車・バイク・自転車での来場は禁止です。
                  公共交通機関をご利用いただき、安全にお楽しみください。
                </p>
              </div>
            </div>

            <div className="notice-item warning">
              <div className="notice-icon">
                <i className="fas fa-info-circle"></i>
              </div>
              <div className="notice-text">
                <h3>営業時間・定休日のご確認を</h3>
                <p>
                  各参加店舗の営業時間や定休日は異なります。
                  ご来店前に必ず各店舗の情報をご確認ください。
                </p>
              </div>
            </div>

            <div className="notice-item info">
              <div className="notice-icon">
                <i className="fas fa-heart"></i>
              </div>
              <div className="notice-text">
                <h3>マナーを守って楽しく</h3>
                <p>
                  他のお客様や地域住民の皆様のご迷惑にならないよう、
                  マナーを守って楽しくご参加ください。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SNS・フォロー */}
      <section className="section social-section">
        <div className="container">
          <h2 className="section-title">SNSで最新情報をチェック</h2>
          <p className="social-description">
            酔いどれ散歩道の最新情報やイベントの様子を<br />
            SNSでお届けしています。ぜひフォローしてください！
          </p>
          <div className="social-links-grid">
            <a href="https://twitter.com/yoinosanpomichi" className="social-link twitter" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
              <div className="social-info">
                <h4>Twitter</h4>
                <p>@yoinosanpomichi</p>
                <span>最新情報をリアルタイムで</span>
              </div>
            </a>

            <a href="https://www.instagram.com/yoinosanpomichi/" className="social-link instagram" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
              <div className="social-info">
                <h4>Instagram</h4>
                <p>@yoinosanpomichi</p>
                <span>美味しい写真を毎日投稿</span>
              </div>
            </a>

            <a href="https://www.facebook.com/yoinosanpomichi" className="social-link facebook" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook-f"></i>
              <div className="social-info">
                <h4>Facebook</h4>
                <p>酔いどれ散歩道</p>
                <span>詳しいイベント情報を発信</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>まずは参加してみませんか？</h2>
            <p>
              詳しい参加方法や参加店舗の情報をチェックして、<br />
              常滑の街で素敵な出会いを体験してください。
            </p>
            <div className="cta-buttons">
              <Link href="/how-to-join" className="btn btn-large">
                参加方法を見る
              </Link>
              <Link href="/shops" className="btn btn-secondary btn-large">
                参加店舗一覧
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}