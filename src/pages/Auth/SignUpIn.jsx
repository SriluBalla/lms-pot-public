// src/pages/Auth/SignUpIn.jsx
import TextInput from "@components/Input/Input_TextField";
import Layout from "@components/Layout/Layout";
import ConfirmMessage from "@components/Message/Msg_in_Body";
import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const DEV_TEST_EMAILS = ["test1@example.com", "test2@example.com"];
const DEV_LOGIN_FUNCTION_NAME = "dev-login";

const SignUpIn = () => {
  const navigate = useNavigate();
  const codeInputRef = useRef(null); // For Auto-focus

  const [email, setEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [showOtpInput, setShowOtpInput] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  // Resend Timer Logic
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  // Auto-focus the OTP input when it appears
  useEffect(() => {
    if (showOtpInput && codeInputRef.current) {
      codeInputRef.current.focus();
    }
  }, [showOtpInput]);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email);

  // --- Step 1: Request OTP ---
  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });
    const trimmedEmail = email.trim().toLowerCase();

    if (!isValidEmail(trimmedEmail)) {
      setMessage({ type: "error", text: "Please enter a valid email." });
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: trimmedEmail,
        options: { shouldCreateUser: true }
      });

      if (error) throw error;

      setShowOtpInput(true);
      setTimer(600); 
      setMessage({
        type: "success",
        text: "🔢 Code sent! Look for an email from 'noreply@supabase.co' with the subject 'Product Owner in Test'.",
        persist: true
      });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  // --- Step 2: Verify OTP ---
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email: email.trim().toLowerCase(),
        token: otpCode.trim(),
        type: 'email', // or 'signup' depending on your Supabase settings
      });

      if (error) throw error;

      if (data.session) {
        setMessage({ type: "success", text: "Success! Logging you in..." });
        navigate("/profile");
      }
    } catch (err) {
      setMessage({ type: "error", text: "Invalid or expired code. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Sign Up/In" description="Access POT via secure code">
      <section className="body__outline">
        <div className="main-body">
          <div className="login green">
            <h2 className="center">Product Owner in Test</h2>

            {!showOtpInput ? (
              // EMAIL INPUT FORM
              <form onSubmit={handleRequestOtp}>
                <TextInput
                  id="email"
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  disabled={loading}
                />
                <div className="center">
                  <button type="submit" className="button" disabled={loading}>
                    {loading ? "Sending..." : "Send Access Code"}
                  </button>
                </div>
              </form>
            ) : (
              // OTP CODE INPUT FORM
              <form onSubmit={handleVerifyOtp}>
                <p className="center">Enter the 6-digit code sent to <strong>{email}</strong></p>
                <TextInput
                  id="otp"
                  label="Verification Code"
                  type="text"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="123456"
                  required
                  ref={codeInputRef} // Attach ref for auto-focus
                  disabled={loading}
                />
                <div className="center">
                  <button type="submit" className="button" disabled={loading}>
                    {loading ? "Verifying..." : "Verify & Log In"}
                  </button>
                </div>

                <div className="center" style={{ marginTop: "1rem" }}>
                  {timer > 0 ? (
                    <p className="small-text">Resend code in {timer}s</p>
                  ) : (
                    <button
                      type="button"
                      className="link-button"
                      onClick={handleRequestOtp}
                      style={{ background: 'none', border: 'none', color: 'blue', cursor: 'pointer' }}
                    >
                      Didn't get a code? Resend
                    </button>
                  )}
                </div>
              </form>
            )}

            <ConfirmMessage type={message.type} text={message.text} />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SignUpIn;