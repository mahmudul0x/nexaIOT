import PageHero from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Sprout, Beef, FlaskConical, PawPrint, Fingerprint, Factory, Cloud, Code2, Check, ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const services = [
  { icon: Sprout, title: "Smart Agriculture IoT", price: "$499", desc: "Full-stack precision farming with soil, weather and irrigation intelligence.", features: ["Multi-zone soil sensors","Weather + irrigation control","Mobile + web dashboards","24/7 SMS alerts"] },
  { icon: Beef, title: "Livestock & Cow Farm Monitoring", price: "$349", desc: "Real-time herd health, location and behavior analytics.", features: ["GPS smart collars","Health vitals tracking","Geofencing alerts","Breeding insights"] },
  { icon: FlaskConical, title: "Beehive Smart Monitoring", price: "$199", desc: "Hive temperature, humidity and weight sensing for healthier colonies.", features: ["Hive weight scale","Acoustic monitoring","Climate sensors","Predictive alerts"] },
  { icon: PawPrint, title: "General Livestock Farming IoT", price: "$299", desc: "Versatile sensors for sheep, goats and mixed livestock operations.", features: ["Wearable trackers","Feed monitoring","Pen automation","Reporting suite"] },
  { icon: Fingerprint, title: "Fingerprint & Biometric Entry", price: "$249", desc: "Enterprise-grade biometric access control for buildings and assets.", features: ["Fingerprint + face ID","Cloud-managed users","Audit logs","Door + lock integration"] },
  { icon: Factory, title: "Industrial IoT & Factory Automation", price: "$799", desc: "Connect machines, monitor vibration and unlock predictive maintenance.", features: ["Vibration + temp sensors","Energy monitoring","Predictive maintenance","SCADA integration"] },
  { icon: Cloud, title: "IoT Cloud Dashboard & Analytics", price: "$149", desc: "Beautiful, real-time dashboards with alerts and historical analytics.", features: ["Custom widgets","Real-time alerts","Role-based access","REST + Webhooks"] },
  { icon: Code2, title: "Custom IoT Software Development", price: "Custom", desc: "Tailored hardware + software solutions for unique operations.", features: ["Discovery workshop","Hardware sourcing","Custom firmware","Long-term support"] },
];

const tiers = [
  { name: "Starter", price: "$99", period: "/mo", desc: "For pilots and small farms.", features: ["1 connected device","Basic monitoring","Email support","30-day data retention"], popular: false },
  { name: "Growth", price: "$299", period: "/mo", desc: "Scale across teams and sites.", features: ["Up to 10 devices","Full dashboard","Priority support","1-year retention","API access"], popular: true },
  { name: "Enterprise", price: "Custom", period: "", desc: "Mission-critical deployments.", features: ["Unlimited devices","Custom integrations","Dedicated manager","On-prem option","SLA + security audits"], popular: false },
];

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services & Pricing"
        title={<>Everything you need to <span className="text-gradient">connect & scale</span></>}
        subtitle="Production-ready IoT solutions across industries — transparent pricing, no hidden costs."
      />

      <section className="px-4 md:px-8 pb-20">
        <div className="container-px grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{opacity:0,y:20}}
              whileInView={{opacity:1,y:0}}
              viewport={{once:true,margin:"-50px"}}
              transition={{duration:0.5,delay:(i%4)*0.06}}
              className="group glass rounded-2xl p-6 hover:border-primary/50 hover:shadow-glow transition-all duration-500 flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow">
                  <s.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-accent/15 text-accent">
                  {s.price === "Custom" ? "Custom" : `from ${s.price}/mo`}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{s.desc}</p>
              <ul className="space-y-1.5 mb-6 flex-1">
                {s.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <div className="flex gap-2">
                <Button asChild variant="hero" size="sm" className="flex-1"><Link to="/contact">Get Started</Link></Button>
                <Button asChild variant="glass" size="sm" className="flex-1"><Link to="/contact">Learn More</Link></Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-padding">
        <div className="container-px text-center mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Pricing plans</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">Choose your <span className="text-gradient">scale</span></h2>
        </div>
        <div className="container-px grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tiers.map((t) => (
            <div key={t.name} className={`relative rounded-2xl p-8 transition-all ${t.popular ? "bg-gradient-card border-2 border-primary/60 shadow-glow scale-[1.02]" : "glass hover:border-primary/30"}`}>
              {t.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-accent text-accent-foreground text-xs font-semibold flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" /> Most Popular
                </div>
              )}
              <h3 className="font-display text-2xl font-semibold mb-1">{t.name}</h3>
              <p className="text-sm text-muted-foreground mb-5">{t.desc}</p>
              <div className="mb-6">
                <span className="font-display text-5xl font-bold">{t.price}</span>
                <span className="text-muted-foreground">{t.period}</span>
              </div>
              <ul className="space-y-2 mb-8">
                {t.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm"><Check className="w-4 h-4 text-primary mt-0.5" /><span>{f}</span></li>
                ))}
              </ul>
              <Button asChild variant={t.popular ? "hero" : "glass"} className="w-full"><Link to="/contact">{t.price === "Custom" ? "Talk to Sales" : "Start Free Trial"} <ArrowRight className="w-4 h-4" /></Link></Button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
