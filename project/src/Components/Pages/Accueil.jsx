import React from "react";
import AddStartupForm from "../Accueil/AddStartupForm";
import MesEvent from "../Accueil/MesEvent";
import CardEvenements from "../Evenements/CardEvenements";
import AjoutEvent from "../Accueil/AjoutEvent"


import Evenements from "../Evenements/Evenements"
import Footer from "../Footer";
import HeroSection from "../Accueil/HeroSection";
import CardStartup from "../Accueil/CardStartup";
import SecteurCard from "../Accueil/SecteurCard";
import StartupMois from "../Accueil/StartupMois";
import MesEventCards from "../Mes_Even/MesEventCards";




const EvenementList = () => {
  return (
 <>
              <HeroSection />
              <CardStartup/>
              <SecteurCard />
              <StartupMois />
              <AddStartupForm />
              <Evenements/>
              <CardEvenements/>
              <AjoutEvent/>
              
              <MesEvent/>
              <MesEventCards/>
              {/* <MesEventList/> */}
              <Footer/>
            </>      
  );
};

export default EvenementList;
