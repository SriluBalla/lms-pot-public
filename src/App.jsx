// //App.jsx
import routes from "@components/Routes";
import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Route, HashRouter as Router, Routes } from "react-router-dom";
import { Toaster } from "sonner";

function App() {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true); // Gate state

  useEffect(() => {
    const initAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      setInitializing(false); // Handshake finished
    };

    initAuth();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setInitializing(false);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  if (initializing) return <div className="loading-screen">Verifying Session...</div>;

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
