import React from 'react';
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
import './App.css';



function App() {

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <BrowserRouter>
      <div className={darkMode ? "dark" : ""}>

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
