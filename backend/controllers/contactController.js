import Contact from "../models/contactModel.js";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const sendLeadEmail = async (lead) => {
  try {
    const { data, error } = await resend.emails.send({
      from: "FreelanceHQ <onboarding@resend.dev>",
      to: [process.env.NOTIFY_EMAIL],
      subject: `New Lead from ${lead.name}`,
      html: `
        <h2>New Lead Received</h2>
        <p><strong>Name:</strong> ${lead.name}</p>
        <p><strong>Business:</strong> ${lead.business || "-"}</p>
        <p><strong>Phone:</strong> ${lead.phone}</p>
        <p><strong>Email:</strong> ${lead.email}</p>
        <p><strong>Budget:</strong> ${lead.budget || "-"}</p>
        <p><strong>Project Type:</strong> ${lead.type || "-"}</p>
        <p><strong>Message:</strong> ${lead.message}</p>
      `,
    });

    if (error) {
      console.error("Resend email failed:", error);
      return;
    }

    console.log("Resend email sent:", data);
  } catch (emailError) {
    console.error("Email sending failed:", emailError.message);
  }
};

export const createContact = async (req, res) => {
  try {
    const newContact = new Contact(req.body);
    await newContact.save();

    res.status(201).json({
      message: "Message saved successfully",
    });

    sendLeadEmail(req.body);
  } catch (error) {
    console.error("Contact form error:", error);

    return res.status(500).json({
      error: error.message,
    });
  }
};