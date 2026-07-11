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
    <div style="font-family:Arial,sans-serif;padding:20px;background:#f8fafc;">
      <h2 style="color:#0A3D91;">${subject}</h2>

      <table style="border-collapse:collapse;width:100%;">
        <tr>
          <td style="padding:8px;font-weight:bold;">Name</td>
          <td style="padding:8px;">${data.fullName}</td>
        </tr>

        <tr>
          <td style="padding:8px;font-weight:bold;">Email</td>
          <td style="padding:8px;">${data.email}</td>
        </tr>

        <tr>
          <td style="padding:8px;font-weight:bold;">Phone</td>
          <td style="padding:8px;">${data.phone}</td>
        </tr>

        <tr>
          <td style="padding:8px;font-weight:bold;">Course</td>
          <td style="padding:8px;">${data.courseInterest ?? "Not specified"}</td>
        </tr>

        <tr>
          <td style="padding:8px;font-weight:bold;">Message</td>
          <td style="padding:8px;">${data.message ?? "No message"}</td>
        </tr>
      </table>

      <hr style="margin:25px 0;" />

      <p style="color:#555;">
        This enquiry was submitted from the
        <strong>Stemora Website</strong>.
      </p>
    </div>
  `;

  try {
    console.log("Using Brevo SMTP");
    console.log("Host: smtp-relay.brevo.com");
    console.log("Port:", 587);

    const info = await transporter.sendMail({
      from: `"Stemora" <${process.env.BREVO_SMTP_LOGIN}>`,
      to: "stemoraeducation@gmail.com",
      replyTo: data.email,
      subject,
      html: htmlContent,
    });

    console.log("Email sent successfully");
    console.log(info);
  } catch (error) {
    console.error("Brevo SMTP Error:", error);
    throw error;
  }
}