import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"

const menuItems = {
  ramen: [
    {
      name: "濃厚鶏白湯ラーメン",
      description: "12時間煮込んだ濃厚な鶏白湯スープに自家製中太麺",
      price: 850,
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      name: "特製はじめちゃんラーメン（全部のせ）",
      description: "濃厚スープに味玉、チャーシュー、メンマ、ネギがたっぷり",
      price: 1100,
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      name: "あっさり煮干し中華そば",
      description: "煮干しの旨味が効いたあっさりとした醤油ベースのスープ",
      price: 800,
      image: "/placeholder.svg?height=300&width=400",
    },
  ],
  toppings: [
    { name: "味玉", price: 100 },
    { name: "チャーシュー", price: 250 },
    { name: "メンマ", price: 150 },
    { name: "ネギ", price: 100 },
    { name: "のり", price: 100 },
  ],
  sides: [
    {
      name: "白ごはん",
      description: "新潟産コシヒカリを使用",
      price: 150,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      name: "名物チャーシュー丼",
      description: "自家製チャーシューをたっぷりのせた丼",
      price: 400,
      image: "/placeholder.svg?height=200&width=300",
    },
  ],
}

export default function MenuPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-black text-center mb-16 text-foreground">お品書き</h1>

          {/* Ramen Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-black mb-8 text-primary border-b-4 border-primary pb-2">ラーメン</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuItems.ramen.map((item, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url('${item.image}')` }}></div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                    <p className="text-muted-foreground mb-4 text-sm">{item.description}</p>
                    <div className="text-2xl font-black text-primary">¥{item.price}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Toppings Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-black mb-8 text-primary border-b-4 border-primary pb-2">トッピング</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {menuItems.toppings.map((item, index) => (
                <Card key={index} className="text-center p-4 hover:shadow-lg transition-shadow">
                  <CardContent className="p-2">
                    <h3 className="font-bold mb-2">{item.name}</h3>
                    <div className="text-lg font-black text-primary">¥{item.price}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Side Menu Section */}
          <section>
            <h2 className="text-3xl font-black mb-8 text-primary border-b-4 border-primary pb-2">サイドメニュー</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {menuItems.sides.map((item, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="flex flex-col sm:flex-row">
                    <div
                      className="h-32 sm:h-auto sm:w-32 bg-cover bg-center flex-shrink-0"
                      style={{ backgroundImage: `url('${item.image}')` }}
                    ></div>
                    <CardContent className="p-6 flex-1">
                      <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                      <p className="text-muted-foreground mb-4 text-sm">{item.description}</p>
                      <div className="text-2xl font-black text-primary">¥{item.price}</div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* Student Discount Notice */}
          <div className="mt-16 text-center">
            <Card className="bg-accent text-accent-foreground p-8 max-w-2xl mx-auto">
              <CardContent className="p-0">
                <h3 className="text-2xl font-black mb-4">🎓 学生の皆さまへ 🎓</h3>
                <p className="text-lg">
                  関西学院大学の学生証をご提示いただくと、
                  <br />
                  <span className="font-black text-xl">ラーメン全品大盛り無料！</span>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
