"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MessageSquare, Phone, Menu, X, ChevronDown } from "lucide-react";
import { BAMS_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [offersDropdownOpen, setOffersDropdownOpen] = useState(false);
  const pathname = usePathname();

  const directWhatsAppUrl = buildWhatsAppUrl(
    BAMS_INFO.whatsappPhone,
    "Bonjour BAMS, je vous contacte depuis le site web."
  );

  const navLinks = [
    { href: "/", label: "Accueil" },
    { href: "/comment-ca-marche", label: "Comment ça marche" },
    { href: "/suivi", label: "Suivi de dossier" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200">
      
      {/* Top Bar Minimaliste */}
      <div className="bg-slate-900 text-white text-[11px] sm:text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-200">Bénin 🇧🇯</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300 font-medium">« Un seul contact, plusieurs solutions. »</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <a
              href={`tel:${BAMS_INFO.phone}`}
              className="flex items-center space-x-1.5 text-white hover:text-blue-300 transition-colors font-bold"
            >
              <Phone className="w-3 h-3 text-blue-400" />
              <span>{BAMS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <Link 
          href="/" 
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center space-x-3 group shrink-0"
        >
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white p-1 border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
            <Image
              src="/bams-logo.png"
              alt="Logo BAMS Bénin"
              width={44}
              height={44}
              className="object-contain w-full h-full"
              priority
            />
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 leading-none block">
              BAMS
            </span>
            <span className="block text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">
              Bénin Assistance Multi Services
            </span>
          </div>
        </Link>

        {/* Desktop Links (affichés dès 900px pour éviter les ruptures) */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 text-xs lg:text-sm font-bold text-slate-700">
          <Link
            href="/"
            className={`transition-colors hover:text-blue-600 ${pathname === "/" ? "text-blue-600" : ""}`}
          >
            Accueil
          </Link>

          {/* Menu déroulant Offres */}
          <div 
            className="relative" 
            onMouseEnter={() => setOffersDropdownOpen(true)}
            onMouseLeave={() => setOffersDropdownOpen(false)}
          >
            <button
              onClick={() => setOffersDropdownOpen(!offersDropdownOpen)}
              className="flex items-center space-x-1 transition-colors hover:text-blue-600 focus:outline-none"
            >
              <span>Nos Services</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            {offersDropdownOpen && (
              <div className="absolute top-full left-0 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 mt-1 z-50 animate-in fade-in duration-150">
                <Link
                  href="/offres/conciergerie"
                  onClick={() => setOffersDropdownOpen(false)}
                  className="block px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 hover:text-blue-600"
                >
                  1. Conciergerie &amp; Assistance
                </Link>
                <Link
                  href="/offres/facility-management"
                  onClick={() => setOffersDropdownOpen(false)}
                  className="block px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 hover:text-blue-600"
                >
                  2. Facility Management
                </Link>
                <Link
                  href="/offres/evenementiel"
                  onClick={() => setOffersDropdownOpen(false)}
                  className="block px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 hover:text-blue-600"
                >
                  3. Planification Événementielle
                </Link>
                <div className="border-t border-slate-100 my-1" />
                <Link
                  href="/offres"
                  onClick={() => setOffersDropdownOpen(false)}
                  className="block px-4 py-2 text-[11px] font-bold text-blue-600 hover:bg-slate-50"
                >
                  Voir tout le catalogue
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/comment-ca-marche"
            className={`transition-colors hover:text-blue-600 ${pathname === "/comment-ca-marche" ? "text-blue-600" : ""}`}
          >
            Comment ça marche
          </Link>

          <Link
            href="/suivi"
            className={`transition-colors hover:text-blue-600 ${pathname === "/suivi" ? "text-blue-600" : ""}`}
          >
            Suivi dossier
          </Link>

          <Link
            href="/faq"
            className={`transition-colors hover:text-blue-600 ${pathname === "/faq" ? "text-blue-600" : ""}`}
          >
            FAQ
          </Link>

          <Link
            href="/contact"
            className={`transition-colors hover:text-blue-600 ${pathname === "/contact" ? "text-blue-600" : ""}`}
          >
            Contact
          </Link>
        </nav>

        {/* Action Buttons à droite */}
        <div className="flex items-center space-x-3">
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center space-x-1.5 text-slate-700 hover:text-emerald-600 font-bold text-xs px-3 py-2 rounded-xl border border-slate-200 hover:border-emerald-300 transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
            <span>WhatsApp</span>
          </a>

          <Link
            href="/demande"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm"
          >
            Déposer un besoin
          </Link>

          {/* Bouton Hamburger mobile sobre */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-800 hover:bg-slate-100 transition-colors"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Menu Mobile Sobre et Épuré (Pas d'émojis, pas de blocs criards) */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-5 py-6 space-y-5 shadow-xl max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col space-y-3 text-sm font-bold text-slate-800">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-slate-100 hover:text-blue-600"
            >
              Accueil
            </Link>

            <div className="py-2 border-b border-slate-100 space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Nos 3 Services
              </span>
              <div className="pl-2 space-y-2 text-xs font-semibold text-slate-700">
                <Link
                  href="/offres/conciergerie"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block hover:text-blue-600"
                >
                  1. Conciergerie &amp; Assistance
                </Link>
                <Link
                  href="/offres/facility-management"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block hover:text-blue-600"
                >
                  2. Facility Management
                </Link>
                <Link
                  href="/offres/evenementiel"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block hover:text-blue-600"
                >
                  3. Planification Événementielle
                </Link>
                <Link
                  href="/offres"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-blue-600 font-bold pt-1"
                >
                  Voir toutes les offres
                </Link>
              </div>
            </div>

            <Link
              href="/comment-ca-marche"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-slate-100 hover:text-blue-600"
            >
              Comment ça marche
            </Link>

            <Link
              href="/suivi"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-slate-100 hover:text-blue-600"
            >
              Suivi de dossier
            </Link>

            <Link
              href="/faq"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-slate-100 hover:text-blue-600"
            >
              FAQ &amp; Réponses
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-slate-100 hover:text-blue-600"
            >
              Contact
            </Link>

            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-slate-400 hover:text-slate-700 text-xs"
            >
              Accès Administrateur
            </Link>
          </nav>

          <div className="pt-2 flex flex-col gap-2">
            <a
              href={`tel:${BAMS_INFO.phone}`}
              className="w-full flex items-center justify-center space-x-2 bg-slate-900 text-white py-3 rounded-xl font-bold text-xs"
            >
              <Phone className="w-3.5 h-3.5 text-blue-400" />
              <span>Appeler le {BAMS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center space-x-2 bg-emerald-600 text-white py-3 rounded-xl font-bold text-xs"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Échanger sur WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
