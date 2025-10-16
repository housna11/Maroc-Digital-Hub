import React from "react";
import Navbar from "../Navbar";
import PublierMessg from "../Discussions/PublierMessg";
import Footer from "../Footer";

const Discussion = () => {
  return (
    
    <div>
      <PublierMessg/>
    <div className="max-w-md mx-auto bg-white rounded-2xl border-l-2 border-r-2 border-[#48742C] shadow-[0_3px_6px_0_#48742C] overflow-hidden md:max-w-7xl m-4 mt-10 transition duration-500 transform hover:-translate-y-2">
      <div className="p-8">
        
       
        <h1 className=" mt-1 text-lg leading-tight font-medium text-[#48742C]">
          Housna Fathi
        </h1>
        
      
        <h2 className="mt-2 text-black font-medium">
          Retour d'expérience : Startup Weekend Casa
        </h2>
        
        
        <p className="mt-4 text-gray-600">
          Je viens de participer au Startup Weekend à Casablanca. Quelle expérience incroyable ! 54h pour créer une startup de A à Z. Je recommande vivement à tous les entrepreneurs.
        </p>
        
      </div>
    </div>
    <Footer/>
    </div>
  );
};

export default Discussion;
