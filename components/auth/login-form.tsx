"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, Mail, Lock, Eye, EyeOff, Globe, Smartphone } from "lucide-react"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [language, setLanguage] = useState("en")
  const [loginMethod, setLoginMethod] = useState("email") // email or phone
  const router = useRouter()
  
  // Multi-language content for rural India
  const content = {
    en: {
      title: "Welcome Back, Farmer",
      subtitle: "Access your personalized farming guidance",
      email: "Email Address",
      phone: "Mobile Number",
      password: "Password",
      signIn: "Sign In",
      loading: "Signing in...",
      demoHint: "Demo: farmer@example.com / password123",
      language: "Language",
      loginWith: "Login with",
      emailOption: "Email",
      phoneOption: "Mobile",
      forgotPassword: "Forgot Password?",
      noAccount: "New to farming tech?",
      createAccount: "Create Account"
    },
    hi: {
      title: "आपका स्वागत है, किसान जी",
      subtitle: "अपने म्यक्तिगत खेती मार्गदर्शन तक पहुँचें",
      email: "ईमेल पता",
      phone: "मोबाइल नम्बर",
      password: "पासवर्ड",
      signIn: "लॉग इन करें",
      loading: "लॉग इन हो रहा है...",
      demoHint: "परीक्षण: farmer@example.com / password123",
      language: "भाषा",
      loginWith: "लॉग इन करें",
      emailOption: "ईमेल",
      phoneOption: "मोबाइल",
      forgotPassword: "पासवर्ड भूल गए?",
      noAccount: "खेती तकनीक में नए हैं?",
      createAccount: "खाता बनाएं"
    },
    mr: {
      title: "तुमचे स्वागत आहे, शेतकरी",
      subtitle: "तुमचे वैयक्तिक शेती मार्गदर्शन मिळवा",
      email: "ईमेल पत्ता",
      phone: "मोबाइल नम्बर",
      password: "पासवर्ड",
      signIn: "लॉग इन करा",
      loading: "लॉग इन होत आहे...",
      demoHint: "डेमो: farmer@example.com / password123",
      language: "भाषा",
      loginWith: "लॉग इन करा",
      emailOption: "ईमेल",
      phoneOption: "मोबाइल",
      forgotPassword: "पासवर्ड विसरला?",
      noAccount: "शेती तंत्रज्ञानात नवीन आहात?",
      createAccount: "खाते तयार करा"
    },
    ta: {
      title: "வரவேற்கிறோம், விவசாயி",
      subtitle: "உங்கள் தனிப்பட்ட விவசாய வழிகாட்டலை வாங்குங்கள்",
      email: "மின்னஞ்சல் முகவரி",
      phone: "மொபைல் எண்",
      password: "கடவுச்சொல்",
      signIn: "உள்நுழையுங்கள்",
      loading: "உள்நுழைகிறது...",
      demoHint: "அறிமுகம்: farmer@example.com / password123",
      language: "மொழி",
      loginWith: "உள்நுழையுங்கள்",
      emailOption: "மின்னஞ்சல்",
      phoneOption: "மொபைல்",
      forgotPassword: "கடவுச்சொல் மறந்துவிட்டதா?",
      noAccount: "விவசாய தகவலில் புதிதா?",
      createAccount: "கணக்கை தொடங்குங்கள்"
    }
  }
  
  const t = content[language as keyof typeof content] || content.en

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      // Simulate authentication - replace with actual auth logic
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const validCredentials = [
        { login: "farmer@example.com", password: "password123" },
        { login: "9876543210", password: "password123" },
        { login: "test@farmer.in", password: "password123" }
      ]

      const isValid = validCredentials.some(
        cred => cred.login === email && cred.password === password
      )

      if (isValid) {
        // Store auth state with language preference
        localStorage.setItem("isAuthenticated", "true")
        localStorage.setItem("userEmail", email)
        localStorage.setItem("userLanguage", language)
        router.push("/dashboard")
      } else {
        setError(language === "hi" ? "गलत ईमेल/मोबाइल या पासवर्ड" : 
                language === "mr" ? "चुकीचा ईमेल/मोबाइल किंवा पासवर्ड" :
                language === "ta" ? "தவறான மின்னஞ்சல்/மொபைல் அல்லது கடவுச்சொல்" :
                "Invalid email/mobile or password")
      }
    } catch (err) {
      setError(language === "hi" ? "कोई त्रुटि हुई। कृपया पुनः प्रयास करें।" :
              language === "mr" ? "काहीतरी चूक झाली। कृपया पुन्हा प्रयत्न करा।" :
              language === "ta" ? "மன்னிக்கவும், அடுத்த முறை தொடருங்கள்" :
              "An error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Language Selector */}
      <div className="space-y-2">
        <Label className="flex items-center space-x-2 text-sm font-medium">
          <Globe className="h-4 w-4 text-primary" />
          <span>{t.language}</span>
        </Label>
        <Select value={language} onValueChange={setLanguage}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">🇺🇸 English</SelectItem>
            <SelectItem value="hi">🇮🇳 हिंदी (Hindi)</SelectItem>
            <SelectItem value="mr">🇮🇳 मराठी (Marathi)</SelectItem>
            <SelectItem value="ta">🇮🇳 தமிழ் (Tamil)</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      {/* Login Method Selector */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">{t.loginWith}</Label>
        <div className="flex space-x-2">
          <Button
            type="button"
            variant={loginMethod === "email" ? "default" : "outline"}
            size="sm"
            className="flex-1"
            onClick={() => setLoginMethod("email")}
          >
            <Mail className="h-4 w-4 mr-2" />
            {t.emailOption}
          </Button>
          <Button
            type="button"
            variant={loginMethod === "phone" ? "default" : "outline"}
            size="sm"
            className="flex-1"
            onClick={() => setLoginMethod("phone")}
          >
            <Smartphone className="h-4 w-4 mr-2" />
            {t.phoneOption}
          </Button>
        </div>
      </div>
      
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-2">
        <Label htmlFor="email">{loginMethod === "email" ? t.email : t.phone}</Label>
        <div className="relative">
          {loginMethod === "email" ? (
            <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          ) : (
            <Smartphone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          )}
          <Input
            id="email"
            type={loginMethod === "email" ? "email" : "tel"}
            placeholder={loginMethod === "email" ? "farmer@example.com" : "+91 9876543210"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">{t.password}</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder={t.password}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-10 pr-10"
            required
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4 text-muted-foreground" />
            ) : (
              <Eye className="h-4 w-4 text-muted-foreground" />
            )}
          </Button>
        </div>
      </div>

      <div className="text-xs text-muted-foreground bg-green-50 dark:bg-green-950 p-3 rounded-lg border border-green-200 dark:border-green-800">
        <div className="flex items-center space-x-2 mb-1">
          <span className="text-lg">🌾</span>
          <strong className="text-green-700 dark:text-green-300">Demo Access:</strong>
        </div>
        <div className="space-y-1 text-green-600 dark:text-green-400">
          <div>📧 farmer@example.com</div>
          <div>📱 9876543210</div>
          <div>🔐 password123</div>
        </div>
      </div>

      <Button type="submit" className="w-full py-3" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {t.loading}
          </>
        ) : (
          <>
            <span className="mr-2">🚜</span>
            {t.signIn}
          </>
        )}
      </Button>
      
      {/* Additional Links */}
      <div className="text-center space-y-2">
        <Button variant="link" size="sm" className="text-xs text-muted-foreground">
          {t.forgotPassword}
        </Button>
        <div className="text-xs text-muted-foreground">
          {t.noAccount}{" "}
          <Button variant="link" size="sm" className="text-xs p-0 h-auto">
            {t.createAccount}
          </Button>
        </div>
      </div>
    </form>
  )
}
