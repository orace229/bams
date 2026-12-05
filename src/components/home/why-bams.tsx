import React from "react";
import Link from "next/link";
import { BAMS_INFO } from "@/lib/constants";

const POINTS = [
  {
    title: "Un seul interlocuteur dédié",
    desc: "Un point de contact unique pour tous vos prestataires, artisans et formalités au Bénin. Fini la dispersion et la perte de temps.",
  },
  {
    title: "Un programme sur mesure",
    desc: "Chaque prestation est adaptée à votre réalité : maison, bureau, immeuble ou événement. Jamais de forfait imposé.",
  },
  {
    title: "Un suivi transparent, avec photos",
    desc: "Des rapports réguliers et des photos datées, pour les résidents comme pour la diaspora. Vous restez informé sans vous déplacer.",
  },
  {
    title: "Une offre qui évolue avec vous",
    desc: "Nos interventions s'ajustent au fil de vos activités et de vos besoins réels.",
  },
];

export function WhyBams() {
  return (
    <section id="engagement" className="bg-blue-950 text-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold leading-tight">
            Pourquoi faire confiance à BAMS ?
          </h2>
          <p className="mt-6 text-lg text-blue-100/85 leading-relaxed max-w-md">
            Le temps est devenu un luxe. Nous vous aidons à le retrouver : vous vivez, vous travaillez, BAMS coordonne le reste sur le terrain.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center bg-white text-blue-900 hover:bg-blue-50 font-bold px-6 py-3.5 rounded-full transition-colors"
          >
            Parler à l&apos;équipe, {BAMS_INFO.phoneDisplay}
          </Link>
        </div>

        <dl className="lg:col-span-7 grid sm:grid-cols-2 gap-x-10 gap-y-10">
          {POINTS.map((p) => (
            <div key={p.title} className="border-t border-gold-500/60 pt-5">
              <dt className="font-display text-xl font-bold">{p.title}</dt>
              <dd className="mt-2 text-blue-100/80 leading-relaxed">{p.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
