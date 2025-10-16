import React from "react";

function CardEvenements() {
  return (
    <div className="flex gap-6 justify-center mt-20 flex-wrap">
      <div className="bg-[#FCF8EE] p-6 rounded-2xl border-5 border-l-[#F9D978] border-white w-100 flex items-center justify-between">
        <div>
          <h3 className="text-xl font-medium text-[#047275] mb-2">Tech Summit</h3>
          <p className="text-black font-bold mb-2">Morocco Fintech Summit</p>
          <p className="text-[#047275] font-medium mb-4">Rabat, 15 Octobre 2024</p>
        </div>
        <button className="bg-[#98D3D4] hover:bg-teal-500 text-black font-medium py-2 px-6 rounded-md transition duration-200">
          Participer
        </button>
      </div>

      <div className="bg-[#FAEEEE] p-6 rounded-2xl border-5 border-l-[#9C0003] border-white w-100 flex items-center justify-between">
        <div>
          <h3 className="text-xl font-medium text-[#047275] mb-2">Tech Summit</h3>
          <p className="text-black font-bold mb-2">Morocco Fintech Summit</p>
          <p className="text-[#047275] font-medium mb-4">Rabat, 15 Octobre 2024</p>
        </div>
        <button className="bg-[#98D3D4] hover:bg-teal-500 text-black font-medium py-2 px-6 rounded-md transition duration-200">
          Participer
        </button>
      </div>

      <div className="bg-[#F1F6ED] p-6 rounded-2xl border-5 border-l-[#48742C] border-white w-100 h-60 flex items-center justify-between">
        <div>
          <h3 className="text-xl font-medium text-[#047275] mb-2">Tech Summit</h3>
          <p className="text-black font-bold mb-2">Morocco Fintech Summit</p>
          <p className="text-[#047275] font-medium mb-4">Rabat, 15 Octobre 2024</p>
        </div>
        <button className="bg-[#98D3D4] hover:bg-teal-500 text-black font-medium py-2 px-6 rounded-md transition duration-200">
          Participer
        </button>
      </div>
    </div>
  );
}

export default CardEvenements;
