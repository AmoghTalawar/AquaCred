import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Shield,
  Leaf,
  ArrowLeft,
  Search,
  Filter,
  FileCheck,
  AlertTriangle,
  Clock,
  CheckCircle,
  MapPin,
  Calendar,
  ExternalLink,
} from "lucide-react"
import Link from "next/link"

// Mock data
const projects = [
  {
    id: "BC003",
    name: "Florida Salt Marsh Protection",
    ngo: "Everglades Conservation Alliance",
    location: "Florida, USA",
    ecosystem: "Salt Marsh",
    area: "800 hectares",
    submittedDate: "2024-01-18",
    status: "pending_review",
    priority: "high",
    completeness: 85,
    estimatedCredits: 18500,
  },
  {
    id: "BC004",
    name: "Australian Seagrass Restoration",
    ngo: "Great Barrier Reef Foundation",
    location: "Queensland, Australia",
    ecosystem: "Seagrass",
    area: "1,500 hectares",
    submittedDate: "2024-01-20",
    status: "under_review",
    priority: "medium",
    completeness: 92,
    estimatedCredits: 35000,
  },
  {
    id: "BC005",
    name: "Philippines Mangrove Conservation",
    ngo: "Coastal Philippines Initiative",
    location: "Palawan, Philippines",
    ecosystem: "Mangroves",
    area: "3,200 hectares",
    submittedDate: "2024-01-22",
    status: "pending_review",
    priority: "high",
    completeness: 78,
    estimatedCredits: 65000,
  },
  {
    id: "BC006",
    name: "Kenya Coastal Restoration",
    ngo: "East Africa Marine Foundation",
    location: "Mombasa, Kenya",
    ecosystem: "Mixed",
    area: "2,100 hectares",
    submittedDate: "2024-01-25",
    status: "data_incomplete",
    priority: "medium",
    completeness: 45,
    estimatedCredits: 42000,
  },
]

export default function VerificationPage() {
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

            <Button variant="outline" asChild>
              <Link href="/admin/dashboard">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Project Verification</h1>
          <p className="text-lg text-slate-600">Review and verify blue carbon projects for credit issuance</p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filter Projects
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-5 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <Input placeholder="Search projects..." className="pl-10" />
              </div>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending_review">Pending Review</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                  <SelectItem value="data_incomplete">Data Incomplete</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value="high">High Priority</SelectItem>
                  <SelectItem value="medium">Medium Priority</SelectItem>
                  <SelectItem value="low">Low Priority</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Ecosystem" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Ecosystems</SelectItem>
                  <SelectItem value="mangroves">Mangroves</SelectItem>
                  <SelectItem value="seagrass">Seagrass</SelectItem>
                  <SelectItem value="saltmarsh">Salt Marsh</SelectItem>
                  <SelectItem value="mixed">Mixed</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Region" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regions</SelectItem>
                  <SelectItem value="asia">Asia Pacific</SelectItem>
                  <SelectItem value="americas">Americas</SelectItem>
                  <SelectItem value="africa">Africa</SelectItem>
                  <SelectItem value="europe">Europe</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Verification Queue Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-orange-700">8</div>
                  <div className="text-sm text-orange-600">Pending Review</div>
                </div>
                <Clock className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-blue-700">3</div>
                  <div className="text-sm text-blue-600">Under Review</div>
                </div>
                <FileCheck className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-red-700">2</div>
                  <div className="text-sm text-red-600">Data Incomplete</div>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-green-700">15</div>
                  <div className="text-sm text-green-600">Approved This Month</div>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Project Cards */}
        <div className="grid lg:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-slate-800">{project.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1 mt-1">
                      <MapPin className="w-4 h-4" />
                      {project.location}
                    </CardDescription>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Badge
                      variant={
                        project.status === "pending_review"
                          ? "secondary"
                          : project.status === "under_review"
                            ? "default"
                            : project.status === "data_incomplete"
                              ? "destructive"
                              : "default"
                      }
                    >
                      {project.status.replace("_", " ")}
                    </Badge>
                    <Badge variant={project.priority === "high" ? "destructive" : "secondary"} className="text-xs">
                      {project.priority} priority
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-slate-500">Project ID:</span>
                      <div className="font-mono text-slate-800">{project.id}</div>
                    </div>
                    <div>
                      <span className="text-slate-500">NGO:</span>
                      <div className="text-slate-800">{project.ngo}</div>
                    </div>
                    <div>
                      <span className="text-slate-500">Ecosystem:</span>
                      <div className="text-slate-800">{project.ecosystem}</div>
                    </div>
                    <div>
                      <span className="text-slate-500">Area:</span>
                      <div className="text-slate-800">{project.area}</div>
                    </div>
                  </div>

                  {/* Completeness Progress */}
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-600">Data Completeness</span>
                      <span className="text-slate-800">{project.completeness}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          project.completeness >= 80
                            ? "bg-green-500"
                            : project.completeness >= 60
                              ? "bg-orange-500"
                              : "bg-red-500"
                        }`}
                        style={{ width: `${project.completeness}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="text-sm text-slate-500">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      Submitted: {new Date(project.submittedDate).toLocaleDateString()}
                    </div>
                    <div className="text-sm font-semibold text-blue-600">
                      Est. {project.estimatedCredits.toLocaleString()} credits
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                      <Link href={`/admin/verification/${project.id}`}>
                        Review Details <ExternalLink className="w-4 h-4 ml-1" />
                      </Link>
                    </Button>
                    {project.status === "pending_review" && (
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        Start Review
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline">Load More Projects</Button>
        </div>
      </div>
    </div>
  )
}
