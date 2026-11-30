import React, { Suspense } from "react";
import Image from "next/image";
import { MultiStepIntakeForm } from "@/components/intake/multi-step-form";
import { BAMS_INFO } from "@/lib/constants";
import { Phone, MessageSquare, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

export const metadata = {
  title: "Demande d'intervention & Diagnostic — BAMS Bénin",
  description: "Exprimez votre besoin en Conciergerie & Assistance, Facility Management ou Planification Événementielle. Un coordinateur BAMS vous répond avec une solution adaptée.",
};

export default async function DemandePage({
  searchParams,
}: {
  searchParams?: Promise<{ offre?: string; solution?: string }>;
}) {
  const params = await searchParams;
  const offreParam = params?.offre as any;

  const directWhatsAppUrl = buildWhatsAppUrl(
    BAMS_INFO.whatsappPhone,
    "Bonjour BAMS, je souhaite vous exposer directement un besoin pour une intervention à Cotonou ou au Bénin."
  );

  return (
    <div className="bg-slate-50/50 min-h-screen py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Header humain et accueillant */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-block bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold px-3.5 py-1.5 rounded-full">
            Bénin Assistance Multi Services • Contact direct
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Comment pouvons-nous vous aider ?
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Remplissez ce formulaire en 1 minute ou écrivez-nous directement sur WhatsApp. Un interlocuteur unique prend en charge votre besoin.
          </p>
        </div>

        {/* 2 Colonnes : Présentation humaine avec photo à gauche, formulaire direct à droite */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Colonne gauche : Réassurance, photo et contact direct */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Grande photo authentique de nos équipes */}
            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
              <div className="relative aspect-[4/3] w-full bg-slate-100">
                <Image
                  src="/images/facility_recurrent_maintenance.jpeg"
                  alt="Technicien BAMS réalisant un entretien d'installation"
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 450px"
                />
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-center space-x-2 text-blue-700 font-bold text-xs uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Présence réelle sur le terrain</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Qu&apos;il s&apos;agisse d&apos;une panne urgente, de l&apos;entretien périodique d&apos;un bâtiment ou d&apos;une intendance personnelle, nos techniciens et coordinateurs interviennent avec sérieux et rigueur.
                </p>
              </div>
            </div>

            {/* Carte de contact instantané */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 space-y-4 shadow-md">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                Vous préférez un contact direct ?
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Notre équipe est à votre disposition par message WhatsApp ou par appel téléphonique.
              </p>
              <div className="space-y-2.5 pt-1">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Écrire sur WhatsApp (01 41 26 33 72)</span>
                </a>

                <a
                  href={`tel:${BAMS_INFO.phone}`}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-colors border border-slate-700"
                >
                  <Phone className="w-4 h-4 text-blue-400" />
                  <span>Appeler le {BAMS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* 3 Engagements simples */}
            <div className="p-5 bg-white border border-slate-200 rounded-3xl space-y-3 text-xs text-slate-700">
              <div className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span><strong>Réactivité rapide :</strong> nous vous recontactons au plus vite après réception de votre demande.</span>
              </div>
              <div className="flex items-start space-x-2.5">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span><strong>Devis clair et transparent :</strong> pas de frais cachés, vous validez avant toute intervention.</span>
              </div>
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span><strong>Suivi personnalisé :</strong> un coordinateur unique vous accompagne jusqu&apos;à la fin de la mission.</span>
              </div>
            </div>

          </div>

          {/* Colonne droite : Formulaire */}
          <div className="lg:col-span-7">
            <Suspense fallback={<div className="text-center py-12 text-sm text-slate-500">Chargement du formulaire...</div>}>
              <MultiStepIntakeForm initialCategory={offreParam} />
            </Suspense>
          </div>

        </div>

      </div>
    </div>
  );
}
