// src/App.jsx
import routes from "@components/Routes";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Route, BrowserRouter as Router, Routes, useLocation, useNavigate } from "react-router-dom";
import { Toaster } from "sonner";

// Debug check to verify your routes are properly loaded
console.log("Loaded routes:", routes, "Is array?", Array.isArray(routes));

function HashCleaner() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // 1. Ensure hash starts at root if empty
    if (typeof window !== "undefined" && (!window.location.hash || window.location.hash === "#")) {
      window.location.hash = "/";
    }

    // 2. Clean '?section=...' from inside the hash route
    const innerParams = new URLSearchParams(location.search);
    if (innerParams.has("section")) {
      innerParams.delete("section");
      const cleanSearch = innerParams.toString() ? `?${innerParams.toString()}` : "";
      navigate(`${location.pathname}${cleanSearch}`, { replace: true });
    }

    // 3. Clean '?section=...' from outer window path if present
    if (typeof window !== "undefined" && window.location.search) {
      const outerParams = new URLSearchParams(window.location.search);
      if (outerParams.has("section")) {
        outerParams.delete("section");
        const cleanOuter = outerParams.toString() ? `?${outerParams.toString()}` : "";
        const cleanUrl = `${window.location.pathname}${cleanOuter}${window.location.hash}`;
        window.history.replaceState(null, "", cleanUrl);
      }
    }
  }, [location, navigate]);

  return null;
}

function App() {
  const activeRoutes = Array.isArray(routes) ? routes : routes?.default || [];

  return (
    <>
      <Helmet>
        <link
          rel="icon"
          type="image/x-icon"
          href={`${import.meta.env.BASE_URL}images/global/favicon.ico`}
        />
      </Helmet>

      {/* No basename here  HashRouter handles everything after '#/' */}
      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <HashCleaner />
        <Toaster />
        <Routes>
          {activeRoutes.map(({ path, element }, index) => (
            <Route key={index} path={path} element={element} />
          ))}
        </Routes>
      </Router>
    </>
  );
}

export default App;