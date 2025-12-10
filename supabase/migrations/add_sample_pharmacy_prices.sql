-- Add sample pharmacy prices for testing the Compare Prices feature
DO $$
DECLARE
  user_id_var UUID := '55cb22bf-3784-4498-96a9-5232b8cfebc5';
  medication_id_var UUID;
BEGIN
  -- Get the Lisinopril medication ID for this user
  SELECT id INTO medication_id_var
  FROM public.medications
  WHERE user_id = user_id_var
  AND name ILIKE '%Lisinopril%'
  LIMIT 1;

  -- Only insert if we found the medication
  IF medication_id_var IS NOT NULL THEN
    -- Check if prices already exist
    IF (SELECT COUNT(*) FROM public.pharmacy_prices WHERE medication_id = medication_id_var) < 3 THEN

      INSERT INTO public.pharmacy_prices (
        medication_id, pharmacy_name, pharmacy_type, price, quantity,
        distance_miles, address, phone, in_stock, discount_available, discount_program
      ) VALUES
      -- Chain Pharmacies
      (
        medication_id_var,
        'CVS Pharmacy #2841',
        'chain',
        12.99,
        30,
        0.8,
        '1234 Main Street, Los Angeles, CA 90001',
        '(555) 123-4567',
        true,
        true,
        'GoodRx'
      ),
      (
        medication_id_var,
        'Walgreens #5632',
        'chain',
        15.49,
        30,
        1.2,
        '5678 Broadway Ave, Los Angeles, CA 90002',
        '(555) 234-5678',
        true,
        false,
        NULL
      ),
      (
        medication_id_var,
        'Walmart Pharmacy',
        'chain',
        9.99,
        30,
        3.5,
        '9101 Commerce Way, Los Angeles, CA 90003',
        '(555) 345-6789',
        true,
        true,
        'Walmart Savings Program'
      ),
      (
        medication_id_var,
        'Costco Pharmacy',
        'chain',
        7.50,
        30,
        5.2,
        '1122 Warehouse Blvd, Los Angeles, CA 90004',
        '(555) 456-7890',
        true,
        false,
        NULL
      ),
      (
        medication_id_var,
        'RiteAid #1892',
        'chain',
        16.99,
        30,
        2.1,
        '3344 Oak Street, Los Angeles, CA 90005',
        '(555) 567-8901',
        true,
        true,
        'RiteAid Rewards'
      ),
      (
        medication_id_var,
        'Target Pharmacy',
        'chain',
        11.25,
        30,
        2.8,
        '5566 Plaza Drive, Los Angeles, CA 90006',
        '(555) 678-9012',
        true,
        false,
        NULL
      ),

      -- Online Pharmacies
      (
        medication_id_var,
        'GoodRx Mail Order',
        'online',
        6.89,
        30,
        NULL,
        NULL,
        NULL,
        true,
        true,
        'GoodRx Gold'
      ),
      (
        medication_id_var,
        'Amazon Pharmacy',
        'online',
        8.50,
        30,
        NULL,
        NULL,
        NULL,
        true,
        true,
        'Prime Savings'
      ),
      (
        medication_id_var,
        'Blink Health',
        'online',
        7.25,
        30,
        NULL,
        NULL,
        NULL,
        true,
        false,
        NULL
      ),

      -- Independent Pharmacy
      (
        medication_id_var,
        'Local Health Pharmacy',
        'independent',
        18.50,
        30,
        1.5,
        '7788 Community Lane, Los Angeles, CA 90007',
        '(555) 789-0123',
        true,
        false,
        NULL
      ),
      (
        medication_id_var,
        'Family Care Pharmacy',
        'independent',
        17.99,
        30,
        2.3,
        '9900 Neighborhood St, Los Angeles, CA 90008',
        '(555) 890-1234',
        false,
        false,
        NULL
      );

      RAISE NOTICE 'Sample pharmacy prices added successfully for medication %', medication_id_var;
    ELSE
      RAISE NOTICE 'Pharmacy prices already exist for this medication, skipping sample insert';
    END IF;
  ELSE
    RAISE NOTICE 'No Lisinopril medication found for user %, skipping pharmacy prices', user_id_var;
  END IF;
END $$;
