import { Hero } from "@/components/home/hero";
import { ServicesGrid } from "@/components/home/services-grid";
import { VisualGallery } from "@/components/home/visual-gallery";
import { ProcessTimeline } from "@/components/home/process-timeline";
import { UseCases } from "@/components/home/use-cases";
import { WhyBams } from "@/components/home/why-bams";
import { CtaBanner } from "@/components/home/cta-banner";
import { TrackingLookup } from "@/components/home/tracking-lookup";
import { FAQSection } from "@/components/home/faq-section";

export default function Home() {
  return (
    <div className="space-y-2 sm:space-y-6">
      <Hero />
      <ServicesGrid />
      <VisualGallery />
      <ProcessTimeline />
      <UseCases />
      <WhyBams />
      <CtaBanner />
      <TrackingLookup />
      <FAQSection />
    </div>
  );
}
