"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Wifi,
  Battery,
  Thermometer,
  Droplets,
  Wind,
  Zap,
  Satellite,
  Cpu,
  Activity,
  CheckCircle,
  AlertTriangle,
  Play,
  Pause,
  RotateCcw,
} from "lucide-react"

export default function HardwareDemoPage() {
  const [isSimulating, setIsSimulating] = useState(false)
  const [sensorData, setSensorData] = useState({
    soilMoisture: 65,
    soilTemp: 22,
    airTemp: 28,
    humidity: 72,
    lightIntensity: 85,
    ph: 6.8,
    nitrogen: 45,
    phosphorus: 38,
    potassium: 52,
  })

  const [droneStatus, setDroneStatus] = useState({
    battery: 87,
    altitude: 50,
    speed: 15,
    coverage: 23,
    isFlying: false,
  })

  const [iotDevices] = useState([
    { id: 1, name: "Soil Sensor A1", type: "soil", status: "online", battery: 92, lastUpdate: "2 min ago" },
    { id: 2, name: "Weather Station", type: "weather", status: "online", battery: 78, lastUpdate: "1 min ago" },
    {
      id: 3,
      name: "Irrigation Controller",
      type: "irrigation",
      status: "online",
      battery: 95,
      lastUpdate: "30 sec ago",
    },
    { id: 4, name: "Pest Trap Monitor", type: "pest", status: "offline", battery: 12, lastUpdate: "2 hours ago" },
    { id: 5, name: "Crop Camera B2", type: "camera", status: "online", battery: 67, lastUpdate: "45 sec ago" },
  ])

  // Simulate real-time data updates
  useEffect(() => {
    if (!isSimulating) return

    const interval = setInterval(() => {
      setSensorData((prev) => ({
        soilMoisture: Math.max(0, Math.min(100, prev.soilMoisture + (Math.random() - 0.5) * 4)),
        soilTemp: Math.max(15, Math.min(35, prev.soilTemp + (Math.random() - 0.5) * 2)),
        airTemp: Math.max(20, Math.min(40, prev.airTemp + (Math.random() - 0.5) * 3)),
        humidity: Math.max(30, Math.min(95, prev.humidity + (Math.random() - 0.5) * 5)),
        lightIntensity: Math.max(0, Math.min(100, prev.lightIntensity + (Math.random() - 0.5) * 8)),
        ph: Math.max(5.5, Math.min(8.0, prev.ph + (Math.random() - 0.5) * 0.2)),
        nitrogen: Math.max(20, Math.min(80, prev.nitrogen + (Math.random() - 0.5) * 3)),
        phosphorus: Math.max(15, Math.min(70, prev.phosphorus + (Math.random() - 0.5) * 2)),
        potassium: Math.max(25, Math.min(75, prev.potassium + (Math.random() - 0.5) * 2)),
      }))

      if (droneStatus.isFlying) {
        setDroneStatus((prev) => ({
          ...prev,
          battery: Math.max(0, prev.battery - 0.1),
          coverage: Math.min(100, prev.coverage + 0.5),
          altitude: Math.max(30, Math.min(100, prev.altitude + (Math.random() - 0.5) * 10)),
        }))
      }
    }, 2000)

    return () => clearInterval(interval)
  }, [isSimulating, droneStatus.isFlying])

  const startDroneMission = () => {
    setDroneStatus((prev) => ({ ...prev, isFlying: true, coverage: 0 }))
  }

  const stopDroneMission = () => {
    setDroneStatus((prev) => ({ ...prev, isFlying: false }))
  }

  const resetDemo = () => {
    setSensorData({
      soilMoisture: 65,
      soilTemp: 22,
      airTemp: 28,
      humidity: 72,
      lightIntensity: 85,
      ph: 6.8,
      nitrogen: 45,
      phosphorus: 38,
      potassium: 52,
    })
    setDroneStatus({
      battery: 87,
      altitude: 50,
      speed: 15,
      coverage: 0,
      isFlying: false,
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Hardware Integration Demo</h1>
          <p className="text-muted-foreground">
            Real-time IoT sensors, drone monitoring, and smart agriculture hardware
          </p>
        </div>

        {/* Demo Controls */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-primary" />
              <span>Demo Controls</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <Button
                onClick={() => setIsSimulating(!isSimulating)}
                variant={isSimulating ? "destructive" : "default"}
                className="flex items-center space-x-2"
              >
                {isSimulating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isSimulating ? "Stop Simulation" : "Start Live Demo"}</span>
              </Button>
              <Button onClick={resetDemo} variant="outline" className="flex items-center space-x-2 bg-transparent">
                <RotateCcw className="w-4 h-4" />
                <span>Reset Demo</span>
              </Button>
              <Badge variant={isSimulating ? "default" : "secondary"}>
                {isSimulating ? "Live Data" : "Static Demo"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* IoT Sensor Network */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Wifi className="w-5 h-5 text-primary" />
                <span>IoT Sensor Network</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {iotDevices.map((device) => (
                  <div
                    key={device.id}
                    className="flex items-center justify-between p-3 border border-border rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-3 h-3 rounded-full ${device.status === "online" ? "bg-green-500" : "bg-red-500"}`}
                      />
                      <div>
                        <div className="font-medium">{device.name}</div>
                        <div className="text-sm text-muted-foreground capitalize">{device.type} sensor</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        <Battery className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">{device.battery}%</span>
                      </div>
                      <div className="text-xs text-muted-foreground">{device.lastUpdate}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Real-time Sensor Data */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="w-5 h-5 text-primary" />
                <span>Live Sensor Readings</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Droplets className="w-4 h-4 text-blue-500" />
                      <span className="text-sm">Soil Moisture</span>
                    </div>
                    <span className="font-medium">{sensorData.soilMoisture.toFixed(1)}%</span>
                  </div>
                  <Progress value={sensorData.soilMoisture} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Thermometer className="w-4 h-4 text-red-500" />
                      <span className="text-sm">Soil Temp</span>
                    </div>
                    <span className="font-medium">{sensorData.soilTemp.toFixed(1)}°C</span>
                  </div>
                  <Progress value={(sensorData.soilTemp / 35) * 100} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Wind className="w-4 h-4 text-gray-500" />
                      <span className="text-sm">Humidity</span>
                    </div>
                    <span className="font-medium">{sensorData.humidity.toFixed(1)}%</span>
                  </div>
                  <Progress value={sensorData.humidity} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Zap className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm">Light</span>
                    </div>
                    <span className="font-medium">{sensorData.lightIntensity.toFixed(1)}%</span>
                  </div>
                  <Progress value={sensorData.lightIntensity} className="h-2" />
                </div>

                <div className="col-span-2 grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border">
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground">pH Level</div>
                    <div className="font-bold text-lg">{sensorData.ph.toFixed(1)}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground">Nitrogen</div>
                    <div className="font-bold text-lg">{sensorData.nitrogen.toFixed(0)}%</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground">Potassium</div>
                    <div className="font-bold text-lg">{sensorData.potassium.toFixed(0)}%</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Drone Monitoring */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Satellite className="w-5 h-5 text-primary" />
                <span>Autonomous Drone System</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant={droneStatus.isFlying ? "default" : "secondary"}>
                    {droneStatus.isFlying ? "Mission Active" : "Standby"}
                  </Badge>
                  <div className="flex space-x-2">
                    <Button size="sm" onClick={startDroneMission} disabled={droneStatus.isFlying}>
                      Start Mission
                    </Button>
                    <Button size="sm" variant="outline" onClick={stopDroneMission} disabled={!droneStatus.isFlying}>
                      Land Drone
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Battery</span>
                      <span className="font-medium">{droneStatus.battery.toFixed(1)}%</span>
                    </div>
                    <Progress value={droneStatus.battery} className="h-2" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Field Coverage</span>
                      <span className="font-medium">{droneStatus.coverage.toFixed(1)}%</span>
                    </div>
                    <Progress value={droneStatus.coverage} className="h-2" />
                  </div>

                  <div className="text-center p-2 bg-muted/30 rounded">
                    <div className="text-sm text-muted-foreground">Altitude</div>
                    <div className="font-bold">{droneStatus.altitude.toFixed(0)}m</div>
                  </div>

                  <div className="text-center p-2 bg-muted/30 rounded">
                    <div className="text-sm text-muted-foreground">Speed</div>
                    <div className="font-bold">{droneStatus.speed} km/h</div>
                  </div>
                </div>

                {droneStatus.isFlying && (
                  <Alert>
                    <CheckCircle className="h-4 w-4" />
                    <AlertDescription>
                      Drone is actively scanning field for crop health analysis and pest detection.
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Smart Irrigation System */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Droplets className="w-5 h-5 text-primary" />
                <span>Smart Irrigation Control</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <div className="text-sm text-muted-foreground">Zone 1</div>
                    <div className="font-bold text-green-600">Active</div>
                    <div className="text-xs">15 min left</div>
                  </div>
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <div className="text-sm text-muted-foreground">Zone 2</div>
                    <div className="font-bold text-gray-600">Scheduled</div>
                    <div className="text-xs">Next: 2:30 PM</div>
                  </div>
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <div className="text-sm text-muted-foreground">Zone 3</div>
                    <div className="font-bold text-blue-600">Standby</div>
                    <div className="text-xs">Manual mode</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Water Pressure</span>
                    <span className="font-medium">2.4 bar</span>
                  </div>
                  <Progress value={80} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Flow Rate</span>
                    <span className="font-medium">45 L/min</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>

                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    AI recommends increasing irrigation in Zone 2 based on soil moisture levels.
                  </AlertDescription>
                </Alert>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
