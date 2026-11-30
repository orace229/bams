import path from "path";
import fs from "fs";

// TypeScript declarations for Node.js built-in SQLite
// @ts-ignore
import { DatabaseSync } from "node:sqlite";

type DatabaseSyncType = {
  exec(sql: string): void;
  prepare(sql: string): {
    all(...params: any[]): any[];
    get(...params: any[]): any;
    run(...params: any[]): { changes: number; lastInsertRowid: number };
  };
};

export interface BAMSRequestRecord {
  id?: number;
  ref_id: string;
  category: "conciergerie" | "facility_management" | "evenementiel" | "consulting" | "sur_mesure";
  service_type?: string | null;
  description: string;
  urgency: "standard" | "urgent" | "planned";
  location: "cotonou" | "calavi" | "portonovo" | "parakou" | "autre_benin" | "diaspora";
  client_name: string;
  client_phone: string;
  client_email?: string | null;
  preferred_contact: "whatsapp" | "phone" | "email";
  status: "pending" | "in_progress" | "completed" | "cancelled";
  admin_notes?: string | null;
  created_at: string;
  updated_at: string;
}

const DB_DIR = path.join(process.cwd(), "src", "data");
const DB_PATH = path.join(DB_DIR, "bams.db");

let dbInstance: any = null;

export function getDatabase(): any {
  if (!dbInstance) {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }

    dbInstance = new DatabaseSync(DB_PATH);

    // Enable WAL mode for high concurrency & performance
    dbInstance.exec("PRAGMA journal_mode = WAL;");
    dbInstance.exec("PRAGMA foreign_keys = ON;");

    // Initialize clean production schema with zero fake data
    dbInstance.exec(`
      CREATE TABLE IF NOT EXISTS requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ref_id TEXT UNIQUE NOT NULL,
        category TEXT NOT NULL,
        service_type TEXT,
        description TEXT NOT NULL,
        urgency TEXT NOT NULL,
        location TEXT NOT NULL,
        client_name TEXT NOT NULL,
        client_phone TEXT NOT NULL,
        client_email TEXT,
        preferred_contact TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'pending',
        admin_notes TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_requests_ref ON requests(ref_id);
      CREATE INDEX IF NOT EXISTS idx_requests_status ON requests(status);
      CREATE INDEX IF NOT EXISTS idx_requests_created ON requests(created_at);
    `);
  }

  return dbInstance;
}

/**
 * Returns all real requests ordered by creation date descending
 */
export function getAllRequests(): BAMSRequestRecord[] {
  try {
    const db = getDatabase();
    const stmt = db.prepare("SELECT * FROM requests ORDER BY created_at DESC");
    return stmt.all() as unknown as BAMSRequestRecord[];
  } catch (err) {
    console.error("[DB ERROR] Error fetching requests:", err);
    return [];
  }
}

/**
 * Find a single request by its unique reference ID (e.g. BAMS-2026-XXXX)
 */
export function getRequestByRef(ref_id: string): BAMSRequestRecord | null {
  try {
    const db = getDatabase();
    const stmt = db.prepare("SELECT * FROM requests WHERE ref_id = ?");
    const result = stmt.get(ref_id);
    return (result as unknown as BAMSRequestRecord) || null;
  } catch (err) {
    console.error("[DB ERROR] Error fetching request by ref:", err);
    return null;
  }
}

/**
 * Insert a real new request into the database
 */
export function insertRequest(req: Omit<BAMSRequestRecord, "id" | "updated_at">): BAMSRequestRecord {
  const db = getDatabase();
  const now = new Date().toISOString();

  const stmt = db.prepare(`
    INSERT INTO requests (
      ref_id, category, service_type, description, urgency, location,
      client_name, client_phone, client_email, preferred_contact,
      status, admin_notes, created_at, updated_at
    ) VALUES (
      ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?,
      ?, ?, ?, ?
    )
  `);

  stmt.run(
    req.ref_id,
    req.category,
    req.service_type || null,
    req.description,
    req.urgency,
    req.location,
    req.client_name,
    req.client_phone,
    req.client_email || null,
    req.preferred_contact,
    req.status || "pending",
    req.admin_notes || null,
    req.created_at || now,
    now
  );

  return {
    ...req,
    updated_at: now,
  };
}

/**
 * Update request status or admin notes
 */
export function updateRequestStatus(
  ref_id: string,
  status: BAMSRequestRecord["status"],
  notes?: string
): boolean {
  try {
    const db = getDatabase();
    const now = new Date().toISOString();

    if (notes !== undefined) {
      const stmt = db.prepare(`
        UPDATE requests 
        SET status = ?, admin_notes = ?, updated_at = ?
        WHERE ref_id = ?
      `);
      stmt.run(status, notes, now, ref_id);
    } else {
      const stmt = db.prepare(`
        UPDATE requests 
        SET status = ?, updated_at = ?
        WHERE ref_id = ?
      `);
      stmt.run(status, now, ref_id);
    }

    return true;
  } catch (err) {
    console.error("[DB ERROR] Error updating request:", err);
    return false;
  }
}

/**
 * Delete a request by reference
 */
export function deleteRequest(ref_id: string): boolean {
  try {
    const db = getDatabase();
    const stmt = db.prepare("DELETE FROM requests WHERE ref_id = ?");
    stmt.run(ref_id);
    return true;
  } catch (err) {
    console.error("[DB ERROR] Error deleting request:", err);
    return false;
  }
}
