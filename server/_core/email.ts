import Brevo from "@getbrevo/brevo";

const apiInstance = new Brevo.TransactionalEmailsApi();

apiInstance.setApiKey(
  Brevo.TransactionalEmailsApiApiKeys.apiKey,
  process.env.BREVO_API_KEY!
);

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
    <p><b>Course:</b> ${data.courseInterest ?? "Not specified"}</p>
    <p><b>Message:</b> ${data.message ?? "No message"}</p>

    <hr>

    <p>This enquiry was submitted from the Stemora website.</p>
  `;

  try {
    const result = await apiInstance.sendTransacEmail({
      sender: {
        email: "stemoraeducation@gmail.com",
        name: "Stemora",
      },
      to: [
        {
          email: "stemoraeducation@gmail.com",
        },
      ],
      replyTo: {
        email: data.email,
      },
      subject,
      htmlContent,
    });

    console.log("Brevo Email Sent");
    console.log(result);
  } catch (error) {
    console.error(error);
    throw error;
  }
}