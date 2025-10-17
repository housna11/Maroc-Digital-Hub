import React from "react";
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="flex flex-col md:flex-row md:items-center md:justify-between px-6 py-4 shadow bg-white">
      {/* Logo */}
      <div className="text-teal-700 font-bold text-lg mb-4 md:mb-0">
        Maroc <span className="font-medium text-teal-600">Digital Hub</span>
      </div>

      {/* Links */}
      <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-8 items-start md:items-center">
        <Link to="/Accueil" className="text-teal-700 font-semibold hover:underline">
          Accueil
        </Link>
        <Link to="/Evénements" className="text-teal-700 font-semibold hover:underline">
          Événements
        </Link>
        <Link to="Discussion" className="text-teal-700 font-semibold hover:underline">
          Forum
        </Link>
        <Link to="/Mes_Evenements" className="text-teal-700 font-semibold hover:underline">
           Mes Événements
        </Link>
        <Link to="/Dashboard" className="text-teal-700 font-semibold hover:underline">
          Dashboard
        </Link>
        <Link to="/login" className="bg-[#048686] text-white font-semibold px-4 py-1 rounded-full border-2 border-teal-700 hover:text-[#98D3D4] transition text-center">
          Connexion
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;
