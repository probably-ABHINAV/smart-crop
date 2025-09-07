import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Droplets, Clock, Play, Pause, Settings, Calendar, TrendingUp } from "lucide-react"

export default function IrrigationPage() {
  const zones = [
    {
      id: 1,
      name: "Field A - North",
      status: "active",
      duration: "45 min",
      progress: 68,
      nextScheduled: "Tomorrow 6:00 AM",
      soilMoisture: 45,
      cropType: "Tomatoes",
    },
    {
      id: 2,
      name: "Field A - South",
      status: "scheduled",
      duration: "30 min",
      progress: 0,
      nextScheduled: "Today 8:00 PM",
      soilMoisture: 62,
      cropType: "Lettuce",
    },
    {
      id: 3,
      name: "Field B - East",
      status: "idle",
      duration: "60 min",
      progress: 0,
      nextScheduled: "Tomorrow 7:00 AM",
      soilMoisture: 71,
      cropType: "Carrots",
    },
    {
      id: 4,
      name: "Greenhouse 1",
      status: "maintenance",
      duration: "20 min",
      progress: 0,
      nextScheduled: "Pending repair",
      soilMoisture: 38,
      cropType: "Herbs",
    },
  ]

  const schedules = [
    { time: "6:00 AM", zones: ["Field A - North", "Field B - East"], duration: "45 min" },
    { time: "12:00 PM", zones: ["Greenhouse 1"], duration: "20 min" },
    { time: "8:00 PM", zones: ["Field A - South"], duration: "30 min" },
  ]

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Irrigation Management</h1>
          <p className="text-gray-600 mt-2">Smart watering system for optimal crop health</p>
        </div>
        <Button>
          <Settings className="w-4 h-4 mr-2" />
          System Settings
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Droplets className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Water Usage Today</p>
                <p className="text-2xl font-bold">2,450L</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-50 rounded-lg">
                <Play className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Active Zones</p>
                <p className="text-2xl font-bold">1</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-50 rounded-lg">
                <Clock className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Next Schedule</p>
                <p className="text-2xl font-bold">8:00 PM</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-50 rounded-lg">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Efficiency</p>
                <p className="text-2xl font-bold">94%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="zones" className="space-y-4">
        <TabsList>
          <TabsTrigger value="zones">Irrigation Zones</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="analytics">Water Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="zones" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {zones.map((zone) => (
              <Card key={zone.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{zone.name}</CardTitle>
                    <Badge
                      variant={
                        zone.status === "active"
                          ? "default"
                          : zone.status === "scheduled"
                            ? "secondary"
                            : zone.status === "maintenance"
                              ? "destructive"
                              : "outline"
                      }
                    >
                      {zone.status}
                    </Badge>
                  </div>
                  <CardDescription>{zone.cropType}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {zone.status === "active" && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{zone.progress}%</span>
                      </div>
                      <Progress value={zone.progress} className="h-2" />
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Duration</p>
                      <p className="font-medium">{zone.duration}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Soil Moisture</p>
                      <p className="font-medium">{zone.soilMoisture}%</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">Next Scheduled</p>
                    <p className="font-medium">{zone.nextScheduled}</p>
                  </div>

                  <div className="flex gap-2">
                    {zone.status === "active" ? (
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        <Pause className="w-4 h-4 mr-2" />
                        Pause
                      </Button>
                    ) : zone.status !== "maintenance" ? (
                      <Button size="sm" className="flex-1">
                        <Play className="w-4 h-4 mr-2" />
                        Start Now
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent" disabled>
                        Under Maintenance
                      </Button>
                    )}
                    <Button size="sm" variant="outline">
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="schedule" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Daily Schedule</CardTitle>
              <CardDescription>Automated irrigation timing</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {schedules.map((schedule, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <Clock className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                        <p className="font-medium">{schedule.time}</p>
                      </div>
                      <div>
                        <p className="font-medium">{schedule.zones.join(", ")}</p>
                        <p className="text-sm text-gray-600">Duration: {schedule.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch />
                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                    </div>
                  </div>
                ))}
                <Button className="w-full bg-transparent" variant="outline">
                  <Calendar className="w-4 h-4 mr-2" />
                  Add New Schedule
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Water Usage Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-gray-500">
                  Water usage chart would be displayed here
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Efficiency Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Water Saved This Month</span>
                  <span className="font-medium text-green-600">+15%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">System Efficiency</span>
                  <span className="font-medium">94%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Cost Savings</span>
                  <span className="font-medium text-green-600">$245</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
