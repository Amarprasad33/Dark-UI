import { Closing } from "@/components/landing/closing";
import { Features } from "@/components/landing/features";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { Showcase } from "@/components/landing/showcase";
import { Navbar } from "@/components/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background text-foreground selection:bg-white/20">
        <Hero />
        <Showcase />
        <Features />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
