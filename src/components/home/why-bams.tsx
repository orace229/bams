import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Users, Sliders, LineChart, RefreshCw, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";

export function WhyBams() {
  const points = [
    {
      icon: <Users className="w-5 h-5 text-blue-600" />,
      title: "Un seul interlocuteur",
      desc: "Un point de contact unique pour tous vos prestataires, artisans et besoins au Bénin. Fini la dispersion."
    },
    {
      icon: <Sliders className="w-5 h-5 text-blue-600" />,
      title: "Un programme sur mesure",
      desc: "Chaque prestation et contrat est adapté avec précision à votre cadre de vie, bureau, immeuble ou projet."
    },
    {
      icon: <LineChart className="w-5 h-5 text-blue-600" />,
      title: "Un suivi transparent",
      desc: "Un suivi régulier avec photos et comptes-rendus qui vous permet de rester informé sans perdre de temps."
    },
    {
      icon: <RefreshCw className="w-5 h-5 text-blue-600" />,
      title: "Une offre qui évolue avec vous",
      desc: "Vos interventions et contrats s'ajustent avec souplesse au fil du développement de vos activités et besoins."
    }
  ];

  return (
    <section id="engagement" className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        
        {/* Left Column: Text & 4 Pillars Grid */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200">
              Pourquoi nous faire confiance
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
              Pourquoi choisir BAMS ?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Le temps est devenu un luxe. Nous vous aidons à le retrouver. Vous vivez, vous travaillez, vous développez vos projets : <strong className="text-slate-900 font-bold">BAMS s&apos;occupe de la coordination sur le terrain.</strong>
            </p>
          </div>

          {/* Devise Callout */}
          <div className="p-4 sm:p-5 bg-blue-50/70 border border-blue-200 rounded-2xl space-y-1.5">
            <p className="text-xs sm:text-sm font-bold text-blue-900 leading-relaxed">
              « Bénin Assistance Multi Services (BAMS) : conciergerie, facility management et gestion de solutions. Un seul contact, plusieurs solutions. »
            </p>
            <p className="text-xs text-blue-700 font-semibold">
              Devise officielle : <strong>Le temps, l&apos;énergie et le confort</strong>
            </p>
          </div>

          {/* 4 Points Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            {points.map((pt, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-2xl shadow-sm hover:border-slate-300 transition-all space-y-2"
              >
                <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                  {pt.icon}
                </div>
                <h3 className="text-xs sm:text-sm font-black text-slate-900">
                  {pt.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {pt.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 text-xs font-bold text-blue-700 hover:text-blue-900 transition-colors"
            >
              <span>Échanger avec notre équipe ({BAMS_INFO.phoneDisplay})</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Column: Full Square Image Showcase */}
        <div className="lg:col-span-5 w-full">
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-3 sm:p-4 shadow-sm space-y-3">
            
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
              <Image
                src="/images/facility_management_immeuble.jpeg"
                alt="Supervision technique d'immeuble et gestion de chantiers par BAMS"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 450px"
              />
            </div>

            <div className="p-2 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase text-blue-700 tracking-wider">
                  Supervision &amp; Chantier
                </span>
                <span className="text-xs font-mono font-bold text-slate-800">
                  Rigueur &amp; Sécurité
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Des professionnels qualifiés et un coordinateur unique pour chaque projet ou bâtiment au Bénin.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
