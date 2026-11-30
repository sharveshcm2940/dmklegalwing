import nodemailer from "nodemailer";

/** Sends mail through SMTP_URL when configured; otherwise logs to the server console. */
export async function sendMail(to: string, subject: string, text: string, opts: { replyTo?: string; logIfUnconfigured?: boolean } = {}) {
  const url = process.env.SMTP_URL;
  if (!url) {
    if (opts.logIfUnconfigured !== false) console.info(`\n[mail:not-configured] To: ${to}\nSubject: ${subject}\n${text}\n`);
    return false;
  }
  const transport = nodemailer.createTransport(url);
  await transport.sendMail({ from: process.env.MAIL_FROM || "no-reply@localhost", to, subject, text, replyTo: opts.replyTo });
  return true;
}

export const mailConfigured = () => !!process.env.SMTP_URL;
