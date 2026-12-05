import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PILLARS = [
  {
    id: "conciergerie",
    slug: "conciergerie",
    tag: "Intendance, démarches et diaspora",
    title: "Conciergerie & Assistance",
    image: "/images/conciergerie_assistance.jpeg",
    alt: "Un livreur BAMS remet colis et sacs à une cliente sur le pas de sa porte",
    subtitle: "Un relais de confiance pour votre quotidien et vos formalités.",
    description:
      "Vous manquez de temps, ou vous vivez à l'étranger ? BAMS prend en charge l'intendance de votre maison, vos courses, vos livraisons, et suit vos démarches auprès des administrations locales (notariat, cadastre, foncier, APIEx) avec un compte-rendu régulier.",
    features: [
      "Démarches administratives, légalisations et formalités foncières",
      "Livraisons, courses, réceptions et gestion des imprévus",
      "Un relais dédié pour la diaspora, avec suivi par photos et vidéos",
    ],
    cta: "Découvrir la conciergerie",
  },
  {
    id: "facility_management",
    slug: "facility-management",
    tag: "Maison, bureau et immeuble",
    title: "Facility Management",
    image: "/images/facility_management_immeuble.jpeg",
    alt: "Un responsable BAMS supervise nettoyage et interventions techniques dans le hall d'un immeuble",
    subtitle: "La gestion complète de votre cadre de vie ou de travail.",
    description:
      "Un seul interlocuteur coordonne tous les corps de métier pour que votre maison, vos bureaux ou votre immeuble restent en bon état, sans que vous ayez à lever le petit doigt.",
    features: [
      "Entretien et dépannages : climatisation, plomberie, électricité, nettoyage des cuves",
      "Gestion immobilière : suivi technique des locaux, des occupants et des loyers",
      "Projets et chantiers : rénovation, aménagement, énergie solaire, vidéosurveillance",
    ],
    cta: "Découvrir le facility management",
  },
  {
    id: "evenementiel",
    slug: "evenementiel",
    tag: "Mariages, réceptions et séminaires",
    title: "Planification Événementielle",
    image: "/images/planification_event.jpeg",
    alt: "Un régisseur BAMS coordonne une réception au coucher du soleil sur une terrasse",
    subtitle: "L'organisation et la régie de vos événements, de A à Z.",
    description:
      "Du mariage à la réception d'entreprise, BAMS sélectionne les traiteurs, décorateurs et techniciens son et lumière, puis place un régisseur sur place le jour J pour que vous profitiez de vos invités.",
    features: [
      "Organisation complète, scénographie et aménagement des espaces",
      "Sélection et coordination des prestataires : traiteur, son, décoration",
      "Un régisseur BAMS présent le jour J pour gérer chaque détail",
    ],
    cta: "Découvrir l'événementiel",
  },
];

export function ServicesGrid() {
  return (
    <section id="offres" className="bg-slate-100 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-16 sm:mb-24">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-blue-900 leading-tight">
            Ce que BAMS prend en charge pour vous
          </h2>
          <p className="mt-5 text-lg text-slate-700 leading-relaxed">
            Pas de forfait rigide, pas d&apos;intermédiaires dispersés : trois domaines, un seul interlocuteur qui coordonne tout.
          </p>
        </div>

        <div className="space-y-20 sm:space-y-28">
          {PILLARS.map((p, i) => (
            <article key={p.id} className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative aspect-[5/4] arch overflow-hidden rounded-b-3xl shadow-soft bg-slate-200">
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>

              <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <p className="text-sm font-semibold text-bamsRed-600">{p.tag}</p>
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-blue-900 mt-2 leading-tight">
                  {p.title}
                </h3>
                <p className="text-lg font-semibold text-slate-800 mt-3">{p.subtitle}</p>
                <p className="text-base text-slate-700 leading-relaxed mt-4 max-w-xl">{p.description}</p>

                <ul className="mt-6 space-y-3 max-w-xl">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-slate-800">
                      <span aria-hidden className="mt-2.5 h-0.5 w-5 bg-gold-500 shrink-0" />
                      <span className="leading-snug">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    href={`/offres/${p.slug}`}
                    className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white font-bold px-6 py-3.5 rounded-full transition-colors"
                  >
                    {p.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/demande?offre=${p.id}`}
                    className="font-bold text-blue-700 hover:text-blue-900 underline underline-offset-4"
                  >
                    Demander ce service
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
