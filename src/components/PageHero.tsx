import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function PageHero({ eyebrow, title, subtitle, children }: { eyebrow: string; title: ReactNode; subtitle?: string; children?: ReactNode }) {
  return (
    <section className="relative pt-36 pb-20 px-4 md:px-8 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/20 blur-[120px] rounded-full" />
      <div className="container-px relative text-center max-w-3xl mx-auto">
        <motion.p initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:0.5}} className="text-xs uppercase tracking-[0.3em] text-primary mb-5">
          {eyebrow}
        </motion.p>
        <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.1}} className="font-display text-5xl md:text-6xl font-bold leading-tight mb-6">
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.2}} className="text-lg text-muted-foreground leading-relaxed">
            {subtitle}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  );
}
