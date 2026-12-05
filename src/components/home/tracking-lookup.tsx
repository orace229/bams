"use client";

import React, { useState } from "react";
import { Search, ShieldCheck, Clock, MessageSquare, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

interface FoundRecord {
  ref_id: string;
  category: string;
  status: "pending" | "in_progress" | "completed" | "cancelled";
  urgency: string;
  location: string;
  created_at: string;
}

export function TrackingLookup() {
  const [refInput, setRefInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ found: boolean; data?: FoundRecord; error?: string } | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanRef = refInput.trim().toUpperCase();
    if (!cleanRef || !phoneInput.trim()) return;

    setIsLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/tracking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ref: cleanRef, phone: phoneInput.trim() }),
      });
      const data = await res.json();

      if (res.ok && data.found) {
        setResult({ found: true, data: data.request });
      } else {
        setResult({ found: false, error: data.message || data.error || "Aucun dossier trouvé." });
      }
    } catch (err) {
      setResult({ found: false, error: "Erreur réseau lors de la vérification." });
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <span className="bg-amber-100 text-amber-800 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            En attente de qualification
          </span>
        );
      case "in_progress":
        return (
          <span className="bg-blue-100 text-blue-800 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            Intervention en cours
          </span>
        );
      case "completed":
        return (
          <span className="bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Prestation clôturée
          </span>
        );
      case "cancelled":
        return (
          <span className="bg-slate-200 text-slate-700 font-medium px-3 py-1 rounded-full text-xs">
            Demande annulée
          </span>
        );
      default:
        return <span className="text-xs">{status}</span>;
    }
  };

  const getWhatsAppQueryUrl = (ref: string) => {
    return buildWhatsAppUrl(
      BAMS_INFO.whatsappPhone,
      `Bonjour BAMS Call Center,\n\nJe souhaite un point de situation sur mon dossier référence *${ref}*.\n\nMerci pour votre retour.`
    );
  };

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
        
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-2">
          <span className="text-[10px] sm:text-xs font-bold text-blue-700 bg-blue-100/70 px-3 py-1 rounded-full border border-blue-200">
            Espace Suivi Dossier
          </span>
          <h2 className="text-xl sm:text-3xl font-black text-slate-900">
            Vous avez déjà déposé une demande ?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Entrez votre numéro de référence (ex: <code className="bg-white px-2 py-0.5 rounded border border-slate-200 font-mono text-blue-600 font-bold">BAMS-2026-K7M3QX</code>) et le numéro de téléphone utilisé lors de la demande pour connaître l&apos;état d&apos;avancement de votre intervention.
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSearch} className="max-w-xl mx-auto flex flex-col gap-2.5">
          <div className="relative flex-grow">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              value={refInput}
              onChange={(e) => setRefInput(e.target.value)}
              placeholder="Ex: BAMS-2026-K7M3QX"
              className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500 font-medium"
            />
          </div>
          <input
            type="tel"
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
            placeholder="Votre téléphone (celui de la demande)"
            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-blue-600/20 shrink-0 flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Recherche...</span>
              </>
            ) : (
              <span>Vérifier le statut</span>
            )}
          </button>
        </form>

        {/* Result Found */}
        {result?.found && result.data && (
          <div className="mt-8 max-w-xl mx-auto bg-white border border-blue-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] text-slate-400 font-extrabold tracking-wider block">Référence Vérifiée</span>
                <span className="text-base font-black text-blue-600 font-mono">{result.data.ref_id}</span>
              </div>
              <div>{getStatusBadge(result.data.status)}</div>
            </div>

            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl text-xs">
              <div>
                <span className="text-slate-400 font-bold block text-[10px] uppercase">Domaine</span>
                <span className="font-bold text-slate-800 capitalize">{result.data.category}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold block text-[10px] uppercase">Zone</span>
                <span className="font-bold text-slate-800 capitalize">📍 {result.data.location}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
              <a
                href={getWhatsAppQueryUrl(result.data.ref_id)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-slate-900 hover:bg-black text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-colors shadow-sm"
              >
                <MessageSquare className="w-3.5 h-3.5 text-blue-400" />
                <span>Échanger avec le Call Center (WhatsApp)</span>
              </a>
            </div>
          </div>
        )}

        {/* Not Found Error */}
        {result && !result.found && (
          <div className="mt-8 max-w-xl mx-auto bg-amber-50 border border-amber-200 rounded-2xl p-5 text-center space-y-2">
            <AlertCircle className="w-8 h-8 text-amber-600 mx-auto" />
            <p className="text-xs sm:text-sm font-bold text-amber-900">{result.error}</p>
            <p className="text-[11px] text-amber-700">
              Vérifiez l&apos;orthographe de votre numéro de référence ou contactez directement le Call Center au {BAMS_INFO.phoneDisplay}.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
