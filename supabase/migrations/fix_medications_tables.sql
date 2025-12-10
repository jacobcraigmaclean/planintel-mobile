-- Drop existing tables if they exist (to start fresh)
DROP TABLE IF EXISTS public.medication_dose_logs CASCADE;
DROP TABLE IF EXISTS public.medications CASCADE;

-- Create medications table
CREATE TABLE public.medications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  dosage TEXT NOT NULL,
  frequency TEXT NOT NULL CHECK (frequency IN ('daily', 'weekly', 'as_needed', 'custom')),
  times_per_day INTEGER NOT NULL DEFAULT 1,
  time_slots TEXT[] NOT NULL DEFAULT '{}',
  start_date DATE NOT NULL,
  end_date DATE,
  is_active BOOLEAN NOT NULL DEFAULT true,
  prescribing_doctor TEXT,
  pharmacy TEXT,
  refills_remaining INTEGER,
  pills_remaining INTEGER,
  instructions TEXT,
  side_effects TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create medication_dose_logs table
CREATE TABLE public.medication_dose_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  medication_id UUID NOT NULL REFERENCES public.medications(id) ON DELETE CASCADE,
  medication_name TEXT NOT NULL,
  dosage TEXT NOT NULL,
  scheduled_time TEXT NOT NULL,
  taken_at TIMESTAMP WITH TIME ZONE NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create indexes for better query performance
CREATE INDEX idx_medications_user_id ON public.medications(user_id);
CREATE INDEX idx_medications_is_active ON public.medications(is_active);
CREATE INDEX idx_medications_user_active ON public.medications(user_id, is_active);
CREATE INDEX idx_medication_dose_logs_user_id ON public.medication_dose_logs(user_id);
CREATE INDEX idx_medication_dose_logs_medication_id ON public.medication_dose_logs(medication_id);
CREATE INDEX idx_medication_dose_logs_taken_at ON public.medication_dose_logs(taken_at);
CREATE INDEX idx_medication_dose_logs_user_taken ON public.medication_dose_logs(user_id, taken_at);

-- Enable Row Level Security
ALTER TABLE public.medications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.medication_dose_logs ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for medications table

-- Users can view their own medications
CREATE POLICY "Users can view own medications"
  ON public.medications
  FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert their own medications
CREATE POLICY "Users can insert own medications"
  ON public.medications
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own medications
CREATE POLICY "Users can update own medications"
  ON public.medications
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Users can delete their own medications
CREATE POLICY "Users can delete own medications"
  ON public.medications
  FOR DELETE
  USING (auth.uid() = user_id);

-- Create RLS policies for medication_dose_logs table

-- Users can view their own dose logs
CREATE POLICY "Users can view own dose logs"
  ON public.medication_dose_logs
  FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert their own dose logs
CREATE POLICY "Users can insert own dose logs"
  ON public.medication_dose_logs
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own dose logs
CREATE POLICY "Users can update own dose logs"
  ON public.medication_dose_logs
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Users can delete their own dose logs
CREATE POLICY "Users can delete own dose logs"
  ON public.medication_dose_logs
  FOR DELETE
  USING (auth.uid() = user_id);

-- Create trigger to automatically update the updated_at column
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_medications_updated_at
  BEFORE UPDATE ON public.medications
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Add helpful comments
COMMENT ON TABLE public.medications IS 'Stores user medication prescriptions and schedules';
COMMENT ON TABLE public.medication_dose_logs IS 'Tracks when users take their medications';
COMMENT ON COLUMN public.medications.time_slots IS 'Array of times in HH:MM format when medication should be taken';
COMMENT ON COLUMN public.medications.frequency IS 'How often medication should be taken: daily, weekly, as_needed, or custom';
