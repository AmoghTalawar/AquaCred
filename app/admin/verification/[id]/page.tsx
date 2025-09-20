import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Shield,
  Leaf,
  ArrowLeft,
  MapPin,
  Calendar,
  FileText,
  ImageIcon,
  Satellite,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Download,
  ExternalLink,
  Coins,
} from "lucide-react"
import Link from "next/link"

// Mock project data
const project = {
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
  description:
    "Comprehensive salt marsh restoration and protection project in the Florida Everglades, focusing on carbon sequestration and biodiversity conservation.",
  coordinates: "25.7617° N, 80.1918° W",
  duration: "10 years",
  startDate: "2024-02-01",
  carbonEstimate: "2,300 tCO₂e/year",
  communityBenefits: "Local fishing community employment, coastal protection, tourism benefits",
}

const verificationChecklist = [
  { item: "Project Documentation", status: "complete", required: true },
  { item: "Baseline Assessment", status: "complete", required: true },
  { item: "Methodology Compliance", status: "complete", required: true },
  { item: "Satellite Imagery", status: "complete", required: true },
  { item: "Ground Truth Data", status: "incomplete", required: true },
  { item: "Community Consent", status: "complete", required: true },
  { item: "Environmental Impact Assessment", status: "complete", required: false },
  { item: "Third-party Validation", status: "pending", required: false },
]

const uploadedFiles = [
  { name: "Project_Proposal_BC003.pdf", type: "document", size: "2.4 MB", date: "2024-01-18" },
  { name: "Baseline_Assessment_Report.pdf", type: "document", size: "5.1 MB", date: "2024-01-18" },
  { name: "Site_Photos_January_2024.zip", type: "images", size: "45.2 MB", date: "2024-01-18" },
  { name: "Satellite_Data_2023.tiff", type: "satellite", size: "128.5 MB", date: "2024-01-18" },
  { name: "Carbon_Measurements.csv", type: "data", size: "1.2 MB", date: "2024-01-19" },
]

export default function ProjectVerificationPage() {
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
              <Link href="/admin/verification">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Verification
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Project Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-800 mb-2">{project.name}</h1>
              <div className="flex items-center gap-4 text-slate-600">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {project.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Submitted: {new Date(project.submittedDate).toLocaleDateString()}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Badge variant="secondary">{project.status.replace("_", " ")}</Badge>
              <Badge variant={project.priority === "high" ? "destructive" : "secondary"}>
                {project.priority} priority
              </Badge>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="text-lg font-bold text-blue-600">{project.area}</div>
                <div className="text-sm text-slate-600">Project Area</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-lg font-bold text-teal-600">{project.estimatedCredits.toLocaleString()}</div>
                <div className="text-sm text-slate-600">Est. Credits</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-lg font-bold text-green-600">{project.carbonEstimate}</div>
                <div className="text-sm text-slate-600">Annual Sequestration</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-lg font-bold text-slate-600">{project.completeness}%</div>
                <div className="text-sm text-slate-600">Data Complete</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Verification Details */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="data">Data Review</TabsTrigger>
                <TabsTrigger value="satellite">Satellite</TabsTrigger>
                <TabsTrigger value="decision">Decision</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview">
                <Card>
                  <CardHeader>
                    <CardTitle>Project Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-2">Description</h4>
                      <p className="text-slate-600">{project.description}</p>
                    </div>

                    <Separator />

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <span className="text-sm text-slate-500">NGO Organization</span>
                          <div className="font-medium text-slate-800">{project.ngo}</div>
                        </div>
                        <div>
                          <span className="text-sm text-slate-500">Ecosystem Type</span>
                          <div className="font-medium text-slate-800">{project.ecosystem}</div>
                        </div>
                        <div>
                          <span className="text-sm text-slate-500">GPS Coordinates</span>
                          <div className="font-mono text-slate-800">{project.coordinates}</div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <span className="text-sm text-slate-500">Project Duration</span>
                          <div className="font-medium text-slate-800">{project.duration}</div>
                        </div>
                        <div>
                          <span className="text-sm text-slate-500">Start Date</span>
                          <div className="font-medium text-slate-800">
                            {new Date(project.startDate).toLocaleDateString()}
                          </div>
                        </div>
                        <div>
                          <span className="text-sm text-slate-500">Community Benefits</span>
                          <div className="font-medium text-slate-800">{project.communityBenefits}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Data Review Tab */}
              <TabsContent value="data">
                <Card>
                  <CardHeader>
                    <CardTitle>Uploaded Documentation</CardTitle>
                    <CardDescription>Review all submitted files and data</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {uploadedFiles.map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 border border-slate-200 rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            {file.type === "document" ? (
                              <FileText className="w-5 h-5 text-blue-600" />
                            ) : file.type === "images" ? (
                              <ImageIcon className="w-5 h-5 text-green-600" />
                            ) : file.type === "satellite" ? (
                              <Satellite className="w-5 h-5 text-purple-600" />
                            ) : (
                              <FileText className="w-5 h-5 text-slate-600" />
                            )}
                            <div>
                              <div className="font-medium text-slate-800">{file.name}</div>
                              <div className="text-sm text-slate-500">
                                {file.size} • {file.date}
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Download className="w-4 h-4 mr-1" />
                              Download
                            </Button>
                            <Button variant="outline" size="sm">
                              <ExternalLink className="w-4 h-4 mr-1" />
                              View
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Satellite Tab */}
              <TabsContent value="satellite">
                <Card>
                  <CardHeader>
                    <CardTitle>Satellite Data Analysis</CardTitle>
                    <CardDescription>Compare NGO data with satellite imagery and remote sensing</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Placeholder for satellite imagery comparison */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-300">
                          <div className="text-center">
                            <Satellite className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                            <p className="text-slate-600">NGO Submitted Data</p>
                            <p className="text-sm text-slate-500">January 2024</p>
                          </div>
                        </div>
                        <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-300">
                          <div className="text-center">
                            <Satellite className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                            <p className="text-slate-600">Satellite Verification</p>
                            <p className="text-sm text-slate-500">January 2024</p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h4 className="font-semibold text-blue-800 mb-2">Analysis Results</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-blue-700">Area measurements match within 5% tolerance</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-blue-700">Vegetation coverage consistent with reports</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-orange-600" />
                            <span className="text-blue-700">
                              Minor discrepancy in northern boundary (requires field verification)
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Decision Tab */}
              <TabsContent value="decision">
                <Card>
                  <CardHeader>
                    <CardTitle>Verification Decision</CardTitle>
                    <CardDescription>Make final verification decision and issue credits</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="decision-notes">Verification Notes</Label>
                        <Textarea
                          id="decision-notes"
                          placeholder="Add detailed notes about your verification decision..."
                          rows={4}
                          className="mt-2"
                        />
                      </div>

                      <div>
                        <Label htmlFor="credit-amount">Credits to Issue (tCO₂e)</Label>
                        <input
                          id="credit-amount"
                          type="number"
                          defaultValue={project.estimatedCredits}
                          className="mt-2 w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    <Separator />

                    <div className="flex gap-4">
                      <Button className="bg-green-600 hover:bg-green-700 flex-1">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve & Issue Credits
                      </Button>
                      <Button
                        variant="outline"
                        className="border-orange-300 text-orange-700 hover:bg-orange-50 flex-1 bg-transparent"
                      >
                        <AlertTriangle className="w-4 h-4 mr-2" />
                        Request More Data
                      </Button>
                      <Button
                        variant="outline"
                        className="border-red-300 text-red-700 hover:bg-red-50 flex-1 bg-transparent"
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject Project
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Verification Checklist */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Verification Checklist</CardTitle>
                <CardDescription>Review all required verification criteria</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {verificationChecklist.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {item.status === "complete" ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : item.status === "incomplete" ? (
                          <XCircle className="w-4 h-4 text-red-600" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-orange-600" />
                        )}
                        <span className={`text-sm ${item.required ? "font-medium" : ""} text-slate-800`}>
                          {item.item}
                        </span>
                      </div>
                      {item.required && (
                        <Badge variant="secondary" className="text-xs">
                          Required
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Coins className="w-4 h-4 mr-2" />
                  Issue Credits Now
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Contact NGO
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
