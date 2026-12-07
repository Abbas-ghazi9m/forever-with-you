import { createHmac, timingSafeEqual } from "crypto";

const COOKIE_NAME = "chubby_session";
const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000;

function getSecret() {
  const secret = process.env.SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET is missing or too short.");
  }

  return secret;
}

function sign(value: string) {
  return createHmac("sha256", getSecret())
    .update(value)
    .digest("hex");
}

export function verifyPassword(password: string) {
  const expected = process.env.SITE_PASSWORD;

  if (!expected) {
    throw new Error("SITE_PASSWORD is missing.");
  }

  const inputBuffer = Buffer.from(password);
  const expectedBuffer = Buffer.from(expected);

  return (
    inputBuffer.length === expectedBuffer.length &&
    timingSafeEqual(inputBuffer, expectedBuffer)
  );
}

export function createSession() {
  const timestamp = Date.now().toString();
  const signature = sign(timestamp);

  return `${timestamp}.${signature}`;
}

export function verifySession(token: string | undefined) {
  if (!token) return false;

  const [timestamp, signature] = token.split(".");

  if (!timestamp || !signature) return false;
  if (!/^\d+$/.test(timestamp)) return false;

  const issuedAt = Number(timestamp);
  const age = Date.now() - issuedAt;

  if (
    !Number.isFinite(issuedAt) ||
    age < 0 ||
    age > SESSION_DURATION
  ) {
    return false;
  }

  const expectedSignature = sign(timestamp);

  const actual = Buffer.from(signature);
  const expected = Buffer.from(expectedSignature);

  return (
    actual.length === expected.length &&
    timingSafeEqual(actual, expected)
  );
}

export { COOKIE_NAME, SESSION_DURATION };