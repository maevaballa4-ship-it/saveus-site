"use client"; 
import { useState } from "react";

export default function BenevolePage() {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    age: "",
    email: "",
    ville: "",
    pays: "",
    valeurs: "",
    motivations: "",
    profession: "",
    entenduPar: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/volunteer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    if (res.ok) alert("Merci ! Votre candidature a été envoyée.");
    else alert("Erreur, veuillez réessayer.");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 via-cyan-50 to-white py-16 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8 md:p-12">
        <h1 className="text-4xl font-extrabold mb-8 text-center text-blue-900 drop-shadow-lg">Devenir bénévole</h1>
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Nom et Prénom */}
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              name="nom"
              placeholder="Nom"
              value={form.nom}
              onChange={handleChange}
              className="w-full md:w-1/2 p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-cyan-400 transition"
              required
            />
            <input
              type="text"
              name="prenom"
              placeholder="Prénom"
              value={form.prenom}
              onChange={handleChange}
              className="w-full md:w-1/2 p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-cyan-400 transition"
              required
            />
          </div>

          {/* Tranche d'âge */}
          <select
            name="age"
            value={form.age}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-cyan-400 transition"
            required
          >
            <option value="">Sélectionnez votre tranche d'âge</option>
            <option value="18-21">18-21</option>
            <option value="22-30">22-30</option>
            <option value="31-40">31-40</option>
            <option value="+40">+40</option>
          </select>

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-cyan-400 transition"
            required
          />

          {/* Ville */}
          <input
            type="text"
            name="ville"
            placeholder="Ville"
            value={form.ville}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-cyan-400 transition"
            required
          />

          {/* Pays */}
          <select
            name="pays"
            value={form.pays}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-cyan-400 transition"
            required
          >
            <option value="">Sélectionnez votre pays</option>
            <option value="Cameroun">Cameroun</option>
            <option value="République centrafricaine">République centrafricaine</option>
            <option value="Tchad">Tchad</option>
            <option value="République du Congo">République du Congo</option>
            <option value="République démocratique du Congo">République démocratique du Congo</option>
            <option value="Gabon">Gabon</option>
            <option value="Sao Tomé-et-Principe">Sao Tomé-et-Principe</option>
            <option value="Autre">Autre</option>
          </select>

          {/* Valeurs */}
          <textarea
            name="valeurs"
            placeholder="Vos valeurs"
            value={form.valeurs}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-cyan-400 transition"
          />

          {/* Motivations */}
          <textarea
            name="motivations"
            placeholder="Vos motivations pour ce poste"
            value={form.motivations}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-cyan-400 transition"
          />

          {/* Profession */}
          <input
            type="text"
            name="profession"
            placeholder="Profession"
            value={form.profession}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-cyan-400 transition"
          />

          {/* Comment avez-vous entendu parler de l'association */}
          <input
            type="text"
            name="entenduPar"
            placeholder="Où avez-vous entendu parler de l'association ?"
            value={form.entenduPar}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-cyan-400 transition"
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white p-4 rounded-2xl font-bold hover:from-cyan-400 hover:to-blue-500 transition transform hover:scale-105"
          >
            Terminer
          </button>
        </form>
      </div>
    </div>
  );
}
