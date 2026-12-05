export type OfferCategory =
  | 'consulting'
  | 'facility_management'
  | 'conciergerie'
  | 'evenementiel'
  | 'sur_mesure';

export type UrgencyLevel = 'standard' | 'urgent' | 'planned';

export type BeninLocation =
  | 'cotonou'
  | 'calavi'
  | 'portonovo'
  | 'parakou'
  | 'autre_benin'
  | 'diaspora';

export type RequestStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export const REQUEST_STATUSES: RequestStatus[] = ['pending', 'in_progress', 'completed', 'cancelled'];

/** Une demande telle qu'enregistrée en base (table bams_intakes). */
export interface StoredRequest {
  id?: string;
  ref_id: string;
  category: OfferCategory;
  service_type?: string | null;
  description: string;
  urgency: UrgencyLevel;
  location: BeninLocation;
  client_name: string;
  client_phone: string;
  client_email?: string | null;
  preferred_contact: 'whatsapp' | 'phone' | 'email';
  status: RequestStatus;
  admin_notes?: string | null;
  created_at: string;
  updated_at?: string;
}

export interface OfferDetail {
  id: OfferCategory;
  title: string;
  subtitle: string;
  iconName: string;
  badge: string;
  color: string;
  subServices: {
    title: string;
    description: string;
    features: string[];
  }[];
}
