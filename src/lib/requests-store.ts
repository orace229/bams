import { 
  BAMSRequestRecord, 
  getAllRequests as dbGetAllRequests, 
  insertRequest as dbInsertRequest, 
  updateRequestStatus as dbUpdateRequestStatus,
  getRequestByRef as dbGetRequestByRef
} from "./db";

export type StoredRequest = BAMSRequestRecord;

/**
 * Get all real requests from the SQL database (0 fake data)
 */
export function getStoredRequests(): StoredRequest[] {
  return dbGetAllRequests();
}

/**
 * Add a real request into the SQL database
 */
export function addStoredRequest(req: Omit<StoredRequest, "id" | "updated_at">): StoredRequest {
  return dbInsertRequest(req);
}

/**
 * Update request status in SQL database
 */
export function updateStoredRequestStatus(
  ref_id: string,
  status: StoredRequest["status"],
  notes?: string
): boolean {
  return dbUpdateRequestStatus(ref_id, status, notes);
}

/**
 * Find single request by reference
 */
export function getStoredRequestByRef(ref_id: string): StoredRequest | null {
  return dbGetRequestByRef(ref_id);
}
