import Head from 'next/head'
import Header from './Header'
import Footer from './Footer'

export default function Layout({ children, title = "酔いどれ散歩道 | 常滑市" }) {
  return (
    <>
      <Head>
        <title>{title}</title>
      </Head>
      <div className="layout">
        <Header />
        <main className="main-content">
          {children}
        </main>
        <Footer />
      </div>
    </>
  )
}