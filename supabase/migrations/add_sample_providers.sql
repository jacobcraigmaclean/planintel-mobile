-- Add sample healthcare providers for testing the mobile app

-- First, check if we have any providers already
DO $$
BEGIN
  -- Only insert if healthcare_providers table is empty or has very few records
  IF (SELECT COUNT(*) FROM public.healthcare_providers) < 5 THEN

    -- Primary Care Physicians
    INSERT INTO public.healthcare_providers (
      name, specialty, address, city, state, zip_code, phone, email,
      rating, accepts_new_patients, network_tier, bio, years_experience, languages
    ) VALUES
    (
      'Dr. Sarah Johnson',
      'Primary Care',
      '123 Medical Plaza',
      'Los Angeles',
      'CA',
      '90001',
      '(555) 123-4567',
      'sjohnson@healthcare.com',
      4.8,
      true,
      'Tier 1',
      'Board-certified family physician with over 15 years of experience providing comprehensive primary care services.',
      15,
      ARRAY['English', 'Spanish']
    ),
    (
      'Dr. Michael Chen',
      'Primary Care',
      '456 Health Center Dr',
      'San Francisco',
      'CA',
      '94102',
      '(555) 234-5678',
      'mchen@healthcare.com',
      4.9,
      true,
      'Tier 1',
      'Experienced primary care physician specializing in preventive medicine and chronic disease management.',
      12,
      ARRAY['English', 'Mandarin']
    ),

    -- Cardiologists
    (
      'Dr. Emily Rodriguez',
      'Cardiology',
      '789 Heart Institute',
      'San Diego',
      'CA',
      '92101',
      '(555) 345-6789',
      'erodriguez@cardio.com',
      4.7,
      true,
      'Tier 2',
      'Renowned cardiologist specializing in interventional cardiology and heart failure management.',
      20,
      ARRAY['English', 'Spanish']
    ),
    (
      'Dr. James Williams',
      'Cardiology',
      '321 Cardiac Care Blvd',
      'Los Angeles',
      'CA',
      '90015',
      '(555) 456-7890',
      'jwilliams@cardio.com',
      4.6,
      false,
      'Tier 1',
      'Expert in preventive cardiology and cardiovascular disease management with cutting-edge treatment approaches.',
      18,
      ARRAY['English']
    ),

    -- Dermatologists
    (
      'Dr. Lisa Anderson',
      'Dermatology',
      '555 Skin Care Plaza',
      'Santa Monica',
      'CA',
      '90401',
      '(555) 567-8901',
      'landerson@dermatology.com',
      4.9,
      true,
      'Tier 1',
      'Board-certified dermatologist specializing in medical and cosmetic dermatology.',
      10,
      ARRAY['English', 'French']
    ),

    -- Orthopedic Surgeons
    (
      'Dr. Robert Martinez',
      'Orthopedics',
      '888 Sports Medicine Center',
      'Pasadena',
      'CA',
      '91101',
      '(555) 678-9012',
      'rmartinez@orthopedics.com',
      4.8,
      true,
      'Tier 2',
      'Orthopedic surgeon specializing in sports medicine and joint replacement.',
      16,
      ARRAY['English', 'Spanish']
    ),
    (
      'Dr. Jennifer Taylor',
      'Orthopedics',
      '999 Bone & Joint Clinic',
      'Long Beach',
      'CA',
      '90802',
      '(555) 789-0123',
      'jtaylor@orthopedics.com',
      4.7,
      true,
      'Tier 1',
      'Expert in minimally invasive orthopedic surgery and sports injury rehabilitation.',
      14,
      ARRAY['English']
    ),

    -- Pediatricians
    (
      'Dr. David Kim',
      'Pediatrics',
      '222 Children''s Medical Plaza',
      'Irvine',
      'CA',
      '92602',
      '(555) 890-1234',
      'dkim@pediatrics.com',
      4.9,
      true,
      'Tier 1',
      'Compassionate pediatrician dedicated to providing comprehensive care for children from infancy through adolescence.',
      11,
      ARRAY['English', 'Korean']
    ),
    (
      'Dr. Amanda Garcia',
      'Pediatrics',
      '333 Kids Health Center',
      'San Jose',
      'CA',
      '95110',
      '(555) 901-2345',
      'agarcia@pediatrics.com',
      4.8,
      true,
      'Tier 2',
      'Board-certified pediatrician with special interest in childhood development and preventive care.',
      9,
      ARRAY['English', 'Spanish']
    ),

    -- Psychiatrists
    (
      'Dr. Thomas Brown',
      'Psychiatry',
      '444 Mental Health Institute',
      'Berkeley',
      'CA',
      '94704',
      '(555) 012-3456',
      'tbrown@psychiatry.com',
      4.6,
      true,
      'Tier 1',
      'Experienced psychiatrist specializing in anxiety disorders, depression, and cognitive behavioral therapy.',
      17,
      ARRAY['English']
    );

    RAISE NOTICE 'Sample healthcare providers added successfully';
  ELSE
    RAISE NOTICE 'Healthcare providers table already has data, skipping sample insert';
  END IF;
END $$;
