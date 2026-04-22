import { Check } from "lucide-react";
import { motion } from "framer-motion";
import dashboard from "@/assets/dashboard-mockup.jpg";

const features = [
  "End-to-end IoT stack — no vendor lock-in",
  "Enterprise-grade security with E2E encryption",
  "99.9% uptime SLA, deployed across 3 continents",
  "Open APIs, SDKs and integrations out of the box",
  "Dedicated success manager for every deployment",
];

export default function WhyNexa() {
  return (
    <section className="section-padding">
      <div className="container-px grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Why NexaIoT</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 leading-tight">
            One platform. <br /><span className="text-gradient">Infinite possibilities.</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            We obsess over reliability and elegance, so your team can focus on outcomes — not infrastructure.
            From sensor to dashboard, NexaIoT is engineered to feel inevitable.
          </p>
          <ul className="space-y-3">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <div className="mt-0.5 w-6 h-6 rounded-md bg-primary/15 flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-primary" />
                </div>
                <span className="text-foreground">{f}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-6 bg-gradient-radial blur-2xl" />
          <div className="relative glass-strong rounded-2xl p-2 shadow-card-premium">
            <img src={dashboard} alt="NexaIoT Dashboard" className="rounded-xl w-full" loading="lazy" width={1280} height={896} />
          </div>
          <div className="absolute -bottom-6 -left-6 glass-strong rounded-xl p-4 shadow-glow animate-float hidden md:block">
            <div className="text-2xl font-display font-bold text-gradient">+34%</div>
            <div className="text-xs text-muted-foreground">avg. yield boost</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
