import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import {
  Leaf,
  ArrowLeft,
  Upload,
  FileImage,
  FileText,
  Camera,
  Satellite,
  Calendar,
  CheckCircle,
  AlertCircle,
  Cloud,
} from "lucide-react"
import Link from "next/link"

export default function UploadDataPage() {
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
              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                NGO Portal
              </Badge>
            </div>

            <Button variant="outline" asChild>
              <Link href="/ngo/dashboard">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Upload Project Data</h1>
          <p className="text-lg text-slate-600">
            Upload monitoring data, reports, and evidence for your blue carbon projects
          </p>
        </div>

        {/* Project Selection */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Select Project</CardTitle>
            <CardDescription>Choose which project you want to upload data for</CardDescription>
          </CardHeader>
          <CardContent>
            <Select>
              <SelectTrigger className="max-w-md">
                <SelectValue placeholder="Select a project" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bc001">BC001 - Sundarbans Mangrove Restoration</SelectItem>
                <SelectItem value="bc002">BC002 - Coastal Seagrass Conservation</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Upload Tabs */}
        <Tabs defaultValue="photos" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="photos" className="flex items-center gap-2">
              <Camera className="w-4 h-4" />
              Photos
            </TabsTrigger>
            <TabsTrigger value="reports" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Reports
            </TabsTrigger>
            <TabsTrigger value="drone" className="flex items-center gap-2">
              <Satellite className="w-4 h-4" />
              Drone Data
            </TabsTrigger>
            <TabsTrigger value="monitoring" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Monitoring
            </TabsTrigger>
          </TabsList>

          {/* Photos Tab */}
          <TabsContent value="photos">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileImage className="w-5 h-5 text-blue-600" />
                  Project Photos
                </CardTitle>
                <CardDescription>
                  Upload high-quality photos showing project progress, ecosystem health, and conservation activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Upload Area */}
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                    <Cloud className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">Drag & drop your photos here</h3>
                    <p className="text-slate-600 mb-4">or click to browse files</p>
                    <Button variant="outline">
                      <Upload className="w-4 h-4 mr-2" />
                      Choose Files
                    </Button>
                    <p className="text-xs text-slate-500 mt-2">
                      Supported formats: JPG, PNG, HEIC • Max size: 10MB per file
                    </p>
                  </div>

                  {/* Photo Categories */}
                  <div className="grid md:grid-cols-3 gap-4">
                    <Card className="border-slate-200">
                      <CardContent className="p-4 text-center">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                          <Leaf className="w-6 h-6 text-green-600" />
                        </div>
                        <h4 className="font-semibold text-slate-800 mb-1">Ecosystem Health</h4>
                        <p className="text-sm text-slate-600">Before/after shots, vegetation growth, biodiversity</p>
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200">
                      <CardContent className="p-4 text-center">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                          <Camera className="w-6 h-6 text-blue-600" />
                        </div>
                        <h4 className="font-semibold text-slate-800 mb-1">Conservation Activities</h4>
                        <p className="text-sm text-slate-600">Planting, restoration work, community involvement</p>
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200">
                      <CardContent className="p-4 text-center">
                        <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                          <Satellite className="w-6 h-6 text-teal-600" />
                        </div>
                        <h4 className="font-semibold text-slate-800 mb-1">Monitoring Equipment</h4>
                        <p className="text-sm text-slate-600">Sensors, measurement tools, data collection</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-teal-600" />
                  Project Reports
                </CardTitle>
                <CardDescription>Upload scientific reports, monitoring data, and documentation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Upload Area */}
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-teal-400 transition-colors">
                    <FileText className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">Upload Reports & Documents</h3>
                    <p className="text-slate-600 mb-4">Scientific reports, monitoring data, certifications</p>
                    <Button variant="outline">
                      <Upload className="w-4 h-4 mr-2" />
                      Choose Files
                    </Button>
                    <p className="text-xs text-slate-500 mt-2">
                      Supported formats: PDF, DOC, DOCX, XLS, XLSX • Max size: 25MB per file
                    </p>
                  </div>

                  {/* Report Types */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-slate-800">Required Reports</h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <AlertCircle className="w-4 h-4 text-orange-500" />
                          <span className="text-slate-600">Baseline Assessment Report</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-slate-600">Monthly Monitoring Report</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <AlertCircle className="w-4 h-4 text-orange-500" />
                          <span className="text-slate-600">Carbon Measurement Data</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-slate-800">Optional Documents</h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-slate-600">Community Impact Assessment</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-4 h-4 border border-slate-300 rounded-full" />
                          <span className="text-slate-600">Biodiversity Survey</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-4 h-4 border border-slate-300 rounded-full" />
                          <span className="text-slate-600">Third-party Verification</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Drone Data Tab */}
          <TabsContent value="drone">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Satellite className="w-5 h-5 text-green-600" />
                  Drone & Satellite Data
                </CardTitle>
                <CardDescription>Upload aerial imagery, LiDAR data, and remote sensing information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Upload Area */}
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-green-400 transition-colors">
                    <Satellite className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">Upload Aerial Data</h3>
                    <p className="text-slate-600 mb-4">Drone imagery, satellite data, LiDAR scans</p>
                    <Button variant="outline">
                      <Upload className="w-4 h-4 mr-2" />
                      Choose Files
                    </Button>
                    <p className="text-xs text-slate-500 mt-2">
                      Supported formats: TIFF, GeoTIFF, KML, SHP, LAZ • Max size: 100MB per file
                    </p>
                  </div>

                  {/* Data Requirements */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-800 mb-2">Data Requirements</h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• Minimum resolution: 1m per pixel for satellite imagery</li>
                      <li>• Drone imagery should include GPS coordinates</li>
                      <li>• LiDAR data must be georeferenced</li>
                      <li>• Include metadata and acquisition dates</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Monitoring Tab */}
          <TabsContent value="monitoring">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-slate-600" />
                  Monitoring Data
                </CardTitle>
                <CardDescription>Upload regular monitoring data and sensor readings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Date Range Selection */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="start-date">Data Period Start</Label>
                      <input
                        id="start-date"
                        type="date"
                        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="end-date">Data Period End</Label>
                      <input
                        id="end-date"
                        type="date"
                        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Upload Area */}
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-slate-400 transition-colors">
                    <Calendar className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">Upload Monitoring Data</h3>
                    <p className="text-slate-600 mb-4">CSV files, sensor data, measurement logs</p>
                    <Button variant="outline">
                      <Upload className="w-4 h-4 mr-2" />
                      Choose Files
                    </Button>
                    <p className="text-xs text-slate-500 mt-2">
                      Supported formats: CSV, JSON, XML • Max size: 50MB per file
                    </p>
                  </div>

                  {/* Data Types */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-3">Environmental Data</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-slate-600">Water quality measurements</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-slate-600">Soil carbon content</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-slate-600">Vegetation coverage</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-slate-600">Species count data</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-800 mb-3">Carbon Data</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-slate-600">CO₂ flux measurements</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-slate-600">Biomass calculations</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-slate-600">Sequestration rates</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-slate-600">Carbon stock assessments</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Submit Button */}
        <div className="flex justify-end">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            <Upload className="w-4 h-4 mr-2" />
            Upload All Data
          </Button>
        </div>
      </div>
    </div>
  )
}
