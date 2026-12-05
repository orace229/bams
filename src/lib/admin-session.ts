// Session administrateur : jeton signé HMAC-SHA256 (Web Crypto, compatible middleware).
export const SESSION_COOKIE = "bams_admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 12; // 12 h

const enc = new TextEncoder();

function getSecret(): string | null {
  const s = process.env.ADMIN_SESSION_SECRET;
  return s && s.length >= 32 ? s : null;
}

function toB64Url(bytes: ArrayBuffer | Uint8Array): string {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let bin = "";
  for (const b of arr) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromB64Url(s: string): string {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (s.length % 4)) % 4);
  return atob(b64);
}

async function hmac(data: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return toB64Url(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Comparaison en temps constant (via HMAC des deux valeurs, donc longueur indépendante). */
export async function safeEqual(a: string, b: string): Promise<boolean> {
  const secret = getSecret();
  if (!secret) return false;
  return constantTimeEqual(await hmac(a, secret), await hmac(b, secret));
}

export function isAuthConfigured(): boolean {
  return !!(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD && getSecret());
}

export async function createSessionToken(email: string): Promise<string | null> {
  const secret = getSecret();
  if (!secret) return null;
  const payload = toB64Url(enc.encode(JSON.stringify({ e: email, exp: Date.now() + SESSION_MAX_AGE * 1000 })));
  return `${payload}.${await hmac(payload, secret)}`;
}

export async function verifySessionToken(token?: string | null): Promise<{ email: string } | null> {
  const secret = getSecret();
  if (!secret || !token) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  if (!constantTimeEqual(await hmac(payload, secret), sig)) return null;
  try {
    const { e, exp } = JSON.parse(fromB64Url(payload));
    if (typeof e !== "string" || typeof exp !== "number" || exp < Date.now()) return null;
    return { email: e };
  } catch {
    return null;
  }
}
