// Diagnostic script to check policy data for jacobcraigmaclean@gmail.com
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://jjolkwljzxrvxqlwezim.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impqb2xrd2xqenhydnhxbHdlemltIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM4OTEyNjAsImV4cCI6MjA2OTQ2NzI2MH0.mF4xboqb4YXTqjI9RiZP8xtQKq6ctQSKgG4kMSLOCrc';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkPolicyData() {
  console.log('🔍 Checking policy data for jacobcraigmaclean@gmail.com...\n');

  // 1. Get user ID
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError) {
    console.error('❌ Auth error:', authError.message);
    return;
  }

  console.log('✅ User found:');
  console.log('   - ID:', user?.id);
  console.log('   - Email:', user?.email);
  console.log('');

  const userId = user?.id;

  // 2. Check policy_analysis table
  console.log('📋 Checking policy_analysis table...');
  const { data: policyAnalyses, error: analysisError } = await supabase
    .from('policy_analysis')
    .select('*')
    .eq('user_id', userId);

  if (analysisError) {
    console.error('❌ Error querying policy_analysis:', analysisError.message);
  } else {
    console.log(`   Found ${policyAnalyses?.length || 0} policy analyses`);
    if (policyAnalyses && policyAnalyses.length > 0) {
      policyAnalyses.forEach((policy, idx) => {
        console.log(`   [${idx + 1}] ID: ${policy.id}`);
        console.log(`       Document ID: ${policy.document_id}`);
        console.log(`       Coverage Type: ${policy.coverage_type || 'N/A'}`);
        console.log(`       Status: ${policy.status}`);
        console.log(`       User ID: ${policy.user_id}`);
        console.log(`       Has structured_data: ${!!policy.structured_data}`);
        console.log('');
      });
    }
  }
  console.log('');

  // 3. Check insurance_policies table
  console.log('📋 Checking insurance_policies table...');
  const { data: insurancePolicies, error: policiesError } = await supabase
    .from('insurance_policies')
    .select('*')
    .eq('user_id', userId);

  if (policiesError) {
    console.error('❌ Error querying insurance_policies:', policiesError.message);
  } else {
    console.log(`   Found ${insurancePolicies?.length || 0} insurance policies`);
    if (insurancePolicies && insurancePolicies.length > 0) {
      insurancePolicies.forEach((policy, idx) => {
        console.log(`   [${idx + 1}] ID: ${policy.id}`);
        console.log(`       Patient ID: ${policy.patient_id}`);
        console.log(`       User ID: ${policy.user_id}`);
        console.log(`       Vertical: ${policy.vertical || 'N/A'}`);
        console.log(`       Has structured_data: ${!!policy.structured_data}`);
        console.log('');
      });
    }
  }
  console.log('');

  // 4. Check patient_policies table
  console.log('📋 Checking patient_policies table...');
  const { data: patientPolicies, error: patientPoliciesError } = await supabase
    .from('patient_policies')
    .select('*')
    .eq('patient_id', userId);

  if (patientPoliciesError) {
    console.error('❌ Error querying patient_policies:', patientPoliciesError.message);
  } else {
    console.log(`   Found ${patientPolicies?.length || 0} patient policies`);
    if (patientPolicies && patientPolicies.length > 0) {
      patientPolicies.forEach((policy, idx) => {
        console.log(`   [${idx + 1}] ID: ${policy.id}`);
        console.log(`       Patient ID: ${policy.patient_id}`);
        console.log(`       Policy Number: ${policy.policy_number || 'N/A'}`);
        console.log('');
      });
    }
  }
  console.log('');

  // 5. Check documents table
  console.log('📋 Checking documents table...');
  const { data: documents, error: documentsError } = await supabase
    .from('documents')
    .select('*')
    .eq('user_id', userId)
    .eq('category', 'insurance');

  if (documentsError) {
    console.error('❌ Error querying documents:', documentsError.message);
  } else {
    console.log(`   Found ${documents?.length || 0} insurance documents`);
    if (documents && documents.length > 0) {
      documents.forEach((doc, idx) => {
        console.log(`   [${idx + 1}] ID: ${doc.id}`);
        console.log(`       Name: ${doc.name}`);
        console.log(`       User ID: ${doc.user_id}`);
        console.log(`       Category: ${doc.category}`);
        console.log('');
      });
    }
  }
  console.log('');

  console.log('✅ Diagnostic complete!');
}

checkPolicyData().catch(console.error);
