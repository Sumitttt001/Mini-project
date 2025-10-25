import HeroSection from "@/components/sections/hero-section";
import ReviewsSection from "@/components/sections/reviews-section";
import Footer from "@/components/layout/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ReviewsSection />
      <Footer />
    </main>
  );
}
