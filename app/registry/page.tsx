import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Calendar, Leaf, ExternalLink, Search, Filter } from "lucide-react"
import Link from "next/link"

// Mock data for demonstration
const projects = [
  {
    id: "BC001",
    name: "Sundarbans Mangrove Restoration",
    location: "West Bengal, India",
    ecosystem: "Mangroves",
    area: "2,500 hectares",
    creditsIssued: 45000,
    status: "Active",
    verificationDate: "2024-01-15",
    ngo: "Coastal Conservation Foundation",
  },
  {
    id: "BC002",
    name: "Maldives Seagrass Conservation",
    location: "Maldives",
    ecosystem: "Seagrass",
    area: "1,200 hectares",
    creditsIssued: 28000,
    status: "Active",
    verificationDate: "2024-02-20",
    ngo: "Marine Ecosystem Trust",
  },
  {
    id: "BC003",
    name: "Florida Salt Marsh Protection",
    location: "Florida, USA",
    ecosystem: "Salt Marsh",
    area: "800 hectares",
    creditsIssued: 18500,
    status: "Verified",
    verificationDate: "2024-03-10",
    ngo: "Everglades Conservation Alliance",
  },
]

export default function RegistryPage() {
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
              <Link href="/registry" className="text-blue-600 font-medium">
                Registry
              </Link>
              <Link href="/impact" className="text-slate-600 hover:text-slate-800 transition-colors">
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
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Blue Carbon Registry</h1>
          <p className="text-lg text-slate-600">
            Explore verified blue carbon projects and their impact on coastal ecosystem conservation.
          </p>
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
            <div className="grid md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <Input placeholder="Search projects..." className="pl-10" />
              </div>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Ecosystem Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Ecosystems</SelectItem>
                  <SelectItem value="mangroves">Mangroves</SelectItem>
                  <SelectItem value="seagrass">Seagrass</SelectItem>
                  <SelectItem value="saltmarsh">Salt Marsh</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="asia">Asia</SelectItem>
                  <SelectItem value="americas">Americas</SelectItem>
                  <SelectItem value="africa">Africa</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Registry Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-blue-600">127</div>
              <div className="text-sm text-slate-600">Total Projects</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-teal-600">2.4M</div>
              <div className="text-sm text-slate-600">Credits Issued</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-green-600">45,000</div>
              <div className="text-sm text-slate-600">Hectares Protected</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-slate-600">23</div>
              <div className="text-sm text-slate-600">Countries</div>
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
                  <Badge variant={project.status === "Active" ? "default" : "secondary"}>{project.status}</Badge>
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
                      <span className="text-slate-500">Ecosystem:</span>
                      <div className="text-slate-800">{project.ecosystem}</div>
                    </div>
                    <div>
                      <span className="text-slate-500">Area:</span>
                      <div className="text-slate-800">{project.area}</div>
                    </div>
                    <div>
                      <span className="text-slate-500">Credits Issued:</span>
                      <div className="font-semibold text-blue-600">{project.creditsIssued.toLocaleString()}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="text-sm text-slate-500">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      Verified: {new Date(project.verificationDate).toLocaleDateString()}
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/registry/${project.id}`}>
                        View Details <ExternalLink className="w-4 h-4 ml-1" />
                      </Link>
                    </Button>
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
