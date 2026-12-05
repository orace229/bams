import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function buildWhatsAppUrl(phone: string, text: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

/** 8 derniers chiffres d'un numéro : permet de comparer "+229 01 41 26 33 72" et "41263372". */
export function phoneKey(phone: string): string {
  return phone.replace(/[^0-9]/g, '').slice(-8);
}
