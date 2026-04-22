const logos = ["Acme Corp", "Lumen", "Helix", "Vortex", "Nimbus", "Quanta", "Skyline", "Pulse", "Aether", "Zenith"];

export default function LogoMarquee() {
  return (
    <section className="py-20 border-y border-border/50 bg-card/20">
      <p className="text-center text-xs uppercase tracking-[0.3em] text-muted-foreground mb-8">
        Trusted by forward-thinking teams worldwide
      </p>
      <div className="overflow-hidden relative">
        <div className="flex gap-16 animate-marquee whitespace-nowrap">
          {[...logos, ...logos].map((l, i) => (
            <span key={i} className="font-display font-bold text-2xl md:text-3xl text-muted-foreground/50 hover:text-primary transition-colors">
              {l}
            </span>
          ))}
        </div>
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
