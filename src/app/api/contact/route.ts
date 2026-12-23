import { NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  website?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const website = (body.website ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!name) {
      return NextResponse.json(
        { ok: false, message: "Please provide your name." },
        { status: 400 }
      );
    }

    if (!EMAIL_PATTERN.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid e-mail address." },
        { status: 400 }
      );
    }

    if (!message) {
      return NextResponse.json(
        { ok: false, message: "Please enter your project message or query." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY is not configured.");
      return NextResponse.json(
        {
          ok: false,
          message:
            "Email service is not configured yet. Please email info@dpintegratedventures.com or call +234 803 487 4768 directly.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      "DP Integrated Ventures <onboarding@resend.dev>";
    const toEmail =
      process.env.CONTACT_TO_EMAIL || "info@dpintegratedventures.com";

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || "Not provided");
    const safeWebsite = escapeHtml(website || "Not provided");
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `New Inquiry from ${name} — DP Integrated Ventures`,
      text: [
        `New Consultation / Quote Inquiry`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Website: ${website || "Not provided"}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #cfe6d8; border-radius: 12px; overflow: hidden;">
          <div style="background-color: #0b261b; color: #ffffff; padding: 20px 24px;">
            <p style="margin: 0 0 4px; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #96d164; font-weight: bold;">
              DP Integrated Ventures
            </p>
            <h1 style="margin: 0; font-size: 20px;">New Consultation / Quote Inquiry</h1>
          </div>
          <div style="padding: 24px; background-color: #ffffff; color: #0d1f16;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #0f6e3d; width: 110px;">Name:</td>
                <td style="padding: 8px 0;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #0f6e3d;">Email:</td>
                <td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #0f6e3d;">${safeEmail}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #0f6e3d;">Phone:</td>
                <td style="padding: 8px 0;">${safePhone}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #0f6e3d;">Website:</td>
                <td style="padding: 8px 0;">${safeWebsite}</td>
              </tr>
            </table>
            <hr style="border: 0; border-top: 1px solid #e7f3ec; margin: 16px 0;" />
            <p style="margin: 0 0 8px; font-size: 13px; font-weight: bold; color: #0f6e3d; text-transform: uppercase;">Message</p>
            <p style="margin: 0; font-size: 14px; line-height: 1.6;">${safeMessage}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        {
          ok: false,
          message:
            "Unable to send your message right now. Please email info@dpintegratedventures.com or call +234 803 487 4768 directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you! Your consultation request has been sent. Our team will respond promptly.",
    });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
