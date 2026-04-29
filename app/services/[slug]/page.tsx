import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { services } from "@/lib/data";

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} in Austin TX`,
    description: service.shortDesc,
  };
}

const colorConfig: Record<string, {
  gradFrom: string; gradTo: string; badge: string; iconBg: string;
  iconText: string; stepBg: string; stepText: string; ctaBg: string; ctaHover: string; border: string;
}> = {
  blue: { gradFrom: "from-blue-900", gradTo: "to-slate-900", badge: "bg-blue-500/20 text-blue-300 border-blue-500/30", iconBg: "bg-blue-100", iconText: "text-blue-600", stepBg: "bg-blue-500", stepText: "text-white", ctaBg: "bg-orange-500", ctaHover: "hover:bg-orange-600", border: "border-blue-200" },
  purple: { gradFrom: "from-purple-900", gradTo: "to-slate-900", badge: "bg-purple-500/20 text-purple-300 border-purple-500/30", iconBg: "bg-purple-100", iconText: "text-purple-600", stepBg: "bg-purple-500", stepText: "text-white", ctaBg: "bg-orange-500", ctaHover: "hover:bg-orange-600", border: "border-purple-200" },
  yellow: { gradFrom: "from-yellow-900", gradTo: "to-slate-900", badge: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30", iconBg: "bg-yellow-100", iconText: "text-yellow-600", stepBg: "bg-yellow-500", stepText: "text-white", ctaBg: "bg-orange-500", ctaHover: "hover:bg-orange-600", border: "border-yellow-200" },
  green: { gradFrom: "from-green-900", gradTo: "to-slate-900", badge: "bg-green-500/20 text-green-300 border-green-500/30", iconBg: "bg-green-100", iconText: "text-green-600", stepBg: "bg-green-500", stepText: "text-white", ctaBg: "bg-orange-500", ctaHover: "hover:bg-orange-600", border: "border-green-200" },
  orange: { gradFrom: "from-orange-900", gradTo: "to-slate-900", badge: "bg-orange-500/20 text-orange-300 border-orange-500/30", iconBg: "bg-orange-100", iconText: "text-orange-600", stepBg: "bg-orange-500", stepText: "text-white", ctaBg: "bg-orange-500", ctaHover: "hover:bg-orange-600", border: "border-orange-200" },
  red: { gradFrom: "from-red-900", gradTo: "to-slate-900", badge: "bg-red-500/20 text-red-300 border-red-500/30", iconBg: "bg-red-100", iconText: "text-red-600", stepBg: "bg-red-500", stepText: "text-white", ctaBg: "bg-orange-500", ctaHover: "hover:bg-orange-600", border: "border-red-200" },
  indigo: { gradFrom: "from-indigo-900", gradTo: "to-slate-900", badge: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30", iconBg: "bg-indigo-100", iconText: "text-indigo-600", stepBg: "bg-indigo-500", stepText: "text-white", ctaBg: "bg-orange-500", ctaHover: "hover:bg-orange-600", border: "border-indigo-200" },
};

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const c = colorConfig[service.color] ?? colorConfig.blue;
  const Icon = service.icon;

  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 4);

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className={`relative bg-gradient-to-br ${c.gradFrom} ${c.gradTo} text-white pt-28 pb-16 overflow-hidden`}>
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 70% 50%, rgba(249,115,22,0.15) 0%, transparent 60%)" }} />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
              <Link href="/" className="hover:text-slate-300">Home</Link>
              <span>/</span>
              <Link href="/services" className="hover:text-slate-300">Services</Link>
              <span>/</span>
              <span className="text-slate-300">{service.title}</span>
            </nav>
            <div className="max-w-3xl">
              <div className={`inline-flex items-center gap-2 border text-xs font-semibold px-3 py-1.5 rounded-full mb-5 uppercase tracking-widest ${c.badge}`}>
                <Icon className="w-3.5 h-3.5" />
                {service.title}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5">
                {service.heroHeadline}
              </h1>
              <p className="text-lg text-slate-300 mb-8">{service.heroDesc}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors shadow-lg shadow-orange-500/20"
                >
                  Get a Free Audit <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors"
                >
                  See Results
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits + Icon */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-14 items-center">
              <div>
                <span className="text-xs uppercase tracking-widest font-semibold text-orange-500 mb-3 block">What You Get</span>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">
                  Everything Included in Our {service.title} Service
                </h2>
                <ul className="space-y-4">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-4 h-4 text-orange-500" />
                      </div>
                      <p className="text-slate-700">{benefit}</p>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors"
                >
                  Start Growing Today <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-64 h-64 bg-slate-900 rounded-3xl flex items-center justify-center shadow-2xl">
                  <div className={`w-28 h-28 ${c.iconBg} rounded-2xl flex items-center justify-center`}>
                    <Icon className={`w-14 h-14 ${c.iconText}`} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-xs uppercase tracking-widest font-semibold text-orange-500 mb-3 block">How It Works</span>
              <h2 className="text-3xl font-bold text-slate-900">Our {service.title} Process</h2>
            </div>
            <div className="relative">
              {/* Connector line */}
              <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-gray-200 z-0" />
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
                {service.process.map((step) => (
                  <div key={step.step} className="bg-white rounded-2xl p-5 border border-gray-100 text-center shadow-sm">
                    <div className={`w-12 h-12 ${c.stepBg} rounded-xl flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg`}>
                      {step.step}
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2 text-sm">{step.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "500+", label: "Businesses Served" },
                { value: "312%", label: "Avg. Traffic Growth" },
                { value: "60 Days", label: "Results Guaranteed" },
                { value: "#1", label: "Austin SEO Agency" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-orange-500 mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ for this service */}
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">{service.title} FAQs</h2>
            </div>
            <div className="space-y-4">
              {[
                {
                  q: `How long does ${service.title} take to show results?`,
                  a: "Most clients see meaningful improvements within 60–90 days. Competitive markets may take 3–6 months for top rankings. Our 60-day guarantee means if you don't see progress, your next month is free.",
                },
                {
                  q: `How much does ${service.title} cost?`,
                  a: "Pricing depends on your market competitiveness and the scope of work. We offer month-to-month engagements with no lock-in contracts. Book a free call for a custom quote tailored to your business and goals.",
                },
                {
                  q: `Do you guarantee results from ${service.title}?`,
                  a: "Yes. We back every campaign with our 60-day performance guarantee. If we don't show meaningful improvements in rankings, traffic, or leads within 60 days, your next month is completely free.",
                },
                {
                  q: `What makes SEO Austin TX different for ${service.title}?`,
                  a: "We combine deep Austin market knowledge with cutting-edge strategies including AI search optimization. We're transparent about everything — you own your accounts, see all data, and get honest monthly reporting.",
                },
              ].map((faq, i) => (
                <div key={i} className={`border ${c.border} rounded-2xl p-6`}>
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Other services */}
        <section className="py-16 bg-slate-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Explore Our Other Services</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {otherServices.map((s) => {
                const OtherIcon = s.icon;
                return (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="bg-white border border-gray-100 rounded-2xl p-5 hover:border-orange-200 hover:shadow-md transition-all group"
                  >
                    <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center mb-3 group-hover:bg-orange-500 transition-colors">
                      <OtherIcon className="w-5 h-5 text-orange-500 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm mb-1">{s.title}</h3>
                    <p className="text-xs text-slate-500 line-clamp-2">{s.shortDesc}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-orange-500">
          <div className="max-w-4xl mx-auto px-4 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Grow With {service.title}?</h2>
            <p className="text-orange-100 mb-8 text-lg">
              Book your free strategy call today and we&apos;ll show you exactly how {service.title.toLowerCase()} can transform your Austin business.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-orange-600 font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors shadow-lg"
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
