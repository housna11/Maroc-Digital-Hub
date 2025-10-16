import React from "react";

const StartupMois = () => {
  return (
    <div className="mx-8">
      <h2 className="text-center text-black font-bold text-3xl mb-7">START-UP DU MOIS</h2>
      <div className="bg-teal-50 rounded-2xl border-l-4 border-teal-500 shadow p-6 text-center hover:shadow-lg transition duration-500 transform hover:-translate-y-2">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3106/3106647.png"
          alt="Startup"
          className="mx-auto mb-4 w-32"
        />
        <h3 className="text-xl font-semibold">Startup Booster</h3>
        <p className="text-gray-700 mb-4">Plateforme reliant investisseurs et entrepreneurs.</p>
        <button className="px-6 py-2 bg-teal-500 text-white rounded-full hover:bg-teal-600 transition">Découvrir</button>
      </div>
    </div>
  );
};

export default StartupMois;
