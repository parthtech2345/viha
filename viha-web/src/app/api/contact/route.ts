import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, company, phone, email, product, message } = await req.json();

    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const toEmail = process.env.CONTACT_EMAIL || "vihapack14@gmail.com";

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Please set SMTP_USER and SMTP_PASS in .env.local.",
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Viha Enterprises Website" <${smtpUser}>`,
      to: toEmail,
      replyTo: email,
      subject: `New Inquiry${product ? ` (${product})` : ""} from ${name}`,
      text: [
        `Name: ${name}`,
        `Company: ${company || "N/A"}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Product: ${product || "N/A"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    await transporter.sendMail({
      from: `"Viha Enterprises" <${smtpUser}>`,
      to: email,
      subject: "Thank you for contacting Viha Enterprises",
      text: [
        `Dear ${name},`,
        "",
        `Thank you for reaching out to Viha Enterprises${product ? ` regarding ${product}` : ""}.`,
        "We have received your inquiry and our team will get back to you within 24 business hours.",
        "",
        "For urgent assistance, you can reach us at +91 99740 15469 / +91 93270 59590.",
        "",
        "Best regards,",
        "Viha Enterprises",
        "GIDC, Vapi, Gujarat",
      ].join("\n"),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Failed to send inquiry. Please try again later." },
      { status: 500 }
    );
  }
}
