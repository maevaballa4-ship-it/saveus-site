import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export async function POST(req) {
  try {
    const { nom, email, montant, message } = await req.json();

    // Mail principal pour toi
    const msgToYou = {
      to: "maevaballa4@gmail.com",
      from: "maevaballa4@gmail.com",
      subject: `Nouveau don de ${nom}`,
      text: `
Nom : ${nom}
Email : ${email}
Montant : ${montant}
Message :
${message || "(aucun message)"}
      `,
    };

    // Mail de confirmation automatique
    const msgToSender = {
      to: email,
      from: "maevaballa4@gmail.com",
      subject: "Merci pour votre don 🌸",
      text: `
Bonjour ${nom},

Merci beaucoup pour votre soutien envers Save Us !
Nous avons bien reçu votre demande et nous reviendrons vers vous rapidement.

Avec gratitude,
L'équipe Save Us 💜
      `,
    };

    await sgMail.send(msgToYou);
    await sgMail.send(msgToSender);

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
