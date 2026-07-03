import { Resend } from "resend";

// For local development and hosting, the user will need to provide their own API key
// If no API key is provided, it will log the email to the console
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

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

  if (resend) {
    try {
      await resend.emails.send({
        from: "Stemora <onboarding@resend.dev>",
        to: ["stemoraeducation@gmail.com"],
        subject,
        html: htmlContent,
      });
      console.log("Email sent successfully via Resend");
    } catch (error) {
      console.error("Error sending email via Resend:", error);
      throw error;
    }
  } else {
    console.log("--- EMAIL SIMULATION (No API Key Provided) ---");
    console.log(`To: stemoraeducation@gmail.com`);
    console.log(`Subject: ${subject}`);
    console.log(`Content: ${htmlContent}`);
    console.log("----------------------------------------------");
  }
}
