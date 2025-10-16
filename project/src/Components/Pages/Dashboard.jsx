import React, { useEffect, useState } from "react";

function Statistiques() {
  const [stats, setStats] = useState({
    startups: 0,
    startupsCreees: 0,
    participants: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const resStartups = await fetch("http://localhost:5000/startups");
        const startups = await resStartups.json();

        const resUsers = await fetch("http://localhost:5000/users");
        const users = await resUsers.json();

        setStats({
          startups: startups.length,
          startupsCreees: startups.filter(s => s.status === "créée").length,
          participants: users.length,
        });
      } catch (err) {
        console.error("Erreur lors du chargement des statistiques :", err);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-20">
      <h2 className="text-2xl text-center font-bold text-gray-800 mb-6">Tableau de Bord</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-9 m-15">
        <div className="bg-white p-6 rounded-2xl shadow-lg border-4 border-t-teal-700 border-white text-center transition duration-500 transform hover:-translate-y-2">
          <h3 className="text-gray-600 text-lg mb-2">Startups Inscrites</h3>
          <p className="text-3xl font-bold text-teal-700">{stats.startups}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg border-4 border-t-[#9C0003] border-white text-center transition duration-500 transform hover:-translate-y-2">
          <h3 className="text-gray-600 text-lg mb-2">Startups Créées</h3>
          <p className="text-3xl font-bold text-[#9C0003]">{stats.startupsCreees}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg border-4 border-t-[#48742C] border-white text-center transition duration-500 transform hover:-translate-y-2">
          <h3 className="text-gray-600 text-lg mb-2">Participants Totaux</h3>
          <p className="text-3xl font-bold text-[#48742C]">{stats.participants}</p>
        </div>
      </div>
    </div>
  );
}

export default Statistiques;
