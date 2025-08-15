import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Description */}
          <div>
            <div className="text-2xl font-black text-primary mb-4">はじめラーメン</div>
            <p className="text-gray-300">
              関西学院大学近くの本格ラーメン店。
              <br />
              濃厚鶏白湯ラーメンと自家製麺が自慢です。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">メニュー</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/menu" className="hover:text-primary transition-colors">
                  お品書き
                </Link>
              </li>
              <li>
                <Link href="/kodawari" className="hover:text-primary transition-colors">
                  はじめのこだわり
                </Link>
              </li>
              <li>
                <Link href="/info" className="hover:text-primary transition-colors">
                  店舗情報・アクセス
                </Link>
              </li>
            </ul>
          </div>

          {/* Store Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">店舗情報</h3>
            <div className="text-gray-300 space-y-2">
              <p>
                〒662-8501
                <br />
                兵庫県西宮市上ケ原一番町1-155
              </p>
              <p>
                営業時間：
                <br />昼 11:30-14:30 / 夜 18:00-21:00
              </p>
              <p>定休日：日曜日</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">© 2024 はじめラーメン. All rights reserved.</p>
          <Link href="/admin" className="text-gray-500 hover:text-gray-300 text-sm mt-2 sm:mt-0 transition-colors">
            管理者用
          </Link>
        </div>
      </div>
    </footer>
  )
}
