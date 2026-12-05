import { Hero } from "@/components/home/hero";
import { ServicesGrid } from "@/components/home/services-grid";
import { ProcessTimeline } from "@/components/home/process-timeline";
import { VisualGallery } from "@/components/home/visual-gallery";
import { WhyBams } from "@/components/home/why-bams";
import { CtaBanner } from "@/components/home/cta-banner";

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <ServicesGrid />
      <ProcessTimeline />
      <VisualGallery />
      <WhyBams />
      <CtaBanner />
    </div>
  );
}
