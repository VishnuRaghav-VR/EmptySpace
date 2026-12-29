import Home from './Pages/Home';
import PropertyDetails from './Pages/PropertyCardDetails';
import Signup from "./Pages/Signup";
import Buy_Page from './Pages/BuyPage';
import Rent_Page from './Pages/RentPage';
import Navbar from './components/Navbar';
import Search from './Pages/SearchResult';
import Footer from './components/Footer';
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Pages/Login';
function App() {

  const [darkMode, setDarkMode] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const introTimer = window.setTimeout(() => setShowIntro(false), 2600);
    return () => window.clearTimeout(introTimer);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <BrowserRouter>
      <div className={darkMode ? "dark" : ""}>

        {showIntro && (
          <div className="site-intro" role="status" aria-label="Welcome to EmptySpace">
            <div className="intro-architecture" aria-hidden="true">
              <span className="intro-frame intro-frame-one" />
              <span className="intro-frame intro-frame-two" />
              <span className="intro-glow" />
            </div>
            <div className="intro-content">
              <span className="intro-kicker">A NEW WAY TO FIND YOUR PLACE</span>
              <div className="intro-brand">
                <span className="intro-mark">E</span>
                <span>EmptySpace</span>
              </div>
              <span className="intro-rule" />
              <p>Find a place to belong.</p>
            </div>
            <span className="intro-caption">DISCOVER · FIND · BELONG</span>
          </div>
        )}

        {/* Navbar */}
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/propertyDetails/:id' element={<PropertyDetails />} />
          <Route path='/buy' element={<Buy_Page />} />
          <Route path='/rent' element={<Rent_Page />} />
          <Route path='/search' element={<Search />} />
          <Route path='/login' element={<Login />} />
          <Route path="/signup" element={<Signup />} />

        </Routes>

        {/* Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
