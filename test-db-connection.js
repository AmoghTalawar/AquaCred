// Simple test script to verify Supabase connection and table setup
// Run with: node test-db-connection.js

const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://wumudoxiabbyiwbmldyf.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind1bXVkb3hpYWJieWl3Ym1sZHlmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgzMzY0MjUsImV4cCI6MjA3MzkxMjQyNX0.o9YnSf7C00l7kUfLR0KZUt_Dr3G5niIWJSyqP9PdsOA'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testConnection() {
  console.log('🔍 Testing Supabase connection...\n')

  try {
    // Test basic connection
    const { data, error } = await supabase.from('admins').select('*').limit(1)

    if (error) {
      console.log('❌ Database connection failed!')
      console.log('Error:', error.message)

      if (error.code === 'PGRST116') {
        console.log('\n💡 SOLUTION: The "admins" table does not exist!')
        console.log('📋 Please run the SQL from supabase-tables.sql in your Supabase dashboard')
      }
    } else {
      console.log('✅ Database connection successful!')
      console.log('📊 Found', data.length, 'admin records')

      if (data.length > 0) {
        console.log('\n👤 Admin accounts found:')
        data.forEach((admin, index) => {
          console.log(`${index + 1}. ${admin.email} (${admin.name})`)
        })
      } else {
        console.log('\n⚠️  No admin records found. Please run the INSERT statements from supabase-tables.sql')
      }
    }
  } catch (err) {
    console.log('❌ Connection test failed:', err.message)
  }
}

testConnection()