import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Home, Sparkles, Calendar, CheckCircle2, ArrowRight } from "lucide-react";

export function UseCases() {
  const cases = [
    {
      icon: <Home className="w-5 h-5 text-blue-600" />,
      tag: "Maisons & Résidences",
      image: "/images/famille_confort_temps.jpeg",
      imageAlt: "Famille africaine profitant sereinement de sa maison bien entretenue",
      title: "Pour votre maison et votre famille",
      problem: "Climatiseurs en panne, plomberie qui fuit, nettoyage à organiser... Vous manquez de temps et vous êtes fatigué de négocier avec des techniciens indisponibles.",
      solution: "BAMS vous assigne un coordinateur unique. Nous inspectons votre logement, organisons les dépannages et entretenons votre cadre de vie au quotidien.",
      category: "facility_management",
      cta: "Organiser l'entretien de ma maison"
    },
    {
      icon: <Sparkles className="w-5 h-5 text-blue-600" />,
      tag: "Démarches & Diaspora",
      image: "/images/conciergerie_assistance.jpeg",
      imageAlt: "Conciergerie et Assistance BAMS - Intendance, livraisons et démarches au Bénin",
      title: "Pour vos démarches et l'intendance",
      problem: "Vous vivez à l'étranger ou vous êtes très occupé : vous avez besoin d'un relais de confiance au Bénin pour des démarches, récupérer des documents ou surveiller un chantier.",
      solution: "BAMS prend en charge vos formalités administratives, vos livraisons et l'intendance de vos biens avec des comptes-rendus photo clairs et réguliers.",
      category: "conciergerie",
      cta: "Confier une démarche ou intendance"
    },
    {
      icon: <Calendar className="w-5 h-5 text-blue-600" />,
      tag: "Événements & Réceptions",
      image: "/images/event_reception_rooftop.jpeg",
      imageAlt: "Réception de mariage et banquet en terrasse au coucher du soleil",
      title: "Pour vos réceptions et événements",
      problem: "Mariage, anniversaire, séminaire d'entreprise : coordonner le traiteur, le son, la décoration et les imprévus est une source immense de stress.",
      solution: "BAMS planifie tout et place un régisseur dédié sur place le Jour J. Vous profitez pleinement de vos invités sans vous soucier de la logistique.",
      category: "evenementiel",
      cta: "Préparer un événement"
    }
  ];

  return (
    <section className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white">
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200">
          Des situations réelles
        </span>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          À qui s&apos;adresse BAMS ?
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto font-normal">
          Que vous soyez un particulier, un chef d&apos;entreprise ou membre de la diaspora, voici comment nous intervenons à vos côtés.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {cases.map((item, idx) => (
          <div
            key={idx}
            className="bg-slate-50 border border-slate-200 rounded-3xl overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-all shadow-sm"
          >
            {/* Image naturelle sans coupure des visages */}
            <div className="relative aspect-[16/10] sm:aspect-video w-full overflow-hidden bg-slate-100">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full border border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-800 shadow-sm">
                {item.tag}
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <h3 className="text-base sm:text-lg font-black text-slate-900">
                  {item.title}
                </h3>

                <div className="space-y-2.5 text-xs">
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 text-slate-600 space-y-1">
                    <span className="text-[10px] font-extrabold uppercase text-slate-400 block tracking-wider">
                      La difficulté courante :
                    </span>
                    <p className="leading-relaxed">{item.problem}</p>
                  </div>

                  <div className="p-3.5 bg-blue-50/70 rounded-xl border border-blue-200 text-slate-800 space-y-1">
                    <div className="flex items-center space-x-1.5 text-blue-700 font-extrabold text-[10px] uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>Ce que fait BAMS :</span>
                    </div>
                    <p className="leading-relaxed font-medium">{item.solution}</p>
                  </div>
                </div>
              </div>

              <div className="pt-3">
                <Link
                  href={`/demande?offre=${item.category}`}
                  className="w-full bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold py-3 rounded-xl text-xs flex items-center justify-center space-x-2 transition-colors shadow-sm"
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-blue-600" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
