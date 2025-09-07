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

export function CropRecommendations() {
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [confidence, setConfidence] = useState(0)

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

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Sprout className="w-5 h-5 text-primary" />
            <span>AI Crop Recommendations</span>
          </CardTitle>
          <div className="flex items-center space-x-2">
            <div className="text-sm text-muted-foreground">Confidence: {Math.round(confidence)}%</div>
            <Button variant="ghost" size="sm" onClick={loadRecommendations}>
              <RefreshCw className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="mt-2">
          <Progress value={confidence} className="h-2" />
        </div>
      </CardHeader>
      <CardContent>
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
      </CardContent>
    </Card>
  )
}
