import Link from "next/link";
import { services, industries as industryList, COMPANY } from "@/lib/data";

const footerIndustries = industryList
  .filter((i) => i.slug !== "solar")
  .map((i) => ({ label: i.navLabel, href: `/industries/${i.slug}` }));

const company = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">SEO</span>
              </div>
              <span className="text-lg font-bold text-white leading-tight">
                SEO Austin<span className="text-orange-500"> TX</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-5">
              Austin&apos;s leading local SEO agency helping businesses dominate Google, Bing, and AI search. Proven results with a 60-day performance guarantee.
            </p>
            <div className="text-sm space-y-1">
              <p>
                <a href={`tel:${COMPANY.phone.replace(/\D/g, "").replace(/^/, "+")}`} className="text-white font-medium hover:text-orange-400 transition-colors">
                  {COMPANY.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${COMPANY.email}`} className="hover:text-orange-400 transition-colors">
                  {COMPANY.email}
                </a>
              </p>
              <p className="text-slate-500 text-xs mt-2">{COMPANY.address}</p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-sm hover:text-orange-400 transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">SEO Industry</h4>
            <ul className="space-y-2">
              {footerIndustries.map((i) => (
                <li key={i.label}>
                  <Link href={i.href} className="text-sm hover:text-orange-400 transition-colors">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2">
              {company.map((c) => (
                <li key={c.label}>
                  <Link href={c.href} className="text-sm hover:text-orange-400 transition-colors">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} SEO Austin TX. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Local SEO experts serving Austin, TX and surrounding areas.
          </p>
        </div>
      </div>
    </footer>
  );
}
