-- Migrate existing prescription data to new medication fields

-- Copy drug_name to name if name is null
UPDATE public.medications
SET name = drug_name
WHERE name IS NULL AND drug_name IS NOT NULL;

-- Copy relevant prescription fields to medication fields
UPDATE public.medications
SET
  dosage = COALESCE(dosage, ''),
  frequency = COALESCE(frequency, 'daily'),
  times_per_day = COALESCE(times_per_day, 1),
  time_slots = COALESCE(time_slots, ARRAY['08:00']::TEXT[]),
  start_date = COALESCE(start_date, CURRENT_DATE),
  is_active = COALESCE(is_active, status = 'active'),
  prescribing_doctor = COALESCE(prescribing_doctor, prescribing_provider),
  refills_remaining = COALESCE(refills_remaining, refills_remaining),
  pills_remaining = COALESCE(pills_remaining, quantity)
WHERE name IS NOT NULL;

-- Set default values for any remaining nulls in required fields
UPDATE public.medications
SET
  dosage = 'Not specified'
WHERE name IS NOT NULL AND (dosage IS NULL OR dosage = '');

UPDATE public.medications
SET
  frequency = 'daily'
WHERE name IS NOT NULL AND frequency IS NULL;

UPDATE public.medications
SET
  times_per_day = 1
WHERE name IS NOT NULL AND times_per_day IS NULL;

UPDATE public.medications
SET
  time_slots = ARRAY['08:00']::TEXT[]
WHERE name IS NOT NULL AND (time_slots IS NULL OR time_slots = '{}');

UPDATE public.medications
SET
  start_date = CURRENT_DATE
WHERE name IS NOT NULL AND start_date IS NULL;

UPDATE public.medications
SET
  is_active = true
WHERE name IS NOT NULL AND is_active IS NULL;

-- Add a comment to track migration
COMMENT ON TABLE public.medications IS 'Migrated from prescriptions - stores user medication prescriptions and schedules';
