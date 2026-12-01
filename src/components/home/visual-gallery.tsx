import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageSquare, Phone } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export function VisualGallery() {
  const directWhatsAppUrl = buildWhatsAppUrl(
    BAMS_INFO.whatsappPhone,
    "Bonjour BAMS, je vous contacte après avoir vu votre site pour un échange direct."
  );

  return (
    <section className="py-20 sm:py-28 bg-slate-50/70 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-20">
        
        {/* Titre ample et soigné */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-4 py-1.5 rounded-full border border-blue-200">
            Aperçu de nos interventions
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Le terrain en images réelles
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            BAMS, ce sont des équipes mobilisées chaque jour sur le terrain à Cotonou et partout au Bénin pour veiller sur vos bâtiments, votre confort et vos réceptions.
          </p>
        </div>

        {/* Galerie Photos Plein Format */}
        <div className="space-y-6 sm:space-y-8">
          
          {/* Photo 1 : Grand bandeau Maintenance Technique */}
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-3xl sm:rounded-[2.5rem] overflow-hidden shadow-xl bg-slate-900 group">
            <Image
              src="/images/facility_recurrent_maintenance.jpeg"
              alt="Techniciens BAMS effectuant l'entretien d'installations techniques"
              fill
              className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1400px) 100vw, 1400px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6 sm:p-10">
              <div className="text-white space-y-1.5 max-w-xl">
                <span className="bg-blue-600 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  Maintenance &amp; Dépannages
                </span>
                <h3 className="text-lg sm:text-2xl font-black">
                  Électricité, climatisation, plomberie et révision générale
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 font-normal">
                  Des techniciens certifiés pour assurer la continuité de service de votre cadre de vie ou de travail.
                </p>
              </div>
            </div>
          </div>

          {/* Photos 2 & 3 : Deux grands formats côte-à-côte */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            
            {/* Confort résidentiel & famille */}
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl bg-slate-900 group">
              <Image
                src="/images/famille_confort_temps.jpeg"
                alt="Famille profitant sereinement de sa maison"
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6 sm:p-8">
                <div className="text-white space-y-1 max-w-sm">
                  <span className="bg-slate-900/90 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    Sérénité Familiale
                  </span>
                  <h3 className="text-base sm:text-xl font-black">
                    Retrouver du temps pour l&apos;essentiel
                  </h3>
                  <p className="text-xs text-slate-200 font-normal">
                    Déléguez l&apos;intendance, l&apos;entretien et les corvées pour savourer votre chez-vous.
                  </p>
                </div>
              </div>
            </div>

            {/* Supervision de chantiers & immeuble */}
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl bg-slate-900 group">
              <Image
                src="/images/facility_management_immeuble.jpeg"
                alt="Supervision d'immeuble et gestion technique"
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6 sm:p-8">
                <div className="text-white space-y-1 max-w-sm">
                  <span className="bg-slate-900/90 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    Gestion Immobilière
                  </span>
                  <h3 className="text-base sm:text-xl font-black">
                    Suivi technique et préservation du patrimoine
                  </h3>
                  <p className="text-xs text-slate-200 font-normal">
                    Supervision régulière des biens avec photos et comptes-rendus pour propriétaires et diaspora.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Photo 4 : Grand bandeau Réception Événementielle */}
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-3xl sm:rounded-[2.5rem] overflow-hidden shadow-xl bg-slate-900 group">
            <Image
              src="/images/event_reception_rooftop.jpeg"
              alt="Réception de prestige et banquet au coucher du soleil"
              fill
              className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1400px) 100vw, 1400px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6 sm:p-10">
              <div className="text-white space-y-1.5 max-w-xl">
                <span className="bg-blue-600 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  Événements BAMS
                </span>
                <h3 className="text-lg sm:text-2xl font-black">
                  Mariages, galas et banquets d&apos;exception
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 font-normal">
                  Une coordination complète avec régisseur sur place pour des moments inoubliables.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Bandeau d'échange direct sous la galerie */}
        <div className="p-8 sm:p-12 bg-white border border-slate-200 rounded-3xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg sm:text-2xl font-black text-slate-900">
              Vous avez un projet ou un besoin particulier ?
            </h4>
            <p className="text-sm text-slate-600">
              Discutez directement avec notre coordinateur au <strong>{BAMS_INFO.phoneDisplay}</strong> ou sur WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors flex items-center justify-center space-x-2 shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Échanger sur WhatsApp</span>
            </a>

            <Link
              href="/demande"
              className="bg-slate-900 hover:bg-black text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors flex items-center justify-center space-x-2"
            >
              <span>Déposer un besoin</span>
              <ArrowRight className="w-4 h-4 text-blue-400" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
