-- Create pharmacy_prices table for storing medication price comparisons
CREATE TABLE IF NOT EXISTS public.pharmacy_prices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  medication_id UUID NOT NULL REFERENCES public.medications(id) ON DELETE CASCADE,
  pharmacy_name TEXT NOT NULL,
  pharmacy_type TEXT NOT NULL CHECK (pharmacy_type IN ('chain', 'independent', 'online')),
  price DECIMAL(10, 2) NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 30,
  distance_miles DECIMAL(5, 1),
  address TEXT,
  phone TEXT,
  in_stock BOOLEAN NOT NULL DEFAULT true,
  discount_available BOOLEAN NOT NULL DEFAULT false,
  discount_program TEXT,
  last_updated TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Add RLS policies
ALTER TABLE public.pharmacy_prices ENABLE ROW LEVEL SECURITY;

-- Users can view pharmacy prices for their own medications
CREATE POLICY "Users can view pharmacy prices for their medications"
  ON public.pharmacy_prices
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.medications
      WHERE medications.id = pharmacy_prices.medication_id
      AND medications.user_id = auth.uid()
    )
  );

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_pharmacy_prices_medication_id ON public.pharmacy_prices(medication_id);
CREATE INDEX IF NOT EXISTS idx_pharmacy_prices_price ON public.pharmacy_prices(price);
CREATE INDEX IF NOT EXISTS idx_pharmacy_prices_distance ON public.pharmacy_prices(distance_miles);

-- Add comment
COMMENT ON TABLE public.pharmacy_prices IS 'Stores medication price comparisons across different pharmacies';
