import '../styles/globals.css'
import Head from 'next/head'

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="愛知県常滑市の酔いどれ散歩道 - せんべろ×街歩きで、常滑のグルメと酒を味わい尽くす体験型イベント" />
        <meta name="keywords" content="常滑市,酔いどれ散歩道,せんべろ,街歩き,グルメ,地酒,観光,愛知県" />
        <meta name="author" content="酔いどれ散歩道実行委員会" />
        
        {/* OGP設定 */}
        <meta property="og:title" content="酔いどれ散歩道 | 常滑市" />
        <meta property="og:description" content="酔いどれ散歩道で出会う、常滑のうまいもの。1000円で乾杯、常滑で出会う人と味。" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/logo.png" />
        <meta property="og:site_name" content="酔いどれ散歩道" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="酔いどれ散歩道 | 常滑市" />
        <meta name="twitter:description" content="酔いどれ散歩道で出会う、常滑のうまいもの。1000円で乾杯、常滑で出会う人と味。" />
        <meta name="twitter:image" content="/logo.png" />
        

      </Head>
      <Component {...pageProps} />
    </>
  )
}