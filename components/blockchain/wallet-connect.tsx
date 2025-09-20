"use client"

import { useState } from "react"
import { useBlockchain } from "@/contexts/blockchain-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Wallet, Loader2, ExternalLink, Copy, Check } from "lucide-react"

export function WalletConnect() {
  const { wallet, connectWallet, disconnectWallet, isLoading } = useBlockchain()
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)

  const handleConnect = async () => {
    try {
      setError("")
      await connectWallet()
    } catch (err) {
      setError("Failed to connect wallet. Please try again.")
    }
  }

  const handleDisconnect = async () => {
    try {
      await disconnectWallet()
    } catch (err) {
      setError("Failed to disconnect wallet.")
    }
  }

  const copyAddress = async () => {
    if (wallet?.address) {
      await navigator.clipboard.writeText(wallet.address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  if (wallet) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            Wallet Connected
          </CardTitle>
          <CardDescription>Your blockchain wallet is connected and ready for transactions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
            <div>
              <p className="text-sm font-medium text-green-900">Address</p>
              <p className="text-sm text-green-700 font-mono">{formatAddress(wallet.address)}</p>
            </div>
            <Button variant="ghost" size="sm" onClick={copyAddress} className="text-green-700 hover:text-green-800">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="text-sm font-medium text-slate-900">Balance</p>
              <p className="text-lg font-bold text-slate-700">{wallet.balance} ETH</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="text-sm font-medium text-slate-900">Network</p>
              <Badge variant="secondary">{wallet.chainId === 1 ? "Ethereum" : `Chain ${wallet.chainId}`}</Badge>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(`https://etherscan.io/address/${wallet.address}`, "_blank")}
              className="flex-1"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              View on Explorer
            </Button>
            <Button variant="outline" size="sm" onClick={handleDisconnect} className="flex-1 bg-transparent">
              Disconnect
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="h-5 w-5" />
          Connect Wallet
        </CardTitle>
        <CardDescription>Connect your blockchain wallet to manage carbon credits</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-3">
          <div className="p-4 border rounded-lg bg-blue-50 border-blue-200">
            <h4 className="font-medium text-blue-900 mb-2">Why connect a wallet?</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Receive and manage carbon credits as NFTs</li>
              <li>• Participate in transparent blockchain transactions</li>
              <li>• Verify ownership and authenticity of credits</li>
              <li>• Enable secure peer-to-peer trading</li>
            </ul>
          </div>

          <Button
            onClick={handleConnect}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <Wallet className="mr-2 h-4 w-4" />
                Connect Wallet
              </>
            )}
          </Button>

          <p className="text-xs text-slate-500 text-center">Supports MetaMask, WalletConnect, and other Web3 wallets</p>
        </div>
      </CardContent>
    </Card>
  )
}
