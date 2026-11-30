import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Clock, CheckCircle } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";

export function VisualGallery() {
  const photos = [
    {
      src: "/images/facility_recurrent_maintenance.jpeg",
      alt: "Techniciens BAMS en maintenance d'installations",
      title: "Interventions & Maintenance Préventive",
      tag: "Facility Management",
      desc: "Électricité, plomberie, climatisation et entretien soigné de vos résidences et locaux professionnels.",
      span: "lg:col-span-7",
      aspect: "aspect-[16/10]",
    },
    {
      src: "/images/facility_management_immeuble.jpeg",
      alt: "Supervision d'immeuble et gestion de chantiers à Cotonou",
      title: "Supervision Immobilière & Patrimoine",
      tag: "Immeubles & Chantiers",
      desc: "Suivi technique rigoureux, préservation de vos biens et coordination de tous les corps de métier.",
      span: "lg:col-span-5",
      aspect: "aspect-square sm:aspect-[4/3] lg:aspect-square",
    },
    {
      src: "/images/famille_confort_temps.jpeg",
      alt: "Famille détendue dans un salon confortable - Devise BAMS",
      title: "« Le temps, l'énergie et le confort »",
      tag: "Sérénité Familiale",
      desc: "Déléguez l'intendance et l'entretien de votre cadre de vie pour vous concentrer sur l'essentiel.",
      span: "lg:col-span-5",
      aspect: "aspect-square sm:aspect-[4/3] lg:aspect-square",
    },
    {
      src: "/images/event_reception_rooftop.jpeg",
      alt: "Réception de prestige et planification événementielle",
      title: "Réceptions & Grands Moments d'Exception",
      tag: "Événementiel BAMS",
      desc: "Du concept à la régie générale le Jour J : scénographie, traiteurs haut de gamme et logistique parfaite.",
      span: "lg:col-span-7",
      aspect: "aspect-[16/10]",
    },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-slate-50 border-y border-slate-200">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3">
        <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-100/70 px-3.5 py-1.5 rounded-full border border-blue-200">
          L&apos;Excellence BAMS sur le Terrain
        </span>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          BAMS en action : votre cadre de vie et de travail sublimé
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Découvrez la réalité opérationnelle de nos équipes : techniciens qualifiés, coordination sur mesure et rigueur de chaque instant.
        </p>
      </div>

      {/* Grid of Large Photos */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {photos.map((item, idx) => (
          <div
            key={idx}
            className={`${item.span} relative rounded-3xl overflow-hidden border border-slate-200 shadow-md group bg-white flex flex-col justify-between`}
          >
            {/* Massive photo container */}
            <div className={`relative ${item.aspect} w-full overflow-hidden bg-slate-200`}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              
              {/* Floating Tag */}
              <div className="absolute top-4 left-4">
                <span className="bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase text-blue-700 border border-slate-200 shadow-sm">
                  {item.tag}
                </span>
              </div>

              {/* Text Overlay on Photo */}
              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <h3 className="text-base sm:text-lg font-black leading-tight drop-shadow-sm">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Reassurance Banner under Gallery */}
      <div className="mt-8 p-5 sm:p-6 bg-white border border-slate-200 rounded-3xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3 text-left">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-black text-slate-900">
              Un réseau certifié et un engagement de résultat
            </h4>
            <p className="text-[11px] text-slate-500">
              Chaque intervention est encadrée par un contrat clair et un compte-rendu transparent.
            </p>
          </div>
        </div>

        <Link
          href="/demande"
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-3 rounded-xl transition-all shadow-md shadow-blue-600/20 flex items-center justify-center space-x-2 shrink-0"
        >
          <span>Demander un devis gratuit</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

    </section>
  );
}
