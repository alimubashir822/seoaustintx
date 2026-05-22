import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Local SEO Services",
  description: "Explore all SEO Austin TX services: Local SEO, AI Search Optimization, Google Business Profile, PPC, Reputation Management, CRO, and AI Automation.",
};

const colorMap: Record<string, { bg: string; icon: string; badge: string }> = {
  blue: { bg: "bg-blue-50", icon: "text-blue-600", badge: "bg-blue-100 text-blue-700" },
  purple: { bg: "bg-purple-50", icon: "text-purple-600", badge: "bg-purple-100 text-purple-700" },
  yellow: { bg: "bg-yellow-50", icon: "text-yellow-600", badge: "bg-yellow-100 text-yellow-700" },
  green: { bg: "bg-green-50", icon: "text-green-600", badge: "bg-green-100 text-green-700" },
  orange: { bg: "bg-orange-50", icon: "text-orange-600", badge: "bg-orange-100 text-orange-700" },
  red: { bg: "bg-red-50", icon: "text-red-600", badge: "bg-red-100 text-red-700" },
  indigo: { bg: "bg-indigo-50", icon: "text-indigo-600", badge: "bg-indigo-100 text-indigo-700" },
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Our Services"
          headline="Everything You Need to Dominate Local Search"
          highlightedWord="Dominate Local Search"
          description="From traditional Local SEO to cutting-edge AI Search Optimization — we offer every service Austin businesses need to rank higher, get found, and convert more customers."
          breadcrumbs={[{ label: "Services", href: "/services" }]}
          cta={{ label: "Book Free Strategy Call", href: "/contact" }}
          secondaryCta={{ label: "See Case Studies", href: "/case-studies" }}
        />

        {/* Services Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => {
                const Icon = service.icon;
                const colors = colorMap[service.color] ?? colorMap.blue;
                return (
                  <div
                    key={service.slug}
                    className="group border border-gray-100 rounded-2xl p-7 hover:shadow-xl hover:border-orange-200 transition-all duration-300 bg-white"
                  >
                    <div className={`w-14 h-14 ${colors.bg} rounded-2xl flex items-center justify-center mb-5 group-hover:bg-orange-500 transition-colors`}>
                      <Icon className={`w-7 h-7 ${colors.icon} group-hover:text-white transition-colors`} />
                    </div>
                    <h3 className="text-slate-900 mb-3">{service.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-5">{service.shortDesc}</p>
                    <ul className="space-y-2 mb-6">
                      {service.benefits.slice(0, 3).map((b) => (
                        <li key={b} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors"
                    >
                      Learn More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why choose us */}
        <section className="py-16 bg-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-slate-900 mb-4">Why Austin Businesses Choose Us</h2>
            <p className="text-slate-600 max-w-2xl mx-auto mb-12">We don&apos;t just run SEO campaigns — we become your growth partner with transparent reporting and a guarantee that puts our money where our mouth is.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "60-Day Guarantee", desc: "No results in 60 days? Your next month is free." },
                { label: "No Lock-In Contracts", desc: "Month-to-month. Stay because we deliver." },
                { label: "Full Transparency", desc: "You own your data, accounts, and strategy." },
                { label: "Austin-Focused", desc: "We know Austin's local market inside and out." },
              ].map((item) => (
                <div key={item.label} className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h3 className="text-slate-900 mb-2">{item.label}</h3>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-trust relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
            <h2 className="mb-4 text-white">Ready to Get Started?</h2>
            <p className="text-blue-100 mb-8 text-lg">Book your free strategy call and we&apos;ll show you exactly which services will move the needle for your business.</p>
            <Link
              href="/contact"
              className="btn-cta inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-xl"
            >
              Book Free Strategy Call <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
