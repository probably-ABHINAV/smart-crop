export interface CropRecommendation {
  id: number
  crop: string
  confidence: number
  reasoning: string
  expectedYield: string
  profitability: string
  difficulty: string
  plantingWindow: string
  requirements: {
    water: string
    soil: string
    climate: string
  }
  marketPrice: string
  riskLevel: string
  actions: string[]
}

export interface RecommendationResponse {
  recommendations: CropRecommendation[]
  generatedAt: string
  confidence: number
}

export interface FarmProfile {
  farmLocation?: { lat: number; lon: number }
  soilType?: string
  farmSize?: number
  currentCrops?: string[]
  season?: string
}

export async function fetchCropRecommendations(profile: FarmProfile): Promise<RecommendationResponse> {
  const response = await fetch("/api/recommendations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(profile),
  })

  if (!response.ok) {
    throw new Error("Failed to fetch crop recommendations")
  }

  return response.json()
}

export function getRiskColor(riskLevel: string): string {
  switch (riskLevel) {
    case "low":
      return "text-green-600 bg-green-50 border-green-200"
    case "medium":
      return "text-yellow-600 bg-yellow-50 border-yellow-200"
    case "high":
      return "text-red-600 bg-red-50 border-red-200"
    default:
      return "text-gray-600 bg-gray-50 border-gray-200"
  }
}

export function getProfitabilityColor(profitability: string): string {
  switch (profitability) {
    case "high":
      return "text-green-600"
    case "medium":
      return "text-yellow-600"
    case "low":
      return "text-red-600"
    default:
      return "text-gray-600"
  }
}

export function getDifficultyColor(difficulty: string): string {
  switch (difficulty) {
    case "easy":
      return "text-green-600"
    case "medium":
      return "text-yellow-600"
    case "hard":
      return "text-red-600"
    default:
      return "text-gray-600"
  }
}
