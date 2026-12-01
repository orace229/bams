import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Users, Sliders, LineChart, RefreshCw, ArrowRight, CheckCircle2 } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";

export function WhyBams() {
  const points = [
    {
      num: "01",
      icon: <Users className="w-6 h-6 text-blue-600" />,
      title: "Un seul interlocuteur dédié",
      desc: "Un point de contact unique pour tous vos prestataires, artisans et formalités au Bénin. Fini la dispersion et la perte de temps."
    },
    {
      num: "02",
      icon: <Sliders className="w-6 h-6 text-blue-600" />,
      title: "Un programme sur mesure",
      desc: "Chaque prestation et contrat est adapté avec précision à votre réalité : maison, bureau, immeuble ou événement. Jamais de forfait imposé."
    },
    {
      num: "03",
      icon: <LineChart className="w-6 h-6 text-blue-600" />,
      title: "Un suivi transparent avec photos",
      desc: "Des rapports réguliers et des photos datées pour les résidents comme pour la diaspora. Vous restez informé de tout sans vous déplacer."
    },
    {
      num: "04",
      icon: <RefreshCw className="w-6 h-6 text-blue-600" />,
      title: "Une offre qui évolue avec vous",
      desc: "Vos interventions s'ajustent avec souplesse au fil du développement de vos activités et de vos besoins réels."
    }
  ];

  return (
    <section id="engagement" className="py-20 sm:py-28 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        
        {/* Titre & Devise en grand format */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-4 py-1.5 rounded-full border border-blue-200">
            Notre Engagement Qualité
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            Pourquoi faire confiance à BAMS ?
          </h2>

          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed font-normal max-w-3xl mx-auto">
            Le temps est devenu un luxe. Nous vous aidons à le retrouver. Vous vivez, vous travaillez, vous développez vos projets : <strong className="text-slate-900 font-bold">BAMS coordonne le reste sur le terrain.</strong>
          </p>

          <div className="p-5 sm:p-6 bg-slate-50 border border-slate-200 rounded-2xl max-w-2xl mx-auto space-y-1">
            <p className="text-sm font-bold text-slate-900">
              « Bénin Assistance Multi Services (BAMS) : conciergerie, facility management et gestion de solutions. Un seul contact, plusieurs solutions. »
            </p>
            <p className="text-xs text-blue-700 font-extrabold uppercase tracking-wider">
              Devise officielle : Le temps, l&apos;énergie et le confort
            </p>
          </div>
        </div>

        {/* 4 Piliers Spacieux en grand format aéré */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          {points.map((pt, idx) => (
            <div
              key={idx}
              className="p-8 sm:p-10 bg-white border border-slate-200 rounded-3xl shadow-sm hover:border-blue-400 hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center">
                    {pt.icon}
                  </div>
                  <span className="text-3xl font-black text-slate-200 font-mono">
                    {pt.num}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                  {pt.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                  {pt.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center space-x-2 text-xs font-bold text-blue-700">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Engagement rigoureux BAMS</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact direct */}
        <div className="text-center pt-2">
          <Link
            href="/contact"
            className="inline-flex items-center space-x-2 text-sm sm:text-base font-extrabold text-blue-700 hover:text-blue-900 transition-colors"
          >
            <span>Échanger avec notre équipe ({BAMS_INFO.phoneDisplay})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
