"use client"

import { useBlockchain } from "@/contexts/blockchain-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { History, ExternalLink, ArrowUpRight, ArrowDownLeft, Flame } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

export function TransactionHistory() {
  const { transactions, wallet } = useBlockchain()

  if (!wallet) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Transaction History
          </CardTitle>
          <CardDescription>Connect your wallet to view transaction history</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-500 text-center py-8">No wallet connected</p>
        </CardContent>
      </Card>
    )
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "mint":
        return <ArrowDownLeft className="h-4 w-4 text-green-600" />
      case "transfer":
        return <ArrowUpRight className="h-4 w-4 text-blue-600" />
      case "retire":
        return <Flame className="h-4 w-4 text-orange-600" />
      default:
        return <History className="h-4 w-4" />
    }
  }

  const getTransactionColor = (type: string) => {
    switch (type) {
      case "mint":
        return "bg-green-100 text-green-800"
      case "transfer":
        return "bg-blue-100 text-blue-800"
      case "retire":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-slate-100 text-slate-800"
    }
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="h-5 w-5" />
          Transaction History
        </CardTitle>
        <CardDescription>Your blockchain transaction history for carbon credits</CardDescription>
      </CardHeader>
      <CardContent>
        {transactions.length === 0 ? (
          <p className="text-sm text-slate-500 text-center py-8">No transactions yet</p>
        ) : (
          <ScrollArea className="h-96">
            <div className="space-y-3">
              {transactions.map((tx) => (
                <div
                  key={tx.hash}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {getTransactionIcon(tx.type)}
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge className={getTransactionColor(tx.type)}>{tx.type.toUpperCase()}</Badge>
                        <span className="text-sm font-medium">{tx.amount} credits</span>
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        {tx.type === "mint" && `Minted to ${formatAddress(tx.to)}`}
                        {tx.type === "transfer" && `From ${formatAddress(tx.from)} to ${formatAddress(tx.to)}`}
                        {tx.type === "retire" && `Retired by ${formatAddress(tx.from)}`}
                      </div>
                      <div className="text-xs text-slate-400">
                        {formatDistanceToNow(tx.timestamp, { addSuffix: true })}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <Badge variant={tx.status === "confirmed" ? "default" : "secondary"} className="mb-2">
                      {tx.status}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => window.open(`https://etherscan.io/tx/${tx.hash}`, "_blank")}
                    >
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  )
}
