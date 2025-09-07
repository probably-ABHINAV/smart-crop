import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Info, CheckCircle, Clock } from "lucide-react"

export function RecentAlerts() {
  const alerts = [
    {
      id: 1,
      type: "warning",
      title: "Low Soil Moisture",
      message: "Field A requires irrigation",
      time: "2 hours ago",
      icon: AlertTriangle,
    },
    {
      id: 2,
      type: "info",
      title: "Weather Update",
      message: "Rain expected tomorrow",
      time: "4 hours ago",
      icon: Info,
    },
    {
      id: 3,
      type: "success",
      title: "Task Completed",
      message: "Fertilizer application done",
      time: "1 day ago",
      icon: CheckCircle,
    },
    {
      id: 4,
      type: "reminder",
      title: "Scheduled Task",
      message: "Pest inspection due",
      time: "2 days ago",
      icon: Clock,
    },
  ]

  const getAlertColor = (type: string) => {
    switch (type) {
      case "warning":
        return "text-destructive"
      case "info":
        return "text-blue-600"
      case "success":
        return "text-green-600"
      case "reminder":
        return "text-accent"
      default:
        return "text-muted-foreground"
    }
  }

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case "warning":
        return "destructive"
      case "success":
        return "default"
      default:
        return "secondary"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Alerts</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div key={alert.id} className="flex items-start space-x-3 p-3 rounded-lg border border-border">
              <alert.icon className={`w-4 h-4 mt-0.5 ${getAlertColor(alert.type)}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium truncate">{alert.title}</p>
                  <Badge variant={getBadgeVariant(alert.type)} className="text-xs">
                    {alert.type}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-1">{alert.message}</p>
                <p className="text-xs text-muted-foreground">{alert.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
