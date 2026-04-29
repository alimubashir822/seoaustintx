import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import NewsletterForm from "@/components/NewsletterForm";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Local SEO Blog — Austin SEO Tips & Guides",
  description: "Expert local SEO guides, tips, and industry strategies from the SEO Austin TX team. Stay ahead of Google, Bing, and AI search changes.",
};

const categoryColors: Record<string, string> = {
  "Solar SEO": "bg-yellow-100 text-yellow-800",
  "Strategy": "bg-blue-100 text-blue-800",
  "Dental SEO": "bg-green-100 text-green-800",
  "Pricing": "bg-purple-100 text-purple-800",
  "Architecture SEO": "bg-indigo-100 text-indigo-800",
  "Law Firm SEO": "bg-red-100 text-red-800",
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Blog & Resources"
          headline="Local SEO Insights for Austin Businesses"
          highlightedWord="Austin Businesses"
          description="Stay ahead of Google algorithm updates, AI search trends, and local SEO best practices with expert guides from our Austin team."
          breadcrumbs={[{ label: "Blog", href: "/blog" }]}
        />

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Featured post */}
            <div className="mb-16">
              <p className="text-xs uppercase tracking-widest font-semibold text-orange-500 mb-4">Featured Article</p>
              <div className="grid lg:grid-cols-2 gap-8 items-center bg-slate-900 rounded-3xl overflow-hidden">
                <div className="h-64 lg:h-full bg-gradient-to-br from-orange-500/20 to-slate-800 flex items-center justify-center min-h-48">
                  <span className="text-6xl">☀️</span>
                </div>
                <div className="p-8 lg:pr-10">
                  <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 ${categoryColors[featured.category] ?? "bg-gray-100 text-gray-700"}`}>
                    {featured.category}
                  </span>
                  <h2 className="text-2xl font-bold text-white mb-3 leading-snug">{featured.title}</h2>
                  <p className="text-slate-400 text-sm mb-5">{featured.excerpt}</p>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock className="w-3.5 h-3.5" />{featured.readTime}
                    </span>
                    <span className="text-xs text-slate-500">{featured.date}</span>
                  </div>
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
                  >
                    Read Article <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Rest of posts grid */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-8">All Articles</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {rest.map((post) => (
                  <article
                    key={post.slug}
                    className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl hover:border-orange-100 transition-all duration-300"
                  >
                    <div className="h-44 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                      <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${categoryColors[post.category] ?? "bg-gray-100 text-gray-700"}`}>
                        {post.category}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-slate-900 text-base leading-snug mb-2 group-hover:text-orange-500 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1 text-xs text-slate-400">
                            <Clock className="w-3 h-3" />{post.readTime}
                          </span>
                          <span className="text-xs text-slate-400">{post.date}</span>
                        </div>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="text-xs font-semibold text-orange-500 hover:text-orange-600"
                        >
                          Read →
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16 bg-slate-50 border-t border-gray-100">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Get Austin SEO Tips in Your Inbox</h2>
            <p className="text-slate-600 mb-6">Join 2,000+ Austin business owners who get our weekly local SEO tips, algorithm updates, and growth strategies.</p>
            <NewsletterForm />
            <p className="text-xs text-slate-400 mt-3">No spam. Unsubscribe anytime.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
