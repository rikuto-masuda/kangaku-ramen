import Header from "@/components/header"
import Footer from "@/components/footer"
import NotificationSection from "@/components/notification-section"
import { Card, CardContent } from "@/components/ui/card"
import { Soup, Wheat, GraduationCap } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/placeholder.svg?height=800&width=1200')`,
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-6xl md:text-8xl font-black hero-text-shadow mb-4">胃袋、鷲掴み。</h1>
          <p className="text-xl md:text-2xl font-bold hero-text-shadow">関西学院大学近くの本格ラーメン店</p>
        </div>
      </section>

      {/* Notification Section */}
      <NotificationSection />

      {/* Strengths Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black text-center mb-12 text-foreground">はじめラーメンの3つの強み</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Soup className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">濃厚スープ</h3>
                <p className="text-muted-foreground">
                  鶏ガラを12時間煮込んだ濃厚な白湯スープ。一口飲めば忘れられない深い味わいです。
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Wheat className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">自家製麺</h3>
                <p className="text-muted-foreground">
                  毎朝店内で打つ自家製麺。コシがあり、スープとの絡みが絶妙な中太麺です。
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <GraduationCap className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">学割大盛り無料</h3>
                <p className="text-muted-foreground">
                  関西学院大学の学生証提示で大盛り無料！お腹いっぱい食べて勉強頑張ろう。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Navigation Links */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/menu" className="group">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div
                  className="h-48 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/placeholder.svg?height=300&width=400')`,
                  }}
                ></div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">お品書き</h3>
                  <p className="text-muted-foreground mt-2">自慢のラーメンとサイドメニューをご紹介</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/kodawari" className="group">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div
                  className="h-48 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/placeholder.svg?height=300&width=400')`,
                  }}
                ></div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">はじめのこだわり</h3>
                  <p className="text-muted-foreground mt-2">店主の想いと素材へのこだわり</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/info" className="group">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div
                  className="h-48 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/placeholder.svg?height=300&width=400')`,
                  }}
                ></div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">店舗情報・アクセス</h3>
                  <p className="text-muted-foreground mt-2">営業時間・アクセス方法のご案内</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
