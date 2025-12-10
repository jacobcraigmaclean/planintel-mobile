-- Add sample health records for testing the mobile app
-- Replace 'YOUR_USER_ID' with your actual user ID when running this

DO $$
DECLARE
  user_id_var UUID := '55cb22bf-3784-4498-96a9-5232b8cfebc5'; -- Your user ID
BEGIN
  -- Only insert if health_records table has very few records for this user
  IF (SELECT COUNT(*) FROM public.health_records WHERE patient_id = user_id_var) < 3 THEN

    -- Lab Results
    INSERT INTO public.health_records (
      patient_id, file_name, category, provider_type, upload_date,
      file_type, file_size, notes, uploaded_by_provider_name, is_visible
    ) VALUES
    (
      user_id_var,
      'Blood Work - Complete Metabolic Panel',
      'Lab Results',
      'Laboratory',
      '2024-11-15'::date,
      'PDF',
      245760, -- ~240 KB
      'Routine annual physical exam blood work. All values within normal range.',
      'LabCorp',
      true
    ),
    (
      user_id_var,
      'Lipid Panel Results',
      'Lab Results',
      'Laboratory',
      '2024-10-22'::date,
      'PDF',
      189440, -- ~185 KB
      'Cholesterol screening. LDL slightly elevated, recommend dietary changes.',
      'Quest Diagnostics',
      true
    ),

    -- Visit Notes
    (
      user_id_var,
      'Annual Physical Examination',
      'Visit Notes',
      'Primary Care',
      '2024-11-20'::date,
      'PDF',
      412672, -- ~403 KB
      'Annual checkup with Dr. Johnson. Blood pressure normal, weight stable.',
      'Dr. Sarah Johnson',
      true
    ),
    (
      user_id_var,
      'Cardiology Consultation',
      'Visit Notes',
      'Specialist',
      '2024-09-10'::date,
      'PDF',
      356352, -- ~348 KB
      'Follow-up consultation for heart health. EKG normal, no concerns.',
      'Dr. Emily Rodriguez',
      true
    ),

    -- Imaging
    (
      user_id_var,
      'Chest X-Ray',
      'Imaging',
      'Radiology',
      '2024-08-05'::date,
      'PDF',
      1048576, -- 1 MB
      'Routine chest X-ray. No abnormalities detected.',
      'Imaging Center of LA',
      true
    ),
    (
      user_id_var,
      'MRI - Lower Back',
      'Imaging',
      'Radiology',
      '2024-07-12'::date,
      'PDF',
      2097152, -- 2 MB
      'MRI scan for lower back pain assessment. Mild disc degeneration noted.',
      'Advanced Imaging Associates',
      true
    ),

    -- Prescriptions
    (
      user_id_var,
      'Prescription - Lisinopril',
      'Prescription',
      'Pharmacy',
      '2024-11-20'::date,
      'PDF',
      102400, -- 100 KB
      'Blood pressure medication. 10mg daily.',
      'CVS Pharmacy',
      true
    ),

    -- Vaccinations
    (
      user_id_var,
      'Flu Vaccination Record',
      'Vaccination',
      'Primary Care',
      '2024-10-01'::date,
      'PDF',
      81920, -- 80 KB
      '2024-2025 seasonal flu vaccine administered.',
      'Dr. Sarah Johnson',
      true
    ),
    (
      user_id_var,
      'COVID-19 Booster',
      'Vaccination',
      'Pharmacy',
      '2024-09-15'::date,
      'PDF',
      92160, -- 90 KB
      'COVID-19 booster vaccination. Updated formulation.',
      'Walgreens Pharmacy',
      true
    ),

    -- Other
    (
      user_id_var,
      'Allergy Test Results',
      'Other',
      'Specialist',
      '2024-06-20'::date,
      'PDF',
      276480, -- ~270 KB
      'Comprehensive allergy panel. Positive for tree pollen and dust mites.',
      'Allergy & Asthma Center',
      true
    );

    RAISE NOTICE 'Sample health records added successfully for user %', user_id_var;
  ELSE
    RAISE NOTICE 'Health records table already has data for this user, skipping sample insert';
  END IF;
END $$;
