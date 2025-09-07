"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Camera, CheckCircle, Upload, MapPin } from "lucide-react"

export default function PestDetectionPage() {
  const [scanning, setScanning] = useState(false)
  const [uploadingFile, setUploadingFile] = useState(false)
  const [viewingDetails, setViewingDetails] = useState<number | null>(null)

  const detections = [
    {
      id: 1,
      pest: "Aphids",
      confidence: 94,
      location: "Field A - Section 2",
      severity: "moderate",
      detectedAt: "2 hours ago",
      image: "/aphids-on-plant-leaves.jpg",
      treatment: "Apply neem oil spray",
    },
    {
      id: 2,
      pest: "Leaf Blight",
      confidence: 87,
      location: "Field B - Section 1",
      severity: "high",
      detectedAt: "4 hours ago",
      image: "/plant-disease-leaf-blight.jpg",
      treatment: "Remove affected leaves, apply fungicide",
    },
    {
      id: 3,
      pest: "Caterpillars",
      confidence: 91,
      location: "Greenhouse 1",
      severity: "low",
      detectedAt: "1 day ago",
      image: "/caterpillars-on-crop-plants.jpg",
      treatment: "Manual removal or BT spray",
    },
  ]

  const treatments = [
    {
      pest: "Aphids",
      method: "Biological Control",
      description: "Release ladybugs or lacewings",
      effectiveness: "85%",
      cost: "Low",
    },
    {
      pest: "Aphids",
      method: "Neem Oil Spray",
      description: "Organic insecticide application",
      effectiveness: "78%",
      cost: "Low",
    },
    {
      pest: "Leaf Blight",
      method: "Copper Fungicide",
      description: "Preventive fungicide treatment",
      effectiveness: "92%",
      cost: "Medium",
    },
  ]

  const handleScanNew = () => {
    setScanning(true)
    setTimeout(() => {
      setScanning(false)
      alert("Camera opened for pest scanning!")
    }, 1000)
  }

  const handleFileUpload = () => {
    setUploadingFile(true)
    setTimeout(() => {
      setUploadingFile(false)
      alert("Image uploaded and analyzed successfully!")
    }, 2000)
  }

  const handleViewDetails = (detectionId: number) => {
    setViewingDetails(detectionId)
    setTimeout(() => {
      setViewingDetails(null)
      alert(`Viewing detailed analysis for detection ${detectionId}`)
    }, 500)
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Pest & Disease Detection</h1>
          <p className="text-gray-600 mt-2">AI-powered identification and treatment recommendations</p>
        </div>
        <Button onClick={handleScanNew} disabled={scanning}>
          <Camera className="w-4 h-4 mr-2" />
          {scanning ? "Opening Camera..." : "Scan New Image"}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Upload Image for Analysis</CardTitle>
            <CardDescription>Take a photo of affected plants for AI identification</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-lg font-medium text-gray-900 mb-2">Drop your image here</p>
              <p className="text-gray-600 mb-4">or click to browse files</p>
              <Button onClick={handleFileUpload} disabled={uploadingFile}>
                {uploadingFile ? "Analyzing..." : "Choose File"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Active Threats</span>
              <Badge variant="destructive">3</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Scans This Week</span>
              <span className="font-medium">24</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Detection Accuracy</span>
              <span className="font-medium text-green-600">91%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="detections" className="space-y-4">
        <TabsList>
          <TabsTrigger value="detections">Recent Detections</TabsTrigger>
          <TabsTrigger value="treatments">Treatment Guide</TabsTrigger>
          <TabsTrigger value="prevention">Prevention Tips</TabsTrigger>
        </TabsList>

        <TabsContent value="detections" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {detections.map((detection) => (
              <Card key={detection.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge
                      variant={
                        detection.severity === "high"
                          ? "destructive"
                          : detection.severity === "moderate"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {detection.severity}
                    </Badge>
                    <span className="text-sm text-gray-500">{detection.detectedAt}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <img
                    src={detection.image || "/placeholder.svg"}
                    alt={detection.pest}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="font-semibold text-lg">{detection.pest}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      {detection.location}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Confidence: {detection.confidence}%</p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-sm font-medium text-blue-900">Recommended Treatment:</p>
                    <p className="text-sm text-blue-800">{detection.treatment}</p>
                  </div>
                  <Button
                    className="w-full"
                    size="sm"
                    onClick={() => handleViewDetails(detection.id)}
                    disabled={viewingDetails === detection.id}
                  >
                    {viewingDetails === detection.id ? "Loading..." : "View Details"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="treatments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Treatment Recommendations</CardTitle>
              <CardDescription>Effective solutions for common pests and diseases</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {treatments.map((treatment, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">
                        {treatment.pest} - {treatment.method}
                      </h4>
                      <Badge variant="outline">{treatment.effectiveness} effective</Badge>
                    </div>
                    <p className="text-gray-600 mb-2">{treatment.description}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-500">Cost: {treatment.cost}</span>
                      <Button size="sm" variant="outline">
                        Learn More
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="prevention" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Preventive Measures</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium">Crop Rotation</p>
                    <p className="text-sm text-gray-600">Rotate crops annually to break pest cycles</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium">Companion Planting</p>
                    <p className="text-sm text-gray-600">Plant pest-repelling crops nearby</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium">Regular Monitoring</p>
                    <p className="text-sm text-gray-600">Weekly field inspections for early detection</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Seasonal Calendar</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="border-l-4 border-green-500 pl-3">
                    <p className="font-medium">Spring</p>
                    <p className="text-sm text-gray-600">Apply preventive treatments, monitor for aphids</p>
                  </div>
                  <div className="border-l-4 border-yellow-500 pl-3">
                    <p className="font-medium">Summer</p>
                    <p className="text-sm text-gray-600">Watch for heat stress, increase watering</p>
                  </div>
                  <div className="border-l-4 border-orange-500 pl-3">
                    <p className="font-medium">Fall</p>
                    <p className="text-sm text-gray-600">Harvest timing, post-harvest cleanup</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
