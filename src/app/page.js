import Hero from "@/components/Hero/Hero";
import PopularDestinations from "@/components/Destinations/PopularDestinations";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Hero />
      <PopularDestinations />
    </div>
  );
}
