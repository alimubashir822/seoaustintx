"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { COMPANY } from "@/lib/data";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-24 bg-trust text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/8 rounded-full blur-3xl -translate-y-1/3 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-green-500/8 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left column */}
          <div>
            <span className="inline-block text-orange-400 text-sm font-bold uppercase tracking-widest mb-3 bg-orange-500/15 border border-orange-500/25 px-4 py-1.5 rounded-full">Get Started</span>
            <h2 className="mb-4 text-white">Ready to Dominate Austin Local Search?</h2>
            <p className="text-lg text-blue-100 mb-10">
              Book a free strategy call and we&apos;ll show you exactly where you&apos;re leaving leads on the table — and how to capture them.
            </p>

            <div className="space-y-5">
              {[
                { icon: Phone, label: "Phone", value: COMPANY.phone, href: `tel:${COMPANY.phone}`, color: "text-green-400", bg: "bg-green-500/15 border border-green-500/20" },
                { icon: Mail, label: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}`, color: "text-green-400", bg: "bg-green-500/15 border border-green-500/20" },
                { icon: MapPin, label: "Office", value: COMPANY.address, href: null, color: "text-blue-300", bg: "bg-blue-400/15 border border-blue-400/20" },
                { icon: Clock, label: "Hours", value: COMPANY.hours, href: null, color: "text-blue-300", bg: "bg-blue-400/15 border border-blue-400/20" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className={`w-11 h-11 ${item.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <div>
                      <div className="text-xs text-blue-300 font-bold uppercase tracking-wider mb-0.5">{item.label}</div>
                      {item.href ? (
                        <a href={item.href} className="text-white hover:text-orange-400 transition-colors font-semibold">
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-blue-100 font-medium">{item.value}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column - Form */}
          <div className="bg-white rounded-2xl p-8 text-slate-900 shadow-2xl shadow-blue-950/40">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl text-green-600">✓</span>
                </div>
                <h3 className="text-slate-900 mb-2">Message Sent!</h3>
                <p className="text-slate-600">
                  Thank you for reaching out. We&apos;ll contact you within 1 business day to schedule your free strategy call.
                </p>
              </div>
            ) : (
              <>
                <h3 className="mb-1 text-slate-900">Book Your Free Strategy Call</h3>
                <p className="text-slate-500 text-sm mb-6">Fill out the form and we&apos;ll reach out within 24 hours.</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Full Name *</label>
                      <input type="text" required placeholder="John Smith" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Email Address *</label>
                      <input type="email" required placeholder="john@business.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Phone Number</label>
                      <input type="tel" placeholder="+1 (512) 000-0000" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Website URL</label>
                      <input type="url" placeholder="https://yourbusiness.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Industry</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-slate-700">
                      <option value="">Select your industry...</option>
                      <option>Law Firm</option>
                      <option>Dental Clinic</option>
                      <option>Real Estate</option>
                      <option>Roofing</option>
                      <option>Cleaning Services</option>
                      <option>Healthcare</option>
                      <option>Automotive</option>
                      <option>HVAC</option>
                      <option>Solar</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Tell Us About Your Goals</label>
                    <textarea rows={3} placeholder="What are your main SEO challenges or goals?" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none" />
                  </div>

                  <button type="submit" className="btn-cta w-full text-white font-bold py-4 rounded-xl text-base flex items-center justify-center gap-2">
                    Claim My Free Strategy Call <ArrowRight className="w-5 h-5" />
                  </button>
                  <p className="text-xs text-slate-400 text-center">No commitment required. 100% free consultation.</p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
