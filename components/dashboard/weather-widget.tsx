"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Cloud, Sun, CloudRain, Wind, Droplets, Eye, Gauge, Zap, RefreshCw, AlertTriangle, Sunrise, Sunset, ArrowUp, ArrowDown } from "lucide-react"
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

        <div className="space-y-6">
          {/* Current Weather */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded-xl p-6">
            <div className="text-center mb-4">
              <div className="flex items-center justify-center mb-3">
                <WeatherIcon className="w-16 h-16 text-blue-600 drop-shadow-sm" />
              </div>
              <div className="text-5xl font-bold text-blue-900 dark:text-blue-100 mb-2">{weatherData.current.temperature}°C</div>
              <div className="text-lg text-blue-700 dark:text-blue-200 font-medium">{weatherData.current.condition}</div>
              <div className="flex items-center justify-center space-x-4 mt-3 text-sm text-blue-600 dark:text-blue-300">
                <div className="flex items-center space-x-1">
                  <ArrowUp className="w-4 h-4" />
                  <span>{weatherData.current.temperature + 3}°</span>
                </div>
                <div className="flex items-center space-x-1">
                  <ArrowDown className="w-4 h-4" />
                  <span>{weatherData.current.temperature - 5}°</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="text-center p-3 bg-white/60 dark:bg-blue-800/30 rounded-lg backdrop-blur-sm">
                <Droplets className="w-5 h-5 mx-auto mb-2 text-blue-600" />
                <div className="font-bold text-lg text-blue-900 dark:text-blue-100">{weatherData.current.humidity}%</div>
                <div className="text-blue-700 dark:text-blue-300">Humidity</div>
              </div>
              <div className="text-center p-3 bg-white/60 dark:bg-blue-800/30 rounded-lg backdrop-blur-sm">
                <Wind className="w-5 h-5 mx-auto mb-2 text-gray-600" />
                <div className="font-bold text-lg text-blue-900 dark:text-blue-100">{weatherData.current.windSpeed}</div>
                <div className="text-blue-700 dark:text-blue-300">km/h Wind</div>
              </div>
              <div className="text-center p-3 bg-white/60 dark:bg-blue-800/30 rounded-lg backdrop-blur-sm">
                <CloudRain className="w-5 h-5 mx-auto mb-2 text-blue-600" />
                <div className="font-bold text-lg text-blue-900 dark:text-blue-100">{weatherData.current.precipitation}%</div>
                <div className="text-blue-700 dark:text-blue-300">Rain</div>
              </div>
              <div className="text-center p-3 bg-white/60 dark:bg-blue-800/30 rounded-lg backdrop-blur-sm">
                <Zap className="w-5 h-5 mx-auto mb-2 text-yellow-600" />
                <div className="font-bold text-lg text-blue-900 dark:text-blue-100">UV {weatherData.current.uvIndex}</div>
                <div className="text-blue-700 dark:text-blue-300">Index</div>
              </div>
            </div>
          </div>

          {/* 7-Day Forecast */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground flex items-center space-x-2">
              <Cloud className="w-4 h-4 text-primary" />
              <span>7-Day Forecast</span>
            </h4>
            <div className="grid gap-2">
              {weatherData.forecast.map((day, index) => {
                const DayIcon = getWeatherIcon(day.condition)
                const isToday = index === 0
                return (
                  <div
                    key={index}
                    className={`flex items-center justify-between py-3 px-4 rounded-xl transition-all hover:shadow-md ${
                      isToday 
                        ? "bg-primary/10 border-2 border-primary/20 shadow-sm" 
                        : "bg-muted/30 hover:bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <DayIcon className={`w-5 h-5 ${isToday ? 'text-primary' : 'text-muted-foreground'}`} />
                      <span className={`font-medium w-16 ${isToday ? 'text-primary' : 'text-foreground'}`}>
                        {isToday ? 'Today' : day.day}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <Droplets className="w-3 h-3 text-blue-500" />
                        <span className="text-muted-foreground font-medium">{day.precipitation}%</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-foreground">{day.high}°</span>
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
