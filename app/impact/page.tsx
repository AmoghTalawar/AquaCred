import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Leaf, Globe, TrendingUp, Users, MapPin, Calendar } from "lucide-react"
import Link from "next/link"

// Mock data for charts
const monthlyData = [
  { month: "Jan", credits: 45000, projects: 12 },
  { month: "Feb", credits: 52000, projects: 15 },
  { month: "Mar", credits: 48000, projects: 18 },
  { month: "Apr", credits: 61000, projects: 22 },
  { month: "May", credits: 55000, projects: 25 },
  { month: "Jun", credits: 67000, projects: 28 },
]

const ecosystemData = [
  { name: "Mangroves", value: 45, color: "#0ea5e9" },
  { name: "Seagrass", value: 30, color: "#14b8a6" },
  { name: "Salt Marsh", value: 25, color: "#22c55e" },
]

const regionData = [
  { region: "Asia Pacific", credits: 890000, projects: 45 },
  { region: "Americas", credits: 650000, projects: 32 },
  { region: "Africa", credits: 420000, projects: 28 },
  { region: "Europe", credits: 280000, projects: 18 },
]

export default function ImpactPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-slate-800">AquaCred</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/registry" className="text-slate-600 hover:text-slate-800 transition-colors">
                Registry
              </Link>
              <Link href="/impact" className="text-blue-600 font-medium">
                Impact
              </Link>
              <Link href="/about" className="text-slate-600 hover:text-slate-800 transition-colors">
                About
              </Link>
              <Button variant="outline" size="sm" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Global Impact Dashboard</h1>
          <p className="text-lg text-slate-600">Real-time insights into blue carbon conservation efforts worldwide.</p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-blue-700">2.4M</div>
                  <div className="text-sm text-blue-600">Total Carbon Credits</div>
                  <div className="text-xs text-blue-500 mt-1">tCO₂e sequestered</div>
                </div>
                <Globe className="w-12 h-12 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-teal-700">127</div>
                  <div className="text-sm text-teal-600">Active Projects</div>
                  <div className="text-xs text-teal-500 mt-1">across 23 countries</div>
                </div>
                <MapPin className="w-12 h-12 text-teal-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-green-700">45K</div>
                  <div className="text-sm text-green-600">Hectares Protected</div>
                  <div className="text-xs text-green-500 mt-1">coastal ecosystems</div>
                </div>
                <Leaf className="w-12 h-12 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-slate-700">89</div>
                  <div className="text-sm text-slate-600">Partner Organizations</div>
                  <div className="text-xs text-slate-500 mt-1">NGOs & communities</div>
                </div>
                <Users className="w-12 h-12 text-slate-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Monthly Credits Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                Monthly Credit Issuance
              </CardTitle>
              <CardDescription>Carbon credits issued over the last 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData}>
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
                    <Bar dataKey="credits" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                  </BarChart>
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
              <CardDescription>Projects by ecosystem type</CardDescription>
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
                      dataKey="value"
                    >
                      {ecosystemData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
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

        {/* Regional Impact */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Regional Impact</CardTitle>
            <CardDescription>Carbon credits and projects by region</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {regionData.map((region) => (
                <div key={region.region} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div>
                    <div className="font-semibold text-slate-800">{region.region}</div>
                    <div className="text-sm text-slate-600">{region.projects} active projects</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">{region.credits.toLocaleString()}</div>
                    <div className="text-sm text-slate-500">tCO₂e</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Recent Activity
            </CardTitle>
            <CardDescription>Latest project verifications and credit issuances</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div>
                    <div className="font-medium text-slate-800">Sundarbans Mangrove Project Verified</div>
                    <div className="text-sm text-slate-600">45,000 credits issued • West Bengal, India</div>
                  </div>
                </div>
                <Badge variant="secondary">2 hours ago</Badge>
              </div>

              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div>
                    <div className="font-medium text-slate-800">New Seagrass Project Registered</div>
                    <div className="text-sm text-slate-600">Maldives Marine Conservation • Maldives</div>
                  </div>
                </div>
                <Badge variant="secondary">5 hours ago</Badge>
              </div>

              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                  <div>
                    <div className="font-medium text-slate-800">Salt Marsh Credits Traded</div>
                    <div className="text-sm text-slate-600">18,500 credits • Florida, USA</div>
                  </div>
                </div>
                <Badge variant="secondary">1 day ago</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
