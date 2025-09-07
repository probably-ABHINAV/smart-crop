"use client"

import { useState } from "react"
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
} from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { NotificationBell } from "@/components/notifications/notification-bell"

export function DashboardHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("userEmail")
    router.push("/auth/login")
  }

  return (
    <header className="bg-card border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Navigation */}
          <div className="flex items-center space-x-8">
            <Link href="/dashboard" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">SC</span>
              </div>
              <span className="font-bold text-lg text-primary">Smart Crop</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">
              <Link href="/dashboard">
                <Button variant="ghost" className="flex items-center space-x-2">
                  <Home className="w-4 h-4" />
                  <span>Dashboard</span>
                </Button>
              </Link>
              <Link href="/farms">
                <Button variant="ghost" className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>Farms</span>
                </Button>
              </Link>
              <Link href="/weather">
                <Button variant="ghost" className="flex items-center space-x-2">
                  <Cloud className="w-4 h-4" />
                  <span>Weather</span>
                </Button>
              </Link>
              <Link href="/sensors">
                <Button variant="ghost" className="flex items-center space-x-2">
                  <Wifi className="w-4 h-4" />
                  <span>Sensors</span>
                </Button>
              </Link>
              <Link href="/pest-detection">
                <Button variant="ghost" className="flex items-center space-x-2">
                  <Bug className="w-4 h-4" />
                  <span>Pest Control</span>
                </Button>
              </Link>
              <Link href="/irrigation">
                <Button variant="ghost" className="flex items-center space-x-2">
                  <Droplets className="w-4 h-4" />
                  <span>Irrigation</span>
                </Button>
              </Link>
              <Link href="/finances">
                <Button variant="ghost" className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4" />
                  <span>Finances</span>
                </Button>
              </Link>
              <Link href="/recommendations">
                <Button variant="ghost" className="flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4" />
                  <span>Recommendations</span>
                </Button>
              </Link>
              <Link href="/analytics">
                <Button variant="ghost" className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>Analytics</span>
                </Button>
              </Link>
              <Link href="/chat">
                <Button variant="ghost" className="flex items-center space-x-2">
                  <MessageSquare className="w-4 h-4" />
                  <span>AI Advisor</span>
                </Button>
              </Link>
              <Link href="/hardware-demo">
                <Button variant="ghost" className="flex items-center space-x-2">
                  <Radio className="w-4 h-4" />
                  <span>Hardware</span>
                </Button>
              </Link>
            </nav>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            <NotificationBell />

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2 px-2">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="/farmer-profile.png" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <span className="hidden md:block">John Doe</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="flex items-center">
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/settings" className="flex items-center">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4">
            <nav className="flex flex-col space-y-2">
              <Link href="/dashboard">
                <Button variant="ghost" className="justify-start w-full">
                  <Home className="w-4 h-4 mr-2" />
                  Dashboard
                </Button>
              </Link>
              <Link href="/farms">
                <Button variant="ghost" className="justify-start w-full">
                  <MapPin className="w-4 h-4 mr-2" />
                  Farms
                </Button>
              </Link>
              <Link href="/weather">
                <Button variant="ghost" className="justify-start w-full">
                  <Cloud className="w-4 h-4 mr-2" />
                  Weather
                </Button>
              </Link>
              <Link href="/sensors">
                <Button variant="ghost" className="justify-start w-full">
                  <Wifi className="w-4 h-4 mr-2" />
                  Sensors
                </Button>
              </Link>
              <Link href="/pest-detection">
                <Button variant="ghost" className="justify-start w-full">
                  <Bug className="w-4 h-4 mr-2" />
                  Pest Control
                </Button>
              </Link>
              <Link href="/irrigation">
                <Button variant="ghost" className="justify-start w-full">
                  <Droplets className="w-4 h-4 mr-2" />
                  Irrigation
                </Button>
              </Link>
              <Link href="/finances">
                <Button variant="ghost" className="justify-start w-full">
                  <DollarSign className="w-4 h-4 mr-2" />
                  Finances
                </Button>
              </Link>
              <Link href="/recommendations">
                <Button variant="ghost" className="justify-start w-full">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Recommendations
                </Button>
              </Link>
              <Link href="/analytics">
                <Button variant="ghost" className="justify-start w-full">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Analytics
                </Button>
              </Link>
              <Link href="/chat">
                <Button variant="ghost" className="justify-start w-full">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  AI Advisor
                </Button>
              </Link>
              <Link href="/hardware-demo">
                <Button variant="ghost" className="justify-start w-full">
                  <Radio className="w-4 h-4 mr-2" />
                  Hardware Demo
                </Button>
              </Link>
              <Link href="/profile">
                <Button variant="ghost" className="justify-start w-full">
                  <User className="w-4 h-4 mr-2" />
                  Profile
                </Button>
              </Link>
              <Link href="/settings">
                <Button variant="ghost" className="justify-start w-full">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
