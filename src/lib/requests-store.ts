import fs from "fs";
import path from "path";

export interface StoredRequest {
  ref_id: string;
  category: "conciergerie" | "facility_management" | "evenementiel" | "consulting" | "sur_mesure";
  description: string;
  urgency: "standard" | "urgent" | "planned";
  location: "cotonou" | "calavi" | "portonovo" | "parakou" | "autre_benin" | "diaspora";
  client_name: string;
  client_phone: string;
  client_email?: string | null;
  preferred_contact: "whatsapp" | "phone" | "email";
  status: "pending" | "in_progress" | "completed" | "cancelled";
  created_at: string;
  admin_notes?: string;
}

// In-memory fallback
let inMemoryStore: StoredRequest[] = [
  {
    ref_id: "BAMS-2026-1042",
    category: "facility_management",
    description: "Maintenance complète de 4 climatiseurs, vérification du groupe électrogène et nettoyage du réservoir d'eau pour villa résidentielle.",
    urgency: "urgent",
    location: "cotonou",
    client_name: "Jean-Luc H.",
    client_phone: "+229 97 12 34 56",
    client_email: "jeanluc.h@example.com",
    preferred_contact: "whatsapp",
    status: "in_progress",
    created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    admin_notes: "Technicien électricien dépêché sur place pour diagnostic.",
  },
  {
    ref_id: "BAMS-2026-1038",
    category: "conciergerie",
    description: "Besoin d'un relais de confiance pour retrait de documents notariés à Cotonou et expédition sécurisée vers la France.",
    urgency: "standard",
    location: "diaspora",
    client_name: "Aminata D.",
    client_phone: "+33 6 12 34 56 78",
    client_email: "aminata.diaspora@gmail.com",
    preferred_contact: "whatsapp",
    status: "pending",
    created_at: new Date(Date.now() - 3600000 * 6).toISOString(),
    admin_notes: "Dossier en cours de vérification avec l'étude notariale.",
  },
  {
    ref_id: "BAMS-2026-1025",
    category: "facility_management",
    description: "Gestion d'immeuble R+2 locatif à Calavi : suivi des loyers, interventions plomberie et surveillance parties communes.",
    urgency: "planned",
    location: "calavi",
    client_name: "Marc S.",
    client_phone: "+229 95 88 77 66",
    client_email: "marc.sossou@gmail.com",
    preferred_contact: "phone",
    status: "pending",
    created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
  {
    ref_id: "BAMS-2026-1011",
    category: "evenementiel",
    description: "Organisation de la soirée annuelle d'entreprise (120 convives) : cocktail dînatoire, sonorisation, podium et régie générale.",
    urgency: "standard",
    location: "cotonou",
    client_name: "Cabinet B. & Associés",
    client_phone: "+229 96 44 33 22",
    client_email: "contact@cabinet-b.bj",
    preferred_contact: "whatsapp",
    status: "completed",
    created_at: new Date(Date.now() - 3600000 * 48).toISOString(),
    admin_notes: "Événement clôturé avec succès.",
  },
];

const DATA_FILE_PATH = path.join(process.cwd(), "src", "data", "requests.json");

function ensureDirectoryExistence(filePath: string) {
  const dirname = path.dirname(filePath);
  if (!fs.existsSync(dirname)) {
    try {
      fs.mkdirSync(dirname, { recursive: true });
    } catch (e) {
      console.warn("Could not create data dir, using memory store:", e);
    }
  }
}

export function getStoredRequests(): StoredRequest[] {
  try {
    if (fs.existsSync(DATA_FILE_PATH)) {
      const data = fs.readFileSync(DATA_FILE_PATH, "utf-8");
      return JSON.parse(data);
    } else {
      ensureDirectoryExistence(DATA_FILE_PATH);
      fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(inMemoryStore, null, 2), "utf-8");
      return inMemoryStore;
    }
  } catch (err) {
    console.warn("Error reading requests file, using inMemoryStore:", err);
    return inMemoryStore;
  }
}

export function saveStoredRequests(requests: StoredRequest[]): boolean {
  inMemoryStore = requests;
  try {
    ensureDirectoryExistence(DATA_FILE_PATH);
    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(requests, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.warn("Error saving requests file, saved in memory only:", err);
    return true;
  }
}

export function addStoredRequest(req: StoredRequest): StoredRequest {
  const current = getStoredRequests();
  // Check if exists
  const exists = current.find((r) => r.ref_id === req.ref_id);
  if (!exists) {
    current.unshift(req);
    saveStoredRequests(current);
  }
  return req;
}

export function updateStoredRequestStatus(ref_id: string, status: StoredRequest["status"], notes?: string): boolean {
  const current = getStoredRequests();
  const index = current.findIndex((r) => r.ref_id === ref_id);
  if (index !== -1) {
    current[index].status = status;
    if (notes !== undefined) {
      current[index].admin_notes = notes;
    }
    saveStoredRequests(current);
    return true;
  }
  return false;
}
