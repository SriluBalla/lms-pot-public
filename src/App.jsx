// src/App.jsx
import routes from "@components/Routes";
import { Helmet } from "react-helmet-async";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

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

      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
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