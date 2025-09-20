import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Building2,
  Leaf,
  ArrowLeft,
  MapPin,
  Star,
  Award,
  ShoppingCart,
  CreditCard,
  Shield,
  Calculator,
} from "lucide-react"
import Link from "next/link"

// Mock project data
const project = {
  id: "BC007",
  name: "Australian Seagrass Restoration",
  ngo: "Great Barrier Reef Foundation",
  location: "Queensland, Australia",
  ecosystem: "Seagrass",
  available: 12000,
  price: 11.5,
  vintage: "2024",
  rating: 4.8,
  verified: true,
  description:
    "Large-scale seagrass restoration project protecting marine biodiversity and coastal communities in the Great Barrier Reef region.",
  benefits: ["Marine biodiversity", "Coastal protection", "Tourism support", "Fisheries enhancement"],
  methodology: "VM0033 - Methodology for Tidal Wetland and Seagrass Restoration",
  verificationDate: "2024-01-15",
  image: "/seagrass-restoration-australia-great-barrier-reef.jpg",
}

export default function PurchasePage() {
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

            <Button variant="outline" asChild>
              <Link href="/buyer/marketplace">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Marketplace
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Purchase Carbon Credits</h1>
          <p className="text-lg text-slate-600">Complete your purchase of verified blue carbon credits</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Project Details */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <div className="aspect-video bg-slate-100">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.name}
                  className="w-full h-full object-cover rounded-t-lg"
                />
              </div>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-slate-800">{project.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1 mt-1">
                      <MapPin className="w-4 h-4" />
                      {project.location}
                    </CardDescription>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant="secondary">{project.ecosystem}</Badge>
                    <Badge className="bg-green-100 text-green-700 border-green-200">
                      <Award className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold">{project.rating}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-slate-600">{project.description}</p>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div>
                        <span className="text-sm text-slate-500">Organization:</span>
                        <div className="font-medium text-slate-800">{project.ngo}</div>
                      </div>
                      <div>
                        <span className="text-sm text-slate-500">Methodology:</span>
                        <div className="font-medium text-slate-800">{project.methodology}</div>
                      </div>
                      <div>
                        <span className="text-sm text-slate-500">Verification Date:</span>
                        <div className="font-medium text-slate-800">
                          {new Date(project.verificationDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <span className="text-sm text-slate-500">Vintage Year:</span>
                        <div className="font-medium text-slate-800">{project.vintage}</div>
                      </div>
                      <div>
                        <span className="text-sm text-slate-500">Available Credits:</span>
                        <div className="font-medium text-slate-800">{project.available.toLocaleString()} tCO₂e</div>
                      </div>
                      <div>
                        <span className="text-sm text-slate-500">Price per Credit:</span>
                        <div className="font-medium text-green-600 text-lg">${project.price}</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-slate-800 mb-2">Environmental Benefits:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.benefits.map((benefit, index) => (
                        <Badge key={index} variant="outline">
                          {benefit}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Purchase Form */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-green-600" />
                  Purchase Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Quantity Selection */}
                <div className="space-y-2">
                  <Label htmlFor="quantity">Number of Credits</Label>
                  <Input
                    id="quantity"
                    type="number"
                    defaultValue="1000"
                    min="1"
                    max={project.available}
                    className="text-lg font-semibold"
                  />
                  <p className="text-xs text-slate-500">
                    Maximum: {project.available.toLocaleString()} credits available
                  </p>
                </div>

                {/* Price Calculator */}
                <Card className="bg-slate-50 border-slate-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Calculator className="w-4 h-4 text-slate-600" />
                      <span className="font-semibold text-slate-800">Price Calculation</span>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">1,000 credits × ${project.price}</span>
                        <span className="font-semibold">$11,500.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Platform fee (2%)</span>
                        <span className="font-semibold">$230.00</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between text-lg">
                        <span className="font-semibold text-slate-800">Total</span>
                        <span className="font-bold text-green-600">$11,730.00</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Purchase Purpose */}
                <div className="space-y-2">
                  <Label htmlFor="purpose">Purchase Purpose (Optional)</Label>
                  <Textarea
                    id="purpose"
                    placeholder="e.g., Annual carbon offset for corporate sustainability goals..."
                    rows={3}
                  />
                </div>

                {/* Terms and Conditions */}
                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <Checkbox id="terms" />
                    <label htmlFor="terms" className="text-sm text-slate-600 leading-relaxed">
                      I agree to the{" "}
                      <Link href="/terms" className="text-green-600 hover:text-green-700 underline">
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link href="/privacy" className="text-green-600 hover:text-green-700 underline">
                        Privacy Policy
                      </Link>
                    </label>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Checkbox id="retirement" />
                    <label htmlFor="retirement" className="text-sm text-slate-600 leading-relaxed">
                      Automatically retire credits upon purchase (recommended for offset claims)
                    </label>
                  </div>
                </div>

                {/* Security Notice */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <div className="flex items-start gap-2">
                    <Shield className="w-4 h-4 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-blue-800 text-sm">Secure Transaction</h4>
                      <p className="text-blue-700 text-xs mt-1">
                        Your purchase is secured by blockchain technology and will be recorded immutably.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Purchase Button */}
                <Button className="w-full bg-green-600 hover:bg-green-700 text-lg py-6">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Complete Purchase - $11,730.00
                </Button>

                {/* Payment Methods */}
                <div className="text-center text-xs text-slate-500">
                  <p>Secure payment via bank transfer or corporate credit card</p>
                  <div className="flex justify-center gap-2 mt-2">
                    <Badge variant="outline" className="text-xs">
                      Bank Transfer
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Corporate Card
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Wire Transfer
                    </Badge>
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
