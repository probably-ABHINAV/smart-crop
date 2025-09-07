import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Droplets,
  Thermometer,
  Calendar,
  BarChart3,
  PieChart,
} from "lucide-react"

export default function AnalyticsPage() {
  const metrics = [
    {
      title: "Total Revenue",
      value: "$45,230",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      title: "Crop Yield",
      value: "2,340 tons",
      change: "+8.2%",
      trend: "up",
      icon: BarChart3,
      color: "text-blue-600",
    },
    {
      title: "Water Usage",
      value: "1,250 gal/acre",
      change: "-5.3%",
      trend: "down",
      icon: Droplets,
      color: "text-cyan-600",
    },
    {
      title: "Avg Temperature",
      value: "72°F",
      change: "+2.1°F",
      trend: "up",
      icon: Thermometer,
      color: "text-orange-600",
    },
  ]

  const cropPerformance = [
    { crop: "Corn", yield: "145 bu/acre", revenue: "$18,500", efficiency: 92 },
    { crop: "Tomatoes", yield: "28 tons/acre", revenue: "$15,200", efficiency: 88 },
    { crop: "Wheat", yield: "65 bu/acre", revenue: "$11,530", efficiency: 95 },
  ]

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
        <p className="text-gray-600 mt-2">Track performance and optimize your farming operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                    <p className="text-2xl font-bold">{metric.value}</p>
                  </div>
                  <Icon className={`h-8 w-8 ${metric.color}`} />
                </div>
                <div className="flex items-center mt-4">
                  {metric.trend === "up" ? (
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={`text-sm font-medium ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                    {metric.change}
                  </span>
                  <span className="text-sm text-gray-600 ml-1">from last month</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Crop Performance</CardTitle>
            <CardDescription>Yield and revenue by crop type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {cropPerformance.map((crop, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{crop.crop}</h4>
                    <p className="text-sm text-gray-600">Yield: {crop.yield}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-green-600">{crop.revenue}</p>
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${crop.efficiency}%` }}></div>
                      </div>
                      <span className="text-sm text-gray-600">{crop.efficiency}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Trends</CardTitle>
            <CardDescription>Key metrics over the past 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Revenue Growth</span>
                <Badge variant="outline" className="text-green-600">
                  +15.2%
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Yield Improvement</span>
                <Badge variant="outline" className="text-blue-600">
                  +8.7%
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Cost Reduction</span>
                <Badge variant="outline" className="text-purple-600">
                  -12.3%
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Water Efficiency</span>
                <Badge variant="outline" className="text-cyan-600">
                  +22.1%
                </Badge>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <span className="font-medium text-green-800">Performance Summary</span>
              </div>
              <p className="text-sm text-green-700 mt-2">
                Your farm is performing 18% above regional averages with excellent water efficiency and crop yields.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Seasonal Planning</CardTitle>
          <CardDescription>Upcoming activities and recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="h-4 w-4 text-blue-500" />
                <span className="font-medium">Next 30 Days</span>
              </div>
              <ul className="text-sm space-y-1 text-gray-600">
                <li>• Corn fertilization (North Field)</li>
                <li>• Tomato pruning (South Field)</li>
                <li>• Soil testing (All fields)</li>
              </ul>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <PieChart className="h-4 w-4 text-green-500" />
                <span className="font-medium">Harvest Season</span>
              </div>
              <ul className="text-sm space-y-1 text-gray-600">
                <li>• Wheat harvest (July 20)</li>
                <li>• Tomato harvest (Aug 30)</li>
                <li>• Corn harvest (Sep 15)</li>
              </ul>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="h-4 w-4 text-purple-500" />
                <span className="font-medium">Optimization</span>
              </div>
              <ul className="text-sm space-y-1 text-gray-600">
                <li>• Reduce water usage by 8%</li>
                <li>• Increase corn density</li>
                <li>• Consider crop rotation</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
