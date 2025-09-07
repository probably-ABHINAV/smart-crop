"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Thermometer, Droplets, Zap, Wifi, WifiOff, AlertTriangle, Settings } from "lucide-react"

export default function SensorsPage() {
  const [resolvingAlert, setResolvingAlert] = useState<number | null>(null)
  const [savingSettings, setSavingSettings] = useState(false)

  const sensors = [
    {
      id: 1,
      name: "Field A - North",
      type: "Soil Moisture",
      value: 68,
      unit: "%",
      status: "online",
      lastUpdate: "2 min ago",
      icon: Droplets,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      id: 2,
      name: "Field A - Center",
      type: "Temperature",
      value: 24,
      unit: "°C",
      status: "online",
      lastUpdate: "1 min ago",
      icon: Thermometer,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      id: 3,
      name: "Field B - South",
      type: "pH Level",
      value: 6.8,
      unit: "pH",
      status: "offline",
      lastUpdate: "2 hours ago",
      icon: Zap,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      id: 4,
      name: "Greenhouse 1",
      type: "Humidity",
      value: 72,
      unit: "%",
      status: "online",
      lastUpdate: "30 sec ago",
      icon: Droplets,
      color: "text-cyan-600",
      bgColor: "bg-cyan-50",
    },
  ]

  const alerts = [
    {
      id: 1,
      sensor: "Field A - North",
      message: "Soil moisture below optimal range",
      severity: "warning",
      time: "5 min ago",
    },
    {
      id: 2,
      sensor: "Field B - South",
      message: "Sensor offline - check connection",
      severity: "error",
      time: "2 hours ago",
    },
  ]

  const handleResolveAlert = (alertId: number) => {
    setResolvingAlert(alertId)
    setTimeout(() => {
      setResolvingAlert(null)
      alert("Alert resolved successfully!")
    }, 1000)
  }

  const handleSaveSettings = () => {
    setSavingSettings(true)
    setTimeout(() => {
      setSavingSettings(false)
      alert("Sensor settings saved successfully!")
    }, 1500)
  }

  const handleManageSensors = () => {
    alert("Opening sensor management panel...")
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">IoT Sensors</h1>
          <p className="text-gray-600 mt-2">Monitor your farm conditions in real-time</p>
        </div>
        <Button onClick={handleManageSensors}>
          <Settings className="w-4 h-4 mr-2" />
          Manage Sensors
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {sensors.map((sensor) => {
          const Icon = sensor.icon
          return (
            <Card key={sensor.id} className="relative">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-lg ${sensor.bgColor}`}>
                    <Icon className={`w-5 h-5 ${sensor.color}`} />
                  </div>
                  <div className="flex items-center gap-1">
                    {sensor.status === "online" ? (
                      <Wifi className="w-4 h-4 text-green-600" />
                    ) : (
                      <WifiOff className="w-4 h-4 text-red-600" />
                    )}
                    <Badge variant={sensor.status === "online" ? "default" : "destructive"}>{sensor.status}</Badge>
                  </div>
                </div>
                <CardTitle className="text-lg">{sensor.name}</CardTitle>
                <CardDescription>{sensor.type}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-2xl font-bold text-gray-900">
                    {sensor.value}
                    {sensor.unit}
                  </div>
                  <Progress value={sensor.value} className="h-2" />
                  <p className="text-sm text-gray-500">Last update: {sensor.lastUpdate}</p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Tabs defaultValue="alerts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="alerts">Recent Alerts</TabsTrigger>
          <TabsTrigger value="history">Historical Data</TabsTrigger>
          <TabsTrigger value="settings">Sensor Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Alerts</CardTitle>
              <CardDescription>Monitor critical sensor conditions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {alerts.map((alert) => (
                  <div key={alert.id} className="flex items-center gap-4 p-4 border rounded-lg">
                    {alert.severity === "error" ? (
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-amber-600" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium">{alert.sensor}</p>
                      <p className="text-sm text-gray-600">{alert.message}</p>
                    </div>
                    <div className="text-sm text-gray-500">{alert.time}</div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleResolveAlert(alert.id)}
                      disabled={resolvingAlert === alert.id}
                    >
                      {resolvingAlert === alert.id ? "Resolving..." : "Resolve"}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Historical Trends</CardTitle>
              <CardDescription>View sensor data over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-gray-500">
                Historical charts would be displayed here
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Sensor Configuration</CardTitle>
              <CardDescription>Manage sensor thresholds and alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Soil Moisture Alert Threshold</label>
                    <div className="flex items-center gap-2">
                      <input type="number" className="flex-1 px-3 py-2 border rounded-md" defaultValue="30" />
                      <span className="text-sm text-gray-500">%</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Temperature Alert Range</label>
                    <div className="flex items-center gap-2">
                      <input type="number" className="flex-1 px-3 py-2 border rounded-md" defaultValue="15" />
                      <span className="text-sm text-gray-500">-</span>
                      <input type="number" className="flex-1 px-3 py-2 border rounded-md" defaultValue="35" />
                      <span className="text-sm text-gray-500">°C</span>
                    </div>
                  </div>
                </div>
                <Button onClick={handleSaveSettings} disabled={savingSettings}>
                  {savingSettings ? "Saving..." : "Save Settings"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
