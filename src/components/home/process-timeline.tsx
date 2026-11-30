import React from "react";
import Link from "next/link";
import { MessageSquare, ClipboardCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export function ProcessTimeline() {
  const steps = [
    {
      num: "01",
      icon: <MessageSquare className="w-6 h-6 text-blue-600" />,
      title: "Vous nous expliquez votre besoin",
      description: "Par message WhatsApp (01 41 26 33 72), par appel ou via notre formulaire en ligne. Vous décrivez ce que vous souhaitez faire réaliser à Cotonou ou partout au Bénin."
    },
    {
      num: "02",
      icon: <ClipboardCheck className="w-6 h-6 text-blue-600" />,
      title: "Nous évaluons et convenons du plan",
      description: "Un coordinateur BAMS échange avec vous, effectue si besoin une visite sur place et vous remet une proposition claire et transparente, sans frais cachés."
    },
    {
      num: "03",
      icon: <CheckCircle2 className="w-6 h-6 text-blue-600" />,
      title: "Nous réalisons et assurons le suivi",
      description: "BAMS mobilise les équipes et artisans qualifiés, pilote les travaux ou l'intendance, et vous tient informé pas à pas avec photos et comptes-rendus jusqu'à satisfaction."
    }
  ];

  const directWhatsAppUrl = buildWhatsAppUrl(
    BAMS_INFO.whatsappPhone,
    "Bonjour BAMS, je souhaite discuter d'une intervention avec votre équipe."
  );

  return (
    <section id="processus" className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-slate-50 border border-slate-200 rounded-3xl my-8 relative overflow-hidden shadow-sm">
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100/70 px-3.5 py-1.5 rounded-full border border-blue-200">
          Comment nous travaillons
        </span>
        <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
          Simple, clair et sans prise de tête
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
          Un fonctionnement transparent en 3 étapes pour vous faire gagner du temps et de la sérénité.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative z-10">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="p-6 sm:p-8 bg-white border border-slate-200 rounded-2xl relative space-y-4 hover:border-slate-300 transition-all shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center">
                {step.icon}
              </div>
              <span className="text-3xl font-black text-slate-200 select-none">
                {step.num}
              </span>
            </div>

            <h3 className="text-lg font-black text-slate-900">
              {step.title}
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 sm:mt-12 text-center flex flex-wrap items-center justify-center gap-3">
        <a
          href={directWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm transition-colors flex items-center space-x-2 shadow-sm"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Discuter de votre projet sur WhatsApp</span>
        </a>

        <Link
          href="/demande"
          className="bg-slate-900 hover:bg-black text-white font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm transition-colors shadow-sm flex items-center space-x-1.5"
        >
          <span>Déposer une demande en ligne</span>
          <ArrowRight className="w-4 h-4 text-blue-400" />
        </Link>
      </div>
    </section>
  );
}
