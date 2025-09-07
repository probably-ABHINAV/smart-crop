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

export interface NotificationResponse {
  notifications: Notification[]
  unreadCount: number
  total: number
}

export async function fetchNotifications(unreadOnly = false, limit = 50): Promise<NotificationResponse> {
  const params = new URLSearchParams()
  if (unreadOnly) params.append("unreadOnly", "true")
  if (limit !== 50) params.append("limit", limit.toString())

  const response = await fetch(`/api/notifications?${params.toString()}`)

  if (!response.ok) {
    throw new Error("Failed to fetch notifications")
  }

  return response.json()
}

export async function markNotificationAsRead(notificationId: string): Promise<void> {
  const response = await fetch("/api/notifications", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      notificationId,
      action: "markAsRead",
    }),
  })

  if (!response.ok) {
    throw new Error("Failed to mark notification as read")
  }
}

export async function markAllNotificationsAsRead(): Promise<void> {
  const response = await fetch("/api/notifications", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      action: "markAllAsRead",
    }),
  })

  if (!response.ok) {
    throw new Error("Failed to mark all notifications as read")
  }
}

export async function createNotification(
  notification: Omit<Notification, "id" | "read" | "createdAt">,
): Promise<Notification> {
  const response = await fetch("/api/notifications", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(notification),
  })

  if (!response.ok) {
    throw new Error("Failed to create notification")
  }

  const data = await response.json()
  return data.notification
}

export function getNotificationIcon(type: string): string {
  const iconMap: Record<string, string> = {
    weather: "🌦️",
    crop: "🌱",
    task: "📋",
    system: "⚙️",
    alert: "⚠️",
  }

  return iconMap[type] || "📢"
}

export function getPriorityColor(priority: string): string {
  switch (priority) {
    case "urgent":
      return "text-red-600 bg-red-50 border-red-200"
    case "high":
      return "text-orange-600 bg-orange-50 border-orange-200"
    case "medium":
      return "text-yellow-600 bg-yellow-50 border-yellow-200"
    case "low":
      return "text-blue-600 bg-blue-50 border-blue-200"
    default:
      return "text-gray-600 bg-gray-50 border-gray-200"
  }
}

export function getTypeColor(type: string): string {
  switch (type) {
    case "weather":
      return "text-blue-600"
    case "crop":
      return "text-green-600"
    case "task":
      return "text-purple-600"
    case "system":
      return "text-gray-600"
    case "alert":
      return "text-red-600"
    default:
      return "text-gray-600"
  }
}

export function formatTimeAgo(timestamp: string): string {
  const now = new Date()
  const time = new Date(timestamp)
  const diffInMinutes = Math.floor((now.getTime() - time.getTime()) / (1000 * 60))

  if (diffInMinutes < 1) return "Just now"
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`
  if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
  if (diffInMinutes < 10080) return `${Math.floor(diffInMinutes / 1440)}d ago`
  return time.toLocaleDateString()
}
