import React from "react";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export function CtaBanner() {
  const whatsappUrl = buildWhatsAppUrl(
    BAMS_INFO.whatsappPhone,
    "Bonjour BAMS, je souhaite échanger au sujet d'une intervention ou d'un besoin personnalisé."
  );

  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-blue-900 leading-[1.05]">
          Prêt à retrouver votre temps et votre confort ?
        </h2>
        <p className="mt-6 text-lg sm:text-xl text-slate-700 leading-relaxed max-w-2xl mx-auto">
          Décrivez-nous votre besoin en deux minutes. Un coordinateur vous répond sous 30 minutes, avec un devis clair et sans engagement.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/demande"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-bamsRed-600 hover:bg-bamsRed-700 text-white font-bold text-base px-8 py-4 rounded-full transition-colors"
          >
            Déposer un besoin
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 font-bold text-base px-7 py-4 rounded-full transition-colors"
          >
            <MessageCircle className="w-5 h-5 text-emerald-600" />
            Écrire sur WhatsApp
          </a>
          <a
            href={`tel:${BAMS_INFO.phoneTel}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 font-bold text-base px-7 py-4 rounded-full transition-colors"
          >
            <Phone className="w-4 h-4 text-blue-600" />
            {BAMS_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
