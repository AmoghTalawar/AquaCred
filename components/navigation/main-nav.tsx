"use client"

import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { UserMenu } from "@/components/auth/user-menu"
import { Button } from "@/components/ui/button"
import { Waves } from "lucide-react"

export function MainNav() {
  const { isAuthenticated, user } = useAuth()

  const getDashboardLink = () => {
    if (!user) return "/login"
    const userRole = 'role' in user ? user.role : ('department' in user ? 'admin' : null)
    switch (userRole) {
      case "ngo":
        return "/ngo/dashboard"
      case "admin":
        return "/admin/dashboard"
      case "buyer":
        return "/buyer/dashboard"
      default:
        return "/login"
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-teal-600">
              <Waves className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">AquaCred</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/registry"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Registry
            </Link>
            <Link href="/impact" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
              Impact
            </Link>
            {isAuthenticated && (
              <Link
                href={getDashboardLink()}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                Dashboard
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <UserMenu />
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Get Started</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
