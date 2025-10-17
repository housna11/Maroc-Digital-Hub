import React from "react";
import AddStartupForm from "../Accueil/AddStartupForm";
import Footer from "../Footer";
import HeroSection from "../Accueil/HeroSection";
import CardStartup from "../Accueil/CardStartup";
import SecteurCard from "../Accueil/SecteurCard";
import StartupMois from "../Accueil/StartupMois";

const EvenementList = () => {
  return (
 <>
              <HeroSection />
              <CardStartup/>
              <SecteurCard />
              <StartupMois />
              <AddStartupForm />
              <Footer/>
            </>      
  );
};

export default EvenementList;
