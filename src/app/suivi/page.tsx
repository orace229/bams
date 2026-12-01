import React from "react";
import { TrackingLookup } from "@/components/home/tracking-lookup";
import { BAMS_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Phone, MessageSquare, Clock, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Suivi de dossier — BAMS Bénin",
  description: "Suivez l'état d'avancement de votre intervention ou demande de service BAMS grâce à votre numéro de référence BAMS-2026-XXXX.",
};

export default function SuiviPage() {
  const directWhatsAppUrl = buildWhatsAppUrl(
    BAMS_INFO.whatsappPhone,
    "Bonjour BAMS, je souhaite avoir des nouvelles de mon dossier en cours."
  );

  return (
    <div className="bg-slate-50/50 min-h-screen py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* En-tête de la page */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200">
            Espace Client BAMS
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Suivi de votre dossier
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Vous avez déposé une demande d&apos;intervention ? Entrez simplement votre numéro de référence pour connaître l&apos;état d&apos;avancement de votre mission.
          </p>
        </div>

        {/* Composant de recherche en direct */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-6">
          <TrackingLookup />
        </div>

        {/* Aide et assistance directe */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-black">
              Vous ne trouvez pas votre référence ?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Notre équipe peut retrouver votre dossier directement avec votre nom ou numéro de téléphone.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-5 rounded-xl text-xs flex items-center justify-center space-x-2 transition-colors shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Contacter sur WhatsApp</span>
            </a>

            <a
              href={`tel:${BAMS_INFO.phone}`}
              className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-5 rounded-xl text-xs flex items-center justify-center space-x-2 transition-colors border border-slate-700"
            >
              <Phone className="w-4 h-4 text-blue-400" />
              <span>{BAMS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
