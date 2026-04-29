import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { industries } from "@/lib/data";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: "SEO Austin TX serves law firms, dental clinics, real estate, roofing, cleaning, healthcare, automotive, HVAC, and solar companies across the Austin area.",
};

const industryDetails = [
  {
    slug: "law-firms",
    emoji: "⚖️",
    name: "Law Firms",
    headline: "Win More Cases by Winning Local Search",
    desc: "Legal SEO in Austin is fiercely competitive. We help personal injury, criminal defense, family law, and immigration attorneys dominate the Google Map Pack and organic results.",
    keyServices: ["Google Business Profile optimization", "Practice area page SEO", "Review generation for attorneys", "Legal citation building"],
    stat: "317% avg. organic traffic growth",
  },
  {
    slug: "dental",
    emoji: "🦷",
    name: "Dental Clinics",
    headline: "Fill Your Appointment Calendar With Local Patients",
    desc: "We help Austin dental practices generate a consistent stream of new patient inquiries through Google Maps rankings, AI search, and a 5-star reputation strategy.",
    keyServices: ["Dental GBP optimization", "New patient SEO landing pages", "Review management", "AI search visibility"],
    stat: "203% avg. organic traffic growth",
  },
  {
    slug: "real-estate",
    emoji: "🏠",
    name: "Real Estate",
    headline: "Connect With More Buyers and Sellers in Austin",
    desc: "In Austin's competitive real estate market, top search visibility means more listings, more buyers, and more commissions. We help realtors and brokers dominate local search.",
    keyServices: ["Neighborhood SEO pages", "Google Business Profile management", "Local backlink strategy", "IDX and listing SEO"],
    stat: "265% avg. organic traffic growth",
  },
  {
    slug: "roofing",
    emoji: "🏗️",
    name: "Roofing",
    headline: "A Steady Stream of High-Value Roofing Leads",
    desc: "Storm season or not, Austin homeowners are always searching for roofers. We ensure your company is the first call they make with targeted local SEO and PPC campaigns.",
    keyServices: ["Emergency roofing keyword targeting", "Service area page optimization", "Google Maps pack ranking", "Local PPC campaigns"],
    stat: "284% avg. organic traffic growth",
  },
  {
    slug: "cleaning",
    emoji: "🧹",
    name: "Cleaning Services",
    headline: "Build a Fully Booked Cleaning Business",
    desc: "Residential and commercial cleaning is hyper-local. We help Austin cleaning companies rank for every neighborhood they serve and build the reviews that convert searchers to customers.",
    keyServices: ["Neighborhood targeting", "GBP optimization", "Review generation system", "Recurring client SEO content"],
    stat: "196% avg. lead increase",
  },
  {
    slug: "healthcare",
    emoji: "🏥",
    name: "Healthcare",
    headline: "Help Patients Find You When They Need You Most",
    desc: "Healthcare is one of the most searched local categories. We help Austin clinics, specialists, and wellness practices rank at the top of Google for their highest-value patient searches.",
    keyServices: ["Healthcare GBP optimization", "Patient-intent keyword strategy", "HIPAA-compliant review strategy", "AI search for healthcare"],
    stat: "312% avg. high-intent leads increase",
  },
  {
    slug: "automotive",
    emoji: "🚗",
    name: "Automotive",
    headline: "Drive More Customers to Your Shop or Dealership",
    desc: "Auto repair, dealerships, and specialty shops all compete heavily in local search. We build visibility that brings consistent foot traffic and service bookings from Austin drivers.",
    keyServices: ["Auto repair local SEO", "Google Maps pack ranking", "Service page optimization", "PPC for high-value services"],
    stat: "220% avg. organic lead growth",
  },
  {
    slug: "hvac",
    emoji: "❄️",
    name: "HVAC",
    headline: "Capture Every Call — All Year Long",
    desc: "Austin's heat means year-round demand for HVAC services. We build your visibility so you're the first call for AC repair, installation, and maintenance across the Austin metro.",
    keyServices: ["Emergency HVAC keyword targeting", "Seasonal SEO campaigns", "Google Maps optimization", "Local Service Ads (LSA) setup"],
    stat: "240% avg. call volume increase",
  },
  {
    slug: "solar",
    emoji: "☀️",
    name: "Solar",
    headline: "Become Austin's Go-To Solar Company",
    desc: "Solar is one of the fastest-growing local search categories. We help Austin solar companies rank on Google Maps and get featured in AI search recommendations from ChatGPT and Perplexity.",
    keyServices: ["Solar local SEO", "AI search optimization", "Competitor analysis & gap strategy", "Review generation for solar"],
    stat: "450% Google Maps visibility increase",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Industries We Serve"
          headline="Specialized SEO for Every Austin Industry"
          highlightedWord="Every Austin Industry"
          description="We bring deep, industry-specific expertise to every campaign. Cookie-cutter SEO doesn't work — we tailor strategies to the unique competitive landscape and buyer behavior of your industry."
          breadcrumbs={[{ label: "Industries", href: "/industries" }]}
          cta={{ label: "Book Free Strategy Call", href: "/contact" }}
        />

        {/* Quick overview grid */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-16">
              {industries.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl border border-gray-100 hover:border-orange-300 hover:bg-orange-50 transition-all text-center group"
                >
                  <span className="text-3xl">{ind.emoji}</span>
                  <span className="text-sm font-semibold text-slate-700 group-hover:text-orange-600">{ind.navLabel ?? ind.name}</span>
                </Link>
              ))}
            </div>

            {/* Detailed industry sections */}
            <div className="space-y-20">
              {industryDetails.map((ind, i) => (
                <div
                  key={ind.slug}
                  id={ind.slug}
                  className={`flex flex-col ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-10 items-start`}
                >
                  {/* Icon + stat side */}
                  <div className="lg:w-80 flex-shrink-0">
                    <div className="bg-slate-900 text-white rounded-3xl p-8">
                      <div className="text-5xl mb-4">{ind.emoji}</div>
                      <h3 className="text-xl font-bold mb-2">{ind.name}</h3>
                      <p className="text-slate-400 text-sm mb-6">{ind.headline}</p>
                      <div className="bg-orange-500/20 border border-orange-500/30 rounded-xl p-4">
                        <div className="text-orange-400 text-xs font-semibold uppercase tracking-widest mb-1">Client Result</div>
                        <div className="text-white font-bold text-lg">{ind.stat}</div>
                      </div>
                    </div>
                  </div>

                  {/* Content side */}
                  <div className="flex-1">
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">{ind.headline}</h2>
                    <p className="text-slate-600 leading-relaxed mb-6">{ind.desc}</p>
                    <div className="mb-6">
                      <p className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wider">Key Services for {ind.name}:</p>
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {ind.keyServices.map((s) => (
                          <li key={s} className="flex items-center gap-2 text-sm text-slate-600">
                            <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
                    >
                      Get a Free {ind.name} SEO Audit <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-slate-900 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Don&apos;t See Your Industry?</h2>
            <p className="text-slate-300 mb-8 text-lg">We likely serve it. Our SEO strategies adapt to any local service business. Book a call and let&apos;s talk about your specific market.</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl transition-colors"
            >
              Book Free Consultation <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
