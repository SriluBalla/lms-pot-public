import PasswordInput from "@components/Input/Input_Password";
import TextInput from "@components/Input/Input_TextField";
import Layout from "@components/Layout/Layout";
import ConfirmMessage from "@components/Message/Msg_in_Body";
import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignUP = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = ({ target: { name, value } }) =>
    setFormData((prev) => ({ ...prev, [name]: value }));

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email);
  const isValidPassword = (password) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password);

  const validateForm = () => {
    const { email, password, confirmPassword } = formData;
    if (!isValidEmail(email)) {
      setMessage({ type: "error", text: "Valid email address required." });
      return false;
    }
    if (!isValidPassword(password)) {
      setMessage({
        type: "warn",
        text: "Password must contain uppercase, lowercase, number, special character, and be at least 8 characters.",
      });
      return false;
    }
    if (password !== confirmPassword) {
      setMessage({ type: "warn", text: "Passwords do not match." });
      return false;
    }
    return true;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });
    if (!validateForm()) return;

    const { email, password } = formData;
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
      });

      if (error) {
        const alreadyExists = error.message
          ?.toLowerCase()
          .includes("already registered");

        // Scenario 3: Verified User Already Exists (Error returned)
        if (alreadyExists) {
          setMessage({
            type: "info",
            text: (
              <>
                💎 Email is already registered. Please Sign In.{" "}
                <button
                  onClick={() => navigate("/signin")}
                  className="button inline"
                >
                  Sign In
                </button>
              </>
            ),
          });
        } else {
          setMessage({ type: "error", text: error.message });
        }
        return;
      }

      const user = data?.user;
      if (!user) {
        setMessage({
          type: "error",
          text: "Registration succeeded, but user data was missing.",
        });
        return;
      }

      // FIX: Check the 'profiles' table to differentiate S1 and S2
      const { data: profileData } = await supabase
        .from("profiles") // Assumes the correct table name is 'profiles'
        .select("id")
        .eq("id", user.id)
        .single();

      const profileExists = profileData !== null;

      // Scenario 2: Unverified Existing User (Profile Exists in DB)
      if (profileExists) {
        setMessage({
          type: "info",
          text: "📧 Email already registered. A confirmation link has been sent to your email address.",
        });
        return;
      }

      // Scenario 1: New User Successfully Registered (Profile Does NOT Exist)
      setMessage({
        type: "success",
        text: "🤝 🎉 Email Registered! Please confirm email to complete Registration",
      });
      setTimeout(() => navigate("/profile"), 5000);
    } catch (err) {
      console.error("Supabase error:", err);
      setMessage({ type: "error", text: "Unexpected error. Try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Register" description="Create your account">
      <section className="body__outline">
        <div className="main-body">
          <div className="login green">
            <h2 className="center">Sign up for your Account</h2>

            <form onSubmit={handleRegister}>
              <TextInput
                id="email"
                name="email"
                label="Email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@mail.com"
                maxLength={100}
                autoComplete="email"
              />

              <PasswordInput
                id="password"
                name="password"
                label="Password"
                placeholder="8 to 50, UPPER lower !@#$ 7889"
                maxLength={100}
                value={formData.password}
                onChange={handleChange}
                showRules={false}
              />

              <PasswordInput
                id="confirmPassword"
                name="confirmPassword"
                label="Confirm Password"
                placeholder="Match the password"
                value={formData.confirmPassword}
                onChange={handleChange}
                showRules={false}
              />

              <div className="center">
                <button
                  type="button"
                  className="button"
                  id="btn-clear"
                  onClick={() =>
                    setFormData({
                      email: "",
                      password: "",
                      confirmPassword: "",
                    })
                  }
                >
                  Clear all fields
                </button>

                <button
                  type="submit"
                  className="button"
                  id="btn-register"
                  disabled={loading}
                >
                  {loading ? "Signing Up..." : "Sign Up for your Account"}
                </button>
              </div>
            </form>

            <ConfirmMessage type={message.type} text={message.text} />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SignUP;
