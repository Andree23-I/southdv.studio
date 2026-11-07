import crypto from "crypto";

// RFC 3548 Base32 alphabet
const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

/**
 * Decodes a base32 string into a Buffer.
 */
export function base32ToBuffer(base32: string): Buffer {
  const cleaned = base32.toUpperCase().replace(/=+$/, "").replace(/[\s-]/g, "");
  let bits = 0;
  let value = 0;
  const bytes: number[] = [];

  for (let i = 0; i < cleaned.length; i++) {
    const idx = BASE32_ALPHABET.indexOf(cleaned[i]);
    if (idx === -1) continue;

    value = (value << 5) | idx;
    bits += 5;

    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }

  return Buffer.from(bytes);
}

/**
 * Encodes a buffer into a base32 string.
 */
export function bufferToBase32(buffer: Buffer): string {
  let bits = 0;
  let value = 0;
  let output = "";

  for (let i = 0; i < buffer.length; i++) {
    value = (value << 8) | buffer[i];
    bits += 8;

    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }

  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }

  return output;
}

/**
 * Generates an RFC 6238 TOTP 6-digit code for a given timestamp and secret.
 */
export function generateTOTP(
  secret: string,
  timestamp: number = Date.now(),
  timeStepSeconds: number = 30
): string {
  const key = base32ToBuffer(secret);
  const counter = Math.floor(timestamp / 1000 / timeStepSeconds);

  const counterBuffer = Buffer.alloc(8);
  counterBuffer.writeBigUInt64BE(BigInt(counter), 0);

  const hmac = crypto.createHmac("sha1", key).update(counterBuffer).digest();

  // Dynamic truncation
  const offset = hmac[hmac.length - 1] & 0x0f;
  const binary =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);

  const code = (binary % 1000000).toString().padStart(6, "0");
  return code;
}

/**
 * Verifies a 6-digit token against the secret with a tolerance window (+/- 1 step).
 */
export function verifyTOTP(
  token: string,
  secret: string,
  window: number = 1,
  timestamp: number = Date.now(),
  timeStepSeconds: number = 30
): boolean {
  const cleanToken = token.trim();
  if (cleanToken.length !== 6 || !/^\d{6}$/.test(cleanToken)) {
    return false;
  }

  for (let errorWindow = -window; errorWindow <= window; errorWindow++) {
    const checkTime = timestamp + errorWindow * timeStepSeconds * 1000;
    const expected = generateTOTP(secret, checkTime, timeStepSeconds);
    if (crypto.timingSafeEqual(Buffer.from(cleanToken), Buffer.from(expected))) {
      return true;
    }
  }

  return false;
}

/**
 * Generates the standard Google Authenticator URI for QR Code scanning.
 * Standard format: otpauth://totp/Issuer:account?secret=BASE32&issuer=Issuer
 */
export function getTOTPAuthUri(
  accountName: string,
  issuer: string,
  secret: string
): string {
  const cleanAccount = accountName.trim();
  const cleanIssuer = issuer.trim();
  return `otpauth://totp/${encodeURIComponent(cleanIssuer)}:${encodeURIComponent(
    cleanAccount
  )}?secret=${secret}&issuer=${encodeURIComponent(cleanIssuer)}`;
}

/**
 * Default server-side admin credentials & secret.
 * RFC 3548 Base32 strictly requires characters [A-Z] and [2-7] ONLY.
 * Numbers 0, 1, 8, 9 are strictly prohibited in Base32.
 */
export const DEFAULT_ADMIN_SECRET =
  process.env.ADMIN_TOTP_SECRET || "SOUTHDVSTUDIO234567KEYAUTH234567";
export const DEFAULT_ADMIN_PASSWORD =
  process.env.ADMIN_PASSWORD || "southdv2026!";
export const ADMIN_SESSION_COOKIE = "southdv_admin_session";
