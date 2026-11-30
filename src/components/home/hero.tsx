"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, MessageSquare, Check } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export function Hero() {
  const directWhatsAppUrl = buildWhatsAppUrl(
    BAMS_INFO.whatsappPhone,
    "Bonjour BAMS, je souhaite échanger avec vous pour un besoin à Cotonou ou au Bénin."
  );

  return (
    <section className="bg-white border-b border-slate-200 pt-8 pb-14 sm:pt-12 sm:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            
            {/* Devise officielle - simple, élégante et sobre */}
            <div className="inline-block bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold px-3.5 py-1.5 rounded-full">
              Bénin Assistance Multi Services • <span className="text-blue-700">« Le temps, l&apos;énergie et le confort »</span>
            </div>

            {/* Titre Principal & Slogan */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.12]">
                Un seul contact, <br />
                <span className="text-blue-600">plusieurs solutions.</span>
              </h1>
              <p className="text-base sm:text-xl font-bold text-slate-800">
                La gestion de votre maison, de votre bureau ou de votre immeuble au Bénin.
              </p>
            </div>

            {/* Texte d'explication concret et humain */}
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl font-normal">
              Le temps est devenu un luxe. Vous vivez, vous travaillez, vous développez vos projets : BAMS s&apos;occupe du reste. 
              Finie la dispersion entre ouvriers, artisans et démarches : un coordinateur BAMS dédié organise et suit chaque intervention pour vous.
            </p>

            {/* 3 Garanties concrètes (pas de stats artificielles) */}
            <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700 font-medium">
              <div className="flex items-center space-x-2.5">
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-black shrink-0">✓</span>
                <span><strong>Un interlocuteur unique</strong> pour tous vos prestataires et artisans.</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-black shrink-0">✓</span>
                <span><strong>Un programme sur mesure</strong> adapté à vos besoins réels, jamais un forfait imposé.</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-black shrink-0">✓</span>
                <span><strong>Suivi transparent avec photos</strong> pour les résidents comme pour la diaspora.</span>
              </div>
            </div>

            {/* Boutons d'action directs et simples */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all flex items-center justify-center space-x-2 shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Discuter sur WhatsApp</span>
              </a>

              <a
                href={`tel:${BAMS_INFO.phone}`}
                className="bg-slate-900 hover:bg-black text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all flex items-center justify-center space-x-2 shadow-sm"
              >
                <Phone className="w-4 h-4 text-blue-400" />
                <span>Appeler le {BAMS_INFO.phoneDisplay}</span>
              </a>

              <Link
                href="/demande"
                className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-sm px-5 py-3.5 rounded-xl transition-all flex items-center justify-center space-x-1.5"
              >
                <span>Déposer un besoin</span>
                <ArrowRight className="w-3.5 h-3.5 text-blue-600" />
              </Link>
            </div>

          </div>

          {/* Hero Right: Real photograph of high quality */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-3 sm:p-4 shadow-sm space-y-3">
              
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-200">
                <Image
                  src="/images/facility_management_hero.jpeg"
                  alt="Supervision technique et gestion de bâtiment par BAMS"
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 500px"
                />
              </div>

              <div className="p-2 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase text-blue-700 tracking-wider">
                    Présence sur le terrain
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-900">
                    Cotonou &amp; Bénin
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Coordination rigoureuse de vos installations, maintenance, propreté et démarches avec un compte-rendu clair.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
