import PageHero from "@/components/PageHero";
import InteractiveMap from "@/components/InteractiveMap";
import { Lightbulb, ShieldCheck, Leaf, Lock, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

const milestones = [
  { year: "2020", title: "Founded in Berlin", desc: "Three engineers set out to make IoT actually work for real operators." },
  { year: "2022", title: "First 100 deployments", desc: "Scaled across European farms and factories with zero major incidents." },
  { year: "2023", title: "Series A — $12M", desc: "Backed by leading deep-tech investors to expand product and reach." },
  { year: "2025", title: "15+ countries served", desc: "From Bangladesh to Brazil — NexaIoT is now a global platform." },
];

const team = [
  { name: "Mira Khan", role: "CEO & Co-founder", initials: "MK" },
  { name: "Daniel Vogt", role: "CTO & Co-founder", initials: "DV" },
  { name: "Priya Anand", role: "Head of Hardware", initials: "PA" },
  { name: "Jonas Lindqvist", role: "VP Engineering", initials: "JL" },
  { name: "Elena Rossi", role: "Head of Design", initials: "ER" },
  { name: "Tariq Hossain", role: "Head of Customer Success", initials: "TH" },
];

const values = [
  { icon: Lightbulb, title: "Innovation", desc: "We ship what others say can't be done." },
  { icon: ShieldCheck, title: "Reliability", desc: "If it isn't reliable, it isn't a product." },
  { icon: Leaf, title: "Sustainability", desc: "Tech that helps the planet, not harms it." },
  { icon: Lock, title: "Security", desc: "Privacy and security by design — always." },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title={<>Building the <span className="text-gradient">connected</span> future</>}
        subtitle="We're a team of engineers, designers and operators on a mission to make IoT effortless, beautiful and trustworthy."
      />

      <section className="section-padding">
        <div className="container-px max-w-4xl mx-auto">
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Our journey</p>
          <h2 className="font-display text-4xl font-bold mb-12">From garage to <span className="text-gradient">global platform</span></h2>
          <div className="space-y-6">
            {milestones.map((m, i) => (
              <motion.div key={m.year} initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:0.5,delay:i*0.1}}
                className="flex gap-6 p-6 glass rounded-2xl hover:border-primary/40 transition-colors">
                <div className="font-display text-3xl font-bold text-gradient w-24 flex-shrink-0">{m.year}</div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{m.title}</h3>
                  <p className="text-muted-foreground">{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-card/20">
        <div className="container-px text-center mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Our team</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">The minds behind <span className="text-gradient">NexaIoT</span></h2>
        </div>
        <div className="container-px grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {team.map((p, i) => (
            <motion.div key={p.name} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.4,delay:i*0.05}}
              className="glass rounded-2xl p-6 text-center hover:border-primary/40 transition-all hover:-translate-y-1">
              <div className="w-20 h-20 rounded-full bg-gradient-primary mx-auto mb-4 flex items-center justify-center font-display font-bold text-2xl text-primary-foreground shadow-glow">
                {p.initials}
              </div>
              <h3 className="font-semibold text-lg">{p.name}</h3>
              <p className="text-sm text-muted-foreground mb-3">{p.role}</p>
              <a href="#" aria-label="LinkedIn" className="inline-flex w-9 h-9 rounded-md glass items-center justify-center hover:text-primary hover:border-primary/50 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-padding">
        <div className="container-px text-center mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Our values</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">What we <span className="text-gradient">stand for</span></h2>
        </div>
        <div className="container-px grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v) => (
            <div key={v.title} className="glass rounded-2xl p-6 hover:border-primary/40 transition-all group">
              <div className="w-12 h-12 rounded-lg bg-secondary/80 group-hover:bg-gradient-primary group-hover:shadow-glow flex items-center justify-center mb-4 transition-all">
                <v.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">{v.title}</h3>
              <p className="text-muted-foreground text-sm">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="container-px relative">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Global reach</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Active in <span className="text-gradient">15+ countries</span></h2>
            <p className="text-muted-foreground text-lg">From smart farms in Bangladesh to factories in Germany — hover any pin to see live deployments.</p>
          </div>
          <InteractiveMap />
        </div>
      </section>
    </>
  );
}
