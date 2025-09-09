

import Navbar from "./components/Navbar";
import './App.css';
import Hero from "./components/Hero";
import React, { useState, useEffect } from "react";

function App() {
  const [dark, setDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('heroDarkMode') === 'true';
    }
    return false;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('heroDarkMode', dark);
    }
  }, [dark]);

  return (
    <div className={dark ? 'bg-black' : 'bg-white'}>
      <Navbar dark={dark} setDark={setDark} />
      <Hero dark={dark} />
    </div>
  );
}

export default App;
