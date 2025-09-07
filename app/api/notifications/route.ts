import { type NextRequest, NextResponse } from "next/server"

export interface Notification {
  id: string
  type: "weather" | "crop" | "task" | "system" | "alert"
  title: string
  message: string
  priority: "low" | "medium" | "high" | "urgent"
  read: boolean
  createdAt: string
  expiresAt?: string
  actionUrl?: string
  actionLabel?: string
}

// Mock notification storage - replace with actual database
const notifications: Notification[] = [
  {
    id: "1",
    type: "weather",
    title: "Heavy Rain Warning",
    message:
      "Heavy rainfall expected in the next 24 hours. Consider protecting sensitive crops and ensuring proper drainage.",
    priority: "high",
    read: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    expiresAt: new Date(Date.now() + 22 * 60 * 60 * 1000).toISOString(),
    actionUrl: "/weather",
    actionLabel: "View Weather",
  },
  {
    id: "2",
    type: "crop",
    title: "Tomato Fertilization Due",
    message:
      "Your tomato crops are due for fertilization. Nitrogen levels may be getting low based on growth patterns.",
    priority: "medium",
    read: false,
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    actionUrl: "/recommendations",
    actionLabel: "View Recommendations",
  },
  {
    id: "3",
    type: "task",
    title: "Pest Inspection Reminder",
    message: "Weekly pest inspection is scheduled for today. Check for signs of aphids and other common pests.",
    priority: "medium",
    read: true,
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "4",
    type: "system",
    title: "New AI Features Available",
    message: "Enhanced crop recommendation algorithms are now available. Get more accurate planting suggestions.",
    priority: "low",
    read: false,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    actionUrl: "/recommendations",
    actionLabel: "Try Now",
  },
  {
    id: "5",
    type: "alert",
    title: "Soil Moisture Critical",
    message: "Field A soil moisture has dropped below critical levels. Immediate irrigation recommended.",
    priority: "urgent",
    read: false,
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    actionUrl: "/dashboard",
    actionLabel: "View Dashboard",
  },
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const unreadOnly = searchParams.get("unreadOnly") === "true"
  const limit = Number.parseInt(searchParams.get("limit") || "50")

  try {
    let filteredNotifications = [...notifications]

    if (unreadOnly) {
      filteredNotifications = filteredNotifications.filter((n) => !n.read)
    }

    // Sort by priority and creation date
    filteredNotifications.sort((a, b) => {
      const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 }
      const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority]
      if (priorityDiff !== 0) return priorityDiff
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })

    const result = filteredNotifications.slice(0, limit)

    return NextResponse.json({
      notifications: result,
      unreadCount: notifications.filter((n) => !n.read).length,
      total: notifications.length,
    })
  } catch (error) {
    console.error("Notifications API error:", error)
    return NextResponse.json({ error: "Failed to fetch notifications" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { notificationId, action } = await request.json()

    if (action === "markAsRead") {
      const notification = notifications.find((n) => n.id === notificationId)
      if (notification) {
        notification.read = true
      }
    } else if (action === "markAllAsRead") {
      notifications.forEach((n) => (n.read = true))
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Notification update error:", error)
    return NextResponse.json({ error: "Failed to update notification" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const notificationData = await request.json()

    const newNotification: Notification = {
      id: Date.now().toString(),
      read: false,
      createdAt: new Date().toISOString(),
      ...notificationData,
    }

    notifications.unshift(newNotification)

    return NextResponse.json({ notification: newNotification })
  } catch (error) {
    console.error("Create notification error:", error)
    return NextResponse.json({ error: "Failed to create notification" }, { status: 500 })
  }
}
