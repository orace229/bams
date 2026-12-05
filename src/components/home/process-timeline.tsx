import React from "react";
import { BAMS_INFO } from "@/lib/constants";

const STEPS = [
  {
    title: "Vous expliquez votre besoin",
    description: `Par WhatsApp ou par appel au ${BAMS_INFO.phoneDisplay}, ou avec le formulaire en ligne. Vous décrivez ce que vous voulez faire réaliser, à Cotonou ou ailleurs au Bénin.`,
  },
  {
    title: "Nous évaluons et proposons un plan",
    description:
      "Un coordinateur BAMS échange avec vous, passe sur place si besoin, et vous remet une proposition claire, sans frais cachés.",
  },
  {
    title: "Nous réalisons et suivons",
    description:
      "BAMS mobilise des artisans qualifiés, pilote les travaux ou l'intendance, et vous tient informé pas à pas, photos à l'appui, jusqu'à votre satisfaction.",
  },
];

export function ProcessTimeline() {
  return (
    <section id="processus" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-blue-900 max-w-xl leading-tight">
          Simple, clair, en trois étapes
        </h2>
        <ol className="mt-14 grid md:grid-cols-3 gap-10 md:gap-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative md:pr-6">
              <div className="flex items-center gap-4">
                <span className="font-display flex h-12 w-12 items-center justify-center rounded-full bg-blue-900 text-white text-xl font-bold shrink-0">
                  {i + 1}
                </span>
                <span aria-hidden className="hidden md:block h-px flex-1 bg-gold-500/50" />
              </div>
              <h3 className="font-display text-2xl font-bold text-blue-900 mt-6">{s.title}</h3>
              <p className="mt-3 text-slate-700 leading-relaxed">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
