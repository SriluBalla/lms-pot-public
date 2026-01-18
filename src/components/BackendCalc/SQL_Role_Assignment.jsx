// src/components/BackendCalc/SQL_Role_Assignment.jsx
import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          console.warn("⚠️ User not signed in yet — no session.");
          return;
        }

        setUser(user);

        if (user) {
          // ✅ Just fetch the assigned role — no need to insert it
          const { data: roleData, error: roleError } = await supabase
            .from("user_role_assignments")
            .select("role")
            .eq("user_id", user.id)
            .maybeSingle();

          if (roleError) {
            console.error("⚠️ Error fetching role:", roleError.message);
          }

          setRole(roleData?.role || "user"); // fallback still optional
        }
      } catch (err) {
        console.error("💥 Unexpected error:", err);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (loading) return <p>Loading...</p>;

  if (!user || (allowedRoles.length && !allowedRoles.includes(role))) {
    return <Navigate to="/signup-signin" replace />;
  }

  return children;
};

export default ProtectedRoute;
