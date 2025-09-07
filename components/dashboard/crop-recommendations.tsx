"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Sprout, AlertTriangle, CheckCircle, Clock, RefreshCw, TrendingUp, Droplets, Thermometer } from "lucide-react"
import {
  fetchCropRecommendations,
  type CropRecommendation,
  getRiskColor,
  getProfitabilityColor,
  getDifficultyColor,
} from "@/lib/recommendation-service"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from "recharts"

export function CropRecommendations() {
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [confidence, setConfidence] = useState(0)
  const [activeTab, setActiveTab] = useState("recommendations")
  
  // Mock AI prediction data
  const aiPredictions = {
    yieldForecast: [
      { month: "Jun", predicted: 85, actual: 82, confidence: 95 },
      { month: "Jul", predicted: 92, actual: 90, confidence: 93 },
      { month: "Aug", predicted: 98, actual: null, confidence: 89 },
      { month: "Sep", predicted: 105, actual: null, confidence: 87 },
      { month: "Oct", predicted: 102, actual: null, confidence: 85 }
    ],
    marketPrices: [
      { crop: "Tomatoes", current: 245, predicted: 268, change: "+9.4%" },
      { crop: "Corn", current: 180, predicted: 172, change: "-4.4%" },
      { crop: "Wheat", current: 220, predicted: 235, change: "+6.8%" },
      { crop: "Soybeans", current: 195, predicted: 210, change: "+7.7%" }
    ],
    weatherImpact: [
      { factor: "Temperature", impact: "Positive", score: 85, description: "Optimal growing conditions" },
      { factor: "Rainfall", impact: "Moderate", score: 65, description: "Slightly below average" },
      { factor: "Humidity", impact: "Positive", score: 78, description: "Good for crop development" },
      { factor: "Wind", impact: "Neutral", score: 50, description: "No significant impact" }
    ]
  }

  const loadRecommendations = async () => {
    try {
      setLoading(true)
      setError(null)

      // Mock farm profile - replace with actual user data
      const farmProfile = {
        farmLocation: { lat: 40.7128, lon: -74.006 },
        soilType: "loamy",
        farmSize: 10,
        currentCrops: ["corn", "wheat"],
        season: "spring",
      }

      const response = await fetchCropRecommendations(farmProfile)
      setRecommendations(response.recommendations)
      setConfidence(response.confidence * 100)
    } catch (err) {
      setError("Failed to load recommendations")
      console.error("Recommendations loading error:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadRecommendations()
  }, [])

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Sprout className="w-5 h-5 text-primary" />
            <span>AI Crop Recommendations</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-32">
            <RefreshCw className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Sprout className="w-5 h-5 text-primary" />
            <span>AI Crop Recommendations</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              {error}.{" "}
              <Button variant="link" className="p-0 h-auto" onClick={loadRecommendations}>
                Try again
              </Button>
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "Positive": return "text-green-600"
      case "Moderate": return "text-yellow-600"
      case "Negative": return "text-red-600"
      default: return "text-gray-600"
    }
  }

  return (
    <Card className="col-span-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Sprout className="w-5 h-5 text-primary" />
            <span>AI Agricultural Intelligence</span>
          </CardTitle>
          <div className="flex items-center space-x-2">
            <div className="text-sm text-muted-foreground">AI Confidence: {Math.round(confidence)}%</div>
            <Button variant="ghost" size="sm" onClick={loadRecommendations} disabled={loading}>
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </Button>
          </div>
        </div>
        <div className="mt-2">
          <Progress value={confidence} className="h-3" />
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="recommendations">Smart Recommendations</TabsTrigger>
            <TabsTrigger value="predictions">Yield Predictions</TabsTrigger>
            <TabsTrigger value="market">Market Intelligence</TabsTrigger>
            <TabsTrigger value="weather">Weather Impact</TabsTrigger>
          </TabsList>
          
          <TabsContent value="recommendations" className="space-y-4">
            <div className="space-y-4">
          {recommendations.map((rec) => (
            <div key={rec.id} className="border border-border rounded-lg p-4 space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold text-lg">{rec.crop}</h3>
                    <Badge variant="outline" className="text-xs">
                      {rec.confidence}% match
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{rec.reasoning}</p>
                </div>
                <div className="flex flex-col items-end space-y-1">
                  <Badge className={getRiskColor(rec.riskLevel)}>{rec.riskLevel} risk</Badge>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="text-center p-2 bg-muted/30 rounded">
                  <TrendingUp className={`w-4 h-4 mx-auto mb-1 ${getProfitabilityColor(rec.profitability)}`} />
                  <div className="font-medium capitalize">{rec.profitability}</div>
                  <div className="text-muted-foreground">Profit</div>
                </div>
                <div className="text-center p-2 bg-muted/30 rounded">
                  <CheckCircle className={`w-4 h-4 mx-auto mb-1 ${getDifficultyColor(rec.difficulty)}`} />
                  <div className="font-medium capitalize">{rec.difficulty}</div>
                  <div className="text-muted-foreground">Difficulty</div>
                </div>
                <div className="text-center p-2 bg-muted/30 rounded">
                  <Sprout className="w-4 h-4 mx-auto mb-1 text-green-600" />
                  <div className="font-medium">{rec.expectedYield}</div>
                  <div className="text-muted-foreground">Yield</div>
                </div>
                <div className="text-center p-2 bg-muted/30 rounded">
                  <TrendingUp className="w-4 h-4 mx-auto mb-1 text-blue-600" />
                  <div className="font-medium">{rec.marketPrice}</div>
                  <div className="text-muted-foreground">Price</div>
                </div>
              </div>

              {/* Requirements */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Requirements</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
                  <div className="flex items-center space-x-2 p-2 bg-muted/20 rounded">
                    <Droplets className="w-3 h-3 text-blue-500" />
                    <span>Water: {rec.requirements.water}</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 bg-muted/20 rounded">
                    <Thermometer className="w-3 h-3 text-orange-500" />
                    <span>{rec.requirements.climate}</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 bg-muted/20 rounded">
                    <Sprout className="w-3 h-3 text-green-500" />
                    <span>Soil: {rec.requirements.soil}</span>
                  </div>
                </div>
              </div>

              {/* Planting Window */}
              <div className="flex items-center space-x-2 text-sm">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">Planting Window:</span>
                <span className="text-muted-foreground">{rec.plantingWindow}</span>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-border">
                <div className="text-sm text-muted-foreground">Next steps: {rec.actions.slice(0, 2).join(", ")}</div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  <Button size="sm">Add to Plan</Button>
                </div>
              </div>
            </div>
          ))}
            </div>

            {recommendations.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No recommendations available. Try updating your farm profile.
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="predictions" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Yield Forecast</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={aiPredictions.yieldForecast}>
                        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                        <XAxis dataKey="month" className="text-sm" />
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
                          dataKey="predicted" 
                          stroke="hsl(var(--primary))" 
                          fill="hsl(var(--primary))" 
                          fillOpacity={0.2}
                          strokeWidth={3}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="actual" 
                          stroke="hsl(var(--accent))" 
                          strokeWidth={2}
                          dot={{ fill: 'hsl(var(--accent))', strokeWidth: 2, r: 4 }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Prediction Confidence</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {aiPredictions.yieldForecast.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div>
                          <div className="font-medium">{item.month}</div>
                          <div className="text-sm text-muted-foreground">{item.predicted} tons predicted</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold text-primary">{item.confidence}%</div>
                          <Progress value={item.confidence} className="h-2 w-16" />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="market" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Price Predictions (30 days)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {aiPredictions.marketPrices.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors">
                        <div>
                          <div className="font-semibold">{item.crop}</div>
                          <div className="text-sm text-muted-foreground">Current: ${item.current}/ton</div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold">${item.predicted}</div>
                          <div className={`text-sm font-medium ${
                            item.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {item.change}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Market Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={aiPredictions.marketPrices}>
                        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                        <XAxis dataKey="crop" className="text-sm" />
                        <YAxis className="text-sm" />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--card))', 
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }} 
                        />
                        <Bar dataKey="current" fill="hsl(var(--muted))" name="Current Price" />
                        <Bar dataKey="predicted" fill="hsl(var(--primary))" name="Predicted Price" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="weather" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Weather Impact Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {aiPredictions.weatherImpact.map((item, index) => (
                    <div key={index} className="p-4 border border-border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="font-semibold">{item.factor}</div>
                        <Badge 
                          variant={item.impact === "Positive" ? "default" : 
                                  item.impact === "Negative" ? "destructive" : "secondary"}
                        >
                          {item.impact}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Impact Score</span>
                          <span className={`font-bold ${getImpactColor(item.impact)}`}>{item.score}%</span>
                        </div>
                        <Progress value={item.score} className="h-2" />
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
