import React from "react";
import MesEventList from "./MesEventList";

const MesEventCards = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 w-full hover:shadow-md transition">
      <div className="flex justify-between items-start mb-3">
        <span className="px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-600 font-medium">
          Fintech
        </span>
        <div className="text-right">
          <p className="text-xl font-bold">15</p>
          <p className="text-sm text-gray-500">Jan 2024</p>
        </div>
      </div>

      <h3 className="font-bold text-lg mb-2">Morocco Fintech Summit 2024</h3>
      <p className="text-gray-600 text-sm mb-3">
        Le plus grand événement fintech du Maroc réunissant startups, banques et régulateurs.
      </p>

      <p className="text-gray-500 text-sm mb-1">🕓 09:00 - 18:00</p>
      <p className="text-gray-500 text-sm mb-4">📍 Casablanca Finance City</p>

      {/* ✅ Bouton aligné à droite */}
      <div className="flex justify-end">
        <button className="bg-teal-700 text-white px-4 py-2 rounded-lg hover:bg-teal-800 transition text-sm">
          Se désinscrire
        </button>
      </div>
    </div>
  );
};

export default MesEventCards;
