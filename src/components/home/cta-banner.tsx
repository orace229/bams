import React from "react";
import Link from "next/link";
import { MessageSquare, PhoneCall, ArrowRight, Clock, ShieldCheck } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export function CtaBanner() {
  const directWhatsAppUrl = buildWhatsAppUrl(
    BAMS_INFO.whatsappPhone,
    "Bonjour BAMS, je souhaite échanger au sujet d'une intervention ou d'un besoin personnalisé."
  );

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 lg:p-14 relative overflow-hidden shadow-xl border border-slate-800">
        
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-block bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold px-3.5 py-1.5 rounded-full">
            BAMS Bénin • À votre écoute
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Prêt à retrouver votre temps et votre confort ?
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-normal">
            « Un seul contact, plusieurs solutions. » Que vous ayez besoin d&apos;une assistance pour votre intendance, d&apos;une intervention pour votre maison ou vos bureaux, ou de l&apos;organisation d&apos;un événement, nous sommes là pour vous simplifier la vie.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm px-6 py-3.5 sm:py-4 rounded-xl transition-all flex items-center justify-center space-x-2 shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Échanger sur WhatsApp (01 41 26 33 72)</span>
            </a>

            <a
              href={`tel:${BAMS_INFO.phone}`}
              className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm px-5 py-3.5 sm:py-4 rounded-xl transition-all border border-slate-700 flex items-center justify-center space-x-2"
            >
              <PhoneCall className="w-4 h-4 text-blue-400" />
              <span>Appeler le {BAMS_INFO.phoneDisplay}</span>
            </a>

            <Link
              href="/demande"
              className="bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs sm:text-sm px-6 py-3.5 sm:py-4 rounded-xl transition-all flex items-center justify-center space-x-2 shadow-sm"
            >
              <span>Déposer une demande</span>
              <ArrowRight className="w-4 h-4 text-blue-600" />
            </Link>
          </div>

          {/* Micro badges */}
          <div className="pt-4 flex flex-wrap items-center gap-5 text-xs text-slate-400 border-t border-slate-800">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-blue-400" />
              <span>Réactivité et écoute attentive</span>
            </div>
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              <span>Devis clair et sans engagement</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
