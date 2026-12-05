"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";

const SERVICES = [
  { href: "/offres/conciergerie", label: "Conciergerie & Assistance" },
  { href: "/offres/facility-management", label: "Facility Management" },
  { href: "/offres/evenementiel", label: "Planification Événementielle" },
];

const LINKS = [
  { href: "/comment-ca-marche", label: "Comment ça marche" },
  { href: "/suivi", label: "Suivi de dossier" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  const linkClass = (href: string) =>
    `transition-colors hover:text-blue-700 ${pathname === href ? "text-blue-700" : "text-slate-700"}`;

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-50/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3 shrink-0" aria-label="BAMS, retour à l'accueil">
          <Image src="/bams-logo.png" alt="" width={48} height={48} className="w-11 h-11 object-contain" priority />
          <span className="leading-none">
            <span className="font-display text-2xl font-extrabold tracking-tight text-blue-900 block">BAMS</span>
            <span className="hidden sm:block text-[11px] text-slate-600 mt-1">Bénin Assistance Multi Services</span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-7 text-sm font-semibold">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen(!servicesOpen)}
              className="flex items-center gap-1 text-slate-700 hover:text-blue-700 transition-colors py-6"
            >
              Nos services <ChevronDown className="w-4 h-4 opacity-60" />
            </button>
            {servicesOpen && (
              <div className="absolute top-full -left-4 w-72 bg-white border border-slate-200 rounded-2xl shadow-soft py-2">
                {SERVICES.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    onClick={() => setServicesOpen(false)}
                    className="block px-5 py-3 text-slate-800 hover:bg-slate-100 hover:text-blue-700"
                  >
                    {s.label}
                  </Link>
                ))}
                <div className="border-t border-slate-200 mt-1 pt-1">
                  <Link href="/offres" onClick={() => setServicesOpen(false)} className="block px-5 py-3 text-blue-700 hover:bg-slate-100">
                    Voir toutes les offres
                  </Link>
                </div>
              </div>
            )}
          </div>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${BAMS_INFO.phoneTel}`}
            className="hidden xl:flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-blue-700 transition-colors"
          >
            <Phone className="w-4 h-4 text-blue-600" />
            {BAMS_INFO.phoneDisplay}
          </a>
          <Link
            href="/demande"
            className="hidden sm:inline-flex bg-bamsRed-600 hover:bg-bamsRed-700 text-white font-bold text-sm px-5 py-2.5 rounded-full transition-colors"
          >
            Déposer un besoin
          </Link>
          <button
            type="button"
            className="lg:hidden p-2 -mr-2 text-slate-900"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Menu mobile" className="lg:hidden border-t border-slate-200 bg-slate-50 px-4 pb-6 pt-3">
          <p className="px-2 pt-2 pb-1 text-xs font-semibold text-slate-500">Nos services</p>
          {SERVICES.map((s) => (
            <Link key={s.href} href={s.href} onClick={() => setOpen(false)} className="block px-2 py-3 font-semibold text-slate-900 border-b border-slate-200">
              {s.label}
            </Link>
          ))}
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block px-2 py-3 font-semibold text-slate-900 border-b border-slate-200">
              {l.label}
            </Link>
          ))}
          <div className="grid grid-cols-2 gap-3 pt-5">
            <a href={`tel:${BAMS_INFO.phoneTel}`} className="flex items-center justify-center gap-2 bg-blue-900 text-white font-bold py-3 rounded-full">
              <Phone className="w-4 h-4" /> Appeler
            </a>
            <Link href="/demande" onClick={() => setOpen(false)} className="flex items-center justify-center bg-bamsRed-600 text-white font-bold py-3 rounded-full">
              Déposer un besoin
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
