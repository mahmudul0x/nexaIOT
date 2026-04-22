import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, Share2, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { getPost, posts } from "@/data/blogPosts";

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPost(slug) : undefined;

  if (!post) {
    return (
      <section className="section-padding container-px text-center">
        <h1 className="font-display text-4xl font-bold mb-4">Article not found</h1>
        <p className="text-muted-foreground mb-8">It may have been moved or removed.</p>
        <Button asChild variant="hero"><Link to="/blog">Back to insights</Link></Button>
      </section>
    );
  }

  const related = posts.filter((p) => p.slug !== post.slug && p.tag === post.tag).slice(0, 3);

  return (
    <article className="pt-28">
      {/* Hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover opacity-30" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>
        <div className="relative container-px px-4 md:px-8 py-16 md:py-24">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6">
            <ArrowLeft className="w-4 h-4" /> All insights
          </Link>
          <div className="flex flex-wrap gap-2 mb-5">
            <span className="text-[10px] uppercase tracking-widest font-semibold px-3 py-1 rounded-full glass-strong border-primary/30 text-primary flex items-center gap-1">
              <Tag className="w-3 h-3" /> {post.tag}
            </span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-6xl font-bold leading-[1.05] max-w-4xl mb-6"
          >
            {post.title}
          </motion.h1>
          <p className="text-lg text-muted-foreground max-w-2xl mb-8">{post.excerpt}</p>
          <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center font-semibold text-primary-foreground">
                {post.author.split(" ").map((s) => s[0]).join("")}
              </div>
              <div>
                <div className="text-foreground font-medium">{post.author}</div>
                <div className="text-xs">Author</div>
              </div>
            </div>
            <span className="hidden md:inline w-px h-8 bg-border" />
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{post.date}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{post.read} read</span>
          </div>
        </div>
      </header>

      {/* Hero image */}
      <div className="container-px px-4 md:px-8">
        <div className="rounded-3xl overflow-hidden glass-strong">
          <img src={post.image} alt={post.title} className="w-full aspect-[16/8] object-cover" />
        </div>
      </div>

      {/* Content */}
      <section className="px-4 md:px-8 py-16">
        <div className="container-px max-w-3xl">
          <div className="prose prose-invert max-w-none">
            {post.content.map((para, i) => (
              <p key={i} className="text-lg leading-relaxed text-foreground/85 mb-6">
                {para}
              </p>
            ))}
          </div>

          <div className="mt-12 flex items-center justify-between glass rounded-2xl p-5">
            <span className="text-sm text-muted-foreground">Enjoyed this article?</span>
            <Button variant="glass" size="sm"><Share2 className="w-4 h-4" /> Share</Button>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="section-padding bg-card/20">
          <div className="container-px">
            <h3 className="font-display text-3xl font-bold mb-8">More in <span className="text-gradient">{post.tag}</span></h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((p) => (
                <Link key={p.slug} to={`/blog/${p.slug}`} className="glass rounded-2xl overflow-hidden hover:border-primary/40 transition-all group">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  </div>
                  <div className="p-5">
                    <h4 className="font-display font-semibold mb-2 group-hover:text-primary transition-colors">{p.title}</h4>
                    <p className="text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
