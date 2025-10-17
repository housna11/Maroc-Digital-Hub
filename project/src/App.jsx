import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Accueil from"./Components/Pages/Accueil"
import Evenements from "./Components/Evenements/Evenements";
import Mes_evenemets from "./Components/Pages/Mes_Evenements"
import Footer from "./Components/Footer";
import Dashboard from "./Components/Pages/Dashboard";
import CardEvenements from "./Components/Evenements/CardEvenements";
import AjoutEvent from "./Components/Accueil/AjoutEvent";
import PublierMessg from "./Components/Discussions/PublierMessg";
import Discussions from "./Components/Pages/Discussions";
import Login from "./Components/Authen/Login";
import Evénements from "./Components/Pages/Evénements";

const App = () => {

  return (
    
    <Router>
      <Navbar />
      <Routes>
        {/* Page d’accueil */}
        <Route
          path="/"
          element={
            <>
             <Accueil/>

            </>
          }
        />

        {/* Autres pages */}
        <Route path="/Accueil" element={<Accueil/>}/>
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/Evenements" element={<Evenements/>} />
        <Route path="/CardEvenements" element={<CardEvenements/>} />
        <Route path="/AjoutEvent" element={<AjoutEvent/>} />
        <Route path="/Dashboard" element={<Dashboard/>} />
        <Route path="/PublierMessg" element={<PublierMessg/>} />
        <Route path="/Discussion" element={<Discussions/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/Mes_evenements" element={<Mes_evenemets/>} />
        <Route path="/Evénements" element={<Evénements/>} />
        <Route path="/Footer" element={<Footer/>} />

      </Routes>
    </Router>
    
  );
};

export default App;
