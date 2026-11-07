import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE } from "@/lib/totp";

export async function POST() {
  const res = NextResponse.json({ success: true, message: "Disconnesso." });
  res.cookies.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    maxAge: 0,
    path: "/",
  });
  return res;
}
