"use client"

import type React from "react"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Loader2 } from "lucide-react"

interface ProtectedRouteProps {
  children: React.ReactNode
  allowedRoles?: ("ngo" | "admin" | "buyer")[]
  redirectTo?: string
}

export function ProtectedRoute({ children, allowedRoles, redirectTo = "/login" }: ProtectedRouteProps) {
  const { user, isLoading, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        router.push(redirectTo)
        return
      }

      if (allowedRoles && user) {
        const userRole = 'role' in user ? user.role : ('department' in user ? 'admin' : null)
        if (userRole && !allowedRoles.includes(userRole)) {
          // Redirect to appropriate dashboard based on user role
          const dashboardMap = {
            ngo: "/ngo/dashboard",
            admin: "/admin/dashboard",
            buyer: "/buyer/dashboard",
          }
          router.push(dashboardMap[userRole])
          return
        }
      }
    }
  }, [isLoading, isAuthenticated, user, allowedRoles, router, redirectTo])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-2 text-slate-600">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Loading...</span>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  if (allowedRoles && user) {
    const userRole = 'role' in user ? user.role : ('department' in user ? 'admin' : null)
    if (userRole && !allowedRoles.includes(userRole)) {
      return null
    }
  }

  return <>{children}</>
}
