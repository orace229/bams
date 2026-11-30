"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Building2, Calendar, CheckCircle, ArrowRight } from "lucide-react";

export function ServicesGrid() {
  const pillars = [
    {
      id: "conciergerie",
      slug: "conciergerie",
      number: "01",
      icon: <Sparkles className="w-5 h-5 text-blue-600" />,
      tag: "Intendance & Diaspora",
      title: "1. Conciergerie & Assistance",
      image: "/images/conciergerie_assistance.jpeg",
      alt: "Conciergerie et Assistance BAMS - Intendance et livraisons à domicile au Bénin",
      subtitle: "Intendance personnalisée, démarches administratives, livraisons sécurisées et relais de confiance au Bénin.",
      features: [
        "Démarches administratives, formalités locales & notariales",
        "Intendance privée, courses, réservations & livraisons à domicile",
        "Relais de confiance pour la diaspora avec reporting régulier (photos/vidéos)",
      ],
      ctaText: "Demander une assistance",
      highlight: false,
    },
    {
      id: "facility_management",
      slug: "facility-management",
      number: "02",
      icon: <Building2 className="w-5 h-5 text-blue-600" />,
      tag: "Maison, Bureau & Immeuble",
      title: "2. Facility Management",
      image: "/images/facility_management_hero.jpeg",
      alt: "Facility Management - Entretien, maintenance et gestion de bâtiments",
      subtitle: "La gestion complète de votre maison, de votre bureau ou de votre immeuble.",
      features: [
        "Entretien & maintenance : électricité, plomberie, climatisation, propreté, réservoirs",
        "Projets & chantiers : suivi de travaux, rénovations, solaire & vidéosurveillance",
        "Gestion immobilière & patrimoine : suivi des biens et loyers pour propriétaires",
        "Mise en exploitation, aménagement et déménagement clé en main",
      ],
      ctaText: "Demander un diagnostic",
      highlight: true,
    },
    {
      id: "evenementiel",
      slug: "evenementiel",
      number: "03",
      icon: <Calendar className="w-5 h-5 text-blue-600" />,
      tag: "Réceptions & Moments Clés",
      title: "3. Planification Événementielle",
      image: "/images/planification_event.jpeg",
      alt: "Planification Événementielle BAMS - Coordination de réceptions et séminaires",
      subtitle: "Orchestration clé en main de vos mariages, réceptions de prestige, anniversaires et séminaires.",
      features: [
        "Conception, scénographie et direction artistique de l'événement",
        "Sélection et supervision de tous les prestataires (traiteurs, sonorisation, déco)",
        "Régie générale et présence d'un coordinateur dédié le Jour J",
      ],
      ctaText: "Planifier un événement",
      highlight: false,
    },
  ];

  return (
    <section id="offres" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3">
        <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200">
          Les 3 Piliers BAMS
        </span>
        <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
          Trois solutions claires. Un interlocuteur unique.
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Découvrez en un coup d&apos;œil nos domaines d&apos;intervention. Aucun forfait imposé : nous adaptons chaque programme à vos besoins précis.
        </p>
      </div>

      {/* 3 Pillars Grid with ENORMOUS, High-Resolution Photos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {pillars.map((pillar) => (
          <div
            key={pillar.id}
            className={`rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 group ${
              pillar.highlight
                ? "bg-white border-2 border-blue-600 shadow-xl lg:-translate-y-2"
                : "bg-slate-50 border border-slate-200 shadow-sm hover:border-blue-400 hover:shadow-lg"
            }`}
          >
            {/* Top Container: Enormous Photo */}
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-slate-200">
              <Image
                src={pillar.image}
                alt={pillar.alt}
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              
              {/* Badge Overlay */}
              <div className="absolute top-4 left-4 flex items-center space-x-2">
                <span className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-slate-900 shadow-sm">
                  Pilier {pillar.number}
                </span>
                <span className="bg-blue-600/90 text-white px-2.5 py-1 rounded-full text-[10px] font-bold">
                  {pillar.tag}
                </span>
              </div>

              {/* Title on Image bottom */}
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <h3 className="text-lg sm:text-xl font-black drop-shadow-sm">
                  {pillar.title}
                </h3>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                  {pillar.subtitle}
                </p>

                {/* Features Checklist */}
                <div className="space-y-2.5 pt-2 border-t border-slate-200/80">
                  {pillar.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start space-x-2.5 text-xs text-slate-700 leading-snug">
                      <CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-200/80 space-y-2.5">
                <Link
                  href={`/demande?offre=${pillar.id}`}
                  className={`w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-sm ${
                    pillar.highlight
                      ? "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/25"
                      : "bg-slate-900 hover:bg-black text-white"
                  }`}
                >
                  <span>{pillar.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href={`/offres/${pillar.slug}`}
                  className="w-full py-2 text-center text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors block"
                >
                  Découvrir tous les détails ➔
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
