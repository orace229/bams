import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";

export function Footer() {
  const col = "space-y-3 text-sm";
  const link = "text-blue-100/80 hover:text-white transition-colors";
  return (
    <footer className="bg-blue-950 text-blue-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center gap-3">
            <span className="bg-white rounded-2xl p-1.5 inline-flex">
              <Image src="/bams-logo.png" alt="Logo BAMS Bénin" width={48} height={48} className="w-12 h-12 object-contain" />
            </span>
            <span className="font-display text-3xl font-extrabold text-white tracking-tight">BAMS</span>
          </div>
          <p className="font-display text-2xl text-white leading-snug max-w-sm">
            Un seul contact.<br />Plusieurs solutions.
          </p>
          <p className="text-sm leading-relaxed max-w-sm">
            Conciergerie, facility management et gestion de solutions au Bénin, pour les résidents comme pour la diaspora.
          </p>
        </div>

        <div className={`lg:col-span-2 ${col}`}>
          <h4 className="font-display text-white font-bold text-base">Services</h4>
          <ul className="space-y-2.5">
            <li><Link href="/offres/conciergerie" className={link}>Conciergerie &amp; Assistance</Link></li>
            <li><Link href="/offres/facility-management" className={link}>Facility Management</Link></li>
            <li><Link href="/offres/evenementiel" className={link}>Planification Événementielle</Link></li>
          </ul>
        </div>

        <div className={`lg:col-span-2 ${col}`}>
          <h4 className="font-display text-white font-bold text-base">Votre dossier</h4>
          <ul className="space-y-2.5">
            <li><Link href="/demande" className={link}>Déposer un besoin</Link></li>
            <li><Link href="/suivi" className={link}>Suivre ma demande</Link></li>
            <li><Link href="/comment-ca-marche" className={link}>Comment ça marche</Link></li>
            <li><Link href="/faq" className={link}>Questions fréquentes</Link></li>
          </ul>
        </div>

        <div className={`lg:col-span-3 ${col}`}>
          <h4 className="font-display text-white font-bold text-base">Nous joindre</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-gold-400 shrink-0" />
              <a href={`tel:${BAMS_INFO.phoneTel}`} className="text-white font-bold hover:underline">{BAMS_INFO.phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-gold-400 shrink-0" />
              <a href={`mailto:${BAMS_INFO.email}`} className={link}>{BAMS_INFO.email}</a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              <span>{BAMS_INFO.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-blue-100/60">
          <p>&copy; {new Date().getFullYear()} Bénin Assistance Multi Services. Tous droits réservés.</p>
          <p>Le temps, l&apos;énergie et le confort.</p>
        </div>
      </div>
    </footer>
  );
}
