import { supabase } from './supabase'
import type { Database } from './supabase'

export type User = Database['public']['Tables']['users']['Row']
export type Admin = Database['public']['Tables']['admins']['Row']

export interface AuthState {
  user: User | Admin | null
  isLoading: boolean
  isAuthenticated: boolean
}

export const authService = {
  async login(email: string, password: string, role: string): Promise<User | Admin> {
    try {
      // For admin role, check admins table with password
      if (role === 'admin') {
        const { data: admin, error } = await supabase
          .from('admins')
          .select('*')
          .eq('email', email)
          .single()

        if (error || !admin) {
          throw new Error('Invalid admin credentials - email not found in NCCR database')
        }

        // Simple password check (in production, use proper password hashing)
        const validPasswords: { [key: string]: string } = {
          'admin@nccr.gov': 'admin123',
          'superadmin@nccr.gov': 'super123',
          'verifier@nccr.gov': 'verify123'
        }

        if (!password || validPasswords[email] !== password) {
          throw new Error('Invalid admin password')
        }

        // Store admin session
        const adminWithRole = { ...admin, role: 'admin' }
        localStorage.setItem('aquacred_user', JSON.stringify(adminWithRole))
        return adminWithRole as Admin & { role: string }
      }

      // For ngo/buyer, use Supabase auth
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error

      // Get user profile from users table
      const { data: userProfile, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', data.user.id)
        .single()

      if (profileError || !userProfile) {
        throw new Error('User profile not found')
      }

      // Verify role matches
      if (userProfile.role !== role) {
        await supabase.auth.signOut()
        throw new Error('Role mismatch')
      }

      return userProfile
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  },

  async logout(): Promise<void> {
    const { error } = await supabase.auth.signOut()
    if (error) console.error('Logout error:', error)
    localStorage.removeItem('aquacred_user')
  },

  async getCurrentUser(): Promise<User | Admin | null> {
    try {
      // First check localStorage for admin sessions
      const stored = localStorage.getItem('aquacred_user')
      if (stored) {
        const parsed = JSON.parse(stored)
        if (parsed.role === 'admin') return parsed
      }

      const { data: { user } } = await supabase.auth.getUser()

      if (user) {
        // Check if user is in users table
        const { data: userProfile } = await supabase
          .from('users')
          .select('*')
          .eq('id', user.id)
          .single()

        if (userProfile) return userProfile
      }

      return null
    } catch (error) {
      console.error('Get current user error:', error)
      return null
    }
  },

  async register(email: string, password: string, name: string, role: string, organization?: string): Promise<User> {
    try {
      // Create auth user
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      })

      if (error) throw error

      if (!data.user) throw new Error('Registration failed')

      // Create user profile
      const { data: userProfile, error: profileError } = await supabase
        .from('users')
        .insert({
          id: data.user.id,
          email,
          name,
          role: role as 'ngo' | 'buyer' | 'admin',
          organization,
          verified: false,
        })
        .select()
        .single()

      if (profileError) throw profileError

      return userProfile
    } catch (error) {
      console.error('Registration error:', error)
      throw error
    }
  },
}
