import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Clock, Calendar, Train } from "lucide-react"

export default function InfoPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-black text-center mb-16 text-foreground">店舗情報・アクセス</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Store Information */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-black mb-6 text-primary">店舗情報</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold mb-1">住所</h3>
                      <p className="text-muted-foreground">
                        〒662-8501
                        <br />
                        兵庫県西宮市上ケ原一番町1-155
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Train className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold mb-1">アクセス</h3>
                      <p className="text-muted-foreground">
                        阪急「甲東園」駅から徒歩15分
                        <br />
                        関西学院大学 正門から徒歩3分
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Clock className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold mb-1">営業時間</h3>
                      <p className="text-muted-foreground">
                        昼：11:30 - 14:30
                        <br />
                        夜：18:00 - 21:00
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Calendar className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold mb-1">定休日</h3>
                      <p className="text-muted-foreground">日曜日</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Additional Information */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-black mb-6 text-primary">ご利用案内</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold mb-2">🎓 学生割引</h3>
                    <p className="text-muted-foreground text-sm">
                      関西学院大学の学生証をご提示いただくと、ラーメン全品大盛り無料でご提供いたします。
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold mb-2">🚗 駐車場</h3>
                    <p className="text-muted-foreground text-sm">
                      申し訳ございませんが、専用駐車場はございません。近隣のコインパーキングをご利用ください。
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold mb-2">💳 お支払い方法</h3>
                    <p className="text-muted-foreground text-sm">
                      現金のみとなっております。クレジットカード・電子マネーはご利用いただけません。
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold mb-2">📞 お問い合わせ</h3>
                    <p className="text-muted-foreground text-sm">
                      営業時間内にお電話いただくか、直接店舗までお越しください。
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map Section */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-black mb-6 text-primary">地図</h2>
              <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3276.8234567890123!2d135.3456789!3d34.7234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDQzJzI0LjQiTiAxMzXCsDIwJzQ0LjQiRQ!5e0!3m2!1sja!2sjp!4v1234567890123!5m2!1sja!2sjp"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg"
                ></iframe>
              </div>
              <p className="text-sm text-muted-foreground mt-4 text-center">関西学院大学正門から徒歩3分の好立地です</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  )
}
