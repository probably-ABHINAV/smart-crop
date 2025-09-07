import { type NextRequest, NextResponse } from "next/server"

interface RecommendationRequest {
  farmLocation?: { lat: number; lon: number }
  soilType?: string
  farmSize?: number
  currentCrops?: string[]
  season?: string
}

export async function POST(request: NextRequest) {
  try {
    const body: RecommendationRequest = await request.json()

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock AI recommendation engine - replace with actual AI service
    const recommendations = generateRecommendations(body)

    return NextResponse.json({
      recommendations,
      generatedAt: new Date().toISOString(),
      confidence: 0.85,
    })
  } catch (error) {
    console.error("Recommendation API error:", error)
    return NextResponse.json({ error: "Failed to generate recommendations" }, { status: 500 })
  }
}

function generateRecommendations(params: RecommendationRequest) {
  const cropDatabase = [
    {
      name: "Tomatoes",
      season: ["spring", "summer"],
      soilTypes: ["loamy", "sandy-loam"],
      waterRequirement: "medium",
      profitability: "high",
      difficulty: "medium",
    },
    {
      name: "Corn",
      season: ["spring", "summer"],
      soilTypes: ["loamy", "clay-loam"],
      waterRequirement: "high",
      profitability: "medium",
      difficulty: "low",
    },
    {
      name: "Wheat",
      season: ["fall", "winter"],
      soilTypes: ["loamy", "clay-loam"],
      waterRequirement: "low",
      profitability: "medium",
      difficulty: "low",
    },
    {
      name: "Soybeans",
      season: ["spring", "summer"],
      soilTypes: ["loamy", "sandy-loam"],
      waterRequirement: "medium",
      profitability: "high",
      difficulty: "medium",
    },
    {
      name: "Lettuce",
      season: ["spring", "fall"],
      soilTypes: ["loamy", "sandy-loam"],
      waterRequirement: "medium",
      profitability: "medium",
      difficulty: "easy",
    },
    {
      name: "Carrots",
      season: ["spring", "fall"],
      soilTypes: ["sandy-loam", "loamy"],
      waterRequirement: "medium",
      profitability: "medium",
      difficulty: "easy",
    },
  ]

  const currentSeason = params.season || getCurrentSeason()
  const soilType = params.soilType || "loamy"

  // Filter crops based on season and soil type
  const suitableCrops = cropDatabase.filter(
    (crop) => crop.season.includes(currentSeason) && crop.soilTypes.includes(soilType),
  )

  // Generate recommendations with AI-like scoring
  return suitableCrops.slice(0, 4).map((crop, index) => ({
    id: index + 1,
    crop: crop.name,
    confidence: Math.round((0.75 + Math.random() * 0.2) * 100),
    reasoning: generateReasoning(crop, currentSeason, soilType),
    expectedYield: `${Math.round(2 + Math.random() * 3)} tons/acre`,
    profitability: crop.profitability,
    difficulty: crop.difficulty,
    plantingWindow: getPlantingWindow(crop.name, currentSeason),
    requirements: {
      water: crop.waterRequirement,
      soil: soilType,
      climate: getClimateRequirement(crop.name),
    },
    marketPrice: `$${Math.round(50 + Math.random() * 200)}/ton`,
    riskLevel: ["low", "medium", "high"][Math.floor(Math.random() * 3)],
    actions: generateActions(crop.name),
  }))
}

function getCurrentSeason(): string {
  const month = new Date().getMonth()
  if (month >= 2 && month <= 4) return "spring"
  if (month >= 5 && month <= 7) return "summer"
  if (month >= 8 && month <= 10) return "fall"
  return "winter"
}

function generateReasoning(crop: any, season: string, soilType: string): string {
  const reasons = [
    `Optimal ${season} growing conditions for ${crop.name}`,
    `${soilType} soil provides excellent drainage and nutrients`,
    `Current market demand is high for ${crop.name}`,
    `Weather patterns favor ${crop.name} cultivation`,
    `Low pest pressure expected this season`,
  ]

  return reasons.slice(0, 2 + Math.floor(Math.random() * 2)).join(". ") + "."
}

function getPlantingWindow(cropName: string, season: string): string {
  const windows: Record<string, string> = {
    Tomatoes: "March 15 - May 1",
    Corn: "April 1 - June 15",
    Wheat: "September 15 - November 1",
    Soybeans: "April 15 - June 1",
    Lettuce: "March 1 - April 15, August 15 - September 30",
    Carrots: "March 15 - May 1, August 1 - September 15",
  }

  return windows[cropName] || "Consult local extension office"
}

function getClimateRequirement(cropName: string): string {
  const requirements: Record<string, string> = {
    Tomatoes: "Warm, 65-75°F",
    Corn: "Warm, 60-95°F",
    Wheat: "Cool, 40-70°F",
    Soybeans: "Warm, 60-86°F",
    Lettuce: "Cool, 45-65°F",
    Carrots: "Cool, 55-75°F",
  }

  return requirements[cropName] || "Moderate temperatures"
}

function generateActions(cropName: string): string[] {
  const actionMap: Record<string, string[]> = {
    Tomatoes: ["Prepare seedbeds", "Install support structures", "Plan irrigation system"],
    Corn: ["Test soil pH", "Plan fertilizer application", "Prepare planting equipment"],
    Wheat: ["Prepare seedbed", "Plan fall fertilization", "Check seed quality"],
    Soybeans: ["Test soil nutrients", "Plan inoculation", "Prepare planting equipment"],
    Lettuce: ["Prepare raised beds", "Plan succession planting", "Set up shade structures"],
    Carrots: ["Deep till soil", "Plan irrigation", "Prepare for direct seeding"],
  }

  return actionMap[cropName] || ["Prepare soil", "Plan planting", "Check equipment"]
}
