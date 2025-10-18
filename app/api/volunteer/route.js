import sendgrid from "@sendgrid/mail";

sendgrid.setApiKey(process.env.SENDGRID_API_KEY);

export async function POST(req) {
  try {
    console.log("📩 API volunteer appelée");

    const data = await req.json();
    console.log("✅ Données reçues:", data);

    // 📩 Email à l'admin
    console.log("📤 Envoi de l'email à l'admin...");
    await sendgrid.send({
      to: "maevaballa4@gmail.com", // ton email
      from: "maevaballa4@gmail.com", // email validé dans SendGrid
      subject: "Nouvelle candidature bénévole",
      text: `
Nom: ${data.nom} ${data.prenom}
Âge: ${data.age}
Email: ${data.email}
Ville: ${data.ville}
Pays: ${data.pays}
Valeurs: ${data.valeurs}
Motivations: ${data.motivations}
Profession: ${data.profession}
Entendu par: ${data.entenduPar}
      `,
    });
    console.log("✅ Email envoyé à l'admin");

    // 📩 Réponse automatique au candidat
    console.log("📤 Envoi de l'email de confirmation au candidat...");
    await sendgrid.send({
      to: data.email,
      from: "maevaballa4@gmail.com",
      subject: "Merci pour votre candidature",
      text: `Bonjour ${data.prenom},\n\nMerci pour votre candidature chez Save Us ! Nous reviendrons vers vous rapidement.\n\nCordialement,\nL'équipe Save Us`,
    });
    console.log("✅ Email envoyé au candidat");

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    console.error("❌ Erreur API SendGrid:", err.response?.body || err.message || err);
    return new Response(JSON.stringify({ error: "Erreur serveur" }), { status: 500 });
  }
}
