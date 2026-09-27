import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';
import dns from 'dns';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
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

transporter.verify((error) => {
  if (error) {
    console.error('❌ Chyba připojení k SMTP:', error);
  } else {
    console.log('✅ SMTP server je připraven k odesílání zpráv!');
  }
});

app.post('/api/contact', async (req, res) => {
  const { surname, firstname, phone, email, message } = req.body;

  // Перевірка обов'язкових полів (відповідь чеською)
  if (!surname || !firstname || !email || !message) {
    return res.status(400).json({ message: 'Vyplňte prosím všechna povinná pole.' });
  }

  // Формування листа чеською мовою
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
    console.error('❌ Chyba při odesílání e-mailu:', error);
    return res.status(500).json({ message: 'Při odesílání zprávy došlo k chybě. Zkuste to prosím znovu.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server běží na http://localhost:${PORT}`);
});
