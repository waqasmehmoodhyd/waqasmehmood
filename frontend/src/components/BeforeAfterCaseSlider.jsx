import React, { useState, useEffect } from 'react';
import {
  ChevronLeft, ChevronRight, ArrowRight, Plus, Pencil, Trash2, X, Upload, TrendingUp
} from 'lucide-react';

const STORAGE_KEY = 'wm_before_after_slides_v1';

const DEFAULT_SLIDES = [
  {
    id: 'dubai-real-estate-seo',
    tag: 'Case 01 • 90 Days',
    shortTitle: 'Dubai Real Estate SEO',
    title: 'Dubai Real Estate Agency — SEO Services in Dubai',
    growth: '+1,800% Clicks',
    category: 'seo',
    beforeDate: 'Sep 2026',
    afterDate: 'Dec 2026',
    beforeImage: '',
    afterImage: '',
    beforeNote: 'Problem: JS crawl errors, zero UAE schema, thin property pages.',
    afterNote: 'Result: 67 qualified property leads/month from Google.ae.',
    metrics: [
      { label: 'Clicks/mo', before: '180', after: '3,420' },
      { label: 'Page 1 KWs', before: '2', after: '48' },
      { label: 'Avg Pos', before: '34.2', after: '4.1' }
    ]
  },
  {
    id: 'karachi-dental-local-seo',
    tag: 'Case 02 • 60 Days',
    shortTitle: 'Karachi Clinic Map Pack',
    title: 'Clifton Dental Clinic — Local SEO & Map Pack',
    growth: '+420% GBP Calls',
    category: 'local-seo',
    beforeDate: 'Oct 2026',
    afterDate: 'Dec 2026',
    beforeImage: '',
    afterImage: '',
    beforeNote: 'Problem: Inconsistent NAP citations & unverified GBP categories.',
    afterNote: 'Result: #1 Map Pack across Clifton, DHA & Shahrah-e-Faisal.',
    metrics: [
      { label: 'Calls/mo', before: '19', after: '99' },
      { label: 'Top 3 Maps', before: '1 KW', after: '18 KWs' },
      { label: 'Directions', before: '42', after: '260' }
    ]
  },
  {
    id: 'b2b-saas-technical-seo',
    tag: 'Case 03 • 120 Days',
    shortTitle: 'B2B SaaS Tech & AI SEO',
    title: 'B2B SaaS Platform — Technical & AI SEO (GEO)',
    growth: '+610% Non-Brand',
    category: 'seo',
    beforeDate: 'Aug 2026',
    afterDate: 'Dec 2026',
    beforeImage: '',
    afterImage: '',
    beforeNote: 'Problem: Client-only React rendering & slow 4.9s mobile LCP.',
    afterNote: 'Result: Pre-rendered SSR + cited in Google AI Overviews.',
    metrics: [
      { label: 'Demos/mo', before: '11', after: '78' },
      { label: 'Clicks/mo', before: '640', after: '4,540' },
      { label: 'CWV Score', before: '46/100', after: '98/100' }
    ]
  }
];

const EMPTY_FORM = {
  id: '',
  tag: 'Case Study • 90 Days',
  shortTitle: '',
  title: '',
  growth: '+300% Clicks',
  category: 'seo',
  beforeDate: 'Month 0',
  afterDate: 'Month 3',
  beforeImage: '',
  afterImage: '',
  beforeNote: '',
  afterNote: '',
  m1Label: 'Clicks/mo', m1Before: '120', m1After: '1,800',
  m2Label: 'Page 1 KWs', m2Before: '3', m2After: '35',
  m3Label: 'Leads/mo', m3Before: '5', m3After: '42'
};

function compressImageToDataUrl(file, callback) {
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const maxW = 720;
      const scale = img.width > maxW ? maxW / img.width : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      callback(canvas.toDataURL('image/webp', 0.8));
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function GscFallbackChart({ variant }) {
  const isAfter = variant === 'after';
  const pts = isAfter ? '0,34 44,27 88,20 132,12 176,6 220,3' : '0,30 44,29 88,31 132,28 176,30 220,29';
  return (
    <svg viewBox="0 0 220 38" className="w-full h-11 overflow-visible">
      <line x1="0" y1="35" x2="220" y2="35" stroke="#1e293b" strokeWidth="1" />
      <polyline
        fill="none"
        stroke={isAfter ? '#22d3ee' : '#64748b'}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
      />
      {pts.split(' ').map((pair, idx) => {
        const [cx, cy] = pair.split(',');
        return (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="2.5"
            fill={isAfter ? '#34d399' : '#64748b'}
          />
        );
      })}
    </svg>
  );
}

export default function BeforeAfterCaseSlider({ isAdmin, onViewPortfolio }) {
  const [slides, setSlides] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to defaults
    }
    return DEFAULT_SLIDES;
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(slides));
    } catch {
      // Ignore quota issues
    }
  }, [slides]);

  const safeIdx = activeIdx >= slides.length ? 0 : activeIdx;
  const activeSlide = slides[safeIdx] || DEFAULT_SLIDES[0];

  const handlePrev = () => setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length);
  const handleNext = () => setActiveIdx((prev) => (prev + 1) % slides.length);

  const openAddModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (slide) => {
    const m = slide.metrics || [];
    setEditingId(slide.id);
    setForm({
      id: slide.id,
      tag: slide.tag || '',
      shortTitle: slide.shortTitle || '',
      title: slide.title || '',
      growth: slide.growth || '',
      category: slide.category || 'seo',
      beforeDate: slide.beforeDate || 'Month 0',
      afterDate: slide.afterDate || 'Month 3',
      beforeImage: slide.beforeImage || '',
      afterImage: slide.afterImage || '',
      beforeNote: slide.beforeNote || '',
      afterNote: slide.afterNote || '',
      m1Label: m[0]?.label || 'Clicks/mo', m1Before: m[0]?.before || '', m1After: m[0]?.after || '',
      m2Label: m[1]?.label || 'Page 1 KWs', m2Before: m[1]?.before || '', m2After: m[1]?.after || '',
      m3Label: m[2]?.label || 'Leads/mo', m3Before: m[2]?.before || '', m3After: m[2]?.after || ''
    });
    setModalOpen(true);
  };

  const handleDeleteSlide = (id) => {
    if (slides.length <= 1) return;
    const next = slides.filter((s) => s.id !== id);
    setSlides(next);
    setActiveIdx(0);
  };

  const handleSaveSlide = (e) => {
    e.preventDefault();
    const newItem = {
      id: editingId || `case-${Date.now()}`,
      tag: form.tag.trim() || 'Case Study',
      shortTitle: form.shortTitle.trim() || form.title.trim().slice(0, 26),
      title: form.title.trim() || 'SEO Case Study',
      growth: form.growth.trim() || '+250% Growth',
      category: form.category || 'seo',
      beforeDate: form.beforeDate.trim() || 'Before',
      afterDate: form.afterDate.trim() || 'After',
      beforeImage: form.beforeImage.trim(),
      afterImage: form.afterImage.trim(),
      beforeNote: form.beforeNote.trim(),
      afterNote: form.afterNote.trim(),
      metrics: [
        { label: form.m1Label.trim() || 'Metric 1', before: form.m1Before.trim() || '-', after: form.m1After.trim() || '-' },
        { label: form.m2Label.trim() || 'Metric 2', before: form.m2Before.trim() || '-', after: form.m2After.trim() || '-' },
        { label: form.m3Label.trim() || 'Metric 3', before: form.m3Before.trim() || '-', after: form.m3After.trim() || '-' }
      ]
    };

    if (editingId) {
      setSlides((prev) => prev.map((s) => (s.id === editingId ? newItem : s)));
    } else {
      setSlides((prev) => [...prev, newItem]);
      setActiveIdx(slides.length);
    }
    setModalOpen(false);
  };

  return (
    <section className="py-8 px-4 sm:px-6 bg-[#070b14] border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto space-y-3">

        {/* Main Compact Slide Card */}
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-3.5 sm:p-4 space-y-3 shadow-lg">

          {/* Compact Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[11px] font-mono">
                <span className="font-bold uppercase tracking-wider text-cyan-400">{activeSlide.tag}</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold">
                  <TrendingUp className="w-3 h-3" />
                  {activeSlide.growth}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-white truncate mt-0.5">
                {activeSlide.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              {isAdmin && (
                <>
                  <button
                    type="button"
                    onClick={openAddModal}
                    className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/40 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Slide</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditModal(activeSlide)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                  {slides.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleDeleteSlide(activeSlide.id)}
                      className="px-2 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-[11px] font-bold flex items-center cursor-pointer"
                      title="Delete Slide"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </>
              )}

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous case study"
                className="w-7 h-7 rounded-lg bg-slate-950 border border-slate-700 hover:border-cyan-400 text-slate-200 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next case study"
                className="w-7 h-7 rounded-lg bg-slate-950 border border-slate-700 hover:border-cyan-400 text-slate-200 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onViewPortfolio && onViewPortfolio(activeSlide.category)}
                className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <span>Full Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 2-Column Before vs After (Top: Reference Image, Bottom: Related Details) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* BEFORE COLUMN */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/80 overflow-hidden flex flex-col">
              <div className="h-24 px-3 py-2 border-b border-slate-800/90 flex flex-col justify-between bg-slate-900/50 relative overflow-hidden">
                {activeSlide.beforeImage ? (
                  <>
                    <img
                      src={activeSlide.beforeImage}
                      alt={`${activeSlide.shortTitle} Before SEO Reference`}
                      className="absolute inset-0 w-full h-full object-cover opacity-80"
                    />
                    <div className="relative z-10 flex items-center justify-between text-[10px] font-mono">
                      <span className="px-2 py-0.5 rounded bg-slate-950/90 border border-slate-700 text-slate-300 font-bold">BEFORE SEO</span>
                      <span className="px-1.5 py-0.5 rounded bg-slate-950/90 text-slate-300">{activeSlide.beforeDate}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-bold">BEFORE SEO (Ref)</span>
                      <span className="text-slate-400">{activeSlide.beforeDate}</span>
                    </div>
                    <GscFallbackChart variant="before" />
                  </>
                )}
              </div>
              <div className="p-2.5 space-y-1.5">
                <div className="grid grid-cols-3 gap-1.5">
                  {(activeSlide.metrics || []).map((m, i) => (
                    <div key={i} className="rounded-lg bg-slate-900 border border-slate-800 px-2 py-1">
                      <div className="text-[10px] text-slate-400 truncate">{m.label}</div>
                      <div className="text-xs font-mono font-bold text-slate-300">{m.before}</div>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400 truncate">{activeSlide.beforeNote}</p>
              </div>
            </div>

            {/* AFTER COLUMN */}
            <div className="rounded-xl border border-cyan-500/40 bg-slate-950/80 overflow-hidden flex flex-col">
              <div className="h-24 px-3 py-2 border-b border-slate-800/90 flex flex-col justify-between bg-slate-900/50 relative overflow-hidden">
                {activeSlide.afterImage ? (
                  <>
                    <img
                      src={activeSlide.afterImage}
                      alt={`${activeSlide.shortTitle} After SEO Reference`}
                      className="absolute inset-0 w-full h-full object-cover opacity-90"
                    />
                    <div className="relative z-10 flex items-center justify-between text-[10px] font-mono">
                      <span className="px-2 py-0.5 rounded bg-teal-600 text-white font-bold">AFTER SEO</span>
                      <span className="px-1.5 py-0.5 rounded bg-slate-950/90 text-emerald-300 font-bold">{activeSlide.afterDate}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="px-2 py-0.5 rounded bg-teal-600 text-white font-bold">AFTER SEO (Ref)</span>
                      <span className="text-emerald-400 font-bold">{activeSlide.afterDate}</span>
                    </div>
                    <GscFallbackChart variant="after" />
                  </>
                )}
              </div>
              <div className="p-2.5 space-y-1.5">
                <div className="grid grid-cols-3 gap-1.5">
                  {(activeSlide.metrics || []).map((m, i) => (
                    <div key={i} className="rounded-lg bg-slate-900 border border-slate-800 px-2 py-1">
                      <div className="text-[10px] text-slate-400 truncate">{m.label}</div>
                      <div className="text-xs font-mono font-bold text-emerald-400">{m.after}</div>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-slate-200 font-medium truncate">{activeSlide.afterNote}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Preview Thumbnails Strip Underneath */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {slides.slice(0, 3).map((item, idx) => {
            const isCurrent = idx === safeIdx;
            const m0 = item.metrics?.[0];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`text-left rounded-xl border px-3 py-2 transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-slate-900 border-cyan-400 ring-1 ring-cyan-400/50'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 opacity-80 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-white truncate">{item.shortTitle}</span>
                  <span className="font-mono text-[11px] font-bold text-emerald-400 shrink-0">
                    {item.growth.split(' ')[0]}
                  </span>
                </div>
                {m0 && (
                  <div className="text-[11px] font-mono text-slate-400 truncate mt-0.5">
                    {m0.label}: {m0.before} → <span className="text-cyan-300 font-semibold">{m0.after}</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

      </div>

      {/* Owner Portal Modal: Add / Edit Case Study Slide */}
      {isAdmin && modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleSaveSlide}
            className="w-full max-w-2xl rounded-2xl bg-slate-900 border border-slate-700 p-5 space-y-4 text-xs text-slate-200 shadow-2xl my-8"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-extrabold text-white">
                {editingId ? 'Edit Case Study Slide (Owner Portal)' : 'Add New Case Study Slide (Owner Portal)'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 mb-1">Full Case Title *</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-white"
                  placeholder="Dubai Real Estate — SEO Services in Dubai"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Short Thumbnail Title *</label>
                <input
                  required
                  value={form.shortTitle}
                  onChange={(e) => setForm({ ...form, shortTitle: e.target.value })}
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-white"
                  placeholder="Dubai Real Estate SEO"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Tag / Timeframe</label>
                <input
                  value={form.tag}
                  onChange={(e) => setForm({ ...form, tag: e.target.value })}
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Growth Badge</label>
                <input
                  value={form.growth}
                  onChange={(e) => setForm({ ...form, growth: e.target.value })}
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-white"
                />
              </div>
            </div>

            {/* Before & After Reference Image Upload / URL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="font-bold text-slate-300">Before Reference Image</div>
                <input
                  value={form.beforeImage}
                  onChange={(e) => setForm({ ...form, beforeImage: e.target.value })}
                  placeholder="Paste Image URL or upload below"
                  className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-white"
                />
                <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Before Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) compressImageToDataUrl(f, (url) => setForm((p) => ({ ...p, beforeImage: url })));
                    }}
                  />
                </label>
                <input
                  value={form.beforeDate}
                  onChange={(e) => setForm({ ...form, beforeDate: e.target.value })}
                  placeholder="Before Date (e.g. Sep 2026)"
                  className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-white"
                />
                <input
                  value={form.beforeNote}
                  onChange={(e) => setForm({ ...form, beforeNote: e.target.value })}
                  placeholder="Before Problem (1-line summary)"
                  className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-white"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-cyan-500/30 space-y-2">
                <div className="font-bold text-emerald-300">After Reference Image</div>
                <input
                  value={form.afterImage}
                  onChange={(e) => setForm({ ...form, afterImage: e.target.value })}
                  placeholder="Paste Image URL or upload below"
                  className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-white"
                />
                <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload After Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) compressImageToDataUrl(f, (url) => setForm((p) => ({ ...p, afterImage: url })));
                    }}
                  />
                </label>
                <input
                  value={form.afterDate}
                  onChange={(e) => setForm({ ...form, afterDate: e.target.value })}
                  placeholder="After Date (e.g. Dec 2026)"
                  className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-white"
                />
                <input
                  value={form.afterNote}
                  onChange={(e) => setForm({ ...form, afterNote: e.target.value })}
                  placeholder="After Result (1-line summary)"
                  className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-white"
                />
              </div>
            </div>

            {/* 3 Metrics Row */}
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((n) => (
                <div key={n} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5">
                  <input
                    value={form[`m${n}Label`]}
                    onChange={(e) => setForm({ ...form, [`m${n}Label`]: e.target.value })}
                    placeholder={`Metric ${n} Label`}
                    className="w-full rounded bg-slate-900 border border-slate-700 px-2 py-1 text-white"
                  />
                  <div className="grid grid-cols-2 gap-1">
                    <input
                      value={form[`m${n}Before`]}
                      onChange={(e) => setForm({ ...form, [`m${n}Before`]: e.target.value })}
                      placeholder="Before"
                      className="w-full rounded bg-slate-900 border border-slate-700 px-2 py-1 text-slate-300"
                    />
                    <input
                      value={form[`m${n}After`]}
                      onChange={(e) => setForm({ ...form, [`m${n}After`]: e.target.value })}
                      placeholder="After"
                      className="w-full rounded bg-slate-900 border border-slate-700 px-2 py-1 text-emerald-300"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold cursor-pointer"
              >
                {editingId ? 'Save Changes' : 'Add Slide'}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
