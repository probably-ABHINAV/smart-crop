"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Info, CheckCircle, Clock, X, Bell, TrendingUp, AlertCircle } from "lucide-react"

export function RecentAlerts() {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: "critical",
      title: "Low Soil Moisture",
      message: "Field A requires immediate irrigation",
      time: "2 hours ago",
      icon: AlertTriangle,
      priority: "high",
      dismissed: false
    },
    {
      id: 2,
      type: "info",
      title: "Weather Update",
      message: "Rain expected tomorrow - adjust irrigation",
      time: "4 hours ago",
      icon: Info,
      priority: "medium",
      dismissed: false
    },
    {
      id: 3,
      type: "success",
      title: "Task Completed",
      message: "Fertilizer application completed successfully",
      time: "1 day ago",
      icon: CheckCircle,
      priority: "low",
      dismissed: false
    },
    {
      id: 4,
      type: "warning",
      title: "Scheduled Task",
      message: "Pest inspection overdue",
      time: "2 days ago",
      icon: Clock,
      priority: "high",
      dismissed: false
    },
  ])
  
  const dismissAlert = (id: number) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, dismissed: true } : alert
    ))
  }
  
  const activeAlerts = alerts.filter(alert => !alert.dismissed)
  const criticalCount = activeAlerts.filter(alert => alert.type === "critical").length
  const warningCount = activeAlerts.filter(alert => alert.type === "warning").length

  const getAlertColor = (type: string) => {
    switch (type) {
      case "critical":
        return "text-red-600"
      case "warning":
        return "text-orange-600"
      case "info":
        return "text-blue-600"
      case "success":
        return "text-green-600"
      default:
        return "text-muted-foreground"
    }
  }
  
  const getAlertBg = (type: string) => {
    switch (type) {
      case "critical":
        return "bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800"
      case "warning":
        return "bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-800"
      case "info":
        return "bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800"
      case "success":
        return "bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800"
      default:
        return "bg-muted/30 border-border"
    }
  }

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case "critical":
      case "warning":
        return "destructive"
      case "success":
        return "default"
      default:
        return "secondary"
    }
  }

  return (
    <Card className={`transition-all duration-300 ${
      criticalCount > 0 ? "border-red-200 dark:border-red-800 shadow-red-100 dark:shadow-red-950" : 
      warningCount > 0 ? "border-orange-200 dark:border-orange-800" : 
      "border-border"
    }`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Bell className={`w-5 h-5 ${
              criticalCount > 0 ? "text-red-600 animate-pulse" :
              warningCount > 0 ? "text-orange-600" :
              "text-primary"
            }`} />
            <span>Farm Alerts</span>
            {activeAlerts.length > 0 && (
              <Badge variant={criticalCount > 0 ? "destructive" : "secondary"} className="ml-2">
                {activeAlerts.length}
              </Badge>
            )}
          </CardTitle>
          {activeAlerts.length > 0 && (
            <Button variant="ghost" size="sm" className="text-xs">
              View All
            </Button>
          )}
        </div>
        {(criticalCount > 0 || warningCount > 0) && (
          <div className="flex items-center space-x-4 text-sm">
            {criticalCount > 0 && (
              <div className="flex items-center space-x-1 text-red-600">
                <AlertCircle className="w-4 h-4" />
                <span>{criticalCount} critical</span>
              </div>
            )}
            {warningCount > 0 && (
              <div className="flex items-center space-x-1 text-orange-600">
                <AlertTriangle className="w-4 h-4" />
                <span>{warningCount} warning</span>
              </div>
            )}
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {activeAlerts.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-600" />
              <p className="text-sm font-medium">All caught up!</p>
              <p className="text-xs">No active alerts for your farm.</p>
            </div>
          ) : (
            activeAlerts.map((alert) => (
              <div key={alert.id} className={`group relative p-3 rounded-xl border transition-all duration-300 hover:shadow-md ${getAlertBg(alert.type)}`}>
                <div className="flex items-start space-x-3">
                  <alert.icon className={`w-5 h-5 mt-0.5 ${getAlertColor(alert.type)} group-hover:scale-110 transition-transform`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-sm font-semibold text-foreground">{alert.title}</p>
                        <Badge variant={getBadgeVariant(alert.type)} className="text-xs mt-1">
                          {alert.type === "critical" ? "URGENT" : alert.type.toUpperCase()}
                        </Badge>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 p-0"
                        onClick={() => dismissAlert(alert.id)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-foreground/80 mb-2">{alert.message}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">{alert.time}</p>
                      {alert.priority === "high" && (
                        <Badge variant="outline" className="text-xs">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          High Priority
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
