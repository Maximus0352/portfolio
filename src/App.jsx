import { useEffect } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import ProjectPage from "./pages/ProjectPage";
import { useTheme } from "./hooks/useTheme";

/** Remonte en haut de page à chaque changement de page (sauf si on vise une section). */
function ScrollToTop() {
  const { pathname, state } = useLocation();
  useEffect(() => {
    if (!state?.scrollTo) window.scrollTo(0, 0);
  }, [pathname, state]);
  return null;
}

export default function App() {
  const { theme, toggle } = useTheme();
  return (
    <HashRouter>
      <ScrollToTop />
      <Header theme={theme} onToggleTheme={toggle} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projets/:slug" element={<ProjectPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  );
}
