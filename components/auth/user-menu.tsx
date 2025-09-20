"use client"

import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { User, LogOut, Settings, LayoutDashboard, Building2, Shield } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export function UserMenu() {
  const { user, logout } = useAuth()
  const router = useRouter()

  if (!user) return null

  const handleLogout = async () => {
    try {
      await logout()
      router.push("/")
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const getRoleColor = (user: any) => {
    if ('role' in user) {
      switch (user.role) {
        case "admin":
          return "bg-red-100 text-red-700"
        case "ngo":
          return "bg-blue-100 text-blue-700"
        case "buyer":
          return "bg-green-100 text-green-700"
        default:
          return "bg-slate-100 text-slate-700"
      }
    } else if ('department' in user) {
      return "bg-red-100 text-red-700" // Admin
    }
    return "bg-slate-100 text-slate-700"
  }

  const getUserRole = (user: any) => {
    if ('role' in user) {
      return user.role
    } else if ('department' in user) {
      return 'admin'
    }
    return 'user'
  }

  const getDashboardLink = (user: any) => {
    const role = getUserRole(user)
    switch (role) {
      case "ngo":
        return "/ngo/dashboard"
      case "admin":
        return "/admin/dashboard"
      case "buyer":
        return "/buyer/dashboard"
      default:
        return "/"
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarFallback className={getRoleColor(user)}>{getInitials(user.name)}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(user)}`}>
                {getUserRole(user).toUpperCase()}
              </span>
              {'verified' in user && user.verified && (
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                  Verified
                </span>
              )}
            </div>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={getDashboardLink(user)}>
            <LayoutDashboard className="mr-2 h-4 w-4" />
            <span>Dashboard</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <User className="mr-2 h-4 w-4" />
          <span>Profile</span>
        </DropdownMenuItem>
        {'organization' in user && user.organization && (
          <DropdownMenuItem>
            <Building2 className="mr-2 h-4 w-4" />
            <span>{user.organization}</span>
          </DropdownMenuItem>
        )}
        {'department' in user && user.department && (
          <DropdownMenuItem>
            <Shield className="mr-2 h-4 w-4" />
            <span>{user.department}</span>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem>
          <Settings className="mr-2 h-4 w-4" />
          <span>Settings</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
