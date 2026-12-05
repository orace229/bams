"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { intakeSchema, IntakeFormData } from "@/lib/validations/intake-schema";
import { buildWhatsAppUrl } from "@/lib/utils";
import { BAMS_INFO } from "@/lib/constants";
import { 
  CheckCircle2, 
  Send, 
  MessageSquare, 
  Phone, 
  Building2, 
  Sparkles, 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  FileText,
  HelpCircle,
  ShieldCheck
} from "lucide-react";

interface IntakeFormProps {
  initialCategory?: "consulting" | "facility_management" | "conciergerie" | "evenementiel" | "sur_mesure";
}

export function MultiStepIntakeForm({ initialCategory }: IntakeFormProps) {
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submittedData, setSubmittedData] = useState<(IntakeFormData & { ref_id: string | null }) | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IntakeFormData>({
    resolver: zodResolver(intakeSchema),
    defaultValues: {
      category: (initialCategory === "consulting" ? "conciergerie" : initialCategory) || "facility_management",
      urgency: "standard",
      location: "cotonou",
      preferred_contact: "whatsapp",
      description: "",
      client_name: "",
      client_phone: "",
      client_email: "",
    }
  });

  useEffect(() => {
    if (initialCategory) {
      const normalized = initialCategory === "consulting" ? "conciergerie" : initialCategory;
      setValue("category", normalized);
    }
  }, [initialCategory, setValue]);

  const selectedCategory = watch("category");
  const selectedLocation = watch("location");
  const selectedUrgency = watch("urgency");

  const onSubmit = async (data: IntakeFormData) => {
    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json().catch(() => ({}));

      if (!res.ok || !result.success) {
        setSubmitError(
          result.error ||
            `L'envoi a échoué. Contactez-nous directement au ${BAMS_INFO.phoneDisplay} (appel ou WhatsApp).`
        );
        return;
      }
      // La référence est attribuée par le serveur ; null si seule l'alerte équipe est partie
      setSubmittedData({ ...data, ref_id: result.ref_id ?? null });
    } catch (err) {
      console.error("Submission error:", err);
      setSubmitError(
        `Connexion impossible. Vérifiez votre réseau, ou contactez-nous au ${BAMS_INFO.phoneDisplay} (appel ou WhatsApp).`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case "conciergerie":
      case "consulting": return "Conciergerie & Assistance";
      case "facility_management": return "Facility Management (Maison, bureau, immeuble)";
      case "evenementiel": return "Planification Événementielle";
      default: return "Autre / Sur-Mesure";
    }
  };

  const getUrgencyLabel = (urg: string) => {
    switch (urg) {
      case "urgent": return "Urgent (Sous 24h)";
      case "planned": return "Projet planifié (À moyen terme)";
      default: return "Standard (Sous 48h)";
    }
  };

  const getLocationLabel = (loc: string) => {
    switch (loc) {
      case "cotonou": return "Cotonou";
      case "calavi": return "Abomey-Calavi";
      case "portonovo": return "Porto-Novo";
      case "parakou": return "Parakou";
      case "diaspora": return "Diaspora (International)";
      default: return "Autre région au Bénin";
    }
  };

  return (
    <div className="w-full">
      {submittedData ? (
        /* Confirmation écran client chaleureuse et concrète */
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-lg text-center space-y-6 max-w-2xl mx-auto">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
              Votre demande a bien été reçue !
            </h3>
            <p className="text-sm text-slate-600 max-w-lg mx-auto">
              Un coordinateur BAMS a été notifié de votre besoin. Nous prenons contact avec vous dans les plus brefs délais pour organiser l&apos;intervention.
            </p>
          </div>

          {/* Récapitulatif simple et lisible */}
          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 text-left space-y-3 text-xs sm:text-sm">
            <div className="flex justify-between items-center border-b border-slate-200 pb-2.5">
              <span className="text-xs font-bold text-slate-500">Référence de votre dossier :</span>
              <span className="font-mono font-black text-blue-700 text-base">{submittedData.ref_id ?? "Communiquée par le Call Center"}</span>
            </div>
            <div className="space-y-1.5 text-slate-700 text-xs">
              <p><strong className="text-slate-900">Service :</strong> {getCategoryLabel(submittedData.category)}</p>
              <p><strong className="text-slate-900">Localisation :</strong> {getLocationLabel(submittedData.location)}</p>
              <p><strong className="text-slate-900">Contact :</strong> {submittedData.client_name} ({submittedData.client_phone})</p>
              <p><strong className="text-slate-900">Délai souhaité :</strong> {getUrgencyLabel(submittedData.urgency)}</p>
            </div>
          </div>

          {/* Boutons d'action immédiats */}
          <div className="space-y-3 pt-2">
            <a
              href={buildWhatsAppUrl(
                BAMS_INFO.whatsappPhone,
                `Bonjour BAMS,\n\nJe viens de soumettre ma demande sur le site (Dossier : *${submittedData.ref_id ?? "en cours d'attribution"}*).\n\n- Nom : ${submittedData.client_name}\n- Service : ${getCategoryLabel(submittedData.category)}\n- Ville : ${getLocationLabel(submittedData.location)}\n- Besoin : ${submittedData.description}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 text-sm"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Échanger tout de suite sur WhatsApp</span>
            </a>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${BAMS_INFO.phoneTel}`}
                className="flex-1 bg-slate-900 hover:bg-black text-white font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center space-x-2 text-xs"
              >
                <Phone className="w-4 h-4 text-blue-400" />
                <span>Appeler le {BAMS_INFO.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => setSubmittedData(null)}
                className="flex-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-bold py-3 px-4 rounded-xl transition-colors text-xs"
              >
                Envoyer une autre demande
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Formulaire complet en une seule étape claire et humaine */
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
          
          {/* Section 1: Choix du service */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">1</span>
              <h3 className="text-base font-black text-slate-900">
                Quel service recherchez-vous ?
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { 
                  id: "conciergerie", 
                  title: "1. Conciergerie & Assistance", 
                  desc: "Intendance, courses, démarches administratives, aide au quotidien.",
                  icon: <Sparkles className="w-5 h-5" /> 
                },
                { 
                  id: "facility_management", 
                  title: "2. Facility Management", 
                  desc: "Maison, bureaux, immeubles : entretien, clim, électricité, plomberie.",
                  icon: <Building2 className="w-5 h-5" /> 
                },
                { 
                  id: "evenementiel", 
                  title: "3. Planification Événementielle", 
                  desc: "Mariages, séminaires, fêtes : organisation de A à Z.",
                  icon: <Calendar className="w-5 h-5" /> 
                },
              ].map((item) => {
                const isSelected = selectedCategory === item.id;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setValue("category", item.id as any)}
                    className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-2.5 ${
                      isSelected
                        ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/20"
                        : "bg-slate-50 text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-100/70"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className={isSelected ? "text-white" : "text-blue-600"}>
                        {item.icon}
                      </span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-white" />}
                    </div>
                    <div>
                      <p className="text-xs font-black">{item.title}</p>
                      <p className={`text-[11px] leading-snug mt-1 ${isSelected ? "text-blue-100" : "text-slate-500"}`}>
                        {item.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
            {errors.category && (
              <p className="text-xs text-red-600 font-medium">{errors.category.message}</p>
            )}
          </div>

          {/* Section 2: Vos coordonnées directes */}
          <div className="space-y-4 pt-2 border-t border-slate-100">
            <div className="flex items-center space-x-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">2</span>
              <h3 className="text-base font-black text-slate-900">
                Vos coordonnées
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Nom et Prénom *
                </label>
                <input
                  type="text"
                  placeholder="Ex: Patrice K."
                  {...register("client_name")}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />
                {errors.client_name && (
                  <p className="text-xs text-red-600 mt-1">{errors.client_name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Numéro de téléphone / WhatsApp *
                </label>
                <input
                  type="tel"
                  placeholder="Ex: 01 41 26 33 72 ou +229..."
                  {...register("client_phone")}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />
                {errors.client_phone && (
                  <p className="text-xs text-red-600 mt-1">{errors.client_phone.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Ville ou Zone géographique *
                </label>
                <select
                  {...register("location")}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                >
                  <option value="cotonou">Cotonou (Haie Vive, Cadjèhoun, Akpakpa, etc.)</option>
                  <option value="calavi">Abomey-Calavi &amp; environs</option>
                  <option value="portonovo">Porto-Novo &amp; Ouémé</option>
                  <option value="parakou">Parakou / Nord Bénin</option>
                  <option value="autre_benin">Autre ville au Bénin</option>
                  <option value="diaspora">Diaspora béninoise (France, USA, Canada, Afrique...)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Email <span className="text-slate-400 font-normal">(facultatif)</span>
                </label>
                <input
                  type="email"
                  placeholder="Ex: contact@exemple.com"
                  {...register("client_email")}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Votre besoin */}
          <div className="space-y-4 pt-2 border-t border-slate-100">
            <div className="flex items-center space-x-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">3</span>
              <h3 className="text-base font-black text-slate-900">
                Décrivez votre situation ou votre demande
              </h3>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Précisez ce dont vous avez besoin *
              </label>
              <textarea
                rows={4}
                placeholder="Exemple : Bonjour, j'ai besoin d'une révision complète de la climatisation de notre bureau ainsi que d'un nettoyage avant notre rentrée la semaine prochaine..."
                {...register("description")}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
              {errors.description && (
                <p className="text-xs text-red-600 mt-1">{errors.description.message}</p>
              )}
            </div>

            {/* Délai / Urgence sobre */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Délai d&apos;intervention souhaité
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: "standard", label: "Standard", desc: "Dans les 48 heures" },
                  { id: "urgent", label: "Urgent", desc: "Dans les 24 heures" },
                  { id: "planned", label: "Planifié", desc: "Date ultérieure / Devis préalable" },
                ].map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setValue("urgency", item.id as any)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selectedUrgency === item.id
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <p className="text-xs font-bold">{item.label}</p>
                    <p className={`text-[11px] ${selectedUrgency === item.id ? "text-slate-300" : "text-slate-500"}`}>
                      {item.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Champ piège anti-robots (invisible pour les humains) */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            {...register("website")}
          />

          {submitError && (
            <div role="alert" className="p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-800 font-medium">
              {submitError}
            </div>
          )}

          {/* Bouton de validation simple et direct */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Vos coordonnées sont protégées et traitées uniquement par l&apos;équipe BAMS.</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-black px-8 py-3.5 rounded-xl shadow-lg shadow-blue-600/20 text-sm flex items-center justify-center space-x-2 transition-all disabled:opacity-70"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? "Envoi en cours..." : "Envoyer ma demande"}</span>
            </button>
          </div>

        </form>
      )}
    </div>
  );
}
