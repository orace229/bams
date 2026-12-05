import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/admin-session";

// Protège toute l'API admin (sauf /api/admin/auth qui gère sa propre logique).
export async function middleware(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith("/api/admin/auth")) return NextResponse.next();

  const session = await verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value);
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  return NextResponse.next();
}

export const config = { matcher: ["/api/admin/:path*"] };
