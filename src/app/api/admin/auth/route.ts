import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  isAuthConfigured,
  safeEqual,
  verifySessionToken,
} from "@/lib/admin-session";
import { getClientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

/** Vérifie la session en cours (utilisé par la page /admin au chargement). */
export async function GET() {
  const store = await cookies();
  const session = await verifySessionToken(store.get(SESSION_COOKIE)?.value);
  if (!session) return NextResponse.json({ authenticated: false }, { status: 401 });
  return NextResponse.json({ authenticated: true, email: session.email });
}

export async function POST(req: Request) {
  if (!isAuthConfigured()) {
    console.error("[ADMIN AUTH] ADMIN_EMAIL, ADMIN_PASSWORD ou ADMIN_SESSION_SECRET (32+ car.) manquant");
    return NextResponse.json({ error: "L'espace administrateur n'est pas configuré." }, { status: 503 });
  }

  // 5 tentatives par IP toutes les 15 minutes
  if (!rateLimit(`admin-login:${getClientIp(req)}`, 5, 15 * 60 * 1000)) {
    return NextResponse.json({ error: "Trop de tentatives. Réessayez dans 15 minutes." }, { status: 429 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const email = String(body?.email ?? "").trim().toLowerCase();
    const password = String(body?.password ?? "");

    const emailOk = await safeEqual(email, process.env.ADMIN_EMAIL!.trim().toLowerCase());
    const passOk = await safeEqual(password, process.env.ADMIN_PASSWORD!);

    if (!emailOk || !passOk) {
      return NextResponse.json({ error: "Identifiants administrateur incorrects" }, { status: 401 });
    }

    const token = await createSessionToken(email);
    if (!token) return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });

    const store = await cookies();
    store.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: SESSION_MAX_AGE,
      path: "/",
    });

    return NextResponse.json({ success: true, email });
  } catch (err) {
    console.error("Admin Auth Error:", err);
    return NextResponse.json({ error: "Erreur serveur lors de la connexion" }, { status: 500 });
  }
}

export async function DELETE() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  return NextResponse.json({ success: true });
}
