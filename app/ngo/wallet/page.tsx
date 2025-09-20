import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Leaf,
  ArrowLeft,
  Wallet,
  TrendingUp,
  Download,
  ExternalLink,
  Calendar,
  ArrowDownRight,
  Copy,
} from "lucide-react"
import Link from "next/link"

// Mock data
const walletData = {
  totalCredits: 45000,
  availableCredits: 42500,
  pendingCredits: 2500,
  totalValue: 450000,
  walletAddress: "0x742d35Cc6634C0532925a3b8D4C9db4C4b8b8b8b",
}

const transactions = [
  {
    id: "TX001",
    type: "credit_issued",
    amount: 15000,
    project: "BC001",
    date: "2024-01-15",
    status: "completed",
    hash: "0x1234...5678",
  },
  {
    id: "TX002",
    type: "credit_issued",
    amount: 30000,
    project: "BC001",
    date: "2024-01-10",
    status: "completed",
    hash: "0x2345...6789",
  },
  {
    id: "TX003",
    type: "credit_pending",
    amount: 2500,
    project: "BC002",
    date: "2024-01-20",
    status: "pending",
    hash: "0x3456...7890",
  },
]

export default function WalletPage() {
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
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Carbon Credit Wallet</h1>
          <p className="text-lg text-slate-600">
            Manage your issued carbon credits and track their blockchain transactions
          </p>
        </div>

        {/* Wallet Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-blue-700">{walletData.totalCredits.toLocaleString()}</div>
                  <div className="text-sm text-blue-600">Total Credits</div>
                </div>
                <Wallet className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-teal-700">{walletData.availableCredits.toLocaleString()}</div>
                  <div className="text-sm text-teal-600">Available</div>
                </div>
                <TrendingUp className="w-8 h-8 text-teal-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-orange-700">{walletData.pendingCredits.toLocaleString()}</div>
                  <div className="text-sm text-orange-600">Pending</div>
                </div>
                <Calendar className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-green-700">${walletData.totalValue.toLocaleString()}</div>
                  <div className="text-sm text-green-600">Total Value</div>
                </div>
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Wallet Address */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Wallet Address</CardTitle>
            <CardDescription>Your blockchain wallet address for carbon credit transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border">
              <div className="font-mono text-slate-800">{walletData.walletAddress}</div>
              <Button variant="outline" size="sm">
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="transactions" className="space-y-6">
          <TabsList>
            <TabsTrigger value="transactions">Transaction History</TabsTrigger>
            <TabsTrigger value="credits">Credit Details</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          {/* Transactions Tab */}
          <TabsContent value="transactions">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Transaction History</CardTitle>
                  <CardDescription>All blockchain transactions for your carbon credits</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:shadow-sm transition-shadow"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            tx.type === "credit_issued" ? "bg-green-100" : "bg-orange-100"
                          }`}
                        >
                          {tx.type === "credit_issued" ? (
                            <ArrowDownRight
                              className={`w-5 h-5 ${tx.type === "credit_issued" ? "text-green-600" : "text-orange-600"}`}
                            />
                          ) : (
                            <Calendar className="w-5 h-5 text-orange-600" />
                          )}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-800">
                            {tx.type === "credit_issued" ? "Credits Issued" : "Credits Pending"}
                          </div>
                          <div className="text-sm text-slate-600">
                            Project {tx.project} • {new Date(tx.date).toLocaleDateString()}
                          </div>
                          <div className="text-xs text-slate-500 font-mono">{tx.hash}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div
                          className={`text-lg font-semibold ${
                            tx.type === "credit_issued" ? "text-green-600" : "text-orange-600"
                          }`}
                        >
                          +{tx.amount.toLocaleString()}
                        </div>
                        <Badge variant={tx.status === "completed" ? "default" : "secondary"}>{tx.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Credits Tab */}
          <TabsContent value="credits">
            <Card>
              <CardHeader>
                <CardTitle>Credit Breakdown by Project</CardTitle>
                <CardDescription>Detailed view of credits earned from each project</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border border-slate-200 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-slate-800">BC001 - Sundarbans Mangrove Restoration</h3>
                        <p className="text-sm text-slate-600">West Bengal, India • 2,500 hectares</p>
                      </div>
                      <Badge>Active</Badge>
                    </div>
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-slate-500">Credits Issued:</span>
                        <div className="font-semibold text-green-600">45,000 tCO₂e</div>
                      </div>
                      <div>
                        <span className="text-slate-500">Market Value:</span>
                        <div className="font-semibold text-slate-800">$450,000</div>
                      </div>
                      <div>
                        <span className="text-slate-500">Last Issuance:</span>
                        <div className="font-semibold text-slate-800">Jan 15, 2024</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border border-slate-200 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-slate-800">BC002 - Coastal Seagrass Conservation</h3>
                        <p className="text-sm text-slate-600">Maldives • 1,200 hectares</p>
                      </div>
                      <Badge variant="secondary">Pending</Badge>
                    </div>
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-slate-500">Expected Credits:</span>
                        <div className="font-semibold text-orange-600">28,000 tCO₂e</div>
                      </div>
                      <div>
                        <span className="text-slate-500">Estimated Value:</span>
                        <div className="font-semibold text-slate-800">$280,000</div>
                      </div>
                      <div>
                        <span className="text-slate-500">Verification Due:</span>
                        <div className="font-semibold text-slate-800">Feb 20, 2024</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>Downloadable Reports</CardTitle>
                <CardDescription>Generate and download wallet and transaction reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="border-slate-200">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Download className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-800">Transaction Report</h4>
                          <p className="text-sm text-slate-600">Complete transaction history</p>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full bg-transparent">
                        Download PDF
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-slate-200">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                          <TrendingUp className="w-5 h-5 text-teal-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-800">Portfolio Summary</h4>
                          <p className="text-sm text-slate-600">Credits and value overview</p>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full bg-transparent">
                        Download PDF
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-slate-200">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <ExternalLink className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-800">Blockchain Certificate</h4>
                          <p className="text-sm text-slate-600">Verified ownership proof</p>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full bg-transparent">
                        Generate Certificate
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-slate-200">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-slate-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-800">Tax Report</h4>
                          <p className="text-sm text-slate-600">Annual tax documentation</p>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full bg-transparent">
                        Download CSV
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
