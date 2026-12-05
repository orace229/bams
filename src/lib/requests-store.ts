import { randomInt } from "crypto";
import { getSupabaseAdmin } from "./supabase/server";
import { phoneKey } from "./utils";
import type { RequestStatus, StoredRequest } from "./types";

const TABLE = "bams_intakes";
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sans 0/O/1/I pour éviter les confusions à l'oral

/** Référence générée côté serveur : BAMS-2026-K7M3QX (32^6 combinaisons, non devinable). */
export function generateRefId(): string {
  let code = "";
  for (let i = 0; i < 6; i++) code += ALPHABET[randomInt(ALPHABET.length)];
  return `BAMS-${new Date().getFullYear()}-${code}`;
}

export type NewRequest = Omit<StoredRequest, "id" | "ref_id" | "status" | "created_at" | "updated_at" | "admin_notes">;

/** Insère la demande et retourne la référence attribuée (réessaie si collision). */
export async function createRequest(data: NewRequest): Promise<string> {
  const db = getSupabaseAdmin();
  for (let attempt = 0; attempt < 5; attempt++) {
    const ref_id = generateRefId();
    const { error } = await db.from(TABLE).insert({ ...data, ref_id, status: "pending" });
    if (!error) return ref_id;
    if (error.code !== "23505") throw error; // autre chose qu'une collision de référence
  }
  throw new Error("Impossible de générer une référence unique");
}

export async function listRequests(): Promise<StoredRequest[]> {
  const { data, error } = await getSupabaseAdmin()
    .from(TABLE)
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1000);
  if (error) throw error;
  return (data ?? []) as StoredRequest[];
}

/** Met à jour statut et/ou notes. Retourne false si la référence n'existe pas. */
export async function updateRequest(
  ref_id: string,
  patch: { status?: RequestStatus; admin_notes?: string }
): Promise<boolean> {
  const { data, error } = await getSupabaseAdmin()
    .from(TABLE)
    .update(patch)
    .eq("ref_id", ref_id)
    .select("ref_id");
  if (error) throw error;
  return (data?.length ?? 0) > 0;
}

/** Suivi public : exige la référence ET le téléphone du dossier. N'expose pas les notes internes. */
export async function findForTracking(ref_id: string, phone: string) {
  const { data, error } = await getSupabaseAdmin()
    .from(TABLE)
    .select("ref_id, category, status, urgency, location, created_at, client_phone")
    .eq("ref_id", ref_id)
    .maybeSingle();
  if (error) throw error;
  if (!data || phoneKey(data.client_phone) !== phoneKey(phone) || phoneKey(phone).length < 8) return null;
  const { client_phone: _omit, ...publicData } = data;
  return publicData;
}
