import { NextResponse } from "next/server";
import { getRequestByRef } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const ref = searchParams.get("ref");

    if (!ref) {
      return NextResponse.json({ error: "Référence requise" }, { status: 400 });
    }

    const record = getRequestByRef(ref.trim().toUpperCase());

    if (!record) {
      return NextResponse.json(
        { found: false, message: "Aucun dossier trouvé pour cette référence." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      found: true,
      request: {
        ref_id: record.ref_id,
        category: record.category,
        status: record.status,
        urgency: record.urgency,
        location: record.location,
        created_at: record.created_at,
        admin_notes: record.admin_notes || null,
      },
    });
  } catch (err) {
    console.error("Tracking API Error:", err);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
