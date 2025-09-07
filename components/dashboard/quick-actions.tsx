"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Camera, FileText, Settings, BarChart3, Bell, Zap, Droplets, Thermometer, Leaf, Calendar, MapPin } from "lucide-react"
import Link from "next/link"

export function QuickActions() {
  const [activeAction, setActiveAction] = useState<string | null>(null)
  
  const primaryActions = [
    { 
      icon: MessageSquare, 
      label: "AI Assistant", 
      color: "text-primary", 
      bgColor: "bg-primary/10", 
      href: "/chat",
      description: "Get instant farming advice",
      badge: "Hot"
    },
    { 
      icon: Camera, 
      label: "Health Scan", 
      color: "text-green-600", 
      bgColor: "bg-green-100 dark:bg-green-950", 
      href: "/pest-detection",
      description: "Detect crop diseases",
      badge: "AI"
    },
    { 
      icon: BarChart3, 
      label: "Analytics", 
      color: "text-blue-600", 
      bgColor: "bg-blue-100 dark:bg-blue-950", 
      href: "/analytics",
      description: "View detailed insights"
    },
    { 
      icon: Bell, 
      label: "Alerts", 
      color: "text-orange-600", 
      bgColor: "bg-orange-100 dark:bg-orange-950", 
      href: "/notifications",
      description: "Manage notifications",
      badge: "3"
    }
  ]
  
  const quickInsights = [
    { icon: Droplets, label: "Soil Moisture", value: "72%", status: "good" },
    { icon: Thermometer, label: "Temperature", value: "24°C", status: "optimal" },
    { icon: Leaf, label: "Growth Rate", value: "+2.3%", status: "excellent" },
    { icon: Calendar, label: "Next Task", value: "2 hrs", status: "pending" }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent": return "text-green-600"
      case "good": return "text-blue-600"
      case "optimal": return "text-primary"
      case "pending": return "text-orange-600"
      default: return "text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-2 border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-primary" />
            <span>Quick Actions</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {primaryActions.map((action, index) => (
              <Link key={index} href={action.href}>
                <div 
                  className="group relative p-4 rounded-xl border-2 border-transparent hover:border-primary/20 transition-all duration-300 cursor-pointer hover:shadow-lg hover:-translate-y-1"
                  style={{ background: `linear-gradient(135deg, ${action.bgColor.replace('bg-', '').replace('/', '/')}, transparent)` }}
                  onMouseEnter={() => setActiveAction(action.label)}
                  onMouseLeave={() => setActiveAction(null)}
                >
                  <div className="flex flex-col items-center space-y-3">
                    <div className="relative">
                      <action.icon className={`w-7 h-7 ${action.color} group-hover:scale-110 transition-transform`} />
                      {action.badge && (
                        <Badge 
                          variant={action.badge === "Hot" ? "destructive" : "secondary"} 
                          className="absolute -top-2 -right-2 text-xs px-1 scale-75"
                        >
                          {action.badge}
                        </Badge>
                      )}
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                        {action.label}
                      </div>
                      {action.description && (
                        <div className="text-xs text-muted-foreground mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {action.description}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* Farm Status Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-primary" />
            <span>Farm Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {quickInsights.map((insight, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="flex items-center space-x-3">
                  <insight.icon className={`w-4 h-4 ${getStatusColor(insight.status)}`} />
                  <span className="text-sm font-medium">{insight.label}</span>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-bold ${getStatusColor(insight.status)}`}>
                    {insight.value}
                  </div>
                  <div className="text-xs text-muted-foreground capitalize">{insight.status}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
