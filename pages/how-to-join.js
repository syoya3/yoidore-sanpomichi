import Layout from '../components/Layout'
import Link from 'next/link'

export default function HowToJoin() {
  return (
    <Layout title="参加方法 | 酔いどれ散歩道 | 常滑市">
      {/* ヒーローセクション */}
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">参加方法</h1>
          <p className="page-subtitle">
            事前予約不要！気軽に参加できる酔いどれ散歩道
          </p>
        </div>
      </section>

      {/* 参加の流れ */}
      <section className="section how-to-steps">
        <div className="container">
          <h2 className="section-title">参加の流れ</h2>
          <div className="steps-container">
            <div className="step-card">
              <div className="step-number">STEP 1</div>
              <div className="step-icon">
                <i className="fas fa-map"></i>
              </div>
              <h3>参加店舗をチェック</h3>
              <p>
                公式サイトで参加店舗の一覧をチェックして、
                行きたいお店をピックアップしましょう。
                営業時間や定休日も忘れずに確認を。
              </p>
              <div className="step-action">
                <Link href="/shops" className="btn btn-outline">
                  参加店舗を見る
                </Link>
              </div>
            </div>

            <div className="step-card">
              <div className="step-number">STEP 2</div>
              <div className="step-icon">
                <i className="fas fa-route"></i>
              </div>
              <h3>散歩ルートを計画</h3>
              <p>
                やきもの散歩道を中心に、効率よく回れるルートを計画。
                常滑の街並みを楽しみながら歩ける距離で
                無理のないプランを立てましょう。
              </p>
              <div className="step-tips">
                <strong>おすすめ：</strong>2-3店舗程度が理想的
              </div>
            </div>

            <div className="step-card">
              <div className="step-number">STEP 3</div>
              <div className="step-icon">
                <i className="fas fa-walking"></i>
              </div>
              <h3>常滑へGO！</h3>
              <p>
                準備ができたら常滑へ出発！
                電車なら名鉄常滑線で名古屋から約30分、
                車なら知多半島道路を利用してアクセス良好です。
              </p>
              <div className="step-tips">
                <strong>アクセス：</strong>名鉄常滑駅が最寄り
              </div>
            </div>

            <div className="step-card">
              <div className="step-number">STEP 4</div>
              <div className="step-icon">
                <i className="fas fa-wine-glass"></i>
              </div>
              <h3>せんべろ体験スタート</h3>
              <p>
                参加店舗で「せんべろセット」をご注文。
                1000円でドリンク1杯とお店自慢のフードを
                お楽しみいただけます。
              </p>
              <div className="step-tips">
                <strong>注文時：</strong>「せんべろセットで」とお伝えください
              </div>
            </div>

            <div className="step-card">
              <div className="step-number">STEP 5</div>
              <div className="step-icon">
                <i className="fas fa-heart"></i>
              </div>
              <h3>街歩きと交流を楽しむ</h3>
              <p>
                店舗間の移動では常滑の街並みを散策。
                店主や他の参加者との会話を楽しみながら、
                常滑の魅力を再発見しましょう。
              </p>
              <div className="step-tips">
                <strong>ポイント：</strong>写真撮影もお忘れなく！
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 参加要項 */}
      <section className="section participation-requirements">
        <div className="container">
          <h2 className="section-title">参加要項</h2>
          <div className="requirements-grid">
            <div className="requirement-card">
              <div className="requirement-icon">
                <i className="fas fa-calendar-check"></i>
              </div>
              <h3>予約について</h3>
              <ul>
                <li>事前予約は<strong>不要</strong>です</li>
                <li>各店舗に直接お越しください</li>
                <li>混雑時はお待ちいただく場合があります</li>
                <li>大人数での参加時は事前連絡をお勧めします</li>
              </ul>
            </div>

            <div className="requirement-card">
              <div className="requirement-icon">
                <i className="fas fa-user-check"></i>
              </div>
              <h3>参加資格</h3>
              <ul>
                <li>20歳以上の方（アルコール提供のため）</li>
                <li>常滑市民・観光客問わず参加可能</li>
                <li>未成年の方はソフトドリンクでの参加も可</li>
                <li>責任を持って飲酒できる方</li>
              </ul>
            </div>

            <div className="requirement-card">
              <div className="requirement-icon">
                <i className="fas fa-yen-sign"></i>
              </div>
              <h3>料金・支払い</h3>
              <ul>
                <li>せんべろセット：<strong>1000円（税込）</strong></li>
                <li>各店舗での個別会計</li>
                <li>現金・カード決済（店舗により異なる）</li>
                <li>追加注文は通常料金になります</li>
              </ul>
            </div>

            <div className="requirement-card">
              <div className="requirement-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>開催時間</h3>
              <ul>
                <li>各店舗の営業時間内</li>
                <li>開始・終了時間の制限なし</li>
                <li>定休日は各店舗により異なります</li>
                <li>営業時間は事前にご確認ください</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 注意事項とマナー */}
      <section className="section guidelines">
        <div className="container">
          <h2 className="section-title">注意事項とマナー</h2>
          <div className="guidelines-content">
            <div className="guideline-section">
              <h3><i className="fas fa-exclamation-triangle"></i> 飲酒に関する注意事項</h3>
              <ul className="guideline-list">
                <li>適量を心がけ、無理な飲酒は避けてください</li>
                <li>車・バイク・自転車での来場・参加は禁止です</li>
                <li>公共交通機関をご利用ください</li>
                <li>体調不良時の参加はお控えください</li>
                <li>妊娠中・授乳中の方はソフトドリンクをお選びください</li>
              </ul>
            </div>

            <div className="guideline-section">
              <h3><i className="fas fa-handshake"></i> マナーについて</h3>
              <ul className="guideline-list">
                <li>他のお客様のご迷惑にならないよう配慮してください</li>
                <li>店内では大声での会話や騒ぎは控えめに</li>
                <li>写真撮影時は他のお客様の写り込みにご注意を</li>
                <li>ゴミの持ち帰りにご協力ください</li>
                <li>常滑の街並み保護にご理解とご協力を</li>
              </ul>
            </div>

            <div className="guideline-section">
              <h3><i className="fas fa-shield-alt"></i> 安全にお楽しみいただくために</h3>
              <ul className="guideline-list">
                <li>歩きやすい靴でのご参加をお勧めします</li>
                <li>夜間の街歩きは十分お気をつけください</li>
                <li>貴重品の管理は各自でお願いします</li>
                <li>体調に異変を感じた場合は参加を中止してください</li>
                <li>緊急時は各店舗スタッフにお声がけください</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* アクセス情報 */}
      <section className="section access-info">
        <div className="container">
          <h2 className="section-title">アクセス情報</h2>
          <div className="access-grid">
            <div className="access-card">
              <div className="access-icon">
                <i className="fas fa-train"></i>
              </div>
              <h3>電車でのアクセス</h3>
              <div className="access-details">
                <p><strong>名鉄常滑線</strong></p>
                <ul>
                  <li>名古屋駅から約30分</li>
                  <li>金山駅から約25分</li>
                  <li>中部国際空港から約5分</li>
                </ul>
                <p className="access-note">
                  最寄り駅：名鉄常滑駅<br />
                  やきもの散歩道まで徒歩5分
                </p>
              </div>
            </div>

            <div className="access-card">
              <div className="access-icon">
                <i className="fas fa-car"></i>
              </div>
              <h3>車でのアクセス</h3>
              <div className="access-details">
                <p><strong>知多半島道路</strong></p>
                <ul>
                  <li>名古屋市内から約40分</li>
                  <li>常滑ICで下車</li>
                  <li>市内各所に有料駐車場あり</li>
                </ul>
                <p className="access-note">
                  ※飲酒される方の運転は絶対禁止<br />
                  公共交通機関をご利用ください
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* よくある質問 */}
      <section className="section faq">
        <div className="container">
          <h2 className="section-title">よくある質問</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3 className="faq-question">
                <i className="fas fa-question-circle"></i>
                事前予約は必要ですか？
              </h3>
              <p className="faq-answer">
                いいえ、事前予約は不要です。各参加店舗に直接お越しいただき、「せんべろセット」をご注文ください。
                ただし、混雑時はお待ちいただく場合がございます。
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">
                <i className="fas fa-question-circle"></i>
                一人でも参加できますか？
              </h3>
              <p className="faq-answer">
                もちろんです！お一人様でも気軽にご参加いただけます。
                店主や他の参加者との交流も、酔いどれ散歩道の醍醐味の一つです。
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">
                <i className="fas fa-question-circle"></i>
                せんべろセット以外の注文はできますか？
              </h3>
              <p className="faq-answer">
                はい、各店舗の通常メニューもご注文いただけます。
                せんべろセットと併せて、お店の他の料理もお楽しみください。
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">
                <i className="fas fa-question-circle"></i>
                お酒が飲めなくても参加できますか？
              </h3>
              <p className="faq-answer">
                ソフトドリンクでの参加も可能です。
                各店舗でアルコール以外のドリンクもご用意しておりますので、
                お気軽にお申し付けください。
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">
                <i className="fas fa-question-circle"></i>
                雨天時も開催されますか？
              </h3>
              <p className="faq-answer">
                各店舗は通常通り営業しておりますので、雨天時でもお楽しみいただけます。
                ただし、街歩きの際は傘をお持ちになるなど、雨対策をお忘れなく。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>準備はできましたか？</h2>
            <p>
              参加方法がわかったら、さっそく常滑へ！<br />
              素敵な出会いと美味しい体験が待っています。
            </p>
            <div className="cta-buttons">
              <Link href="/shops" className="btn btn-large">
                参加店舗を見る
              </Link>
              <Link href="/info" className="btn btn-secondary btn-large">
                最新情報をチェック
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}