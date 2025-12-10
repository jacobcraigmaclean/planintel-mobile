# Supabase CLI Setup Complete ✅

## What's Configured:
- ✅ Supabase CLI installed
- ✅ Logged in with access token
- ✅ Linked to project: `jjolkwljzxrvxqlwezim`

## How to Use Going Forward:

### Creating New Database Changes:

**Option 1: Run SQL directly in Supabase Dashboard (Recommended)**
1. Go to https://supabase.com/dashboard/project/jjolkwljzxrvxqlwezim/sql/new
2. Write your SQL
3. Click Run

**Option 2: Create a migration with CLI**
```bash
cd ~/Desktop/planintel-mobile
export PATH="/opt/homebrew/bin:$PATH"

# Create a new migration file
supabase migration new your_migration_name

# Edit the migration file in supabase/migrations/

# Push to Supabase
supabase db push
```

### View Database Status:
```bash
cd ~/Desktop/planintel-mobile
export PATH="/opt/homebrew/bin:$PATH"
supabase db diff
```

### Generate TypeScript Types from Database:
```bash
cd ~/Desktop/planintel-mobile
export PATH="/opt/homebrew/bin:$PATH"
supabase gen types typescript --linked > src/types/database.ts
```

## Important Notes:

- Your mobile app and Lovable web app **share the same Supabase database**
- Any changes made in either place will be reflected in both
- The `appointments` table is already created and ready to use!
- For future migrations, you can either:
  - Run SQL directly in the Supabase dashboard (easier)
  - Use the CLI to create migration files (better for version control)

## Quick Reference:

- **Project URL**: https://jjolkwljzxrvxqlwezim.supabase.co
- **Project ID**: jjolkwljzxrvxqlwezim
- **Dashboard**: https://supabase.com/dashboard/project/jjolkwljzxrvxqlwezim
