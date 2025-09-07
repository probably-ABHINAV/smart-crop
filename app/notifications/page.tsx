"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Bell,
  CheckCheck,
  RefreshCw,
  AlertTriangle,
  ExternalLink,
  Cloud,
  Sprout,
  Calendar,
  Settings,
  AlertCircle,
} from "lucide-react"
import {
  fetchNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  type Notification,
  getPriorityColor,
  getTypeColor,
  formatTimeAgo,
} from "@/lib/notification-service"
import Link from "next/link"

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [unreadCount, setUnreadCount] = useState(0)
  const [activeTab, setActiveTab] = useState("all")

  const loadNotifications = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetchNotifications()
      setNotifications(response.notifications)
      setUnreadCount(response.unreadCount)
    } catch (err) {
      setError("Failed to load notifications")
      console.error("Notifications loading error:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadNotifications()
  }, [])

  const handleMarkAsRead = async (notificationId: string) => {
    try {
      await markNotificationAsRead(notificationId)
      setNotifications((prev) => prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n)))
      setUnreadCount((prev) => Math.max(0, prev - 1))
    } catch (err) {
      console.error("Failed to mark as read:", err)
    }
  }

  const handleMarkAllAsRead = async () => {
    try {
      await markAllNotificationsAsRead()
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
      setUnreadCount(0)
    } catch (err) {
      console.error("Failed to mark all as read:", err)
    }
  }

  const getFilteredNotifications = () => {
    switch (activeTab) {
      case "unread":
        return notifications.filter((n) => !n.read)
      case "weather":
        return notifications.filter((n) => n.type === "weather")
      case "crops":
        return notifications.filter((n) => n.type === "crop")
      case "tasks":
        return notifications.filter((n) => n.type === "task")
      default:
        return notifications
    }
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "weather":
        return Cloud
      case "crop":
        return Sprout
      case "task":
        return Calendar
      case "system":
        return Settings
      case "alert":
        return AlertCircle
      default:
        return Bell
    }
  }

  const filteredNotifications = getFilteredNotifications()

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Notifications</h1>
            <p className="text-muted-foreground">
              Stay updated with important alerts and reminders
              {unreadCount > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {unreadCount} unread
                </Badge>
              )}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            {unreadCount > 0 && (
              <Button variant="outline" onClick={handleMarkAllAsRead}>
                <CheckCheck className="w-4 h-4 mr-2" />
                Mark All Read
              </Button>
            )}
            <Button onClick={loadNotifications} disabled={loading}>
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              {error}.{" "}
              <Button variant="link" className="p-0 h-auto" onClick={loadNotifications}>
                Try again
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Notification Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
            <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
            <TabsTrigger value="weather">Weather</TabsTrigger>
            <TabsTrigger value="crops">Crops</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-4">
            {loading ? (
              <div className="flex items-center justify-center h-32">
                <RefreshCw className="w-6 h-6 animate-spin text-muted-foreground" />
              </div>
            ) : filteredNotifications.length > 0 ? (
              <div className="space-y-3">
                {filteredNotifications.map((notification) => {
                  const NotificationIcon = getNotificationIcon(notification.type)
                  return (
                    <Card
                      key={notification.id}
                      className={`transition-all hover:shadow-md ${!notification.read ? "border-l-4 border-l-primary bg-muted/20" : ""}`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-4">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${!notification.read ? "bg-primary/10" : "bg-muted"}`}
                          >
                            <NotificationIcon className={`w-5 h-5 ${getTypeColor(notification.type)}`} />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-2">
                              <div className="space-y-1">
                                <div className="flex items-center space-x-2">
                                  <h3 className="font-medium text-sm">{notification.title}</h3>
                                  {!notification.read && <div className="w-2 h-2 bg-primary rounded-full" />}
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Badge variant="outline" className={getPriorityColor(notification.priority)}>
                                    {notification.priority}
                                  </Badge>
                                  <Badge variant="secondary" className="text-xs">
                                    {notification.type}
                                  </Badge>
                                </div>
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {formatTimeAgo(notification.createdAt)}
                              </div>
                            </div>

                            <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{notification.message}</p>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                {notification.actionUrl && (
                                  <Link href={notification.actionUrl}>
                                    <Button variant="outline" size="sm" className="text-xs bg-transparent">
                                      <ExternalLink className="w-3 h-3 mr-1" />
                                      {notification.actionLabel || "View"}
                                    </Button>
                                  </Link>
                                )}
                              </div>
                              {!notification.read && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleMarkAsRead(notification.id)}
                                  className="text-xs"
                                >
                                  Mark as read
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            ) : (
              <Card>
                <CardContent className="text-center py-12">
                  <Bell className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-medium mb-2">No notifications</h3>
                  <p className="text-muted-foreground">
                    {activeTab === "unread"
                      ? "You're all caught up! No unread notifications."
                      : "No notifications in this category yet."}
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
