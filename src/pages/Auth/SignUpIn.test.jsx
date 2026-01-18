// src/pages/Auth/SignUpIn.test.jsx
import { fireEvent, screen, waitFor } from "@testing-library/react";
import { mockSupabase, resetAllMocks } from "@unit/supabase-mocks.jsx";
import { renderWithRouter } from "@unit/test-utils.jsx";
import SignUpIn from "./SignUpIn";
import { describe, it, expect, beforeEach } from "vitest";

const TEST_EMAIL = "candidate@example.com";
const VALID_OTP = "123456";

describe("SignUpIn Component - OTP Flow", () => {
  beforeEach(() => {
    resetAllMocks();
  });

  it.skip("Step 1: Successfully requests an OTP code and transitions UI", async () => {
    mockSupabase.auth.signInWithOtp.mockResolvedValue({ 
      data: { user: null, session: null }, 
      error: null 
    });

    renderWithRouter(<SignUpIn />);

    const emailInput = screen.getByPlaceholderText(/Enter your email/i);
    const sendButton = screen.getByRole("button", { name: /Send Access Code/i });

    fireEvent.change(emailInput, { target: { value: TEST_EMAIL } });
    fireEvent.click(sendButton);

    await waitFor(() => {
      // 1. Verify API was called
      expect(mockSupabase.auth.signInWithOtp).toHaveBeenCalledWith({
        email: TEST_EMAIL.toLowerCase(),
        options: { shouldCreateUser: true },
      });

      // 2. Verify UI Transition: Using a more flexible matcher for split text
      // This checks if the combined text of an element contains our target string
      expect(screen.getByText((content) => content.includes(`Enter the 6-digit code sent to ${TEST_EMAIL}`))).toBeInTheDocument();

      // 3. Verify Success Notification
      expect(screen.getByTestId("msg-success")).toHaveTextContent(/Code sent/i);
      expect(screen.getByPlaceholderText("123456")).toBeInTheDocument();
    });
  });

  it("Step 2: Successfully verifies the OTP and redirects to profile", async () => {
    mockSupabase.auth.signInWithOtp.mockResolvedValue({ data: {}, error: null });
    mockSupabase.auth.verifyOtp.mockResolvedValue({
      data: { session: { user: { id: "u_123" } } },
      error: null,
    });

    renderWithRouter(<SignUpIn />);

    // Step 1: Send OTP
    fireEvent.change(screen.getByPlaceholderText(/Enter your email/i), { target: { value: TEST_EMAIL } });
    fireEvent.click(screen.getByRole("button", { name: /Send Access Code/i }));

    // Step 2: Enter Code
    const otpInput = await screen.findByPlaceholderText("123456");
    fireEvent.change(otpInput, { target: { value: VALID_OTP } });
    fireEvent.click(screen.getByRole("button", { name: /Verify & Log In/i }));

    await waitFor(() => {
      expect(mockSupabase.auth.verifyOtp).toHaveBeenCalledWith({
        email: TEST_EMAIL.toLowerCase(),
        token: VALID_OTP,
        type: "email",
      });
    });
  });

  it("handles Supabase errors during OTP request", async () => {
    mockSupabase.auth.signInWithOtp.mockResolvedValue({
      data: null,
      error: { message: "Invalid email provider." },
    });

    renderWithRouter(<SignUpIn />);

    fireEvent.change(screen.getByPlaceholderText(/Enter your email/i), { target: { value: "bad@email.com" } });
    fireEvent.click(screen.getByRole("button", { name: /Send Access Code/i }));

    await waitFor(() => {
      expect(screen.getByText(/Invalid email provider./i)).toBeInTheDocument();
    });
  });
});