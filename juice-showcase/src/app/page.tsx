import CanvasScroll from "@/components/CanvasScroll";
import FadeInReveal from "@/components/FadeInReveal";
import Particles from "@/components/Particles";
import { Flame, Leaf, Droplet } from "lucide-react";

export default function Home() {
  return (
    <main className="relative w-full overflow-hidden selection:bg-brand-gold selection:text-black">
      {/* Background and Global Effects */}
      <Particles />
      <CanvasScroll />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[150vh] flex items-center justify-center pt-[50vh]">
        {/* Glow behind text */}
        <div className="absolute top-[60vh] left-1/2 -translate-x-1/2 w-[80vw] h-[30vh] bg-brand-gold/20 blur-[120px] rounded-full pointer-events-none -z-10" />
        
        <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-4xl md:text-7xl font-bold tracking-tight text-white drop-shadow-2xl">
          <FadeInReveal delay={0} direction="up">
            <span className="text-white">Pure.</span>
          </FadeInReveal>
          <FadeInReveal delay={300} direction="up">
            <span className="text-brand-gold">Bold.</span>
          </FadeInReveal>
          <FadeInReveal delay={600} direction="up">
            <span className="text-brand-lemon">Refreshing.</span>
          </FadeInReveal>
        </div>
      </section>

      {/* 2. STORY SECTION */}
      <section className="relative min-h-screen flex items-center justify-center px-6 md:px-20 py-32">
        {/* Ambient Glow Orb */}
        <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-64 md:w-96 h-64 md:h-96 bg-brand-gold/30 blur-[150px] rounded-full pointer-events-none -z-10" />
        
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <FadeInReveal direction="up">
            <h2 className="text-5xl md:text-7xl font-bold">
              Crafted with <span className="text-brand-ginger">Fire</span> & <span className="text-brand-lemon">Freshness</span>
            </h2>
          </FadeInReveal>
          <FadeInReveal direction="up" delay={200}>
            <p className="text-xl md:text-3xl text-white/80 leading-relaxed font-light">
              Every bottle blends raw ginger strength with fresh lemon clarity, delivering clean energy and bold natural flavor.
            </p>
          </FadeInReveal>
        </div>
      </section>

      {/* 3. INGREDIENTS SECTION */}
      <section className="relative min-h-screen flex items-center justify-center px-6 md:px-20 py-32">
        <div className="max-w-6xl w-full mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeInReveal direction="up" delay={0}>
              <div className="glass-card p-10 flex flex-col items-center text-center h-full space-y-6">
                <div className="p-4 bg-brand-gold/20 rounded-full border border-brand-gold/30">
                  <Flame className="w-10 h-10 text-brand-ginger" />
                </div>
                <h3 className="text-2xl font-bold text-white">Fresh Ginger</h3>
                <p className="text-white/60 font-light">
                  Raw, unfiltered strength sourced from organic farms for that signature fiery kick.
                </p>
              </div>
            </FadeInReveal>

            <FadeInReveal direction="up" delay={200}>
              <div className="glass-card p-10 flex flex-col items-center text-center h-full space-y-6">
                <div className="p-4 bg-brand-lemon/20 rounded-full border border-brand-lemon/30">
                  <Leaf className="w-10 h-10 text-brand-lemon" />
                </div>
                <h3 className="text-2xl font-bold text-white">Natural Lemon</h3>
                <p className="text-white/60 font-light">
                  Sun-ripened citrus bursting with Vitamin C and bright, refreshing acidity.
                </p>
              </div>
            </FadeInReveal>

            <FadeInReveal direction="up" delay={400}>
              <div className="glass-card p-10 flex flex-col items-center text-center h-full space-y-6">
                <div className="p-4 bg-blue-500/20 rounded-full border border-blue-500/30">
                  <Droplet className="w-10 h-10 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Cold-Pressed Purity</h3>
                <p className="text-white/60 font-light">
                  Extracted without heat to preserve maximum nutrients and vibrant living enzymes.
                </p>
              </div>
            </FadeInReveal>
          </div>
        </div>
      </section>

      {/* 4. BENEFITS SECTION */}
      <section className="relative min-h-screen flex items-center justify-center px-6 md:px-20 py-32 bg-gradient-to-b from-transparent to-deep-black/90">
        <div className="max-w-4xl w-full mx-auto space-y-16">
          <FadeInReveal direction="left">
            <div className="border-l-4 border-brand-gold pl-8 py-4 bg-gradient-to-r from-brand-gold/10 to-transparent">
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">Boosts Immunity</h3>
              <p className="text-white/60 text-lg">Fortify your body&apos;s natural defenses with concentrated superfoods.</p>
            </div>
          </FadeInReveal>

          <FadeInReveal direction="left" delay={200}>
            <div className="border-l-4 border-brand-lemon pl-8 py-4 bg-gradient-to-r from-brand-lemon/10 to-transparent">
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">Natural Detox Energy</h3>
              <p className="text-white/60 text-lg">Clean, sustained vitality without the crash of artificial stimulants.</p>
            </div>
          </FadeInReveal>

          <FadeInReveal direction="left" delay={400}>
            <div className="border-l-4 border-white/50 pl-8 py-4 bg-gradient-to-r from-white/5 to-transparent">
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">Zero Artificial Additives</h3>
              <p className="text-white/60 text-lg">Nothing fake. No added sugar. Just pure, unadulterated nature.</p>
            </div>
          </FadeInReveal>
        </div>
      </section>

      {/* 5. CALL TO ACTION SECTION */}
      <section className="relative min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        {/* Large Radial Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] md:w-[50vw] h-[50vh] bg-brand-gold/10 blur-[100px] pointer-events-none -z-10 rounded-full" />
        
        <FadeInReveal direction="up">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-12">
            Experience the <span className="text-brand-gold">Difference</span>.
          </h2>
          <button className="glass-button text-xl tracking-wide shadow-2xl">
            Order Now
          </button>
          <p className="mt-6 text-white/50 font-light tracking-widest uppercase text-sm">
            Free delivery on your first order
          </p>
        </FadeInReveal>
      </section>

    </main>
  );
}
