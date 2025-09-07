"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Cloud,
  Sprout,
  MessageSquare,
  BarChart3,
  Bug,
  Scissors as Sensors,
  ArrowRight,
  CheckCircle,
  Star,
  Users,
  TrendingUp,
  Shield,
  Zap,
  Globe,
  Award,
  Quote,
  Menu,
  X,
  Play,
} from "lucide-react"
import { useState } from "react"

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-md animate-pulse"></div>
                <Sprout className="relative h-8 w-8 sm:h-9 sm:w-9 text-primary animate-float" />
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-bold text-gradient">CropAdvisor</span>
                <Badge
                  variant="secondary"
                  className="ml-1 sm:ml-2 text-xs hidden sm:inline-flex bg-primary text-primary-foreground border-primary/20"
                >
                  AI-Powered
                </Badge>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {["Features", "Solutions", "Success Stories", "Pricing"].map((item, index) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </nav>

            <div className="flex items-center space-x-2 sm:space-x-4">
              <Button variant="ghost" size="sm" asChild className="hidden md:inline-flex hover:bg-primary/5">
                <Link href="/auth/login">Sign In</Link>
              </Button>
              <Button
                size="sm"
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs sm:text-sm px-3 sm:px-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <Link href="/auth/login">
                  <span className="hidden sm:inline">Start Free Trial</span>
                  <span className="sm:hidden">Trial</span>
                  <ArrowRight className="ml-1 sm:ml-2 h-3 w-3 sm:h-4 sm:w-4" />
                </Link>
              </Button>

              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden hover:bg-primary/5"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t border-border/40 animate-fade-in-up">
              <nav className="flex flex-col space-y-4 pt-4">
                {["Features", "Solutions", "Success Stories", "Pricing"].map((item) => (
                  <Link
                    key={item}
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item}
                  </Link>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="w-fit bg-transparent border-primary/20 hover:bg-primary/5"
                >
                  <Link href="/auth/login">Sign In</Link>
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      <section className="relative overflow-hidden gradient-mesh">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(21,128,61,0.1),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(132,204,22,0.1),transparent_70%)]" />

        <div className="relative container mx-auto px-4 sm:px-6 py-20 sm:py-28 lg:py-36">
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs sm:text-sm font-medium mb-8 animate-fade-in-up border border-primary/20">
              <Zap className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="text-primary-foreground bg-primary px-2 py-0.5 rounded-full">
                Trusted by 10,000+ farmers worldwide
              </span>
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-balance mb-8 animate-fade-in-up leading-[0.9]">
              Transform Your Farm with{" "}
              <span className="text-gradient relative">
                AI-Powered
                <div className="absolute inset-0 animate-shimmer"></div>
              </span>{" "}
              Intelligence
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground text-balance mb-12 max-w-4xl mx-auto leading-relaxed animate-fade-in-up px-4 sm:px-0">
              Maximize yields, reduce costs, and make data-driven decisions with our comprehensive agricultural
              platform. Join the farming revolution today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center animate-fade-in-up px-4 sm:px-0 mb-12">
              <Button
                size="lg"
                asChild
                className="w-full sm:w-auto text-base sm:text-lg px-8 sm:px-12 py-4 sm:py-6 bg-primary hover:bg-primary/90 text-primary-foreground shadow-2xl shadow-primary/25 hover:shadow-3xl hover:scale-105 transition-all duration-300"
              >
                <Link href="/auth/login">
                  Start Your Free Trial
                  <ArrowRight className="ml-2 sm:ml-3 h-5 w-5 sm:h-6 sm:w-6" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="w-full sm:w-auto text-base sm:text-lg px-8 sm:px-12 py-4 sm:py-6 border-2 border-primary/20 hover:bg-primary/5 bg-transparent hover:scale-105 transition-all duration-300 group"
              >
                <Link href="#demo">
                  <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  Watch 2-Min Demo
                </Link>
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-8 text-xs sm:text-sm text-muted-foreground">
              {["No credit card required", "14-day free trial", "Cancel anytime"].map((text, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 animate-slide-in-left"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 sm:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 sm:mb-24">
            <Badge variant="outline" className="mb-6 border-primary/20 text-primary">
              Platform Features
            </Badge>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-balance px-4 sm:px-0">
              Everything You Need for <span className="text-primary">Smart Farming</span>
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-4xl mx-auto text-balance px-4 sm:px-0 leading-relaxed">
              Comprehensive AI-powered tools and insights to revolutionize your agricultural operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
            {[
              {
                icon: Cloud,
                title: "Weather Intelligence",
                description:
                  "Hyperlocal weather forecasts, alerts, and climate insights powered by satellite data and ML algorithms",
                color: "blue",
                gradient: "from-blue-500/10 to-blue-600/5",
              },
              {
                icon: Sprout,
                title: "AI Crop Recommendations",
                description:
                  "Intelligent crop selection and rotation suggestions based on soil analysis, market trends, and climate data",
                color: "primary",
                gradient: "from-primary/10 to-primary/5",
              },
              {
                icon: MessageSquare,
                title: "Expert Advisory Chat",
                description:
                  "24/7 AI agricultural assistant trained on decades of farming knowledge and best practices",
                color: "accent",
                gradient: "from-accent/10 to-accent/5",
              },
              {
                icon: Sensors,
                title: "IoT Sensor Integration",
                description: "Real-time monitoring of soil moisture, pH levels, temperature, and crop health metrics",
                color: "orange",
                gradient: "from-orange-500/10 to-orange-600/5",
              },
              {
                icon: Bug,
                title: "Pest & Disease Detection",
                description:
                  "Computer vision-powered identification of pests and diseases with treatment recommendations",
                color: "red",
                gradient: "from-red-500/10 to-red-600/5",
              },
              {
                icon: BarChart3,
                title: "Advanced Analytics",
                description: "Comprehensive dashboards with yield predictions, ROI analysis, and performance insights",
                color: "indigo",
                gradient: "from-indigo-500/10 to-indigo-600/5",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="group border-2 border-border/40 hover:border-primary/30 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-card/50 backdrop-blur-sm animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="p-6 sm:p-8">
                  <div
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.gradient} mb-6 w-fit group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon
                      className={`h-6 w-6 sm:h-8 sm:w-8 text-${feature.color === "primary" ? "primary" : feature.color === "accent" ? "accent" : feature.color + "-500"}`}
                    />
                  </div>
                  <CardTitle className="text-lg sm:text-xl mb-4 group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="success-stories" className="py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 sm:mb-24">
            <Badge variant="outline" className="mb-6 border-primary/20 text-primary">
              Success Stories
            </Badge>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 px-4 sm:px-0">
              Trusted by Farmers <span className="text-primary">Worldwide</span>
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto px-4 sm:px-0">
              Real results from real farmers who transformed their operations with CropAdvisor
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
            {[
              {
                quote:
                  "CropAdvisor increased our yield by 35% in just one season. The AI recommendations are incredibly accurate and have transformed how we make farming decisions.",
                author: "Sarah Johnson",
                role: "Organic Farm Owner",
                location: "Iowa, USA",
                avatar: "SJ",
              },
              {
                quote:
                  "The pest detection feature saved our entire corn crop. Early detection meant we could act fast and prevent what could have been a devastating loss.",
                author: "Miguel Rodriguez",
                role: "Agricultural Cooperative",
                location: "California, USA",
                avatar: "MR",
              },
              {
                quote:
                  "Water usage optimization helped us reduce irrigation costs by 40% while maintaining quality. The ROI was immediate and substantial.",
                author: "David Chen",
                role: "Sustainable Farming",
                location: "Oregon, USA",
                avatar: "DC",
              },
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="p-6 sm:p-8 border-2 border-border/40 hover:border-primary/30 transition-all duration-300 hover:shadow-xl bg-card/50 backdrop-blur-sm animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-start space-x-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-accent text-accent" />
                  ))}
                </div>
                <Quote className="h-6 w-6 sm:h-8 sm:w-8 text-primary/20 mb-4" />
                <p className="text-base sm:text-lg mb-8 leading-relaxed text-foreground">"{testimonial.quote}"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-sm sm:text-base text-foreground">{testimonial.author}</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">{testimonial.role}</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">{testimonial.location}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 gradient-mesh">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="animate-slide-in-left">
              <Badge variant="outline" className="mb-6 border-primary/20 text-primary">
                Proven Results
              </Badge>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-balance">
                Increase Your Yield by Up to <span className="text-primary">40%</span>
              </h2>
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed">
                Join over 10,000 farmers who have transformed their operations with our AI-powered agricultural
                platform. See measurable results in your first season.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { icon: TrendingUp, label: "Increase yield", value: "40%", color: "text-green-600" },
                  { icon: Shield, label: "Reduce crop losses", value: "30%", color: "text-blue-600" },
                  { icon: Globe, label: "Optimize water usage", value: "45%", color: "text-cyan-600" },
                  { icon: Award, label: "Boost profitability", value: "35%", color: "text-primary" },
                ].map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="p-3 bg-primary/10 rounded-xl">
                      <benefit.icon className={`h-6 w-6 ${benefit.color}`} />
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl font-bold text-primary">{benefit.value}</div>
                      <div className="text-sm text-muted-foreground">{benefit.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              <Button
                size="lg"
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <Link href="/auth/login">
                  Start Your Success Story
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-6 animate-slide-in-right">
              {[
                { value: "10K+", label: "Active Farmers", icon: Users, color: "text-blue-600" },
                { value: "2.5M+", label: "Acres Managed", icon: Globe, color: "text-green-600" },
                { value: "98%", label: "Satisfaction Rate", icon: Award, color: "text-primary" },
                { value: "24/7", label: "AI Support", icon: MessageSquare, color: "text-accent" },
              ].map((stat, index) => (
                <Card
                  key={index}
                  className="p-6 sm:p-8 text-center border-2 border-border/40 hover:border-primary/30 transition-all duration-300 group bg-card/50 backdrop-blur-sm hover:shadow-xl animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <stat.icon
                    className={`h-8 w-8 ${stat.color} mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                  />
                  <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-primary via-primary/90 to-accent text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="relative container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance animate-fade-in-up">
            Ready to Transform Your Farm?
          </h2>
          <p className="text-xl md:text-2xl mb-12 opacity-90 max-w-4xl mx-auto text-balance animate-fade-in-up">
            Join the agricultural revolution and start making data-driven decisions that increase your profitability
            today.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up">
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="text-lg px-12 py-6 bg-white text-primary hover:bg-white/90 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105"
            >
              <Link href="/auth/login">
                Start Free Trial Now
                <ArrowRight className="ml-3 h-6 w-6" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="text-lg px-12 py-6 border-2 border-white/30 text-white hover:bg-white/10 bg-transparent hover:scale-105 transition-all duration-300"
            >
              <Link href="#contact">Schedule Demo</Link>
            </Button>
          </div>

          <p className="text-sm opacity-75 mt-8 animate-fade-in-up">
            No setup fees • 14-day free trial • Cancel anytime
          </p>
        </div>
      </section>

      <footer className="border-t border-border/40 bg-secondary/20 py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-md"></div>
                  <Sprout className="relative h-8 w-8 text-primary" />
                </div>
                <span className="text-2xl font-bold text-gradient">CropAdvisor</span>
              </div>
              <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
                Empowering farmers worldwide with AI-powered agricultural intelligence for sustainable and profitable
                farming.
              </p>
              <div className="flex space-x-4">
                <Button variant="outline" size="sm" className="border-primary/20 hover:bg-primary/5 bg-transparent">
                  Follow Us
                </Button>
                <Button variant="outline" size="sm" className="border-primary/20 hover:bg-primary/5 bg-transparent">
                  Newsletter
                </Button>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-6 text-foreground">Platform</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                {["Features", "Pricing", "API", "Integrations"].map((item) => (
                  <div key={item}>
                    <Link href="#" className="hover:text-primary transition-colors duration-300">
                      {item}
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-6 text-foreground">Support</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                {["Help Center", "Contact Us", "Privacy Policy", "Terms of Service"].map((item) => (
                  <div key={item}>
                    <Link href="#" className="hover:text-primary transition-colors duration-300">
                      {item}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 CropAdvisor. All rights reserved. Built with ❤️ for farmers worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
