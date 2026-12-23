import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  website?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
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

    return NextResponse.json({
      ok: true,
      message:
        "Thank you! Your consultation request has been received. Our team will respond promptly.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
