// src/pages/Auth/SignUpIn.test.jsx
import { fireEvent, screen, waitFor } from "@testing-library/react"; // 🚨 FIX 1: Import 'screen' for assertions
import {
    mockSupabase,
    resetAllMocks,
    setupJSDOM
} from "@unit/supabase-mocks.jsx";
import { renderSignUpIn } from "@unit/test-harness.jsx";


// Set a test email that is designated for the Dev Bypass in the component's internal logic
const TEST_BYPASS_EMAIL = "test1@example.com";
const STANDARD_EMAIL = "user@example.com";

describe("SignUpIn Component - Magic Link Flow", () => {
  // Apply JSDOM fix once before all tests
  beforeAll(() => {
    setupJSDOM();
  });

  // Set up the environment before each test
  beforeEach(() => {
    resetAllMocks();
    // Setup global window properties for bypass tests
    delete window.location;
    window.location = { href: "", origin: "http://localhost:3000" };
  });

  // --- Integration Test: Successful Magic Link Request (Standard User) ---
 test('Requests magic link for standard user', async () => {
    // 🚨 NOTE: mockSupabase is used here via the file-level import.
    
    // Set mock response for success
    mockSupabase.auth.signInWithOtp.mockResolvedValue({ 
        data: { user: null, session: null }, 
        error: null 
    });
    
    // Destructure the harness tools *after* setting the mock
    const { emailInput, submitForm } = renderSignUpIn(); 

    // ACT
    fireEvent.change(emailInput, { target: { value: STANDARD_EMAIL } });
    submitForm(); 

    // ASSERT
    await waitFor(() => {
        expect(mockSupabase.auth.signInWithOtp).toHaveBeenCalledWith({
            email: STANDARD_EMAIL,
            options: {
                emailRedirectTo: 'http://localhost:3000/profile', 
            },
        });
    });
});

  // --- Integration Test: Dev Bypass Success ---
 test('Bypasses OTP flow for designated test email and redirects', async () => {
    // ARRANGE
    const mockLoginUrl = 'http://localhost:3000/auth/v1/verify?token=test_jwt';
    
    // 🚨 NOTE: mockSupabase is used here via the file-level import.
    // Mock the Edge Function success response
    mockSupabase.functions.invoke.mockResolvedValue({ 
        data: { loginUrl: mockLoginUrl }, 
        error: null 
    });

    // Destructure the harness tools
    const { emailInput, submitForm } = renderSignUpIn(); 
    
    // Set environment variable (Crucial step for this integration logic)
    global.import = { meta: { env: { VITE_ENV: 'development' } } };

    // ACT
    fireEvent.change(emailInput, { target: { value: TEST_BYPASS_EMAIL } });
    submitForm();

    // ASSERT
    await waitFor(() => {
        // 1. Check if the Dev Bypass Edge Function was called
        expect(mockSupabase.functions.invoke).toHaveBeenCalledWith('dev-login', {
            body: { email: TEST_BYPASS_EMAIL },
        });
        
        // 2. Ensure standard OTP flow was NOT called (Critical negative assertion)
        expect(mockSupabase.auth.signInWithOtp).not.toHaveBeenCalled();

        // 3. Check for immediate window redirect
        expect(window.location.href).toBe(mockLoginUrl);
    });
});

  // --- Integration Test: Supabase API Error Handling ---
  test('Handles Supabase API error gracefully', async () => {
    // ARRANGE
    const apiError = { message: 'Rate limit exceeded.' };
    
    // 🚨 NOTE: mockSupabase is used here via the file-level import.
    // Mock the Supabase call to return an error
    mockSupabase.auth.signInWithOtp.mockResolvedValue({
        data: null,
        error: apiError,
    });

    // Destructure the harness tools
    const { emailInput, submitForm } = renderSignUpIn();

    // ACT
    fireEvent.change(emailInput, { target: { value: STANDARD_EMAIL } });
    submitForm(); 

    // ASSERT
    // 1. Wait for the API call to complete
    await waitFor(() => {
        expect(mockSupabase.auth.signInWithOtp).toHaveBeenCalled();
    });
    
    // 2. Check that the error message is displayed (using the imported 'screen')
    expect(screen.getByText(/Rate limit exceeded./i)).toBeInTheDocument(); 

    // 3. Check that the UI state is reset
    expect(screen.getByRole('button', { name: /Send Login Link/i })).toBeEnabled();
});

// --- Additional Dev-login / Bypass Tests ---
test('Dev Bypass falls back to standard OTP when edge function returns an error', async () => {
    // ARRANGE: edge function returns an error
    mockSupabase.functions.invoke.mockResolvedValue({ data: null, error: { message: 'fn failure' } });

    mockSupabase.auth.signInWithOtp.mockResolvedValue({ data: null, error: null });

    const { emailInput, submitForm } = renderSignUpIn();
    global.import = { meta: { env: { VITE_ENV: 'development' } } };

    // ACT
    fireEvent.change(emailInput, { target: { value: TEST_BYPASS_EMAIL } });
    submitForm();

    // ASSERT: dev function called, but OTP also invoked as fallback
    await waitFor(() => {
        expect(mockSupabase.functions.invoke).toHaveBeenCalledWith('dev-login', { body: { email: TEST_BYPASS_EMAIL } });
        expect(mockSupabase.auth.signInWithOtp).toHaveBeenCalled();
        // window.location.href should remain empty string (no redirect)
        expect(window.location.href).toBe('');
    });
});

test('Does not call dev-login when email is not in dev bypass list', async () => {
    // ARRANGE
    mockSupabase.functions.invoke.mockResolvedValue({ data: { loginUrl: 'x' }, error: null });
    mockSupabase.auth.signInWithOtp.mockResolvedValue({ data: null, error: null });

    const { emailInput, submitForm } = renderSignUpIn();

    // ACT: use a standard email (not in DEV_TEST_EMAILS)
    fireEvent.change(emailInput, { target: { value: STANDARD_EMAIL } });
    submitForm();

    // ASSERT: OTP flow used, dev function not invoked
    await waitFor(() => {
        expect(mockSupabase.auth.signInWithOtp).toHaveBeenCalled();
        expect(mockSupabase.functions.invoke).not.toHaveBeenCalled();
    });
});
});