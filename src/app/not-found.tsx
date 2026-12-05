import Link from "next/link";
import { BAMS_INFO } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-28 text-center">
      <p className="font-display text-7xl font-extrabold text-blue-900">404</p>
      <h1 className="font-display text-3xl font-extrabold text-blue-900 mt-4">Cette page n&apos;existe pas</h1>
      <p className="mt-4 text-slate-700">
        Le lien est peut-être incorrect ou la page a été déplacée. Retournez à l&apos;accueil, ou appelez-nous au {BAMS_INFO.phoneDisplay}.
      </p>
      <Link href="/" className="mt-8 inline-flex bg-blue-900 hover:bg-blue-800 text-white font-bold px-7 py-3.5 rounded-full transition-colors">
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
