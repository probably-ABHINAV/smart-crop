"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Settings,
  LogOut,
  Menu,
  Home,
  MessageSquare,
  BarChart3,
  Cloud,
  User,
  MapPin,
  TrendingUp,
  Wifi,
  Bug,
  Droplets,
  DollarSign,
  Radio,
  X,
} from "lucide-react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import { NotificationBell } from "@/components/notifications/notification-bell"

export function GlobalNavigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const authStatus = localStorage.getItem("isAuthenticated")
    setIsAuthenticated(authStatus === "true")
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("userEmail")
    router.push("/auth/login")
  }

  // Don't show navigation on home page or auth pages
  if (pathname === "/" || pathname.startsWith("/auth/")) {
    return null
  }

  // Don't show navigation if not authenticated
  if (!isAuthenticated) {
    return null
  }

  const navigationItems = [
    { href: "/dashboard", icon: Home, label: "Dashboard" },
    { href: "/farms", icon: MapPin, label: "Farms" },
    { href: "/weather", icon: Cloud, label: "Weather" },
    { href: "/sensors", icon: Wifi, label: "Sensors" },
    { href: "/pest-detection", icon: Bug, label: "Pest Control" },
    { href: "/irrigation", icon: Droplets, label: "Irrigation" },
    { href: "/finances", icon: DollarSign, label: "Finances" },
    { href: "/recommendations", icon: BarChart3, label: "Recommendations" },
    { href: "/analytics", icon: TrendingUp, label: "Analytics" },
    { href: "/chat", icon: MessageSquare, label: "AI Advisor" },
    { href: "/hardware-demo", icon: Radio, label: "Hardware" },
  ]

  const isActiveRoute = (href: string) => {
    return pathname === href || (href !== "/dashboard" && pathname.startsWith(href))
  }

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Navigation */}
          <div className="flex items-center space-x-8">
            <Link href="/dashboard" className="flex items-center space-x-2 hover:opacity-80 transition-all duration-300 hover:scale-105 group">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/10 rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                <img 
                  src="/smart-crop-logo.svg" 
                  alt="Smart-Crop Logo" 
                  className="relative h-12 w-24 sm:h-14 sm:w-28 transition-transform duration-300 group-hover:rotate-2"
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-1">
              {navigationItems.map((item) => {
                const Icon = item.icon
                const isActive = isActiveRoute(item.href)
                return (
                  <Link key={item.href} href={item.href}>
                    <Button
                      variant={isActive ? "secondary" : "ghost"}
                      className={`flex items-center space-x-2 transition-all duration-200 ${
                        isActive ? "bg-primary/10 text-primary border border-primary/20 shadow-sm" : "hover:bg-muted/50"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </Button>
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            <NotificationBell />

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center space-x-2 px-2 hover:bg-muted/50 transition-colors"
                >
                  <Avatar className="w-8 h-8 ring-2 ring-primary/20">
                    <AvatarImage src="/farmer-profile.png" />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">JD</AvatarFallback>
                  </Avatar>
                  <span className="hidden md:block font-medium">John Doe</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 shadow-lg">
                <DropdownMenuLabel className="font-semibold">My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="flex items-center cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/settings" className="flex items-center cursor-pointer">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-destructive focus:text-destructive cursor-pointer"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden hover:bg-muted/50 transition-colors relative z-50"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur absolute left-0 right-0 top-full z-50 shadow-lg">
            <nav className="flex flex-col py-4 space-y-1 max-h-[70vh] overflow-y-auto px-4">
              {navigationItems.map((item) => {
                const Icon = item.icon
                const isActive = isActiveRoute(item.href)
                return (
                  <Link key={item.href} href={item.href} onClick={() => setIsMobileMenuOpen(false)}>
                    <Button
                      variant={isActive ? "secondary" : "ghost"}
                      className={`justify-start w-full transition-all duration-200 ${
                        isActive ? "bg-primary/10 text-primary border-l-4 border-l-primary" : "hover:bg-muted/50"
                      }`}
                    >
                      <Icon className="w-4 h-4 mr-3" />
                      <span className="font-medium">{item.label}</span>
                    </Button>
                  </Link>
                )
              })}

              <div className="border-t border-border pt-4 mt-4">
                <Link href="/profile" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="ghost" className="justify-start w-full hover:bg-muted/50">
                    <User className="w-4 h-4 mr-3" />
                    Profile
                  </Button>
                </Link>
                <Link href="/settings" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="ghost" className="justify-start w-full hover:bg-muted/50">
                    <Settings className="w-4 h-4 mr-3" />
                    Settings
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
