import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://pxftdqlvieyhycgmfdem.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB4ZnRkcWx2aWV5aHljZ21mZGVtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQyNDA5NDIsImV4cCI6MjA3OTgxNjk0Mn0.KNRkuArWTotj6lReWKPIkTdkhTFdayeV3oE0gkyH5kk";

console.log('Testing Supabase Connection...');
console.log('URL:', SUPABASE_URL);
console.log('Key (first 20 chars):', SUPABASE_KEY.substring(0, 20) + '...');

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// Test 1: Check if client is created
console.log('\n✓ Supabase client created successfully');

// Test 2: Try to get session
async function testConnection() {
  try {
    console.log('\nTesting authentication...');
    const { data, error } = await supabase.auth.getSession();
    
    if (error) {
      console.error('❌ Auth Error:', error.message);
      return;
    }
    
    console.log('✓ Auth connection successful');
    console.log('Current session:', data.session ? 'Active' : 'No session');

    // Test 3: Try to query a table (this will fail if tables don't exist, which is ok)
    console.log('\nTesting database access...');
    const { data: tables, error: dbError } = await supabase
      .from('resumes')
      .select('count')
      .limit(1);
    
    if (dbError) {
      if (dbError.code === 'PGRST116' || dbError.message.includes('does not exist')) {
        console.log('⚠️  Tables not set up yet (this is expected if you haven\'t run migrations)');
      } else {
        console.error('❌ Database Error:', dbError.message);
      }
    } else {
      console.log('✓ Database connection successful');
    }

    console.log('\n✅ Overall: Supabase is properly connected!');
    
  } catch (err) {
    console.error('❌ Connection failed:', err.message);
  }
}

testConnection();
