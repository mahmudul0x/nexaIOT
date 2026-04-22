// Shared blog post data — used by Blog list, sidebar, and details page
import featuredImg from "@/assets/blog-featured.jpg";
import heroAg from "@/assets/hero-agriculture.jpg";
import heroLv from "@/assets/hero-livestock.jpg";
import heroBio from "@/assets/hero-biometric.jpg";
import heroInd from "@/assets/hero-industrial.jpg";
import heroCity from "@/assets/hero-smartcity.jpg";
import heroTech from "@/assets/hero-tech.jpg";

export type BlogPost = {
  slug: string;
  tag: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
  date: string;
  read: string;
  author: string;
  featured?: boolean;
};

export const posts: BlogPost[] = [
  {
    slug: "iot-precision-agriculture-2025",
    tag: "Agriculture",
    title: "How IoT is reshaping precision agriculture in 2025",
    excerpt: "From hyper-local weather to autonomous irrigation, here's how connected farms are pulling ahead.",
    content: [
      "Precision agriculture has crossed an inflection point. What used to require six-figure investments and dedicated field engineers is now possible with off-the-shelf IoT kits and SaaS dashboards.",
      "We're seeing three trends accelerate in 2025: hyper-local weather modeling, autonomous variable-rate irrigation, and edge-AI for plant disease detection. Together, they're delivering 25–40% yield gains in early adopters.",
      "The biggest winners are mid-sized operators — farms between 100 and 2,000 acres — who finally have tools previously reserved for industrial agribusiness.",
      "If you're starting now, focus on three sensors: soil moisture at multiple depths, hyper-local weather, and a single multi-spectral camera. Everything else can wait.",
    ],
    image: featuredImg,
    date: "Apr 12, 2025",
    read: "8 min",
    author: "Mira Khan",
    featured: true,
  },
  {
    slug: "5-kpis-smart-farm",
    tag: "Agriculture",
    title: "5 KPIs every smart farm should track",
    excerpt: "Yield per acre is just the start — here are the metrics that actually move the needle.",
    content: [
      "Modern farms drown in data. The trick isn't collecting more — it's tracking the right five things.",
      "1. Soil moisture variance across zones. 2. Water-use efficiency (kg crop / L water). 3. Energy per kg yield. 4. Pest pressure index. 5. Labor hours per hectare.",
      "Track these weekly, share them with your team, and watch decisions get sharper within a single season.",
    ],
    image: heroAg, date: "Apr 02, 2025", read: "6 min", author: "Mira Khan",
  },
  {
    slug: "biometric-trust",
    tag: "Security",
    title: "Designing biometric systems people actually trust",
    excerpt: "Trust is a UX problem before it's a security one. Here's how to design for both.",
    content: [
      "Biometric security fails when users don't trust it. Trust is built by transparency: show what's stored, where, and for how long.",
      "Local-first matching, opaque template storage, and a clear opt-out path are non-negotiable. Audit logs visible to end users go further than any compliance badge.",
    ],
    image: heroBio, date: "Mar 26, 2025", read: "5 min", author: "Daniel Vogt",
  },
  {
    slug: "predictive-maintenance-playbook",
    tag: "Industrial",
    title: "Predictive maintenance: a practical playbook",
    excerpt: "Stop guessing when your motors will fail. Start measuring vibration, current and temperature.",
    content: [
      "Predictive maintenance is no longer the realm of Fortune 500 plants. With $300 sensors and a basic ML model, any factory can cut unplanned downtime by 30–50%.",
      "Start with your top 5 most expensive failure modes. Instrument those assets first. Iterate from there.",
    ],
    image: heroInd, date: "Mar 18, 2025", read: "10 min", author: "Priya Anand",
  },
  {
    slug: "connected-dairy-12-months",
    tag: "Livestock",
    title: "Inside the connected dairy: 12 months later",
    excerpt: "What we learned after a year of running a fully instrumented dairy operation.",
    content: [
      "Twelve months in, the connected dairy is delivering — but not always in the ways we expected.",
      "Heat detection accuracy is up 22%. Mastitis caught 3 days earlier on average. But the biggest surprise? Worker satisfaction. Operators love having data to back their instincts.",
    ],
    image: heroLv, date: "Mar 09, 2025", read: "7 min", author: "Tariq Hossain",
  },
  {
    slug: "iot-event-bus",
    tag: "Cloud",
    title: "Why your IoT stack needs an event bus",
    excerpt: "Polling APIs is a 2010 architecture. Here's why event-driven IoT scales better.",
    content: [
      "Every mature IoT platform eventually adopts an event bus. The reason is simple: devices don't fit a request/response pattern.",
      "An event bus decouples producers from consumers, enables replay, and turns analytics from an afterthought into a first-class citizen.",
    ],
    image: heroCity, date: "Feb 28, 2025", read: "9 min", author: "Jonas Lindqvist",
  },
  {
    slug: "carbon-impact-iot",
    tag: "Sustainability",
    title: "Measuring carbon impact across deployments",
    excerpt: "Every connected device has a footprint. Here's how to measure — and shrink — yours.",
    content: [
      "Sustainability claims need numbers. We built an internal model that estimates the lifecycle carbon impact of every NexaIoT device.",
      "Result: our average sensor pays back its embedded carbon in 14 weeks of operation through energy and resource savings it enables downstream.",
    ],
    image: heroTech, date: "Feb 14, 2025", read: "6 min", author: "Elena Rossi",
  },
];

export const categories = ["All", "Agriculture", "Livestock", "Industrial", "Security", "Cloud", "Sustainability"];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
