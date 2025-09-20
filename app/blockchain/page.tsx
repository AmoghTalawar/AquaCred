"use client"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { WalletConnect } from "@/components/blockchain/wallet-connect"
import { TransactionHistory } from "@/components/blockchain/transaction-history"
import { useBlockchain } from "@/contexts/blockchain-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Coins, TrendingUp, Shield, Zap } from "lucide-react"

export default function BlockchainPage() {
  const { credits, wallet } = useBlockchain()

  const totalCredits = credits.reduce((sum, credit) => sum + credit.amount, 0)
  const totalValue = credits.reduce((sum, credit) => sum + credit.amount * credit.price, 0)
  const activeCredits = credits.filter((credit) => credit.status === "active").length

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Blockchain Dashboard</h1>
            <p className="text-slate-600">
              Manage your carbon credits on the blockchain with full transparency and security
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <WalletConnect />
            </div>
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Blockchain Benefits
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Zap className="h-4 w-4 text-blue-600" />
                    <span>Immutable verification</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span>Transparent trading</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Coins className="h-4 w-4 text-teal-600" />
                    <span>Fractional ownership</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {wallet && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Total Credits</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">{totalCredits.toLocaleString()}</div>
                    <p className="text-sm text-slate-500">Carbon credits owned</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Portfolio Value</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">${totalValue.toLocaleString()}</div>
                    <p className="text-sm text-slate-500">Total market value</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Active Credits</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-teal-600">{activeCredits}</div>
                    <p className="text-sm text-slate-500">Available for trading</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Your Carbon Credits</CardTitle>
                    <CardDescription>Blockchain-verified carbon credits in your portfolio</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {credits.length === 0 ? (
                      <p className="text-sm text-slate-500 text-center py-8">No carbon credits yet</p>
                    ) : (
                      <div className="space-y-3">
                        {credits.map((credit) => (
                          <div key={credit.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <div className="font-medium text-sm">{credit.projectId}</div>
                              <div className="text-xs text-slate-500">
                                {credit.amount} credits • Vintage {credit.vintage}
                              </div>
                              <div className="text-xs text-slate-400 mt-1">Token ID: {credit.tokenId}</div>
                            </div>
                            <div className="text-right">
                              <Badge variant={credit.status === "active" ? "default" : "secondary"} className="mb-1">
                                {credit.status}
                              </Badge>
                              <div className="text-sm font-medium">
                                ${(credit.amount * credit.price).toLocaleString()}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                <TransactionHistory />
              </div>
            </>
          )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
