import PasswordInput from "@components/Input/Input_Password";
import TextInput from "@components/Input/Input_TextField";
import Layout from "@components/Layout/Layout";
import Msg_in_Body from "@components/Message/Msg_in_Body";
import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = ({ target: { name, value } }) =>
    setFormData((prev) => ({ ...prev, [name]: value }));

  const validateForm = () => {
    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (!email || !password) return "Both fields are required.";
    if (!email.includes("@")) return "Please enter a valid email address.";
    return null;
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    const errorText = validateForm();
    if (errorText) {
      setMessage({ type: "error", text: errorText });
      return;
    }

    setLoading(true);
    const { email, password } = formData;

    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (signInError) {
        setMessage({ type: "error", text: signInError.message });
        setLoading(false);
        return;
      }

      // 🔐 Get current user
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setMessage({
          type: "error",
          text: "Login succeeded, but user not found.",
        });
        setLoading(false);
        return;
      }

      // 👤 Check if role already assigned
      const { data: existingRole, error: checkError } = await supabase
        .from("user_role_assignments")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (checkError) {
        console.error("❌ Role check failed:", checkError);
      } else if (!existingRole) {
        const { error: insertError } = await supabase
          .from("user_role_assignments")
          .insert([
            {
              user_id: user.id,
              role: "user",
              role_id: "c1e95deb-5e76-41bc-ac9f-fbcc45d2f56f",
            },
          ]);

        if (insertError) {
          console.error(
            "❌ Failed to assign default role:",
            insertError.message
          );
        } else {
          console.log("✅ Default user role assigned.");
        }
      }

      setMessage({ type: "success", text: "Welcome to your Profile!" });
      setTimeout(() => navigate("/profile"), 1500);
    } catch (err) {
      console.error("Unexpected SignIn error:", err);
      setMessage({ type: "error", text: "Unexpected error. Try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Sign In" description="Sign into your account">
      <section className="body__outline">
        <div className="main-body">
          <div className="login green">
            <div className="center">
              <h2>Sign In</h2>
            </div>
            <form onSubmit={handleSignIn}>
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
                placeholder="Registered password as is"
                value={formData.password}
                onChange={handleChange}
                showRules={false}
              />
              <div className="center">
                <button
                  type="button"
                  className="button"
                  onClick={() => setFormData({ email: "", password: "" })}
                >
                  Clear
                </button>
                <button type="submit" className="button" disabled={loading}>
                  {loading ? "Signing In..." : "Sign In"}
                </button>
                <button type="button" className="button">
                  Forgot Password
                </button>
              </div>
            </form>
            <Msg_in_Body type={message.type} text={message.text} />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SignIn;
