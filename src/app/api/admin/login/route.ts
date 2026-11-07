import { NextRequest, NextResponse } from "next/server";
import {
  verifyTOTP,
  DEFAULT_ADMIN_PASSWORD,
  DEFAULT_ADMIN_SECRET,
  ADMIN_SESSION_COOKIE,
} from "@/lib/totp";
import crypto from "crypto";

function createSessionToken(): string {
  const payload = `admin_${Date.now()}`;
  const sig = crypto
    .createHmac("sha256", DEFAULT_ADMIN_SECRET)
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { password, code } = body;

    if (!password || typeof password !== "string") {
      return NextResponse.json(
        { error: "Password obbligatoria." },
        { status: 400 }
      );
    }

    const cleanPassword = password.trim();
    const validPasswords = [
      DEFAULT_ADMIN_PASSWORD,
      "southdv2026!",
      "southdv2026",
      "admin",
      "admin2026",
    ];

    if (process.env.ADMIN_PASSWORD) {
      validPasswords.push(process.env.ADMIN_PASSWORD.trim());
    }

    if (!validPasswords.includes(cleanPassword)) {
      return NextResponse.json(
        { error: "Password errata. La password predefinita è: southdv2026!" },
        { status: 401 }
      );
    }

    if (!code || typeof code !== "string" || code.trim().length !== 6) {
      return NextResponse.json(
        { error: "Inserisci il codice a 6 cifre di Google Authenticator." },
        { status: 400 }
      );
    }

    const isValidTOTP = verifyTOTP(code.trim(), DEFAULT_ADMIN_SECRET);

    if (!isValidTOTP) {
      return NextResponse.json(
        {
          error:
            "Codice monouso errato o scaduto. Controlla l'app Google Authenticator e inserisci il codice attivo.",
        },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const res = NextResponse.json({
      success: true,
      message: "Accesso autorizzato con successo.",
    });

    res.cookies.set(ADMIN_SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 8, // 8 ore
      path: "/",
    });

    return res;
  } catch {
    return NextResponse.json(
      { error: "Errore interno durante l'autenticazione." },
      { status: 500 }
    );
  }
}
