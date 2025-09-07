"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Cloud, Sun, CloudRain, Wind, Droplets, Eye, Gauge, Zap, RefreshCw, AlertTriangle } from "lucide-react"
import { fetchWeatherData, type WeatherData } from "@/lib/weather-service"

export function WeatherWidget() {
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
    // Auto-refresh every 10 minutes
    const interval = setInterval(loadWeatherData, 10 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "sunny":
        return Sun
      case "partly cloudy":
        return Cloud
      case "cloudy":
        return Cloud
      case "light rain":
      case "rainy":
        return CloudRain
      default:
        return Sun
    }
  }

  if (loading && !weatherData) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Cloud className="w-5 h-5 text-primary" />
            <span>Weather Conditions</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-48">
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
            <Cloud className="w-5 h-5 text-primary" />
            <span>Weather Conditions</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              {error}.{" "}
              <Button variant="link" className="p-0 h-auto" onClick={loadWeatherData}>
                Try again
              </Button>
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  if (!weatherData) return null

  const WeatherIcon = getWeatherIcon(weatherData.current.condition)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Cloud className="w-5 h-5 text-primary" />
            <span>Weather Conditions</span>
          </CardTitle>
          <div className="flex items-center space-x-2">
            {lastUpdated && (
              <span className="text-xs text-muted-foreground">Updated {lastUpdated.toLocaleTimeString()}</span>
            )}
            <Button variant="ghost" size="sm" onClick={loadWeatherData} disabled={loading}>
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Weather Alerts */}
        {weatherData.alerts.length > 0 && (
          <Alert className="mb-6">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>{weatherData.alerts[0].title}</strong>: {weatherData.alerts[0].description}
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Current Weather */}
          <div className="space-y-4">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <WeatherIcon className="w-12 h-12 text-primary" />
              </div>
              <div className="text-4xl font-bold text-primary mb-1">{weatherData.current.temperature}°C</div>
              <div className="text-muted-foreground">{weatherData.current.condition}</div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="text-center p-3 bg-muted/30 rounded-lg">
                <Droplets className="w-4 h-4 mx-auto mb-1 text-blue-500" />
                <div className="font-medium">{weatherData.current.humidity}%</div>
                <div className="text-muted-foreground">Humidity</div>
              </div>
              <div className="text-center p-3 bg-muted/30 rounded-lg">
                <Wind className="w-4 h-4 mx-auto mb-1 text-gray-500" />
                <div className="font-medium">{weatherData.current.windSpeed} km/h</div>
                <div className="text-muted-foreground">Wind</div>
              </div>
              <div className="text-center p-3 bg-muted/30 rounded-lg">
                <CloudRain className="w-4 h-4 mx-auto mb-1 text-blue-600" />
                <div className="font-medium">{weatherData.current.precipitation}%</div>
                <div className="text-muted-foreground">Rain</div>
              </div>
              <div className="text-center p-3 bg-muted/30 rounded-lg">
                <Gauge className="w-4 h-4 mx-auto mb-1 text-green-600" />
                <div className="font-medium">{weatherData.current.pressure} hPa</div>
                <div className="text-muted-foreground">Pressure</div>
              </div>
            </div>

            {/* Additional metrics */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="text-center p-2 bg-muted/20 rounded">
                <Zap className="w-4 h-4 mx-auto mb-1 text-yellow-500" />
                <div className="font-medium">UV {weatherData.current.uvIndex}</div>
                <div className="text-muted-foreground">UV Index</div>
              </div>
              <div className="text-center p-2 bg-muted/20 rounded">
                <Eye className="w-4 h-4 mx-auto mb-1 text-gray-500" />
                <div className="font-medium">{weatherData.current.visibility} km</div>
                <div className="text-muted-foreground">Visibility</div>
              </div>
            </div>
          </div>

          {/* 7-Day Forecast */}
          <div className="space-y-3">
            <h4 className="font-medium text-sm text-muted-foreground">7-Day Forecast</h4>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {weatherData.forecast.map((day, index) => {
                const DayIcon = getWeatherIcon(day.condition)
                return (
                  <div
                    key={index}
                    className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <DayIcon className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium w-20">{day.day}</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <Droplets className="w-3 h-3 text-blue-500" />
                        <span className="text-muted-foreground">{day.precipitation}%</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{day.high}°</span>
                        <span className="text-muted-foreground">{day.low}°</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
