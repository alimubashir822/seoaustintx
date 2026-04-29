import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { caseStudies } from "@/lib/data";

export const metadata: Metadata = {
  title: "Case Studies — Real SEO Results",
  description: "See real SEO results from Austin businesses. Law firms, dental clinics, cleaning services, e-commerce, and more. Real numbers, real growth.",
};

const colorMap: Record<string, { border: string; badge: string; stat: string; bg: string }> = {
  blue: { border: "border-blue-200", badge: "bg-blue-50 text-blue-700", stat: "text-blue-600", bg: "bg-blue-50" },
  purple: { border: "border-purple-200", badge: "bg-purple-50 text-purple-700", stat: "text-purple-600", bg: "bg-purple-50" },
  green: { border: "border-green-200", badge: "bg-green-50 text-green-700", stat: "text-green-600", bg: "bg-green-50" },
  orange: { border: "border-orange-200", badge: "bg-orange-50 text-orange-700", stat: "text-orange-600", bg: "bg-orange-50" },
  red: { border: "border-red-200", badge: "bg-red-50 text-red-700", stat: "text-red-600", bg: "bg-red-50" },
  yellow: { border: "border-yellow-200", badge: "bg-yellow-50 text-yellow-700", stat: "text-yellow-600", bg: "bg-yellow-50" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Case Studies"
          headline="Real Results for Real Austin Businesses"
          highlightedWord="Real Results"
          description="We don't sell promises — we deliver proof. Here's a look at what we've achieved for businesses across Austin and beyond."
          breadcrumbs={[{ label: "Case Studies", href: "/case-studies" }]}
          cta={{ label: "Get Similar Results", href: "/contact" }}
          secondaryCta={{ label: "View Services", href: "/services" }}
        />

        {/* Aggregate stats */}
        <section className="bg-orange-500 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: "500+", label: "Businesses Grown" },
                { value: "312%", label: "Avg. Traffic Growth" },
                { value: "47K+", label: "Leads Generated" },
                { value: "$28M+", label: "Revenue Driven" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-4xl font-bold text-white mb-1">{s.value}</div>
                  <div className="text-sm text-orange-100">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case studies detail */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {caseStudies.map((cs) => {
                const colors = colorMap[cs.color] ?? colorMap.blue;
                return (
                  <div
                    key={cs.slug}
                    className={`rounded-3xl border-2 ${colors.border} overflow-hidden hover:-translate-y-1 transition-transform duration-300`}
                  >
                    <div className={`${colors.bg} px-8 py-6`}>
                      <div className="flex items-center justify-between mb-4">
                        <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${colors.badge}`}>
                          {cs.industry}
                        </span>
                        <span className="text-xs text-slate-500 bg-white px-3 py-1 rounded-full border font-medium">
                          {cs.period}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <div className={`text-4xl font-bold ${colors.stat}`}>{cs.metric1.value}</div>
                          <div className="text-xs text-slate-600 mt-1 font-medium">{cs.metric1.label}</div>
                        </div>
                        <div>
                          <div className={`text-4xl font-bold ${colors.stat}`}>{cs.metric2.value}</div>
                          <div className="text-xs text-slate-600 mt-1 font-medium">{cs.metric2.label}</div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white px-8 py-6">
                      <p className="text-slate-600 text-sm leading-relaxed mb-4">{cs.summary}</p>
                      <div className="flex items-center gap-4">
                        <TrendingUp className="w-5 h-5 text-orange-500" />
                        <span className="text-xs text-slate-500">Achieved in {cs.period} of working together</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Process section */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">How We Deliver These Results</h2>
            <p className="text-slate-600 mb-12">Every result you see above followed the same proven process — custom-tailored to the business and industry, but built on a consistent foundation.</p>
            <div className="grid sm:grid-cols-3 gap-6 mb-12">
              {[
                { step: "1", title: "Deep Audit", desc: "We analyze your current SEO, competitors, and market to identify every opportunity and gap." },
                { step: "2", title: "Custom Strategy", desc: "We build a data-driven roadmap targeting your highest-value keywords and conversion opportunities." },
                { step: "3", title: "Execute & Scale", desc: "We implement, track, and continuously optimize — reporting every metric that matters to your bottom line." },
              ].map((item) => (
                <div key={item.step} className="bg-white rounded-2xl p-6 border border-gray-100">
                  <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white font-bold mb-4 mx-auto">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl transition-colors"
            >
              Get Your Free Audit <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>

        {/* Testimonials snippet */}
        <section className="py-16 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-slate-300 mb-10">Join 500+ Austin businesses that trust SEO Austin TX with their local search growth.</p>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { quote: "We went from page 3 to #1 on Google Maps in 4 months. New patients are calling every day.", author: "Dr. Lloyd K.", role: "Dental Clinic Owner" },
                { quote: "My case intake doubled. These guys know Austin law firm SEO better than anyone.", author: "Nicole T.", role: "Personal Injury Attorney" },
                { quote: "More solar leads from ChatGPT than we ever expected. Truly forward-thinking agency.", author: "Stephen M.", role: "Solar Company CEO" },
              ].map((t) => (
                <div key={t.author} className="bg-slate-800 rounded-2xl p-6 text-left">
                  <p className="text-slate-300 text-sm leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.author}</p>
                    <p className="text-slate-500 text-xs">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
