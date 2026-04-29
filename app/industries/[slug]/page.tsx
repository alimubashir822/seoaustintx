import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle, ArrowRight, Star, TrendingUp, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { industryPages, industries } from "@/lib/data";

export async function generateStaticParams() {
  return Object.keys(industryPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = industryPages[slug];
  if (!page) return {};
  return {
    title: page.metaTitle,
    description: page.metaDesc,
  };
}

const colorConfig: Record<string, {
  heroBg: string;
  accent: string;
  badge: string;
  statCard: string;
  stepBg: string;
  borderAccent: string;
  lightBg: string;
  tag: string;
}> = {
  blue: {
    heroBg: "from-blue-950 via-slate-900 to-slate-900",
    accent: "text-blue-400",
    badge: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    statCard: "bg-blue-900/40 border-blue-700/50",
    stepBg: "bg-blue-500",
    borderAccent: "border-blue-200",
    lightBg: "bg-blue-50",
    tag: "bg-blue-100 text-blue-800",
  },
  green: {
    heroBg: "from-green-950 via-slate-900 to-slate-900",
    accent: "text-green-400",
    badge: "bg-green-500/20 text-green-300 border-green-500/30",
    statCard: "bg-green-900/40 border-green-700/50",
    stepBg: "bg-green-500",
    borderAccent: "border-green-200",
    lightBg: "bg-green-50",
    tag: "bg-green-100 text-green-800",
  },
  red: {
    heroBg: "from-red-950 via-slate-900 to-slate-900",
    accent: "text-red-400",
    badge: "bg-red-500/20 text-red-300 border-red-500/30",
    statCard: "bg-red-900/40 border-red-700/50",
    stepBg: "bg-red-500",
    borderAccent: "border-red-200",
    lightBg: "bg-red-50",
    tag: "bg-red-100 text-red-800",
  },
  indigo: {
    heroBg: "from-indigo-950 via-slate-900 to-slate-900",
    accent: "text-indigo-400",
    badge: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
    statCard: "bg-indigo-900/40 border-indigo-700/50",
    stepBg: "bg-indigo-500",
    borderAccent: "border-indigo-200",
    lightBg: "bg-indigo-50",
    tag: "bg-indigo-100 text-indigo-800",
  },
  purple: {
    heroBg: "from-purple-950 via-slate-900 to-slate-900",
    accent: "text-purple-400",
    badge: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    statCard: "bg-purple-900/40 border-purple-700/50",
    stepBg: "bg-purple-500",
    borderAccent: "border-purple-200",
    lightBg: "bg-purple-50",
    tag: "bg-purple-100 text-purple-800",
  },
  orange: {
    heroBg: "from-orange-950 via-slate-900 to-slate-900",
    accent: "text-orange-400",
    badge: "bg-orange-500/20 text-orange-300 border-orange-500/30",
    statCard: "bg-orange-900/40 border-orange-700/50",
    stepBg: "bg-orange-500",
    borderAccent: "border-orange-200",
    lightBg: "bg-orange-50",
    tag: "bg-orange-100 text-orange-800",
  },
  yellow: {
    heroBg: "from-yellow-950 via-slate-900 to-slate-900",
    accent: "text-yellow-400",
    badge: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    statCard: "bg-yellow-900/40 border-yellow-700/50",
    stepBg: "bg-yellow-500",
    borderAccent: "border-yellow-200",
    lightBg: "bg-yellow-50",
    tag: "bg-yellow-100 text-yellow-800",
  },
};

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = industryPages[slug];
  if (!page) notFound();

  const c = colorConfig[page.color] ?? colorConfig.blue;
  const otherIndustries = industries.filter((i) => i.slug !== slug).slice(0, 6);

  const renderHeadline = () => {
    if (!page.heroHighlight) return page.heroHeadline;
    const parts = page.heroHeadline.split(page.heroHighlight);
    return (
      <>
        {parts[0]}
        <span className="text-orange-500">{page.heroHighlight}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className={`relative bg-gradient-to-br ${c.heroBg} text-white pt-28 pb-16 overflow-hidden`}>
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 80% 20%, rgba(249,115,22,0.2) 0%, transparent 60%)" }} />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
              <Link href="/" className="hover:text-slate-300 transition-colors">Home</Link>
              <span>/</span>
              <Link href="/industries" className="hover:text-slate-300 transition-colors">Industries</Link>
              <span>/</span>
              <span className="text-slate-300">{page.name}</span>
            </nav>

            <div className="grid lg:grid-cols-2 gap-10 items-center">
              {/* Left */}
              <div>
                <div className={`inline-flex items-center gap-2 border text-xs font-semibold px-3 py-1.5 rounded-full mb-5 uppercase tracking-widest ${c.badge}`}>
                  <span>{page.emoji}</span>
                  {page.name}
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5">
                  {renderHeadline()}
                </h1>
                <p className="text-lg text-slate-300 mb-8">{page.heroDesc}</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors shadow-lg shadow-orange-500/20"
                  >
                    Get Free {page.name} Audit <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/case-studies"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors"
                  >
                    See Results
                  </Link>
                </div>
              </div>

              {/* Right — stats */}
              <div className="grid grid-cols-2 gap-4">
                {page.stats.map((stat) => (
                  <div key={stat.label} className={`rounded-2xl border p-5 ${c.statCard}`}>
                    <div className={`text-3xl font-bold mb-1 ${c.accent}`}>{stat.value}</div>
                    <div className="text-slate-400 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Intro */}
        <section className="py-16 bg-white border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs uppercase tracking-widest font-semibold text-orange-500 mb-3 block">Why It Matters</span>
            <p className="text-xl text-slate-700 leading-relaxed">{page.intro}</p>
          </div>
        </section>

        {/* Why SEO Matters */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900">Why {page.name} is Essential in Austin</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {page.whyMatters.map((item) => (
                <div key={item.title} className={`bg-white rounded-2xl p-6 border-l-4 ${c.borderAccent} shadow-sm`}>
                  <h3 className="font-bold text-slate-900 mb-2 text-lg">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-widest font-semibold text-orange-500 mb-3 block">What We Do</span>
              <h2 className="text-3xl font-bold text-slate-900">Our {page.name} Services</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {page.services.map((service) => (
                <div key={service.title} className="group bg-white border border-gray-100 rounded-2xl p-6 hover:border-orange-200 hover:shadow-lg transition-all duration-300">
                  <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange-500 transition-colors">
                    <CheckCircle className="w-5 h-5 text-orange-500 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{service.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Study */}
        <section className="py-20 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs uppercase tracking-widest font-semibold text-orange-400 mb-3 block">Real Results</span>
                <h2 className="text-3xl font-bold mb-4">What We&apos;ve Achieved for {page.name} Clients</h2>
                <p className="text-slate-300 leading-relaxed mb-8">{page.caseStudy.summary}</p>
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-semibold transition-colors"
                >
                  See All Case Studies <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
                  <TrendingUp className="w-8 h-8 text-orange-500 mb-3" />
                  <div className="text-4xl font-bold text-white mb-1">{page.caseStudy.metric1.value}</div>
                  <div className="text-slate-400 text-sm">{page.caseStudy.metric1.label}</div>
                </div>
                <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
                  <Star className="w-8 h-8 text-orange-500 mb-3" />
                  <div className="text-4xl font-bold text-white mb-1">{page.caseStudy.metric2.value}</div>
                  <div className="text-slate-400 text-sm">{page.caseStudy.metric2.label}</div>
                </div>
                <div className="bg-orange-500/20 border border-orange-500/30 rounded-2xl p-6 col-span-2 text-center">
                  <p className="text-orange-300 text-sm font-medium uppercase tracking-widest mb-1">Achieved In</p>
                  <p className="text-white text-2xl font-bold">{page.caseStudy.period}</p>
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
              <h2 className="text-3xl font-bold text-slate-900">Our {page.name} Process</h2>
            </div>
            <div className="relative">
              <div className="hidden lg:block absolute top-8 left-[8%] right-[8%] h-0.5 bg-gray-200 z-0" />
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 relative z-10">
                {page.process.map((step) => (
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

        {/* Keywords we target */}
        <section className="py-14 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900">Keywords We Target for {page.name}</h2>
              <p className="text-slate-500 mt-2 text-sm">Sample of high-intent search terms we optimize your business for</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {page.keywords.map((kw) => (
                <span key={kw} className={`px-4 py-2 rounded-full text-sm font-medium border ${c.lightBg} ${c.borderAccent} text-slate-700`}>
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900">{page.name} FAQs</h2>
            </div>
            <div className="space-y-4">
              {page.faqs.map((faq, i) => (
                <div key={i} className={`bg-white border ${c.borderAccent} rounded-2xl p-6`}>
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Other industries */}
        <section className="py-16 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Explore Other Industries We Serve</h2>
            <div className="grid sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {otherIndustries.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl border border-gray-100 hover:border-orange-300 hover:bg-orange-50 transition-all text-center group"
                >
                  <span className="text-3xl">{ind.emoji}</span>
                  <span className="text-xs font-semibold text-slate-700 group-hover:text-orange-600 leading-tight">{ind.navLabel}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-orange-500">
          <div className="max-w-4xl mx-auto px-4 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Dominate {page.name} in Austin?</h2>
            <p className="text-orange-100 mb-8 text-lg">
              Book a free strategy call and we&apos;ll show you exactly how to outrank your competition and win more clients from local search.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-orange-600 font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors shadow-lg"
              >
                Book Free Strategy Call <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:+15125550192"
                className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 border border-orange-400 text-white font-bold px-8 py-4 rounded-xl transition-colors"
              >
                <Phone className="w-5 h-5" /> (512) 555-0192
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
