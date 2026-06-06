import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;

function getResend(): Resend | null {
  if (!resendApiKey) return null;
  try {
    return new Resend(resendApiKey);
  } catch {
    return null;
  }
}

const adminEmail = process.env.ADMIN_EMAIL || "admin@rajandshilpa.com";

function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "full",
    timeStyle: "short",
  }).format(new Date(date));
}

function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

async function send(
  to: string,
  subject: string,
  html: string,
): Promise<void> {
  const resend = getResend();
  if (!resend) {
    console.log(`[email] Would send email to ${to} (subject: "${subject}"): no RESEND_API_KEY configured`);
    return;
  }

  try {
    await resend.emails.send({
      from: "Raj & Shilpa Mehta <noreply@rajandshilpa.com>",
      to,
      subject,
      html,
    });
    console.log(`[email] Sent "${subject}" to ${to}`);
  } catch (err) {
    console.error(`[email] Failed to send "${subject}" to ${to}:`, err);
  }
}

export function sendBookingConfirmation(booking: {
  id: string;
  name: string;
  email: string;
  serviceType: string;
  dateTime: string;
  amount: number;
  paymentMethod?: string | null;
}): Promise<void> {
  const serviceLabel = booking.serviceType.replace(/-/g, " ");
  const paymentLabel = booking.paymentMethod
    ? booking.paymentMethod.charAt(0).toUpperCase() + booking.paymentMethod.slice(1)
    : "—";

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: Arial, sans-serif; background: #fbfaf5; padding: 32px;">
  <div style="max-width: 520px; margin: 0 auto; background: #ffffff; border-radius: 16px; padding: 32px; border: 1px solid #ded6c8;">
    <h1 style="font-family: Georgia, serif; color: #1f211c; font-size: 24px; margin: 0 0 8px;">Booking Confirmed</h1>
    <p style="color: #60645a; font-size: 14px; margin: 0 0 24px;">Thank you, ${booking.name}.</p>

    <table style="width: 100%; font-size: 14px; color: #1f211c;">
      <tr><td style="padding: 4px 0; color: #60645a;">Service</td><td style="padding: 4px 0; text-align: right; font-weight: 600; text-transform: capitalize;">${serviceLabel}</td></tr>
      <tr><td style="padding: 4px 0; color: #60645a;">Date &amp; Time</td><td style="padding: 4px 0; text-align: right; font-weight: 600;">${formatDate(booking.dateTime)}</td></tr>
      <tr><td style="padding: 4px 0; color: #60645a;">Amount</td><td style="padding: 4px 0; text-align: right; font-weight: 600;">${formatPrice(booking.amount)}</td></tr>
      <tr><td style="padding: 4px 0; color: #60645a;">Payment Method</td><td style="padding: 4px 0; text-align: right; font-weight: 600;">${paymentLabel}</td></tr>
      <tr><td style="padding: 4px 0; color: #60645a;">Status</td><td style="padding: 4px 0; text-align: right; font-weight: 600;">Pending</td></tr>
    </table>

    <p style="color: #60645a; font-size: 13px; margin: 24px 0 0; border-top: 1px solid #ded6c8; padding-top: 16px;">
      If you chose Venmo or Zelle, please send the payment to complete your booking. If you chose card, follow the payment link.
    </p>
    <p style="color: #8b5e34; font-size: 12px; margin: 8px 0 0;">
      Reference ID: ${booking.id}
    </p>
  </div>
</body>
</html>`;

  return send(booking.email, "Your booking is confirmed — Raj & Shilpa Mehta", html);
}

export function sendPaymentConfirmation(booking: {
  id: string;
  name: string;
  email: string;
  serviceType: string;
  dateTime: string;
  amount: number;
}): Promise<void> {
  const serviceLabel = booking.serviceType.replace(/-/g, " ");

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: Arial, sans-serif; background: #fbfaf5; padding: 32px;">
  <div style="max-width: 520px; margin: 0 auto; background: #ffffff; border-radius: 16px; padding: 32px; border: 1px solid #ded6c8;">
    <h1 style="font-family: Georgia, serif; color: #1f211c; font-size: 24px; margin: 0 0 8px;">Payment Received</h1>
    <p style="color: #60645a; font-size: 14px; margin: 0 0 24px;">Thank you, ${booking.name}.</p>

    <table style="width: 100%; font-size: 14px; color: #1f211c;">
      <tr><td style="padding: 4px 0; color: #60645a;">Service</td><td style="padding: 4px 0; text-align: right; font-weight: 600; text-transform: capitalize;">${serviceLabel}</td></tr>
      <tr><td style="padding: 4px 0; color: #60645a;">Date &amp; Time</td><td style="padding: 4px 0; text-align: right; font-weight: 600;">${formatDate(booking.dateTime)}</td></tr>
      <tr><td style="padding: 4px 0; color: #60645a;">Amount Paid</td><td style="padding: 4px 0; text-align: right; font-weight: 600;">${formatPrice(booking.amount)}</td></tr>
      <tr><td style="padding: 4px 0; color: #60645a;">Status</td><td style="padding: 4px 0; text-align: right; font-weight: 600; color: #15803d;">Paid</td></tr>
    </table>

    <p style="color: #60645a; font-size: 13px; margin: 24px 0 0; border-top: 1px solid #ded6c8; padding-top: 16px;">
      Your session is confirmed. We look forward to seeing you.
    </p>
    <p style="color: #8b5e34; font-size: 12px; margin: 8px 0 0;">
      Reference ID: ${booking.id}
    </p>
  </div>
</body>
</html>`;

  return send(booking.email, "Payment received — your session is confirmed!", html);
}

export function sendAdminNotification(type: "booking" | "contact", data: Record<string, string | undefined>): Promise<void> {
  let subject: string;
  let bodyHtml: string;

  if (type === "booking") {
    subject = "New booking received";
    bodyHtml = `
<h1 style="font-family: Georgia, serif; color: #1f211c;">New Booking</h1>
<table style="width: 100%; font-size: 14px;">
  ${Object.entries(data).map(([k, v]) => `<tr><td style="padding: 4px 0; color: #60645a; text-transform: capitalize;">${k}</td><td style="padding: 4px 0; text-align: right;">${v || "—"}</td></tr>`).join("")}
</table>`;
  } else {
    subject = "New contact form submission";
    bodyHtml = `
<h1 style="font-family: Georgia, serif; color: #1f211c;">Contact Form Submission</h1>
<table style="width: 100%; font-size: 14px;">
  ${Object.entries(data).map(([k, v]) => `<tr><td style="padding: 4px 0; color: #60645a; text-transform: capitalize;">${k}</td><td style="padding: 4px 0; text-align: right;">${v || "—"}</td></tr>`).join("")}
</table>`;
  }

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: Arial, sans-serif; background: #fbfaf5; padding: 32px;">
  <div style="max-width: 520px; margin: 0 auto; background: #ffffff; border-radius: 16px; padding: 32px; border: 1px solid #ded6c8;">
    ${bodyHtml}
  </div>
</body>
</html>`;

  return send(adminEmail, subject, html);
}
