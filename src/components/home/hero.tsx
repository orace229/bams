import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export function Hero() {
  const whatsappUrl = buildWhatsAppUrl(
    BAMS_INFO.whatsappPhone,
    "Bonjour BAMS, je souhaite échanger avec vous pour un besoin à Cotonou ou au Bénin."
  );

  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-16 sm:pb-24 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div className="lg:col-span-7 hero-rise">
          <p className="text-sm sm:text-base font-semibold text-blue-700 mb-5">
            Conciergerie, facility management et événementiel au Bénin
          </p>
          <h1 className="font-display text-5xl sm:text-6xl xl:text-7xl font-extrabold text-blue-900 leading-[1.02]">
            Un seul contact.
            <br />
            Plusieurs solutions.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-slate-700 leading-relaxed max-w-xl">
            Vous vivez, vous travaillez, vous construisez. BAMS s&apos;occupe de votre maison, de vos bureaux, de vos démarches et de vos réceptions, à Cotonou et partout au Bénin, depuis le Bénin ou depuis l&apos;étranger.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <Link
              href="/demande"
              className="inline-flex items-center justify-center bg-bamsRed-600 hover:bg-bamsRed-700 text-white font-bold text-base px-8 py-4 rounded-full transition-colors"
            >
              Déposer un besoin
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 font-bold text-base px-7 py-4 rounded-full transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-emerald-600" />
              Écrire sur WhatsApp
            </a>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-slate-600">
            <Phone className="w-4 h-4 text-blue-600" />
            Ou appelez le{" "}
            <a href={`tel:${BAMS_INFO.phoneTel}`} className="font-bold text-slate-900 hover:text-blue-700">
              {BAMS_INFO.phoneDisplay}
            </a>
          </p>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="relative aspect-[4/5] sm:aspect-[5/6] arch overflow-hidden rounded-b-3xl shadow-soft bg-slate-200">
            <Image
              src="/images/famille_confort_temps.jpeg"
              alt="Une famille détendue dans son salon, libérée des tracas de l'entretien de la maison"
              fill
              priority
              className="object-cover object-[50%_40%]"
              sizes="(max-width: 1024px) 90vw, 42vw"
            />
          </div>
          <div className="absolute -bottom-5 left-4 sm:-left-6 bg-blue-900 text-white rounded-2xl px-5 py-4 max-w-[15rem] shadow-soft">
            <p className="font-display text-lg font-bold leading-snug">Le temps, l&apos;énergie et le confort.</p>
            <p className="text-sm text-blue-100/80 mt-1">Retour sous 30 minutes.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
