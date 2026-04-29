import { ArrowRight, CheckCircle, Star } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-slate-900 text-white pt-24 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-orange-500/15 border border-orange-500/30 text-orange-400 text-sm font-medium px-4 py-2 rounded-full mb-6">
            <Star className="w-4 h-4 fill-current" />
            Austin&apos;s #1 Rated Local SEO Agency
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Austin Local SEO That{" "}
            <span className="text-orange-500">Actually</span>{" "}
            Drives Revenue
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-slate-300 mb-4 max-w-3xl mx-auto">
            We help Austin businesses rank at the top of Google Maps, Google Search, and AI platforms like ChatGPT, Perplexity, and Google AI Overviews — turning local searches into paying customers.
          </p>

          <p className="text-sm text-orange-400 font-medium mb-8">
            ✓ If we don&apos;t move the needle within 60 days, your next month is on us
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-orange-500/25"
            >
              Book a Free Strategy Call
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              See Our Results
            </Link>
          </div>

          {/* Trust bullets */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            {[
              "100+ Verified Client Reviews",
              "26,500+ Hours of Experience",
              "No Long-Term Contracts",
              "60-Day ROI Guarantee",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-orange-500" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* AI platforms */}
        <div className="mt-16 text-center">
          <p className="text-xs uppercase tracking-widest text-slate-500 mb-5 font-medium">
            We rank you on every major search platform
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
            {["Google", "Bing", "ChatGPT", "Perplexity", "Claude", "Google AI Overviews", "Gemini"].map((platform) => (
              <span key={platform} className="text-slate-400 text-sm font-semibold tracking-wide">
                {platform}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
