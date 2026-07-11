import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.BREVO_SMTP_LOGIN,
    pass: process.env.BREVO_SMTP_KEY,
  },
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
    <div style="font-family: Arial, sans-serif; padding:20px;">
      <h2 style="color:#0A3D91;">${subject}</h2>

      <table style="border-collapse:collapse;">
        <tr>
          <td style="padding:8px;"><b>Name:</b></td>
          <td style="padding:8px;">${data.fullName}</td>
        </tr>
        <tr>
          <td style="padding:8px;"><b>Email:</b></td>
          <td style="padding:8px;">${data.email}</td>
        </tr>
        <tr>
          <td style="padding:8px;"><b>Phone:</b></td>
          <td style="padding:8px;">${data.phone}</td>
        </tr>
        <tr>
          <td style="padding:8px;"><b>Course:</b></td>
          <td style="padding:8px;">${
            data.courseInterest ?? "Not specified"
          }</td>
        </tr>
        <tr>
          <td style="padding:8px;"><b>Message:</b></td>
          <td style="padding:8px;">${data.message ?? "No message"}</td>
        </tr>
      </table>

      <br/>
      <p style="color:#666;">
        This enquiry was submitted through the Stemora website.
      </p>
    </div>
  `;

  try {
    console.log("Using Brevo SMTP");
    console.log("Host: smtp-relay.brevo.com");
    console.log("Port: 587");

    const info = await transporter.sendMail({
      from: `"Stemora" <${process.env.BREVO_SMTP_LOGIN}>`,
      to: "stemoraeducation@gmail.com",
      replyTo: data.email,
      subject,
      html: htmlContent,
    });

    console.log("Email sent successfully!");
    console.log(info.messageId);
  } catch (error) {
    console.error("Email sending failed:", error);
    throw error;
  }
}