import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 px-6 py-10 mt-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Colonne 1 */}
        <div>
          <h3 className="text-lg font-semibold text-teal-700 mb-2">
            Maroc Digital Hub
          </h3>
          <p>
            Le pont entre les innovateurs marocains et le monde de
            l'investissement.
          </p>
        </div>

        {/* Colonne 2 */}
        <div>
          <h3 className="text-lg font-semibold text-teal-700 mb-2 ml-13">
            Aide & Légal
          </h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline ml-13">
                Contactez-nous
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline ml-13">
                Mentions Légales
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline ml-13">
                Politique et Confidentialité
              </a>
            </li>
          </ul>
        </div>

        {/* Colonne 3 */}
        <div>
          <h3 className="text-lg font-semibold text-teal-700 mb-2">
            Newsletter
          </h3>
          <p className="mb-3">
            Le pont entre les innovateurs marocains et le monde de
            l'investissement.
          </p>
          <form className="flex flex-col sm:flex-row items-center gap-2">
            <input
              type="email"
              placeholder="Votre email"
              className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition"
            >
              S’abonner
            </button>
          </form>
        </div>
      </div>

      {/* Ligne copyright */}
      <div className="mt-10 text-center text-sm text-gray-500">
        © 2025 Maroc Digital Hub. Tous droits réservés.
      </div>
    </footer>
  );
};

export default Footer;
