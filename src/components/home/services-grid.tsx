"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export function ServicesGrid() {
  const pillars = [
    {
      id: "conciergerie",
      slug: "conciergerie",
      tag: "Au quotidien & Diaspora",
      title: "1. Conciergerie & Assistance",
      image: "/images/conciergerie_assistance.jpeg",
      alt: "Conciergerie et Assistance BAMS - Intendance et démarches au Bénin",
      subtitle: "Pour vos démarches administratives, vos livraisons et votre intendance au quotidien.",
      description: "Vous manquez de temps ou vous êtes à l'étranger ? Nous faisons vos courses, réceptionnons vos livraisons, gérons vos formalités auprès des administrations locales et assurons le relais sur le terrain.",
      features: [
        "Démarches administratives, légalisations et formalités foncières",
        "Intendance de maison : livraisons, courses, accueil et réservations",
        "Relais de confiance pour la diaspora avec suivi photos et vidéos",
      ],
      ctaText: "Confier une démarche ou intendance",
    },
    {
      id: "facility_management",
      slug: "facility-management",
      tag: "Maison, bureau & immeuble",
      title: "2. Facility Management",
      image: "/images/facility_management_hero.jpeg",
      alt: "Facility Management - Entretien, maintenance et gestion de bâtiments",
      subtitle: "La gestion complète de votre maison, de votre bureau ou de votre immeuble.",
      description: "Prendre soin de votre cadre de vie ou de travail, l'organiser et le suivre pour en assurer le bon fonctionnement, l'entretien, le confort et l'évolution sans que vous ayez à gérer chaque détail.",
      features: [
        "Entretien & dépannages : électricité, plomberie, climatisation, propreté, vidange des tanks",
        "Projets & chantiers : suivi de travaux, rénovations, installation solaire et vidéosurveillance",
        "Gestion immobilière : suivi technique des biens, occupants et loyers pour propriétaires",
        "Mise en exploitation, aménagement de bureaux et déménagements",
      ],
      ctaText: "Demander un diagnostic pour votre lieu",
      featured: true,
    },
    {
      id: "evenementiel",
      slug: "evenementiel",
      tag: "Grands moments & réceptions",
      title: "3. Planification Événementielle",
      image: "/images/planification_event.jpeg",
      alt: "Planification Événementielle BAMS - Coordination de réceptions et séminaires",
      subtitle: "L'organisation et la coordination de vos réceptions et événements au Bénin.",
      description: "Du mariage d'exception à la réception d'entreprise, nous sélectionnons des prestataires fiables (traiteurs, son, décoration) et assurons la régie générale le Jour J.",
      features: [
        "Organisation complète et direction artistique sur mesure",
        "Coordination des prestataires (traiteurs, sonorisation, mobilier)",
        "Présence d'un régisseur BAMS dédié le Jour J pour votre tranquillité",
      ],
      ctaText: "Planifier votre événement",
    },
  ];

  return (
    <section id="offres" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white">
      
      {/* Section Header - Sobre et direct */}
      <div className="max-w-3xl mb-10 sm:mb-14 space-y-2.5 text-left">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
          Nos 3 grands domaines d&apos;intervention
        </span>
        <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
          Ce que BAMS prend en charge pour vous
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
          Un seul interlocuteur pour coordonner tous vos besoins. Aucun forfait imposé : nous construisons ensemble un programme adapté à votre réalité.
        </p>
      </div>

      {/* 3 Pillars Grid with Large Human-Curated Photos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {pillars.map((pillar) => (
          <div
            key={pillar.id}
            className={`rounded-3xl overflow-hidden flex flex-col justify-between transition-all bg-white border ${
              pillar.featured
                ? "border-blue-600 shadow-md ring-1 ring-blue-600/20"
                : "border-slate-200 shadow-sm hover:border-slate-300"
            }`}
          >
            {/* Top Large Photo */}
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-slate-100">
              <Image
                src={pillar.image}
                alt={pillar.alt}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <div className="absolute top-3.5 left-3.5 bg-slate-900/90 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                {pillar.tag}
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-3.5">
                <h3 className="text-xl font-black text-slate-900">
                  {pillar.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {pillar.description}
                </p>

                {/* Features Checklist */}
                <div className="space-y-2 pt-3 border-t border-slate-100">
                  {pillar.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start space-x-2.5 text-xs text-slate-700 leading-snug">
                      <span className="text-blue-600 font-bold shrink-0 mt-0.5">•</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <Link
                  href={`/demande?offre=${pillar.id}`}
                  className={`w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all ${
                    pillar.featured
                      ? "bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                      : "bg-slate-900 hover:bg-black text-white"
                  }`}
                >
                  <span>{pillar.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href={`/offres/${pillar.slug}`}
                  className="w-full py-2 text-center text-xs font-semibold text-slate-500 hover:text-blue-600 block transition-colors"
                >
                  En savoir plus sur cette solution ➔
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
