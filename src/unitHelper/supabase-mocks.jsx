// src/codeChecks/unitHelper/supabase-mocks.jsx
import { vi } from "vitest";

const mockCleanup = vi.fn();

// --- Database Mock Chain ---
const mockDbQuery = {
  select: vi.fn().mockReturnThis(),
  eq: vi.fn().mockReturnThis(),
  single: vi.fn().mockImplementation(() => Promise.resolve({ data: null, error: null })),
  maybeSingle: vi.fn().mockImplementation(() => Promise.resolve({ data: null, error: null })),
  upsert: vi.fn().mockImplementation(() => Promise.resolve({ data: null, error: null })),
  insert: vi.fn().mockImplementation(() => Promise.resolve({ data: null, error: null })),
};

const mockFrom = vi.fn(() => mockDbQuery);

// --- Supabase Mock Object ---
export const mockSupabase = {
  auth: {
    getUser: vi.fn().mockResolvedValue({ data: { user: null }, error: null }),
    signInWithOtp: vi.fn(),
    verifyOtp: vi.fn(),
    onAuthStateChange: vi.fn(() => ({
      data: { subscription: { unsubscribe: mockCleanup } },
    })),
    getSession: vi.fn().mockResolvedValue({ data: { session: null }, error: null }),
  },
  storage: {
    from: vi.fn(() => ({
      upload: vi.fn().mockResolvedValue({ data: { path: "mock-path" }, error: null }),
      getPublicUrl: vi.fn().mockReturnValue({ data: { publicUrl: "http://mock-url.com" } }),
    })),
  },
  functions: { invoke: vi.fn() },
  from: mockFrom,
};

vi.mock("@db/supabaseClient", () => ({
  supabase: mockSupabase,
}));

export const mockNavigate = vi.fn();
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    Link: (props) => <a {...props} href={props.to} />,
  };
});

export const resetAllMocks = () => {
  vi.clearAllMocks();
  mockSupabase.auth.getUser.mockReset();
  mockSupabase.from.mockClear();
};