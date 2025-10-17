import React from "react";
import Footer from "../Footer";
const MesEvents = () => {
  return (
    <div className="px-6 py-10 bg-gray-50 min-h-screen">
      {/* Titre */}
      <div>
        <h2 className="text-2xl font-bold mb-2">Mes Événements</h2>
        <p className="text-gray-500 mb-6">
          Découvrez les prochains événements de l'écosystème digital marocain
        </p>
      </div>

      {/* Grille des cartes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 1 */}
        <div className="bg-white rounded-xl shadow-sm border p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-700">
                Fintech
              </span>
              <p className="text-gray-500 text-sm">15 Jan 2024</p>
            </div>
            <h2 className="text-lg font-semibold mt-3">
              Morocco Fintech Summit 2024
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Le plus grand événement fintech du Maroc réunissant startups,
              banques et régulateurs.
            </p>
            <div className="text-gray-500 text-sm mt-4">🕒 09:00 - 18:00</div>
            <div className="text-gray-500 text-sm mt-1">
              📍 Casablanca Finance City
            </div>
          </div>
         <div className="flex justify-end">
            <button className="bg-teal-700 text-white px-4 py-2 rounded-lg hover:bg-teal-800 transition text-sm">
              Se désinscrire
            </button>
          </div>
        </div>

        {/* 2 */}
        <div className="bg-white rounded-xl shadow-sm border p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-green-100 text-green-700">
                E-commerce
              </span>
              <p className="text-gray-500 text-sm">22 Jan 2024</p>
            </div>
            <h2 className="text-lg font-semibold mt-3">
              Digital Commerce Morocco
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Conférence sur l’avenir du commerce électronique au Maroc et en
              Afrique.
            </p>
            <div className="text-gray-500 text-sm mt-4">🕒 10:00 - 16:00</div>
            <div className="text-gray-500 text-sm mt-1">
              📍 Rabat Business Center
            </div>
          </div>
          <div className="flex justify-end">
            <button className="bg-teal-700 text-white px-4 py-2 rounded-lg hover:bg-teal-800 transition text-sm">
              Se désinscrire
            </button>
          </div>
        </div>

        {/* 3 */}
        <div className="bg-white rounded-xl shadow-sm border p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-yellow-100 text-yellow-700">
                IA & ML
              </span>
              <p className="text-gray-500 text-sm">28 Jan 2024</p>
            </div>
            <h2 className="text-lg font-semibold mt-3">AI Innovation Day</h2>
            <p className="text-gray-600 text-sm mt-2">
              Découvrez les dernières innovations en intelligence artificielle
              au Maroc.
            </p>
            <div className="text-gray-500 text-sm mt-4">🕒 09:30 - 17:30</div>
            <div className="text-gray-500 text-sm mt-1">
              📍 Mohammed VI Polytechnic
            </div>
          </div>
          <div className="flex justify-end">
            <button className="bg-teal-700 text-white px-4 py-2 rounded-lg hover:bg-teal-800 transition text-sm">
              Se désinscrire
            </button>
          </div>
        </div>

        {/* 4 */}
        <div className="bg-white rounded-xl shadow-sm border p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 text-purple-700">
                Blockchain
              </span>
              <p className="text-gray-500 text-sm">05 Fév 2024</p>
            </div>
            <h2 className="text-lg font-semibold mt-3">
              Morocco Blockchain Week
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Une semaine dédiée à la blockchain et aux cryptomonnaies au Maroc.
            </p>
            <div className="text-gray-500 text-sm mt-4">🕒 08:00 - 20:00</div>
            <div className="text-gray-500 text-sm mt-1">
              📍 Marrakech Convention Center
            </div>
          </div>
          <div className="flex justify-end">
            <button className="bg-teal-700 text-white px-4 py-2 rounded-lg hover:bg-teal-800 transition text-sm">
              Se désinscrire
            </button>
          </div>
        </div>

        {/* 5 */}
        <div className="bg-white rounded-xl shadow-sm border p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-pink-100 text-pink-700">
                Healthtech
              </span>
              <p className="text-gray-500 text-sm">12 Fév 2024</p>
            </div>
            <h2 className="text-lg font-semibold mt-3">
              Digital Health Morocco
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              L’innovation numérique au service de la santé au Maroc.
            </p>
            <div className="text-gray-500 text-sm mt-4">🕒 09:00 - 17:00</div>
            <div className="text-gray-500 text-sm mt-1">
              📍 Faculté de Médecine, Rabat
            </div>
          </div>
          <div className="flex justify-end">
            <button className="bg-teal-700 text-white px-4 py-2 rounded-lg hover:bg-teal-800 transition text-sm">
              Se désinscrire
            </button>
          </div>
        </div>

        {/* 6 */}
        <div className="bg-white rounded-xl shadow-sm border p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-100 text-indigo-700">
                Edtech
              </span>
              <p className="text-gray-500 text-sm">18 Fév 2024</p>
            </div>
            <h2 className="text-lg font-semibold mt-3">
              Education Tech Summit
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Révolutionner l’éducation grâce à la technologie au Maroc.
            </p>
            <div className="text-gray-500 text-sm mt-4">🕒 10:00 - 18:00</div>
            <div className="text-gray-500 text-sm mt-1">
              📍 Université Al Akhawayn
            </div>
          </div>
         <div className="flex justify-end">
            <button className="bg-teal-700 text-white px-4 py-2 rounded-lg hover:bg-teal-800 transition text-sm">
              Se désinscrire
            </button>
          </div>
        </div>
      </div>
   
    </div>
   
  );
};

export default MesEvents;

