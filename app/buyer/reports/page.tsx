import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Building2, Leaf, ArrowLeft, Download, FileText, TrendingUp, Award, Target, Globe } from "lucide-react"
import Link from "next/link"

// Mock data
const monthlyPurchases = [
  { month: "Jul", credits: 8000, spent: 92000 },
  { month: "Aug", credits: 12000, spent: 138000 },
  { month: "Sep", credits: 15000, spent: 172500 },
  { month: "Oct", credits: 18000, spent: 207000 },
  { month: "Nov", credits: 22000, spent: 253000 },
  { month: "Dec", credits: 28000, spent: 322000 },
]

const ecosystemBreakdown = [
  { name: "Mangroves", credits: 45000, percentage: 45, color: "#0ea5e9" },
  { name: "Seagrass", credits: 35000, percentage: 35, color: "#14b8a6" },
  { name: "Salt Marsh", credits: 20000, percentage: 20, color: "#22c55e" },
]

const impactMetrics = {
  totalCredits: 125000,
  totalSpent: 1250000,
  co2Offset: 125000,
  projectsSupported: 8,
  countriesImpacted: 5,
  averagePrice: 10.0,
}

const certificates = [
  {
    id: "CERT001",
    project: "Sundarbans Mangrove Restoration",
    credits: 15000,
    date: "2024-01-15",
    status: "issued",
  },
  {
    id: "CERT002",
    project: "Maldives Seagrass Conservation",
    credits: 8000,
    date: "2024-01-10",
    status: "issued",
  },
  {
    id: "CERT003",
    project: "Florida Salt Marsh Protection",
    credits: 5000,
    date: "2024-01-08",
    status: "pending",
  },
]

export default function ReportsPage() {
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

            <div className="flex items-center gap-4">
              <Select defaultValue="2024">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" asChild>
                <Link href="/buyer/dashboard">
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
              <h1 className="text-3xl font-bold text-slate-800 mb-2">Sustainability Reports</h1>
              <p className="text-lg text-slate-600">Track your carbon offset impact and generate compliance reports</p>
            </div>
            <Button className="bg-green-600 hover:bg-green-700">
              <Download className="w-4 h-4 mr-2" />
              Export Full Report
            </Button>
          </div>
        </div>

        {/* Impact Summary */}
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-green-700">{impactMetrics.totalCredits.toLocaleString()}</div>
              <div className="text-sm text-green-600">Total Credits</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-blue-700">${impactMetrics.totalSpent.toLocaleString()}</div>
              <div className="text-sm text-blue-600">Total Investment</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-teal-700">{impactMetrics.co2Offset.toLocaleString()}</div>
              <div className="text-sm text-teal-600">tCO₂e Offset</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-purple-700">{impactMetrics.projectsSupported}</div>
              <div className="text-sm text-purple-600">Projects Supported</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-orange-700">{impactMetrics.countriesImpacted}</div>
              <div className="text-sm text-orange-600">Countries Impacted</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-slate-200">
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-slate-700">${impactMetrics.averagePrice}</div>
              <div className="text-sm text-slate-600">Avg. Price/Credit</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="impact">Impact Analysis</TabsTrigger>
            <TabsTrigger value="certificates">Certificates</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Monthly Purchases Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                    Monthly Purchase Trends
                  </CardTitle>
                  <CardDescription>Credits purchased and spending over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={monthlyPurchases}>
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
                        <Bar dataKey="credits" fill="#22c55e" radius={[4, 4, 0, 0]} />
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
                    Ecosystem Portfolio
                  </CardTitle>
                  <CardDescription>Distribution of credits by ecosystem type</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={ecosystemBreakdown}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={120}
                          paddingAngle={5}
                          dataKey="credits"
                        >
                          {ecosystemBreakdown.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`${Number(value).toLocaleString()} credits`, "Credits"]} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-6 mt-4">
                    {ecosystemBreakdown.map((item) => (
                      <div key={item.name} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-sm text-slate-600">
                          {item.name} ({item.percentage}%)
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Impact Analysis Tab */}
          <TabsContent value="impact">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Environmental Impact</CardTitle>
                  <CardDescription>Your contribution to blue carbon conservation</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center p-6 bg-green-50 rounded-lg border border-green-200">
                    <div className="text-4xl font-bold text-green-700 mb-2">125,000</div>
                    <div className="text-green-600 mb-1">tonnes CO₂ equivalent offset</div>
                    <div className="text-sm text-green-500">
                      Equivalent to removing 27,000 cars from the road for a year
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                      <span className="text-slate-600">Coastal ecosystems protected</span>
                      <span className="font-semibold text-slate-800">12,500 hectares</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                      <span className="text-slate-600">Marine biodiversity supported</span>
                      <span className="font-semibold text-slate-800">8 critical habitats</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                      <span className="text-slate-600">Local communities benefited</span>
                      <span className="font-semibold text-slate-800">15,000+ people</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>SDG Alignment</CardTitle>
                  <CardDescription>UN Sustainable Development Goals supported</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 border border-slate-200 rounded-lg text-center">
                      <div className="text-2xl font-bold text-blue-600 mb-1">SDG 13</div>
                      <div className="text-sm text-slate-600">Climate Action</div>
                    </div>
                    <div className="p-4 border border-slate-200 rounded-lg text-center">
                      <div className="text-2xl font-bold text-teal-600 mb-1">SDG 14</div>
                      <div className="text-sm text-slate-600">Life Below Water</div>
                    </div>
                    <div className="p-4 border border-slate-200 rounded-lg text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">SDG 15</div>
                      <div className="text-sm text-slate-600">Life on Land</div>
                    </div>
                    <div className="p-4 border border-slate-200 rounded-lg text-center">
                      <div className="text-2xl font-bold text-orange-600 mb-1">SDG 8</div>
                      <div className="text-sm text-slate-600">Decent Work</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Certificates Tab */}
          <TabsContent value="certificates">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-green-600" />
                    Offset Certificates
                  </CardTitle>
                  <CardDescription>Download official certificates for your carbon offset purchases</CardDescription>
                </div>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Download All
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {certificates.map((cert) => (
                    <div
                      key={cert.id}
                      className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:shadow-sm transition-shadow"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                          <Award className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-800">{cert.project}</h3>
                          <p className="text-sm text-slate-600">
                            {cert.credits.toLocaleString()} credits • {new Date(cert.date).toLocaleDateString()}
                          </p>
                          <p className="text-xs text-slate-500">Certificate ID: {cert.id}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={cert.status === "issued" ? "default" : "secondary"}>{cert.status}</Badge>
                        {cert.status === "issued" && (
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-600" />
                    Compliance Status
                  </CardTitle>
                  <CardDescription>Track your regulatory and voluntary commitments</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="font-semibold text-green-800">Net Zero Commitment</span>
                    </div>
                    <p className="text-sm text-green-700">On track to meet 2030 targets</p>
                    <div className="mt-2">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Progress</span>
                        <span>62%</span>
                      </div>
                      <div className="w-full bg-green-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: "62%" }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="font-semibold text-blue-800">SBTi Validation</span>
                    </div>
                    <p className="text-sm text-blue-700">Science-based targets approved</p>
                  </div>

                  <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                      <span className="font-semibold text-orange-800">CDP Reporting</span>
                    </div>
                    <p className="text-sm text-orange-700">Next submission due: March 31, 2024</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-slate-600" />
                    Report Templates
                  </CardTitle>
                  <CardDescription>Download pre-formatted reports for various standards</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="w-4 h-4 mr-2" />
                    GRI Standards Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="w-4 h-4 mr-2" />
                    CDP Climate Change Response
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="w-4 h-4 mr-2" />
                    TCFD Disclosure Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="w-4 h-4 mr-2" />
                    Annual Sustainability Summary
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="w-4 h-4 mr-2" />
                    Offset Certificate Bundle
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
