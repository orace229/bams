-- ============================================================
-- SCHÉMA SUPABASE (PostgreSQL) — BAMS
-- À exécuter dans Supabase > SQL Editor > New query > Run
-- ============================================================

-- 1. Demandes clients
CREATE TABLE IF NOT EXISTS public.bams_intakes (
  id                 UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  ref_id             VARCHAR(30) UNIQUE NOT NULL,
  category           VARCHAR(30) NOT NULL
                     CHECK (category IN ('consulting','facility_management','conciergerie','evenementiel','sur_mesure')),
  service_type       VARCHAR(100),
  description        TEXT NOT NULL,
  urgency            VARCHAR(20) NOT NULL CHECK (urgency IN ('standard','urgent','planned')),
  location           VARCHAR(30) NOT NULL
                     CHECK (location IN ('cotonou','calavi','portonovo','parakou','autre_benin','diaspora')),
  client_name        VARCHAR(150) NOT NULL,
  client_phone       VARCHAR(30) NOT NULL,
  client_email       VARCHAR(150),
  preferred_contact  VARCHAR(20) NOT NULL DEFAULT 'whatsapp'
                     CHECK (preferred_contact IN ('whatsapp','phone','email')),
  status             VARCHAR(20) NOT NULL DEFAULT 'pending'
                     CHECK (status IN ('pending','in_progress','completed','cancelled')),
  admin_notes        TEXT,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Prestataires partenaires (réservé à un usage futur)
CREATE TABLE IF NOT EXISTS public.bams_partners (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name     VARCHAR(150) NOT NULL,
  company_name  VARCHAR(150),
  specialty     VARCHAR(100) NOT NULL,
  phone         VARCHAR(30) NOT NULL,
  email         VARCHAR(150),
  location      VARCHAR(50) NOT NULL,
  rating        DECIMAL(3,2) DEFAULT 5.00,
  is_active     BOOLEAN DEFAULT true,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Mise à jour automatique de updated_at
CREATE OR REPLACE FUNCTION public.bams_touch_updated_at() RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_bams_intakes_updated ON public.bams_intakes;
CREATE TRIGGER trg_bams_intakes_updated
  BEFORE UPDATE ON public.bams_intakes
  FOR EACH ROW EXECUTE FUNCTION public.bams_touch_updated_at();

-- 4. Sécurité : RLS activé et AUCUNE politique publique.
--    Le navigateur (clé anon) n'a donc aucun accès aux tables.
--    Seules les routes serveur du site, avec la clé service_role, lisent et écrivent.
ALTER TABLE public.bams_intakes  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bams_partners ENABLE ROW LEVEL SECURITY;

-- 5. Index
CREATE INDEX IF NOT EXISTS idx_bams_intakes_status  ON public.bams_intakes(status);
CREATE INDEX IF NOT EXISTS idx_bams_intakes_created ON public.bams_intakes(created_at DESC);
