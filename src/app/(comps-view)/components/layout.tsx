import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/landing/footer";

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background text-foreground selection:bg-white/20">
        {children}
      </main>
      <Footer />
    </>
  );
}
