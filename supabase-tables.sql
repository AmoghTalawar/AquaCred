-- ===========================================
-- AQUACRED DATABASE SETUP
-- ===========================================

-- Step 1: Create users table for NGO and Buyer registration/login
CREATE TABLE IF NOT EXISTS public.users (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('ngo', 'buyer')),
    organization TEXT,
    verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Step 2: Create admins table for admin login
CREATE TABLE IF NOT EXISTS public.admins (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    department TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Step 3: Insert sample admin data
INSERT INTO public.admins (email, name, department, password_hash) VALUES
('admin@nccr.gov', 'NCCR Administrator', 'IT Security', 'admin123'),
('superadmin@nccr.gov', 'Super Administrator', 'System Administration', 'super123'),
('verifier@nccr.gov', 'Project Verifier', 'Verification Department', 'verify123')
ON CONFLICT (email) DO NOTHING;

-- Step 4: Enable Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;

-- TEMPORARY: Disable RLS for testing (remove this in production)
-- ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;

-- Step 5: Create policies for users table
DROP POLICY IF EXISTS "Users can view their own data" ON public.users;
CREATE POLICY "Users can view their own data" ON public.users
    FOR SELECT USING (auth.uid()::text = id::text);

DROP POLICY IF EXISTS "Users can update their own data" ON public.users;
CREATE POLICY "Users can update their own data" ON public.users
    FOR UPDATE USING (auth.uid()::text = id::text);

DROP POLICY IF EXISTS "Allow user registration" ON public.users;
CREATE POLICY "Allow user registration" ON public.users
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- Step 6: Create policies for admins table
DROP POLICY IF EXISTS "Admins can view their own data" ON public.admins;
CREATE POLICY "Allow admin login" ON public.admins
    FOR SELECT USING (true); -- Allow reading admin data for login purposes

DROP POLICY IF EXISTS "Admins can update their own data" ON public.admins;
CREATE POLICY "Admins can update their own data" ON public.admins
    FOR UPDATE USING (auth.uid()::text = id::text);

-- Step 7: Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Step 8: Create trigger for updated_at
DROP TRIGGER IF EXISTS handle_users_updated_at ON public.users;
CREATE TRIGGER handle_users_updated_at
    BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

-- ===========================================
-- VERIFICATION QUERIES (Run these after setup)
-- ===========================================

-- Check if tables were created:
-- SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_name IN ('users', 'admins');

-- Check admin data:
-- SELECT email, name, department FROM public.admins;

-- Check table structure:
-- SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'admins' AND table_schema = 'public' ORDER BY ordinal_position;