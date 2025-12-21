// src/services/supabaseClient.test.js

import { describe, expect, it, vi } from 'vitest';

// Mock environment variables before importing the client to prevent config errors
vi.stubEnv('VITE_SUPABASE_URL', 'https://test.supabase.co');
vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'test-anon-key');

// 1. Define a simple mock object reference at the top level.
const mockCreateClient = vi.fn(() => ({
  // Mock the resulting client instance methods
  from: vi.fn().mockReturnThis(),
  select: vi.fn().mockReturnThis(),
  auth: {
    getSession: vi.fn(), 
  }
}));

// 2. Mock the external Supabase library. 
// This call is HOISTED. It must only contain references to already defined variables.
// The factory function must return the mocked objects.
vi.mock('@supabase/supabase-js', () => ({
  createClient: mockCreateClient, // Use the simple reference defined above
}));


// 3. Use a dynamic import for the file being tested.
// This ensures 'supabaseClient.js' is only loaded and executed *after* // the vi.mock call (which includes the mockCreateClient reference) is fully processed.
// We wrap the import in a function to control its execution timing.
const importClient = async () => {
    return (await import('./supabaseClient'));
}

// 4. Execute the import synchronously before the tests start
// This ensures 'supabase' is defined for the tests, but only after mocking.
const { supabase } = await importClient();


describe('Supabase Client', () => {

  it('Create the client instance and be defined', () => {
    // Confirms the client variable was successfully created/exported
    expect(supabase).toBeDefined();
  });
  
  it('Call createClient once with the correct URL and Key from environment variables', () => {
    const expectedUrl = import.meta.env.VITE_SUPABASE_URL;
    const expectedKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

    // We use the mocked function to check the calls
    expect(mockCreateClient).toHaveBeenCalledOnce();
    
    expect(mockCreateClient).toHaveBeenCalledWith(
      expectedUrl, 
      expectedKey
    );
  });
});