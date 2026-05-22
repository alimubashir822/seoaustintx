import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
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
    <footer className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-slate-400">
      {/* Top accent bar */}
      <div className="h-1 bg-gradient-to-r from-blue-700 via-orange-500 to-green-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-md shadow-blue-900/30">
                <span className="text-white font-bold text-xs tracking-wide">SEO</span>
              </div>
              <span className="text-lg font-bold text-white leading-tight">
                SEO Austin<span className="text-orange-500"> TX</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-5 text-slate-400">
              Austin&apos;s leading local SEO agency helping businesses dominate Google, Bing, and AI search. Proven results with a 60-day performance guarantee.
            </p>
            <div className="text-sm space-y-2">
              <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-2 text-white font-semibold hover:text-orange-400 transition-colors">
                <Phone className="w-3.5 h-3.5 text-green-500" />
                {COMPANY.phone}
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 hover:text-orange-400 transition-colors">
                <Mail className="w-3.5 h-3.5 text-green-500" />
                {COMPANY.email}
              </a>
              <p className="flex items-start gap-2 text-slate-500 text-xs mt-1">
                <MapPin className="w-3.5 h-3.5 text-blue-400 flex-shrink-0 mt-0.5" />
                {COMPANY.address}
              </p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-4 text-xs uppercase tracking-widest text-blue-300">Services</h4>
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
            <h4 className="text-white font-bold mb-4 text-xs uppercase tracking-widest text-blue-300">SEO Industry</h4>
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
            <h4 className="text-white font-bold mb-4 text-xs uppercase tracking-widest text-blue-300">Company</h4>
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
          <div className="flex items-center gap-3 text-xs text-slate-600">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse" />
            Local SEO experts serving Austin, TX and surrounding areas.
          </div>
        </div>
      </div>
    </footer>
  );
}
