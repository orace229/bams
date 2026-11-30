import React from "react";
import Link from "next/link";
import { Headphones, MessageSquare, PhoneCall, ArrowRight, Clock, ShieldCheck } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export function CtaBanner() {
  const directWhatsAppUrl = buildWhatsAppUrl(
    BAMS_INFO.whatsappPhone,
    "Bonjour BAMS Call Center, je souhaite échanger au sujet d'une intervention ou d'un besoin personnalisé."
  );

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 lg:p-14 relative overflow-hidden shadow-2xl border border-slate-800">
        
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center space-x-2 bg-blue-600/30 border border-blue-500/40 text-blue-300 text-[11px] sm:text-xs font-bold px-3.5 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            <span>Guichet Unique BAMS — Call Center Dédié</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Prêt à retrouver votre temps et votre confort ?
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-normal">
            « Un seul contact, plusieurs solutions. » Que vous ayez besoin d&apos;une assistance du quotidien, d&apos;un diagnostic pour votre maison ou vos locaux, ou de la régie de votre prochain événement, nos équipes sont à votre écoute.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <Link
              href="/demande"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm px-6 py-3.5 sm:py-4 rounded-xl transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center space-x-2"
            >
              <span>Déposer un besoin en ligne (1 min)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs sm:text-sm px-6 py-3.5 sm:py-4 rounded-xl transition-all flex items-center justify-center space-x-2 shadow-sm"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>Échanger sur WhatsApp</span>
            </a>

            <a
              href={`tel:${BAMS_INFO.phone}`}
              className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm px-5 py-3.5 sm:py-4 rounded-xl transition-all border border-slate-700 flex items-center justify-center space-x-2"
            >
              <PhoneCall className="w-4 h-4 text-blue-400" />
              <span>{BAMS_INFO.phoneDisplay}</span>
            </a>
          </div>

          {/* Micro badges */}
          <div className="pt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400 border-t border-slate-800">
            <div className="flex items-center space-x-1.5">
              <Clock className="w-4 h-4 text-blue-400" />
              <span>Réponse garantie sous 30 minutes</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              <span>Diagnostic gratuit sans engagement</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
