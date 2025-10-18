import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export async function POST(req) {
  try {
    const { nom, entreprise, email, message } = await req.json();

    // Mail principal pour toi
    const msgToYou = {
      to: "maevaballa4@gmail.com",
      from: "maevaballa4@gmail.com",
      subject: `Nouvelle demande de partenariat - ${entreprise}`,
      text: `
Nom : ${nom}
Entreprise : ${entreprise}
Email : ${email}
Message :
${message}
      `,
    };

    // Mail de confirmation automatique
    const msgToSender = {
      to: email,
      from: "maevaballa4@gmail.com",
      subject: "Merci pour votre intérêt envers Save Us 🌿",
      text: `
Bonjour ${nom},

Merci d’avoir contacté l’équipe Save Us !
Nous avons bien reçu votre demande de partenariat et nous vous répondrons dans les plus brefs délais.

À très bientôt,
L’équipe Save Us 💚
      `,
    };

    await sgMail.send(msgToYou);
    await sgMail.send(msgToSender);

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}
