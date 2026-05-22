"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { services, industries } from "@/lib/data";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/97 backdrop-blur-md border-b border-blue-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-700 to-blue-900 rounded-xl flex items-center justify-center shadow-md shadow-blue-900/20">
              <span className="text-white font-bold text-xs tracking-wide">SEO</span>
            </div>
            <span className="text-lg font-bold text-slate-900 leading-tight">
              SEO Austin<span className="text-orange-500"> TX</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors py-5">
                Services <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 w-64 bg-white border border-blue-100 rounded-2xl shadow-xl shadow-blue-900/10 py-2 z-50">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    >
                      {s.title}
                    </Link>
                  ))}
                  <div className="border-t border-blue-50 mt-1 pt-1">
                    <Link
                      href="/services"
                      className="block px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
                    >
                      View All Services →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Industries dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIndustriesOpen(true)}
              onMouseLeave={() => setIndustriesOpen(false)}
            >
              <button className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors py-5">
                SEO Industry <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {industriesOpen && (
                <div className="absolute top-full left-0 w-56 bg-white border border-blue-100 rounded-2xl shadow-xl shadow-blue-900/10 py-2 z-50">
                  {industries.filter((i) => i.slug !== "solar").map((ind) => (
                    <Link
                      key={ind.slug}
                      href={`/industries/${ind.slug}`}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    >
                      <span className="text-base">{ind.emoji}</span>
                      {ind.navLabel}
                    </Link>
                  ))}
                  <div className="border-t border-blue-50 mt-1 pt-1">
                    <Link
                      href="/industries"
                      className="block px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
                    >
                      View All Industries →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/case-studies" className="text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors">Case Studies</Link>
            <Link href="/blog" className="text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors">Blog</Link>
            <Link href="/contact" className="text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors">Contact</Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href="tel:+15125550192" className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-blue-700 transition-colors">
              <Phone className="w-3.5 h-3.5" />
              (512) 555-0192
            </a>
            <Link
              href="/contact"
              className="btn-cta text-white text-sm font-bold px-5 py-2.5 rounded-xl"
            >
              Book Free Call
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-slate-600 hover:text-blue-700 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-blue-100 px-4 py-4 max-h-[85vh] overflow-y-auto">
          <div className="space-y-1">
            {/* Services */}
            <p className="text-xs uppercase tracking-widest font-bold text-blue-700 px-2 pt-2 pb-1">Services</p>
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="block px-2 py-2 text-sm text-slate-700 hover:text-blue-700 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {s.title}
              </Link>
            ))}
            <Link
              href="/services"
              className="block px-2 py-2 text-sm font-semibold text-blue-700"
              onClick={() => setMobileOpen(false)}
            >
              All Services →
            </Link>

            {/* Industries */}
            <p className="text-xs uppercase tracking-widest font-bold text-blue-700 px-2 pt-3 pb-1">SEO Industry</p>
            {industries.filter((i) => i.slug !== "solar").map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="flex items-center gap-2 px-2 py-2 text-sm text-slate-700 hover:text-blue-700 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                <span>{ind.emoji}</span>
                {ind.navLabel}
              </Link>
            ))}
            <Link
              href="/industries"
              className="block px-2 py-2 text-sm font-semibold text-blue-700"
              onClick={() => setMobileOpen(false)}
            >
              All Industries →
            </Link>

            {/* Other pages */}
            <div className="border-t border-blue-100 mt-2 pt-2 space-y-1">
              {[
                { href: "/case-studies", label: "Case Studies" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-2 py-2 text-sm font-medium text-slate-700 hover:text-blue-700 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Link
              href="/contact"
              className="btn-cta block text-white text-sm font-bold px-5 py-3.5 rounded-xl text-center mt-4"
              onClick={() => setMobileOpen(false)}
            >
              Book Free Strategy Call
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
