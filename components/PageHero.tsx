import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Breadcrumb {
  label: string;
  href: string;
}

interface PageHeroProps {
  badge?: string;
  headline: string;
  highlightedWord?: string;
  description: string;
  breadcrumbs?: Breadcrumb[];
  cta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export default function PageHero({
  badge,
  headline,
  highlightedWord,
  description,
  breadcrumbs,
  cta,
  secondaryCta,
}: PageHeroProps) {
  const renderHeadline = () => {
    if (!highlightedWord) return headline;
    const parts = headline.split(highlightedWord);
    return (
      <>
        {parts[0]}
        <span className="gradient-text">{highlightedWord}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <section className="relative bg-trust text-white pt-28 pb-16 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/8 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-green-500/8 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        {breadcrumbs && (
          <nav className="flex items-center gap-2 text-xs text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                <span className="text-blue-500">/</span>
                {i === breadcrumbs.length - 1 ? (
                  <span className="text-blue-100">{crumb.label}</span>
                ) : (
                  <Link href={crumb.href} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="max-w-3xl">
          {badge && (
            <div className="inline-flex items-center bg-white/10 border border-white/20 text-blue-100 text-xs font-bold px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest backdrop-blur-sm">
              {badge}
            </div>
          )}

          <h1 className="mb-5 text-white">
            {renderHeadline()}
          </h1>

          <p className="text-lg text-blue-100 mb-8 max-w-2xl leading-relaxed">{description}</p>

          {(cta || secondaryCta) && (
            <div className="flex flex-col sm:flex-row gap-4">
              {cta && (
                <Link
                  href={cta.href}
                  className="btn-cta inline-flex items-center gap-2 text-white font-bold px-7 py-3.5 rounded-xl"
                >
                  {cta.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
