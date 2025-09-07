"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Leaf, TrendingUp, TrendingDown, Minus, BarChart3, Calendar, AlertCircle, RefreshCw } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from "recharts"

export function CropHealthOverview() {
  const [selectedCrop, setSelectedCrop] = useState("Tomatoes")
  const [loading, setLoading] = useState(false)
  const [viewMode, setViewMode] = useState<"overview" | "analytics">("overview")
  
  const crops = [
    {
      name: "Tomatoes",
      health: 85,
      status: "Excellent",
      trend: "up",
      area: "2.5 acres",
      stage: "Flowering",
      yieldForecast: "18.2 tons",
      lastInspection: "2 days ago",
      alerts: 0,
      healthHistory: [
        { date: "Jan", health: 72 },
        { date: "Feb", health: 78 },
        { date: "Mar", health: 82 },
        { date: "Apr", health: 85 },
        { date: "May", health: 85 }
      ],
      distribution: [
        { name: "Excellent", value: 60, color: "#10b981" },
        { name: "Good", value: 25, color: "#f59e0b" },
        { name: "Fair", value: 15, color: "#ef4444" }
      ]
    },
    {
      name: "Corn",
      health: 72,
      status: "Good",
      trend: "down",
      area: "5.0 acres",
      stage: "Vegetative",
      yieldForecast: "32.1 tons",
      lastInspection: "1 day ago",
      alerts: 2,
      healthHistory: [
        { date: "Jan", health: 68 },
        { date: "Feb", health: 75 },
        { date: "Mar", health: 78 },
        { date: "Apr", health: 74 },
        { date: "May", health: 72 }
      ],
      distribution: [
        { name: "Excellent", value: 40, color: "#10b981" },
        { name: "Good", value: 35, color: "#f59e0b" },
        { name: "Fair", value: 25, color: "#ef4444" }
      ]
    },
    {
      name: "Wheat",
      health: 90,
      status: "Excellent",
      trend: "up",
      area: "3.2 acres",
      stage: "Grain Filling",
      yieldForecast: "24.8 tons",
      lastInspection: "3 hours ago",
      alerts: 0,
      healthHistory: [
        { date: "Jan", health: 78 },
        { date: "Feb", health: 82 },
        { date: "Mar", health: 86 },
        { date: "Apr", health: 88 },
        { date: "May", health: 90 }
      ],
      distribution: [
        { name: "Excellent", value: 75, color: "#10b981" },
        { name: "Good", value: 20, color: "#f59e0b" },
        { name: "Fair", value: 5, color: "#ef4444" }
      ]
    },
    {
      name: "Soybeans",
      health: 68,
      status: "Fair",
      trend: "stable",
      area: "1.8 acres",
      stage: "Pod Development",
      yieldForecast: "12.4 tons",
      lastInspection: "5 days ago",
      alerts: 1,
      healthHistory: [
        { date: "Jan", health: 65 },
        { date: "Feb", health: 67 },
        { date: "Mar", health: 69 },
        { date: "Apr", health: 68 },
        { date: "May", health: 68 }
      ],
      distribution: [
        { name: "Excellent", value: 30, color: "#10b981" },
        { name: "Good", value: 40, color: "#f59e0b" },
        { name: "Fair", value: 30, color: "#ef4444" }
      ]
    },
  ]

  const getHealthColor = (health: number) => {
    if (health >= 80) return "text-green-600"
    if (health >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Excellent":
        return "bg-green-100 text-green-800"
      case "Good":
        return "bg-blue-100 text-blue-800"
      case "Fair":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-green-600" />
      case "down":
        return <TrendingDown className="w-4 h-4 text-red-600" />
      default:
        return <Minus className="w-4 h-4 text-gray-600" />
    }
  }

  const selectedCropData = crops.find(crop => crop.name === selectedCrop)
  const refreshData = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 1000)
  }

  return (
    <Card className="col-span-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Leaf className="w-5 h-5 text-primary" />
            <span>Crop Health Analytics</span>
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setViewMode(viewMode === "overview" ? "analytics" : "overview")}
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              {viewMode === "overview" ? "Analytics" : "Overview"}
            </Button>
            <Button variant="ghost" size="sm" onClick={refreshData} disabled={loading}>
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {viewMode === "overview" ? (
          <div className="space-y-6">
            {crops.map((crop, index) => (
              <div 
                key={index} 
                className={`space-y-3 p-4 rounded-lg border transition-all cursor-pointer hover:shadow-md ${
                  selectedCrop === crop.name ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                }`}
                onClick={() => setSelectedCrop(crop.name)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <h4 className="font-medium">{crop.name}</h4>
                    <Badge className={getStatusBadge(crop.status)}>{crop.status}</Badge>
                    {crop.alerts > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        {crop.alerts} alert{crop.alerts > 1 ? 's' : ''}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`font-medium ${getHealthColor(crop.health)}`}>{crop.health}%</span>
                    {getTrendIcon(crop.trend)}
                  </div>
                </div>

                <Progress value={crop.health} className="h-3" />

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Area:</span>
                    <span className="font-medium">{crop.area}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Stage:</span>
                    <span className="font-medium">{crop.stage}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Forecast:</span>
                    <span className="font-medium text-green-600">{crop.yieldForecast}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Inspected:</span>
                    <span className="font-medium">{crop.lastInspection}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Tabs defaultValue="trends" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="trends">Health Trends</TabsTrigger>
              <TabsTrigger value="distribution">Field Distribution</TabsTrigger>
              <TabsTrigger value="forecast">Yield Forecast</TabsTrigger>
            </TabsList>
            
            <div className="mb-4">
              <select 
                value={selectedCrop} 
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="px-3 py-2 border border-border rounded-md bg-background"
              >
                {crops.map(crop => (
                  <option key={crop.name} value={crop.name}>{crop.name}</option>
                ))}
              </select>
            </div>

            <TabsContent value="trends" className="space-y-4">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={selectedCropData?.healthHistory}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="date" className="text-sm" />
                    <YAxis className="text-sm" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="health" 
                      stroke="hsl(var(--primary))" 
                      fill="hsl(var(--primary))" 
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </TabsContent>
            
            <TabsContent value="distribution" className="space-y-4">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={selectedCropData?.distribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {selectedCropData?.distribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center space-x-6">
                {selectedCropData?.distribution.map((item, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm">{item.name}: {item.value}%</span>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="forecast" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-4">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="w-8 h-8 text-green-600" />
                    <div>
                      <div className="text-2xl font-bold text-green-600">{selectedCropData?.yieldForecast}</div>
                      <div className="text-sm text-muted-foreground">Projected Yield</div>
                    </div>
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-8 h-8 text-blue-600" />
                    <div>
                      <div className="text-2xl font-bold text-blue-600">45</div>
                      <div className="text-sm text-muted-foreground">Days to Harvest</div>
                    </div>
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center space-x-3">
                    <Leaf className="w-8 h-8 text-primary" />
                    <div>
                      <div className="text-2xl font-bold text-primary">{selectedCropData?.health}%</div>
                      <div className="text-sm text-muted-foreground">Current Health</div>
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        )}
      </CardContent>
    </Card>
  )
}
