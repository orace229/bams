import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, MessageSquare } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export function VisualGallery() {
  const directWhatsAppUrl = buildWhatsAppUrl(
    BAMS_INFO.whatsappPhone,
    "Bonjour BAMS, je vous contacte après avoir vu votre site pour un échange direct."
  );

  const photos = [
    {
      src: "/images/facility_recurrent_maintenance.jpeg",
      alt: "Techniciens en maintenance d'installations",
      title: "Maintenance & Dépannages au Quotidien",
      tag: "Entretien technique",
      desc: "Électricité, plomberie, climatisation, propreté et nettoyage des tanks d'eau.",
      span: "lg:col-span-7",
      aspect: "aspect-[16/10]",
    },
    {
      src: "/images/facility_management_immeuble.jpeg",
      alt: "Supervision d'immeuble et gestion de chantiers à Cotonou",
      title: "Gestion d'Immeubles & Chantiers",
      tag: "Patrimoine & Locaux",
      desc: "Supervision technique des biens, suivi des occupants et des travaux avec photos datées.",
      span: "lg:col-span-5",
      aspect: "aspect-square sm:aspect-[4/3] lg:aspect-square",
    },
    {
      src: "/images/famille_confort_temps.jpeg",
      alt: "Famille détendue dans un salon confortable",
      title: "Retrouver du Temps pour l'Essentiel",
      tag: "Cadre de vie",
      desc: "Confiez l'intendance et l'entretien de votre maison à une équipe de confiance.",
      span: "lg:col-span-5",
      aspect: "aspect-square sm:aspect-[4/3] lg:aspect-square",
    },
    {
      src: "/images/event_reception_rooftop.jpeg",
      alt: "Réception et fête en terrasse",
      title: "Réceptions & Grands Moments",
      tag: "Événements BAMS",
      desc: "Coordination traiteurs, son, décoration et présence d'un régisseur le Jour J.",
      span: "lg:col-span-7",
      aspect: "aspect-[16/10]",
    },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-slate-50 border-y border-slate-200">
      
      {/* Header - Simple, chaleureux et direct */}
      <div className="max-w-3xl mb-10 sm:mb-14 space-y-2 text-left">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
          En images
        </span>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Nos interventions sur le terrain au Bénin
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
          Quelques aperçus concrets de nos équipes, de nos chantiers et des résidences que nous entretenons et gérons à Cotonou et ses environs.
        </p>
      </div>

      {/* Grid of Large Photos */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {photos.map((item, idx) => (
          <div
            key={idx}
            className={`${item.span} relative rounded-3xl overflow-hidden border border-slate-200 shadow-sm group bg-white flex flex-col justify-between`}
          >
            <div className={`relative ${item.aspect} w-full overflow-hidden bg-slate-100`}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              
              <div className="absolute top-4 left-4">
                <span className="bg-slate-900/90 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  {item.tag}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <h3 className="text-base sm:text-lg font-black leading-tight">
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

      {/* Human Contact Banner under Gallery */}
      <div className="mt-8 p-6 sm:p-7 bg-white border border-slate-200 rounded-3xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-left space-y-1">
          <h4 className="text-sm sm:text-base font-black text-slate-900">
            Vous avez un projet ou un besoin particulier ?
          </h4>
          <p className="text-xs sm:text-sm text-slate-600">
            Contactez notre coordinateur au <strong>{BAMS_INFO.phoneDisplay}</strong> pour en parler simplement.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto shrink-0">
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-initial bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center space-x-1.5 transition-colors shadow-sm"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>

          <Link
            href="/demande"
            className="flex-1 sm:flex-initial bg-slate-900 hover:bg-black text-white font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center space-x-1.5 transition-colors"
          >
            <span>Déposer un besoin ➔</span>
          </Link>
        </div>
      </div>

    </section>
  );
}
