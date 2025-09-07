"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MessageSquare, Send, Bot, User, Lightbulb, AlertTriangle, Loader2, Languages, Mic, MicOff, Camera } from "lucide-react"
import { sendChatMessage, type ChatMessage, formatTimestamp, suggestedQuestions } from "@/lib/chat-service"

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [inputMessage, setInputMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [language, setLanguage] = useState("en")
  const [isListening, setIsListening] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  // Multi-language content for rural India
  const content = {
    en: {
      title: "Krishi AI Sahayak",
      subtitle: "Your farming companion for better harvests",
      placeholder: "Ask about crops, weather, diseases, fertilizers...",
      send: "Send",
      listening: "Listening...",
      tips: "Farming Tips",
      suggestedQuestions: [
        "What crops to grow in monsoon?",
        "How to increase crop yield?",
        "Best fertilizer for rice?",
        "Pest control for cotton?",
        "Soil testing importance?",
        "When to harvest wheat?"
      ],
      quickTips: [
        "Use organic fertilizers for better soil health",
        "Check weather forecasts before sowing",
        "Crop rotation improves yield",
        "Water early morning or evening"
      ]
    },
    hi: {
      title: "कृषि AI सहायक",
      subtitle: "बेहतर फसल के लिए आपका कृषि साथी",
      placeholder: "फसल, मौसम, बीमारी, खाद के बारे में पूछें...",
      send: "भेजें",
      listening: "सुन रहा है...",
      tips: "खेती के टिप्स",
      suggestedQuestions: [
        "मानसून में कौन सी फसल उगाएं?",
        "फसल की पैदावार कैसे बढ़ाएं?",
        "धान के लिए सबसे अच्छी खाद?",
        "कपास में कीट नियंत्रण?",
        "मिट्टी जांच का महत्व?",
        "गेहूं की कटाई कब करें?"
      ],
      quickTips: [
        "मिट्टी के स्वास्थ्य के लिए जैविक खाद का उपयोग करें",
        "बुवाई से पहले मौसम की जांच करें",
        "फसल चक्र से पैदावार बढ़ती है",
        "सुबह या शाम को पानी दें"
      ]
    },
    mr: {
      title: "कृषी AI सहाय्यक",
      subtitle: "चांगल्या पिकासाठी तुमचा शेती साथी",
      placeholder: "पीक, हवामान, आजार, खत याबद्दल विचारा...",
      send: "पाठवा",
      listening: "ऐकत आहे...",
      tips: "शेती टिप्स",
      suggestedQuestions: [
        "पावसाळ्यात कोणती पिके घ्यावीत?",
        "पिकाचे उत्पादन कसे वाढवावे?",
        "तांदूळासाठी सर्वोत्तम खत?",
        "कापसामध्ये कीटक नियंत्रण?",
        "मातीची चाचणी का महत्वाची?",
        "गहूची कापणी केव्हा करावी?"
      ],
      quickTips: [
        "मातीच्या आरोग्यासाठी सेंद्रिय खत वापरा",
        "पेरणीपूर्वी हवामान तपासा",
        "पीक फेरबदलामुळे उत्पादन वाढते",
        "सकाळी किंवा संध्याकाळी पाणी द्या"
      ]
    },
    ta: {
      title: "வேளாண் AI உதவியாளர்",
      subtitle: "சிறந்த அறுவடைக்கான உங்கள் விவசாய துணை",
      placeholder: "பயிர்கள், வானிலை, நோய்கள், உரங்களைப் பற்றி கேளுங்கள்...",
      send: "அனுப்பு",
      listening: "கேட்கிறது...",
      tips: "விவசாய குறிப்புகள்",
      suggestedQuestions: [
        "பருவ மழையில் என்ன பயிர் வளர்க்க வேண்டும்?",
        "பயிர் விளைச்சலை எப்படி அதிகரிப்பது?",
        "நெல்லுக்கு சிறந்த உரம் எது?",
        "பருத்தியில் பூச்சி கட்டுப்பாடு?",
        "மண் பரிசோதனையின் முக்கியத்துவம்?",
        "கோதுமை அறுவடை எப்போது?"
      ],
      quickTips: [
        "மண் ஆரோக்கியத்திற்கு இயற்கை உரங்களைப் பயன்படுத்துங்கள்",
        "விதைப்புக்கு முன் வானிலை அறிக்கையைச் சரிபார்க்கவும்",
        "பயிர் சுழற்சி மூலம் விளைச்சல் மேம்படும்",
        "காலையில் அல்லது மாலையில் தண்ணீர் கொடுங்கள்"
      ]
    }
  }
  
  const t = content[language as keyof typeof content] || content.en

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Get user's saved language preference
    const savedLanguage = localStorage.getItem("userLanguage") || "en"
    setLanguage(savedLanguage)
    
    // Add welcome message in user's language
    const welcomeMessages = {
      en: "🙏 Namaste! I'm your Krishi AI assistant. I understand farming challenges in India and can help you with crops, weather, fertilizers, and market information. How can I help you today?",
      hi: "🙏 नमस्ते! मैं आपका कृषि AI सहायक हूं। मैं भारत में कृषि की समस्याओं को समझता हूं और फसल, मौसम, खाद और बाजार की जानकारी में आपकी मदद कर सकता हूं। आज मैं आपकी कैसे मदद कर सकता हूं?",
      mr: "🙏 नमस्कार! मी तुमचा कृषी AI सहाय्यक आहे. मला भारतातील शेतीच्या आव्हानांची समज आहे आणि मी तुम्हाला पिके, हवामान, खते आणि बाजार माहितीत मदत करू शकतो. आज मी तुमची कशी मदत करू शकतो?",
      ta: "🙏 வணக்கம்! நான் உங்கள் வேளாண் AI உதவியாளர். இந்தியாவில் விவசாய சவால்களை நான் புரிந்துகொள்கிறேன் மற்றும் பயிர்கள், வானிலை, உரங்கள் மற்றும் சந்தை தகவல்களில் உங்களுக்கு உதவ முடியும். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?"
    }
    
    const welcomeMessage: ChatMessage = {
      id: "welcome",
      role: "assistant",
      content: welcomeMessages[savedLanguage as keyof typeof welcomeMessages] || welcomeMessages.en,
      timestamp: new Date().toISOString(),
    }
    setMessages([welcomeMessage])
  }, [])

  const handleSendMessage = async (messageText?: string) => {
    const message = messageText || inputMessage.trim()
    if (!message || isLoading) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: message,
      timestamp: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsLoading(true)
    setError(null)

    try {
      // Store language preference
      localStorage.setItem("userLanguage", language)
      
      // Simulate AI response based on query and language
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      let response = getAIResponse(message, language)
      
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date().toISOString(),
      }
      
      setMessages((prev) => [...prev, assistantMessage])
    } catch (err) {
      const errorMessages = {
        en: "Failed to get response. Please check your connection and try again.",
        hi: "जवाब नहीं मिल सका। कृपया अपना कनेक्शन जांचें और फिर कोशिश करें।",
        mr: "प्रतिसाद मिळाला नाही. कृपया तुमचे कनेक्शन तपासा आणि पुन्हा प्रयत्न करा.",
        ta: "பதில் கிடைக்கவில்லை. உங்கள் இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்."
      }
      setError(errorMessages[language as keyof typeof errorMessages] || errorMessages.en)
      console.error("Chat error:", err)
    } finally {
      setIsLoading(false)
    }
  }
  
  const getAIResponse = (query: string, lang: string) => {
    const responses = {
      en: {
        rice: "For rice cultivation in India: 1) Best varieties: Basmati, Sona Masuri 2) Sowing: June-July (Kharif) 3) Water: 1500-2000mm annual rainfall needed 4) Fertilizer: NPK 120:60:40 kg/ha 5) Harvest: October-December. Use SRI method to save water.",
        wheat: "For wheat farming: 1) Varieties: HD-2967, PBW-343 2) Sowing: November-December 3) Irrigation: 4-6 times 4) Fertilizer: Urea 130kg/ha, DAP 100kg/ha 5) Harvest: March-April when grain moisture is 20-25%.",
        cotton: "Cotton cultivation tips: 1) Bt cotton varieties recommended 2) Sowing: May-June 3) Spacing: 90x45cm 4) Pest control: Monitor bollworm, use IPM 5) Picking: Start when 60% bolls open.",
        monsoon: "Monsoon crops (Kharif): Rice, Cotton, Sugarcane, Pulses (Moong, Urad), Oilseeds (Groundnut, Soybean). Check IMD weather forecast before sowing.",
        fertilizer: "Use soil testing for accurate fertilizer recommendations. Organic options: FYM 5-10 tonnes/ha, Vermicompost 2-3 tonnes/ha. Chemical: NPK based on crop needs.",
        pest: "Integrated Pest Management: 1) Use pheromone traps 2) Neem-based pesticides 3) Biological control agents 4) Crop rotation 5) Monitor weekly for early detection."
      },
      hi: {
        rice: "भारत में धान की खेती: 1) अच्छी किस्में: बासमती, सोना मसूरी 2) बुवाई: जून-जुलाई (खरीफ) 3) पानी: 1500-2000मिमी वार्षिक वर्षा 4) खाद: NPK 120:60:40 किग्रा/हेक्टेयर 5) कटाई: अक्टूबर-दिसंबर। पानी बचाने के लिए SRI विधि का प्रयोग करें।",
        wheat: "गेहूं की खेती: 1) किस्में: HD-2967, PBW-343 2) बुवाई: नवंबर-दिसंबर 3) सिंचाई: 4-6 बार 4) खाद: यूरिया 130किग्रा/हेक्टेयर, DAP 100किग्रा/हेक्टेयर 5) कटाई: मार्च-अप्रैल जब दाने में 20-25% नमी हो।",
        cotton: "कपास की खेती: 1) Bt कपास किस्में सुझाई गई 2) बुवाई: मई-जून 3) दूरी: 90x45सेमी 4) कीट नियंत्रण: बॉलवर्म की निगरानी, IPM का प्रयोग 5) तुड़ाई: जब 60% फूल खुल जाएं।",
        monsoon: "मानसून फसलें (खरीफ): धान, कपास, गन्ना, दालें (मूंग, उड़द), तिलहन (मूंगफली, सोयाबीन)। बुवाई से पहले IMD मौसम पूर्वानुमान देखें।",
        fertilizer: "सटीक खाद सिफारिश के लिए मिट्टी परीक्षण का उपयोग करें। जैविक विकल्प: गोबर खाद 5-10 टन/हेक्टेयर, वर्मीकंपोस्ट 2-3 टन/हेक्टेयर। रासायनिक: फसल की जरूरत के आधार पर NPK।",
        pest: "एकीकृत कीट प्रबंधन: 1) फेरोमोन ट्रैप का उपयोग 2) नीम आधारित कीटनाशक 3) जैविक नियंत्रण एजेंट 4) फसल चक्र 5) जल्दी पता लगाने के लिए साप्ताहिक निगरानी।"
      },
      mr: {
        rice: "भारतात भाताची लागवड: 1) चांगल्या जाती: बासमती, सोना मसूरी 2) पेरणी: जून-जुलै (खरीप) 3) पाणी: 1500-2000मिमी वार्षिक पाऊस 4) खत: NPK 120:60:40 किग्रा/हेक्टर 5) कापणी: ऑक्टोबर-डिसेंबर। पाणी वाचवण्यासाठी SRI पद्धती वापरा.",
        wheat: "गहूची लागवड: 1) जाती: HD-2967, PBW-343 2) पेरणी: नोव्हेंबर-डिसेंबर 3) पाणी: 4-6 वेळा 4) खत: युरिया 130किग्रा/हेक्टर, DAP 100किग्रा/हेक्टर 5) कापणी: मार्च-एप्रिल जेव्हा धान्यात 20-25% ओलावा असेल.",
        cotton: "कापसाची लागवड: 1) Bt कापूस जाती शिफारसीत 2) पेरणी: मे-जून 3) अंतर: 90x45सेमी 4) कीटक नियंत्रण: बॉलवर्मचे निरीक्षण, IPM वापरा 5) मोडणी: जेव्हा 60% फुले उघडतील.",
        monsoon: "पावसाळी पिके (खरीप): भात, कापूस, ऊस, डाळी (मूग, उडीद), तेलबिया (भुईमूग, सोयाबीन). पेरणीपूर्वी IMD हवामान अंदाज पहा.",
        fertilizer: "अचूक खत शिफारशीसाठी मातीची चाचणी वापरा. सेंद्रिय पर्याय: शेणखत 5-10 टन/हेक्टर, वर्मीकंपोस्ट 2-3 टन/हेक्टर. रासायनिक: पिकाच्या गरजेनुसार NPK.",
        pest: "एकात्मिक कीटक व्यवस्थापन: 1) फेरोमोन सापळे वापरा 2) कडुनिंब आधारित कीटकनाशके 3) जैविक नियंत्रण घटक 4) पीक फेरबदल 5) लवकर शोध घेण्यासाठी साप्ताहिक निरीक्षण."
      },
      ta: {
        rice: "இந்தியாவில் நெல் சாகுபடி: 1) நல்ல வகைகள்: பாஸ்மதி, சோனா மசூரி 2) விதைப்பு: ஜூன்-ஜுலை (கரீப்) 3) நீர்: 1500-2000மிமீ வருடாந்திர மழை 4) உரம்: NPK 120:60:40 கிலோ/ஹெக்டேர் 5) அறுவடை: அக்டோபர்-டிசம்பர். நீர் சேமிப்பிற்கு SRI முறையைப் பயன்படுத்துங்கள்.",
        wheat: "கோதுமை சாகுபடி: 1) வகைகள்: HD-2967, PBW-343 2) விதைப்பு: நவம்பர்-டிசம்பர் 3) நீர்ப்பாசனம்: 4-6 முறை 4) உரம்: யூரியா 130கிலோ/ஹெக்டேர், DAP 100கிலோ/ஹெக்டேர் 5) அறுவடை: மார்ச்-ஏப்ரல் தானியத்தில் 20-25% ஈரப்பதம் இருக்கும்போது.",
        cotton: "பருத்தி சாகுபடி: 1) Bt பருத்தி வகைகள் பரிந்துரைக்கப்படுகின்றன 2) விதைப்பு: மே-ஜூன் 3) இடைவெளி: 90x45செமீ 4) பூச்சி கட்டுப்பாடு: போல்வார்மை கண்காணிக்கவும், IPM பயன்படுத்தவும் 5) பறிப்பு: 60% காய்கள் திறக்கும்போது.",
        monsoon: "பருவமழை பயிர்கள் (கரீப்): அரிசி, பருத்தி, கரும்பு, பருப்புகள் (பச்சைப்பயறு, உளுந்து), எண்ணெய் விதைகள் (நிலக்கடலை, சோயாபீன்). விதைப்புக்கு முன் IMD வானிலை முன்னறிவிப்பைப் பார்க்கவும்.",
        fertilizer: "துல்லியமான உர பரிந்துரைகளுக்கு மண் பரிசோதனையைப் பயன்படுத்துங்கள். இயற்கை விருப்பங்கள்: FYM 5-10 டன்/ஹெக்டேர், வர்மிகம்போஸ்ட் 2-3 டன்/ஹெக்டேர். இரசாயனம்: பயிர் தேவைகளின் அடிப்படையில் NPK.",
        pest: "ஒருங்கிணைந்த பூச்சி மேலாண்மை: 1) பெரோமோன் பொறிகளைப் பயன்படுத்துங்கள் 2) வேப்ப அடிப்படையிலான பூச்சிக்கொல்லிகள் 3) உயிரியல் கட்டுப்பாட்டு முகவர்கள் 4) பயிர் சுழற்சி 5) ஆரம்ப கண்டறிதலுக்கு வாராந்திர கண்காணிப்பு."
      }
    }
    
    const langResponses = responses[lang as keyof typeof responses] || responses.en
    const queryLower = query.toLowerCase()
    
    if (queryLower.includes('rice') || queryLower.includes('धान') || queryLower.includes('भात') || queryLower.includes('நெல்')) {
      return langResponses.rice
    } else if (queryLower.includes('wheat') || queryLower.includes('गेहूं') || queryLower.includes('गहू') || queryLower.includes('கோதுமை')) {
      return langResponses.wheat
    } else if (queryLower.includes('cotton') || queryLower.includes('कपास') || queryLower.includes('कापूस') || queryLower.includes('பருத்தி')) {
      return langResponses.cotton
    } else if (queryLower.includes('monsoon') || queryLower.includes('मानसून') || queryLower.includes('पावसाळ') || queryLower.includes('பருவமழை')) {
      return langResponses.monsoon
    } else if (queryLower.includes('fertilizer') || queryLower.includes('खाद') || queryLower.includes('खत') || queryLower.includes('உரம்')) {
      return langResponses.fertilizer
    } else if (queryLower.includes('pest') || queryLower.includes('कीट') || queryLower.includes('कीटक') || queryLower.includes('பூச்சி')) {
      return langResponses.pest
    }
    
    // Default response
    const defaultResponses = {
      en: "I understand your farming question. For specific advice, please mention your crop type, location, and current issue. I can help with crop selection, fertilizers, pest control, irrigation, and market information.",
      hi: "मैं आपके कृषि प्रश्न को समझता हूं। विशिष्ट सलाह के लिए, कृपया अपनी फसल का प्रकार, स्थान और वर्तमान समस्या बताएं। मैं फसल चयन, खाद, कीट नियंत्रण, सिंचाई और बाजार की जानकारी में मदद कर सकता हूं।",
      mr: "मला तुमचा शेतीचा प्रश्न समजला आहे. विशिष्ट सल्ल्यासाठी, कृपया तुमच्या पिकाचा प्रकार, स्थान आणि सध्याची समस्या सांगा. मी पीक निवड, खते, कीटक नियंत्रण, पाणी पुरवठा आणि बाजार माहितीत मदत करू शकतो.",
      ta: "உங்கள் விவசாய கேள்வியை நான் புரிந்துகொள்கிறேன். குறிப்பிட்ட ஆலோசனைக்காக, உங்கள் பயிர் வகை, இடம் மற்றும் தற்போதைய பிரச்சினையைக் குறிப்பிடுங்கள். பயிர் தேர்வு, உரங்கள், பூச்சி கட்டுப்பாடு, நீர்ப்பாசனம் மற்றும் சந்தை தகவல்களில் என்னால் உதவ முடியும்."
    }
    
    return defaultResponses[lang as keyof typeof defaultResponses] || defaultResponses.en
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-green-50/30 dark:to-green-950/30">
      <main className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center space-x-2">
                  <span className="text-4xl">🌾</span>
                  <span>{t.title}</span>
                </h1>
                <p className="text-muted-foreground">{t.subtitle}</p>
              </div>
              <div className="flex items-center space-x-2">
                <Languages className="h-4 w-4 text-muted-foreground" />
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="w-36">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">🇺🇸 English</SelectItem>
                    <SelectItem value="hi">🇮🇳 हिंदी</SelectItem>
                    <SelectItem value="mr">🇮🇳 मराठी</SelectItem>
                    <SelectItem value="ta">🇮🇳 தமிழ்</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Chat Interface */}
            <div className="lg:col-span-3">
              <Card className="h-[600px] flex flex-col">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center space-x-2">
                    <MessageSquare className="w-5 h-5 text-primary" />
                    <span>Chat with AI Advisor</span>
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col p-0">
                  {/* Messages */}
                  <ScrollArea className="flex-1 px-4">
                    <div className="space-y-4 pb-4">
                      {messages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex items-start space-x-3 ${
                            message.role === "user" ? "flex-row-reverse space-x-reverse" : ""
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              message.role === "user"
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {message.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                          </div>

                          <div className={`flex-1 max-w-[80%] ${message.role === "user" ? "text-right" : ""}`}>
                            <div
                              className={`rounded-lg p-3 ${
                                message.role === "user"
                                  ? "bg-primary text-primary-foreground ml-auto"
                                  : "bg-muted text-muted-foreground"
                              }`}
                            >
                              <div className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</div>
                            </div>
                            <div
                              className={`text-xs text-muted-foreground mt-1 ${
                                message.role === "user" ? "text-right" : ""
                              }`}
                            >
                              {formatTimestamp(message.timestamp)}
                            </div>
                          </div>
                        </div>
                      ))}

                      {isLoading && (
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                            <Bot className="w-4 h-4 text-muted-foreground" />
                          </div>
                          <div className="bg-muted rounded-lg p-3">
                            <div className="flex items-center space-x-2">
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span className="text-sm text-muted-foreground">AI is thinking...</span>
                            </div>
                          </div>
                        </div>
                      )}

                      <div ref={messagesEndRef} />
                    </div>
                  </ScrollArea>

                  {/* Error Display */}
                  {error && (
                    <div className="px-4 pb-2">
                      <Alert variant="destructive">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    </div>
                  )}

                  {/* Input */}
                  <div className="border-t border-border p-4">
                    <div className="flex space-x-2">
                      <div className="flex-1 relative">
                        <Input
                          value={inputMessage}
                          onChange={(e) => setInputMessage(e.target.value)}
                          onKeyPress={handleKeyPress}
                          placeholder={t.placeholder}
                          disabled={isLoading}
                          className="pr-20"
                        />
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex space-x-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0"
                            onClick={() => setIsListening(!isListening)}
                          >
                            {isListening ? (
                              <MicOff className="h-3 w-3 text-red-500" />
                            ) : (
                              <Mic className="h-3 w-3 text-muted-foreground" />
                            )}
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0"
                          >
                            <Camera className="h-3 w-3 text-muted-foreground" />
                          </Button>
                        </div>
                      </div>
                      <Button
                        onClick={() => handleSendMessage()}
                        disabled={!inputMessage.trim() || isLoading}
                        className="px-6"
                      >
                        <Send className="w-4 h-4 mr-2" />
                        {t.send}
                      </Button>
                    </div>
                    {isListening && (
                      <div className="mt-2 text-sm text-primary flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                        <span>{t.listening}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Suggested Questions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-base">
                    <Lightbulb className="w-4 h-4 text-primary" />
                    <span>Suggested Questions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {t.suggestedQuestions.map((question, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        className="w-full text-left justify-start h-auto p-2 text-sm bg-transparent hover:bg-green-50 dark:hover:bg-green-950"
                        onClick={() => handleSendMessage(question)}
                        disabled={isLoading}
                      >
                        <span className="mr-2">🌱</span>
                        {question}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Tips */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center space-x-2">
                    <span className="text-lg">💡</span>
                    <span>{t.tips}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {t.quickTips.map((tip, index) => (
                      <div key={index} className="p-3 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100">
                            Tip {index + 1}
                          </Badge>
                        </div>
                        <p className="text-sm text-green-700 dark:text-green-300">
                          {tip}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
