import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import TrustLedger from '@/components/TrustLedger';
import LifecycleWalkthrough from '@/components/LifecycleWalkthrough';
import ArchitectureGrid from '@/components/ArchitectureGrid';
import CommandCTA from '@/components/CommandCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090B] text-white selection:bg-white selection:text-black">
      <div className="max-w-[1440px] mx-auto border-x border-zinc-800 min-h-screen relative">
        {/* Global 1px Grid Lines (Vertical) */}
        <div className="absolute inset-y-0 left-1/4 w-px bg-zinc-800/50 hidden lg:block pointer-events-none" />
        <div className="absolute inset-y-0 left-2/4 w-px bg-zinc-800/50 hidden lg:block pointer-events-none" />
        <div className="absolute inset-y-0 left-3/4 w-px bg-zinc-800/50 hidden lg:block pointer-events-none" />

        <Navigation />
        <Hero />
        <TrustLedger />
        <LifecycleWalkthrough />
        <ArchitectureGrid />
        <CommandCTA />
        <Footer />
      </div>
    </main>
  );
}