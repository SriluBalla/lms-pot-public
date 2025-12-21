// Auth/SignUpIn.jsx
import TextInput from "@components/Input/Input_TextField";
import Layout from "@components/Layout/Layout";
import ConfirmMessage from "@components/Message/Msg_in_Body";
import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// NOTE: Update this list with your designated test emails for the Dev Bypass logic.
const DEV_TEST_EMAILS = ["test1@example.com", "test2@example.com"];
const DEV_LOGIN_FUNCTION_NAME = "dev-login";
const REDIRECT_PATH = "/profile"; // Path where the user is sent after successful login link click

const SignUpIn = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [linkSent, setLinkSent] = useState(false); // New state to manage UI after link is sent

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email);

  // --- Handle Email Submission (Magic Link Request) ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });
    const trimmedEmail = email.trim().toLowerCase();

    if (!isValidEmail(trimmedEmail)) {
      setMessage({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    setLoading(true);

    // 🔑 Dev Bypass Check: Only perform this check in your lower environments!
    if (
      DEV_TEST_EMAILS.includes(trimmedEmail) &&
      import.meta.env.VITE_ENV !== "production"
    ) {
      try {
        // Call the Edge Function for a test user login
        const { data, error } = await supabase.functions.invoke(
          DEV_LOGIN_FUNCTION_NAME,
          {
            body: { email: trimmedEmail },
          }
        );

        if (error) {
          console.error("Dev Bypass Error:", error);
          // Fall through to standard Magic Link flow if the bypass fails
        } else if (data && data.loginUrl) {
          // Redirect the client instantly if the bypass returns a URL
          setMessage({
            type: "success",
            text: "🔑 Test User Login successful! Redirecting...",
          });
          // The logic below ensures the client-side session is set via the link URL
          window.location.href = data.loginUrl;
          return;
        }
      } catch (e) {
        console.error("Unexpected Dev Bypass failure:", e);
        // Fall through to standard Magic Link flow if Dev Bypass fails
      }
    }

    // 🌍 Standard Magic Link Flow: Send the link
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: trimmedEmail,
        options: {
          // CRITICAL: Use window.location.origin to create a full, absolute URL
          // This tells Supabase where to redirect the user after they click the link.
          emailRedirectTo: window.location.origin + REDIRECT_PATH,
        },
      });

      if (error) {
        setMessage({ type: "error", text: error.message });
        return;
      }

      setMessage({
        type: "success",
        text: "📧 Check your inbox! We've sent a sign-in link to your email. Click the link to instantly log in.",
      });
      setLinkSent(true); // Update UI to reflect that the link has been sent
    } catch (err) {
      setMessage({
        type: "error",
        text: "Unexpected error during authentication request.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Sign Up/In" description="Access your account via email">
      <section className="body__outline">
        <div className="main-body">
          <div className="login green">
            <h2 className="center">Sign Up or Sign In</h2>

            {/* Only show the form if the link hasn't been successfully sent */}
            {!linkSent ? (
              <form onSubmit={handleSubmit} aria-label="Auth Form">
                {" "}
                <TextInput
                  id="email"
                  name="email"
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@mail.com"
                  maxLength={100}
                  autoComplete="email"
                  disabled={loading}
                />
                <div className="center">
                  <button
                    type="submit"
                    className="button"
                    id="btn-submit"
                    disabled={loading}
                  >
                    {loading ? "Sending Link..." : "Send Login Link"}
                  </button>
                </div>
              </form>
            ) : (
              <p className="center success-text">
                **Please check your email to complete the login process.**
                <br />
                If you don't receive it, try checking your spam folder or
                re-entering your email above.
              </p>
            )}

            <ConfirmMessage type={message.type} text={message.text} />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SignUpIn;
