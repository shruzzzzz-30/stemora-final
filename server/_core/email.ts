import nodemailer from "nodemailer";

import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
  family: 4, // Force IPv4
  connectionTimeout: 30000,
  greetingTimeout: 30000,
  socketTimeout: 30000,
});


export async function sendContactEmail(data: {
  fullName: string;
  email: string;
  phone: string;
  courseInterest?: string | null;
  message?: string | null;
  formType: "book_free_class" | "book_expo_slot";
}) {
  const subject =
    data.formType === "book_free_class"
      ? "New Free Class Booking – Stemora"
      : "New Expo Slot Booking – Stemora";

  const htmlContent = `
    <h2>${subject}</h2>
    <p><b>Name:</b> ${data.fullName}</p>
    <p><b>Email:</b> ${data.email}</p>
    <p><b>Phone:</b> ${data.phone}</p>
    <p><b>Course Interest:</b> ${data.courseInterest ?? "Not specified"}</p>
    <p><b>Message:</b> ${data.message ?? "No message"}</p>
  `;

  try {
    console.log("Using Gmail SMTP on port 587");
    console.log("Host:", "smtp.gmail.com");
console.log("Port:", 587);
    const info = await transporter.sendMail({
      from: `"Stemora" <${process.env.GMAIL_USER}>`,
      to: "stemoraeducation@gmail.com",
      replyTo: data.email,
      subject,
      html: htmlContent,
    });

    console.log("Email sent:", info.messageId);
  } catch (error) {
    console.error("Email sending failed:", error);
    throw error;
  }
}