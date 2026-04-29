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
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">SEO</span>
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
              <button className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors py-5">
                Services <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 w-60 bg-white border border-gray-100 rounded-2xl shadow-xl py-2 z-50">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                    >
                      {s.title}
                    </Link>
                  ))}
                  <div className="border-t border-gray-100 mt-1 pt-1">
                    <Link
                      href="/services"
                      className="block px-4 py-2.5 text-sm font-semibold text-orange-500 hover:bg-orange-50 transition-colors"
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
              <button className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors py-5">
                SEO Industry <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {industriesOpen && (
                <div className="absolute top-full left-0 w-56 bg-white border border-gray-100 rounded-2xl shadow-xl py-2 z-50">
                  {industries.filter((i) => i.slug !== "solar").map((ind) => (
                    <Link
                      key={ind.slug}
                      href={`/industries/${ind.slug}`}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                    >
                      <span className="text-base">{ind.emoji}</span>
                      {ind.navLabel}
                    </Link>
                  ))}
                  <div className="border-t border-gray-100 mt-1 pt-1">
                    <Link
                      href="/industries"
                      className="block px-4 py-2.5 text-sm font-semibold text-orange-500 hover:bg-orange-50 transition-colors"
                    >
                      View All Industries →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/case-studies" className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">Case Studies</Link>
            <Link href="/blog" className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">Blog</Link>
            <Link href="/contact" className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">Contact</Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href="tel:+15125550192" className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-orange-500 transition-colors">
              <Phone className="w-3.5 h-3.5" />
              (512) 555-0192
            </a>
            <Link
              href="/contact"
              className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
            >
              Book Free Call
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 max-h-[85vh] overflow-y-auto">
          <div className="space-y-1">
            {/* Services */}
            <p className="text-xs uppercase tracking-widest font-semibold text-slate-400 px-2 pt-2 pb-1">Services</p>
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="block px-2 py-2 text-sm text-slate-700 hover:text-orange-500 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {s.title}
              </Link>
            ))}
            <Link
              href="/services"
              className="block px-2 py-2 text-sm font-semibold text-orange-500"
              onClick={() => setMobileOpen(false)}
            >
              All Services →
            </Link>

            {/* Industries */}
            <p className="text-xs uppercase tracking-widest font-semibold text-slate-400 px-2 pt-3 pb-1">SEO Industry</p>
            {industries.filter((i) => i.slug !== "solar").map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="flex items-center gap-2 px-2 py-2 text-sm text-slate-700 hover:text-orange-500 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                <span>{ind.emoji}</span>
                {ind.navLabel}
              </Link>
            ))}
            <Link
              href="/industries"
              className="block px-2 py-2 text-sm font-semibold text-orange-500"
              onClick={() => setMobileOpen(false)}
            >
              All Industries →
            </Link>

            {/* Other pages */}
            <div className="border-t border-gray-100 mt-2 pt-2 space-y-1">
              {[
                { href: "/case-studies", label: "Case Studies" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-2 py-2 text-sm font-medium text-slate-700 hover:text-orange-500 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Link
              href="/contact"
              className="block bg-orange-500 text-white text-sm font-semibold px-5 py-3 rounded-lg text-center mt-4"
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
