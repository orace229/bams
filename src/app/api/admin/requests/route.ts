import { NextResponse } from "next/server";
import { getStoredRequests, updateStoredRequestStatus } from "@/lib/requests-store";

export async function GET() {
  try {
    const requests = getStoredRequests();
    return NextResponse.json({
      success: true,
      requests,
      count: requests.length,
    });
  } catch (err: any) {
    console.error("Admin Requests GET Error:", err);
    return NextResponse.json(
      { error: "Erreur récupération des demandes" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { ref_id, status, notes } = body;

    if (!ref_id || !status) {
      return NextResponse.json(
        { error: "ref_id et status requis" },
        { status: 400 }
      );
    }

    const updated = updateStoredRequestStatus(ref_id, status, notes);

    if (!updated) {
      return NextResponse.json(
        { error: "Demande non trouvée" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Statut de la demande ${ref_id} mis à jour : ${status}`,
    });
  } catch (err: any) {
    console.error("Admin Requests PATCH Error:", err);
    return NextResponse.json(
      { error: "Erreur mise à jour de la demande" },
      { status: 500 }
    );
  }
}
