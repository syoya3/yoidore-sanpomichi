import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* フッターメイン */}
        <div className="footer-main">
          <div className="footer-logo">
            <div className="footer-logo-container">
              <Image 
                src="/logo.png" 
                alt="酔いどれ散歩道 - 常滑市" 
                width={80} 
                height={80}
                className="footer-logo-image"
              />
              <div>
                <h3>酔いどれ散歩道</h3>
                <p>常滑市</p>
              </div>
            </div>
            <p className="footer-catchcopy">
              酔いどれ散歩道で出会う、常滑のうまいもの。
            </p>
          </div>

          <div className="footer-nav">
            <div className="footer-nav-column">
              <h4>サイトマップ</h4>
              <ul>
                <li><Link href="/">ホーム</Link></li>
                <li><Link href="/about">酔いどれ散歩道とは</Link></li>
                <li><Link href="/shops">参加店一覧</Link></li>
                <li><Link href="/how-to-join">参加方法</Link></li>
              </ul>
            </div>
            <div className="footer-nav-column">
              <h4>お問い合わせ</h4>
              <ul>
                <li><Link href="/info">インフォメーション</Link></li>
                <li><Link href="/for-shops">参加店舗の方へ</Link></li>
              </ul>
            </div>
          </div>

          <div className="footer-social">
            <h4>フォローする</h4>
            <div className="social-links">
              <a 
                href="https://twitter.com/yoinosanpomichi" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a 
                href="https://www.instagram.com/yoinosanpomichi/" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a 
                href="https://www.facebook.com/yoinosanpomichi" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
            </div>
          </div>
        </div>

        {/* コピーライト */}
        <div className="footer-bottom">
          <p>&copy; 2024 酔いどれ散歩道実行委員会 All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}