import React, { useEffect, useState } from 'react';
import { Heart, Globe, Smartphone, Copy, Check, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';

export default function SupportPageView({ apiBase }) {
  const [cfg, setCfg] = useState({
    intlSupportEnabled: true,
    intlSupportUrl: 'https://www.patreon.com/waqasmehmood26',
    pkAccountLabel: 'SadaPay / NayaPay (Waqas Mehmood)',
    pkAccountNumber: '03033111126',
    pkIban: 'Add your Raast / Bank IBAN in /admin'
  });
  const [copied, setCopied] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${apiBase}/auditpulse/config`);
        if (res.ok) {
          const data = await res.json();
          setCfg((prev) => ({ ...prev, ...data }));
          return;
        }
      } catch {}
      try {
        const res2 = await fetch('/auditpulse-config.json', { cache: 'no-store' });
        if (res2.ok) {
          const data = await res2.json();
          setCfg((prev) => ({ ...prev, ...data }));
        }
      } catch {}
    };
    load();
  }, [apiBase]);

  const copyVal = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <section className="py-14 px-4 sm:px-6 bg-[#060912] min-h-[85vh]">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Hero */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Keep AuditPulse Suite 100% Free</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Support Our Work With Just <span className="text-rose-500">$1</span>
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Every Pro-level feature inside AuditPulse Suite (Local GBP Sync, Meta &amp; Google Ads Spy, YouTube SEO Studio, and Executive PDF Reports) is 100% free. If this tool saved you time or helped grow your business, consider buying us a $1 coffee!
          </p>
        </div>

        {/* 2-Column Payment Cards: International + Pakistan */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: International Users */}
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-rose-500/40 transition-all flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-400">
                  <Globe className="w-4 h-4" />
                  <span>International Users</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-xs font-black">
                  $1 USD
                </span>
              </div>
              <h2 className="text-xl font-black text-white">$1 Support via Patreon (Card / PayPal / Apple Pay)</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Fast, secure checkout via <strong>Patreon (AuditPulse Supporter — $1/mo)</strong>. Supports Visa, Mastercard, PayPal, Apple Pay &amp; Google Pay globally — and unlocks early access to V3.0 &amp; V4.0 beta features.
              </p>
            </div>

            {cfg.intlSupportEnabled ? (
              <a
                href={cfg.intlSupportUrl || 'https://www.patreon.com/waqasmehmood26'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>Support $1 on Patreon</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <div className="w-full py-3 px-4 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 font-bold text-xs text-center">
                International Card Checkout Pending Approval — Coming Soon
              </div>
            )}
          </div>

          {/* Card 2: Pakistani Users */}
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
                  <Smartphone className="w-4 h-4" />
                  <span>Pakistani Users</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-black">
                  Rs. 300 (~$1)
                </span>
              </div>
              <h2 className="text-xl font-black text-white">SadaPay / NayaPay / Raast Instant</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Send <strong>Rs. 300</strong> directly via SadaPay, NayaPay, JazzCash, Easypaisa, or any Pakistani bank app using Raast:
              </p>

              <div className="space-y-2 pt-1 text-xs">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[10px] text-slate-400 uppercase font-bold">{cfg.pkAccountLabel}</div>
                    <div className="font-mono font-bold text-white text-sm">{cfg.pkAccountNumber}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyVal(cfg.pkAccountNumber, 'pkNum')}
                    className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer flex-shrink-0"
                  >
                    {copied === 'pkNum' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied === 'pkNum' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                {cfg.pkIban && !cfg.pkIban.startsWith('Add your') && (
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[10px] text-slate-400 uppercase font-bold">Raast / Bank IBAN</div>
                      <div className="font-mono font-bold text-emerald-400 text-xs truncate">{cfg.pkIban}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyVal(cfg.pkIban, 'pkIban')}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer flex-shrink-0"
                    >
                      {copied === 'pkIban' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied === 'pkIban' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4 flex-shrink-0" />
              <span>0% Platform Fee — 100% goes to development &amp; free tools.</span>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-center text-xs text-slate-400 flex flex-wrap items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Your support helps us maintain free servers, APIs, and regular Chrome extension updates for everyone.</span>
        </div>
      </div>
    </section>
  );
}
