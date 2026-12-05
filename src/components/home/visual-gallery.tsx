import React from "react";
import Image from "next/image";

const SHOTS = [
  {
    src: "/images/facility_recurrent_maintenance.jpeg",
    alt: "Techniciens BAMS en intervention sur la climatisation et les installations d'un intérieur",
    title: "Entretien et dépannage",
    text: "Climatisation, plomberie, électricité : les bons artisans, au bon moment.",
    className: "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto",
  },
  {
    src: "/images/event_coordination.jpeg",
    alt: "Un régisseur BAMS vérifie la mise en place d'une salle de réception avec l'équipe",
    title: "Régie d'événements",
    text: "Avant l'arrivée des invités, tout est vérifié.",
    className: "aspect-[4/3]",
  },
  {
    src: "/images/facility_management_hero.jpeg",
    alt: "Supervision du hall d'un immeuble : nettoyage, accueil et maintenance technique",
    title: "Gestion d'immeuble",
    text: "Nettoyage, accueil et maintenance sous un même suivi.",
    className: "aspect-[4/3]",
  },
  {
    src: "/images/event_reception_rooftop.jpeg",
    alt: "Dîner de réception sur une terrasse au coucher du soleil",
    title: "Des réceptions réussies",
    text: "Vous profitez de vos invités, nous gérons le reste.",
    className: "md:col-span-3 aspect-[16/9] md:aspect-[21/8]",
  },
];

export function VisualGallery() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-blue-900 leading-tight">
            Sur le terrain, au quotidien
          </h2>
          <p className="mt-5 text-lg text-slate-700 leading-relaxed">
            Des équipes organisées, des interventions suivies, des comptes-rendus avec photos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {SHOTS.map((s) => (
            <figure key={s.src} className={`relative overflow-hidden rounded-3xl bg-slate-200 group ${s.className}`}>
              <Image
                src={s.src}
                alt={s.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-blue-950/85 via-blue-950/40 to-transparent text-white">
                <p className="font-display text-xl font-bold">{s.title}</p>
                <p className="text-sm text-blue-50/90 mt-1 max-w-md">{s.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
