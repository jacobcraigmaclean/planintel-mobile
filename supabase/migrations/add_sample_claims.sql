-- Add sample insurance claims for testing the mobile app

DO $$
DECLARE
  user_id_var UUID := '55cb22bf-3784-4498-96a9-5232b8cfebc5'; -- Your user ID
BEGIN
  -- Only insert if claims table has very few records for this user
  IF (SELECT COUNT(*) FROM public.claims WHERE user_id = user_id_var) < 3 THEN

    INSERT INTO public.claims (
      user_id, claim_number, status, amount, service_date, submission_date,
      provider_name, service_type, diagnosis_code, notes, approved_amount, denial_reason
    ) VALUES
    -- Approved Claims
    (
      user_id_var,
      'CLM-2024-11-001',
      'approved',
      450.00,
      '2024-11-15'::date,
      '2024-11-16'::date,
      'Dr. Sarah Johnson - Primary Care',
      'Annual Physical Examination',
      'Z00.00',
      'Routine annual checkup with blood work and vitals assessment.',
      450.00,
      NULL
    ),
    (
      user_id_var,
      'CLM-2024-10-003',
      'approved',
      1250.00,
      '2024-10-22'::date,
      '2024-10-23'::date,
      'Advanced Imaging Associates',
      'MRI - Lower Back',
      'M54.5',
      'MRI scan for lower back pain evaluation.',
      1100.00,
      NULL
    ),
    (
      user_id_var,
      'CLM-2024-09-005',
      'approved',
      325.50,
      '2024-09-10'::date,
      '2024-09-11'::date,
      'Dr. Emily Rodriguez - Cardiology',
      'Cardiology Consultation',
      'I10',
      'Follow-up consultation for hypertension management.',
      325.50,
      NULL
    ),

    -- Processing Claims
    (
      user_id_var,
      'CLM-2024-12-001',
      'processing',
      875.00,
      '2024-12-01'::date,
      '2024-12-02'::date,
      'LabCorp',
      'Comprehensive Blood Panel',
      'Z00.00',
      'Complete metabolic panel and lipid screening.',
      NULL,
      NULL
    ),
    (
      user_id_var,
      'CLM-2024-11-008',
      'processing',
      2150.00,
      '2024-11-25'::date,
      '2024-11-26'::date,
      'Dr. Robert Martinez - Orthopedics',
      'Orthopedic Consultation & X-Ray',
      'M25.561',
      'Knee pain evaluation with imaging.',
      NULL,
      NULL
    ),

    -- Pending Claims
    (
      user_id_var,
      'CLM-2024-12-004',
      'pending',
      195.00,
      '2024-12-05'::date,
      '2024-12-06'::date,
      'CVS Pharmacy',
      'Prescription Medication',
      NULL,
      'Monthly prescription refill for blood pressure medication.',
      NULL,
      NULL
    ),
    (
      user_id_var,
      'CLM-2024-12-002',
      'pending',
      550.00,
      '2024-12-03'::date,
      '2024-12-04'::date,
      'Imaging Center of LA',
      'Chest X-Ray',
      'R05',
      'Routine chest X-ray for persistent cough.',
      NULL,
      NULL
    ),

    -- Denied Claim
    (
      user_id_var,
      'CLM-2024-10-007',
      'denied',
      425.00,
      '2024-10-18'::date,
      '2024-10-19'::date,
      'Elite Wellness Spa',
      'Wellness Treatment',
      NULL,
      'Alternative wellness therapy session.',
      0.00,
      'Service not covered under current insurance plan. Alternative medicine treatments require prior authorization.'
    ),

    -- Partially Approved Claim
    (
      user_id_var,
      'CLM-2024-11-005',
      'approved',
      1500.00,
      '2024-11-10'::date,
      '2024-11-11'::date,
      'Dr. Lisa Anderson - Dermatology',
      'Dermatology Consultation & Procedure',
      'L57.0',
      'Skin lesion removal and biopsy.',
      1200.00,
      NULL
    ),

    -- Recent Pending
    (
      user_id_var,
      'CLM-2024-12-006',
      'pending',
      85.00,
      '2024-12-07'::date,
      '2024-12-08'::date,
      'Walgreens Pharmacy',
      'COVID-19 Booster Vaccination',
      'Z23',
      '2024-2025 COVID booster vaccine administration.',
      NULL,
      NULL
    );

    RAISE NOTICE 'Sample insurance claims added successfully for user %', user_id_var;
  ELSE
    RAISE NOTICE 'Claims table already has data for this user, skipping sample insert';
  END IF;
END $$;
