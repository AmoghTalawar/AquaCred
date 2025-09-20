import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts"
import { Shield, Leaf, ArrowLeft, TrendingUp, MapPin, Users, Globe, BarChart3, Download, Calendar } from "lucide-react"
import Link from "next/link"

// Mock data for charts
const monthlyData = [
  { month: "Jul", projects: 8, credits: 180000, ngos: 12 },
  { month: "Aug", projects: 12, credits: 245000, ngos: 15 },
  { month: "Sep", projects: 15, credits: 320000, ngos: 18 },
  { month: "Oct", projects: 18, credits: 410000, ngos: 22 },
  { month: "Nov", projects: 22, credits: 485000, ngos: 25 },
  { month: "Dec", projects: 28, credits: 580000, ngos: 28 },
]

const ecosystemData = [
  { name: "Mangroves", value: 45, credits: 1080000, color: "#0ea5e9" },
  { name: "Seagrass", value: 30, credits: 720000, color: "#14b8a6" },
  { name: "Salt Marsh", value: 20, credits: 480000, color: "#22c55e" },
  { name: "Mixed", value: 5, credits: 120000, color: "#f59e0b" },
]

const regionData = [
  { region: "Asia Pacific", projects: 45, credits: 890000, growth: 15.2 },
  { region: "Americas", projects: 32, credits: 650000, growth: 12.8 },
  { region: "Africa", projects: 28, credits: 420000, growth: 18.5 },
  { region: "Europe", projects: 18, credits: 280000, growth: 8.3 },
  { region: "Middle East", projects: 4, credits: 160000, growth: 22.1 },
]

const verificationTrends = [
  { month: "Jul", approved: 8, rejected: 2, pending: 3 },
  { month: "Aug", approved: 12, rejected: 1, pending: 4 },
  { month: "Sep", approved: 15, rejected: 3, pending: 2 },
  { month: "Oct", approved: 18, rejected: 2, pending: 5 },
  { month: "Nov", approved: 22, rejected: 1, pending: 3 },
  { month: "Dec", approved: 28, rejected: 2, pending: 8 },
]

export default function AnalyticsPage() {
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
              <Badge variant="destructive">
                <Shield className="w-3 h-3 mr-1" />
                Admin Portal
              </Badge>
            </div>

            <div className="flex items-center gap-4">
              <Select defaultValue="6months">
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3months">Last 3 Months</SelectItem>
                  <SelectItem value="6months">Last 6 Months</SelectItem>
                  <SelectItem value="1year">Last Year</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" asChild>
                <Link href="/admin/dashboard">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800 mb-2">System Analytics</h1>
              <p className="text-lg text-slate-600">
                Comprehensive insights into blue carbon project performance and trends
              </p>
            </div>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-blue-700">127</div>
                  <div className="text-sm text-blue-600">Total Projects</div>
                  <div className="text-xs text-blue-500 mt-1">+12% this month</div>
                </div>
                <MapPin className="w-12 h-12 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-green-700">2.4M</div>
                  <div className="text-sm text-green-600">Credits Issued</div>
                  <div className="text-xs text-green-500 mt-1">+18% this month</div>
                </div>
                <TrendingUp className="w-12 h-12 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-teal-700">89</div>
                  <div className="text-sm text-teal-600">Active NGOs</div>
                  <div className="text-xs text-teal-500 mt-1">+8% this month</div>
                </div>
                <Users className="w-12 h-12 text-teal-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-purple-700">23</div>
                  <div className="text-sm text-purple-600">Countries</div>
                  <div className="text-xs text-purple-500 mt-1">+2 new this month</div>
                </div>
                <Globe className="w-12 h-12 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Monthly Growth Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                Monthly Growth Trends
              </CardTitle>
              <CardDescription>Projects and credits issued over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e2e8f0",
                        borderRadius: "8px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="credits"
                      stackId="1"
                      stroke="#0ea5e9"
                      fill="#0ea5e9"
                      fillOpacity={0.6}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Ecosystem Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-teal-600" />
                Ecosystem Distribution
              </CardTitle>
              <CardDescription>Credits issued by ecosystem type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={ecosystemData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="credits"
                    >
                      {ecosystemData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${Number(value).toLocaleString()} credits`, "Credits"]} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-6 mt-4">
                {ecosystemData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-slate-600">{item.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Regional Performance */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Regional Performance</CardTitle>
            <CardDescription>Project distribution and growth by region</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {regionData.map((region) => (
                <div key={region.region} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div>
                      <div className="font-semibold text-slate-800">{region.region}</div>
                      <div className="text-sm text-slate-600">{region.projects} projects</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="text-lg font-bold text-blue-600">{region.credits.toLocaleString()}</div>
                      <div className="text-sm text-slate-500">credits issued</div>
                    </div>
                    <div className="text-right">
                      <div
                        className={`text-lg font-bold ${region.growth > 15 ? "text-green-600" : region.growth > 10 ? "text-blue-600" : "text-slate-600"}`}
                      >
                        +{region.growth}%
                      </div>
                      <div className="text-sm text-slate-500">growth</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Verification Trends */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-green-600" />
              Verification Trends
            </CardTitle>
            <CardDescription>Monthly verification outcomes and processing efficiency</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={verificationTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="approved" fill="#22c55e" name="Approved" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="pending" fill="#f59e0b" name="Pending" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="rejected" fill="#ef4444" name="Rejected" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
