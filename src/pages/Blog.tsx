import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/PageHero";
import { Input } from "@/components/ui/input";
import { Search, Calendar, Clock, ArrowRight, Tag } from "lucide-react";
import { motion } from "framer-motion";
import { posts, categories } from "@/data/blogPosts";

export default function Blog() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");

  const featured = posts.find((p) => p.featured)!;

  const filtered = useMemo(() => {
    return posts
      .filter((p) => !p.featured)
      .filter((p) => (cat === "All" ? true : p.tag === cat))
      .filter((p) => (q ? (p.title + p.excerpt + p.tag).toLowerCase().includes(q.toLowerCase()) : true));
  }, [cat, q]);

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title={<>Ideas from the <span className="text-gradient">connected edge</span></>}
        subtitle="Field notes, playbooks and product thinking from the NexaIoT team."
      />

      <section className="px-4 md:px-8 pb-20">
        <div className="container-px grid lg:grid-cols-[1fr_300px] gap-10">
          <div>
            {/* Featured article */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-strong rounded-3xl overflow-hidden mb-10 group hover:border-primary/50 transition-all"
            >
              <Link to={`/blog/${featured.slug}`} className="block">
                <div className="relative aspect-[16/8] overflow-hidden">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    width={1600}
                    height={900}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  <div className="absolute top-5 left-5 flex gap-2">
                    <span className="text-[10px] uppercase tracking-widest font-semibold px-3 py-1 rounded-full bg-gradient-accent text-accent-foreground shadow-glow-accent">
                      Featured
                    </span>
                    <span className="text-[10px] uppercase tracking-widest font-semibold px-3 py-1 rounded-full glass-strong border-primary/30 text-primary">
                      {featured.tag}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <h2 className="font-display text-2xl md:text-4xl font-bold mb-3 group-hover:text-primary transition-colors leading-tight">
                      {featured.title}
                    </h2>
                    <p className="text-muted-foreground mb-4 max-w-2xl">{featured.excerpt}</p>
                    <div className="flex items-center gap-5 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{featured.date}</span>
                      <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{featured.read}</span>
                      <span className="text-primary inline-flex items-center gap-1 ml-auto font-medium">
                        Read article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>

            {/* Category filter pills */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`px-4 py-2 rounded-full text-sm transition-all border ${
                    cat === c
                      ? "bg-gradient-primary text-primary-foreground shadow-glow border-transparent"
                      : "glass border-border hover:border-primary/50 hover:text-primary"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Posts grid */}
            {filtered.length === 0 ? (
              <div className="glass rounded-2xl p-12 text-center text-muted-foreground">
                No posts match your search.
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-5">
                {filtered.map((p, i) => (
                  <motion.article
                    key={p.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="glass rounded-2xl overflow-hidden hover:border-primary/40 transition-all group hover:-translate-y-1"
                  >
                    <Link to={`/blog/${p.slug}`} className="block">
                      <div className="aspect-[16/9] overflow-hidden relative">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          loading="lazy"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full glass-strong border-primary/30 text-primary">
                            {p.tag}
                          </span>
                        </div>
                      </div>
                      <div className="p-5">
                        <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors leading-snug">
                          {p.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{p.excerpt}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border/50">
                          <span>{p.author}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{p.read}</span>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="glass rounded-2xl p-5">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search insights"
                  className="pl-9 bg-background/60"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
              </div>
            </div>
            <div className="glass rounded-2xl p-5">
              <h4 className="font-display font-semibold mb-4 flex items-center gap-2"><Tag className="w-4 h-4 text-primary" /> Categories</h4>
              <ul className="space-y-1">
                {categories.map((c) => {
                  const count = c === "All" ? posts.length : posts.filter((p) => p.tag === c).length;
                  return (
                    <li key={c}>
                      <button
                        onClick={() => setCat(c)}
                        className={`w-full text-left flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                          cat === c ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                        }`}
                      >
                        <span>{c}</span>
                        <span className="text-xs opacity-70">{count}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="glass rounded-2xl p-5">
              <h4 className="font-display font-semibold mb-3">Recent posts</h4>
              <ul className="space-y-3">
                {posts.slice(0, 4).map((p) => (
                  <li key={p.slug}>
                    <Link to={`/blog/${p.slug}`} className="text-sm hover:text-primary transition-colors block leading-snug">
                      {p.title}
                    </Link>
                    <span className="text-xs text-muted-foreground">{p.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
