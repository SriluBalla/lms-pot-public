import { createClient } from '@supabase/supabase-js';

// Ensure these variables are defined in your .env.local file.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Check for missing variables before initialization (good practice)
if (!supabaseUrl || !supabaseKey) {
  console.error(
    `FATAL ERROR: Supabase configuration missing.\n` +
    `VITE_SUPABASE_URL: ${supabaseUrl ? 'Set' : 'Missing'}\n` +
    `VITE_SUPABASE_ANON_KEY: ${supabaseKey ? 'Set' : 'Missing'}\n\n` +
    `Check: Ensure .env.local exists in the project root and you have restarted the server.`
  );
  // Throwing an error ensures the app doesn't proceed with a broken client
  throw new Error("Supabase environment configuration error."); 
}

// Initialize and export the single Supabase client instance
export const supabase = createClient(supabaseUrl, supabaseKey);