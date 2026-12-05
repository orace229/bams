"use client";

import { BAMS_INFO } from "@/lib/constants";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-28 text-center">
      <h1 className="font-display text-3xl font-extrabold text-blue-900">Le chargement de la page a échoué</h1>
      <p className="mt-4 text-slate-700">
        Réessayez dans un instant. Si le problème continue, contactez-nous au {BAMS_INFO.phoneDisplay} (appel ou WhatsApp).
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 bg-blue-900 hover:bg-blue-800 text-white font-bold px-7 py-3.5 rounded-full transition-colors"
      >
        Réessayer
      </button>
    </div>
  );
}
