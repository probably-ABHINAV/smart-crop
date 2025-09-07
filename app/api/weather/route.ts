import { type NextRequest, NextResponse } from "next/server"

// Mock weather API - replace with actual weather service like OpenWeatherMap
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const lat = searchParams.get("lat") || "40.7128"
  const lon = searchParams.get("lon") || "-74.0060"

  try {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Mock weather data - replace with actual API call
    const weatherData = {
      current: {
        temperature: Math.round(20 + Math.random() * 10),
        condition: ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain"][Math.floor(Math.random() * 4)],
        humidity: Math.round(50 + Math.random() * 30),
        windSpeed: Math.round(5 + Math.random() * 15),
        precipitation: Math.round(Math.random() * 40),
        pressure: Math.round(1010 + Math.random() * 20),
        uvIndex: Math.round(Math.random() * 10),
        visibility: Math.round(8 + Math.random() * 7),
      },
      forecast: Array.from({ length: 7 }, (_, i) => ({
        date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        day:
          ["Today", "Tomorrow", "Wed", "Thu", "Fri", "Sat", "Sun"][i] ||
          new Date(Date.now() + i * 24 * 60 * 60 * 1000).toLocaleDateString("en", { weekday: "short" }),
        high: Math.round(18 + Math.random() * 12),
        low: Math.round(10 + Math.random() * 8),
        condition: ["sunny", "cloudy", "rainy", "partly-cloudy"][Math.floor(Math.random() * 4)],
        precipitation: Math.round(Math.random() * 60),
        humidity: Math.round(40 + Math.random() * 40),
      })),
      location: {
        name: "Farm Location",
        lat: Number.parseFloat(lat),
        lon: Number.parseFloat(lon),
      },
      alerts:
        Math.random() > 0.7
          ? [
              {
                title: "Heavy Rain Warning",
                description: "Heavy rainfall expected in the next 24 hours. Consider protecting sensitive crops.",
                severity: "moderate",
                startTime: new Date().toISOString(),
                endTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
              },
            ]
          : [],
    }

    return NextResponse.json(weatherData)
  } catch (error) {
    console.error("Weather API error:", error)
    return NextResponse.json({ error: "Failed to fetch weather data" }, { status: 500 })
  }
}
