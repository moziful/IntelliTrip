import Hero from "@/components/Hero/Hero";
import PopularDestinations from "@/components/Destinations/PopularDestinations";
import WhyIntelliTrip from "@/components/Features/WhyIntelliTrip";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Hero />
      <PopularDestinations />
      <WhyIntelliTrip />
    </div>
  );
}
