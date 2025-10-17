import React from "react";

export default function CardStartup() {
  return (
  <div>
    <h1 className="text-center text-black font-bold pt-9 text-3xl">Derniers Ajouts </h1>
      <div className=" grid grid-cols-4 w-full p-2 pt-8 mb-14">
        <div className="rounded-lg overflow-hidden shadow hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 pb-5 mx-5">
        <img src="./public/data-center.jpg" alt="startup" className="w-full h-40 object-cover" />
        <h1 className=" font-bold text-teal-500 text-center justify-items-center mt-4">Startup Booster</h1>
        <p className="text-center justify-items-center">Developpemnt</p>
        <p className="text-sm text-gray-600 mt-2 text-center justify-items-center">Image liée au domaine de l’informatique et des technologies, illustrant l’innovation numérique</p>
      </div>

      <div className="rounded-lg overflow-hidden shadow hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 pb-5 mx-5">
        <img src="./public/programming.jpg" alt="startup" className="w-full h-40 object-cover" />
        <h1 className=" font-bold text-teal-500 text-center justify-items-center mt-4">Startup Booster</h1>
        <p className="text-center justify-items-center">Developpemnt</p>
        <p className="text-sm text-gray-600 mt-2 text-center justify-items-center">Image liée au domaine de l’informatique et des technologies, illustrant l’innovation numérique</p>
      </div>

      <div className="rounded-lg overflow-hidden shadow hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 pb-5 mx-5">
        <img src="./public/coding.jpg" alt="startup" className="w-full h-40 object-cover" />
        <h1 className=" font-bold text-teal-500 text-center justify-items-center mt-4">Startup Booster</h1>
        <p className="text-center justify-items-center">Developpemnt</p>
        <p className="text-sm text-gray-600 mt-2 text-center justify-items-center">Image liée au domaine de l’informatique et des technologies, illustrant l’innovation numérique</p>
      </div>

      <div className="rounded-lg overflow-hidden shadow hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 pb-5 mx-5 ">
        <img src="./public/dev.jpg" alt="startup" className="w-full h-40 object-cover" />
        <h1 className=" font-bold text-teal-500 text-center justify-items-center mt-4">Startup Booster</h1>
        <p className="text-center justify-items-center">Developpemnt</p>
        <p className="text-sm text-gray-600 mt-2 text-center justify-items-center">Image liée au domaine de l’informatique et des technologies, illustrant l’innovation numérique</p>
      </div>

      
    </div>

  </div>

    

    
  );
}
