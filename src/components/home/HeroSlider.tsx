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
          <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-background/80 to-background/20" />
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
            className="lg:col-span-10 relative z-20 max-w-2xl mx-auto text-center"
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
            <div className="flex flex-wrap gap-3 mb-8 justify-center">
              <Button asChild variant="hero" size="xl">
                <Link to={s.cta.to}>{s.cta.label} <ArrowRight className="w-5 h-5" /></Link>
              </Button>
              <Button asChild variant="glass" size="xl">
                <Link to="/contact"><Play className="w-4 h-4" /> Watch Demo</Link>
              </Button>
            </div>
            {/* Inline KPI */}
            <div className="flex items-center gap-5 justify-center">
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
      </div>

      {/* Left Navigation Button */}
      <button
        onClick={prev}
        aria-label="Previous"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-full glass hover:border-primary/50 hover:text-primary flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Right Navigation Button */}
      <button
        onClick={next}
        aria-label="Next"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-full glass hover:border-primary/50 hover:text-primary flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Bottom Controls */}
      <div className="absolute inset-x-0 bottom-6 z-20 flex justify-center">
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
      </div>
    </section>
  );
}
