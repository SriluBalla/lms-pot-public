import routes from "@components/Routes";
import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Route, HashRouter as Router, Routes, useLocation, useNavigate } from "react-router-dom";
import { Toaster } from "sonner";

// Separate component for URL Cleanup because it MUST be inside the Router context
function UrlCleanup() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.has('section')) {
      params.delete('section');
      
      // With HashRouter, window.location.pathname is usually just "/"
      // The actual "path" is inside the hash. 
      const newPath = location.pathname + (params.toString() ? `?${params.toString()}` : '');
      
      navigate(newPath, { replace: true });
    }
  }, [location, navigate]);

  return null; 
}

function App() {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    // 1. Check current session
    const getInitialSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      setInitializing(false);
    };

    getInitialSession();

    // 2. Listen for auth changes (Login/Logout)
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setInitializing(false);
    });

    // Cleanup listener on unmount
    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  if (initializing) {
    return <div className="loading-screen">Verifying Session...</div>;
  }

  return (
    <>
      <Helmet>
        <link
          rel="icon"
          type="image/x-icon"
          href={`${import.meta.env.BASE_URL}images/global/favicon.ico`}
        />
      </Helmet>

      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <UrlCleanup /> {/* Must be inside <Router> to use useLocation/useNavigate */}
        <Toaster />
        <Routes>
          {routes.map(({ path, element }, index) => (
            <Route key={index} path={path} element={element} />
          ))}
        </Routes>
      </Router>
    </>
  );
}

export default App;