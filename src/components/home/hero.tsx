"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, MessageSquare, CheckCircle2 } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export function Hero() {
  const directWhatsAppUrl = buildWhatsAppUrl(
    BAMS_INFO.whatsappPhone,
    "Bonjour BAMS, je souhaite échanger avec vous pour un besoin à Cotonou ou au Bénin."
  );

  return (
    <section className="relative pt-10 pb-16 sm:pt-16 sm:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        
        {/* Titre & Slogan en grand format centré et aéré */}
        <div className="text-center max-w-4xl mx-auto space-y-6 sm:space-y-8">
          
          {/* Devise officielle sobre */}
          <div className="inline-flex items-center space-x-2 bg-slate-100 text-slate-800 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full">
            <span>Bénin Assistance Multi Services</span>
            <span className="text-slate-400">•</span>
            <span className="text-blue-700 font-extrabold">« Le temps, l&apos;énergie et le confort »</span>
          </div>

          {/* Slogan Officiel - Typographie Géante & Ample */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 leading-[1.08]">
              Un seul contact, <br className="hidden sm:inline" />
              <span className="text-blue-600">plusieurs solutions.</span>
            </h1>

            <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-800 tracking-tight max-w-3xl mx-auto">
              Conciergerie &amp; Assistance, Facility Management et Planification Événementielle au Bénin.
            </p>
          </div>

          {/* Texte explicatif fluide, chaleureux et aéré */}
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto font-normal">
            Le temps est devenu un luxe. Vous vivez, vous travaillez, vous développez vos projets : BAMS s&apos;occupe de la coordination sur le terrain. Fini le stress de gérer une multitude d&apos;ouvriers et d&apos;intermédiaires : un interlocuteur unique prend en charge votre maison, vos bureaux, vos démarches ou vos réceptions à Cotonou et partout au Bénin.
          </p>

          {/* Boutons d'action généreux et directs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm sm:text-base px-8 py-4 rounded-2xl transition-all flex items-center justify-center space-x-2.5 shadow-lg shadow-emerald-600/20"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Discuter sur WhatsApp</span>
            </a>

            <a
              href={`tel:${BAMS_INFO.phone}`}
              className="w-full sm:w-auto bg-slate-900 hover:bg-black text-white font-bold text-sm sm:text-base px-7 py-4 rounded-2xl transition-all flex items-center justify-center space-x-2.5 shadow-md"
            >
              <Phone className="w-4 h-4 text-blue-400" />
              <span>Appeler le {BAMS_INFO.phoneDisplay}</span>
            </a>

            <Link
              href="/demande"
              className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-bold text-sm sm:text-base px-7 py-4 rounded-2xl transition-all flex items-center justify-center space-x-2"
            >
              <span>Déposer un besoin</span>
              <ArrowRight className="w-4 h-4 text-blue-600" />
            </Link>
          </div>

          {/* 3 Engagements simples présentés en ligne */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-4 text-xs sm:text-sm text-slate-600">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span>Un interlocuteur unique dédié</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span>Programme et tarif sur mesure</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span>Suivi transparent avec photos</span>
            </div>
          </div>

        </div>

        {/* GRANDE PHOTO PANORAMIQUE IMMERSIVE PLEINE LARGEUR */}
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-3xl sm:rounded-[2.5rem] overflow-hidden shadow-2xl bg-slate-900">
          <Image
            src="/images/facility_management_hero.jpeg"
            alt="Supervision technique d'immeuble et gestion professionnelle par les équipes BAMS au Bénin"
            fill
            priority
            className="object-cover object-top"
            sizes="(max-width: 1400px) 100vw, 1400px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6 sm:p-10 lg:p-12">
            <div className="text-white space-y-2 max-w-2xl">
              <span className="inline-block bg-blue-600/90 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full backdrop-blur-sm">
                Intervention réelle sur le terrain • Bénin 🇧🇯
              </span>
              <p className="text-base sm:text-xl lg:text-2xl font-black leading-tight text-white">
                Supervision, entretien et régie complète de vos espaces et projets.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
