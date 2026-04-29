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
        <span className="text-orange-500">{highlightedWord}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <section className="relative bg-slate-900 text-white pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/8 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        {breadcrumbs && (
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
            <Link href="/" className="hover:text-slate-300 transition-colors">Home</Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                <span>/</span>
                {i === breadcrumbs.length - 1 ? (
                  <span className="text-slate-300">{crumb.label}</span>
                ) : (
                  <Link href={crumb.href} className="hover:text-slate-300 transition-colors">
                    {crumb.label}
                  </Link>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="max-w-3xl">
          {badge && (
            <div className="inline-flex items-center bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 uppercase tracking-widest">
              {badge}
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5">
            {renderHeadline()}
          </h1>

          <p className="text-lg text-slate-300 mb-8 max-w-2xl">{description}</p>

          {(cta || secondaryCta) && (
            <div className="flex flex-col sm:flex-row gap-4">
              {cta && (
                <Link
                  href={cta.href}
                  className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors shadow-lg shadow-orange-500/20"
                >
                  {cta.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors"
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
