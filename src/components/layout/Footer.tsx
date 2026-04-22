import { Link } from "react-router-dom";
import { Zap, Github, Twitter, Linkedin, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-border/60 bg-card/30 backdrop-blur-xl">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="container-px px-4 md:px-8 py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow">
              <Zap className="w-5 h-5 text-primary-foreground" strokeWidth={2.5} />
            </div>
            <span className="font-display font-bold text-xl">Nexa<span className="text-gradient">IoT</span></span>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            Connect. Monitor. Transform. Building the connected fabric of tomorrow's industries.
          </p>
          <div className="flex gap-3 mt-5">
            {[Twitter, Linkedin, Github, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-md glass hover:border-primary/50 hover:text-primary flex items-center justify-center transition-colors">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {["Smart Agriculture","Livestock Monitoring","Beehive Systems","Biometric Security","Industrial IoT","Cloud Dashboard"].map((s)=>(
              <li key={s}><Link to="/services" className="hover:text-primary transition-colors">{s}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
            <li><Link to="/case-studies" className="hover:text-primary">Case Studies</Link></li>
            <li><Link to="/blog" className="hover:text-primary">Insights</Link></li>
            <li><Link to="/products" className="hover:text-primary">Products</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Stay Connected</h4>
          <p className="text-sm text-muted-foreground mb-3">Monthly insights on the future of IoT.</p>
          <form className="flex gap-2" onSubmit={(e)=>e.preventDefault()}>
            <Input type="email" placeholder="you@company.com" className="bg-background/60" />
            <Button type="submit" variant="hero" size="sm">Join</Button>
          </form>
          <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> Berlin · Dhaka · Singapore</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> hello@nexaiot.com</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> +1 (415) 555-0199</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="container-px px-4 md:px-8 py-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} NexaIoT Technologies. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
            <a href="#" className="hover:text-primary">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
