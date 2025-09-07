"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, MapPin, Droplets, Thermometer, Sprout, Calendar, TrendingUp } from "lucide-react"

export default function FarmsPage() {
  const [selectedFarm, setSelectedFarm] = useState<number | null>(null)
  const [showAddField, setShowAddField] = useState(false)
  const [showDetails, setShowDetails] = useState<number | null>(null)

  const farms = [
    {
      id: 1,
      name: "North Field",
      size: "25 acres",
      location: "North Valley, CA",
      crop: "Corn",
      plantedDate: "2024-03-15",
      expectedHarvest: "2024-09-15",
      soilMoisture: 68,
      temperature: 72,
      status: "Healthy",
      statusColor: "bg-green-500",
      progress: 65,
      alerts: 0,
    },
    {
      id: 2,
      name: "South Field",
      size: "18 acres",
      location: "South Valley, CA",
      crop: "Tomatoes",
      plantedDate: "2024-04-01",
      expectedHarvest: "2024-08-30",
      soilMoisture: 45,
      temperature: 75,
      status: "Needs Water",
      statusColor: "bg-amber-500",
      progress: 45,
      alerts: 2,
    },
    {
      id: 3,
      name: "East Field",
      size: "32 acres",
      location: "East Valley, CA",
      crop: "Wheat",
      plantedDate: "2024-02-20",
      expectedHarvest: "2024-07-20",
      soilMoisture: 72,
      temperature: 68,
      status: "Excellent",
      statusColor: "bg-green-600",
      progress: 85,
      alerts: 0,
    },
  ]

  const handleAddNewField = () => {
    setShowAddField(true)
    // Simulate adding new field
    setTimeout(() => {
      setShowAddField(false)
      alert("New field added successfully!")
    }, 1000)
  }

  const handleViewDetails = (farmId: number) => {
    setShowDetails(farmId)
    setTimeout(() => {
      setShowDetails(null)
      alert(`Viewing detailed analytics for ${farms.find((f) => f.id === farmId)?.name}`)
    }, 500)
  }

  const handleManageField = (farmId: number) => {
    setSelectedFarm(farmId)
    setTimeout(() => {
      setSelectedFarm(null)
      alert(`Opening field management for ${farms.find((f) => f.id === farmId)?.name}`)
    }, 500)
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Farm Management</h1>
          <p className="text-gray-600 mt-2">Monitor and manage all your fields in one place</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90" onClick={handleAddNewField} disabled={showAddField}>
          <Plus className="h-4 w-4 mr-2" />
          {showAddField ? "Adding..." : "Add New Field"}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {farms.map((farm) => (
          <Card key={farm.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">{farm.name}</CardTitle>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${farm.statusColor}`}></div>
                  {farm.alerts > 0 && (
                    <Badge variant="destructive" className="text-xs">
                      {farm.alerts} alerts
                    </Badge>
                  )}
                </div>
              </div>
              <CardDescription className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {farm.location} • {farm.size}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sprout className="h-4 w-4 text-green-600" />
                  <span className="font-medium">{farm.crop}</span>
                </div>
                <Badge variant="outline">{farm.status}</Badge>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Growth Progress</span>
                  <span className="font-medium">{farm.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${farm.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-blue-500" />
                  <div>
                    <p className="text-gray-600">Soil Moisture</p>
                    <p className="font-medium">{farm.soilMoisture}%</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Thermometer className="h-4 w-4 text-orange-500" />
                  <div>
                    <p className="text-gray-600">Temperature</p>
                    <p className="font-medium">{farm.temperature}°F</p>
                  </div>
                </div>
              </div>

              <div className="text-sm space-y-1">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Planted: {new Date(farm.plantedDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Harvest: {new Date(farm.expectedHarvest).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-transparent"
                  onClick={() => handleViewDetails(farm.id)}
                  disabled={showDetails === farm.id}
                >
                  {showDetails === farm.id ? "Loading..." : "View Details"}
                </Button>
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={() => handleManageField(farm.id)}
                  disabled={selectedFarm === farm.id}
                >
                  {selectedFarm === farm.id ? "Opening..." : "Manage Field"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Farm Overview</CardTitle>
          <CardDescription>Summary of all your farming operations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">75 acres</div>
              <div className="text-sm text-gray-600">Total Farm Area</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">3</div>
              <div className="text-sm text-gray-600">Active Fields</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-600">2</div>
              <div className="text-sm text-gray-600">Pending Alerts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">65%</div>
              <div className="text-sm text-gray-600">Avg. Progress</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
