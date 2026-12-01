"use client";

import React from "react";
import { MessageSquare } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FloatingCallButton() {
  const directWhatsAppUrl = buildWhatsAppUrl(
    BAMS_INFO.whatsappPhone,
    "Bonjour BAMS, je souhaite échanger directement avec un conseiller."
  );

  return (
    <aside aria-label="Assistance WhatsApp rapide" className="fixed bottom-5 right-5 z-40">
      <a
        href={directWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter BAMS sur WhatsApp"
        className="w-12 h-12 sm:w-13 sm:h-13 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-transform hover:scale-110 focus:outline-none"
        title="Discuter sur WhatsApp"
      >
        <MessageSquare className="w-6 h-6" />
      </a>
    </aside>
  );
}
