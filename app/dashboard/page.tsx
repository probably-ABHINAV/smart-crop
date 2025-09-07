import { WeatherWidget } from "@/components/dashboard/weather-widget"
import { CropRecommendations } from "@/components/dashboard/crop-recommendations"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { RecentAlerts } from "@/components/dashboard/recent-alerts"
import { CropHealthOverview } from "@/components/dashboard/crop-health-overview"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Good morning, John!</h1>
          <p className="text-muted-foreground">Here's what's happening with your crops today.</p>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <WeatherWidget />
            <CropHealthOverview />
            <CropRecommendations />
          </div>

          {/* Right Column - Sidebar Content */}
          <div className="space-y-6">
            <QuickActions />
            <RecentAlerts />
          </div>
        </div>
      </main>
    </div>
  )
}
