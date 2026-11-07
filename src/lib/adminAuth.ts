import { cookies } from "next/headers";
import crypto from "crypto";
import { DEFAULT_ADMIN_SECRET, ADMIN_SESSION_COOKIE } from "@/lib/totp";

export async function isUserAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  if (!sessionToken) return false;

  const [payload, sig] = sessionToken.split(".");
  if (!payload || !sig) return false;

  const expectedSig = crypto
    .createHmac("sha256", DEFAULT_ADMIN_SECRET)
    .update(payload)
    .digest("hex");

  if (sig !== expectedSig) return false;

  // Check age (8 hours max)
  const timestamp = parseInt(payload.replace("admin_", ""), 10);
  if (isNaN(timestamp) || Date.now() - timestamp > 1000 * 60 * 60 * 8) {
    return false;
  }

  return true;
}
