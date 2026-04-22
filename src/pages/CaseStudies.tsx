import PageHero from "@/components/PageHero";
import { motion } from "framer-motion";
import { TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const cases = [
  {
    client: "GreenLeaf Agriculture Farm — Bangladesh",
    tag: "Agriculture",
    problem: "Inconsistent yields across 200 acres due to manual irrigation and no climate visibility.",
    solution: "Deployed 80 soil sensors, 4 weather stations, and automated valve control with the NexaIoT cloud.",
    results: [{k:"+34%",v:"yield increase"},{k:"-42%",v:"water usage"},{k:"6 wk",v:"deployment"}],
  },
  {
    client: "Vermeer Dairy — Netherlands",
    tag: "Livestock",
    problem: "Herd of 500 cows with rising health incidents and limited visibility into behavior.",
    solution: "GPS smart collars + health vitals monitoring tied into the farm's existing milking system.",
    results: [{k:"-2",v:"outbreaks/yr"},{k:"+18%",v:"milk yield"},{k:"24/7",v:"alerts"}],
  },
  {
    client: "Helix Smart Factory — Germany",
    tag: "Industrial",
    problem: "Unplanned downtime on critical CNC machines costing €2M+ annually.",
    solution: "Vibration + temperature sensing across 120 machines with predictive maintenance models.",
    results: [{k:"-67%",v:"downtime"},{k:"€1.4M",v:"annual savings"},{k:"3 wk",v:"to deploy"}],
  },
  {
    client: "Provence Beekeeping Co-op — France",
    tag: "Beekeeping",
    problem: "Colony collapses going undetected for weeks, hurting honey production.",
    solution: "Hive temperature, weight and acoustic sensors with predictive collapse alerts.",
    results: [{k:"+22%",v:"honey output"},{k:"-80%",v:"colony loss"},{k:"45",v:"hives connected"}],
  },
];

export default function CaseStudies() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title={<>Real operators, <span className="text-gradient">real results</span></>}
        subtitle="A look at how teams are transforming their operations with NexaIoT."
      />
      <section className="px-4 md:px-8 pb-24">
        <div className="container-px grid md:grid-cols-2 gap-6">
          {cases.map((c, i) => (
            <motion.article
              key={c.client}
              initial={{opacity:0,y:20}}
              whileInView={{opacity:1,y:0}}
              viewport={{once:true,margin:"-50px"}}
              transition={{duration:0.5,delay:(i%2)*0.1}}
              className="glass-strong rounded-2xl p-8 hover:border-primary/40 transition-all"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-primary/15 text-primary">{c.tag}</span>
                <TrendingUp className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold mb-5">{c.client}</h3>
              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Problem</p>
                  <p className="text-sm">{c.problem}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Solution</p>
                  <p className="text-sm">{c.solution}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 pt-5 border-t border-border">
                {c.results.map(r => (
                  <div key={r.v} className="text-center">
                    <div className="font-display text-2xl font-bold text-gradient">{r.k}</div>
                    <div className="text-xs text-muted-foreground">{r.v}</div>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
        <div className="text-center mt-14">
          <Button asChild variant="hero" size="lg"><Link to="/contact">Start your case study <ArrowRight className="w-4 h-4" /></Link></Button>
        </div>
      </section>
    </>
  );
}
