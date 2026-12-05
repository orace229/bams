"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FloatingCallButton() {
  const url = buildWhatsAppUrl(
    BAMS_INFO.whatsappPhone,
    "Bonjour BAMS, je souhaite échanger directement avec un conseiller."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire à BAMS sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm pl-4 pr-5 py-3 rounded-full shadow-soft transition-colors"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
