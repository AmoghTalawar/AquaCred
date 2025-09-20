import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://wumudoxiabbyiwbmldyf.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind1bXVkb3hpYWJieWl3Ym1sZHlmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgzMzY0MjUsImV4cCI6MjA3MzkxMjQyNX0.o9YnSf7C00l7kUfLR0KZUt_Dr3G5niIWJSyqP9PdsOA'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string
          role: 'ngo' | 'buyer' | 'admin'
          organization?: string
          verified: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          name: string
          role: 'ngo' | 'buyer' | 'admin'
          organization?: string
          verified?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string
          role?: 'ngo' | 'buyer' | 'admin'
          organization?: string
          verified?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      admins: {
        Row: {
          id: string
          email: string
          name: string
          department: string
          password_hash: string
          created_at: string
        }
        Insert: {
          id?: string
          email: string
          name: string
          department: string
          password_hash: string
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string
          department?: string
          password_hash?: string
          created_at?: string
        }
      }
    }
  }
}