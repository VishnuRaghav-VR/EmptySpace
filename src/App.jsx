import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import PropertyDetails from "./pages/PropertyDetails/PropertyDetails";
import Signup from "./pages/Signup/Signup";
import Buy_Page from "./pages/BuyPage/BuyPage";
import Rent_Page from "./pages/RentPage/RentPage";
import Navbar from "./components/Navbar/Navbar";
import Search from "./pages/SearchResult/SearchResult";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import Login from "./pages/Login/Login";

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
