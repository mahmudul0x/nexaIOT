import PageHero from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Cpu, MapPin, Thermometer, Fingerprint, Activity, CloudRain, ArrowRight, Check, Star, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import imgSoil from "@/assets/product-soil.jpg";
import imgCollar from "@/assets/product-collar.jpg";
import imgHive from "@/assets/product-hive.jpg";
import imgLock from "@/assets/product-lock.jpg";
import imgVibration from "@/assets/product-vibration.jpg";
import imgWeather from "@/assets/product-weather.jpg";

const products = [
  {
    icon: Cpu, image: imgSoil, name: "Smart Soil Sensor Kit", category: "Agriculture",
    desc: "Multi-depth soil moisture, NPK and pH sensing for precision agriculture.",
    specs: ["LoRaWAN + 4G", "IP67 rated", "5-year battery"],
    price: "$249", priceNote: "/unit", rating: 4.9, badge: "Best Seller",
  },
  {
    icon: MapPin, image: imgCollar, name: "Livestock GPS Collar", category: "Livestock",
    desc: "Lightweight GPS + accelerometer collar for cattle, sheep and goats.",
    specs: ["Solar assisted", "Geofencing", "30-day battery"],
    price: "$179", priceNote: "/unit", rating: 4.8,
  },
  {
    icon: Thermometer, image: imgHive, name: "Beehive Climate Monitor", category: "Apiary",
    desc: "Climate, weight and acoustic sensing for healthy beekeeping.",
    specs: ["Bluetooth + LoRa", "Hive scale", "Cloud sync"],
    price: "$129", priceNote: "/unit", rating: 4.9, badge: "New",
  },
  {
    icon: Fingerprint, image: imgLock, name: "Smart Fingerprint Lock Panel", category: "Security",
    desc: "Enterprise biometric access with cloud-managed user permissions.",
    specs: ["Face + finger", "PoE + Wi-Fi", "Audit log"],
    price: "$399", priceNote: "/unit", rating: 4.7,
  },
  {
    icon: Activity, image: imgVibration, name: "Industrial Vibration Sensor", category: "Industrial",
    desc: "Detect anomalies in motors and rotating equipment in real time.",
    specs: ["3-axis MEMS", "Modbus + MQTT", "ATEX-ready"],
    price: "$329", priceNote: "/unit", rating: 4.8,
  },
  {
    icon: CloudRain, image: imgWeather, name: "Weather & Irrigation Controller", category: "Agriculture",
    desc: "Hyper-local weather + automated valve control for fields and gardens.",
    specs: ["8-zone valves", "Rain + wind", "Mobile app"],
    price: "$459", priceNote: "/unit", rating: 4.9, badge: "Popular",
  },
];

export default function Products() {
  return (
    <>
      <PageHero
        eyebrow="Hardware"
        title={<>Products engineered for <span className="text-gradient">the field</span></>}
        subtitle="A modular hardware lineup that pairs seamlessly with the NexaIoT cloud."
      />
      <section className="px-4 md:px-8 pb-24">
        <div className="container-px grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative glass rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-glow"
            >
              {/* Image with overlay */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  width={1024}
                  height={768}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />

                {/* Floating chips */}
                <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                  <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-full glass-strong border-primary/30 text-primary">
                    {p.category}
                  </span>
                  {p.badge && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-gradient-accent text-accent-foreground shadow-glow-accent flex items-center gap-1">
                      <Zap className="w-3 h-3" /> {p.badge}
                    </span>
                  )}
                </div>

                {/* Icon badge */}
                <div className="absolute -bottom-6 right-6 w-14 h-14 rounded-2xl bg-gradient-primary shadow-glow flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform duration-500">
                  <p.icon className="w-7 h-7 text-primary-foreground" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 pt-8">
                <div className="flex items-center gap-2 mb-3 text-xs">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className={`w-3 h-3 ${k < Math.floor(p.rating) ? "fill-accent text-accent" : "text-muted"}`} />
                    ))}
                  </div>
                  <span className="text-muted-foreground">{p.rating}</span>
                </div>

                <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{p.name}</h3>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed line-clamp-2">{p.desc}</p>

                <ul className="space-y-2 mb-6">
                  {p.specs.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-xs text-foreground/80">
                      <Check className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>

                <div className="flex items-end justify-between mb-5 pt-5 border-t border-border/50">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5">From</div>
                    <div className="font-display text-2xl font-bold text-gradient">
                      {p.price}<span className="text-sm text-muted-foreground font-normal">{p.priceNote}</span>
                    </div>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">In stock</span>
                </div>

                <div className="flex gap-2">
                  <Button asChild variant="hero" size="sm" className="flex-1">
                    <Link to="/contact">Request Demo <ArrowRight className="w-4 h-4" /></Link>
                  </Button>
                  <Button asChild variant="glass" size="sm">
                    <Link to="/contact">Buy</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
