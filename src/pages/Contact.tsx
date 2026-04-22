import { useState } from "react";
import PageHero from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Mail, Phone, Clock, Send, MessageSquare, Twitter, Linkedin, Github, Headphones, Calendar, Sparkles } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Message sent", description: "We'll get back to you within 24 hours." });
    }, 800);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let's <span className="text-gradient">talk IoT</span></>}
        subtitle="Tell us about your project — we'll help you scope, prototype and ship in record time."
      />

      {/* Quick contact options */}
      <section className="px-4 md:px-8 pb-12">
        <div className="container-px grid sm:grid-cols-3 gap-5">
          {[
            { icon: MessageSquare, title: "Chat with sales", desc: "Avg. response: 2 min", action: "Start chat", color: "from-primary/20" },
            { icon: Calendar, title: "Book a demo", desc: "30-min product tour", action: "Pick a slot", color: "from-accent/20" },
            { icon: Headphones, title: "Customer support", desc: "24/7 for enterprise", action: "Open ticket", color: "from-primary/20" },
          ].map((c, i) => (
            <motion.button
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group relative glass rounded-2xl p-6 text-left overflow-hidden hover:border-primary/50 hover:-translate-y-1 transition-all"
            >
              <div className={`absolute -top-20 -right-20 w-48 h-48 rounded-full bg-gradient-to-br ${c.color} to-transparent blur-3xl opacity-60 group-hover:opacity-100 transition`} />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary shadow-glow flex items-center justify-center mb-4">
                  <c.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-1">{c.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{c.desc}</p>
                <span className="text-sm text-primary font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  {c.action} →
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Main form + info */}
      <section className="px-4 md:px-8 pb-24">
        <div className="container-px grid lg:grid-cols-[1.4fr_1fr] gap-8">
          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative glass-strong rounded-3xl p-8 md:p-10 overflow-hidden"
          >
            <div className="absolute -top-32 -right-32 w-72 h-72 rounded-full bg-primary/15 blur-3xl pointer-events-none" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="text-xs uppercase tracking-[0.3em] text-primary">Get in touch</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">Start your IoT journey</h2>
              <p className="text-muted-foreground mb-8">Fill the form and our solutions team will reach out within one business day.</p>

              <div className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="mb-2 block text-xs uppercase tracking-wider text-muted-foreground">Full Name *</Label>
                    <Input required placeholder="Jane Doe" className="bg-background/60 h-12" />
                  </div>
                  <div>
                    <Label className="mb-2 block text-xs uppercase tracking-wider text-muted-foreground">Work Email *</Label>
                    <Input required type="email" placeholder="you@company.com" className="bg-background/60 h-12" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="mb-2 block text-xs uppercase tracking-wider text-muted-foreground">Company</Label>
                    <Input placeholder="Acme Corp" className="bg-background/60 h-12" />
                  </div>
                  <div>
                    <Label className="mb-2 block text-xs uppercase tracking-wider text-muted-foreground">Phone</Label>
                    <Input placeholder="+1 (555) 000-0000" className="bg-background/60 h-12" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="mb-2 block text-xs uppercase tracking-wider text-muted-foreground">Service Interest</Label>
                    <Select>
                      <SelectTrigger className="bg-background/60 h-12"><SelectValue placeholder="Choose a service" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ag">Smart Agriculture</SelectItem>
                        <SelectItem value="lv">Livestock Monitoring</SelectItem>
                        <SelectItem value="bee">Beehive Systems</SelectItem>
                        <SelectItem value="bio">Biometric Security</SelectItem>
                        <SelectItem value="ind">Industrial IoT</SelectItem>
                        <SelectItem value="cloud">Cloud Dashboard</SelectItem>
                        <SelectItem value="custom">Custom Development</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="mb-2 block text-xs uppercase tracking-wider text-muted-foreground">Budget</Label>
                    <Select>
                      <SelectTrigger className="bg-background/60 h-12"><SelectValue placeholder="Estimated budget" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="s">Under $5k</SelectItem>
                        <SelectItem value="m">$5k – $25k</SelectItem>
                        <SelectItem value="l">$25k – $100k</SelectItem>
                        <SelectItem value="xl">$100k+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label className="mb-2 block text-xs uppercase tracking-wider text-muted-foreground">Project Details *</Label>
                  <Textarea required rows={5} placeholder="Tell us about your project, timeline, and goals…" className="bg-background/60" />
                </div>
                <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
                  {loading ? "Sending…" : <>Send Message <Send className="w-4 h-4" /></>}
                </Button>
                <p className="text-xs text-muted-foreground text-center">By submitting you agree to our privacy policy. We never share your data.</p>
              </div>
            </div>
          </motion.form>

          {/* Side info */}
          <div className="space-y-5">
            {/* Office card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-strong rounded-3xl overflow-hidden"
            >
              <div className="relative h-56 overflow-hidden">
                <iframe
                  title="Berlin HQ"
                  className="absolute inset-0 w-full h-full grayscale contrast-125 brightness-75 invert"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=13.388%2C52.516%2C13.422%2C52.524&layer=mapnik&marker=52.520%2C13.405"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
                  <div className="inline-flex items-center gap-2 glass-strong rounded-full px-3 py-1 text-xs">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> HQ live
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <div className="text-xs uppercase tracking-wider text-primary mb-1">Headquarters</div>
                  <div className="font-display text-lg font-semibold">Berlin, Germany</div>
                </div>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Friedrichstr. 100, 10117 Berlin</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <a href="mailto:hello@nexaiot.com" className="hover:text-primary">hello@nexaiot.com</a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <a href="tel:+14155550199" className="hover:text-primary">+1 (415) 555-0199</a>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Hours */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-primary" />
                <h3 className="font-display text-lg font-semibold">Business Hours</h3>
              </div>
              <ul className="space-y-2.5 text-sm">
                <li className="flex justify-between"><span className="text-muted-foreground">Monday — Friday</span><span className="font-medium">9:00 — 18:00 CET</span></li>
                <li className="flex justify-between"><span className="text-muted-foreground">Saturday</span><span className="font-medium">10:00 — 14:00 CET</span></li>
                <li className="flex justify-between"><span className="text-muted-foreground">Sunday</span><span className="text-muted-foreground">Closed</span></li>
              </ul>
              <div className="mt-4 pt-4 border-t border-border/50 flex items-center gap-2 text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span className="text-muted-foreground">Enterprise customers get 24/7 priority support</span>
              </div>
            </div>

            {/* Socials */}
            <div className="glass rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold mb-3">Follow us</h3>
              <div className="flex gap-2">
                {[Twitter, Linkedin, Github].map((Icon, i) => (
                  <a key={i} href="#" aria-label="Social" className="w-11 h-11 rounded-xl glass hover:border-primary/50 hover:text-primary flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
