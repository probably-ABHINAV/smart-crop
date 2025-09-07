"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import {
  CloudRain,
  Wind,
  Droplets,
  Eye,
  Gauge,
  Zap,
  RefreshCw,
  AlertTriangle,
  MapPin,
  Calendar,
  TrendingUp,
  TrendingDown,
} from "lucide-react"
import { fetchWeatherData, type WeatherData } from "@/lib/weather-service"

export default function WeatherPage() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const loadWeatherData = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchWeatherData()
      setWeatherData(data)
      setLastUpdated(new Date())
    } catch (err) {
      setError("Failed to load weather data")
      console.error("Weather loading error:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadWeatherData()
  }, [])

  if (loading && !weatherData) {
    return (
      <div className="min-h-screen bg-background">
        <main className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center h-64">
            <RefreshCw className="w-8 h-8 animate-spin text-muted-foreground" />
          </div>
        </main>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <main className="container mx-auto px-4 py-6">
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              {error}.{" "}
              <Button variant="link" className="p-0 h-auto" onClick={loadWeatherData}>
                Try again
              </Button>
            </AlertDescription>
          </Alert>
        </main>
      </div>
    )
  }

  if (!weatherData) return null

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Weather Details</h1>
            <div className="flex items-center space-x-4 text-muted-foreground">
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>{weatherData.location.name}</span>
              </div>
              {lastUpdated && (
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>Updated {lastUpdated.toLocaleString()}</span>
                </div>
              )}
            </div>
          </div>
          <Button onClick={loadWeatherData} disabled={loading}>
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>

        {/* Weather Alerts */}
        {weatherData.alerts.length > 0 && (
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <div className="space-y-2">
                {weatherData.alerts.map((alert, index) => (
                  <div key={index}>
                    <div className="flex items-center space-x-2">
                      <Badge variant="destructive">{alert.severity}</Badge>
                      <strong>{alert.title}</strong>
                    </div>
                    <p className="text-sm mt-1">{alert.description}</p>
                  </div>
                ))}
              </div>
            </AlertDescription>
          </Alert>
        )}

        {/* Current Weather Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Current Conditions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <Droplets className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                  <div className="text-2xl font-bold">{weatherData.current.humidity}%</div>
                  <div className="text-muted-foreground">Humidity</div>
                </div>
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <Wind className="w-8 h-8 mx-auto mb-2 text-gray-500" />
                  <div className="text-2xl font-bold">{weatherData.current.windSpeed}</div>
                  <div className="text-muted-foreground">km/h Wind</div>
                </div>
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <Gauge className="w-8 h-8 mx-auto mb-2 text-green-600" />
                  <div className="text-2xl font-bold">{weatherData.current.pressure}</div>
                  <div className="text-muted-foreground">hPa Pressure</div>
                </div>
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <Zap className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
                  <div className="text-2xl font-bold">{weatherData.current.uvIndex}</div>
                  <div className="text-muted-foreground">UV Index</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Temperature</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-6xl font-bold text-primary mb-2">{weatherData.current.temperature}°C</div>
                <div className="text-lg text-muted-foreground mb-4">{weatherData.current.condition}</div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center">
                    <CloudRain className="w-4 h-4 mx-auto mb-1 text-blue-600" />
                    <div className="font-medium">{weatherData.current.precipitation}%</div>
                    <div className="text-muted-foreground">Rain Chance</div>
                  </div>
                  <div className="text-center">
                    <Eye className="w-4 h-4 mx-auto mb-1 text-gray-500" />
                    <div className="font-medium">{weatherData.current.visibility} km</div>
                    <div className="text-muted-foreground">Visibility</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Extended Forecast */}
        <Card>
          <CardHeader>
            <CardTitle>7-Day Forecast</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
              {weatherData.forecast.map((day, index) => (
                <div key={index} className="text-center p-4 border border-border rounded-lg">
                  <div className="font-medium mb-2">{day.day}</div>
                  <div className="text-sm text-muted-foreground mb-3">{day.date}</div>

                  <div className="space-y-2">
                    <div className="flex justify-center items-center space-x-2">
                      <TrendingUp className="w-4 h-4 text-red-500" />
                      <span className="font-bold">{day.high}°</span>
                    </div>
                    <div className="flex justify-center items-center space-x-2">
                      <TrendingDown className="w-4 h-4 text-blue-500" />
                      <span className="text-muted-foreground">{day.low}°</span>
                    </div>
                  </div>

                  <div className="mt-3 space-y-1">
                    <div className="flex items-center justify-center space-x-1">
                      <Droplets className="w-3 h-3 text-blue-500" />
                      <span className="text-xs">{day.precipitation}%</span>
                    </div>
                    <div className="flex items-center justify-center space-x-1">
                      <Wind className="w-3 h-3 text-gray-500" />
                      <span className="text-xs">{day.humidity}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
