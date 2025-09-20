import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Building2, Leaf, ArrowLeft, Search, Filter, MapPin, ShoppingCart, Star, Award } from "lucide-react"
import Link from "next/link"

// Mock marketplace data
const credits = [
  {
    id: "BC007",
    project: "Australian Seagrass Restoration",
    ngo: "Great Barrier Reef Foundation",
    location: "Queensland, Australia",
    ecosystem: "Seagrass",
    available: 12000,
    price: 11.5,
    vintage: "2024",
    rating: 4.8,
    verified: true,
    description: "Large-scale seagrass restoration project protecting marine biodiversity and coastal communities.",
    benefits: ["Marine biodiversity", "Coastal protection", "Tourism support"],
    image: "/seagrass-restoration-australia.jpg",
  },
  {
    id: "BC008",
    project: "Kenya Coastal Restoration",
    ngo: "East Africa Marine Foundation",
    location: "Mombasa, Kenya",
    ecosystem: "Mixed",
    available: 8500,
    price: 9.75,
    vintage: "2024",
    rating: 4.6,
    verified: true,
    description: "Comprehensive coastal ecosystem restoration combining mangroves and salt marshes.",
    benefits: ["Community employment", "Fisheries protection", "Climate resilience"],
    image: "/mangrove-restoration-kenya.jpg",
  },
  {
    id: "BC009",
    project: "Philippines Mangrove Conservation",
    ngo: "Coastal Philippines Initiative",
    location: "Palawan, Philippines",
    ecosystem: "Mangroves",
    available: 15000,
    price: 10.25,
    vintage: "2024",
    rating: 4.9,
    verified: true,
    description: "Community-led mangrove conservation project with strong biodiversity outcomes.",
    benefits: ["Biodiversity hotspot", "Storm protection", "Sustainable livelihoods"],
    image: "/mangrove-conservation-philippines.jpg",
  },
  {
    id: "BC010",
    project: "Brazil Atlantic Forest Blue Carbon",
    ngo: "Atlantic Forest Restoration Alliance",
    location: "São Paulo, Brazil",
    ecosystem: "Salt Marsh",
    available: 6800,
    price: 12.75,
    vintage: "2024",
    rating: 4.7,
    verified: true,
    description: "Restoration of critical salt marsh ecosystems in Brazil's Atlantic Forest region.",
    benefits: ["Endangered species habitat", "Water quality", "Carbon sequestration"],
    image: "/salt-marsh-brazil-atlantic-forest.jpg",
  },
]

export default function MarketplacePage() {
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
              <Link href="/buyer/dashboard">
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
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Carbon Credit Marketplace</h1>
          <p className="text-lg text-slate-600">
            Discover and purchase verified blue carbon credits from trusted conservation projects
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filter Credits
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-6 gap-4 mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <Input placeholder="Search projects..." className="pl-10" />
              </div>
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
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Vintage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Vintages</SelectItem>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="available">Most Available</SelectItem>
                </SelectContent>
              </Select>
              <Button className="bg-green-600 hover:bg-green-700">Apply Filters</Button>
            </div>

            {/* Price Range */}
            <div className="space-y-2">
              <Label>Price Range: $8 - $15 per credit</Label>
              <Slider defaultValue={[8, 15]} max={20} min={5} step={0.25} className="w-full" />
            </div>
          </CardContent>
        </Card>

        {/* Marketplace Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-green-600">42,300</div>
              <div className="text-sm text-slate-600">Credits Available</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-blue-600">$10.75</div>
              <div className="text-sm text-slate-600">Average Price</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-teal-600">15</div>
              <div className="text-sm text-slate-600">Active Projects</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-slate-600">4.7★</div>
              <div className="text-sm text-slate-600">Average Rating</div>
            </CardContent>
          </Card>
        </div>

        {/* Credit Cards */}
        <div className="grid lg:grid-cols-2 gap-6">
          {credits.map((credit) => (
            <Card key={credit.id} className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="aspect-video bg-slate-100">
                <img
                  src={credit.image || "/placeholder.svg"}
                  alt={credit.project}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-slate-800">{credit.project}</CardTitle>
                    <CardDescription className="flex items-center gap-1 mt-1">
                      <MapPin className="w-4 h-4" />
                      {credit.location}
                    </CardDescription>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant="secondary">{credit.ecosystem}</Badge>
                    {credit.verified && (
                      <Badge className="bg-green-100 text-green-700 border-green-200">
                        <Award className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-slate-600">{credit.description}</p>

                  {/* Benefits */}
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 mb-2">Key Benefits:</h4>
                    <div className="flex flex-wrap gap-1">
                      {credit.benefits.map((benefit, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {benefit}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-slate-500">Available:</span>
                      <div className="font-semibold text-slate-800">{credit.available.toLocaleString()}</div>
                    </div>
                    <div>
                      <span className="text-slate-500">Vintage:</span>
                      <div className="font-semibold text-slate-800">{credit.vintage}</div>
                    </div>
                    <div>
                      <span className="text-slate-500">Rating:</span>
                      <div className="font-semibold text-slate-800 flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        {credit.rating}
                      </div>
                    </div>
                  </div>

                  {/* Price and Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div>
                      <div className="text-2xl font-bold text-green-600">${credit.price}</div>
                      <div className="text-sm text-slate-500">per credit</div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/buyer/marketplace/${credit.id}`}>View Details</Link>
                      </Button>
                      <Button size="sm" className="bg-green-600 hover:bg-green-700" asChild>
                        <Link href={`/buyer/purchase/${credit.id}`}>
                          <ShoppingCart className="w-4 h-4 mr-1" />
                          Purchase
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline">Load More Credits</Button>
        </div>
      </div>
    </div>
  )
}
