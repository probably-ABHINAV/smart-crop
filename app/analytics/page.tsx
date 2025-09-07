"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Droplets,
  Thermometer,
  Calendar,
  BarChart3,
  PieChart,
  Languages,
  Leaf,
  Users,
  Target
} from "lucide-react"

export default function AnalyticsPage() {
  const [language, setLanguage] = useState("en")
  
  useEffect(() => {
    const savedLanguage = localStorage.getItem("userLanguage") || "en"
    setLanguage(savedLanguage)
  }, [])
  
  // Multi-language content for rural India
  const content = {
    en: {
      title: "Farm Analytics Dashboard",
      subtitle: "Track performance and optimize your farming operations",
      metrics: {
        revenue: "Total Revenue",
        yield: "Crop Yield", 
        water: "Water Usage",
        temp: "Avg Temperature"
      },
      crops: {
        title: "Crop Performance",
        subtitle: "Yield and revenue by crop type",
        yield: "Yield",
        revenue: "Revenue"
      },
      trends: {
        title: "Monthly Trends",
        subtitle: "Key metrics over the past 6 months",
        growth: "Revenue Growth",
        improvement: "Yield Improvement", 
        reduction: "Cost Reduction",
        efficiency: "Water Efficiency",
        summary: "Performance Summary",
        summaryText: "Your farm is performing 18% above regional averages with excellent water efficiency and crop yields."
      },
      planning: {
        title: "Seasonal Planning",
        subtitle: "Upcoming activities and recommendations",
        next30: "Next 30 Days",
        harvest: "Harvest Season",
        optimization: "Optimization"
      }
    },
    hi: {
      title: "खेत विश्लेषण डैशबोर्ड",
      subtitle: "अपने खेती कामकाज की कार्यप्रणाली को ट्रैक करें और सुधारें",
      metrics: {
        revenue: "कुल आय",
        yield: "फसल उत्पादन",
        water: "पानी का उपयोग",
        temp: "औसत तापमान"
      },
      crops: {
        title: "फसल प्रदर्शन",
        subtitle: "फसल प्रकार के आधार पर उत्पादन और आय",
        yield: "उत्पादन",
        revenue: "आय"
      },
      trends: {
        title: "मासिक रुझान",
        subtitle: "पिछले 6 महीनों में मुख्य मेट्रिक्स",
        growth: "आय में वृद्धि",
        improvement: "उत्पादन में सुधार",
        reduction: "लागत में कमी",
        efficiency: "पानी की दक्षता",
        summary: "प्रदर्शन सारांश",
        summaryText: "आपका खेत क्षेत्रीय औसत से 18% बेहतर प्रदर्शन कर रहा है और पानी की दक्षता व फसल उत्पादन उत्कृष्ट है।"
      },
      planning: {
        title: "मौसमी योजना",
        subtitle: "आगामी गतिविधियां और सिफारिशें",
        next30: "अगले 30 दिन",
        harvest: "कटाई का समय",
        optimization: "अनुकूलन"
      }
    },
    mr: {
      title: "शेत विश्लेषण डॅशबोर्ड",
      subtitle: "तुमच्या शेती कामाची कामगिरी ट्रॅक करा आणि सुधारा",
      metrics: {
        revenue: "एकूण उत्पन्न",
        yield: "पिक उत्पादन",
        water: "पाण्याचा वापर",
        temp: "सरासरी तापमान"
      },
      crops: {
        title: "पिकाची कामगिरी",
        subtitle: "पिक प्रकारानुसार उत्पादन आणि उत्पन्न",
        yield: "उत्पादन",
        revenue: "उत्पन्न"
      },
      trends: {
        title: "मासिक ट्रेंड",
        subtitle: "गेल्या 6 महिन्यातील मुख्य मेट्रिक्स",
        growth: "उत्पन्न वाढ",
        improvement: "उत्पादन सुधारणा",
        reduction: "खर्च कमी",
        efficiency: "पाणी कार्यक्षमता",
        summary: "कामगिरी सारांश",
        summaryText: "तुमचे शेत प्रादेशिक सरासरीपेक्षा 18% चांगली कामगिरी करत आहे आणि पाणी कार्यक्षमता व पिक उत्पादन उत्कृष्ट आहे."
      },
      planning: {
        title: "हंगामी योजना",
        subtitle: "येणा-या उपक्रम आणि शिफारसी",
        next30: "पुढील 30 दिवस",
        harvest: "कापणीचा हंगाम",
        optimization: "अनुकूलन"
      }
    }
  }
  
  const t = content[language as keyof typeof content] || content.en
  
  // India-specific metrics with INR currency
  const metrics = [
    {
      title: t.metrics.revenue,
      value: "₹4,52,300",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      title: t.metrics.yield,
      value: "234 किंटल",
      change: "+8.2%",
      trend: "up",
      icon: BarChart3,
      color: "text-blue-600",
    },
    {
      title: t.metrics.water,
      value: "1,250 ली/एकड़",
      change: "-5.3%",
      trend: "down",
      icon: Droplets,
      color: "text-cyan-600",
    },
    {
      title: t.metrics.temp,
      value: "32°C",
      change: "+2.1°C",
      trend: "up",
      icon: Thermometer,
      color: "text-orange-600",
    },
  ]

  // India-specific crops with Hindi names
  const cropPerformance = [
    { 
      crop: language === "hi" ? "धान (Rice)" : language === "mr" ? "भात (Rice)" : "Rice (धान)", 
      yield: "45 किंटल/हेक्टेयर", 
      revenue: "₹1,85,000", 
      efficiency: 92 
    },
    { 
      crop: language === "hi" ? "गेहूं (Wheat)" : language === "mr" ? "गहू (Wheat)" : "Wheat (गेहूं)", 
      yield: "32 किंटल/हेक्टेयर", 
      revenue: "₹1,52,000", 
      efficiency: 88 
    },
    { 
      crop: language === "hi" ? "कपास (Cotton)" : language === "mr" ? "कापूस (Cotton)" : "Cotton (कपास)", 
      yield: "18 किंटल/हेक्टेयर", 
      revenue: "₹1,15,300", 
      efficiency: 95 
    },
    { 
      crop: language === "hi" ? "आलू (Potato)" : language === "mr" ? "बटाटा (Potato)" : "Potato (आलू)", 
      yield: "250 किंटल/हेक्टेयर", 
      revenue: "₹98,500", 
      efficiency: 87 
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-green-50/30 dark:to-green-950/30">
      <div className="container mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center space-x-2">
              <span className="text-4xl">📈</span>
              <span>{t.title}</span>
            </h1>
            <p className="text-muted-foreground">{t.subtitle}</p>
          </div>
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
        <Card className="border-2 border-green-200 dark:border-green-800">
          <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
            <CardTitle className="flex items-center space-x-2">
              <Leaf className="h-5 w-5 text-green-600" />
              <span>{t.crops.title}</span>
            </CardTitle>
            <CardDescription>{t.crops.subtitle}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {cropPerformance.map((crop, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-green-50 dark:hover:bg-green-950 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
                      <span className="text-lg">🌾</span>
                    </div>
                    <div>
                      <h4 className="font-medium">{crop.crop}</h4>
                      <p className="text-sm text-muted-foreground">{t.crops.yield}: {crop.yield}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-green-600">{crop.revenue}</p>
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: `${crop.efficiency}%` }}></div>
                      </div>
                      <span className="text-sm text-muted-foreground">{crop.efficiency}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              <span>{t.trends.title}</span>
            </CardTitle>
            <CardDescription>{t.trends.subtitle}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t.trends.growth}</span>
                <Badge variant="outline" className="text-green-600 border-green-200">
                  +15.2%
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t.trends.improvement}</span>
                <Badge variant="outline" className="text-blue-600 border-blue-200">
                  +8.7%
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t.trends.reduction}</span>
                <Badge variant="outline" className="text-purple-600 border-purple-200">
                  -12.3%
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t.trends.efficiency}</span>
                <Badge variant="outline" className="text-cyan-600 border-cyan-200">
                  +22.1%
                </Badge>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <span className="font-medium text-green-800 dark:text-green-200">{t.trends.summary}</span>
              </div>
              <p className="text-sm text-green-700 dark:text-green-300 mt-2">
                {t.trends.summaryText}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-purple-600" />
              <span>{t.planning.title}</span>
            </CardTitle>
            <CardDescription>{t.planning.subtitle}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="h-4 w-4 text-blue-500" />
                  <span className="font-medium">{t.planning.next30}</span>
                </div>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li className="flex items-center space-x-2">
                    <span>🌾</span>
                    <span>
                      {language === "hi" ? "धान में खाद (उत्तरी खेत)" : 
                       language === "mr" ? "भातात खत (उत्तर शेत)" : 
                       "Rice fertilization (North Field)"}
                    </span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span>🍅</span>
                    <span>
                      {language === "hi" ? "टमाटर की कटाई-छांटाई (दक्षिणी खेत)" : 
                       language === "mr" ? "टोमॅटो कापणी (दक्षिण शेत)" : 
                       "Tomato pruning (South Field)"}
                    </span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span>🧪</span>
                    <span>
                      {language === "hi" ? "मिट्टी जांच (सभी खेत)" : 
                       language === "mr" ? "माती चाचणी (सर्व शेत)" : 
                       "Soil testing (All fields)"}
                    </span>
                  </li>
                </ul>
              </div>
              <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
                <div className="flex items-center gap-2 mb-3">
                  <PieChart className="h-4 w-4 text-green-500" />
                  <span className="font-medium">{t.planning.harvest}</span>
                </div>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li className="flex items-center space-x-2">
                    <span>🌾</span>
                    <span>
                      {language === "hi" ? "गेहूं की कटाई (20 जुलाई)" : 
                       language === "mr" ? "गहूची कापणी (20 जुलै)" : 
                       "Wheat harvest (July 20)"}
                    </span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span>🌾</span>
                    <span>
                      {language === "hi" ? "धान की कटाई (30 अगस्त)" : 
                       language === "mr" ? "भाताची कापणी (30 ऑगस्ट)" : 
                       "Rice harvest (Aug 30)"}
                    </span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span>🦅</span>
                    <span>
                      {language === "hi" ? "कपास की कटाई (15 सितंबर)" : 
                       language === "mr" ? "कापूसाची कापणी (15 सप्टेंबर)" : 
                       "Cotton harvest (Sep 15)"}
                    </span>
                  </li>
                </ul>
              </div>
              <div className="p-4 border rounded-lg bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="h-4 w-4 text-purple-500" />
                  <span className="font-medium">{t.planning.optimization}</span>
                </div>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li className="flex items-center space-x-2">
                    <span>💧</span>
                    <span>
                      {language === "hi" ? "पानी का उपयोग 8% कम करें" : 
                       language === "mr" ? "पाण्याचा वापर 8% कमी करा" : 
                       "Reduce water usage by 8%"}
                    </span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span>🌱</span>
                    <span>
                      {language === "hi" ? "धान की घनता बढ़ाएं" : 
                       language === "mr" ? "भाताची घनता वाढवा" : 
                       "Increase rice density"}
                    </span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span>🔄</span>
                    <span>
                      {language === "hi" ? "फसल चक्र पर विचार करें" : 
                       language === "mr" ? "पिक फेरबदलाचा विचार करा" : 
                       "Consider crop rotation"}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
