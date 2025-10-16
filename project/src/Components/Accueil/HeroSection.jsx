import React from "react";

export default function HeroSection() {
  return (
    <div className="bg-teal-700 flex flex-col items-center justify-center py-16 px-4 text-center">
      {/* Titre */}
      <h1 className="text-white text-xl md:text-2xl font-semibold mb-6">
        Connectez-vous à l'Écosystème Numérique Marocain
      </h1>

      {/* Barre de recherche + bouton */}
      <div className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-2xl">
        {/* Input */}
        <input
          type="text"
          placeholder="Rechercher un startups, un secteur..."
          className="flex-1 w-full px-6 py-3 rounded-xl bg-gray-300 text-black placeholder-white focus:outline-none"
        />

        {/* Bouton */}
        <button className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gray-300 text-black font-medium hover:bg-gray-400 transition">
          Publier ma startups
        </button>
      </div>
    </div>
  );
}
