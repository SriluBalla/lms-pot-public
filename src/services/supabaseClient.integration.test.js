// src/services/supabaseClient.integration.test.js

// IMPORTANT: Do NOT mock the supabase-js library in this file!
import { describe, expect, it } from 'vitest';

// ⚠️ We only run this test if we know the environment variables are set!
const isReady = process.env.VITE_SUPABASE_URL && process.env.VITE_SUPABASE_ANON_KEY;

// Use describe.runIf(condition) to only execute if environment is configured
describe.runIf(isReady)('Supabase Client Integration Test', () => {

  it('Ping the database and retrieve basic session data (if connected)', async () => {
    // Dynamically import the client so the file doesn't crash on load if env vars are missing
    const { supabase } = await import('./supabaseClient');

    // This is a common, non-destructive ping test. It checks the session, 
    // which confirms the client is initialized and talking to the API endpoint.
    const { data, error } = await supabase.auth.getSession();

    // 1. Ensure there was no API connection error
    expect(error).toBeNull();
    
    // 2. Ensure the data object is defined (meaning the API responded)
    expect(data).toBeDefined();

    // 3. Optional: Check if the user is currently logged in (not strictly necessary for connection check)
    // expect(data.session).toBeNull(); 
  }, 10000); // Set a timeout to 10 seconds (network calls can be slow)

  // You could add a test here to try and fetch from a public table if you have one.
});