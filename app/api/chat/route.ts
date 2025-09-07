import { type NextRequest, NextResponse } from "next/server"

interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: string
}

interface ChatRequest {
  message: string
  history?: ChatMessage[]
  context?: {
    weather?: any
    crops?: string[]
    location?: string
  }
}

export async function POST(request: NextRequest) {
  try {
    const { message, history = [], context = {} }: ChatRequest = await request.json()

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock AI response generation - replace with actual AI service
    const response = await generateAIResponse(message, history, context)

    const assistantMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "assistant",
      content: response,
      timestamp: new Date().toISOString(),
    }

    return NextResponse.json({ message: assistantMessage })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json({ error: "Failed to process chat message" }, { status: 500 })
  }
}

async function generateAIResponse(message: string, history: ChatMessage[], context: any): Promise<string> {
  const lowerMessage = message.toLowerCase()

  // Agricultural knowledge base responses
  if (lowerMessage.includes("weather") || lowerMessage.includes("rain") || lowerMessage.includes("temperature")) {
    return `Based on current weather conditions, I recommend monitoring your crops closely. ${context.weather ? "With the current temperature and humidity levels, " : ""}ensure proper irrigation and consider protective measures if extreme weather is expected. Would you like specific advice for any particular crops?`
  }

  if (lowerMessage.includes("pest") || lowerMessage.includes("insect") || lowerMessage.includes("bug")) {
    return `Pest management is crucial for healthy crops. I recommend implementing integrated pest management (IPM) strategies:\n\n• Regular field monitoring and scouting\n• Use of beneficial insects and natural predators\n• Crop rotation to break pest cycles\n• Targeted pesticide application only when necessary\n\nWhat specific pests are you dealing with? I can provide more targeted advice.`
  }

  if (lowerMessage.includes("fertilizer") || lowerMessage.includes("nutrient") || lowerMessage.includes("soil")) {
    return `Soil health and nutrition are fundamental to successful farming. Here's what I recommend:\n\n• Conduct regular soil testing to understand nutrient levels\n• Apply organic matter to improve soil structure\n• Use balanced fertilizers based on crop requirements\n• Consider cover crops to enhance soil fertility\n\nFor specific fertilizer recommendations, I'd need to know your crop type and current soil conditions. What crops are you growing?`
  }

  if (lowerMessage.includes("irrigation") || lowerMessage.includes("water") || lowerMessage.includes("drought")) {
    return `Water management is critical, especially during dry periods. Here are some strategies:\n\n• Install drip irrigation for efficient water use\n• Monitor soil moisture levels regularly\n• Mulch around plants to retain moisture\n• Consider drought-resistant crop varieties\n• Implement rainwater harvesting systems\n\nWhat's your current irrigation setup? I can suggest improvements based on your specific situation.`
  }

  if (lowerMessage.includes("plant") || lowerMessage.includes("seed") || lowerMessage.includes("grow")) {
    return `Successful planting depends on several factors:\n\n• Choose varieties suited to your climate and soil\n• Plant at the optimal time for your region\n• Ensure proper seed depth and spacing\n• Prepare seedbeds thoroughly\n• Monitor germination and early growth\n\nWhat crops are you planning to plant? I can provide specific planting guidelines and timing recommendations.`
  }

  if (lowerMessage.includes("harvest") || lowerMessage.includes("yield") || lowerMessage.includes("crop quality")) {
    return `Maximizing harvest quality and yield requires careful timing and technique:\n\n• Monitor crops for optimal harvest indicators\n• Harvest during appropriate weather conditions\n• Use proper harvesting equipment and techniques\n• Handle crops carefully to minimize damage\n• Store harvested crops under optimal conditions\n\nWhich crops are you preparing to harvest? I can provide specific harvest timing and quality indicators.`
  }

  if (lowerMessage.includes("disease") || lowerMessage.includes("fungus") || lowerMessage.includes("blight")) {
    return `Plant diseases can significantly impact crop health. Here's my advice for disease management:\n\n• Practice crop rotation to reduce disease pressure\n• Ensure good air circulation around plants\n• Avoid overhead watering when possible\n• Remove and destroy infected plant material\n• Apply preventive fungicides if necessary\n\nCan you describe the symptoms you're seeing? This will help me provide more specific treatment recommendations.`
  }

  if (lowerMessage.includes("market") || lowerMessage.includes("price") || lowerMessage.includes("sell")) {
    return `Market planning is essential for farm profitability:\n\n• Research local and regional market demands\n• Consider direct-to-consumer sales opportunities\n• Plan crop timing to meet market windows\n• Maintain quality standards for premium pricing\n• Build relationships with buyers and distributors\n\nWhat crops are you looking to market? I can help you identify the best marketing strategies and timing.`
  }

  if (lowerMessage.includes("organic") || lowerMessage.includes("sustainable") || lowerMessage.includes("natural")) {
    return `Sustainable and organic farming practices benefit both the environment and long-term farm productivity:\n\n• Use compost and organic matter to build soil health\n• Implement beneficial insect habitats\n• Practice crop rotation and cover cropping\n• Minimize synthetic inputs\n• Focus on biodiversity and ecosystem health\n\nAre you interested in transitioning to organic methods, or do you have specific sustainable practices in mind?`
  }

  // Default responses for general farming questions
  const generalResponses = [
    `That's a great farming question! Based on my agricultural knowledge, I'd recommend consulting with your local agricultural extension office for region-specific advice. In the meantime, I can help you with general best practices. What specific aspect of farming would you like to focus on?`,

    `I'm here to help with your farming challenges! For the best advice, I'd need a bit more context about your specific situation - what crops you're growing, your location, and current conditions. Can you provide more details?`,

    `Farming success depends on many factors including climate, soil, and crop selection. I can provide guidance on best practices, but local conditions are important. What's your main farming concern right now?`,
  ]

  return generalResponses[Math.floor(Math.random() * generalResponses.length)]
}
