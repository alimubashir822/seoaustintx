import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import { COMPANY } from "@/lib/data";
import { Phone, Mail, MapPin, Clock, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us — Book Your Free Strategy Call",
  description: "Book a free local SEO strategy call with SEO Austin TX. We'll audit your current rankings and show you exactly how to grow.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Get In Touch"
          headline="Let's Grow Your Austin Business Together"
          highlightedWord="Grow Your Austin Business"
          description="Book a free 30-minute strategy call. We'll audit your current SEO, identify your biggest opportunities, and show you exactly what we'd do differently."
          breadcrumbs={[{ label: "Contact", href: "/contact" }]}
        />

        {/* Contact info bar */}
        <section className="bg-orange-500 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Phone, label: "Call Us", value: COMPANY.phone, href: `tel:${COMPANY.phone}` },
                { icon: Mail, label: "Email Us", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
                { icon: MapPin, label: "Office", value: "Austin, Texas 78701", href: null },
                { icon: Clock, label: "Hours", value: COMPANY.hours, href: null },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-orange-100 text-xs font-medium">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-white font-semibold text-sm hover:text-orange-100 transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-white font-semibold text-sm">{item.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Main contact section */}
        <Contact />

        {/* What to expect */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">What to Expect on Your Strategy Call</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">Our free strategy calls are working sessions — not sales pitches. Here&apos;s exactly what we cover.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { step: "1", title: "Current Rankings Audit", desc: "We'll show you exactly where you rank today for your most valuable keywords — and where you're losing leads to competitors." },
                { step: "2", title: "Competitor Analysis", desc: "We identify who's outranking you, what they're doing differently, and the gaps we can exploit to overtake them." },
                { step: "3", title: "Opportunity Map", desc: "We'll map out your highest-ROI SEO opportunities — the quickest wins and the long-term plays that will compound over time." },
                { step: "4", title: "Custom Proposal", desc: "We'll recommend a specific package and timeline for your goals — no one-size-fits-all pricing." },
              ].map((item) => (
                <div key={item.step} className="bg-white rounded-2xl p-6 border border-gray-100">
                  <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guarantees */}
        <section className="py-16 bg-white border-t border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Our Commitments to You</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                "Free 30-minute strategy call — no obligation",
                "No long-term contracts — month-to-month",
                "60-day results guarantee — or next month is free",
                "You own all your accounts and data",
                "Full transparency — no black-box reporting",
                "Dedicated account manager, not a ticket queue",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 text-left p-4 bg-slate-50 rounded-xl">
                  <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-700 font-medium">{item}</p>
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
