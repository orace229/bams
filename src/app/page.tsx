import { Hero } from "@/components/home/hero";
import { ServicesGrid } from "@/components/home/services-grid";
import { VisualGallery } from "@/components/home/visual-gallery";
import { WhyBams } from "@/components/home/why-bams";
import { CtaBanner } from "@/components/home/cta-banner";

export default function Home() {
  return (
    <div className="w-full">
      {/* 1. Entrée d'accueil avec slogan & visuel fort */}
      <Hero />

      {/* 2. Les 3 grands piliers de services en grands bandeaux horizontaux */}
      <ServicesGrid />

      {/* 3. Galerie des réalisations sur le terrain en flux éditorial */}
      <VisualGallery />

      {/* 4. Pourquoi choisir BAMS */}
      <WhyBams />

      {/* 5. Contact direct et passage à l'action */}
      <CtaBanner />
    </div>
  );
}
