import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [showRegister, setShowRegister] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    const user = {
      name: e.target[0].value,       
      email: e.target[1].value,      
      password: e.target[2].value,  
      role: e.target[3].value        
    };

    await fetch("http://localhost:5000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });

    alert("✅ Inscription réussie !");
    setShowRegister(false);
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const email = e.target[0].value;
    const password = e.target[1].value;

    const res = await fetch(`http://localhost:5000/users?email=${email}&password=${password}`);
    const data = await res.json();

    if (data.length > 0) {
      const user = data[0];
      alert(`Connexion réussie en tant que ${user.role}`);
      navigate("/"); 
    } else {
      alert("❌ Email ou mot de passe incorrect !");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-2xl grid md:grid-cols-2 overflow-hidden">
        
        {/* PARTIE GAUCHE */}
        <div className="hidden md:flex flex-col justify-center p-10 text-white relative bg-teal-600">
          <div className="relative z-10">
            <div className="text-3xl font-bold mb-4">
              Maroc <span className="text-teal-900">DigitalHub</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">
              Rejoignez l'écosystème digital marocain
            </h1>
            <p className="opacity-90">
              Connectez-vous avec la communauté des startups, investisseurs et innovateurs marocains.
            </p>
          </div>
        </div>

        
        <div className="p-10 flex flex-col justify-center">
          {!showRegister ? (
            
            <div>
              <h2 className="text-2xl font-bold text-black">Connexion</h2>
              <p className="text-black mb-6">Accédez à votre compte</p>

              <form className="space-y-4" onSubmit={handleLogin}>
                <div>
                  <label className="block font-semibold mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="votre@email.com"
                    className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-teal-500"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Mot de passe</label>
                  <input
                    type="password"
                    placeholder="Votre mot de passe"
                    className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-teal-500"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-teal-600 text-white font-semibold py-3 rounded-lg transition"
                >
                  Se connecter
                </button>
              </form>

              <div className="text-center text-black mt-4">
                Pas encore de compte ?{" "}
                <button
                  onClick={() => setShowRegister(true)}
                  className="text-[#203E11] font-semibold hover:underline"
                >
                  S'inscrire
                </button>
              </div>
            </div>
          ) : (
            
            <div>
              <h2 className="text-2xl font-bold text-black">Inscription</h2>
              <p className="text-black mb-6">Créez votre compte</p>

              <form className="space-y-4" onSubmit={handleRegister}>
                <div>
                  <label className="block font-semibold mb-1">Nom complet</label>
                  <input
                    type="text"
                    placeholder="Votre nom complet"
                    className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-teal-500"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="votre@email.com"
                    className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-teal-500"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Mot de passe</label>
                  <input
                    type="password"
                    placeholder="Créez un mot de passe"
                    className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-teal-500"
                    required
                  />
                </div>

               
                <div>
                  <label className="block font-semibold mb-1">Rôle</label>
                  <select
                    className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-teal-500"
                    required
                  >
                    <option value="Startup">Startup</option>
                    <option value="Investisseur">Investisseur</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-teal-600 text-white font-semibold py-3 rounded-lg transition"
                >
                  Créer mon compte
                </button>
              </form>

              <div className="text-center text-black mt-4">
                Déjà un compte ?{" "}
                <button
                  onClick={() => setShowRegister(false)}
                  className="text-teal-900 font-semibold hover:underline"
                >
                  Se connecter
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
