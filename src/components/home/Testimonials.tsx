import { useEffect, useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const items = [
  { name: "Anika Rahman", role: "Founder", company: "GreenLeaf Farms", initials: "AR", rating: 5, quote: "NexaIoT transformed how we manage our 200-acre farm. The dashboard alone replaced three legacy tools and gave us insights we never had." },
  { name: "Lukas Vermeer", role: "CTO", company: "Vermeer Dairy", initials: "LV", rating: 5, quote: "Health alerts on our cattle prevented two outbreaks last quarter. The ROI was immediate and undeniable — every farm should have this." },
  { name: "Sophia Chen", role: "Plant Manager", company: "Helix Manufacturing", initials: "SC", rating: 5, quote: "We deployed in 3 weeks across 4 facilities. The sensors just work — and the support team is genuinely world-class." },
  { name: "Mateo Alvarez", role: "Head of Operations", company: "Andes AgriCo", initials: "MA", rating: 5, quote: "Yields jumped 28% in our first season. The irrigation automation alone paid for the entire system in 4 months." },
  { name: "Yuki Tanaka", role: "Director", company: "Tokyo Smart Buildings", initials: "YT", rating: 5, quote: "Energy consumption dropped 31% across our portfolio. NexaIoT's analytics surfaced waste we'd been ignoring for years." },
  { name: "Fatima El-Sayed", role: "Beekeeper", company: "Cairo Honey Co-op", initials: "FE", rating: 5, quote: "Lost zero hives this winter — a first in 12 years. The acoustic alerts caught problems weeks before any visible symptom." },
  { name: "Ravi Iyer", role: "VP Engineering", company: "Bharat Logistics", initials: "RI", rating: 5, quote: "Tracking 8,000+ assets across 12 states with one dashboard. The platform is fast, reliable, and gorgeous to use." },
  { name: "Helena Brandt", role: "Security Lead", company: "Brandt Estates", initials: "HB", rating: 5, quote: "The biometric system is flawless. Two years in, zero false rejections, zero security incidents. Couldn't ask for more." },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = () => setI((p) => (p + 1) % items.length);
  const prev = () => setI((p) => (p - 1 + items.length) % items.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [paused, i]);

  // Show 3 cards at a time on desktop (current + side previews)
  const visible = [items[i], items[(i + 1) % items.length], items[(i + 2) % items.length]];

  return (
    <section className="section-padding relative overflow-hidden" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>
      <div className="absolute -top-20 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 right-1/4 w-96 h-96 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="container-px relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4 flex items-center gap-3">
              <span className="w-8 h-px bg-primary" /> Loved by operators
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold leading-[1.05]">
              What our <span className="text-gradient">clients say</span>
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="font-display text-3xl font-bold text-gradient">4.9</div>
              <div className="flex gap-0.5 justify-center">
                {Array.from({length:5}).map((_,k)=><Star key={k} className="w-3 h-3 fill-accent text-accent"/>)}
              </div>
              <div className="text-xs text-muted-foreground mt-1">G2 Average</div>
            </div>
            <div className="h-12 w-px bg-border" />
            <div className="text-center">
              <div className="font-display text-3xl font-bold text-gradient">500+</div>
              <div className="text-xs text-muted-foreground mt-1">Reviews</div>
            </div>
            <div className="hidden lg:flex gap-2 ml-4">
              <button onClick={prev} aria-label="Previous" className="w-11 h-11 rounded-full glass hover:border-primary/50 hover:text-primary flex items-center justify-center transition-colors"><ChevronLeft className="w-5 h-5" /></button>
              <button onClick={next} aria-label="Next" className="w-11 h-11 rounded-full glass hover:border-primary/50 hover:text-primary flex items-center justify-center transition-colors"><ChevronRight className="w-5 h-5" /></button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((t, idx) => (
              <motion.div
                key={`${t.name}-${i}`}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative rounded-3xl p-8 group transition-all hover:-translate-y-1 ${
                  idx === 0 ? "glass-strong border-primary/30 shadow-glow lg:row-span-1" : "glass hover:border-primary/40"
                } ${idx === 2 ? "hidden lg:block" : ""} ${idx === 1 ? "hidden md:block" : ""}`}
              >
                <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/20" />
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, k) => (
                    <Star key={k} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground/90 leading-relaxed mb-8 text-lg font-display">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-5 border-t border-border/50">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center font-semibold text-primary-foreground shadow-glow">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role} · {t.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mt-10">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Testimonial ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${idx === i ? "w-10 bg-primary shadow-glow" : "w-5 bg-foreground/20 hover:bg-foreground/40"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
