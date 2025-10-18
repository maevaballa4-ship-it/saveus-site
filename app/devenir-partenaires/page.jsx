"use client";
import { useState } from "react";

export default function DevenirPartenairePage() {
  const [form, setForm] = useState({
    organisation: "",
    contactName: "",
    email: "",
    phone: "",
    partnershipType: "financier",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // "success" | "error" | null

  const partnershipOptions = [
    { value: "financier", label: "Financier" },
    { value: "materiel", label: "Matériel" },
    { value: "mediatic", label: "Médiatique" },
    { value: "autre", label: "Autre" },
  ];

  function update(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus(null);

    if (!form.contactName.trim() || !form.email.trim()) {
      setStatus("error");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/devenir-partenaire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ organisation: "", contactName: "", email: "", phone: "", partnershipType: "financier", message: "" });
      } else {
        setStatus("error");
        console.error("API error", await res.text());
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-cyan-50 to-white p-6">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-8 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400 text-white">
          <h1 className="text-2xl md:text-3xl font-extrabold">Devenez partenaire de l’aventure Save Us 🤝</h1>
          <p className="mt-2 opacity-90 max-w-2xl">Rejoignez-nous pour offrir des opportunités éducatives aux enfants dans les zones de conflit.</p>
        </div>

        <div className="p-6 md:p-8 grid md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-4">
            <div className="p-4 rounded-lg bg-gradient-to-br from-white to-cyan-50 border border-gray-100">
              <h3 className="text-lg font-semibold text-blue-900">Pourquoi devenir partenaire ?</h3>
              <ul className="mt-2 text-sm text-gray-700 space-y-2">
                <li>• Impact direct sur l’éducation.</li>
                <li>• Rapports d'impact et visibilité.</li>
                <li>• Partenariats transparents et durables.</li>
              </ul>
            </div>
            <div className="p-4 rounded-lg bg-white border border-gray-100 shadow-sm">
              <h4 className="font-semibold text-blue-900">Ce que nous recherchons</h4>
              <p className="mt-2 text-sm text-gray-700">Soutien financier, matériel, partenariats média ou collaborations spécialisées.</p>
            </div>
            <div className="mt-auto text-xs text-gray-500"><strong>Confidentiel :</strong> vos informations sont traitées en toute confidentialité.</div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-gray-700">Nom de l'organisation</span>
                <input name="organisation" value={form.organisation} onChange={update} placeholder="Ex : Association ABC" className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm p-2" />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-gray-700">Nom du contact *</span>
                <input name="contactName" value={form.contactName} onChange={update} placeholder="Ex : Maéva Balla" required className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm p-2" />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-sm font-medium text-gray-700">Email *</span>
                  <input name="email" type="email" value={form.email} onChange={update} required className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm p-2" />
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-gray-700">Téléphone</span>
                  <input name="phone" value={form.phone} onChange={update} placeholder="+237 6X XX XX XX" className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm p-2" />
                </label>
              </div>

              <label className="block">
                <span className="text-sm font-medium text-gray-700">Type de partenariat</span>
                <select name="partnershipType" value={form.partnershipType} onChange={update} className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm p-2">
                  {partnershipOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-gray-700">Message / Proposition</span>
                <textarea name="message" value={form.message} onChange={update} rows="4" placeholder="Présentez brièvement votre proposition..." className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm p-2" />
              </label>

              <div className="flex items-center gap-3">
                <button type="submit" disabled={loading} className="inline-flex items-center gap-2 bg-gradient-to-r from-green-400 to-blue-500 text-white font-semibold rounded-lg px-6 py-2 hover:scale-105 transition">
                  {loading ? "Envoi..." : "Envoyer ma demande"}
                </button>

                <button type="button" onClick={() => { setForm({ organisation: "", contactName: "", email: "", phone: "", partnershipType: "financier", message: "" }); setStatus(null); }} className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition">Réinitialiser</button>
              </div>

              <div>
                {status === "success" && <div className="text-green-700 bg-green-50 border border-green-100 p-3 rounded mt-2">Merci — votre demande a bien été envoyée. Nous vous contacterons bientôt.</div>}
                {status === "error" && <div className="text-red-700 bg-red-50 border border-red-100 p-3 rounded mt-2">Erreur lors de l'envoi. Réessayez ou écrivez à <a href="mailto:save.us.cm@gmail.com" className="underline">save.us.cm@gmail.com</a>.</div>}
              </div>
            </form>
          </div>
        </div>

        <div className="p-4 text-xs text-center text-gray-500">Save Us — Merci pour votre intérêt.</div>
      </div>
    </main>
  );
}
