import React from "react";

const PublierMessg = () => {
  return (

    <div className="mb-6 max-w-md mx-auto md:max-w-7xl mt-15">
        <h1 className="font-semibold text-2xl text-center">Forum de <span className="text-teal-700 text-2xl font-bold">Discussions</span></h1>
        <h2 className="font-stretch-95% text-2xl text-black mb-2 mt-10">Message</h2>
      <textarea
        className="w-full border border-gray-300 rounded-lg p-2 mb-4"
        cols="30"
        rows="7"
        placeholder="Écrivez votre message..."
      ></textarea>

      <button className="border-4 rounded-2xl bg-teal-500 text-white px-6 py-2 hover:bg-teal-600 transition">
        Publier
      </button>
    </div>
  );
};

export default PublierMessg;
