import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="bg-[hsl(240,3%,6%)] min-h-screen">
      <Navbar />
      <Hero/>
    </div>
  );
}
