import React from "react";
import { useForm } from "react-hook-form";

const AddStartupForm = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await fetch("http://localhost:5000/startups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert("✅ Startup ajoutée avec succès !");
        reset();
      } else {
        alert("Erreur lors de l'envoi des données.");
      }
    } catch (error) {
      console.error("Erreur:", error);
      alert("Problème de connexion au serveur.");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 mt-20">
      <h2 className="text-2xl font-semibold mb-6 text-center text-black">
        Ajouter votre Startup <span className="text-teal-600">au Hub</span>
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Nom</label>
          <input
            type="text"
            {...register("nom", { required: "Nom obligatoire" })}
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          {errors.nom && <p className="text-red-500 text-sm mt-1">{errors.nom.message}</p>}
        </div>

        <div>
          <label className="block mb-1 font-medium">Secteur</label>
          <input
            type="text"
            {...register("secteur", { required: "Secteur obligatoire" })}
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          {errors.secteur && <p className="text-red-500 text-sm mt-1">{errors.secteur.message}</p>}
        </div>

        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            {...register("contact", { 
              required: "Email obligatoire", 
              pattern: { value: /^\S+@\S+$/i, message: "Email invalide" } 
            })}
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          {errors.contact && <p className="text-red-500 text-sm mt-1">{errors.contact.message}</p>}
        </div>

        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            {...register("Description", { required: "Description obligatoire" })}
            className="w-full border px-3 py-2 rounded-lg h-24 resize-none focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          {errors.Description && <p className="text-red-500 text-sm mt-1">{errors.Description.message}</p>}
        </div>

        <button
          type="submit"
          className="w-80 mx-auto block bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700 hover:scale-105 transition-transform duration-300"
        >
          Envoyer
        </button>
      </form>
    </div>
  );
};

export default AddStartupForm;
