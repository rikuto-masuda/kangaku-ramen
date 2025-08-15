"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AdminPage() {
  const [notification, setNotification] = useState("")
  const [isUpdating, setIsUpdating] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    // Load current notification from localStorage
    const savedNotification = localStorage.getItem("ramen-notification")
    if (savedNotification) {
      setNotification(savedNotification)
    }
  }, [])

  const handleUpdate = () => {
    setIsUpdating(true)

    // Simulate API call delay
    setTimeout(() => {
      localStorage.setItem("ramen-notification", notification)
      setIsUpdating(false)
      setShowSuccess(true)

      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccess(false)
      }, 3000)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            トップページに戻る
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-black text-center">お知らせ管理</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label htmlFor="notification" className="block text-sm font-bold mb-2">
                お知らせ内容
              </label>
              <Textarea
                id="notification"
                placeholder="お客様へのお知らせを入力してください..."
                value={notification}
                onChange={(e) => setNotification(e.target.value)}
                rows={6}
                className="resize-none"
              />
              <p className="text-xs text-muted-foreground mt-2">
                ※ 空欄にすると「現在、新しいお知らせはありません。」と表示されます
              </p>
            </div>

            <Button onClick={handleUpdate} disabled={isUpdating} className="w-full text-lg font-bold py-6" size="lg">
              {isUpdating ? "更新中..." : "お知らせを更新する"}
            </Button>

            {showSuccess && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded text-center">
                お知らせを更新しました！
              </div>
            )}

            <div className="text-center text-sm text-muted-foreground">
              <p>更新後、トップページで確認してください</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
