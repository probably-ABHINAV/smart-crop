"use client"

import { useState, useEffect } from "react"
import { WeatherWidget } from "@/components/dashboard/weather-widget"
import { CropRecommendations } from "@/components/dashboard/crop-recommendations"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { RecentAlerts } from "@/components/dashboard/recent-alerts"
import { CropHealthOverview } from "@/components/dashboard/crop-health-overview"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Users, Leaf, BarChart3, Bell, Settings } from "lucide-react"

export default function DashboardPage() {
  const [timeOfDay, setTimeOfDay] = useState("morning")
  const [userName] = useState("John")
  const [notifications] = useState(3)
  
  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setTimeOfDay("morning")
    else if (hour < 18) setTimeOfDay("afternoon")
    else setTimeOfDay("evening")
  }, [])
  
  const farmStats = [
    { label: "Total Acres", value: "12.5", icon: Leaf, trend: "+2.1%", color: "text-green-600" },
    { label: "Active Crops", value: "4", icon: TrendingUp, trend: "+1", color: "text-blue-600" },
    { label: "Avg Health", value: "79%", icon: BarChart3, trend: "+5.2%", color: "text-primary" },
    { label: "Team Members", value: "8", icon: Users, trend: "stable", color: "text-purple-600" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <main className="container mx-auto px-4 py-6 space-y-8">
        {/* Enhanced Welcome Section */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 rounded-3xl" />
          <div className="relative p-8 rounded-3xl border border-border/50 backdrop-blur-sm">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-6 lg:space-y-0">
              <div className="space-y-2">
                <div className="flex items-center space-x-4">
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Good {timeOfDay}, {userName}!
                  </h1>
                  {notifications > 0 && (
                    <Badge variant="destructive" className="animate-pulse">
                      <Bell className="w-3 h-3 mr-1" />
                      {notifications} new
                    </Badge>
                  )}
                </div>
                <p className="text-lg text-muted-foreground">
                  Your farm is performing excellently today. Here's your comprehensive overview.
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" size="lg" className="hover:bg-primary/5">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
                <Button size="lg" className="bg-primary hover:bg-primary/90 shadow-lg">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Full Report
                </Button>
              </div>
            </div>
            
            {/* Farm Stats Overview */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
              {farmStats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className={`p-2 rounded-lg bg-${stat.color.split('-')[1]}-100 dark:bg-${stat.color.split('-')[1]}-950`}>
                          <Icon className={`w-5 h-5 ${stat.color}`} />
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {stat.trend}
                        </Badge>
                      </div>
                      <div className="space-y-1">
                        <div className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {stat.value}
                        </div>
                        <div className="text-sm text-muted-foreground">{stat.label}</div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>

        {/* Main Dashboard Grid - Mobile First Responsive */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 lg:gap-8">
          {/* Mobile: Full width, Desktop: Sidebar */}
          <div className="xl:col-span-1 space-y-6">
            {/* Mobile: Horizontal scroll for quick actions */}
            <div className="xl:hidden">
              <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <QuickActions />
              </div>
            </div>
            
            {/* Weather always visible */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <WeatherWidget />
            </div>
            
            {/* Desktop: Quick Actions in sidebar */}
            <div className="hidden xl:block animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <QuickActions />
            </div>
            
            <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <RecentAlerts />
            </div>
          </div>

          {/* Main Content - Responsive Layout */}
          <div className="xl:col-span-3 space-y-6 lg:space-y-8">
            <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <CropHealthOverview />
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <CropRecommendations />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
