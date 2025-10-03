import Layout from '../components/Layout'
import Link from 'next/link'

export default function About() {
  return (
    <Layout title="酔いどれ散歩道とは | 常滑市">
      {/* ヒーローセクション */}
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">酔いどれ散歩道とは</h1>
          <p className="page-subtitle">
            せんべろ×街歩きで、常滑のグルメと酒を味わい尽くす体験型イベント
          </p>
        </div>
      </section>

      {/* メインコンセプト */}
      <section className="section main-concept">
        <div className="container">
          <div className="concept-content">
            <h2 className="section-title">コンセプト</h2>
            <div className="concept-description">
              <p className="lead-text">
                「酔いどれ散歩道」は、愛知県常滑市の魅力を再発見し、
                地域の飲食店と観光を活性化させる体験型の散歩イベントです。
              </p>
              <p>
                単なる飲み歩きではなく、常滑の歴史ある街並みを散策しながら、
                地元の人々や他の参加者との交流を深め、新しい発見と出会いを楽しむことができます。
              </p>
              <p>
                各参加店舗では「せんべろセット」として、1000円でドリンク1杯とお店自慢のフードを提供。
                リーズナブルな価格で、常滑ならではのグルメと地酒を心ゆくまで味わえます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* キャッチコピーセクション */}
      <section className="section catchcopy-section">
        <div className="container">
          <div className="catchcopy-content">
            <h2 className="main-catchcopy">
              酔いどれ散歩道で出会う、<br />常滑のうまいもの。
            </h2>
            <p className="sub-catchcopy">
              1000円で乾杯、常滑で出会う人と味。
            </p>
          </div>
        </div>
      </section>

      {/* 3つの特徴 */}
      <section className="section features">
        <div className="container">
          <h2 className="section-title">3つの特徴</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-number">01</div>
              <div className="feature-icon">
                <i className="fas fa-wine-bottle"></i>
              </div>
              <h3>せんべろ体験</h3>
              <p>
                全参加店舗で統一の「せんべろセット」を1000円で提供。
                ドリンク1杯とお店の一押しフードがセットになった、
                リーズナブルで満足度の高い体験をお楽しみいただけます。
              </p>
              <ul className="feature-details">
                <li>ドリンク1杯（アルコール・ソフトドリンク）</li>
                <li>お店自慢の一品フード</li>
                <li>全店舗統一価格1000円</li>
              </ul>
            </div>

            <div className="feature-card">
              <div className="feature-number">02</div>
              <div className="feature-icon">
                <i className="fas fa-route"></i>
              </div>
              <h3>常滑街歩き</h3>
              <p>
                焼き物の里として1000年以上の歴史を誇る常滑市。
                レンガ造りの煙突や土管が点在する独特の景観の中を、
                お酒を楽しみながらのんびりと散策できます。
              </p>
              <ul className="feature-details">
                <li>やきもの散歩道を巡る</li>
                <li>歴史ある街並みを堪能</li>
                <li>常滑焼の工房見学も可能</li>
              </ul>
            </div>

            <div className="feature-card">
              <div className="feature-number">03</div>
              <div className="feature-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>人との出会い</h3>
              <p>
                地元の店主との会話、他の参加者との交流、
                常滑の文化に触れる体験を通じて、
                新しい人とのつながりや発見が生まれます。
              </p>
              <ul className="feature-details">
                <li>地元店主との交流</li>
                <li>参加者同士の出会い</li>
                <li>常滑文化の再発見</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 常滑市について */}
      <section className="section tokoname-about">
        <div className="container">
          <h2 className="section-title">常滑市について</h2>
          <div className="tokoname-content">
            <div className="tokoname-text">
              <h3>焼き物の里、常滑</h3>
              <p>
                愛知県常滑市は、日本六古窯の一つとして知られ、
                平安時代末期から続く焼き物の産地です。
                特に朱泥の急須は全国シェアの約85%を占める代表的な産品です。
              </p>
              
              <h4>やきもの散歩道</h4>
              <p>
                レンガ造りの煙突、土管や甕を利用した坂道、
                黒塀の工房など、常滑ならではの景観が楽しめるコースです。
                歩きながら焼き物の歴史と文化に触れることができます。
              </p>

              <h4>常滑の食文化</h4>
              <p>
                伊勢湾で獲れる新鮮な海の幸、知多半島の豊かな農産物、
                そして愛知県の地酒など、豊富な食材に恵まれた地域です。
                これらの食材を活かした地元ならではの味をお楽しみください。
              </p>
            </div>
            <div className="tokoname-highlights">
              <div className="highlight-item">
                <i className="fas fa-map-marker-alt"></i>
                <h4>アクセス良好</h4>
                <p>名古屋から電車で約30分、中部国際空港からも近い立地</p>
              </div>
              <div className="highlight-item">
                <i className="fas fa-camera"></i>
                <h4>フォトスポット</h4>
                <p>インスタ映えする風情ある街並みと工房群</p>
              </div>
              <div className="highlight-item">
                <i className="fas fa-gift"></i>
                <h4>お土産豊富</h4>
                <p>常滑焼の器や招き猫など、オリジナル商品が充実</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 楽しみ方 */}
      <section className="section how-to-enjoy">
        <div className="container">
          <h2 className="section-title">楽しみ方</h2>
          <div className="enjoy-steps">
            <div className="step-item">
              <div className="step-number">STEP 1</div>
              <div className="step-content">
                <h3>参加店舗をチェック</h3>
                <p>公式サイトで参加店舗の情報をチェック。気になるお店をピックアップしてルートを計画しましょう。</p>
              </div>
            </div>
            
            <div className="step-item">
              <div className="step-number">STEP 2</div>
              <div className="step-content">
                <h3>街歩きスタート</h3>
                <p>やきもの散歩道を歩きながら、歴史ある常滑の街並みを楽しみつつ、お目当ての店舗へ向かいます。</p>
              </div>
            </div>
            
            <div className="step-item">
              <div className="step-number">STEP 3</div>
              <div className="step-content">
                <h3>せんべろ体験</h3>
                <p>各店舗で「せんべろセット」を注文。1000円でドリンクと自慢の一品を味わい、店主との会話も楽しみます。</p>
              </div>
            </div>
            
            <div className="step-item">
              <div className="step-number">STEP 4</div>
              <div className="step-content">
                <h3>次の店舗へ</h3>
                <p>満足したら次の店舗へ。街歩きとグルメ、お酒を存分に楽しみながら常滑の魅力を発見していきます。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>酔いどれ散歩道を体験してみませんか？</h2>
            <p>
              常滑の街で、美味しいお酒と料理、そして素敵な出会いが待っています。<br />
              参加方法は簡単、事前予約不要で当日参加可能です。
            </p>
            <div className="cta-buttons">
              <Link href="/shops" className="btn btn-large">
                参加店舗を見る
              </Link>
              <Link href="/how-to-join" className="btn btn-secondary btn-large">
                参加方法を確認
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}