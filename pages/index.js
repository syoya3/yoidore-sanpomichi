import Layout from '../components/Layout'
import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  return (
    <Layout title="酔いどれ散歩道 | 常滑市 - 1000円で乾杯、常滑で出会う人と味">
      {/* ヒーローセクション */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="hero-title-main">酔いどれ散歩道で出会う、</span>
              <span className="hero-title-sub">常滑のうまいもの。</span>
            </h1>
            <p className="hero-subtitle">
              1000円で乾杯、常滑で出会う人と味。
            </p>
            <p className="hero-description">
              せんべろ×街歩きで、常滑のグルメと酒を味わい尽くす体験型イベント
            </p>
            <div className="hero-buttons">
              <Link href="/about" className="btn btn-large">
                酔いどれ散歩道とは
              </Link>
              <Link href="/shops" className="btn btn-secondary btn-large">
                参加店を見る
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-logo-container">
              <Image 
                src="/logo.png" 
                alt="酔いどれ散歩道 - 常滑市" 
                width={300} 
                height={300}
                className="hero-logo-image"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* コンセプトセクション */}
      <section className="section concept">
        <div className="container">
          <h2 className="section-title">酔いどれ散歩道とは</h2>
          <div className="concept-grid">
            <div className="concept-item">
              <div className="concept-icon">
                <i className="fas fa-wine-bottle"></i>
              </div>
              <h3>せんべろ体験</h3>
              <p>各参加店舗で1000円でお酒1杯とお店自慢のフードを楽しめます。</p>
            </div>
            <div className="concept-item">
              <div className="concept-icon">
                <i className="fas fa-walking"></i>
              </div>
              <h3>街歩き</h3>
              <p>常滑の歴史ある街並みを散策しながら、地域の魅力を再発見。</p>
            </div>
            <div className="concept-item">
              <div className="concept-icon">
                <i className="fas fa-heart"></i>
              </div>
              <h3>人との出会い</h3>
              <p>地元の人々や他の参加者との交流を通じて、新しいつながりを。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 常滑の魅力セクション */}
      <section className="section tokoname-charm">
        <div className="container">
          <h2 className="section-title">常滑の魅力</h2>
          <div className="charm-content">
            <div className="charm-text">
              <h3>焼き物の里、常滑</h3>
              <p>
                愛知県常滑市は、日本六古窯の一つとして知られる焼き物の街です。
                朱泥の急須で有名な常滑焼の産地として、1000年以上の歴史を誇ります。
              </p>
              <p>
                レンガ造りの煙突や土管、甕などが点在する独特の景観は、
                「やきもの散歩道」として多くの観光客に愛されています。
              </p>
              <p>
                そんな歴史ある街で、お酒と美味しい料理を楽しみながら、
                常滑ならではの文化と人の温かさに触れてみませんか。
              </p>
            </div>
            <div className="charm-image">
              <div className="charm-image-placeholder">
                <i className="fas fa-mountain"></i>
                <p>常滑やきもの散歩道</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 参加店舗ハイライト */}
      <section className="section shops-highlight">
        <div className="container">
          <h2 className="section-title">参加店舗</h2>
          <p className="section-subtitle">
            常滑市内の厳選された飲食店が、特別な「せんべろセット」でお待ちしています
          </p>
          <div className="shops-grid">
            <div className="shop-card">
              <div className="shop-image-placeholder">
                <i className="fas fa-store"></i>
              </div>
              <h4>居酒屋・割烹</h4>
              <p>地元の新鮮な食材を使った料理とこだわりの地酒で乾杯</p>
            </div>
            <div className="shop-card">
              <div className="shop-image-placeholder">
                <i className="fas fa-beer"></i>
              </div>
              <h4>バー・立ち飲み</h4>
              <p>気軽に立ち寄れる雰囲気で、常滑の夜を楽しむ</p>
            </div>
            <div className="shop-card">
              <div className="shop-image-placeholder">
                <i className="fas fa-utensils"></i>
              </div>
              <h4>カフェ・食堂</h4>
              <p>昼間から楽しめるアルコールメニューと軽食</p>
            </div>
          </div>
          <div className="text-center mt-lg">
            <Link href="/shops" className="btn btn-outline">
              全参加店舗を見る
            </Link>
          </div>
        </div>
      </section>

      {/* 参加方法案内 */}
      <section className="section how-to-join-preview">
        <div className="container">
          <div className="cta-content">
            <h2>参加してみませんか？</h2>
            <p>
              酔いどれ散歩道への参加は簡単です。<br />
              事前予約は不要、当日参加店舗で「せんべろセット」をお楽しみください。
            </p>
            <div className="cta-buttons">
              <Link href="/how-to-join" className="btn btn-large">
                参加方法を見る
              </Link>
              <Link href="/info" className="btn btn-secondary btn-large">
                詳細情報
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* お知らせ・最新情報 */}
      <section className="section news">
        <div className="container">
          <h2 className="section-title">お知らせ</h2>
          <div className="news-list">
            <article className="news-item">
              <time className="news-date">2024.12.01</time>
              <h3>
                <Link href="/info">
                  酔いどれ散歩道イベント開催決定！
                </Link>
              </h3>
              <p>常滑市内での「酔いどれ散歩道」イベントの開催が正式に決定いたしました。</p>
            </article>
            <article className="news-item">
              <time className="news-date">2024.11.28</time>
              <h3>
                <Link href="/for-shops">
                  参加店舗募集中
                </Link>
              </h3>
              <p>酔いどれ散歩道に参加していただける店舗様を募集しています。</p>
            </article>
            <article className="news-item">
              <time className="news-date">2024.11.25</time>
              <h3>
                <Link href="/shops">
                  参加店舗情報を更新しました
                </Link>
              </h3>
              <p>新たに参加が決定した店舗の情報を公開いたします。</p>
            </article>
          </div>
          <div className="text-center mt-lg">
            <Link href="/info" className="btn btn-outline">
              すべてのお知らせを見る
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}