import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Leaf, TrendingUp, TrendingDown, Minus } from "lucide-react"

export function CropHealthOverview() {
  const crops = [
    {
      name: "Tomatoes",
      health: 85,
      status: "Excellent",
      trend: "up",
      area: "2.5 acres",
      stage: "Flowering",
    },
    {
      name: "Corn",
      health: 72,
      status: "Good",
      trend: "down",
      area: "5.0 acres",
      stage: "Vegetative",
    },
    {
      name: "Wheat",
      health: 90,
      status: "Excellent",
      trend: "up",
      area: "3.2 acres",
      stage: "Grain Filling",
    },
    {
      name: "Soybeans",
      health: 68,
      status: "Fair",
      trend: "stable",
      area: "1.8 acres",
      stage: "Pod Development",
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

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Leaf className="w-5 h-5 text-primary" />
          <span>Crop Health Overview</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {crops.map((crop, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <h4 className="font-medium">{crop.name}</h4>
                  <Badge className={getStatusBadge(crop.status)}>{crop.status}</Badge>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`font-medium ${getHealthColor(crop.health)}`}>{crop.health}%</span>
                  {getTrendIcon(crop.trend)}
                </div>
              </div>

              <Progress value={crop.health} className="h-2" />

              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Area: {crop.area}</span>
                <span>Stage: {crop.stage}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
