import { auth } from "../auth";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import StatsSection from "../components/StatsSection";
import TokenMarketShowcase from "../components/TokenMarketShowcase";
import HowItWorks from "../components/HowItWorks";
import WhyConcreteBuild from "../components/WhyConcreteBuild";
import CBLDToken from "../components/CBLDToken";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";

export default async function Home() {
  const session = await auth();

  return (
    <>
      <Navbar session={session} />
      <main style={{ flex: 1 }}>
        <HeroSection />
        <StatsSection />
        <TokenMarketShowcase />
        <HowItWorks />
        <WhyConcreteBuild />
        <CBLDToken />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
