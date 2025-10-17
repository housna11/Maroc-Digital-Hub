import React from "react";
import Footer from "../Footer";

const MesEventList = () => {
  return (
    
    <div className="px-6 py-10">
      <h2 className="text-2xl font-bold mb-2">Mes Événements</h2>
      <p className="text-gray-500 mb-6">
        Découvrez les prochains événements de l'écosystème digital marocain
      </p>

      {/* 3 cartes par ligne */}
      <div className="grid grid-cols-3 gap-6">
        {/* <MesEventCards />
        <MesEventCards />
        <MesEventCards />
        <MesEventCards />
        <MesEventCards />
        <MesEventCards /> */}

      </div>
    </div>
  );
};

export default MesEventList;
