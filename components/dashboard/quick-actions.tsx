import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageSquare, Camera, FileText, Settings, BarChart3, Bell } from "lucide-react"
import Link from "next/link"

export function QuickActions() {
  const actions = [
    { icon: MessageSquare, label: "Ask AI Assistant", color: "text-primary", href: "/chat" },
    { icon: Camera, label: "Crop Health Scan", color: "text-green-600", href: "/pest-detection" },
    { icon: FileText, label: "Generate Report", color: "text-blue-600", href: "/analytics" },
    { icon: BarChart3, label: "View Analytics", color: "text-purple-600", href: "/recommendations" },
    { icon: Bell, label: "Set Reminders", color: "text-accent", href: "/notifications" },
    { icon: Settings, label: "Farm Settings", color: "text-gray-600", href: "/settings" },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action, index) => (
            <Link key={index} href={action.href}>
              <Button
                variant="outline"
                className="h-auto p-4 flex flex-col items-center space-y-2 hover:bg-muted/50 bg-transparent w-full"
              >
                <action.icon className={`w-6 h-6 ${action.color}`} />
                <span className="text-xs text-center leading-tight">{action.label}</span>
              </Button>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
