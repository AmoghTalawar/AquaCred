"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import {
  type WalletConnection,
  type CarbonCredit,
  type BlockchainTransaction,
  blockchainService,
} from "@/lib/blockchain"

interface BlockchainContextType {
  wallet: WalletConnection | null
  credits: CarbonCredit[]
  transactions: BlockchainTransaction[]
  isLoading: boolean
  connectWallet: () => Promise<void>
  disconnectWallet: () => Promise<void>
  mintCredits: (projectId: string, amount: number, recipient: string) => Promise<BlockchainTransaction>
  transferCredits: (to: string, creditId: string, amount: number) => Promise<BlockchainTransaction>
  retireCredits: (creditId: string, amount: number) => Promise<BlockchainTransaction>
  refreshData: () => Promise<void>
}

const BlockchainContext = createContext<BlockchainContextType | undefined>(undefined)

export function BlockchainProvider({ children }: { children: React.ReactNode }) {
  const [wallet, setWallet] = useState<WalletConnection | null>(null)
  const [credits, setCredits] = useState<CarbonCredit[]>([])
  const [transactions, setTransactions] = useState<BlockchainTransaction[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Check for existing wallet connection on mount
    const checkWallet = async () => {
      const existingWallet = await blockchainService.getWalletConnection()
      if (existingWallet) {
        setWallet(existingWallet)
        await loadWalletData(existingWallet.address)
      }
    }
    checkWallet()
  }, [])

  const loadWalletData = async (address: string) => {
    setIsLoading(true)
    try {
      const [userCredits, userTransactions] = await Promise.all([
        blockchainService.getCreditsByOwner(address),
        blockchainService.getTransactionHistory(address),
      ])
      setCredits(userCredits)
      setTransactions(userTransactions)
    } catch (error) {
      console.error("Failed to load wallet data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const connectWallet = async () => {
    setIsLoading(true)
    try {
      const connection = await blockchainService.connectWallet()
      setWallet(connection)
      await loadWalletData(connection.address)
    } catch (error) {
      console.error("Failed to connect wallet:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const disconnectWallet = async () => {
    try {
      await blockchainService.disconnectWallet()
      setWallet(null)
      setCredits([])
      setTransactions([])
    } catch (error) {
      console.error("Failed to disconnect wallet:", error)
      throw error
    }
  }

  const mintCredits = async (projectId: string, amount: number, recipient: string) => {
    if (!wallet) throw new Error("Wallet not connected")

    setIsLoading(true)
    try {
      const transaction = await blockchainService.mintCarbonCredits(projectId, amount, recipient)
      setTransactions((prev) => [transaction, ...prev])
      await refreshData()
      return transaction
    } catch (error) {
      console.error("Failed to mint credits:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const transferCredits = async (to: string, creditId: string, amount: number) => {
    if (!wallet) throw new Error("Wallet not connected")

    setIsLoading(true)
    try {
      const transaction = await blockchainService.transferCredits(wallet.address, to, creditId, amount)
      setTransactions((prev) => [transaction, ...prev])
      await refreshData()
      return transaction
    } catch (error) {
      console.error("Failed to transfer credits:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const retireCredits = async (creditId: string, amount: number) => {
    if (!wallet) throw new Error("Wallet not connected")

    setIsLoading(true)
    try {
      const transaction = await blockchainService.retireCredits(wallet.address, creditId, amount)
      setTransactions((prev) => [transaction, ...prev])
      await refreshData()
      return transaction
    } catch (error) {
      console.error("Failed to retire credits:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const refreshData = async () => {
    if (wallet) {
      await loadWalletData(wallet.address)
    }
  }

  return (
    <BlockchainContext.Provider
      value={{
        wallet,
        credits,
        transactions,
        isLoading,
        connectWallet,
        disconnectWallet,
        mintCredits,
        transferCredits,
        retireCredits,
        refreshData,
      }}
    >
      {children}
    </BlockchainContext.Provider>
  )
}

export function useBlockchain() {
  const context = useContext(BlockchainContext)
  if (context === undefined) {
    throw new Error("useBlockchain must be used within a BlockchainProvider")
  }
  return context
}
