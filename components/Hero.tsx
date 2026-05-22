import { ArrowRight, CheckCircle, Star, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative text-white pt-24 pb-20 overflow-hidden bg-trust">
      {/* Layered background glows */}
      <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-orange-500/12 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-green-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-blue-400/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-blue-100 text-sm font-medium px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            Austin&apos;s #1 Rated Local SEO Agency
          </div>

          {/* Headline */}
          <h1 className="mb-6 text-white">
            Austin Local SEO That{" "}
            <span className="gradient-text">Actually</span>{" "}
            Drives Revenue
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-blue-100 mb-4 max-w-3xl mx-auto leading-relaxed">
            We help Austin businesses rank at the top of Google Maps, Google Search, and AI platforms like ChatGPT, Perplexity, and Google AI Overviews — turning local searches into paying customers.
          </p>

          <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-400/30 text-green-300 text-sm font-medium px-4 py-2 rounded-full mb-8">
            <TrendingUp className="w-4 h-4" />
            If we don&apos;t move the needle within 60 days, your next month is on us
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/contact"
              className="btn-cta inline-flex items-center justify-center gap-2 text-white font-bold px-8 py-4 rounded-xl text-lg"
            >
              Book a Free Strategy Call
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-200"
            >
              See Our Results
            </Link>
          </div>

          {/* Trust bullets — green checkmarks = growth */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-blue-200">
            {[
              "100+ Verified Client Reviews",
              "26,500+ Hours of Experience",
              "No Long-Term Contracts",
              "60-Day ROI Guarantee",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* AI platforms */}
        <div className="mt-16 text-center">
          <p className="text-xs uppercase tracking-widest text-blue-300/70 mb-5 font-semibold">
            We rank you on every major search platform
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
            {["Google", "Bing", "ChatGPT", "Perplexity", "Claude", "Google AI Overviews", "Gemini"].map((platform) => (
              <span key={platform} className="text-blue-200/60 text-sm font-semibold tracking-wide hover:text-white transition-colors">
                {platform}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
