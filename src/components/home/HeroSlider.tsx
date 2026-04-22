import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight, Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import slide1 from "@/assets/hero-agriculture.jpg";
import slide2 from "@/assets/hero-livestock.jpg";
import slide3 from "@/assets/hero-biometric.jpg";
import slide4 from "@/assets/hero-tech.jpg";
import slide5 from "@/assets/hero-agriculture-2.jpg";
import slide6 from "@/assets/hero-industrial.jpg";
import slide7 from "@/assets/hero-smartcity.jpg";

const slides = [
  {
    image: slide1,
    eyebrow: "Smart Agriculture",
    title: "Smart Agriculture, Smarter Yields",
    subtitle: "Real-time soil, climate and irrigation intelligence — purpose-built for the next generation of farms.",
    cta: { label: "Explore Solutions", to: "/services" },
    stat: { v: "+34%", l: "Avg. yield increase" },
  },
  {
    image: slide5,
    eyebrow: "Precision Drone IoT",
    title: "Aerial Intelligence, Field Precision",
    subtitle: "Drone-powered crop scanning fused with ground sensors for true precision agriculture.",
    cta: { label: "See It Fly", to: "/products" },
    stat: { v: "10×", l: "Faster field scans" },
  },
  {
    image: slide2,
    eyebrow: "Livestock Intelligence",
    title: "Connected Livestock, Healthier",
    subtitle: "GPS collars, health monitoring and behavioral analytics that protect your animals 24/7.",
    cta: { label: "Get a Free Demo", to: "/contact" },
    stat: { v: "24/7", l: "Live herd telemetry" },
  },
  {
    image: slide3,
    eyebrow: "Secure Access",
    title: "Secure Access, Seamless Control",
    subtitle: "Biometric and fingerprint systems engineered for enterprise-grade access management.",
    cta: { label: "View Products", to: "/products" },
    stat: { v: "0.3s", l: "Auth response" },
  },
  {
    image: slide6,
    eyebrow: "Industrial IoT",
    title: "Factories That Think for Themselves",
    subtitle: "Predictive maintenance and real-time line analytics for the world's most demanding plants.",
    cta: { label: "Industrial Suite", to: "/services" },
    stat: { v: "−42%", l: "Unplanned downtime" },
  },
  {
    image: slide7,
    eyebrow: "Smart Cities",
    title: "Cities, Connected to the Edge",
    subtitle: "Unify lighting, mobility and utilities on one secure, scalable IoT fabric.",
    cta: { label: "City Platform", to: "/services" },
    stat: { v: "120+", l: "City deployments" },
  },
  {
    image: slide4,
    eyebrow: "Future-Ready",
    title: "The Future of IoT Starts Here",
    subtitle: "Hardware, software and cloud — unified into one elegant platform you can trust.",
    cta: { label: "Discover NexaIoT", to: "/about" },
    stat: { v: "99.9%", l: "Platform uptime" },
  },
];

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = useCallback(() => setI((p) => (p + 1) % slides.length), []);
  const prev = () => setI((p) => (p - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 5500);
    return () => clearInterval(t);
  }, [next, paused]);

  const s = slides[i];

  return (
    <section
      className="relative h-screen min-h-[680px] overflow-hidden pb-20 md:pb-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img src={s.image} alt={s.title} className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-background/60" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      {/* Floating accents */}
      <div className="absolute top-1/4 right-[12%] w-72 h-72 rounded-full bg-primary/15 blur-3xl pointer-events-none animate-float" />
      <div className="absolute bottom-1/4 right-[5%] w-56 h-56 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 h-full container-px px-4 md:px-8 grid lg:grid-cols-10 gap-4 md:gap-6 items-center pt-24 pb-20 md:pb-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5 relative z-20 max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 border-primary/30">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-medium tracking-widest uppercase text-primary">{s.eyebrow}</span>
              <Sparkles className="w-3.5 h-3.5 text-accent" />
            </div>
            <h1 className="font-display text-5xl md:text-7xl xl:text-7xl font-bold leading-[1.02] mb-6 tracking-tight">
              {s.title.split(",")[0]},
              <br />
              <span className="text-gradient">{s.title.split(",").slice(1).join(",").trim()}</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed">
              {s.subtitle}
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <Button asChild variant="hero" size="xl">
                <Link to={s.cta.to}>{s.cta.label} <ArrowRight className="w-5 h-5" /></Link>
              </Button>
              <Button asChild variant="glass" size="xl">
                <Link to="/contact"><Play className="w-4 h-4" /> Watch Demo</Link>
              </Button>
            </div>
            {/* Inline KPI */}
            <div className="flex items-center gap-5">
              <div className="glass rounded-2xl px-5 py-3 flex items-center gap-3 border-primary/20">
                <div className="font-display text-2xl font-bold text-gradient">{s.stat.v}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground max-w-[120px]">{s.stat.l}</div>
              </div>
              <div className="hidden sm:flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex -space-x-1">
                  {[
                    { name: "TechCorp", color: "bg-blue-500" },
                    { name: "DataFlow", color: "bg-green-500" },
                    { name: "IoT Solutions", color: "bg-purple-500" },
                    { name: "SmartSys", color: "bg-orange-500" }
                  ].map((company, idx) => (
                    <div
                      key={idx}
                      className={`w-8 h-8 ${company.color} border-2 border-background rounded-lg flex items-center justify-center text-white font-bold text-[8px] leading-none`}
                      title={company.name}
                    >
                      {company.name.split(' ').map(word => word[0]).join('').slice(0, 2)}
                    </div>
                  ))}
                </div>
                <span>Trusted by leading companies worldwide</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="hidden lg:block lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`card-${i}`}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative max-w-sm mx-auto"
            >
              <div className="relative bg-card/80 backdrop-blur-xl rounded-2xl overflow-hidden border border-primary/30 shadow-2xl">
                {/* Main image */}
                <div className="relative aspect-square overflow-hidden">
                  <img src={s.image} alt="" className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
                  
                  {/* Floating stat badge */}
                  <div className="absolute top-4 right-4 glass rounded-xl px-3 py-1.5 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-sm font-semibold text-primary">{s.stat.v}</span>
                  </div>
                </div>

                {/* Content section */}
                <div className="p-5">
                  <div className="text-xs text-primary uppercase tracking-wider mb-2 font-medium">{s.eyebrow}</div>
                  <h3 className="font-display text-lg font-bold leading-tight mb-3 text-foreground">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">{s.subtitle}</p>
                  
                  {/* Action indicator */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                      <span>Active</span>
                    </div>
                    <div className="text-xs text-primary font-medium">{s.stat.l}</div>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary/20 rounded-full blur-sm" />
                <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-accent/20 rounded-full blur-sm" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute bottom-6 z-20 container-px px-6 md:px-12 flex items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-start sm:items-center">
          <div className="flex gap-2 items-center">
            {slides.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-1.5 rounded-full transition-all ${idx === i ? "w-12 bg-primary shadow-glow" : "w-5 bg-foreground/20 hover:bg-foreground/40"}`}
              />
            ))}
          </div>
          <span className="hidden sm:block text-xs text-muted-foreground font-mono">
            {String(i+1).padStart(2,'0')} <span className="text-foreground/30">/ {String(slides.length).padStart(2,'0')}</span>
          </span>
        </div>
        <div className="hidden md:flex gap-2">
          <button onClick={prev} aria-label="Previous" className="w-10 h-10 md:w-12 md:h-12 rounded-full glass hover:border-primary/50 hover:text-primary flex items-center justify-center transition-colors">
            <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
          </button>
          <button onClick={next} aria-label="Next" className="w-10 h-10 md:w-12 md:h-12 rounded-full glass hover:border-primary/50 hover:text-primary flex items-center justify-center transition-colors">
            <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
