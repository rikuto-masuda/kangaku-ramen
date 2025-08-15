import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"

export default function KodawariPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-black text-center mb-16 text-foreground">はじめのこだわり</h1>

          <div className="space-y-16">
            {/* Soup Section */}
            <section>
              <Card className="overflow-hidden">
                <div className="flex flex-col lg:flex-row">
                  <div
                    className="h-64 lg:h-auto lg:w-1/2 bg-cover bg-center"
                    style={{
                      backgroundImage: `url('/placeholder.svg?height=400&width=600')`,
                    }}
                  ></div>
                  <CardContent className="p-8 lg:w-1/2">
                    <h2 className="text-3xl font-black mb-6 text-primary">スープについて</h2>
                    <div className="space-y-4 text-muted-foreground leading-relaxed">
                      <p>
                        当店の自慢は、なんといっても12時間かけてじっくりと煮込んだ濃厚な鶏白湯スープです。厳選した国産の鶏ガラを大量に使用し、強火で一気に炊き上げることで、白く濁った濃厚なスープを作り上げています。
                      </p>
                      <p>
                        この製法により、鶏の旨味とコラーゲンが溶け出し、口当たりはまろやかでありながら、深いコクと旨味を感じられるスープに仕上がります。一口飲めば、その濃厚さと奥深い味わいに驚かれることでしょう。
                      </p>
                      <p>
                        また、醤油ダレには老舗の醤油蔵から取り寄せた特製醤油を使用し、スープとの絶妙なバランスを追求しています。毎日変わらぬ味をお届けするため、温度管理から味の調整まで、一切の妥協を許しません。
                      </p>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </section>

            {/* Noodles Section */}
            <section>
              <Card className="overflow-hidden">
                <div className="flex flex-col lg:flex-row-reverse">
                  <div
                    className="h-64 lg:h-auto lg:w-1/2 bg-cover bg-center"
                    style={{
                      backgroundImage: `url('/placeholder.svg?height=400&width=600')`,
                    }}
                  ></div>
                  <CardContent className="p-8 lg:w-1/2">
                    <h2 className="text-3xl font-black mb-6 text-primary">麺について</h2>
                    <div className="space-y-4 text-muted-foreground leading-relaxed">
                      <p>
                        はじめラーメンの麺は、毎朝店内で手打ちする完全自家製麺です。北海道産の小麦粉を中心に、数種類の小麦粉をブレンドし、独自の配合で作り上げています。
                      </p>
                      <p>
                        中太のストレート麺は、濃厚なスープとの絡みを考慮して開発されました。適度なコシがありながらも、スープを吸い込みやすい多孔質な構造になっており、一口食べるごとにスープの旨味が口の中に広がります。
                      </p>
                      <p>
                        麺の茹で時間は1分30秒。この絶妙なタイミングで、麺の芯に少しだけ残る歯ごたえと、外側のもちもちとした食感のバランスが完成します。毎日の気温や湿度に合わせて、水分量や塩分を微調整し、常に最高の状態でお客様にお出ししています。
                      </p>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </section>

            {/* Chashu Section */}
            <section>
              <Card className="overflow-hidden">
                <div className="flex flex-col lg:flex-row">
                  <div
                    className="h-64 lg:h-auto lg:w-1/2 bg-cover bg-center"
                    style={{
                      backgroundImage: `url('/placeholder.svg?height=400&width=600')`,
                    }}
                  ></div>
                  <CardContent className="p-8 lg:w-1/2">
                    <h2 className="text-3xl font-black mb-6 text-primary">チャーシューについて</h2>
                    <div className="space-y-4 text-muted-foreground leading-relaxed">
                      <p>
                        当店のチャーシューは、厳選した国産豚バラ肉を使用し、秘伝のタレで3時間以上じっくりと煮込んで作り上げています。肉の選定から始まり、下処理、調理まで、すべて店主が手作業で行っています。
                      </p>
                      <p>
                        煮込みに使用するタレは、醤油、味噌、日本酒、みりんなど10種類以上の調味料を独自の配合でブレンドした特製ダレです。このタレで煮込むことにより、肉の臭みを取り除きながら、深い旨味を肉の芯まで染み込ませています。
                      </p>
                      <p>
                        仕上がったチャーシューは、箸で簡単に切れるほど柔らかく、それでいて肉の繊維感も残る絶妙な食感です。口に入れた瞬間にとろけるような柔らかさと、噛むほどに広がる肉の旨味をお楽しみください。
                      </p>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
