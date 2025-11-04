import "./App.css"
import React, { useState, useEffect } from "react";
import Favorites from "./pages/favorites";
import HomePage from "./pages/homePage"
import {Routes, Route} from "react-router-dom"
import { MovieProvider } from "./context/movieContext";
import Navbar from "./components/NavBar";


function App(){

  const [darkMode, setDrakMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute("data-theme", "dark");
    }
    else{
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, [darkMode])

  return(
    <MovieProvider>
      <Navbar toggleTheme={() => setDrakMode(!darkMode)}/>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage/>}/>
            <Route path="/favorites" element={<Favorites/>}/>
          </Routes>
        </main>
        </MovieProvider>
  );
}

export default App;