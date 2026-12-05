import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "./admin-session";

/** Retourne la session admin, ou une réponse 401 à renvoyer telle quelle. */
export async function requireAdmin(): Promise<{ email: string } | NextResponse> {
  const store = await cookies();
  const session = await verifySessionToken(store.get(SESSION_COOKIE)?.value);
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  return session;
}
