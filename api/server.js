import nodemailer from 'nodemailer';
import dns from 'dns';

dns.setDefaultResultOrder('ipv4first');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false, 
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: false
  }
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Метод не дозволено.' });
  }

  const { surname, firstname, phone, email, message } = req.body || {};

  if (!surname || !firstname || !email || !message) {
    return res.status(400).json({ message: 'Vyplňte prosím všechna povinná pole.' });
  }

  const mailOptions = {
    from: `"Kontaktní formulář" <${process.env.SMTP_USER}>`,
    to: process.env.SMTP_USER,
    replyTo: email,
    subject: `Nová zpráva z webu od: ${firstname} ${surname}`,
    text: `Nová zpráva z kontaktního formuláře:\n\n` +
          `Jméno: ${firstname} ${surname}\n` +
          `Telefon: ${phone || 'Neuvedeno'}\n` +
          `Email: ${email}\n\n` +
          `Zpráva:\n${message}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    return res.status(200).json({ message: 'Zpráva byla úspěšně odeslána!' });
  } catch (error) {
    console.error('❌ Помилка при відправці e-mail:', error);
    return res.status(500).json({ message: 'Při odesílání zprávy došlo k chybě. Zkuste to prosím znovu.' });
  }
}
