import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Shield,
  Leaf,
  Bell,
  Settings,
  LogOut,
  Users,
  MapPin,
  TrendingUp,
  Clock,
  BarChart3,
  FileCheck,
  Coins,
} from "lucide-react"
import Link from "next/link"

// Mock data
const systemStats = {
  totalProjects: 127,
  pendingVerification: 8,
  creditsIssued: 2400000,
  activeNGOs: 89,
  monthlyGrowth: 12.5,
}

const pendingProjects = [
  {
    id: "BC003",
    name: "Florida Salt Marsh Protection",
    ngo: "Everglades Conservation Alliance",
    submittedDate: "2024-01-18",
    area: "800 hectares",
    priority: "high",
  },
  {
    id: "BC004",
    name: "Australian Seagrass Restoration",
    ngo: "Great Barrier Reef Foundation",
    submittedDate: "2024-01-20",
    area: "1,500 hectares",
    priority: "medium",
  },
  {
    id: "BC005",
    name: "Philippines Mangrove Conservation",
    ngo: "Coastal Philippines Initiative",
    submittedDate: "2024-01-22",
    area: "3,200 hectares",
    priority: "high",
  },
]

const recentActivity = [
  {
    type: "verification",
    message: "BC001 - Sundarbans project verified and 45,000 credits issued",
    time: "2 hours ago",
    status: "completed",
  },
  {
    type: "submission",
    message: "BC005 - New project submitted by Coastal Philippines Initiative",
    time: "4 hours ago",
    status: "pending",
  },
  {
    type: "alert",
    message: "BC002 - Missing satellite data for verification",
    time: "6 hours ago",
    status: "attention",
  },
]

export default function AdminDashboardPage() {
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

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4" />
                <Badge variant="destructive" className="ml-1 px-1 py-0 text-xs">
                  3
                </Badge>
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/admin/login">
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
          <h1 className="text-3xl font-bold text-slate-800 mb-2">NCCR Admin Dashboard</h1>
          <p className="text-lg text-slate-600">
            System-wide oversight and verification management for blue carbon projects
          </p>
        </div>

        {/* System Stats */}
        <div className="grid md:grid-cols-5 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-blue-700">{systemStats.totalProjects}</div>
                  <div className="text-sm text-blue-600">Total Projects</div>
                </div>
                <MapPin className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-orange-700">{systemStats.pendingVerification}</div>
                  <div className="text-sm text-orange-600">Pending Review</div>
                </div>
                <Clock className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-green-700">{systemStats.creditsIssued.toLocaleString()}</div>
                  <div className="text-sm text-green-600">Credits Issued</div>
                </div>
                <Coins className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-teal-700">{systemStats.activeNGOs}</div>
                  <div className="text-sm text-teal-600">Active NGOs</div>
                </div>
                <Users className="w-8 h-8 text-teal-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-slate-700">+{systemStats.monthlyGrowth}%</div>
                  <div className="text-sm text-slate-600">Monthly Growth</div>
                </div>
                <TrendingUp className="w-8 h-8 text-slate-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Pending Verifications */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-orange-600" />
                    Pending Verifications
                  </CardTitle>
                  <CardDescription>Projects awaiting admin review and verification</CardDescription>
                </div>
                <Button asChild>
                  <Link href="/admin/verification">View All</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingProjects.map((project) => (
                    <div
                      key={project.id}
                      className="p-4 border border-slate-200 rounded-lg hover:shadow-sm transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-slate-800">{project.name}</h3>
                          <p className="text-sm text-slate-600">{project.ngo}</p>
                          <p className="text-xs text-slate-500 mt-1">
                            Submitted: {new Date(project.submittedDate).toLocaleDateString()} • {project.area}
                          </p>
                        </div>
                        <Badge variant={project.priority === "high" ? "destructive" : "secondary"}>
                          {project.priority} priority
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm text-slate-600">Project ID: {project.id}</div>
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/admin/verification/${project.id}`}>Review Project</Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions & Activity */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/admin/verification">
                    <FileCheck className="w-4 h-4 mr-2" />
                    Review Pending Projects
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/admin/credits">
                    <Coins className="w-4 h-4 mr-2" />
                    Issue Credits
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/admin/analytics">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Analytics
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/admin/ngos">
                    <Users className="w-4 h-4 mr-2" />
                    Manage NGOs
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div
                        className={`w-2 h-2 rounded-full mt-2 ${
                          activity.status === "completed"
                            ? "bg-green-500"
                            : activity.status === "pending"
                              ? "bg-blue-500"
                              : "bg-orange-500"
                        }`}
                      />
                      <div className="flex-1">
                        <p className="text-sm text-slate-800">{activity.message}</p>
                        <p className="text-xs text-slate-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* System Health */}
            <Card>
              <CardHeader>
                <CardTitle>System Health</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Verification Queue</span>
                    <span className="text-slate-800">8/15</span>
                  </div>
                  <Progress value={53} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">System Load</span>
                    <span className="text-slate-800">Normal</span>
                  </div>
                  <Progress value={35} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Data Integrity</span>
                    <span className="text-green-600">100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
