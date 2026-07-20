import Hero from "@/components/Hero/Hero";
import PopularDestinations from "@/components/Destinations/PopularDestinations";
import WhyIntelliTrip from "@/components/Features/WhyIntelliTrip";
import AIFeatures from "@/components/Features/AIFeatures";
import TravelStats from "@/components/Features/TravelStats";
import Testimonials from "@/components/Feedback/Testimonials";
import FAQ from "@/components/Features/FAQ";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Hero />
      <PopularDestinations />
      <WhyIntelliTrip />
      <AIFeatures />
      <TravelStats />
      <Testimonials />
      <FAQ />
    </div>
  );
}
