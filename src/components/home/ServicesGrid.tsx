import { Link } from "react-router-dom";
import { ArrowRight, Sprout, Beef, FlaskConical, Fingerprint, Factory, Gauge } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  { icon: Sprout, title: "Smart Agriculture IoT", desc: "Soil, climate and irrigation monitoring for precision farming." },
  { icon: Beef, title: "Livestock Monitoring", desc: "GPS collars, health vitals and herd analytics in real time." },
  { icon: FlaskConical, title: "Beehive Smart Systems", desc: "Temperature, humidity and weight tracking for healthy hives." },
  { icon: Fingerprint, title: "Biometric Security", desc: "Fingerprint and face entry systems for buildings and assets." },
  { icon: Factory, title: "Industrial IoT", desc: "Vibration, energy and asset tracking for connected factories." },
  { icon: Gauge, title: "Cloud Dashboards", desc: "Beautiful real-time analytics, alerts and reports at scale." },
];

export default function ServicesGrid() {
  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="container-px relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Services</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold max-w-2xl">
              Built for every <span className="text-gradient">industry</span>
            </h2>
          </div>
          <Link to="/services" className="text-primary hover:text-primary-glow inline-flex items-center gap-2 font-medium">
            View all services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative glass rounded-2xl p-7 hover:border-primary/50 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary/80 group-hover:bg-gradient-primary group-hover:shadow-glow flex items-center justify-center mb-5 transition-all">
                <s.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{s.desc}</p>
              <Link to="/services" className="inline-flex items-center gap-1.5 text-sm text-primary hover:gap-3 transition-all">
                Learn more <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
