import { Cpu, Code2, Cloud, ArrowUpRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const items = [
  {
    icon: Cpu,
    tag: "01 — Hardware",
    title: "IoT Hardware",
    desc: "Industrial-grade sensors, gateways and edge devices engineered for harsh environments and 24/7 uptime.",
    points: ["IP67 weatherproof", "Multi-protocol radios", "5-year battery life"],
    accent: "from-primary/30 to-primary/5",
  },
  {
    icon: Code2,
    tag: "02 — Software",
    title: "Smart Software",
    desc: "Beautiful, real-time dashboards and mobile apps that turn raw signals into actionable intelligence.",
    points: ["Real-time analytics", "Mobile + web apps", "Custom alerting"],
    accent: "from-accent/30 to-accent/5",
    featured: true,
  },
  {
    icon: Cloud,
    tag: "03 — Cloud",
    title: "Cloud Integration",
    desc: "Secure, scalable cloud infrastructure with APIs that connect your devices to anything, anywhere.",
    points: ["Open REST + MQTT APIs", "End-to-end encryption", "Global edge nodes"],
    accent: "from-primary/30 to-accent/10",
  },
];

export default function WhatWeDo() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="container-px relative">
        <div className="grid lg:grid-cols-12 gap-10 mb-16 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4 flex items-center gap-3">
              <span className="w-8 h-px bg-primary" /> What we do
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold leading-[1.05]">
              One unified <span className="text-gradient">IoT stack</span>,<br />
              built end to end.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-muted-foreground text-lg leading-relaxed">
              Hardware, software and cloud — designed by the same team to work together. Deploy in days, not quarters, and scale to millions of devices without re-platforming.
            </p>
            <Link to="/services" className="inline-flex items-center gap-2 text-primary mt-5 font-medium group">
              Explore the full platform <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className={`group relative rounded-3xl p-8 overflow-hidden transition-all duration-500 hover:-translate-y-2 ${
                it.featured
                  ? "glass-strong border-primary/40 shadow-glow md:-translate-y-4"
                  : "glass hover:border-primary/40"
              }`}
            >
              {/* Gradient backdrop */}
              <div className={`absolute -top-32 -right-32 w-64 h-64 rounded-full bg-gradient-to-br ${it.accent} blur-3xl opacity-60 group-hover:opacity-100 transition-opacity`} />

              <div className="relative">
                <div className="flex items-start justify-between mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow rotate-3 group-hover:rotate-0 transition-transform duration-500">
                    <it.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase">{it.tag}</span>
                </div>

                <h3 className="font-display text-3xl font-semibold mb-3">{it.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{it.desc}</p>

                <ul className="space-y-2.5 mb-6">
                  {it.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm">
                      <span className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-primary" />
                      </span>
                      <span className="text-foreground/85">{p}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary border-t border-border/50 pt-5 w-full group/link"
                >
                  Learn more
                  <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
