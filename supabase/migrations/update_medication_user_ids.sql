-- Step 1: Find your user ID
-- Run this query first to get your user ID:
SELECT id, email FROM auth.users;

-- Step 2: Update all medications with NULL user_id to belong to your account
-- IMPORTANT: Replace 'YOUR_USER_ID_HERE' with the actual UUID from Step 1
-- Example: UPDATE public.medications SET user_id = '123e4567-e89b-12d3-a456-426614174000'

UPDATE public.medications
SET user_id = 'YOUR_USER_ID_HERE'
WHERE user_id IS NULL AND name IS NOT NULL;

-- Step 3: Verify the update worked
-- Run this to confirm medications now have a user_id:
SELECT id, name, user_id, dosage, is_active
FROM public.medications
LIMIT 10;
