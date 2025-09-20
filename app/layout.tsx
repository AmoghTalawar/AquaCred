import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { AuthProvider } from "@/contexts/auth-context"
import { BlockchainProvider } from "@/contexts/blockchain-context"
import { MainNav } from "@/components/navigation/main-nav"
import "./globals.css"

export const metadata: Metadata = {
  title: "AquaCred - Blockchain Blue Carbon Registry",
  description:
    "Transparent blue carbon verification through blockchain technology. Monitor, verify, and trade blue carbon credits with trust and transparency.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <AuthProvider>
          <BlockchainProvider>
            <MainNav />
            <Suspense fallback={null}>{children}</Suspense>
          </BlockchainProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
