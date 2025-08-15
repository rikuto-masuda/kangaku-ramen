"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"

export default function NotificationSection() {
  const [notification, setNotification] = useState<string>("")

  useEffect(() => {
    // Load notification from localStorage on component mount
    const savedNotification = localStorage.getItem("ramen-notification")
    if (savedNotification) {
      setNotification(savedNotification)
    }
  }, [])

  return (
    <section className="py-16 bg-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-4 border-accent shadow-2xl">
          <CardContent className="p-8 text-center">
            <h2 className="text-3xl font-black mb-6 text-foreground">📢 お店からのお知らせ 📢</h2>
            <div className="text-lg leading-relaxed">
              {notification ? (
                <p className="whitespace-pre-wrap">{notification}</p>
              ) : (
                <p className="text-muted-foreground">現在、新しいお知らせはありません。</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
