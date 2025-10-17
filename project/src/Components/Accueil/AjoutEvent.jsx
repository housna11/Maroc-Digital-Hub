import React from "react";
import { useForm } from "react-hook-form";

const AjoutEvent = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await fetch("http://localhost:5000/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert("Événement ajouté avec succès ✅");
        reset();
      } else {
        alert("Erreur lors de l’ajout ❌");
      }
    } catch (error) {
      console.error("Erreur :", error);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 mt-20">
      <h2 className="text-2xl font-semibold mb-6 text-center text-black">
        Ajouter un <span className="text-teal-600">Événement</span>
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Titre */}
        <div>
          <label className="block mb-1 font-medium">Titre</label>
          <input
            {...register("titre", { required: "Titre obligatoire" })}
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          {errors.titre && <p className="text-red-500 text-sm mt-1">{errors.titre.message}</p>}
        </div>

        {/* Date */}
        <div>
          <label className="block mb-1 font-medium">Date</label>
          <input
            type="date"
            {...register("date", { required: "Date obligatoire" })}
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date.message}</p>}
        </div>

        {/* Lieu */}
        <div>
          <label className="block mb-1 font-medium">Lieu</label>
          <input
            {...register("lieu", { required: "Lieu obligatoire" })}
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          {errors.lieu && <p className="text-red-500 text-sm mt-1">{errors.lieu.message}</p>}
        </div>

        {/* Description */}
        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            {...register("description", { required: "Description obligatoire" })}
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            rows={4}
          />
          {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
        </div>

        {/* Bouton */}
        <button
          type="submit"
          className="w-80 mx-auto block bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700 hover:scale-105 transition-transform duration-300"
        >
          ✅ Ajouter l’événement
        </button>
      </form>
    </div>
  );
};

export default AjoutEvent;
