import { NextResponse } from "next/server";
import { findForTracking } from "@/lib/requests-store";
import { getClientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NOT_FOUND = "Aucun dossier ne correspond à cette référence et ce numéro de téléphone.";

export async function POST(req: Request) {
  if (!rateLimit(`tracking:${getClientIp(req)}`, 10, 15 * 60 * 1000)) {
    return NextResponse.json({ error: "Trop de tentatives. Réessayez dans quelques minutes." }, { status: 429 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const ref = String(body?.ref ?? "").trim().toUpperCase();
    const phone = String(body?.phone ?? "").trim();

    if (!ref || !phone) {
      return NextResponse.json({ error: "Référence et téléphone requis" }, { status: 400 });
    }

    const record = await findForTracking(ref, phone);
    if (!record) return NextResponse.json({ found: false, message: NOT_FOUND }, { status: 404 });

    // Volontairement sans notes internes ni coordonnées
    return NextResponse.json({ found: true, request: record });
  } catch (err) {
    console.error("Tracking API Error:", err);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
