import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import PropertyDetails from "./Pages/PropertyCardDetails";
import Signup from "./Pages/Signup";
import Buy_Page from "./Pages/BuyPage";
import Rent_Page from "./Pages/RentPage";
import Navbar from "./components/Navbar";
import Search from "./Pages/SearchResult";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ScrollProgress from "./components/ScrollProgress";
import Login from "./Pages/Login";

const THEME_KEY = "emptyspace:theme";

/* When Vite is built with a base path (e.g. GitHub Pages "/EmptySpace/"), the
   router has to strip that prefix so routes still match on the deployed site. */
const ROUTER_BASENAME = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

function getInitialTheme() {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "dark") return true;
    if (stored === "light") return false;
  } catch {
    /* storage unavailable */
  }
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    document.body.classList.toggle("dark", darkMode);
    try {
      localStorage.setItem(THEME_KEY, darkMode ? "dark" : "light");
    } catch {
      /* storage unavailable */
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", darkMode ? "#06130f" : "#07211c");
    }
  }, [darkMode]);

  return (
    <BrowserRouter basename={ROUTER_BASENAME}>
      <ScrollToTop />
      <div className={darkMode ? "app dark" : "app"}>
        <ScrollProgress />
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/propertyDetails/:id" element={<PropertyDetails />} />
          <Route path="/buy" element={<Buy_Page />} />
          <Route path="/rent" element={<Rent_Page />} />
          <Route path="/search" element={<Search />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
