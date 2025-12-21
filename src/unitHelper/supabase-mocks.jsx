// src/codeChecks/unitHelper/supabase-mocks.jsx
import { vi } from "vitest";

// --- Database Mock Chain ---
const mockDbQuery = {
  // 1. Mock the .select() part
  select: vi.fn(() => mockDbQuery),
  // 2. Mock the .eq() part
  eq: vi.fn().mockResolvedValue({
    data: [{ profile_img_url: "mock_url" }], 
    error: null,
  }),
  // 3. Mock single()
  single: vi.fn().mockResolvedValue({ data: { profile_img_url: "mock_url" }, error: null }),
  // Add other DB methods (insert, update, etc.) here if needed
};
const mockFrom = vi.fn(() => mockDbQuery); // Base .from() mock

// --- Supabase Mock Object ---
export const mockCleanup = vi.fn();

export const mockSupabase = {
  auth: {
    signInWithOtp: vi.fn(),
    
    // 🚨 FIX 3: Correctly structure the onAuthStateChange mock to include 'data' and 'subscription'
    onAuthStateChange: vi.fn(() => ({
      data: {
        subscription: {
          unsubscribe: mockCleanup,
        },
      },
    })),
    
    // getSession mock (required by Header)
    getSession: vi.fn().mockResolvedValue({
      data: {
        session: null, // Default to no session for generic tests
      },
      error: null,
    }),
  },
  functions: {
    invoke: vi.fn(),
  },
  // Add the DB mock
  from: mockFrom,
};

// --- Module Mocking ---
vi.mock("@db/supabaseClient", () => ({
  supabase: mockSupabase,
}));

// Mocking useNavigate and Link (The Link mock requires this file to be .jsx)
export const mockNavigate = vi.fn();
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    // Keep a simple Link for Header/Footer rendering
    Link: (props) => <a {...props} href={props.to} />,
  };
});

// --- Helper Functions ---

// Helper to easily reset all mocks before each test
export const resetAllMocks = () => {
  mockSupabase.auth.signInWithOtp.mockClear();
  mockSupabase.functions.invoke.mockClear();
  mockSupabase.auth.getSession.mockClear();
  mockSupabase.auth.onAuthStateChange.mockClear();
  mockFrom.mockClear(); // Clear the DB mock base
  mockNavigate.mockClear();
};

// Global setup for JSDOM issues
export const setupJSDOM = () => {
  // Mock the unimplemented requestSubmit() function in JSDOM
  if (typeof window.HTMLFormElement.prototype.requestSubmit === "undefined") {
    window.HTMLFormElement.prototype.requestSubmit = function () {};
  }
};