import { NextResponse } from "next/server";
import { listRequests, updateRequest } from "@/lib/requests-store";
import { requireAdmin } from "@/lib/require-admin";
import { REQUEST_STATUSES, type RequestStatus } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireAdmin();
  if (auth instanceof NextResponse) return auth;

  try {
    const requests = await listRequests();
    return NextResponse.json({ success: true, requests, count: requests.length });
  } catch (err) {
    console.error("Admin Requests GET Error:", err);
    return NextResponse.json({ error: "Erreur récupération des demandes" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const auth = await requireAdmin();
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await req.json().catch(() => ({}));
    const ref_id = typeof body.ref_id === "string" ? body.ref_id.trim() : "";
    const patch: { status?: RequestStatus; admin_notes?: string } = {};

    if (body.status !== undefined) {
      if (!REQUEST_STATUSES.includes(body.status)) {
        return NextResponse.json({ error: "Statut invalide" }, { status: 400 });
      }
      patch.status = body.status;
    }
    if (body.notes !== undefined) {
      if (typeof body.notes !== "string" || body.notes.length > 5000) {
        return NextResponse.json({ error: "Notes invalides (5000 caractères max)" }, { status: 400 });
      }
      patch.admin_notes = body.notes;
    }
    if (!ref_id || Object.keys(patch).length === 0) {
      return NextResponse.json({ error: "ref_id et status ou notes requis" }, { status: 400 });
    }

    const updated = await updateRequest(ref_id, patch);
    if (!updated) return NextResponse.json({ error: "Demande non trouvée" }, { status: 404 });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Admin Requests PATCH Error:", err);
    return NextResponse.json({ error: "Erreur mise à jour de la demande" }, { status: 500 });
  }
}
