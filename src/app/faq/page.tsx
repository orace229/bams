import React from "react";
import { FAQSection } from "@/components/home/faq-section";
import { BAMS_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";
import { MessageSquare, Phone, ArrowRight, HelpCircle } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Foire Aux Questions (FAQ) — BAMS Bénin",
  description: "Toutes les réponses à vos questions sur les services BAMS : fonctionnement, tarifs sur mesure, zones couvertes, diaspora et délais d'intervention.",
};

export default function FAQPage() {
  const directWhatsAppUrl = buildWhatsAppUrl(
    BAMS_INFO.whatsappPhone,
    "Bonjour BAMS, j'ai une question spécifique qui n'est pas dans la FAQ."
  );

  return (
    <div className="bg-slate-50/50 min-h-screen py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* En-tête de la page */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200">
            Aide &amp; Informations Claires
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Foire Aux Questions
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Retrouvez ici les réponses aux questions les plus fréquemment posées sur nos services, notre organisation et nos modalités d&apos;intervention.
          </p>
        </div>

        {/* Bloc FAQ */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-8">
          <FAQSection />
        </div>

        {/* Vous avez une autre question ? */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-black">
              Vous avez une question spécifique ?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Nos coordinateurs vous répondent directement sur WhatsApp ou par téléphone.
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
              <span>Poser ma question sur WhatsApp</span>
            </a>

            <Link
              href="/contact"
              className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-5 rounded-xl text-xs flex items-center justify-center space-x-2 transition-colors border border-slate-700"
            >
              <span>Page Contact</span>
              <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
