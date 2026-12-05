import { NextResponse } from "next/server";
import { intakeSchema } from "@/lib/validations/intake-schema";
import { createRequest } from "@/lib/requests-store";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { BAMS_INFO } from "@/lib/constants";

export const runtime = "nodejs";

async function notifyTeam(payload: Record<string, string | null>, text: string): Promise<boolean> {
  const url = process.env.INTERNAL_TEAM_WEBHOOK_URL;
  if (!url || url.includes("your-webhook") || url.includes("placeholder")) return false;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "new_intake_request", ...payload, text, content: text }),
      signal: AbortSignal.timeout(5000),
    });
    return res.ok;
  } catch (err) {
    console.error("[BAMS NOTIFICATION ERROR]", err);
    return false;
  }
}

export async function POST(req: Request) {
  // 5 demandes par IP toutes les 10 minutes
  if (!rateLimit(`intake:${getClientIp(req)}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Trop de demandes envoyées. Réessayez dans quelques minutes ou appelez-nous directement." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }

  // Champ piège rempli = robot : on fait semblant d'accepter, sans rien enregistrer
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ success: true, ref_id: "BAMS-0000-000000" });
  }

  const parsed = intakeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Certaines informations sont invalides.", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { website: _hp, client_email, service_type, ...rest } = parsed.data;
  const record = { ...rest, client_email: client_email || null, service_type: service_type || null };

  let ref_id: string | null = null;
  try {
    ref_id = await createRequest(record);
  } catch (err) {
    console.error("[INTAKE DB ERROR]", err);
  }

  const alertMessage = `🚨 *NOUVELLE DEMANDE — CALL CENTER BAMS*

📋 *RÉFÉRENCE :* ${ref_id ?? "NON ENREGISTRÉE (erreur base de données)"}
👤 *Demandeur :* ${record.client_name}
📞 *Téléphone :* ${record.client_phone}
✉️ *Email :* ${record.client_email || "Non renseigné"}
📍 *Zone :* ${record.location}
🏷️ *Offre :* ${record.category}
⚡ *Urgence :* ${record.urgency}
💬 *Canal préféré :* ${record.preferred_contact}

📝 *Besoin :*
${record.description}

⏱️ Retour client sous 30 minutes max.`;

  const notified = await notifyTeam(
    {
      ref_id,
      client_name: record.client_name,
      client_phone: record.client_phone,
      client_email: record.client_email,
      category: record.category,
      urgency: record.urgency,
      location: record.location,
      preferred_contact: record.preferred_contact,
      description: record.description,
      timestamp: new Date().toISOString(),
    },
    alertMessage
  );

  // Base indisponible : si l'équipe a quand même été alertée, la demande n'est pas perdue
  if (!ref_id) {
    if (notified) {
      return NextResponse.json({ success: true, ref_id: null, degraded: true });
    }
    return NextResponse.json(
      {
        error: `Votre demande n'a pas pu être enregistrée. Contactez-nous directement au ${BAMS_INFO.phoneDisplay} (WhatsApp ou appel).`,
      },
      { status: 503 }
    );
  }

  return NextResponse.json({ success: true, ref_id });
}
