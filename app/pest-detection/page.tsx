"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Camera, CheckCircle, Upload, MapPin, Languages, Scan, AlertTriangle } from "lucide-react"

export default function PestDetectionPage() {
  const [scanning, setScanning] = useState(false)
  const [uploadingFile, setUploadingFile] = useState(false)
  const [viewingDetails, setViewingDetails] = useState<number | null>(null)
  const [language, setLanguage] = useState("en")
  
  useEffect(() => {
    const savedLanguage = localStorage.getItem("userLanguage") || "en"
    setLanguage(savedLanguage)
  }, [])
  
  // Multi-language content for rural India
  const content = {
    en: {
      title: "AI Crop Health Scanner",
      subtitle: "AI-powered identification and treatment recommendations",
      scanNew: "Scan New Image",
      upload: "Upload Image for Analysis",
      uploadDesc: "Take a photo of affected plants for AI identification",
      drop: "Drop your image here",
      browse: "or click to browse files",
      chooseFile: "Choose File",
      quickStats: "Quick Stats",
      activeThreats: "Active Threats",
      scansWeek: "Scans This Week",
      accuracy: "Detection Accuracy",
      detections: "Recent Detections",
      treatments: "Treatment Guide",
      prevention: "Prevention Tips",
      recommended: "Recommended Treatment:",
      viewDetails: "View Details",
      effectiveness: "effective",
      cost: "Cost",
      learnMore: "Learn More"
    },
    hi: {
      title: "AI फसल स्वास्थ्य स्कैनर",
      subtitle: "AI-संचालित पहचान और उपचार सिफारिशें",
      scanNew: "नई तस्वीर स्कैन करें",
      upload: "विश्लेषण के लिए तस्वीर अपलोड करें",
      uploadDesc: "प्रभावित पौधों की तस्वीर लें AI पहचान के लिए",
      drop: "अपनी तस्वीर यहाँ छोड़ें",
      browse: "या फाइल चुनने के लिए क्लिक करें",
      chooseFile: "फाइल चुनें",
      quickStats: "त्वरित आंकड़े",
      activeThreats: "सक्रिय खतरे",
      scansWeek: "इस सप्ताह स्कैन",
      accuracy: "पहचान सटीकता",
      detections: "हाल की खोजें",
      treatments: "उपचार गाइड",
      prevention: "रोकथाम सुझाव",
      recommended: "सुझाया गया उपचार:",
      viewDetails: "विवरण देखें",
      effectiveness: "प्रभावी",
      cost: "लागत",
      learnMore: "और जानें"
    },
    mr: {
      title: "AI पीक आरोग्य स्कॅनर",
      subtitle: "AI-चालित ओळख आणि उपचार शिफारसी",
      scanNew: "नवीन प्रतिमा स्कॅन करा",
      upload: "विश्लेषणासाठी प्रतिमा अपलोड करा",
      uploadDesc: "AI ओळखीसाठी बाधित झाडांचा फोटो घ्या",
      drop: "तुमची प्रतिमा येथे सोडा",
      browse: "किंवा फाइल निवडण्यासाठी क्लिक करा",
      chooseFile: "फाइल निवडा",
      quickStats: "जलद आकडेवारी",
      activeThreats: "सक्रिय धोके",
      scansWeek: "या आठवड्यात स्कॅन",
      accuracy: "ओळख अचूकता",
      detections: "अलीकडील शोध",
      treatments: "उपचार मार्गदर्शक",
      prevention: "प्रतिबंध टिप्स",
      recommended: "शिफारस केलेला उपचार:",
      viewDetails: "तपशील पहा",
      effectiveness: "प्रभावी",
      cost: "खर्च",
      learnMore: "अधिक जाणून घ्या"
    }
  }
  
  const t = content[language as keyof typeof content] || content.en

  // India-specific pest detections with regional names
  const detections = [
    {
      id: 1,
      pest: language === "hi" ? "माहू (Aphids)" : language === "mr" ? "माशी (Aphids)" : "Aphids (माहू)",
      confidence: 94,
      location: language === "hi" ? "खेत A - भाग 2" : language === "mr" ? "शेत A - विभाग 2" : "Field A - Section 2",
      severity: "moderate",
      detectedAt: language === "hi" ? "2 घंटे पहले" : language === "mr" ? "2 तास आधी" : "2 hours ago",
      image: "/aphids-on-plant-leaves.jpg",
      treatment: language === "hi" ? "नीम का तेल स्प्रे करें" : language === "mr" ? "कडुनिंबाचे तेल फवारा" : "Apply neem oil spray",
    },
    {
      id: 2,
      pest: language === "hi" ? "पत्ती झुलसा (Leaf Blight)" : language === "mr" ? "पानांचा रोग (Leaf Blight)" : "Leaf Blight (पत्ती झुलसा)",
      confidence: 87,
      location: language === "hi" ? "खेत B - भाग 1" : language === "mr" ? "शेत B - विभाग 1" : "Field B - Section 1",
      severity: "high",
      detectedAt: language === "hi" ? "4 घंटे पहले" : language === "mr" ? "4 तास आधी" : "4 hours ago",
      image: "/plant-disease-leaf-blight.jpg",
      treatment: language === "hi" ? "प्रभावित पत्ते हटाएं, फफूंदनाशक डालें" : language === "mr" ? "बाधित पाने काढा, बुरशीनाशक द्या" : "Remove affected leaves, apply fungicide",
    },
    {
      id: 3,
      pest: language === "hi" ? "इल्ली (Caterpillars)" : language === "mr" ? "अळी (Caterpillars)" : "Caterpillars (इल्ली)",
      confidence: 91,
      location: language === "hi" ? "ग्रीनहाउस 1" : language === "mr" ? "हरितगृह 1" : "Greenhouse 1",
      severity: "low",
      detectedAt: language === "hi" ? "1 दिन पहले" : language === "mr" ? "1 दिवस आधी" : "1 day ago",
      image: "/caterpillars-on-crop-plants.jpg",
      treatment: language === "hi" ? "हाथ से हटाना या BT स्प्रे" : language === "mr" ? "हाताने काढणे किंवा BT फवारणी" : "Manual removal or BT spray",
    },
  ]

  // India-specific organic treatments
  const treatments = [
    {
      pest: language === "hi" ? "माहू" : language === "mr" ? "माशी" : "Aphids",
      method: language === "hi" ? "जैविक नियंत्रण" : language === "mr" ? "जैविक नियंत्रण" : "Biological Control",
      description: language === "hi" ? "लेडीबग या लेसविंग छोड़ें" : language === "mr" ? "लेडीबग किंवा लेसविंग सोडा" : "Release ladybugs or lacewings",
      effectiveness: "85%",
      cost: language === "hi" ? "कम" : language === "mr" ? "कमी" : "Low",
    },
    {
      pest: language === "hi" ? "माहू" : language === "mr" ? "माशी" : "Aphids",
      method: language === "hi" ? "नीम तेल स्प्रे" : language === "mr" ? "कडुनिंब तेल फवारणी" : "Neem Oil Spray",
      description: language === "hi" ? "जैविक कीटनाशक का प्रयोग" : language === "mr" ? "सेंद्रिय कीटकनाशक वापर" : "Organic insecticide application",
      effectiveness: "78%",
      cost: language === "hi" ? "कम" : language === "mr" ? "कमी" : "Low",
    },
    {
      pest: language === "hi" ? "पत्ती झुलसा" : language === "mr" ? "पानांचा रोग" : "Leaf Blight",
      method: language === "hi" ? "तांबा फफूंदनाशक" : language === "mr" ? "तांबे बुरशीनाशक" : "Copper Fungicide",
      description: language === "hi" ? "रोकथाम फफूंदनाशक उपचार" : language === "mr" ? "प्रतिबंधात्मक बुरशीनाशक उपचार" : "Preventive fungicide treatment",
      effectiveness: "92%",
      cost: language === "hi" ? "मध्यम" : language === "mr" ? "मध्यम" : "Medium",
    },
  ]

  const handleScanNew = () => {
    setScanning(true)
    setTimeout(() => {
      setScanning(false)
      const messages = {
        en: "Camera opened for pest scanning!",
        hi: "कीट स्कैनिंग के लिए कैमरा खोला गया!",
        mr: "कीटक स्कॅनिंगसाठी कॅमेरा उघडला!"
      }
      alert(messages[language as keyof typeof messages] || messages.en)
    }, 1000)
  }

  const handleFileUpload = () => {
    setUploadingFile(true)
    setTimeout(() => {
      setUploadingFile(false)
      const messages = {
        en: "Image uploaded and analyzed successfully!",
        hi: "तस्वीर अपलोड और विश्लेषित सफलतापूर्वक!",
        mr: "प्रतिमा अपलोड आणि यशस्वीरित्या विश्लेषित!"
      }
      alert(messages[language as keyof typeof messages] || messages.en)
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
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-green-50/30 dark:to-green-950/30">
      <div className="container mx-auto p-6 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center space-x-2">
              <span className="text-4xl">🔬</span>
              <span>{t.title}</span>
            </h1>
            <p className="text-muted-foreground">{t.subtitle}</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Languages className="h-4 w-4 text-muted-foreground" />
              <Select value={language} onValueChange={(value) => {
                setLanguage(value)
                localStorage.setItem("userLanguage", value)
              }}>
                <SelectTrigger className="w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">🇺🇸 English</SelectItem>
                  <SelectItem value="hi">🇮🇳 हिंदी</SelectItem>
                  <SelectItem value="mr">🇮🇳 मराठी</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={handleScanNew} disabled={scanning} className="bg-green-600 hover:bg-green-700">
              <Camera className="w-4 h-4 mr-2" />
              {scanning ? (language === "hi" ? "कैमरा खोल रहे हैं..." : language === "mr" ? "कॅमेरा उघडत आहे..." : "Opening Camera...") : t.scanNew}
            </Button>
          </div>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-2 border-green-200 dark:border-green-800">
          <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
            <CardTitle className="flex items-center space-x-2">
              <Upload className="h-5 w-5 text-green-600" />
              <span>{t.upload}</span>
            </CardTitle>
            <CardDescription>{t.uploadDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-green-300 dark:border-green-600 rounded-lg p-8 text-center bg-green-50/50 dark:bg-green-950/50">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 bg-green-100 dark:bg-green-800 rounded-full">
                  <Upload className="w-8 h-8 text-green-600" />
                </div>
              </div>
              <p className="text-lg font-medium text-foreground mb-2">{t.drop}</p>
              <p className="text-muted-foreground mb-4">{t.browse}</p>
              <Button onClick={handleFileUpload} disabled={uploadingFile} className="bg-green-600 hover:bg-green-700">
                <Scan className="w-4 h-4 mr-2" />
                {uploadingFile ? (language === "hi" ? "विश्लेषण कर रहे हैं..." : language === "mr" ? "विश्लेषण करत आहे..." : "Analyzing...") : t.chooseFile}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              <span>{t.quickStats}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{t.activeThreats}</span>
              <Badge variant="destructive">3</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{t.scansWeek}</span>
              <span className="font-medium">24</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{t.accuracy}</span>
              <span className="font-medium text-green-600">91%</span>
            </div>
          </CardContent>
        </Card>
      </div>

        <Tabs defaultValue="detections" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="detections">{t.detections}</TabsTrigger>
            <TabsTrigger value="treatments">{t.treatments}</TabsTrigger>
            <TabsTrigger value="prevention">{t.prevention}</TabsTrigger>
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
                  <div className="bg-green-50 dark:bg-green-950 p-3 rounded-lg border border-green-200 dark:border-green-800">
                    <p className="text-sm font-medium text-green-900 dark:text-green-100">{t.recommended}</p>
                    <p className="text-sm text-green-800 dark:text-green-200">{detection.treatment}</p>
                  </div>
                  <Button
                    className="w-full"
                    size="sm"
                    onClick={() => handleViewDetails(detection.id)}
                    disabled={viewingDetails === detection.id}
                  >
                    {viewingDetails === detection.id ? (language === "hi" ? "लोड हो रहा है..." : language === "mr" ? "लोड करत आहे..." : "Loading...") : t.viewDetails}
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
    </div>
  )
}
