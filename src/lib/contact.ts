import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters).").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  subject: z.string().trim().max(150).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please enter a message (at least 10 characters).")
    .max(5000, "Message is too long (max 5000 characters)."),
});

export type ContactFormValues = z.input<typeof contactSchema>;

export type SendContactResult = { ok: true } | { ok: false; error: string };

/** Server function that validates contact form data and sends an email via Gmail SMTP. */
export const sendContactEmail = createServerFn({ method: "POST" })
  .validator((raw: unknown) => contactSchema.parse(raw))
  .handler(async ({ data }): Promise<SendContactResult> => {
    try {
      const { sendContactMail } = await import("../server/mailer");
      await sendContactMail({
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
      });
      return { ok: true };
    } catch (error) {
      console.error("[contact] Failed to send email:", error);
      const message =
        error instanceof Error
          ? error.message
          : "Unable to send your message right now. Please try emailing directly.";
      return { ok: false, error: message };
    }
  });
