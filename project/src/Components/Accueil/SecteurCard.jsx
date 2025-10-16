import React, { useEffect, useState } from "react";

export default function SecteurCard() {
  const [startups, setStartups] = useState([]);
  const [selectedSecteur, setSelectedSecteur] = useState("Tous");

  useEffect(() => {
    fetch("http://localhost:5000/startups")
      .then((res) => res.json())
      .then((data) => setStartups(data))
      .catch((err) => console.error(err));
  }, []);

  const countBySecteur = (secteur) =>
    startups.filter((s) => s.secteur === secteur).length;

  const filteredStartups =
    selectedSecteur === "Tous"
      ? startups
      : startups.filter((s) => s.secteur === selectedSecteur);

  return (
    <div className="mb-20">
      <h1 className="text-center text-black font-bold text-3xl mb-7">
        Secteurs en tendance
      </h1>

      {/* Filtrage */}
      <div
        className="rounded-2xl p-6 flex flex-col items-center gap-5 w-5xl"
        style={{ margin: "30px auto" }}
      >
        <h2 className="text-black-700 font-bold mb-2 text-3xl">
          Filtres Avancés
        </h2>

        <select
          value={selectedSecteur}
          onChange={(e) => setSelectedSecteur(e.target.value)}
          className="border p-3 focus:ring-teal-500 w-2xl rounded-2xl"
        >
          <option value="Tous">Tous les secteurs</option>
          <option value="IA/Data">IA/Data</option>
          <option value="E-commerce">E-commerce</option>
          <option value="Voyage">Voyage</option>
        </select>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-5 items-center justify-center mx-8 mt-10">
        {(selectedSecteur === "Tous" || selectedSecteur === "IA/Data") && (
          <div className="flex flex-col items-center justify-center bg-white  rounded-2xl border-3 border-white border-b-[#9C0003] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] hover:shadow-lg transition duration-500 transform hover:-translate-y-2 p-6 w-full mb-8">
            <i className="fa-solid fa-circle-plus text-[#9C0003] text-3xl mb-4"></i>
            <p>IA/DATA</p>
            <span className="text-gray-500">
              {countBySecteur("IA/Data")} Startups
            </span>
          </div>
        )}

        {(selectedSecteur === "Tous" || selectedSecteur === "E-commerce") && (
          <div className="flex flex-col items-center justify-center bg-white rounded-2xl border-3 border-white border-b-[#F9D978] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] hover:shadow-lg transition duration-500 transform hover:-translate-y-2 p-6 w-full mb-8">
            <i className="fa-solid fa-cart-shopping text-[#F9D978] text-3xl mb-4 "></i>
            <p>E-commerce</p>
            <span className="text-gray-500">
              {countBySecteur("E-commerce")} Startups
            </span>
          </div>
        )}

        {(selectedSecteur === "Tous" || selectedSecteur === "Voyage") && (
          <div className="flex flex-col items-center justify-center bg-white rounded-2xl border-3 border-white border-b-teal-600 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] hover:shadow-lg transition duration-500 transform hover:-translate-y-2 p-6 w-full mb-8">
            <i className="fa-solid fa-plane-up text-[#48742C] text-3xl mb-4"></i>
            <p>Voyage</p>
            <span className="text-gray-500">
              {countBySecteur("Voyage")} Startups
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
