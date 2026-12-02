import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2, ArrowRight, Sparkles, ChevronDown,
  Phone, MessageSquare, Wrench, BookOpen, ShieldCheck
} from 'lucide-react';
import { SERVICE_PAGES_LIST, SERVICE_PAGES_MAP } from '../data/servicePagesData.js';

export default function ServiceLandingView({ serviceSlug, onOpenHire, onOpenTool }) {
  const [openFaq, setOpenFaq] = useState(0);
  const service = SERVICE_PAGES_MAP[serviceSlug] || SERVICE_PAGES_LIST[0];

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 sm:px-6 space-y-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-2 font-mono">
        <Link to="/" className="hover:text-teal-600 transition-colors">Home</Link>
        <span>/</span>
        <Link to="/services" className="hover:text-teal-600 transition-colors">Services</Link>
        <span>/</span>
        <span className="text-teal-700 font-bold">{service.navLabel}</span>
      </nav>

      {/* Hero Section */}
      <section className="rounded-3xl bg-white border border-teal-500/20 shadow-sm p-8 sm:p-12 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-xs font-bold text-teal-700">
          <Sparkles className="w-3.5 h-3.5 text-teal-600" />
          <span>{service.eyebrow}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
          {service.h1}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
          {service.heroLead}
        </p>

        {/* Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {service.highlights.map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-[#f0fdf4] border border-teal-500/20">
              <div className="text-2xl font-black text-teal-700">{item.value}</div>
              <div className="text-xs text-slate-600 font-medium mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-4 pt-3">
          <button
            onClick={() => onOpenHire && onOpenHire(service.focusKeyword)}
            className="px-7 py-3.5 rounded-full font-bold text-sm bg-teal-600 hover:bg-teal-500 text-white shadow-lg shadow-teal-600/25 transition-all cursor-pointer flex items-center gap-2"
          >
            <span>Request Free Audit &amp; Proposal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href="https://wa.me/923033111126"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-full font-bold text-sm bg-slate-900 hover:bg-slate-800 text-white transition-all flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>WhatsApp: +92 303 3111126</span>
          </a>
        </div>
      </section>

      {/* Deliverables Grid */}
      <section className="space-y-6">
        <div className="space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-teal-700">What Is Included</span>
          <h2 id="deliverables" className="text-2xl sm:text-3xl font-black text-slate-900">
            {service.focusKeyword}: Core Deliverables
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {service.deliverables.map((del, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2.5">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                <h3 className="text-base font-bold text-slate-900">{del.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-7">{del.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4-Step Execution Process */}
      <section className="rounded-3xl bg-slate-900 p-8 sm:p-10 text-white space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">Execution Blueprint</span>
          <h2 id="process" className="text-2xl sm:text-3xl font-black text-white">
            How We Execute {service.focusKeyword}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {service.processSteps.map((step, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="text-xs font-mono font-black text-cyan-400">STEP {step.step}</div>
              <h3 className="text-sm font-bold text-white">{step.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Tools & Strategic Playbooks */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Wrench className="w-4 h-4 text-teal-600" />
            <span>Free In-House Diagnostic Tools</span>
          </div>
          <div className="space-y-2.5">
            {service.relatedTools.map((tool, i) => (
              <Link
                key={i}
                to={tool.url}
                onClick={() => onOpenTool && onOpenTool(tool.url.replace('/tools/', ''))}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-xs font-bold text-slate-800 hover:text-teal-800 transition-all"
              >
                <span>{tool.title}</span>
                <ArrowRight className="w-3.5 h-3.5 text-teal-600" />
              </Link>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <BookOpen className="w-4 h-4 text-teal-600" />
            <span>Related Engineering Playbooks</span>
          </div>
          <div className="space-y-2.5">
            {service.relatedBlogs.map((blog, i) => (
              <Link
                key={i}
                to={blog.url}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-xs font-bold text-slate-800 hover:text-teal-800 transition-all"
              >
                <span>{blog.title}</span>
                <ArrowRight className="w-3.5 h-3.5 text-teal-600" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-4">
        <h2 id="faq" className="text-2xl font-black text-slate-900">
          Frequently Asked Questions — {service.focusKeyword}
        </h2>
        <div className="space-y-3">
          {service.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <span className="text-sm font-bold text-slate-900">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-teal-600 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Explore All Commercial Services */}
      <section className="p-6 rounded-2xl bg-[#f8fafc] border border-slate-200 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono uppercase font-bold text-slate-500">
          <ShieldCheck className="w-4 h-4 text-teal-600" />
          <span>Explore All Specialized Services</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {SERVICE_PAGES_LIST.map((sp) => (
            <Link
              key={sp.slug}
              to={sp.route}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                sp.slug === service.slug
                  ? 'bg-teal-600 text-white border-teal-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400 hover:text-teal-700'
              }`}
            >
              {sp.navLabel}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
