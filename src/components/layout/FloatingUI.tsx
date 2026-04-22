import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-24 right-6 z-40 w-11 h-11 rounded-full glass-strong hover:border-primary/50 hover:text-primary flex items-center justify-center transition-all animate-fade-in"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/14155550199"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-primary shadow-glow flex items-center justify-center hover:scale-110 transition-transform animate-glow-pulse"
    >
      <MessageCircle className="w-6 h-6 text-primary-foreground" />
    </a>
  );
}

export function CookieBanner() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!localStorage.getItem("nexa-cookies")) setOpen(true);
  }, []);
  if (!open) return null;
  const accept = () => { localStorage.setItem("nexa-cookies", "1"); setOpen(false); };
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 p-4 animate-fade-in">
      <div className="container-px glass-strong rounded-xl px-5 py-4 flex flex-col md:flex-row items-start md:items-center gap-4">
        <p className="text-sm text-muted-foreground flex-1">
          We use cookies to enhance your experience and analyze site usage. By continuing, you accept our cookie policy.
        </p>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
            <X className="w-4 h-4 mr-1" /> Decline
          </Button>
          <Button variant="hero" size="sm" onClick={accept}>Accept</Button>
        </div>
      </div>
    </div>
  );
}
