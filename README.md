# 🇧🇯 BAMS — Bénin Assistance Multi Services (Plateforme Web Officielle)

> **Slogan** : « Un seul contact. Plusieurs solutions. »  
> **Devise** : « Le temps, l'énergie et le confort »  
> **Cible** : Bénin (Cotonou, Abomey-Calavi, Porto-Novo, Parakou) & Diaspora Internationale

---

## 📌 Architecture Technique & Décisions d'Ingénierie

Cette plateforme a été conçue pour offrir une expérience claire, chaleureuse et sécurisée, adaptée aux réalités du marché béninois et aux besoins de la diaspora :

1. **Frontend & SSR** : **Next.js 15 (App Router)**
   - Architecture multi-pages dédiée : `/` (accueil éditorial), `/offres` & pages piliers (`/offres/conciergerie`, `/offres/facility-management`, `/offres/evenementiel`), `/comment-ca-marche`, `/demande`, `/suivi`, `/faq`, `/contact` et `/admin`.
   - SEO intégré (`robots.ts`, `sitemap.ts`, métadonnées OpenGraph) et pages de repli (`error.tsx`, `not-found.tsx`).

2. **Système de Design & Typographie** : **Tailwind CSS v3 + Bricolage Grotesque & Figtree + Lucide Icons**
   - Charte inspirée du logo BAMS : bleu royal/nuit (`bams`), rouge faucon (`bamsRed`), neutres chauds ivoire/encre et touches or/sable (`gold` / `sand`).
   - Motifs en arche (`.arch`) en écho au logo officiel.

3. **Validation & Formulaire de Demande** : **React Hook Form + Zod**
   - Formulaire unique fluide sur `/demande` (*Service ➔ Coordonnées ➔ Description & délai*).
   - Contrôle de saisie strict côté client et serveur avec messages contextualisés en français et champ piège anti-robots (`website`).

4. **Persistance, Sécurité & Administration** : **Supabase (PostgreSQL)**, accès serveur uniquement
   - RLS activé sans politique publique : seules les routes API serveur (`SUPABASE_SERVICE_ROLE_KEY`) lisent et écrivent dans `bams_intakes`.
   - Référence dossier générée côté serveur (`BAMS-2026-XXXXXX`, alphabet non ambigu).
   - Suivi public sécurisé (`POST /api/tracking`) : exige la référence **et** le numéro de téléphone associé, sans exposer les notes internes.
   - Espace `/admin` protégé par cookie `httpOnly` signé HMAC-SHA256 (`admin-session.ts`), comparaison en temps constant, `middleware.ts` sur `/api/admin/*`, et limitation de débit par IP (`rate-limit.ts`).

5. **Moteur d'Intégration WhatsApp** :
   - Génération de liens `wa.me/229...` pré-remplis avec les informations et la référence du dossier client.

---

## 📁 Structure du Projet

```text
bams-platform/
├── src/
│   ├── app/
│   │   ├── admin/                  # Espace administrateur & gestion des demandes
│   │   ├── api/
│   │   │   ├── admin/auth/         # Authentification & session HMAC-SHA256
│   │   │   ├── admin/requests/     # Liste & mise à jour statut / notes internes
│   │   │   ├── intake/             # Enregistrement des demandes + webhook équipe
│   │   │   └── tracking/           # Suivi public (référence + téléphone)
│   │   ├── comment-ca-marche/      # Méthode & modèle budgétaire transparent
│   │   ├── contact/                # Coordonnées & Call Center BAMS
│   │   ├── demande/                # Formulaire d'expression de besoin
│   │   ├── faq/                    # Foire aux questions
│   │   ├── offres/                 # Catalogue & pages dédiées des 3 piliers
│   │   ├── suivi/                  # Suivi de dossier client
│   │   ├── error.tsx / not-found.tsx
│   │   ├── robots.ts / sitemap.ts
│   │   ├── globals.css             # Directives Tailwind, thème & .arch
│   │   ├── layout.tsx              # Polices Bricolage Grotesque / Figtree & shell global
│   │   └── page.tsx                # Page d'accueil éditoriale
│   ├── components/
│   │   ├── home/                   # Hero, ServicesGrid, ProcessTimeline, VisualGallery, WhyBams, CtaBanner, TrackingLookup, FAQSection
│   │   ├── intake/                 # Formulaire de demande (multi-step-form.tsx)
│   │   └── layout/                 # Header, Footer, FloatingCallButton
│   ├── lib/
│   │   ├── admin-session.ts        # Jetons signés HMAC-SHA256 & safeEqual
│   │   ├── constants.ts            # Données institutionnelles BAMS
│   │   ├── rate-limit.ts           # Limitation de débit par IP
│   │   ├── requests-store.ts       # CRUD Supabase & génération ref_id serveur
│   │   ├── require-admin.ts        # Vérification session côté routes API
│   │   ├── supabase/server.ts      # Client Supabase serveur (service_role)
│   │   ├── types.ts                # Types TypeScript & statuts
│   │   ├── utils.ts                # Helpers WhatsApp & normalisation téléphone
│   │   └── validations/            # Schéma Zod (intake-schema.ts)
│   └── middleware.ts               # Protection des endpoints /api/admin/*
├── schema.sql                      # Migration PostgreSQL & politiques RLS Supabase
├── next.config.mjs                 # Headers de sécurité HTTP
├── tailwind.config.js              # Palette de marque BAMS
├── tsconfig.json                   # Configuration TypeScript
└── package.json                    # Dépendances (Node >= 20.18)
```

---

## 🌐 Mise en route (Développement & Déploiement)

1. **Base de données Supabase** :
   - Créer un projet sur [supabase.com](https://supabase.com), puis exécuter `schema.sql` dans *SQL Editor*.
2. **Variables d'environnement** :
   - Copier `.env.example` en `.env.local` et renseigner toutes les variables (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` d'au moins 32 caractères, et optionnellement `INTERNAL_TEAM_WEBHOOK_URL`).
3. **Installation & lancement local** :
   ```bash
   npm install
   npm run dev
   ```
   Rendez-vous sur `http://localhost:3000`.
4. **Build de production** :
   ```bash
   npm run build
   ```
5. **Déploiement Vercel** :
   - Saisir les mêmes variables dans *Settings > Environment Variables* (Node 20+).
