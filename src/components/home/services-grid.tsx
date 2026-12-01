"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function ServicesGrid() {
  const pillars = [
    {
      id: "conciergerie",
      slug: "conciergerie",
      number: "01",
      tag: "Intendance, Démarches & Diaspora",
      title: "1. Conciergerie & Assistance",
      image: "/images/conciergerie_assistance.jpeg",
      alt: "Conciergerie et Assistance BAMS - Intendance et démarches au Bénin",
      subtitle: "Un relais de confiance pour votre quotidien et vos formalités.",
      description: "Vous manquez de temps ou vous vivez à l'étranger ? BAMS prend en charge l'intendance de votre maison, vos courses, vos livraisons sécurisées, et gère vos formalités auprès des administrations locales (notariat, cadastre, foncier, APIEx) avec un compte-rendu régulier.",
      features: [
        "Démarches administratives, légalisations et formalités foncières",
        "Intendance résidentielle : livraisons, courses, réceptions et gestion d'imprévus",
        "Relais de confiance dédié pour la diaspora béninoise avec suivi photos/vidéos",
      ],
      ctaText: "Découvrir la Conciergerie & Assistance",
      orderImageFirst: true,
    },
    {
      id: "facility_management",
      slug: "facility-management",
      number: "02",
      tag: "Maison, Bureau & Immeuble",
      title: "2. Facility Management",
      image: "/images/facility_management_immeuble.jpeg",
      alt: "Facility Management - Entretien technique, dépannages et gestion de bâtiments",
      subtitle: "La gestion complète de votre cadre de vie ou de travail.",
      description: "Prendre soin de vos espaces, les organiser et les entretenir sans que vous ayez à lever le petit doigt. Un seul interlocuteur centralise tous les corps de métiers pour assurer la longévité et le confort de votre maison, vos bureaux ou votre immeuble.",
      features: [
        "Entretien régulier & dépannages : climatisation, plomberie, électricité, nettoyage de cuves/tanks",
        "Gestion immobilière : suivi technique des locaux, occupants et loyers pour propriétaires",
        "Projets & chantiers : rénovation, aménagement intérieur, énergie solaire et vidéosurveillance",
      ],
      ctaText: "Découvrir le Facility Management",
      orderImageFirst: false, // Inversé pour un rythme dynamique
    },
    {
      id: "evenementiel",
      slug: "evenementiel",
      number: "03",
      tag: "Grands Moments & Réceptions",
      title: "3. Planification Événementielle",
      image: "/images/planification_event.jpeg",
      alt: "Planification Événementielle BAMS - Coordination de réceptions et séminaires",
      subtitle: "L'organisation et la régie générale de vos événements d'exception.",
      description: "Du mariage d'exception à la réception d'entreprise, BAMS orchestre votre événement de A à Z. Nous sélectionnons les meilleurs traiteurs, décorateurs et techniciens son/lumière, et plaçons un régisseur dédié le Jour J pour que vous profitiez sereinement de vos invités.",
      features: [
        "Organisation complète, scénographie et aménagement d'espaces",
        "Sélection et coordination rigoureuse des prestataires (traiteurs, son, décoration)",
        "Présence d'un régisseur BAMS sur place le Jour J pour gérer tous les détails",
      ],
      ctaText: "Découvrir la Planification Événementielle",
      orderImageFirst: true,
    },
  ];

  return (
    <section id="offres" className="py-16 sm:py-24 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-32">
        
        {/* Titre de section ample et aéré */}
        <div className="max-w-3xl space-y-4">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-4 py-1.5 rounded-full border border-blue-200">
            Nos 3 grands domaines d&apos;expertise
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-tight">
            Ce que BAMS prend en charge pour vous
          </h2>
          <p className="text-base sm:text-xl text-slate-600 leading-relaxed font-normal">
            Fini les forfaits rigides et les intermédiaires dispersés. Voici les 3 pôles d&apos;intervention coordonnés par votre interlocuteur unique BAMS au Bénin.
          </p>
        </div>

        {/* 3 Grands Bandeaux Horizontaux Aérés (Alternance Gauche / Droite) */}
        <div className="space-y-24 sm:space-y-36">
          {pillars.map((pillar) => (
            <div
              key={pillar.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
            >
              
              {/* Image Géante (16/10) */}
              <div
                className={`lg:col-span-6 w-full ${
                  pillar.orderImageFirst ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-3xl sm:rounded-[2.5rem] overflow-hidden shadow-2xl bg-slate-900 group">
                  <Image
                    src={pillar.image}
                    alt={pillar.alt}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute top-5 left-5 bg-slate-900/90 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full">
                    {pillar.tag}
                  </div>
                </div>
              </div>

              {/* Contenu Texte Spacieux et Aéré */}
              <div
                className={`lg:col-span-6 space-y-6 sm:space-y-8 ${
                  pillar.orderImageFirst ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="space-y-3">
                  <span className="text-4xl sm:text-5xl font-black text-blue-600 font-mono block">
                    {pillar.number}
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-base sm:text-lg font-bold text-slate-800">
                    {pillar.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                  {pillar.description}
                </p>

                {/* Prestations phares sous forme de liste fluide */}
                <div className="space-y-3 pt-2">
                  {pillar.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Boutons d'action dédiés */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-4">
                  <Link
                    href={`/offres/${pillar.slug}`}
                    className="bg-slate-900 hover:bg-black text-white font-bold text-xs sm:text-sm px-7 py-4 rounded-xl transition-all flex items-center justify-center space-x-2 shadow-sm"
                  >
                    <span>{pillar.ctaText}</span>
                    <ArrowRight className="w-4 h-4 text-blue-400" />
                  </Link>

                  <Link
                    href={`/demande?offre=${pillar.id}`}
                    className="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-bold text-xs sm:text-sm px-6 py-4 rounded-xl transition-all flex items-center justify-center"
                  >
                    <span>Demander ce service</span>
                  </Link>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
