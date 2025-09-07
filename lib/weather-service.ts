export interface WeatherData {
  current: {
    temperature: number
    condition: string
    humidity: number
    windSpeed: number
    precipitation: number
    pressure: number
    uvIndex: number
    visibility: number
  }
  forecast: Array<{
    date: string
    day: string
    high: number
    low: number
    condition: string
    precipitation: number
    humidity: number
  }>
  location: {
    name: string
    lat: number
    lon: number
  }
  alerts: Array<{
    title: string
    description: string
    severity: string
    startTime: string
    endTime: string
  }>
}

export async function fetchWeatherData(lat?: number, lon?: number): Promise<WeatherData> {
  const params = new URLSearchParams()
  if (lat) params.append("lat", lat.toString())
  if (lon) params.append("lon", lon.toString())

  const response = await fetch(`/api/weather?${params.toString()}`)

  if (!response.ok) {
    throw new Error("Failed to fetch weather data")
  }

  return response.json()
}

export function getWeatherIcon(condition: string) {
  const iconMap: Record<string, string> = {
    sunny: "☀️",
    "partly-cloudy": "⛅",
    cloudy: "☁️",
    rainy: "🌧️",
    stormy: "⛈️",
    snowy: "❄️",
    foggy: "🌫️",
  }

  return iconMap[condition.toLowerCase()] || "☀️"
}

export function getConditionColor(condition: string): string {
  const colorMap: Record<string, string> = {
    sunny: "text-yellow-500",
    "partly-cloudy": "text-blue-400",
    cloudy: "text-gray-500",
    rainy: "text-blue-600",
    stormy: "text-purple-600",
    snowy: "text-blue-200",
    foggy: "text-gray-400",
  }

  return colorMap[condition.toLowerCase()] || "text-gray-500"
}
