import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts } from "@/lib/data";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-slate-900 text-white pt-28 pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
              <Link href="/" className="hover:text-slate-300">Home</Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-slate-300">Blog</Link>
              <span>/</span>
              <span className="text-slate-400">{post.title}</span>
            </nav>
            <span className="inline-block bg-orange-500/20 text-orange-400 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4 leading-snug">{post.title}</h1>
            <div className="flex items-center gap-4 text-slate-400 text-sm">
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{post.readTime}</span>
              <span>{post.date}</span>
              <span>By SEO Austin TX Team</span>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Article */}
              <article className="lg:col-span-2">
                <div className="prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-h2:text-2xl prose-h3:text-xl prose-p:text-slate-600 prose-p:leading-relaxed prose-li:text-slate-600 prose-strong:text-slate-900">
                  {post.content.split("\n\n").map((block, i) => {
                    if (block.startsWith("## ")) {
                      return <h2 key={i} className="text-2xl font-bold text-slate-900 mt-10 mb-4">{block.slice(3)}</h2>;
                    }
                    if (block.startsWith("### ")) {
                      return <h3 key={i} className="text-xl font-bold text-slate-900 mt-8 mb-3">{block.slice(4)}</h3>;
                    }
                    if (block.startsWith("- ")) {
                      const items = block.split("\n").filter((l) => l.startsWith("- "));
                      return (
                        <ul key={i} className="space-y-2 my-4 list-none pl-0">
                          {items.map((item, j) => (
                            <li key={j} className="flex items-start gap-2 text-slate-600">
                              <span className="text-orange-500 mt-1">•</span>
                              <span>{item.slice(2)}</span>
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    if (block.trim()) {
                      return <p key={i} className="text-slate-600 leading-relaxed mb-4">{block}</p>;
                    }
                    return null;
                  })}
                </div>

                <div className="mt-12 pt-8 border-t border-gray-100">
                  <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-orange-500 transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Back to Blog
                  </Link>
                </div>
              </article>

              {/* Sidebar */}
              <aside className="lg:col-span-1 space-y-6">
                {/* CTA card */}
                <div className="bg-slate-900 text-white rounded-2xl p-6">
                  <h3 className="font-bold text-lg mb-2">Ready to Rank Higher?</h3>
                  <p className="text-slate-400 text-sm mb-4">Book a free strategy call and get a custom SEO plan for your Austin business.</p>
                  <Link
                    href="/contact"
                    className="block bg-orange-500 hover:bg-orange-600 text-white text-center font-semibold px-5 py-3 rounded-xl transition-colors text-sm"
                  >
                    Book Free Call
                  </Link>
                </div>

                {/* Related posts */}
                <div>
                  <h3 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wider">Related Articles</h3>
                  <div className="space-y-4">
                    {related.map((rp) => (
                      <Link key={rp.slug} href={`/blog/${rp.slug}`} className="block group">
                        <p className="text-sm font-semibold text-slate-700 group-hover:text-orange-500 transition-colors leading-snug mb-1">
                          {rp.title}
                        </p>
                        <span className="text-xs text-slate-400">{rp.readTime}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Services */}
                <div className="bg-orange-50 rounded-2xl p-5">
                  <h3 className="font-bold text-slate-900 mb-3 text-sm">Our Services</h3>
                  <ul className="space-y-2">
                    {["Local SEO", "AI Search Optimization", "Google Business Profile", "Local PPC"].map((s) => (
                      <li key={s}>
                        <Link href="/services" className="flex items-center gap-2 text-sm text-slate-700 hover:text-orange-600 transition-colors">
                          <ArrowRight className="w-3.5 h-3.5 text-orange-500" /> {s}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
