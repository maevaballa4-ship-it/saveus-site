"use client";
import { useState } from "react";

export default function FaireDon() {
  const [form, setForm] = useState({
    nom: "",
    email: "",
    montant: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Envoi en cours...");

    try {
      const res = await fetch("/api/don", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("✅ Votre demande a bien été envoyée !");
        setForm({ nom: "", email: "", montant: "", message: "" });
      } else {
        setStatus("❌ Une erreur est survenue, veuillez réessayer.");
      }
    } catch (err) {
      console.error(err);
      setStatus("❌ Erreur de connexion au serveur.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-100 flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold text-purple-700 mb-8 text-center animate-fade-in">
        Faire un don pour soutenir Save Us 💖
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md space-y-4 transition-all duration-300 hover:shadow-2xl"
      >
        <input
          type="text"
          name="nom"
          placeholder="Votre nom complet"
          value={form.nom}
          onChange={handleChange}
          required
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <input
          type="email"
          name="email"
          placeholder="Adresse email"
          value={form.email}
          onChange={handleChange}
          required
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <input
          type="number"
          name="montant"
          placeholder="Montant du don (XAF ou USD)"
          value={form.montant}
          onChange={handleChange}
          required
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <textarea
          name="message"
          placeholder="Message ou précision (facultatif)"
          value={form.message}
          onChange={handleChange}
          rows={4}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        ></textarea>

        <button
          type="submit"
          className="w-full bg-pink-600 text-white font-semibold py-3 rounded-lg hover:bg-pink-700 transition-colors"
        >
          Envoyer mon don
        </button>
      </form>

      {status && (
        <p className="mt-4 text-center text-gray-700 font-medium animate-pulse">
          {status}
        </p>
      )}
    </div>
  );
}
