"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Sprout,
  RefreshCw,
  AlertTriangle,
  TrendingUp,
  Droplets,
  Thermometer,
  MapPin,
  Settings,
  Filter,
} from "lucide-react"
import {
  fetchCropRecommendations,
  type CropRecommendation,
  type FarmProfile,
  getRiskColor,
  getProfitabilityColor,
} from "@/lib/recommendation-service"

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [confidence, setConfidence] = useState(0)
  const [showFilters, setShowFilters] = useState(false)

  // Farm profile state
  const [farmProfile, setFarmProfile] = useState<FarmProfile>({
    soilType: "loamy",
    farmSize: 10,
    season: "spring",
  })

  const loadRecommendations = async () => {
    try {
      setLoading(true)
      setError(null)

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

  const handleProfileUpdate = () => {
    loadRecommendations()
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Crop Recommendations</h1>
            <p className="text-muted-foreground">AI-powered suggestions tailored to your farm</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button onClick={loadRecommendations} disabled={loading}>
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </div>

        {/* Farm Profile Filters */}
        {showFilters && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>Farm Profile</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="soilType">Soil Type</Label>
                  <Select
                    value={farmProfile.soilType}
                    onValueChange={(value) => setFarmProfile((prev) => ({ ...prev, soilType: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="loamy">Loamy</SelectItem>
                      <SelectItem value="sandy-loam">Sandy Loam</SelectItem>
                      <SelectItem value="clay-loam">Clay Loam</SelectItem>
                      <SelectItem value="sandy">Sandy</SelectItem>
                      <SelectItem value="clay">Clay</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="farmSize">Farm Size (acres)</Label>
                  <Input
                    id="farmSize"
                    type="number"
                    value={farmProfile.farmSize}
                    onChange={(e) =>
                      setFarmProfile((prev) => ({ ...prev, farmSize: Number.parseInt(e.target.value) || 0 }))
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="season">Season</Label>
                  <Select
                    value={farmProfile.season}
                    onValueChange={(value) => setFarmProfile((prev) => ({ ...prev, season: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="spring">Spring</SelectItem>
                      <SelectItem value="summer">Summer</SelectItem>
                      <SelectItem value="fall">Fall</SelectItem>
                      <SelectItem value="winter">Winter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-end">
                  <Button onClick={handleProfileUpdate} className="w-full">
                    Update Recommendations
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Confidence Indicator */}
        {confidence > 0 && (
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">AI Confidence Level</span>
                <span className="text-sm text-muted-foreground">{Math.round(confidence)}%</span>
              </div>
              <Progress value={confidence} className="h-2" />
            </CardContent>
          </Card>
        )}

        {/* Error State */}
        {error && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              {error}.{" "}
              <Button variant="link" className="p-0 h-auto" onClick={loadRecommendations}>
                Try again
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center h-32">
            <RefreshCw className="w-8 h-8 animate-spin text-muted-foreground" />
          </div>
        )}

        {/* Recommendations Grid */}
        {!loading && recommendations.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {recommendations.map((rec) => (
              <Card key={rec.id} className="h-fit">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="flex items-center space-x-2">
                        <Sprout className="w-5 h-5 text-primary" />
                        <span>{rec.crop}</span>
                      </CardTitle>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-xs">
                          {rec.confidence}% match
                        </Badge>
                        <Badge className={getRiskColor(rec.riskLevel)}>{rec.riskLevel} risk</Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Reasoning */}
                  <p className="text-sm text-muted-foreground">{rec.reasoning}</p>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <TrendingUp className={`w-5 h-5 mx-auto mb-1 ${getProfitabilityColor(rec.profitability)}`} />
                      <div className="font-medium capitalize">{rec.profitability}</div>
                      <div className="text-xs text-muted-foreground">Profitability</div>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <Sprout className="w-5 h-5 mx-auto mb-1 text-green-600" />
                      <div className="font-medium">{rec.expectedYield}</div>
                      <div className="text-xs text-muted-foreground">Expected Yield</div>
                    </div>
                  </div>

                  {/* Requirements */}
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Growing Requirements</h4>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 text-sm">
                        <Droplets className="w-4 h-4 text-blue-500" />
                        <span>Water: {rec.requirements.water}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Thermometer className="w-4 h-4 text-orange-500" />
                        <span>Climate: {rec.requirements.climate}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <MapPin className="w-4 h-4 text-green-500" />
                        <span>Soil: {rec.requirements.soil}</span>
                      </div>
                    </div>
                  </div>

                  {/* Market Info */}
                  <div className="flex items-center justify-between text-sm p-3 bg-muted/20 rounded-lg">
                    <span>Market Price:</span>
                    <span className="font-medium">{rec.marketPrice}</span>
                  </div>

                  {/* Planting Window */}
                  <div className="flex items-center justify-between text-sm p-3 bg-muted/20 rounded-lg">
                    <span>Planting Window:</span>
                    <span className="font-medium">{rec.plantingWindow}</span>
                  </div>

                  {/* Next Steps */}
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Next Steps</h4>
                    <ul className="text-sm space-y-1">
                      {rec.actions.map((action, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2 pt-2">
                    <Button variant="outline" className="flex-1 bg-transparent">
                      View Details
                    </Button>
                    <Button className="flex-1">Add to Plan</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && recommendations.length === 0 && !error && (
          <Card>
            <CardContent className="text-center py-12">
              <Sprout className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-medium mb-2">No recommendations available</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your farm profile settings to get personalized crop recommendations.
              </p>
              <Button onClick={() => setShowFilters(true)}>Update Farm Profile</Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
