import React, { useEffect, useState } from 'react';
import {
  Lock,
  ShieldCheck,
  KeyRound,
  Sliders,
  Heart,
  BarChart3,
  Bell,
  Download,
  Copy,
  Check,
  LogOut,
  Save,
  Smartphone,
  RotateCcw
} from 'lucide-react';

const DEFAULT_CONFIG = {
  onpage: true,
  technical: true,
  offpage: true,
  local: true,
  ads: false,
  youtube: false,
  v3LocalRankCheck: false,
  v3ServicePages: false,
  v3LocalAeo: false,
  v4ReviewsHub: false,
  v4AdsStudio: false,
  v4YoutubeStudio: false,
  report: true,
  patreonBanner: true,
  patreonUrl: 'https://waqasmehmood.com/support',
  patreonCtaText: 'Donate $1 ♥',
  intlSupportEnabled: true,
  intlSupportUrl: 'https://www.patreon.com/waqasmehmood26',
  pkAccountLabel: 'SadaPay / NayaPay (Waqas Mehmood)',
  pkAccountNumber: '03033111126',
  pkIban: '',
  showAnnouncement: true,
  announcementText: 'AuditPulse V2.0: 4-Pillar SEO, Local GBP Competitor Gap & Executive PDF Reports are now live!',
  latestVersion: '2.0.2',
  remoteConfigUrl: 'https://waqasmehmood.com/auditpulse-config.json'
};

const TOTP_SECRET = 'JBSWY3DPEHPK3PXP';
const BACKUP_2FA_PIN = '252625';

// RFC 6238 TOTP generator using WebCrypto HMAC-SHA1
async function generateTotpCode(base32Secret, offsetSteps = 0) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const clean = base32Secret.toUpperCase().replace(/=+$/, '');
  let bits = '';
  for (const ch of clean) {
    const idx = alphabet.indexOf(ch);
    if (idx !== -1) bits += idx.toString(2).padStart(5, '0');
  }
  const bytes = new Uint8Array(Math.floor(bits.length / 8));
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(bits.slice(i * 8, i * 8 + 8), 2);
  }
  const counter = Math.floor(Date.now() / 1000 / 30) + offsetSteps;
  const msg = new Uint8Array(8);
  let tmp = counter;
  for (let i = 7; i >= 0; i--) {
    msg[i] = tmp & 0xff;
    tmp = Math.floor(tmp / 256);
  }
  const key = await crypto.subtle.importKey('raw', bytes, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, msg));
  const offset = sig[sig.length - 1] & 0x0f;
  const binary =
    ((sig[offset] & 0x7f) << 24) |
    ((sig[offset + 1] & 0xff) << 16) |
    ((sig[offset + 2] & 0xff) << 8) |
    (sig[offset + 3] & 0xff);
  return String(binary % 1000000).padStart(6, '0');
}

export default function AdminPortalView({ apiBase }) {
  const [authStep, setAuthStep] = useState(() => {
    return sessionStorage.getItem('wm_2fa_verified') === 'true' ? 'authenticated' : 'credentials';
  });
  const [username, setUsername] = useState('waqasmehmood');
  const [password, setPassword] = useState('');
  const [adminKey, setAdminKey] = useState(() => localStorage.getItem('wm_admin_key') || '');
  const [twoFaCode, setTwoFaCode] = useState('');
  const [showTotpSetup, setShowTotpSetup] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [telemetry, setTelemetry] = useState({ totalInstalls: 0, popupImpressions: 0, dashboardImpressions: 0, moduleViews: {} });
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [copiedJson, setCopiedJson] = useState(false);

  const loadRemoteData = async (keyToUse) => {
    try {
      const cfgRes = await fetch(`${apiBase}/auditpulse/config`);
      if (cfgRes.ok) {
        const cfg = await cfgRes.json();
        setConfig((prev) => ({ ...prev, ...cfg }));
      } else {
        const staticRes = await fetch('/auditpulse-config.json');
        if (staticRes.ok) {
          const cfg = await staticRes.json();
          setConfig((prev) => ({ ...prev, ...cfg }));
        }
      }
    } catch {
      // ignore
    }
    try {
      const telRes = await fetch(`${apiBase}/auditpulse/telemetry`, {
        headers: { 'X-Admin-Key': keyToUse || adminKey }
      });
      if (telRes.ok) {
        const tel = await telRes.json();
        if (tel.success) setTelemetry(tel);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (authStep === 'authenticated') {
      loadRemoteData(adminKey);
    }
  }, [authStep]);

  const handleStep1Login = async (e) => {
    e.preventDefault();
    setAuthError('');
    if (username.trim().toLowerCase() !== 'waqasmehmood') {
      setAuthError('Invalid admin username.');
      return;
    }
    setIsLoggingIn(true);
    try {
      const res = await fetch(`${apiBase}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const key = data.admin_key || password;
        setAdminKey(key);
        localStorage.setItem('wm_admin_key', key);
        setAuthStep('2fa');
      } else {
        setAuthError(data.message || 'Invalid password.');
      }
    } catch {
      // Fallback check if API server is offline locally
      if (password === 'Noorulhuda@112299') {
        setAdminKey('Noorulhuda@112299');
        localStorage.setItem('wm_admin_key', 'Noorulhuda@112299');
        setAuthStep('2fa');
      } else {
        setAuthError('Unable to reach auth server or invalid password.');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleStep2Verify = async (e) => {
    e.preventDefault();
    setAuthError('');
    const code = twoFaCode.trim();
    if (!code) {
      setAuthError('Please enter your 6-digit 2FA code.');
      return;
    }
    try {
      const [prevCode, curCode, nextCode] = await Promise.all([
        generateTotpCode(TOTP_SECRET, -1),
        generateTotpCode(TOTP_SECRET, 0),
        generateTotpCode(TOTP_SECRET, 1)
      ]);
      if (code === curCode || code === prevCode || code === nextCode || code === BACKUP_2FA_PIN) {
        sessionStorage.setItem('wm_2fa_verified', 'true');
        localStorage.setItem('wm_admin_active', 'true');
        setAuthStep('authenticated');
        setTwoFaCode('');
      } else {
        setAuthError('Invalid 2FA verification code. Check Authenticator App or Security PIN.');
      }
    } catch {
      if (code === BACKUP_2FA_PIN) {
        sessionStorage.setItem('wm_2fa_verified', 'true');
        localStorage.setItem('wm_admin_active', 'true');
        setAuthStep('authenticated');
      } else {
        setAuthError('Invalid 2FA code.');
      }
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('wm_2fa_verified');
    setPassword('');
    setTwoFaCode('');
    setAuthStep('credentials');
  };

  const handlePublishLive = async () => {
    setIsSaving(true);
    setSaveMessage('');
    try {
      const res = await fetch(`${apiBase}/auditpulse/config`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Admin-Key': adminKey || 'Noorulhuda@112299'
        },
        body: JSON.stringify(config)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSaveMessage('✓ Published live! All extension users will receive these settings automatically.');
      } else {
        setSaveMessage('API unavailable — use "Download Config JSON" and upload to your server.');
      }
    } catch {
      setSaveMessage('API offline — use "Download Config JSON" and upload auditpulse-config.json to root.');
    } finally {
      setIsSaving(false);
    }
  };

  const downloadConfigJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'auditpulse-config.json';
    a.click();
  };

  const copyConfigJson = () => {
    navigator.clipboard.writeText(JSON.stringify(config, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  if (authStep !== 'authenticated') {
    return (
      <section className="min-h-[82vh] flex items-center justify-center px-4 py-14 bg-[#060912]">
        <div className="w-full max-w-md rounded-3xl bg-slate-900/90 border border-slate-800 p-7 sm:p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-rose-600/15 border border-rose-500/30 text-rose-500 flex items-center justify-center mx-auto">
              {authStep === 'credentials' ? <Lock className="w-6 h-6" /> : <KeyRound className="w-6 h-6" />}
            </div>
            <h1 className="text-xl font-black text-white">
              {authStep === 'credentials' ? 'Owner Admin Login' : '2-Factor Authentication (2FA)'}
            </h1>
            <p className="text-xs text-slate-400">
              {authStep === 'credentials'
                ? 'Step 1 of 2 — Enter your Waqas Mehmood Admin credentials.'
                : 'Step 2 of 2 — Enter 6-digit Authenticator App code or Owner Security PIN.'}
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold text-center">
              {authError}
            </div>
          )}

          {authStep === 'credentials' ? (
            <form onSubmit={handleStep1Login} className="space-y-4">
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-400 block mb-1.5">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm outline-none focus:border-rose-500"
                  placeholder="waqas"
                  required
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-400 block mb-1.5">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm outline-none focus:border-rose-500"
                  placeholder="Enter admin password"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-lg transition-all cursor-pointer disabled:opacity-60"
              >
                {isLoggingIn ? 'Verifying...' : 'Continue to 2FA →'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleStep2Verify} className="space-y-4">
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-400 block mb-1.5">6-Digit 2FA Code</label>
                <input
                  type="text"
                  maxLength={6}
                  value={twoFaCode}
                  onChange={(e) => setTwoFaCode(e.target.value.replace(/\D/g, ''))}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-center font-mono text-xl tracking-[0.4em] outline-none focus:border-emerald-500"
                  placeholder="••••••"
                  autoFocus
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg transition-all cursor-pointer"
              >
                Verify &amp; Unlock Admin Panel
              </button>

              <div className="pt-2 border-t border-slate-800 text-center space-y-2">
                <button
                  type="button"
                  onClick={() => setShowTotpSetup(!showTotpSetup)}
                  className="text-xs text-cyan-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>{showTotpSetup ? 'Hide Authenticator Setup' : 'Setup Google Authenticator / View Secret'}</span>
                </button>
                {showTotpSetup && (
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-300 space-y-1 text-left">
                    <div>Add a time-based account in Google Authenticator / Authy with key:</div>
                    <div className="font-mono font-bold text-emerald-400 select-all">{TOTP_SECRET}</div>
                    <div className="text-slate-500">Backup Security PIN: <span className="font-mono text-slate-300">{BACKUP_2FA_PIN}</span></div>
                  </div>
                )}
              </div>
            </form>
          )}
        </div>
      </section>
    );
  }

  const versionGroups = [
    {
      id: 'v2',
      label: 'V2.0 — Live Modules',
      badge: 'LIVE NOW',
      badgeCls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      items: [
        { key: 'onpage', title: 'On-Page SEO', desc: 'SERP Simulator, Title/Meta & H1-H6 Tree', scope: 'Popup' },
        { key: 'technical', title: 'Technical SEO', desc: 'Robots, SSL, Schema JSON-LD, OpenGraph & Canonical', scope: 'Popup' },
        { key: 'offpage', title: 'Off-Page Links', desc: 'Dofollow/Nofollow equity, Outbound & Anchor Texts', scope: 'Popup' },
        { key: 'local', title: 'Local SEO / GBP + Dashboard', desc: 'GBP Audit & Full Browser Dashboard up to Competitor Gap', scope: 'Popup + V2 Dashboard' }
      ]
    },
    {
      id: 'v3',
      label: 'V3.0 — Local Growth & GEO Pack',
      badge: 'V3 SWITCHES',
      badgeCls: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      items: [
        { key: 'v3LocalRankCheck', title: 'Rank check [LIVE GEO]', desc: '9-Pin Live Google Maps Geo-Grid & Share of Voice', scope: 'V3 Dashboard' },
        { key: 'v3ServicePages', title: 'Service pages [LANDING GAP]', desc: 'Local service landing page & city gap analyzer', scope: 'V3 Dashboard' },
        { key: 'v3LocalAeo', title: 'Local AEO', desc: 'AI Answer Engine optimization for local businesses', scope: 'V3 Dashboard' }
      ]
    },
    {
      id: 'v4',
      label: 'V4.0 — Paid Ads & Reviews Intelligence',
      badge: 'V4 SWITCHES',
      badgeCls: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
      items: [
        { key: 'ads', title: 'Ads & Pixels (Popup Pillar)', desc: 'Live Meta Pixel, GA4, GTM, Clarity & Funnel Tier in Popup', scope: 'V4 Popup' },
        { key: 'v4AdsStudio', title: 'Ads & Creative Studio [META + GOOGLE]', desc: 'Full browser Meta Ad Library, Google Transparency & PNG Creator', scope: 'V4 Dashboard' },
        { key: 'v4ReviewsHub', title: 'Reviews Intelligence Hub', desc: 'Review velocity, sentiment mining & competitor review gap', scope: 'V4 Dashboard' }
      ]
    },
    {
      id: 'v5',
      label: 'V5.0 — YouTube SEO & Video Studio',
      badge: 'V5 SWITCHES',
      badgeCls: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
      items: [
        { key: 'youtube', title: 'YouTube SEO Inspector (Popup)', desc: 'Live video SEO score, Hidden Tags, VPH velocity & checklist', scope: 'V5 Popup' },
        { key: 'v4YoutubeStudio', title: 'YouTube SEO Studio [VIDIQ STYLE]', desc: 'Full browser YouTube channel, tags, SERP & keyword workspace', scope: 'V5 Dashboard' }
      ]
    },
    {
      id: 'global',
      label: 'Global Controls & Support',
      badge: 'SITE & POPUP',
      badgeCls: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
      items: [
        { key: 'report', title: 'Executive Report / PDF', desc: 'Client-ready A4 Print & HTML Report Export button', scope: 'Dashboard' },
        { key: 'patreonBanner', title: 'Support / Donation CTA Pill', desc: 'Displays Donate $1 pill in Popup & Dashboard', scope: 'Popup + Dashboard' },
        { key: 'intlSupportEnabled', title: 'International $1 Card Checkout', desc: 'Patreon $1/mo international checkout on /support page', scope: '/support Page' },
        { key: 'showAnnouncement', title: 'Top Announcement / Update Banner', desc: 'Displays live broadcast message inside Extension Popup', scope: 'Popup' }
      ]
    }
  ];

  const moduleEntries = Object.entries(telemetry.moduleViews || {}).sort((a, b) => b[1] - a[1]);
  const topModule = moduleEntries[0]?.[0] || 'overview';
  const totalImpressions = (telemetry.popupImpressions || 0) + (telemetry.dashboardImpressions || 0);

  return (
    <section className="py-10 px-4 sm:px-6 bg-[#060912] min-h-screen">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                2FA Verified Session
              </span>
              <span className="text-xs text-slate-400 font-mono">waqasmehmood.com/admin</span>
            </div>
            <h1 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-rose-500" />
              <span>AuditPulse Global Admin Control Panel</span>
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Yahan se koi bhi feature ON/OFF kar ke <strong>Save &amp; Publish Live</strong> karein — sab users ke extension &amp; browser dashboard mein live update ho jayega.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setConfig(DEFAULT_CONFIG)}
              className="px-3 py-2 rounded-xl border border-slate-700 bg-slate-800 text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset ON</span>
            </button>
            <button
              onClick={downloadConfigJson}
              className="px-3 py-2 rounded-xl border border-slate-700 bg-slate-800 text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download JSON</span>
            </button>
            <button
              onClick={handlePublishLive}
              disabled={isSaving}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg cursor-pointer disabled:opacity-60"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaving ? 'Publishing...' : 'Save & Publish Live'}</span>
            </button>
            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {saveMessage && (
          <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
            {saveMessage}
          </div>
        )}

        {/* Global Telemetry KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="text-[11px] font-bold uppercase text-slate-400 flex items-center gap-1.5">
              <BarChart3 className="w-3.5 h-3.5 text-rose-500" />
              <span>Unique Installs</span>
            </div>
            <div className="text-2xl font-black text-white mt-1">{telemetry.totalInstalls}</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="text-[11px] font-bold uppercase text-slate-400">Total Impressions</div>
            <div className="text-2xl font-black text-white mt-1">{totalImpressions}</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="text-[11px] font-bold uppercase text-slate-400">Popup / Dashboard</div>
            <div className="text-xl font-black text-cyan-400 mt-1">
              {telemetry.popupImpressions} / {telemetry.dashboardImpressions}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="text-[11px] font-bold uppercase text-slate-400">Top Module</div>
            <div className="text-xl font-black text-emerald-400 mt-1 uppercase">{topModule}</div>
          </div>
        </div>

        {/* Toggles + Patreon + Broadcast */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Versioned Extension &amp; Dashboard Switches (V2 / V3 / V4)</span>
            </h2>
            <div className="space-y-5">
              {versionGroups.map((group) => {
                const allGroupOn = group.items.every((it) => Boolean(config[it.key]));
                return (
                  <div key={group.id} className="space-y-2">
                    <div className="flex items-center justify-between gap-2 pb-1 border-b border-slate-800">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-white">{group.label}</span>
                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full border ${group.badgeCls}`}>
                          {group.badge}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const nextVal = !allGroupOn;
                          setConfig((prev) => {
                            const updated = { ...prev };
                            group.items.forEach((it) => { updated[it.key] = nextVal; });
                            return updated;
                          });
                        }}
                        className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                      >
                        {allGroupOn ? 'Turn All OFF' : 'Turn All ON'}
                      </button>
                    </div>
                    <div className="space-y-2">
                      {group.items.map((item) => {
                        const isOn = Boolean(config[item.key]);
                        return (
                          <div key={item.key} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs font-bold text-white">{item.title}</span>
                                <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                                  {item.scope}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-400 truncate mt-0.5">{item.desc}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setConfig((prev) => ({ ...prev, [item.key]: !isOn }))}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-black cursor-pointer transition-all shrink-0 ${
                                isOn ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'
                              }`}
                            >
                              {isOn ? 'ON' : 'OFF'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            {/* Patreon / $1 Support */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-rose-500" />
                <span>$1 Support (International + Pakistan SadaPay/NayaPay)</span>
              </h2>
              <div className="space-y-2.5 text-xs">
                <div>
                  <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Extension Support Link</label>
                  <input
                    type="text"
                    value={config.patreonUrl}
                    onChange={(e) => setConfig((prev) => ({ ...prev, patreonUrl: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Extension CTA Text</label>
                  <input
                    type="text"
                    value={config.patreonCtaText}
                    onChange={(e) => setConfig((prev) => ({ ...prev, patreonCtaText: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">International $1 URL (BuyMeACoffee / Ko-fi / LemonSqueezy)</label>
                  <input
                    type="text"
                    value={config.intlSupportUrl || ''}
                    onChange={(e) => setConfig((prev) => ({ ...prev, intlSupportUrl: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">PK Account Label</label>
                    <input
                      type="text"
                      value={config.pkAccountLabel || ''}
                      onChange={(e) => setConfig((prev) => ({ ...prev, pkAccountLabel: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">PK Account / Number</label>
                    <input
                      type="text"
                      value={config.pkAccountNumber || ''}
                      onChange={(e) => setConfig((prev) => ({ ...prev, pkAccountNumber: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">PK Raast / Bank IBAN (Optional)</label>
                  <input
                    type="text"
                    value={config.pkIban || ''}
                    onChange={(e) => setConfig((prev) => ({ ...prev, pkIban: e.target.value }))}
                    placeholder="PK00MEZN0000..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Announcement */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-amber-400" />
                <span>Broadcast Message &amp; Version</span>
              </h2>
              <div className="space-y-2.5 text-xs">
                <div>
                  <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Popup Announcement Text</label>
                  <input
                    type="text"
                    value={config.announcementText}
                    onChange={(e) => setConfig((prev) => ({ ...prev, announcementText: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Latest Version</label>
                  <input
                    type="text"
                    value={config.latestVersion}
                    onChange={(e) => setConfig((prev) => ({ ...prev, latestVersion: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono"
                  />
                </div>
                <button
                  type="button"
                  onClick={copyConfigJson}
                  className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedJson ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedJson ? 'Copied Config JSON!' : 'Copy Config JSON'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
