import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="px-4 md:px-8 pb-20">
      <div className="container-px relative rounded-3xl overflow-hidden glass-strong p-10 md:p-16">
        <div className="absolute inset-0 bg-gradient-radial opacity-80" />
        <div className="absolute -top-10 -right-10 w-72 h-72 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-72 h-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative text-center max-w-2xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Ready to <span className="text-gradient">connect your world?</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8">Join hundreds of operators using NexaIoT to monitor, optimize and transform.</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e)=>e.preventDefault()}>
            <Input type="email" placeholder="Enter your work email" className="bg-background/60 h-12 text-base" />
            <Button type="submit" variant="hero" size="lg">Get Started <ArrowRight className="w-4 h-4" /></Button>
          </form>
        </div>
      </div>
    </section>
  );
}
