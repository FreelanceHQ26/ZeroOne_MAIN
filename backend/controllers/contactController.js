import Contact from "../models/contactModel.js";
import nodemailer from "nodemailer";

export const createContact = async (req, res) => {
  try {
    const newContact = new Contact(req.body);
    await newContact.save();

    try {
      const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.NOTIFY_EMAIL,
        subject: `New Lead from ${req.body.name}`,
        html: `
          <h2>New Lead Received</h2>
          <p><strong>Name:</strong> ${req.body.name}</p>
          <p><strong>Business:</strong> ${req.body.business || "-"}</p>
          <p><strong>Phone:</strong> ${req.body.phone}</p>
          <p><strong>Email:</strong> ${req.body.email}</p>
          <p><strong>Budget:</strong> ${req.body.budget || "-"}</p>
          <p><strong>Project Type:</strong> ${req.body.type || "-"}</p>
          <p><strong>Message:</strong> ${req.body.message}</p>
        `,
      });
    } catch (emailError) {
      console.error("Email sending failed:", emailError.message);
    }

    return res.status(201).json({
      message: "Message saved successfully",
    });
  } catch (error) {
    console.error("Contact form error:", error);

    return res.status(500).json({
      error: error.message,
    });
  }
};