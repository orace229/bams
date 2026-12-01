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
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl sm:rounded-[2.5rem] p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-2xl border border-slate-800">
          
          <div className="relative z-10 max-w-4xl space-y-8">
            <div className="inline-block bg-slate-800 border border-slate-700 text-slate-300 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full">
              BAMS Bénin • À votre écoute
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                Prêt à retrouver votre temps et votre confort ?
              </h2>

              <p className="text-base sm:text-xl text-slate-300 leading-relaxed font-normal max-w-3xl">
                « Un seul contact, plusieurs solutions. » Que vous ayez besoin d&apos;une assistance pour votre intendance, d&apos;une intervention pour votre maison ou vos locaux, ou de l&apos;organisation d&apos;un événement, nos équipes sont là pour vous simplifier la vie.
              </p>
            </div>

            {/* Action CTAs Grands et Aérés */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base px-8 py-4 rounded-xl transition-all flex items-center justify-center space-x-2.5 shadow-lg shadow-emerald-600/20"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Échanger sur WhatsApp (01 41 26 33 72)</span>
              </a>

              <a
                href={`tel:${BAMS_INFO.phone}`}
                className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm sm:text-base px-7 py-4 rounded-xl transition-all border border-slate-700 flex items-center justify-center space-x-2.5"
              >
                <PhoneCall className="w-4 h-4 text-blue-400" />
                <span>Appeler le {BAMS_INFO.phoneDisplay}</span>
              </a>

              <Link
                href="/demande"
                className="bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm sm:text-base px-7 py-4 rounded-xl transition-all flex items-center justify-center space-x-2"
              >
                <span>Déposer un besoin</span>
                <ArrowRight className="w-4 h-4 text-blue-600" />
              </Link>
            </div>

            {/* Micro badges */}
            <div className="pt-6 flex flex-wrap items-center gap-8 text-xs sm:text-sm text-slate-400 border-t border-slate-800">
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
      </div>
    </section>
  );
}
