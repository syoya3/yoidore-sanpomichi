import Layout from '../components/Layout'
import Link from 'next/link'

export default function ForShops() {
  return (
    <Layout title="参加店舗の方へ | 酔いどれ散歩道 | 常滑市">
      {/* ヒーローセクション */}
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">参加店舗の方へ</h1>
          <p className="page-subtitle">
            酔いどれ散歩道で地域を盛り上げませんか？
          </p>
        </div>
      </section>

      {/* 企画参加のメリット */}
      <section className="section benefits-section">
        <div className="container">
          <h2 className="section-title">参加のメリット</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>新規顧客の獲得</h3>
              <p>
                常滑市民だけでなく、観光客や近隣地域からの新しいお客様との出会いの機会を提供します。
                「せんべろセット」をきっかけに、お店の魅力を知ってもらえます。
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-bullhorn"></i>
              </div>
              <h3>宣伝・プロモーション効果</h3>
              <p>
                公式サイトやSNS、各種メディアを通じて、お店の情報を広くPRできます。
                せんべろセットの内容紹介により、お店の特色をアピールできます。
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <h3>地域コミュニティの活性化</h3>
              <p>
                常滑の街全体を盛り上げる取り組みに参加することで、地域の結束を深め、
                持続可能な地域活性化に貢献できます。
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>売上アップの機会</h3>
              <p>
                せんべろセットでご来店いただいた後の追加注文や、
                リピーター獲得による継続的な売上向上が期待できます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 参加条件・要件 */}
      <section className="section requirements-section">
        <div className="container">
          <h2 className="section-title">参加条件・要件</h2>
          <div className="requirements-content">
            <div className="requirement-category">
              <h3>基本要件</h3>
              <ul className="requirement-list">
                <li>常滑市内に店舗を構える飲食店であること</li>
                <li>アルコール類の提供が可能であること（酒類販売業免許保有）</li>
                <li>せんべろセット（1000円）の提供に同意いただけること</li>
                <li>企画趣旨にご理解・ご協力いただけること</li>
                <li>他の参加者や地域住民との協調を重視していること</li>
              </ul>
            </div>

            <div className="requirement-category">
              <h3>せんべろセット要件</h3>
              <ul className="requirement-list">
                <li>価格：1000円（税込・統一価格）</li>
                <li>内容：アルコール1杯 + お店自慢のフード1品</li>
                <li>ソフトドリンクでの提供も可能</li>
                <li>季節やタイミングに応じた内容変更も歓迎</li>
                <li>利益確保が可能な内容での設定</li>
              </ul>
            </div>

            <div className="requirement-category">
              <h3>運営協力要件</h3>
              <ul className="requirement-list">
                <li>公式サイトへの店舗情報提供</li>
                <li>せんべろセット内容の詳細情報提供</li>
                <li>営業時間・定休日の正確な情報提供</li>
                <li>企画PRへのご協力（SNS投稿など）</li>
                <li>定期的な情報更新のご協力</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 参加の流れ */}
      <section className="section participation-flow">
        <div className="container">
          <h2 className="section-title">参加の流れ</h2>
          <div className="flow-steps">
            <div className="flow-step">
              <div className="flow-number">STEP 1</div>
              <div className="flow-content">
                <h3>お申し込み</h3>
                <p>
                  下記のお問い合わせフォームまたはメールにて、
                  参加希望の旨をお知らせください。
                  基本的な店舗情報もお聞かせいただきます。
                </p>
              </div>
            </div>

            <div className="flow-step">
              <div className="flow-number">STEP 2</div>
              <div className="flow-content">
                <h3>詳細打ち合わせ</h3>
                <p>
                  せんべろセットの内容や価格、提供方法について
                  詳しく打ち合わせさせていただきます。
                  お店の特色を活かした内容をご提案ください。
                </p>
              </div>
            </div>

            <div className="flow-step">
              <div className="flow-number">STEP 3</div>
              <div className="flow-content">
                <h3>契約・準備</h3>
                <p>
                  参加に関する簡単な契約書を交わし、
                  公式サイトへの掲載準備を行います。
                  必要に応じて写真撮影なども実施します。
                </p>
              </div>
            </div>

            <div className="flow-step">
              <div className="flow-number">STEP 4</div>
              <div className="flow-content">
                <h3>運営開始</h3>
                <p>
                  公式サイトでの店舗情報公開後、
                  せんべろセットの提供を開始します。
                  継続的なサポートも提供いたします。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* サポート体制 */}
      <section className="section support-section">
        <div className="container">
          <h2 className="section-title">サポート体制</h2>
          <div className="support-grid">
            <div className="support-card">
              <div className="support-icon">
                <i className="fas fa-laptop"></i>
              </div>
              <h3>Webサイト・SNS宣伝</h3>
              <p>
                公式サイトやSNSアカウントを通じて、
                継続的に店舗情報や魅力をPRいたします。
                新メニューやイベント情報の発信もサポートします。
              </p>
            </div>

            <div className="support-card">
              <div className="support-icon">
                <i className="fas fa-camera"></i>
              </div>
              <h3>写真撮影・コンテンツ制作</h3>
              <p>
                せんべろセットや店舗の魅力的な写真撮影、
                紹介コンテンツの制作をサポートします。
                SNS投稿用の素材提供も行います。
              </p>
            </div>

            <div className="support-card">
              <div className="support-icon">
                <i className="fas fa-chart-bar"></i>
              </div>
              <h3>効果測定・改善提案</h3>
              <p>
                参加による効果や顧客動向の分析を行い、
                より効果的な取り組みのご提案をいたします。
                継続的な改善をサポートします。
              </p>
            </div>

            <div className="support-card">
              <div className="support-icon">
                <i className="fas fa-comments"></i>
              </div>
              <h3>相談・問い合わせ対応</h3>
              <p>
                参加店舗様専用の相談窓口を設けており、
                運営に関する疑問や課題に迅速に対応します。
                定期的な情報交換会も開催予定です。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* よくある質問 */}
      <section className="section shop-faq">
        <div className="container">
          <h2 className="section-title">店舗様からのよくある質問</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3 className="faq-question">
                <i className="fas fa-question-circle"></i>
                参加費用はかかりますか？
              </h3>
              <p className="faq-answer">
                参加費用は一切かかりません。無料でご参加いただけます。
                ただし、せんべろセット提供に伴う食材費等は各店舗でご負担いただきます。
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">
                <i className="fas fa-question-circle"></i>
                せんべろセットの内容は自由に決められますか？
              </h3>
              <p className="faq-answer">
                はい、価格（1000円）以外の内容は基本的に自由に設定いただけます。
                お店の特色や得意料理を活かした内容をご提案ください。
                ただし、アルコール1杯+フード1品という基本構成は守っていただきます。
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">
                <i className="fas fa-question-circle"></i>
                途中で参加をやめることはできますか？
              </h3>
              <p className="faq-answer">
                もちろん可能です。1ヶ月前までにご連絡いただければ、
                いつでも参加を終了することができます。
                再参加も歓迎いたします。
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">
                <i className="fas fa-question-circle"></i>
                小さな店舗でも参加できますか？
              </h3>
              <p className="faq-answer">
                店舗の規模は問いません。小さな店舗でも大歓迎です。
                むしろ、個性的で温かみのある小規模店舗こそ、
                酔いどれ散歩道の魅力を高める重要な存在だと考えています。
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">
                <i className="fas fa-question-circle"></i>
                営業時間の制限はありますか？
              </h3>
              <p className="faq-answer">
                営業時間の制限は特にございません。
                各店舗の通常営業時間内でせんべろセットを提供していただければ問題ありません。
                ランチタイムのみ、夜のみの参加も可能です。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* お申し込み・お問い合わせ */}
      <section className="section application-section">
        <div className="container">
          <h2 className="section-title">お申し込み・お問い合わせ</h2>
          <div className="application-content">
            <div className="application-info">
              <h3>参加をご希望の店舗様へ</h3>
              <p>
                酔いどれ散歩道への参加をご検討いただき、ありがとうございます。<br />
                下記の方法でお気軽にお申し込み・お問い合わせください。
              </p>
              
              <div className="contact-methods">
                <div className="contact-method">
                  <div className="contact-method-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="contact-method-info">
                    <h4>メールでのお問い合わせ</h4>
                    <p><strong>shop@yoinosanpo-tokoname.jp</strong></p>
                    <p>件名に「参加希望」とご記入ください</p>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="contact-method-icon">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div className="contact-method-info">
                    <h4>お電話でのお問い合わせ</h4>
                    <p><strong>0569-XX-XXXX</strong></p>
                    <p>平日 9:00-17:00（土日祝除く）</p>
                  </div>
                </div>
              </div>

              <div className="required-info">
                <h4>お問い合わせ時にお聞かせください</h4>
                <ul>
                  <li>店舗名・代表者名</li>
                  <li>所在地・連絡先</li>
                  <li>営業時間・定休日</li>
                  <li>業態（居酒屋、バー、カフェなど）</li>
                  <li>想定されるせんべろセット内容（概要）</li>
                  <li>ご質問・ご要望など</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>一緒に常滑を盛り上げましょう！</h2>
            <p>
              酔いどれ散歩道は、常滑の魅力を発信し、<br />
              地域全体を活性化させる取り組みです。<br />
              ぜひお気軽にご参加ください。
            </p>
            <div className="cta-buttons">
              <a href="mailto:shop@yoinosanpo-tokoname.jp" className="btn btn-large">
                参加申し込み
              </a>
              <Link href="/about" className="btn btn-secondary btn-large">
                企画について詳しく
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}