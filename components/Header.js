import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-area">
          <Link href="/" onClick={closeMenu}>
            <div className="logo">
              <Image 
                src="/logo.png" 
                alt="酔いどれ散歩道 - 常滑市" 
                width={120} 
                height={120}
                className="logo-image"
                priority
              />
              <div className="logo-text">
                <h1>酔いどれ散歩道</h1>
                <p className="logo-sub">常滑市</p>
              </div>
            </div>
          </Link>
        </div>

        {/* ハンバーガーメニューボタン（スマホ用） */}
        <button 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="メニューを開く"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* ナビゲーションメニュー */}
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            <li>
              <Link href="/" onClick={closeMenu}>
                ホーム
              </Link>
            </li>
            <li>
              <Link href="/about" onClick={closeMenu}>
                酔いどれ散歩道とは
              </Link>
            </li>
            <li>
              <Link href="/shops" onClick={closeMenu}>
                参加店一覧
              </Link>
            </li>
            <li>
              <Link href="/how-to-join" onClick={closeMenu}>
                参加方法
              </Link>
            </li>
            <li>
              <Link href="/info" onClick={closeMenu}>
                インフォメーション
              </Link>
            </li>
            <li>
              <Link href="/for-shops" onClick={closeMenu}>
                参加店舗の方へ
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* オーバーレイ（メニュー開いている時の背景） */}
      {isMenuOpen && (
        <div 
          className="nav-overlay" 
          onClick={closeMenu}
        ></div>
      )}
    </header>
  )
}