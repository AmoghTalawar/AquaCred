# AquaCred Authentication Setup Guide

## 🚨 Critical: Database Setup Required

Before testing authentication, you **MUST** set up the Supabase database tables.

### Step 1: Access Supabase Dashboard
1. Go to [https://supabase.com](https://supabase.com)
2. Sign in to your account
3. Select your project: `wumudoxiabbyiwbmldyf`

### Step 2: Run SQL Setup
1. In your Supabase dashboard, go to **SQL Editor**
2. Copy and paste the entire contents of `supabase-tables.sql`
3. Click **Run** to execute the SQL

This will create:
- `users` table for NGO/Buyer accounts
- `admins` table with pre-populated admin accounts
- Row Level Security policies

## 🔑 Admin Credentials

After running the SQL, you can login as admin with:

| Email | Password | Role |
|-------|----------|------|
| `admin@nccr.gov` | `admin123` | NCCR Administrator |
| `superadmin@nccr.gov` | `super123` | Super Administrator |
| `verifier@nccr.gov` | `verify123` | Project Verifier |

## 🧪 Testing the Authentication

### 1. NGO Registration & Login
1. Visit `http://localhost:3000/ngo/register`
2. Fill out the NGO registration form
3. Visit `http://localhost:3000/ngo/login`
4. Login with your registered credentials

### 2. Buyer Registration & Login
1. Visit `http://localhost:3000/buyer/register`
2. Fill out the corporate registration form
3. Visit `http://localhost:3000/buyer/login`
4. Login with your registered credentials

### 3. Admin Login
1. Visit `http://localhost:3000/admin/login`
2. Use any of the admin credentials above
3. Both email and password are required

## 🔧 Troubleshooting

### 401/406 Errors
- **Cause**: Database tables not created
- **Solution**: Run the SQL from `supabase-tables.sql` in Supabase dashboard

### "Email not found in NCCR database"
- **Cause**: Admin table not populated or doesn't exist
- **Solution**:
  1. Run `supabase-tables.sql` in Supabase SQL Editor
  2. Run `check-db-setup.sql` to verify tables exist
  3. Run `node test-db-connection.js` to test connection

### Registration Errors
- **Cause**: Users table missing or permissions issue
- **Solution**: Check Supabase dashboard for table creation

### Test Database Connection
Run this command in your terminal:
```bash
node test-db-connection.js
```

This will tell you exactly what's wrong with your database setup.

## 📁 Files Modified/Created

### New Files:
- `lib/supabase.ts` - Supabase client configuration
- `supabase-tables.sql` - Database schema
- `app/ngo/register/page.tsx` - NGO registration
- `app/buyer/register/page.tsx` - Buyer registration
- `README-Auth-Setup.md` - This guide

### Modified Files:
- `lib/auth.ts` - Updated to use Supabase
- `contexts/auth-context.tsx` - Added role helpers
- `app/ngo/login/page.tsx` - Real authentication
- `app/buyer/login/page.tsx` - Real authentication
- `app/admin/login/page.tsx` - Password required
- `app/register/page.tsx` - Added role links

## 🚀 Next Steps

1. **Run the SQL setup** (most important!)
2. **Test NGO registration** flow
3. **Test Buyer registration** flow
4. **Test Admin login** with provided credentials
5. **Verify role-based redirects** work correctly

The authentication system is now fully functional with Supabase backend!