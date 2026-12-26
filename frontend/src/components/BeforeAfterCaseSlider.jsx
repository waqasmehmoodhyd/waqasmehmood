import React, { useState, useEffect } from 'react';
import {
  ChevronLeft, ChevronRight, ArrowRight, Plus, Pencil, Trash2, X, Upload, ShieldCheck, ZoomIn
} from 'lucide-react';

const STORAGE_KEY = 'wm_client_performance_slides_v2';

const DEFAULT_SLIDES = [
  {
    id: 'gsc-28-days-compare',
    tag: 'Google Search Console • 28-Day Compare',
    shortTitle: '1. 28-Day Compare',
    badge: '+497% Impressions',
    title: 'GSC Compare: Last 28 Days vs Previous 28 Days',
    summary: 'Clicks grew from 442 to 631 (+43%) while Impressions surged 6x from 34.3K to 205K with improving average position (14.2 → 13).',
    image: '/case-studies/gsc-28-days-compare.webp',
    category: 'seo',
    metrics: [
      { label: 'Clicks (28d)', value: '442 → 631' },
      { label: 'Impressions', value: '34.3K → 205K' },
      { label: 'Avg Position', value: '14.2 → 13.0' }
    ]
  },
  {
    id: 'gsc-3-months-compare',
    tag: 'Google Search Console • 3-Month Compare',
    shortTitle: '2. 3-Month Compare',
    badge: '+284% Clicks',
    title: 'GSC Compare: Last 3 Months vs Previous 3 Months',
    summary: 'Quarterly organic clicks scaled from 362 to 1.39K (+284%) and Impressions jumped from 6.67K to 256K across commercial & informational queries.',
    image: '/case-studies/gsc-3-months-compare.webp',
    category: 'seo',
    metrics: [
      { label: 'Clicks (3m)', value: '362 → 1.39K' },
      { label: 'Impressions', value: '6.67K → 256K' },
      { label: 'Growth Rate', value: '+284% Clicks' }
    ]
  },
  {
    id: 'semrush-6-months-traffic',
    tag: 'Semrush • 6-Month Organic Trend',
    shortTitle: '3. 6-Month Traffic',
    badge: '6-Month Growth',
    title: 'Sustained Organic Traffic Growth — Last 6 Months (Jul–Dec 2026)',
    summary: 'Consistent month-over-month non-paid traffic compounding from baseline launch to 545+ monthly organic visits with zero paid ad spend.',
    image: '/case-studies/semrush-6-months-traffic.webp',
    category: 'seo',
    metrics: [
      { label: 'Timeframe', value: 'Jul – Dec 2026' },
      { label: 'Peak Traffic', value: '545 / mo' },
      { label: 'Paid Spend', value: '$0 (100% Organic)' }
    ]
  },
  {
    id: 'semrush-keywords-ai-visibility',
    tag: 'Semrush • Keywords & AI Search Overview',
    shortTitle: '4. Keywords & AI',
    badge: '+318% Keywords',
    title: 'Organic Keywords (+318%) & AI Search Visibility Overview',
    summary: '1.3K ranking organic keywords (+318%), 16.3K backlinks, and 16 referenced pages across Google AI Overviews, ChatGPT, and Gemini.',
    image: '/case-studies/semrush-keywords-ai-visibility.webp',
    category: 'seo',
    metrics: [
      { label: 'Organic KWs', value: '1.3K (+318%)' },
      { label: 'AI Citations', value: '16 Pages' },
      { label: 'Backlinks', value: '16.3K' }
    ]
  }
];

const EMPTY_FORM = {
  id: '',
  tag: 'Google Search Console • Verified Proof',
  shortTitle: '',
  badge: '+200% Growth',
  title: '',
  summary: '',
  image: '',
  category: 'seo',
  m1Label: 'Clicks', m1Value: '',
  m2Label: 'Impressions', m2Value: '',
  m3Label: 'Avg Position', m3Value: ''
};

function compressImageToDataUrl(file, callback) {
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const maxW = 1280;
      const scale = img.width > maxW ? maxW / img.width : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      callback(canvas.toDataURL('image/webp', 0.88));
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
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
      // Fallback to verified defaults
    }
    return DEFAULT_SLIDES;
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(slides));
    } catch {
      // Ignore storage quota errors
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
      badge: slide.badge || '',
      title: slide.title || '',
      summary: slide.summary || '',
      image: slide.image || '',
      category: slide.category || 'seo',
      m1Label: m[0]?.label || 'Metric 1', m1Value: m[0]?.value || '',
      m2Label: m[1]?.label || 'Metric 2', m2Value: m[1]?.value || '',
      m3Label: m[2]?.label || 'Metric 3', m3Value: m[2]?.value || ''
    });
    setModalOpen(true);
  };

  const handleDeleteSlide = (id) => {
    if (slides.length <= 1) return;
    setSlides((prev) => prev.filter((s) => s.id !== id));
    setActiveIdx(0);
  };

  const handleSaveSlide = (e) => {
    e.preventDefault();
    const newItem = {
      id: editingId || `proof-${Date.now()}`,
      tag: form.tag.trim() || 'Verified Proof',
      shortTitle: form.shortTitle.trim() || form.title.trim().slice(0, 22),
      badge: form.badge.trim() || 'Verified',
      title: form.title.trim() || 'Client SEO Performance',
      summary: form.summary.trim(),
      image: form.image.trim(),
      category: form.category || 'seo',
      metrics: [
        { label: form.m1Label.trim() || 'Metric 1', value: form.m1Value.trim() || '-' },
        { label: form.m2Label.trim() || 'Metric 2', value: form.m2Value.trim() || '-' },
        { label: form.m3Label.trim() || 'Metric 3', value: form.m3Value.trim() || '-' }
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

        {/* Main Featured Screenshot Card */}
        <div className="rounded-2xl bg-slate-900/95 border border-slate-800 p-3.5 sm:p-4 space-y-3 shadow-lg">

          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-cyan-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  {activeSlide.tag}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-bold">
                  {activeSlide.badge}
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
                    <span>Add Proof</span>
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
                      aria-label="Delete slide"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </>
              )}

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous screenshot"
                className="w-7 h-7 rounded-lg bg-slate-950 border border-slate-700 hover:border-cyan-400 text-slate-200 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-300 px-1">
                {safeIdx + 1} / {slides.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next screenshot"
                className="w-7 h-7 rounded-lg bg-slate-950 border border-slate-700 hover:border-cyan-400 text-slate-200 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onViewPortfolio && onViewPortfolio(activeSlide.category)}
                className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <span>Full Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Top Large Original Screenshot Viewer (Click to Zoom) */}
          <div className="relative rounded-xl border border-slate-800 bg-white overflow-hidden">
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              className="w-full block text-left cursor-zoom-in group relative"
              aria-label={`Zoom ${activeSlide.title}`}
            >
              <img
                src={activeSlide.image}
                alt={activeSlide.title}
                loading="lazy"
                decoding="async"
                className="w-full max-h-[260px] sm:max-h-[300px] object-contain mx-auto bg-white"
              />
              <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-slate-900/90 text-white text-[11px] font-semibold inline-flex items-center gap-1 shadow">
                <ZoomIn className="w-3.5 h-3.5 text-cyan-300" />
                <span>Click to Zoom</span>
              </span>
            </button>
          </div>

          {/* Verified KPIs + Summary Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-center pt-0.5">
            <div className="lg:col-span-6 grid grid-cols-3 gap-2">
              {(activeSlide.metrics || []).map((m, i) => (
                <div key={i} className="rounded-lg bg-slate-950 border border-slate-800 px-2.5 py-1.5">
                  <div className="text-[11px] text-slate-400 truncate">{m.label}</div>
                  <div className="text-xs sm:text-sm font-mono font-bold text-emerald-300 truncate">{m.value}</div>
                </div>
              ))}
            </div>
            <p className="lg:col-span-6 text-xs text-slate-300 leading-relaxed">
              {activeSlide.summary}
            </p>
          </div>
        </div>

        {/* Bottom 4-Thumbnail Carousel Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {slides.map((item, idx) => {
            const isCurrent = idx === safeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`text-left rounded-xl border overflow-hidden transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-slate-900 border-cyan-400 ring-1 ring-cyan-400/60'
                    : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 opacity-80 hover:opacity-100'
                }`}
              >
                <div className="h-14 bg-white overflow-hidden border-b border-slate-800">
                  <img
                    src={item.image}
                    alt={item.shortTitle}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="px-2.5 py-1.5 flex items-center justify-between gap-1 text-xs">
                  <span className="font-bold text-white truncate">{item.shortTitle}</span>
                  <span className="font-mono text-[10px] font-bold text-emerald-300 shrink-0">
                    {item.badge.split(' ')[0]}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

      </div>

      {/* Full-Size Screenshot Lightbox Zoom Modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="max-w-5xl w-full rounded-2xl bg-slate-900 border border-slate-700 p-4 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-sm font-bold text-white">{activeSlide.title}</div>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-200 hover:text-white cursor-pointer"
                aria-label="Close zoom modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="rounded-xl bg-white overflow-hidden border border-slate-700">
              <img src={activeSlide.image} alt={activeSlide.title} className="w-full max-h-[75vh] object-contain mx-auto" />
            </div>
          </div>
        </div>
      )}

      {/* Owner Portal Modal: Add / Edit Verified Performance Slide */}
      {isAdmin && modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleSaveSlide}
            className="w-full max-w-xl rounded-2xl bg-slate-900 border border-slate-700 p-5 space-y-4 text-xs text-slate-200 shadow-2xl my-8"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-extrabold text-white">
                {editingId ? 'Edit Performance Screenshot (Owner Portal)' : 'Add Performance Screenshot (Owner Portal)'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white cursor-pointer" aria-label="Close modal">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 mb-1">Slide Title *</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Thumbnail Label *</label>
                <input
                  required
                  value={form.shortTitle}
                  onChange={(e) => setForm({ ...form, shortTitle: e.target.value })}
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Source / Timeframe Tag</label>
                <input
                  value={form.tag}
                  onChange={(e) => setForm({ ...form, tag: e.target.value })}
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Growth Badge</label>
                <input
                  value={form.badge}
                  onChange={(e) => setForm({ ...form, badge: e.target.value })}
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-white"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="font-bold text-slate-300">Original GSC / Semrush Screenshot *</div>
              <input
                required
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="Paste Image URL or upload screenshot file below"
                className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-white"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Screenshot Image</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) compressImageToDataUrl(f, (url) => setForm((p) => ({ ...p, image: url })));
                  }}
                />
              </label>
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Short Result Summary</label>
              <input
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-white"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((n) => (
                <div key={n} className="p-2 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                  <input
                    value={form[`m${n}Label`]}
                    onChange={(e) => setForm({ ...form, [`m${n}Label`]: e.target.value })}
                    placeholder={`KPI ${n} Label`}
                    className="w-full rounded bg-slate-900 border border-slate-700 px-2 py-1 text-white"
                  />
                  <input
                    value={form[`m${n}Value`]}
                    onChange={(e) => setForm({ ...form, [`m${n}Value`]: e.target.value })}
                    placeholder="Value"
                    className="w-full rounded bg-slate-900 border border-slate-700 px-2 py-1 text-emerald-300"
                  />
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
