import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Building2,
  Leaf,
  Bell,
  Settings,
  LogOut,
  ShoppingCart,
  TrendingUp,
  FileText,
  Target,
  Calendar,
  Award,
} from "lucide-react"
import Link from "next/link"

// Mock data
const companyData = {
  name: "EcoTech Solutions Inc.",
  totalPurchased: 125000,
  totalSpent: 1250000,
  offsetGoal: 200000,
  complianceStatus: "On Track",
  nextReportDue: "2024-03-31",
}

const recentPurchases = [
  {
    id: "PUR001",
    project: "Sundarbans Mangrove Restoration",
    credits: 15000,
    price: 150000,
    date: "2024-01-15",
    status: "completed",
  },
  {
    id: "PUR002",
    project: "Maldives Seagrass Conservation",
    credits: 8000,
    price: 88000,
    date: "2024-01-10",
    status: "completed",
  },
  {
    id: "PUR003",
    project: "Florida Salt Marsh Protection",
    credits: 5000,
    price: 55000,
    date: "2024-01-08",
    status: "pending",
  },
]

const availableCredits = [
  {
    id: "BC007",
    project: "Australian Seagrass Restoration",
    location: "Queensland, Australia",
    ecosystem: "Seagrass",
    available: 12000,
    price: 11.5,
    vintage: "2024",
  },
  {
    id: "BC008",
    project: "Kenya Coastal Restoration",
    location: "Mombasa, Kenya",
    ecosystem: "Mixed",
    available: 8500,
    price: 9.75,
    vintage: "2024",
  },
]

export default function BuyerDashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-semibold text-slate-800">AquaCred</span>
              </Link>
              <Badge variant="secondary" className="bg-green-100 text-green-700">
                <Building2 className="w-3 h-3 mr-1" />
                Corporate Portal
              </Badge>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/buyer/login">
                  <LogOut className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Welcome back, {companyData.name}</h1>
          <p className="text-lg text-slate-600">Track your carbon offset progress and discover new opportunities.</p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-green-700">{companyData.totalPurchased.toLocaleString()}</div>
                  <div className="text-sm text-green-600">Credits Purchased</div>
                </div>
                <Award className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-blue-700">${companyData.totalSpent.toLocaleString()}</div>
                  <div className="text-sm text-blue-600">Total Investment</div>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-teal-700">
                    {Math.round((companyData.totalPurchased / companyData.offsetGoal) * 100)}%
                  </div>
                  <div className="text-sm text-teal-600">Goal Progress</div>
                </div>
                <Target className="w-8 h-8 text-teal-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-slate-700">On Track</div>
                  <div className="text-sm text-slate-600">Compliance Status</div>
                </div>
                <FileText className="w-8 h-8 text-slate-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Offset Progress */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-teal-600" />
                  Carbon Offset Progress
                </CardTitle>
                <CardDescription>Track your progress towards your annual offset goal</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">
                      Annual Goal: {companyData.offsetGoal.toLocaleString()} tCO₂e
                    </span>
                    <span className="text-sm font-semibold text-slate-800">
                      {companyData.totalPurchased.toLocaleString()} / {companyData.offsetGoal.toLocaleString()}
                    </span>
                  </div>
                  <Progress value={(companyData.totalPurchased / companyData.offsetGoal) * 100} className="h-3" />
                  <div className="text-sm text-slate-600">
                    {companyData.offsetGoal - companyData.totalPurchased > 0
                      ? `${(companyData.offsetGoal - companyData.totalPurchased).toLocaleString()} tCO₂e remaining to reach your goal`
                      : "Goal achieved! Consider setting a higher target."}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Purchases */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Recent Purchases</CardTitle>
                  <CardDescription>Your latest carbon credit transactions</CardDescription>
                </div>
                <Button asChild>
                  <Link href="/buyer/marketplace">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Browse Marketplace
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentPurchases.map((purchase) => (
                    <div
                      key={purchase.id}
                      className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:shadow-sm transition-shadow"
                    >
                      <div>
                        <h3 className="font-semibold text-slate-800">{purchase.project}</h3>
                        <p className="text-sm text-slate-600">
                          {purchase.credits.toLocaleString()} credits • ${purchase.price.toLocaleString()}
                        </p>
                        <p className="text-xs text-slate-500">
                          {new Date(purchase.date).toLocaleDateString()} • Order #{purchase.id}
                        </p>
                      </div>
                      <Badge variant={purchase.status === "completed" ? "default" : "secondary"}>
                        {purchase.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/buyer/marketplace">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Browse Marketplace
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/buyer/reports">
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Reports
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/buyer/profile">
                    <Building2 className="w-4 h-4 mr-2" />
                    Company Profile
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/buyer/certificates">
                    <Award className="w-4 h-4 mr-2" />
                    View Certificates
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Available Credits Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Featured Credits</CardTitle>
                <CardDescription>High-quality credits available now</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {availableCredits.map((credit) => (
                    <div key={credit.id} className="p-3 border border-slate-200 rounded-lg">
                      <h4 className="font-semibold text-slate-800 text-sm">{credit.project}</h4>
                      <p className="text-xs text-slate-600 mb-2">{credit.location}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold text-green-600">${credit.price}/credit</span>
                        <span className="text-xs text-slate-500">{credit.available.toLocaleString()} available</span>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
                  <Link href="/buyer/marketplace">View All Credits</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Compliance Reminder */}
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-blue-800 text-sm">Compliance Report Due</h4>
                    <p className="text-blue-700 text-xs mt-1">
                      Your next sustainability report is due on{" "}
                      {new Date(companyData.nextReportDue).toLocaleDateString()}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2 border-blue-300 text-blue-700 hover:bg-blue-100 bg-transparent"
                    >
                      Prepare Report
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
