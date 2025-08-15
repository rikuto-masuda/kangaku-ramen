import type React from "react"
import type { Metadata } from "next"
import { Noto_Sans_JP } from "next/font/google"
import "./globals.css"

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-noto-sans-jp",
  weight: ["400", "700", "900"],
})

export const metadata: Metadata = {
  title: "はじめラーメン - 関西学院大学近くの本格ラーメン店",
  description: "関西学院大学近くにある個人経営のラーメン店。濃厚鶏白湯ラーメンと自家製麺が自慢。学割大盛り無料！",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja" className={notoSansJP.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
