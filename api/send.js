// api/send.js
import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { name, email, phone, vehicle, total } = req.body;

  // configure Zoho SMTP
  const transporter = nodemailer.createTransport({
    host: "smtp.zoho.in",
    port: 465,
    secure: true,
    auth: {
      user: process.env.ZOHO_EMAIL,
      pass: process.env.ZOHO_PASS,
    },
  });

  try {
    // send to customer
    await transporter.sendMail({
      from: `Sri Satya Travels <${process.env.ZOHO_EMAIL}>`,
      to: email,
      subject: "Booking Confirmation – Sri Satya Travels",
      text: `Dear ${name}, your booking for ${vehicle} confirmed. Total ₹${total}.`,
    });

    // send to admin
    await transporter.sendMail({
      from: `Sri Satya Travels <${process.env.ZOHO_EMAIL}>`,
      to: "srisatyatravels25@gmail.com",
      subject: "New Booking Received",
      text: `Name: ${name}\nPhone: ${phone}\nVehicle: ${vehicle}\nTotal: ₹${total}`,
    });

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Mail failed" });
  }
}

