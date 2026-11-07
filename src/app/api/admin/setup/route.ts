import { NextResponse } from "next/server";
import {
  DEFAULT_ADMIN_SECRET,
  getTOTPAuthUri,
  generateTOTP,
} from "@/lib/totp";

export async function GET() {
  const account = "admin@southdv.studio";
  const issuer = "southdv.studio";
  const uri = getTOTPAuthUri(account, issuer, DEFAULT_ADMIN_SECRET);
  const currentOtp = generateTOTP(DEFAULT_ADMIN_SECRET);
  const remainingSeconds = 30 - (Math.floor(Date.now() / 1000) % 30);

  return NextResponse.json({
    account,
    issuer,
    secret: DEFAULT_ADMIN_SECRET,
    uri,
    currentOtpPreview: currentOtp,
    remainingSeconds,
  });
}
