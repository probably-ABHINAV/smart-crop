import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { DollarSign, TrendingUp, TrendingDown, PlusCircle, Receipt, Target } from "lucide-react"

export default function FinancesPage() {
  const expenses = [
    { id: 1, category: "Seeds", amount: 1250, date: "2024-01-15", description: "Tomato seeds for Field A" },
    { id: 2, category: "Fertilizer", amount: 890, date: "2024-01-20", description: "Organic fertilizer" },
    { id: 3, category: "Equipment", amount: 2500, date: "2024-01-25", description: "Irrigation system upgrade" },
    { id: 4, category: "Labor", amount: 1800, date: "2024-02-01", description: "Seasonal workers" },
    { id: 5, category: "Utilities", amount: 450, date: "2024-02-05", description: "Electricity and water" },
  ]

  const revenue = [
    { id: 1, crop: "Tomatoes", amount: 4500, date: "2024-02-10", quantity: "500 kg", buyer: "Local Market" },
    { id: 2, crop: "Lettuce", amount: 1200, date: "2024-02-12", quantity: "200 kg", buyer: "Restaurant Chain" },
    { id: 3, crop: "Carrots", amount: 800, date: "2024-02-15", quantity: "150 kg", buyer: "Grocery Store" },
  ]

  const budgets = [
    { category: "Seeds", budgeted: 2000, spent: 1250, percentage: 62.5 },
    { category: "Fertilizer", budgeted: 1500, spent: 890, percentage: 59.3 },
    { category: "Equipment", budgeted: 3000, spent: 2500, percentage: 83.3 },
    { category: "Labor", budgeted: 2500, spent: 1800, percentage: 72.0 },
    { category: "Utilities", budgeted: 800, spent: 450, percentage: 56.3 },
  ]

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const totalRevenue = revenue.reduce((sum, rev) => sum + rev.amount, 0)
  const netProfit = totalRevenue - totalExpenses

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Financial Management</h1>
          <p className="text-gray-600 mt-2">Track expenses, revenue, and profitability</p>
        </div>
        <Button>
          <PlusCircle className="w-4 h-4 mr-2" />
          Add Transaction
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-50 rounded-lg">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-green-600">${totalRevenue.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-50 rounded-lg">
                <Receipt className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Expenses</p>
                <p className="text-2xl font-bold text-red-600">${totalExpenses.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${netProfit >= 0 ? "bg-green-50" : "bg-red-50"}`}>
                {netProfit >= 0 ? (
                  <TrendingUp className="w-6 h-6 text-green-600" />
                ) : (
                  <TrendingDown className="w-6 h-6 text-red-600" />
                )}
              </div>
              <div>
                <p className="text-sm text-gray-600">Net Profit</p>
                <p className={`text-2xl font-bold ${netProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
                  ${Math.abs(netProfit).toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Profit Margin</p>
                <p className="text-2xl font-bold text-blue-600">
                  {totalRevenue > 0 ? ((netProfit / totalRevenue) * 100).toFixed(1) : 0}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="budget">Budget Tracking</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Trends</CardTitle>
                <CardDescription>Revenue vs Expenses over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-gray-500">
                  Financial trends chart would be displayed here
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Expense Breakdown</CardTitle>
                <CardDescription>Spending by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {budgets.map((budget, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{budget.category}</span>
                        <span>
                          ${budget.spent} / ${budget.budgeted}
                        </span>
                      </div>
                      <Progress value={budget.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="expenses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Expenses</CardTitle>
              <CardDescription>Track your farm spending</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {expenses.map((expense) => (
                  <div key={expense.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-red-50 rounded-lg">
                        <Receipt className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <p className="font-medium">{expense.description}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Badge variant="outline">{expense.category}</Badge>
                          <span>{expense.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-red-600">${expense.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Sales</CardTitle>
              <CardDescription>Track your farm income</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {revenue.map((sale) => (
                  <div key={sale.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-green-50 rounded-lg">
                        <DollarSign className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">
                          {sale.crop} - {sale.quantity}
                        </p>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <span>{sale.buyer}</span>
                          <span>•</span>
                          <span>{sale.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">${sale.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="budget" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Budget vs Actual</CardTitle>
              <CardDescription>Monitor spending against your budget</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {budgets.map((budget, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">{budget.category}</h4>
                      <Badge
                        variant={
                          budget.percentage > 90 ? "destructive" : budget.percentage > 75 ? "default" : "secondary"
                        }
                      >
                        {budget.percentage.toFixed(1)}% used
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Spent: ${budget.spent}</span>
                        <span>Budget: ${budget.budgeted}</span>
                      </div>
                      <Progress value={budget.percentage} className="h-3" />
                      <div className="flex justify-between text-sm">
                        <span className={budget.percentage > 90 ? "text-red-600" : "text-green-600"}>
                          ${budget.budgeted - budget.spent} remaining
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
