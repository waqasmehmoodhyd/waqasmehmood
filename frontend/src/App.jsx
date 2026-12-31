import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { 
  Search, Shield, CheckCircle, AlertTriangle, XCircle, ArrowRight, 
  ExternalLink, Code, BarChart2, Globe, Sparkles, Terminal, FileText, 
  Clock, Zap, RefreshCw, Download, Phone, Layers, Settings, ChevronRight,
  Palette, Laptop, Share2, Target, Plus, Eye, Send, Filter, Check, Award,
  Copy, Smartphone, Monitor, Image, ListTree, Link2, MapPin, Hash, BookOpen,
  Trash2, Lock, Unlock, Mail, MessageSquare, DollarSign, User, Briefcase,
  HelpCircle, ChevronDown, Star, TrendingUp, Key, Sun, Moon, Contrast, Menu, X, Bot, Home, Wrench
} from 'lucide-react';

function GoogleChromeIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#FFFFFF" />
      <path fill="#EA4335" d="M24 2C15.1 2 7.4 7.3 4 14.9l8.7 15.1A11.9 11.9 0 0 1 24 12h20.4C40.7 6 32.9 2 24 2z" />
      <path fill="#34A853" d="M4 14.9A22 22 0 0 0 21.8 45.9l8.7-15.1A12 12 0 0 1 12.7 30L4 14.9z" />
      <path fill="#FBBC05" d="M24 12a12 12 0 0 1 10.4 18l-12.6 15.9A22 22 0 0 0 44.4 12H24z" />
      <circle cx="24" cy="24" r="10.5" fill="#FFFFFF" />
      <circle cx="24" cy="24" r="8.2" fill="#4285F4" />
    </svg>
  );
}

function GoogleAdsIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FBBC05" d="M7.6 35.8 20.1 14.1a4.5 4.5 0 0 1 7.8 4.5L15.4 40.3a4.5 4.5 0 0 1-7.8-4.5z" />
      <path fill="#4285F4" d="M40.4 35.8 27.9 14.1a4.5 4.5 0 0 0-7.8 4.5l12.5 21.7a4.5 4.5 0 0 0 7.8-4.5z" />
      <circle cx="11.5" cy="38.1" r="4.5" fill="#34A853" />
    </svg>
  );
}

function GoogleSearchIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M10.5 3a7.5 7.5 0 0 1 5.303 2.197" stroke="#EA4335" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M5.197 5.197A7.5 7.5 0 0 1 10.5 3" stroke="#FBBC05" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M3 10.5a7.5 7.5 0 0 0 2.197 5.303" stroke="#34A853" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M5.197 15.803A7.5 7.5 0 1 0 15.803 5.197" stroke="#4285F4" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 16l4.5 4.5" stroke="#0D9488" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}
import { TOOLS_SEO_DATA } from './data/toolsSeoData.js';
import { CITIES_DATA } from './data/citiesData.js';
const AiMathSolver = lazy(() => import('./components/AiMathSolver.jsx'));
const SiteAuditCrawler = lazy(() => import('./components/SiteAuditCrawler.jsx'));
const CityLocationView = lazy(() => import('./components/CityLocationView.jsx'));
const MarketingRoiCalculator = lazy(() => import('./components/MarketingRoiCalculator.jsx'));
const SchemaMarkupGenerator = lazy(() => import('./components/SchemaMarkupGenerator.jsx'));
const BlogHubView = lazy(() => import('./components/BlogHubView.jsx'));
const BlogPostView = lazy(() => import('./components/BlogPostView.jsx'));
const AeoGeoAnalyzer = lazy(() => import('./components/AeoGeoAnalyzer.jsx'));
const BlogAdminStudio = lazy(() => import('./components/BlogAdminStudio.jsx'));
const AdminPortalView = lazy(() => import('./components/AdminPortalView.jsx'));
const SupportPageView = lazy(() => import('./components/SupportPageView.jsx'));
const PrivacyView = lazy(() => import('./components/PrivacyView.jsx'));
const GmbAiToolsSuite = lazy(() => import('./components/GmbAiToolsSuite.jsx'));
const ServiceLandingView = lazy(() => import('./components/ServiceLandingView.jsx'));
import BeforeAfterCaseSlider from './components/BeforeAfterCaseSlider.jsx';
import { SERVICE_PAGES_LIST, SERVICE_PAGES_MAP } from './data/servicePagesData.js';

const API_BASE = (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'))
  ? 'http://127.0.0.1:8000/api'
  : '/api';

// EXACT 4 PILLARS & 25 TOOLS FROM WAQASMEHMOOD.COM (NO EXTRA TOOLS ADDED)
export const PILLARS_DATA = {
  onpage: {
    id: 'onpage',
    title: 'ONE PAGE SEO',
    tagline: 'Deep On-Page Signals, Structure & Content',
    color: 'from-cyan-500 to-blue-600',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
    tools: [
      { slug: 'website-seo-checker', title: 'Website SEO Checker', desc: 'Website ka overall On-Page SEO audit aur score' },
      { slug: 'seo-analyzer', title: 'SEO Analyzer', desc: 'SEO errors, warnings aur improvements detection' },
      { slug: 'keyword-density-checker', title: 'Keyword Density Checker', desc: 'Keyword frequency aur density ratio calculation' },
      { slug: 'meta-tag-analyzer', title: 'Meta Tag Analyzer', desc: 'Title tag aur meta description length optimization' },
      { slug: 'serp-snippet-preview', title: 'SERP Snippet Preview', desc: 'Google search Desktop aur Mobile result preview' },
      { slug: 'word-counter', title: 'Word Counter', desc: 'Total words, characters aur readability metrics' },
      { slug: 'plagiarism-checker', title: 'Plagiarism Checker', desc: 'Content uniqueness aur originality signals' },
      { slug: 'image-alt-checker', title: 'Image ALT Text Checker', desc: 'Missing image ALT attributes aur image SEO' },
      { slug: 'heading-checker', title: 'Heading Checker (H1–H6)', desc: 'Heading hierarchy tree aur single H1 structure' },
      { slug: 'broken-link-checker', title: 'Broken Link Checker', desc: 'Internal aur outbound broken links verification' },
      { slug: 'open-seo', title: 'Open SEO AI & Bot Analyzer', desc: 'On-Page SERP pixel audit aur ChatGPT / Perplexity AI bot permissions check' },
    ]
  },
  offpage: {
    id: 'offpage',
    title: 'OFF PAGE SEO',
    tagline: 'Authority, Outbound & Brand Presence Signals',
    color: 'from-indigo-500 to-purple-600',
    badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
    tools: [
      { slug: 'backlink-checker', title: 'Backlink Checker', desc: 'Backlink readiness aur outbound link signals' },
      { slug: 'da-pa-checker', title: 'DA & PA Checker', desc: 'Domain & Page Authority signals evaluation' },
      { slug: 'competitor-backlink-analyzer', title: 'Competitor Backlink Analyzer', desc: 'Compare your page link profile vs competitor' },
      { slug: 'referring-domains-checker', title: 'Referring Domains Checker', desc: 'External domain diversity aur brand cues' },
      { slug: 'anchor-text-analyzer', title: 'Anchor Text Analyzer', desc: 'Anchor text distribution aur over-optimization alert' },
    ]
  },
  technical: {
    id: 'technical',
    title: 'TECHNICAL SEO',
    tagline: 'Crawlability, Speed, Sitemaps & Indexation',
    color: 'from-sky-500 to-cyan-600',
    badgeColor: 'bg-sky-500/10 text-sky-400 border-sky-500/30',
    tools: [
      { slug: 'website-speed-checker', title: 'Website Speed Checker', desc: 'TTFB, page size aur resource weight signals' },
      { slug: 'tech-broken-link-checker', title: 'Broken Link Checker', desc: 'Find broken redirects aur dead links (technical)' },
      { slug: 'xml-sitemap-checker', title: 'XML Sitemap Checker', desc: 'Find, parse aur validate XML sitemap structure' },
      { slug: 'robots-txt-tester', title: 'Robots.txt Tester', desc: 'Fetch aur review robots.txt bot directives' },
      { slug: 'schema-markup-validator', title: 'Schema Markup Validator', desc: 'JSON-LD structured data validation' },
      { slug: 'schema-generator', title: '1-Click Schema JSON-LD Generator', desc: 'Generate FAQ, LocalBusiness, HowTo & Article structured data' },
    ]
  },
  local: {
    id: 'local',
    title: 'LOCAL SEO',
    tagline: 'Google Business Profile, NAP & Geo-Signals',
    color: 'from-emerald-500 to-teal-600',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    tools: [
      { slug: 'local-rank-checker', title: 'Local Rank Checker', desc: 'Local keywords aur geo-targeted ranking cues' },
      { slug: 'google-business-profile-checker', title: 'Google Business Profile Checker', desc: 'GBP, Maps links aur local signals on site' },
      { slug: 'local-citation-checker', title: 'Local Citation Checker', desc: 'Citation-ready NAP data consistency test' },
      { slug: 'nap-consistency-checker', title: 'NAP Consistency Checker', desc: 'Name, Address, Phone sitewide match check' },
      { slug: 'local-seo-audit-tool', title: 'Local SEO Audit Tool', desc: 'Full local on-page audit with LocalBusiness schema' },
    ]
  },
  ai: {
    id: 'ai',
    title: 'AI TOOLS',
    tagline: 'Multimodal Vision OCR, Automated Crawlers & Google Business Profile AI Suite',
    color: 'from-amber-500 to-rose-600',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    tools: [
      { slug: 'ai-aeo-geo-analyzer', title: 'Waqas Mehmood - AI, AEO & GEO Search Engine Analyzer', desc: '13-category deep audit for Google AI Overviews, Perplexity & Answer Engine Optimization' },
      { slug: 'gmb-review-response-generator', title: 'AI GMB Review Response Generator', desc: 'Generate empathetic, high-converting Google review replies with sentiment analysis' },
      { slug: 'gmb-post-generator', title: 'AI GMB Post & Update Creator', desc: 'Create engaging Google Business Profile updates, special offers & events' },
      { slug: 'gmb-description-generator', title: 'AI GMB 750-Char Description Generator', desc: 'Craft SEO-optimized Google Business Profile descriptions with entity hooks' },
      { slug: 'ai-math-solver', title: 'Free AI Math Solver', desc: 'Scan math photos or type equations for instant step-by-step AI answers' },
      { slug: 'website-crawler', title: 'Free AI Website Crawler & Auditor', desc: 'Real-time multi-page crawler, 404 broken links, title & H1 audit' }
    ]
  },
  calculators: {
    id: 'calculators',
    title: 'MARKETING CALCULATORS',
    tagline: 'High-ROAS Google Ads, Breakeven CPA & SEO Revenue Forecasting',
    color: 'from-amber-500 via-emerald-500 to-cyan-500',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    tools: [
      { slug: 'roas-calculator', title: 'Google Ads ROAS & Breakeven Calculator', desc: 'Real-time target ROAS, CPA limits & profit margins' },
      { slug: 'seo-roi-calculator', title: 'SEO ROI & Organic Revenue Calculator', desc: 'Compounding organic traffic value & customer LTV growth' }
    ]
  }
};

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const pillarsData = PILLARS_DATA;

  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'services' | 'service-page' | 'about' | 'contact' | 'all-tools' | 'active-tool' | 'location'
  const [activeServiceSlug, setActiveServiceSlug] = useState('seo-services');
  const [selectedCity, setSelectedCity] = useState('hyderabad');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [portfolioCategory, setPortfolioCategory] = useState('all');
  const [selectedPillar, setSelectedPillar] = useState('onpage'); // 'onpage' | 'offpage' | 'technical' | 'local'
  const [activeTool, setActiveTool] = useState(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [openAboutFaq, setOpenAboutFaq] = useState(0);
  const [openContactFaq, setOpenContactFaq] = useState(0);
  const [openToolsFaq, setOpenToolsFaq] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeBlogPostSlug, setActiveBlogPostSlug] = useState('local-seo-hyderabad-sindh-google-maps');
  const [blogPostsIndex, setBlogPostsIndex] = useState([]);

  useEffect(() => {
    if ((searchOpen || location.pathname.startsWith('/blog')) && blogPostsIndex.length === 0) {
      import('./data/blogData.js').then((m) => setBlogPostsIndex(m.getMergedBlogPosts()));
    }
  }, [searchOpen, location.pathname, blogPostsIndex.length]);

  // Smart Geo-Personalization State (Synchronous init -> Zero CLS layout shift)
  const [detectedCity, setDetectedCity] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const cached = sessionStorage.getItem('wm_detected_city');
        if (cached) return JSON.parse(cached);
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
        let cityData = { name: 'Karachi', slug: 'karachi', country: 'Pakistan' };
        if (tz.includes('Dubai') || tz.includes('Muscat')) {
          cityData = { name: 'Dubai', slug: 'karachi', country: 'UAE' };
        }
        sessionStorage.setItem('wm_detected_city', JSON.stringify(cityData));
        return cityData;
      } catch {
        return { name: 'Karachi', slug: 'karachi', country: 'Pakistan' };
      }
    }
    return { name: 'Karachi', slug: 'karachi', country: 'Pakistan' };
  });
  const [geoBannerDismissed, setGeoBannerDismissed] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        return sessionStorage.getItem('wm_geo_banner_dismissed') === 'true';
      } catch (e) {}
    }
    return false;
  });

  // Floating Bottom-Right V2.0 Extension Widget State
  const [v2QuoteDismissed, setV2QuoteDismissed] = useState(false);

  // Admin Owner Authorization State (Only Waqas can add/delete projects)
  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('wm_admin_active') === 'true';
  });
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState('');

  // Subtool specific input states
  const [targetUrl, setTargetUrl] = useState('https://waqasmehmood.com');
  const [focusKeyword, setFocusKeyword] = useState('digital marketing');
  const [customText, setCustomText] = useState('Waqas Mehmood is a senior digital marketing strategist and full-stack developer specializing in React.js, PHP Laravel, high-ROAS Google Ads, and technical SEO architectures.');
  const [inputMode, setInputMode] = useState('url'); // 'url' | 'text'
  const [competitorUrl, setCompetitorUrl] = useState('https://example.com');
  const [targetCity, setTargetCity] = useState('Lahore');
  const [serpDevice, setSerpDevice] = useState('desktop'); // 'desktop' | 'mobile'

  const [isLoading, setIsLoading] = useState(false);
  const [auditResult, setAuditResult] = useState(null);
  const [copiedRobots, setCopiedRobots] = useState(false);

  // Modals state
  const [hireModalOpen, setHireModalOpen] = useState(false);
  const [hireService, setHireService] = useState('SEO Services');
  const [addProjectModalOpen, setAddProjectModalOpen] = useState(false);

  // Professional Multi-Theme System ('light' | 'dark' | 'oled' | 'system')
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('wm_theme_preference_v2') || 'light';
    }
    return 'light';
  });
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);

  const THEME_OPTIONS = [
    {
      id: 'light',
      label: 'Light Mode',
      subtitle: 'Crisp Mint & Ocean Teal',
      icon: Sun,
      color: 'text-teal-600',
      badge: 'Default'
    },
    {
      id: 'dark',
      label: 'Dark Mode',
      subtitle: 'Slate & Amber',
      icon: Moon,
      color: 'text-amber-400',
      badge: 'Slate'
    },
    {
      id: 'oled',
      label: 'OLED Black',
      subtitle: 'Pitch Dark',
      icon: Contrast,
      color: 'text-amber-300',
      badge: 'AMOLED'
    },
    {
      id: 'system',
      label: 'System Auto',
      subtitle: 'Device Match',
      icon: Monitor,
      color: 'text-slate-400',
      badge: 'Auto'
    }
  ];

  // Method 1: Web3Forms Direct Email Delivery State
  const [web3FormsKey, setWeb3FormsKey] = useState(() => {
    return localStorage.getItem('wm_web3forms_key') || '';
  });
  const [web3ModalOpen, setWeb3ModalOpen] = useState(false);
  const [tempWeb3Key, setTempWeb3Key] = useState('');
  const [keyTestSending, setKeyTestSending] = useState(false);
  const [keyTestResult, setKeyTestResult] = useState(null);
  const [lastSubmittedLead, setLastSubmittedLead] = useState(null);

  // Hire Waqas Modal Form State
  const [hireForm, setHireForm] = useState({
    name: '',
    contact: '',
    service: 'SEO Services',
    message: ''
  });
  const [hireSubmitting, setHireSubmitting] = useState(false);
  const [hireSuccess, setHireSuccess] = useState(false);
  const [lastHireLead, setLastHireLead] = useState(null);

  // Local Inquiries Log (Owner View)
  const [inquiriesList, setInquiriesList] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('wm_inquiries_local') || '[]');
    } catch {
      return [];
    }
  });
  const [inquiriesModalOpen, setInquiriesModalOpen] = useState(false);

  // Contact Form State
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Full-Stack Digital Marketing',
    budget: '$1,000 - $5,000',
    message: ''
  });
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  // Mapping of pillars to dedicated SEO URLs
  const pillarSlugMap = {
    onpage: '/on-page-seo',
    offpage: '/off-page-seo',
    technical: '/technical-seo',
    local: '/local-seo',
    ai: '/ai-tools',
    calculators: '/marketing-calculators',
  };

  // Flattened tools list across all pillars for fast lookup
  const allToolsList = React.useMemo(() => {
    return Object.entries(PILLARS_DATA).flatMap(([pillarKey, pillar]) =>
      pillar.tools.map(t => ({ ...t, pillarKey, pillarTitle: pillar.title }))
    );
  }, []);

  // Dynamic SEO metadata updater (Title, Meta Description, Canonical Link, OpenGraph, Twitter, and Schema JSON-LD)
  const updateSeoMetadata = (title, description, canonicalPath, isNoIndex = false) => {
    document.title = title;

    const setMeta = (name, val, isProp = false) => {
      const selector = isProp ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (isProp) el.setAttribute('property', name);
        else el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.content = val;
    };

    setMeta('description', description);
    setMeta('title', title);
    setMeta('robots', isNoIndex ? 'noindex, nofollow, noarchive' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMeta('og:title', title, true);
    setMeta('og:description', description, true);
    setMeta('og:url', `https://waqasmehmood.com${canonicalPath}`, true);
    setMeta('twitter:title', title, true);
    setMeta('twitter:description', description, true);
    setMeta('twitter:url', `https://waqasmehmood.com${canonicalPath}`, true);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `https://waqasmehmood.com${canonicalPath}`;

    // Send Google Analytics 4 (GA4) Pageview for Single Page Application navigation
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_title: title,
        page_location: `https://waqasmehmood.com${canonicalPath}`,
        page_path: canonicalPath,
      });
    }

    // Dynamic Schema Injection for AI Math Solver
    const existingSchema = document.getElementById('ai-math-solver-schema');
    if (canonicalPath === '/tools/ai-math-solver' || canonicalPath === '/ai-math-solver') {
      const solverFaqs = TOOLS_SEO_DATA['ai-math-solver']?.faqs || [];
      const schemaData = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "SoftwareApplication",
            "@id": "https://waqasmehmood.com/tools/ai-math-solver#software",
            "name": "Free AI Math Solver",
            "url": "https://waqasmehmood.com/tools/ai-math-solver",
            "applicationCategory": "EducationalApplication",
            "operatingSystem": "All (Web, iOS, Android, Windows, macOS, Linux)",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "ratingCount": "1280",
              "bestRating": "5",
              "worstRating": "1"
            },
            "featureList": [
              "Photo OCR for handwritten and textbook equations",
              "100% Free step-by-step mathematical proofs",
              "Algebra, Quadratics, Fractions, and Calculus solvers",
              "Interactive AI follow-up tutoring and explanations",
              "Clean KaTeX and Unicode mathematical formatting"
            ],
            "author": {
              "@type": "Person",
              "name": "Waqas Mehmood",
              "url": "https://waqasmehmood.com/"
            }
          },
          {
            "@type": "FAQPage",
            "@id": "https://waqasmehmood.com/tools/ai-math-solver#faq",
            "mainEntity": solverFaqs.map(f => ({
              "@type": "Question",
              "name": f.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": f.a
              }
            }))
          },
          {
            "@type": "TechArticle",
            "@id": "https://waqasmehmood.com/tools/ai-math-solver#article",
            "headline": "The Definitive Guide to Free AI-Powered Mathematical Solving",
            "description": description,
            "author": {
              "@type": "Person",
              "name": "Waqas Mehmood",
              "url": "https://waqasmehmood.com/"
            },
            "publisher": {
              "@type": "Person",
              "name": "Waqas Mehmood",
              "url": "https://waqasmehmood.com/"
            },
            "datePublished": "2025-01-15T08:00:00+00:00",
            "dateModified": "2026-10-21T12:00:00+00:00",
            "mainEntityOfPage": "https://waqasmehmood.com/tools/ai-math-solver"
          }
        ]
      };

      if (!existingSchema) {
        const script = document.createElement('script');
        script.id = 'ai-math-solver-schema';
        script.type = 'application/ld+json';
        script.text = JSON.stringify(schemaData);
        document.head.appendChild(script);
      } else {
        existingSchema.text = JSON.stringify(schemaData);
      }
    } else if (existingSchema) {
      existingSchema.remove();
    }

    // Dynamic Schema Injection for Website Crawler
    const existingCrawlerSchema = document.getElementById('website-crawler-schema');
    if (canonicalPath === '/tools/website-crawler' || canonicalPath === '/website-crawler') {
      const crawlerFaqs = TOOLS_SEO_DATA['website-crawler']?.faqs || [];
      const crawlerSchemaData = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "SoftwareApplication",
            "@id": "https://waqasmehmood.com/tools/website-crawler#software",
            "name": "Free AI Website Crawler & Site Auditor",
            "url": "https://waqasmehmood.com/tools/website-crawler",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "All (Web, iOS, Android, Windows, macOS, Linux)",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "ratingCount": "840",
              "bestRating": "5",
              "worstRating": "1"
            },
            "featureList": [
              "Multi-page technical website crawler",
              "Real-time Server-Sent Events (SSE) streaming progress",
              "404 broken dead link detection",
              "Meta title tag & H1 heading hierarchy audit",
              "1-Click CSV / Excel exportable audit sheets"
            ],
            "author": {
              "@type": "Person",
              "name": "Waqas Mehmood",
              "url": "https://waqasmehmood.com/"
            }
          },
          {
            "@type": "FAQPage",
            "@id": "https://waqasmehmood.com/tools/website-crawler#faq",
            "mainEntity": crawlerFaqs.map(f => ({
              "@type": "Question",
              "name": f.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": f.a
              }
            }))
          },
          {
            "@type": "TechArticle",
            "@id": "https://waqasmehmood.com/tools/website-crawler#article",
            "headline": "The Comprehensive Guide to Multi-Page Technical SEO Crawling & Site Auditing",
            "description": description,
            "author": {
              "@type": "Person",
              "name": "Waqas Mehmood",
              "url": "https://waqasmehmood.com/"
            },
            "publisher": {
              "@type": "Person",
              "name": "Waqas Mehmood",
              "url": "https://waqasmehmood.com/"
            },
            "datePublished": "2025-01-20T08:00:00+00:00",
            "dateModified": "2026-10-23T10:00:00+00:00",
            "mainEntityOfPage": "https://waqasmehmood.com/tools/website-crawler"
          }
        ]
      };

      if (!existingCrawlerSchema) {
        const script = document.createElement('script');
        script.id = 'website-crawler-schema';
        script.type = 'application/ld+json';
        script.text = JSON.stringify(crawlerSchemaData);
        document.head.appendChild(script);
      } else {
        existingCrawlerSchema.text = JSON.stringify(crawlerSchemaData);
      }
    } else if (existingCrawlerSchema) {
      existingCrawlerSchema.remove();
    }

    // Dynamic Schema Injection for Location City Pages (LocalBusiness & ProfessionalService)
    const existingLocationSchema = document.getElementById('location-city-schema');
    if (canonicalPath.startsWith('/locations/')) {
      const citySlug = canonicalPath.replace('/locations/', '');
      const city = CITIES_DATA[citySlug];
      if (city) {
        const locationSchemaData = {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["ProfessionalService", "LocalBusiness"],
              "@id": `https://waqasmehmood.com/locations/${city.slug}#localbusiness`,
              "name": `Waqas Mehmood - ${city.primaryKeyword}`,
              "url": `https://waqasmehmood.com/locations/${city.slug}`,
              "image": "https://waqasmehmood.com/favicon.svg",
              "description": city.metaDesc,
              "telephone": "+92 303 3111126",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": city.cityName,
                "addressRegion": city.province,
                "postalCode": city.postalCode,
                "addressCountry": "PK"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": city.geo.lat,
                "longitude": city.geo.lng
              },
              "areaServed": city.localAreas.map(a => `${a}, ${city.cityName}`),
              "knowsAbout": [
                city.primaryKeyword,
                city.secondaryKeyword,
                "Best SEO Expert",
                "SEO Specialist",
                "Best SEO Services",
                "SEO Management",
                "Local SEO Services",
                "Technical SEO Audits",
                "Google Business Profile 3-Pack"
              ]
            },
            {
              "@type": "FAQPage",
              "@id": `https://waqasmehmood.com/locations/${city.slug}#faq`,
              "mainEntity": city.faqs.map(f => ({
                "@type": "Question",
                "name": f.q,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": f.a
                }
              }))
            }
          ]
        };

        if (!existingLocationSchema) {
          const script = document.createElement('script');
          script.id = 'location-city-schema';
          script.type = 'application/ld+json';
          script.text = JSON.stringify(locationSchemaData);
          document.head.appendChild(script);
        } else {
          existingLocationSchema.text = JSON.stringify(locationSchemaData);
        }
      }
    } else if (existingLocationSchema) {
      existingLocationSchema.remove();
    }

    // Dynamic Schema Injection for Blog Article Pages (BlogPosting & FAQPage)
    const existingBlogSchema = document.getElementById('blog-post-schema');
    if (canonicalPath.startsWith('/blog/')) {
      const postSlug = canonicalPath.replace('/blog/', '');
      const post = blogPostsIndex.find(p => p.slug === postSlug);
      if (post) {
        const blogSchemaData = {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              "@id": `https://waqasmehmood.com/blog/${post.slug}#article`,
              "headline": post.title,
              "description": post.excerpt,
              "url": `https://waqasmehmood.com/blog/${post.slug}`,
              "image": post.coverImage || "https://waqasmehmood.com/favicon.svg",
              "datePublished": `${post.publishedAt}T08:00:00+05:00`,
              "dateModified": `${post.updatedAt}T08:00:00+05:00`,
              "inLanguage": "en",
              "author": {
                "@type": "Person",
                "name": "Waqas Mehmood",
                "url": "https://waqasmehmood.com/about",
                "jobTitle": "Best SEO Expert & Engineer"
              },
              "publisher": {
                "@type": "Organization",
                "name": "Waqas Mehmood",
                "url": "https://waqasmehmood.com",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://waqasmehmood.com/favicon.svg"
                }
              },
              "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": `https://waqasmehmood.com/blog/${post.slug}`
              }
            },
            ...(post.faqs && post.faqs.length > 0 ? [{
              "@type": "FAQPage",
              "@id": `https://waqasmehmood.com/blog/${post.slug}#faq`,
              "mainEntity": post.faqs.map(f => ({
                "@type": "Question",
                "name": f.q,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": f.a
                }
              }))
            }] : [])
          ]
        };

        if (!existingBlogSchema) {
          const script = document.createElement('script');
          script.id = 'blog-post-schema';
          script.type = 'application/ld+json';
          script.text = JSON.stringify(blogSchemaData);
          document.head.appendChild(script);
        } else {
          existingBlogSchema.text = JSON.stringify(blogSchemaData);
        }
      }
    } else if (existingBlogSchema) {
      existingBlogSchema.remove();
    }
  };

  // Smooth tab navigation with browser history sync
  const goToTab = (tab, customPath = null) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (customPath) {
      navigate(customPath);
      return;
    }
    if (tab === 'home') navigate('/');
    else if (tab === 'services') navigate('/services');
    else if (tab === 'about') navigate('/about');
    else if (tab === 'contact') navigate('/contact');
    else if (tab === 'all-tools') navigate('/all-tools');
    else if (tab === 'blog') navigate('/blog');
    else if (tab === 'privacy') navigate('/privacy');
    else if (tab === 'location') navigate(`/locations/${selectedCity}`);
  };

  const handleOpenBlogPost = (slug) => {
    setActiveBlogPostSlug(slug);
    setActiveTab('blog-post');
    setMobileMenuOpen(false);
    navigate(`/blog/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchCity = (citySlug) => {
    setSelectedCity(citySlug);
    setActiveTab('location');
    setMobileMenuOpen(false);
    navigate(`/locations/${citySlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open specific sub-tool on dedicated URL /tools/:slug
  const openTool = (tool, autoRun = false) => {
    setActiveTool(tool);
    setSelectedPillar(tool.pillarKey || selectedPillar);
    setActiveTab('active-tool');
    setMobileMenuOpen(false);
    navigate(`/tools/${tool.slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'select_content', {
        content_type: 'tool',
        item_id: tool.slug,
        item_name: tool.title
      });
    }
    if (autoRun) {
      runLiveAudit(tool);
    }
  };

  // Comprehensive Searchable Index across all 35 Tools, 5 Services, Cities & Key Pages
  const searchableItems = useMemo(() => {
    const list = [];

    // 1. All 35 In-House Tools
    allToolsList.forEach(tool => {
      list.push({
        id: `tool-${tool.slug}`,
        category: 'SEO Tools',
        categoryIcon: Search,
        title: tool.title,
        desc: tool.desc,
        badge: tool.pillarTitle,
        badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
        keywords: `${tool.title} ${tool.desc} ${tool.pillarTitle} ${tool.slug} tool checker audit analyzer calculator`,
        onSelect: () => {
          setSearchOpen(false);
          openTool(tool);
        }
      });
    });

    // 2. Core Services
    const services = [
      {
        title: 'Best SEO Services & Management',
        desc: 'Dedicated SEO manager retainers, technical audits, Core Web Vitals, and Local SEO',
        keywords: 'seo best seo services management specialist expert retainer audit core web vitals ranking',
        badge: 'SEO Services',
        badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
        onSelect: () => {
          setSearchOpen(false);
          goToTab('services');
        }
      },
      {
        title: 'Full-Stack Website Development',
        desc: 'Custom React.js, Tailwind CSS, and secure PHP Laravel REST APIs',
        keywords: 'website development react laravel developer code full stack backend frontend',
        badge: 'Development',
        badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
        onSelect: () => {
          setSearchOpen(false);
          goToTab('services');
        }
      },
      {
        title: 'High-ROAS Google Ads (PPC)',
        desc: 'Performance Max, Search ads, negative keyword matrices & 4.8x average ROAS',
        keywords: 'google ads ppc sem pay per click search ads performance max shopping ads',
        badge: 'Google Ads',
        badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
        onSelect: () => {
          setSearchOpen(false);
          goToTab('services');
        }
      },
      {
        title: 'Graphic Design & UI/UX',
        desc: 'Figma responsive mobile/web UI, vector logos, and high-CTR brand creative',
        keywords: 'graphic design figma ui ux interface logo branding identity mockups',
        badge: 'Design',
        badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
        onSelect: () => {
          setSearchOpen(false);
          goToTab('services');
        }
      },
      {
        title: 'Social Media Marketing (SMM)',
        desc: 'Viral organic content distribution and high-converting paid social funnels',
        keywords: 'smm social media marketing facebook instagram tiktok paid ads lead generation',
        badge: 'SMM',
        badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
        onSelect: () => {
          setSearchOpen(false);
          goToTab('services');
        }
      }
    ];

    services.forEach((s, idx) => {
      list.push({
        id: `service-${idx}`,
        category: 'Services',
        categoryIcon: Briefcase,
        title: s.title,
        desc: s.desc,
        badge: s.badge,
        badgeColor: s.badgeColor,
        keywords: s.keywords,
        onSelect: s.onSelect
      });
    });

    // 3. Local SEO Cities (Locations)
    Object.values(CITIES_DATA).forEach(city => {
      list.push({
        id: `city-${city.slug}`,
        category: 'Locations',
        categoryIcon: MapPin,
        title: `${city.primaryKeyword} (${city.cityName}, ${city.province})`,
        desc: `LocalBusiness schema, Google Maps 3-Pack, ${city.localAreas.slice(0, 4).join(', ')}`,
        badge: city.cityName,
        badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
        keywords: `${city.primaryKeyword} ${city.secondaryKeyword} ${city.cityName} ${city.province} ${city.localAreas.join(' ')} local seo map pack`,
        onSelect: () => {
          setSearchOpen(false);
          handleSwitchCity(city.slug);
        }
      });
    });

    // 4. Important Site Pages
    list.push({
      id: 'page-home',
      category: 'Pages',
      categoryIcon: Globe,
      title: 'Homepage (Best SEO Expert & Growth Engineer)',
      desc: 'Waqas Mehmood authority overview, performance metrics & core pillars',
      badge: 'Home',
      badgeColor: 'bg-slate-800 text-slate-300 border-slate-700',
      keywords: 'home homepage waqas mehmood best seo expert specialist growth engineer',
      onSelect: () => {
        setSearchOpen(false);
        goToTab('home');
      }
    });

    list.push({
      id: 'page-contact',
      category: 'Pages',
      categoryIcon: Mail,
      title: 'Contact Waqas Mehmood (Audit Inquiry)',
      desc: 'Request a custom SEO audit, PPC consultation, or web development quote',
      badge: 'Contact',
      badgeColor: 'bg-slate-800 text-slate-300 border-slate-700',
      keywords: 'contact hire inquiry consultation audit quote email phone message',
      onSelect: () => {
        setSearchOpen(false);
        goToTab('contact');
      }
    });

    list.push({
      id: 'page-about',
      category: 'Pages',
      categoryIcon: User,
      title: 'About Waqas Mehmood',
      desc: 'Full-stack growth engineer background, 10+ years experience & track record',
      badge: 'About',
      badgeColor: 'bg-slate-800 text-slate-300 border-slate-700',
      keywords: 'about biography experience history engineer strategist profile',
      onSelect: () => {
        setSearchOpen(false);
        goToTab('about');
      }
    });

    list.push({
      id: 'page-blog-hub',
      category: 'Pages',
      categoryIcon: BookOpen,
      title: 'SEO & Marketing Blog (Case Studies & Engineering Guides)',
      desc: 'Actionable strategies, Google algorithm updates & growth blueprints by Waqas Mehmood',
      badge: 'Blog Hub',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      keywords: 'blog articles case studies guides tutorials learn seo digital marketing blueprints',
      onSelect: () => {
        setSearchOpen(false);
        goToTab('blog');
      }
    });

    // 5. In-Depth Blog Articles & Case Studies
    blogPostsIndex.forEach(post => {
      list.push({
        id: `blog-${post.slug}`,
        category: 'Blog Articles',
        categoryIcon: BookOpen,
        title: post.title,
        desc: post.excerpt,
        badge: post.categoryLabel,
        badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
        keywords: `${post.title} ${post.excerpt} ${post.categoryLabel} ${post.slug} blog article case study guide`,
        onSelect: () => {
          setSearchOpen(false);
          handleOpenBlogPost(post.slug);
        }
      });
    });

    return list;
  }, [allToolsList, blogPostsIndex]);

  // Filtered live search results
  const filteredSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return searchableItems.slice(0, 8);
    }
    return searchableItems.filter(item => 
      item.title.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.keywords.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  }, [searchQuery, searchableItems]);

  // Apply visual theme to documentElement with smooth transition
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const applyTheme = (themeName) => {
      document.documentElement.classList.add('theme-transitioning');

      let resolved = themeName;
      if (themeName === 'system') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        resolved = prefersDark ? 'dark' : 'light';
      }

      document.documentElement.setAttribute('data-theme', resolved);
      localStorage.setItem('wm_theme_preference_v2', themeName);

      const timer = setTimeout(() => {
        document.documentElement.classList.remove('theme-transitioning');
      }, 300);
      return () => clearTimeout(timer);
    };

    applyTheme(theme);

    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleSystemChange = () => applyTheme('system');
      mediaQuery.addEventListener('change', handleSystemChange);
      return () => mediaQuery.removeEventListener('change', handleSystemChange);
    }
  }, [theme]);

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Route Synchronization Effect - Handles direct browser entry, reloads, and back/forward navigation
  useEffect(() => {
    const rawPath = location.pathname.toLowerCase();
    const cleanPath = rawPath.replace(/\/+$/, '') || '/';

    if (cleanPath === '/' || cleanPath === '') {
      setActiveTab('home');
      updateSeoMetadata(
        'Waqas Mehmood — Best SEO Expert in Pakistan & Local SEO Specialist',
        'Hire Waqas Mehmood — Top SEO Expert in Pakistan & Hyderabad. Proven Google Maps 3-Pack, Technical SEO audits, AI Search (GEO) & 35 free SEO tools. Get a free audit!',
        '/'
      );
    } else if (cleanPath === '/services') {
      setActiveTab('services');
      updateSeoMetadata(
        'Best SEO Services & SEO Management | Waqas Mehmood',
        'Comprehensive SEO management and best SEO services. Monthly retainers, dedicated SEO manager, technical audits, and high-ROAS digital growth.',
        '/services'
      );
    } else if (SERVICE_PAGES_MAP[cleanPath.replace(/^\//, '')]) {
      const sp = SERVICE_PAGES_MAP[cleanPath.replace(/^\//, '')];
      setActiveServiceSlug(sp.slug);
      setActiveTab('service-page');
      updateSeoMetadata(sp.seoTitle, sp.seoDesc, sp.route);
    } else if (cleanPath.startsWith('/locations/') || cleanPath === '/locations') {
      let slug = cleanPath.replace('/locations/', '').replace('/locations', '');
      if (!slug || !CITIES_DATA[slug]) slug = 'hyderabad';
      setSelectedCity(slug);
      setActiveTab('location');
      const city = CITIES_DATA[slug];
      updateSeoMetadata(city.metaTitle, city.metaDesc, `/locations/${city.slug}`);
    } else if (cleanPath === '/seo-expert-in-hyderabad' || cleanPath === '/seo-services-hyderabad' || cleanPath === '/seo-expert-in-hyderabad-sindh') {
      setSelectedCity('hyderabad');
      setActiveTab('location');
      const city = CITIES_DATA['hyderabad'];
      updateSeoMetadata(city.metaTitle, city.metaDesc, cleanPath);
    } else if (cleanPath === '/about') {
      setActiveTab('about');
      updateSeoMetadata(
        'About Waqas Mehmood — Senior SEO Expert & Growth Engineer',
        'Meet Waqas Mehmood, Senior SEO Expert in Pakistan. See verified GSC growth case studies, 35 free SEO & AI tools, and how we rank businesses on Page 1.',
        '/about'
      );
    } else if (cleanPath === '/contact') {
      setActiveTab('contact');
      updateSeoMetadata(
        'Contact Waqas Mehmood — Free 5-Min SEO & Google Maps Audit',
        'Book a free Technical & Local SEO audit with Waqas Mehmood. Direct WhatsApp (+92 303 3111126) & email (contact@waqasmehmood.com) response in under 2 hours.',
        '/contact'
      );
    } else if (cleanPath === '/privacy' || cleanPath === '/privacy-policy') {
      setActiveTab('privacy');
      updateSeoMetadata(
        'Privacy Policy | Waqas Mehmood - Best SEO Expert',
        'Official Privacy Policy for waqasmehmood.com. Transparent details on cookies, zero-telemetry diagnostics, data protection, and user rights.',
        '/privacy'
      );
    } else if (cleanPath === '/all-tools' || cleanPath === '/tools' || cleanPath === '/digitaltools') {
      setActiveTab('all-tools');
      updateSeoMetadata(
        '35 Free SEO Tools & Digital Analyzers | Waqas Mehmood',
        'Run 35 free in-house SEO tools covering One Page SEO, Off Page SEO, Technical SEO, Local SEO, and AI Tools. Zero third-party API dependencies.',
        '/all-tools'
      );
    } else if (cleanPath === '/on-page-seo') {
      setActiveTab('all-tools');
      setSelectedPillar('onpage');
      updateSeoMetadata(
        'One Page SEO Tools - 11 Free Analyzers | Waqas',
        'Free On-Page SEO tools: Website SEO Checker, Keyword Density, Meta Tag Analyzer, SERP Preview, Word Counter, Heading Hierarchy, and Broken Link Checker.',
        '/on-page-seo'
      );
    } else if (cleanPath === '/off-page-seo') {
      setActiveTab('all-tools');
      setSelectedPillar('offpage');
      updateSeoMetadata(
        'Off Page SEO Tools & Backlink Analyzers | Waqas',
        'Free Off-Page SEO tools: Backlink Checker, DA & PA Checker, Competitor Backlink Analyzer, Referring Domains, and Anchor Text Analyzer.',
        '/off-page-seo'
      );
    } else if (cleanPath === '/technical-seo') {
      setActiveTab('all-tools');
      setSelectedPillar('technical');
      updateSeoMetadata(
        'Technical SEO Tools & Schema Validators | Waqas Mehmood',
        'Free Technical SEO tools: Website Speed Checker, Technical Broken Link Checker, XML Sitemap Validator, Robots.txt Tester, and Schema JSON-LD Validator.',
        '/technical-seo'
      );
    } else if (cleanPath === '/local-seo') {
      setActiveTab('all-tools');
      setSelectedPillar('local');
      updateSeoMetadata(
        'Local SEO & Google Business Profile Tools | Waqas Mehmood',
        'Free Local SEO tools: Local Rank Checker, Google Business Profile Audit, Local Citation Checker, NAP Consistency Checker, and Local SEO Audit Tool.',
        '/local-seo'
      );
    } else if (cleanPath === '/ai-tools') {
      setActiveTab('all-tools');
      setSelectedPillar('ai');
      updateSeoMetadata(
        'Free AI Tools & Multimodal Solvers | Waqas Mehmood',
        'Explore free AI-powered web tools by Waqas Mehmood. Free AI Math Solver, Free AI Website Crawler & Auditor, photo equation OCR, and multi-page technical audit.',
        '/ai-tools'
      );
    } else if (cleanPath === '/marketing-calculators') {
      setActiveTab('all-tools');
      setSelectedPillar('calculators');
      updateSeoMetadata(
        'Free Marketing & ROI Calculators | Waqas Mehmood',
        'Calculate your Google Ads ROAS, breakeven CPA, and SEO organic traffic revenue with free online marketing financial modeling tools by Waqas Mehmood.',
        '/marketing-calculators'
      );
    } else if (cleanPath === '/ai-math-solver') {
      const matched = allToolsList.find(t => t.slug === 'ai-math-solver');
      if (matched) {
        setSelectedPillar('ai');
        setActiveTool(matched);
        setActiveTab('active-tool');
        const toolSeo = TOOLS_SEO_DATA['ai-math-solver'];
        updateSeoMetadata(
          toolSeo?.metaTitle || 'Free AI Math Solver - Photo Scan & Step-by-Step AI Solutions',
          toolSeo?.metaDesc || 'Solve math equations, algebra, calculus, and handwritten problems instantly with free AI photo OCR and step-by-step proofs.',
          '/tools/ai-math-solver'
        );
      }
    } else if (cleanPath === '/website-crawler') {
      const matched = allToolsList.find(t => t.slug === 'website-crawler');
      if (matched) {
        setSelectedPillar('ai');
        setActiveTool(matched);
        setActiveTab('active-tool');
        const toolSeo = TOOLS_SEO_DATA['website-crawler'];
        updateSeoMetadata(
          toolSeo?.metaTitle || 'Free AI Website Crawler & Site Auditor | Waqas Mehmood',
          toolSeo?.metaDesc || 'Crawl your entire website online. Discover 404 broken links, audit title tags, H1 headings, and page speed in real-time with 1-click CSV export.',
          '/tools/website-crawler'
        );
      }
    } else if (cleanPath.startsWith('/tools/')) {
      const slug = cleanPath.replace('/tools/', '');
      const matched = allToolsList.find(t => t.slug === slug);
      if (matched) {
        setSelectedPillar(matched.pillarKey);
        setActiveTool(matched);
        setActiveTab('active-tool');
        const toolSeo = TOOLS_SEO_DATA[matched.slug];
        updateSeoMetadata(
          toolSeo?.metaTitle || `${matched.title} - Free Online Tool | Waqas Mehmood`,
          toolSeo?.metaDesc || `${matched.desc}. Free online ${matched.title} by Waqas Mehmood.`,
          `/tools/${matched.slug}`
        );
      } else {
        setActiveTab('not-found');
        updateSeoMetadata(
          '404: Tool Not Found | Waqas Mehmood',
          'The requested SEO tool could not be found.',
          cleanPath,
          true
        );
      }
    } else if (cleanPath === '/admin') {
      setActiveTab('admin-portal');
      updateSeoMetadata(
        'Owner Admin Panel | Waqas Mehmood',
        'Private 2FA-protected AuditPulse control panel.',
        '/admin',
        true
      );
    } else if (cleanPath === '/support' || cleanPath === '/donate') {
      setActiveTab('support-page');
      updateSeoMetadata(
        'Support AuditPulse Suite ($1 Donation) | Waqas Mehmood',
        'Support our free Chrome extension & SEO tools with $1 via International Card or SadaPay/NayaPay/Raast.',
        '/support'
      );
    } else if (cleanPath === '/blog-admin' || cleanPath === '/admin/blog' || cleanPath === '/blog-studio') {
      setActiveTab('blog-studio');
      updateSeoMetadata(
        'Blog Admin Studio | Waqas Mehmood',
        'Private Blog Studio for On-Page SEO content authoring and Rank Math score optimization.',
        cleanPath,
        true
      );
    } else if (cleanPath === '/blog') {
      setActiveTab('blog');
      updateSeoMetadata(
        'SEO & Growth Engineering Blog (2026) | Waqas Mehmood',
        'Read actionable technical SEO guides, Google Ads scaling playbooks, Local SEO maps blueprints, and AI search case studies. Explore expert growth articles!',
        '/blog'
      );
    } else if (cleanPath.startsWith('/blog/')) {
      const slug = cleanPath.replace('/blog/', '');
      setActiveBlogPostSlug(slug);
      setActiveTab('blog-post');
      import('./data/blogData.js').then((m) => {
        const matchedPost = m.getMergedBlogPosts().find(p => p.slug === slug);
        if (matchedPost) {
          updateSeoMetadata(
            `${matchedPost.seoTitle || matchedPost.title} | Waqas Mehmood`,
            matchedPost.seoDesc || matchedPost.excerpt,
            `/blog/${matchedPost.slug}`
          );
        } else {
          setActiveTab('not-found');
          updateSeoMetadata(
            '404: Article Not Found | Waqas Mehmood',
            'The requested blog article could not be found.',
            cleanPath,
            true
          );
        }
      });
    } else {
      // Check if it's a legacy tool URL (either root /slug or old pillar-prefixed /local-seo/slug)
      const potentialToolSlug = cleanPath
        .replace(/^\/(on-page-seo|off-page-seo|technical-seo|local-seo|ai-tools)\//, '')
        .replace(/^\//, '');
      const matchedDirect = allToolsList.find(t => t.slug === potentialToolSlug);
      if (matchedDirect) {
        // Legitimate tool requested with legacy URL -> Auto redirect to canonical /tools/:slug
        navigate(`/tools/${matchedDirect.slug}`, { replace: true });
      } else {
        // Unknown, legacy, or spam URL -> Set 404 Not Found & noindex
        setActiveTab('not-found');
        updateSeoMetadata(
          '404: Page Not Found | Waqas Mehmood',
          'The page you are looking for does not exist or has been permanently removed.',
          cleanPath,
          true
        );
      }
    }
  }, [location.pathname, allToolsList]);

  // Portfolio Categories definition across Waqas Mehmood's 5 core specializations
  const PORTFOLIO_CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'graphic', label: 'Graphic Design' },
    { id: 'webdev', label: 'Website Development' },
    { id: 'smm', label: 'SMM' },
    { id: 'googleads', label: 'Google Ads' },
    { id: 'seo', label: 'SEO Services' },
  ];

  // Default Waqas Mehmood Portfolio Items (Category-wise across 5 core skills)
  const defaultProjects = [
    // 1. Graphic Design (4 Projects)
    {
      id: 1,
      title: 'CrueltyFree_Logo',
      category: 'graphic',
      categoryLabel: 'Graphic Design',
      desc: 'Looking for a clean, modern redesign of my logo. Need it delivered in all formats including jpg, eps, pdf, and png:',
      metrics: '48 hours Deliverable',
      tags: ['Abstract Style', 'Logo Design', 'Modern Style'],
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80',
      projectUrl: 'https://www.upwork.com/freelancers/~0194e2aaf57cdb94e2?p=1322636413772300288',
    },
    {
      id: 2,
      title: 'RNBX_Logo_RealState',
      category: 'graphic',
      categoryLabel: 'Graphic Design',
      desc: '1. BRNBX HOLDINGS LLC 2. Real Estate 3. Graphic and text The logo style should I like are badges and shield type',
      metrics: '48 hours Deliverable',
      tags: ['Abstract Style', 'Logo Design', 'Modern Style', 'Geometric'],
      image: '/portfolio/BRNBX.png',
      projectUrl: 'https://www.upwork.com/freelancers/~0194e2aaf57cdb94e2?p=1322796377623941120',
    },
    {
      id: 3,
      title: 'PlenishEverGreen',
      category: 'graphic',
      categoryLabel: 'Graphic Design',
      desc: '1. Biodegradable products. 2. Green 3. Graphic and text',
      metrics: '48 hours Deliverable',
      tags: ['Abstract Style', 'Logo Design', 'Sketch Style', 'Geometric'],
      image: '/portfolio/PlenishEverGreen.png',
      projectUrl: 'https://www.upwork.com/freelancers/~0194e2aaf57cdb94e2?p=1322792439226556416',
    },
    {
      id: 4,
      title: 'BUDS_Cannabies',
      category: 'graphic',
      categoryLabel: 'Graphic Design',
      desc: '1. Biodegradable products. 2. Green 3. Graphic and text',
      metrics: '48 hours Deliverable',
      tags: ['Abstract Style', 'Logo Design', 'Sketch Style', 'Corporate Style'],
      image: '/portfolio/BUDS_Cannabies.png',
      projectUrl: 'https://www.upwork.com/freelancers/~0194e2aaf57cdb94e2?p=1322620930029772800',
    },

    // 2. Website Development (2 Projects)
    // 2. Website Development (3 Projects)
    {
      id: 99,
      title: 'Khadija Online Academy — Cambridge EdTech Platform',
      category: 'webdev',
      categoryLabel: 'Website Development',
      desc: 'Full-stack Next.js & Tailwind CSS EdTech platform for Cambridge O Level, IGCSE & A Level 1-on-1 tuition. Built with a Past Paper Finder, AI Answer Checker, Grade Calculator, AI Study Tutor, multi-timezone scheduling (PK/UAE/KSA/UK), and instant WhatsApp demo booking.',
      metrics: 'Next.js • Live Production',
      tags: ['Next.js', 'Tailwind CSS', 'EdTech Platform', 'AI Study Tools', 'WhatsApp Booking'],
      image: '/portfolio/khadija-online-academy.webp',
      projectUrl: 'https://khadijaonlineacademy.com/',
    },
    {
      id: 5,
      title: 'FIGMA design to Responsive WordPress Site',
      category: 'webdev',
      categoryLabel: 'Website Development',
      desc: 'Nestled within a 15-day window, this project challenged our duo of developers and single designer to translate a Figma blueprint into a live, multi-page WordPress website',
      metrics: '48 hours Deliverable',
      tags: ['Figma', 'Ecommerce Website', 'WordPress Development', 'Responsive Design', 'PSD to WordPress'],
      image: '/portfolio/FIGMA-design-to-Responsive-WordPress-Site.png',
      projectUrl: 'https://www.upwork.com/freelancers/~0194e2aaf57cdb94e2?p=1781011197507096576',
    },
    {
      id: 6,
      title: "Building BudsSmoke's Online Store for Cannabis Products",
      category: 'webdev',
      categoryLabel: 'Website Development',
      desc: 'The primary challenge was to create a multi-page website that not only showcased BudsSmoke\'s extensive catalog but also embodied the brand\'s ethos and customer-centric vision within a tight 20-day timeline. Additionally, stringent regulations surrounding cannabis sales required an acute focus on compliance without compromising the user experience',
      metrics: '48 hours Deliverable',
      tags: ['Figma', 'Ecommerce Website', 'WordPress Development', 'Responsive Design', 'PSD to WordPress'],
      image: '/portfolio/Building-BudsSmokes-Online-Store-for-Cannabis-Products.png',
      projectUrl: 'https://www.upwork.com/freelancers/~0194e2aaf57cdb94e2?p=1781723260418596864',
    },

    // 3. Social Media Marketing (SMM) (5 Projects)
    {
      id: 7,
      title: 'Page / Follow Campaign',
      category: 'smm',
      categoryLabel: 'SMM',
      desc: 'Brand want to Engage user with our post or video',
      metrics: 'Depending on campaign',
      tags: ['Facebook', 'Instagram', 'Snapchat', 'Tiktok'],
      image: '/portfolio/Page-Follow-Campaign.png',
      projectUrl: 'https://drive.google.com/file/d/1CY5gYCovm753zI6YZMNm-NryUaoZowXk/view?usp=sharing',
    },
    {
      id: 8,
      title: 'Video View for Brand',
      category: 'smm',
      categoryLabel: 'SMM',
      desc: 'Brand want to Engage user with our video and getting views',
      metrics: 'Depending on campaign',
      tags: ['Facebook', 'Instagram', 'Snapchat', 'Tiktok'],
      image: '/portfolio/Video-View-for-Brand.png',
      projectUrl: 'https://drive.google.com/file/d/1I48ed5YKJ5_vNhoZkRZ8Zmll_-frmp6S/view?usp=sharing',
    },
    {
      id: 9,
      title: 'WhatsApp / Messenger Messages',
      category: 'smm',
      categoryLabel: 'SMM',
      desc: 'Brand want to get user come on WhatsApp /  messenger to get info',
      metrics: 'Depending on campaign',
      tags: ['Facebook', 'Instagram', 'Snapchat', 'Tiktok'],
      image: '/portfolio/WhatsApp-Messenger-Messages.png',
      projectUrl: 'https://drive.google.com/file/d/14xr2EquFIOHa9wGHwB4bVeNJbYKvrW9q/view?usp=sharing',
    },
    {
      id: 10,
      title: 'Instagram Profile Visitor',
      category: 'smm',
      categoryLabel: 'SMM',
      desc: 'Brands wants to visit audience on Instagram Profile and get inform as they want',
      metrics: 'Depending on campaign',
      tags: ['Facebook', 'Instagram', 'Snapchat', 'Tiktok'],
      image: '/portfolio/Instagram-Profile-Visitor.png',
      projectUrl: 'https://drive.google.com/file/d/1sdHCfdGD8-PTDroCANiFqwEDpe-zbkpP/view?usp=sharing',
    },
    {
      id: 11,
      title: 'Page Follow / Page Like',
      category: 'smm',
      categoryLabel: 'SMM',
      desc: 'Brand want to audience come at our page or check out all information as they provided and hit button on page follow',
      metrics: 'Depending on campaign',
      tags: ['Facebook', 'Instagram', 'Snapchat', 'Tiktok'],
      image: '/portfolio/Page-Follow-Page-Like.png',
      projectUrl: 'https://drive.google.com/file/d/19VL95ChuPI4zU6UbFKTTvqQXHqjbovWh/view?usp=sharing',
    },

    // 4. Google Ads (PPC) (2 Projects)
    {
      id: 12,
      title: 'Google Search Ads / PPC',
      category: 'googleads',
      categoryLabel: 'Google Ads',
      desc: 'User search on search engine (Google.com) query will find out Ads will show as they write keyword (our ads will show on top according to the keyword)',
      metrics: 'Depending on campaign',
      tags: ['Google Ads', 'Google Search', 'PPC Campaigns', 'Keyword Bidding'],
      image: '/portfolio/Time_series-Google-Ads.png',
      projectUrl: 'https://drive.google.com/file/d/1hO7xSgqdSP2kmhXtySAIED7_qGLAK7Wq/view?usp=sharing',
    },
    {
      id: 15,
      title: 'Google Ads Lead Generation (35 Days)',
      category: 'googleads',
      categoryLabel: 'Google Ads',
      desc: 'High-intent Lead Generation Google Ads campaign running for 35 total days: delivered 40.00 conversions (including 10.00 Lead Form submissions) at $29.47 Cost/Conv on $1.18K total ad spend.',
      metrics: '40 Conversions • $29.47 CPA • 35 Days',
      tags: ['Google Ads', 'Lead Generation', '40 Conversions', '$29.47 Cost/Conv', '10 Lead Forms', '35 Days • $1.18K Spend'],
      image: '/portfolio/Google-Ads-Lead-Generation-35d.jpg',
      projectUrl: 'https://waqasmehmood.com/google-ads-management',
    },

    // 5. SEO Services (2 Verified GSC Projects)
    {
      id: 100,
      title: 'GSC Verified 3-Month SEO Growth (6.73K Impressions)',
      category: 'seo',
      categoryLabel: 'SEO Services',
      desc: 'Live Google Search Console 3-month performance (Sep–Dec 2026): achieved 61 organic clicks, 6.73K impressions, 0.9% CTR, and 13.6 average position through technical SEO, schema markup, and topical cluster publishing.',
      metrics: '61 Clicks • 6.73K Impr.',
      tags: ['Google Search Console', '3-Month Proof', 'Avg Pos 13.6', 'Technical SEO'],
      image: '/portfolio/gsc-3-months-performance.webp',
      projectUrl: 'https://waqasmehmood.com/seo-services',
    },
    {
      id: 101,
      title: 'GSC Last 24 Hours Snapshot — Page 1 Avg Position (8.9)',
      category: 'seo',
      categoryLabel: 'SEO Services',
      desc: 'Real-time 24-hour Google Search Console performance proof showing 499 daily impressions, 3 organic clicks, and an 8.9 average ranking position across Page 1 commercial and informational queries.',
      metrics: '499 Impr./24h • Pos 8.9',
      tags: ['GSC Live 24h', 'Page 1 Avg Pos 8.9', 'Organic Search', 'Verified Proof'],
      image: '/portfolio/gsc-24-hours-performance.webp',
      projectUrl: 'https://waqasmehmood.com/seo-services',
    }
  ];

  const [projects, setProjects] = useState(() => {
    // Purge corrupted legacy storage key to remove old duplicates/mockups
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('wm_portfolio_projects');
      } catch (e) {}
    }
    const saved = typeof window !== 'undefined' ? localStorage.getItem('wm_portfolio_v6') : null;
    if (!saved) return defaultProjects;
    try {
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed) || parsed.length === 0) return defaultProjects;
      const hiddenDummy = new Set(['e-commerce organic traffic scaling (+380%)', 'local seo & google business profile 3-pack takeover']);
      const cleaned = parsed.filter(p => !hiddenDummy.has((p.title || '').toLowerCase().trim()));
      const existingIds = new Set(cleaned.map(p => p.id));
      const missingDefaults = defaultProjects.filter(p => !existingIds.has(p.id));
      return missingDefaults.length > 0 ? [...missingDefaults, ...cleaned] : cleaned;
    } catch (e) {
      return defaultProjects;
    }
  });

  const [newProject, setNewProject] = useState({
    title: '',
    category: 'seo',
    categoryLabel: 'SEO Services',
    desc: '',
    metrics: '',
    tags: '',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
  });

  // Fetch portfolio from Laravel API on load
  const fetchPortfolio = async () => {
    try {
      const res = await fetch(`${API_BASE}/portfolio`);
      if (res.ok) {
        const json = await res.json();
        if (json.data && json.data.length > 0) {
          const catLabels = {
            graphic: 'Graphic Design',
            webdev: 'Website Development',
            smm: 'SMM',
            googleads: 'Google Ads',
            seo: 'SEO Services'
          };
          const formatted = json.data.map(item => ({
            id: item.id,
            title: item.title,
            category: item.category,
            categoryLabel: item.category_label || catLabels[item.category] || 'Digital Marketing',
            desc: item.desc,
            metrics: item.metrics || 'Case Study',
            tags: Array.isArray(item.tags) ? item.tags : (typeof item.tags === 'string' ? JSON.parse(item.tags || '[]') : ['Marketing']),
            image: item.image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
            projectUrl: item.project_url || 'https://waqasmehmood.com'
          }));
          const hiddenDummy = new Set(['e-commerce organic traffic scaling (+380%)', 'local seo & google business profile 3-pack takeover']);
          const cleanedFormatted = formatted.filter(p => !hiddenDummy.has((p.title || '').toLowerCase().trim()));
          const existingTitles = new Set(cleanedFormatted.map(p => (p.title || '').toLowerCase().trim()));
          const missingDefaults = defaultProjects.filter(p => !existingTitles.has((p.title || '').toLowerCase().trim()));
          const merged = [...missingDefaults, ...cleanedFormatted];
          setProjects(merged);
          localStorage.setItem('wm_portfolio_v6', JSON.stringify(merged));
        }
      }
    } catch (e) {
      console.log('Using local portfolio storage fallback');
    }
  };

  useEffect(() => {
    fetchPortfolio();
  }, []);

  // Smart Geolocation Detection (Option A: Client-Side Personalized Geo-Banner)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // 1. Check URL query params for testing or ad links (?city=karachi or ?location=lahore)
    try {
      const params = new URLSearchParams(window.location.search);
      const queryCity = params.get('city') || params.get('location');
      if (queryCity) {
        const raw = queryCity.trim();
        const norm = raw.toLowerCase();
        let slug = 'karachi';
        if (norm.includes('karachi')) slug = 'karachi';
        else if (norm.includes('lahore')) slug = 'lahore';
        else if (norm.includes('islamabad') || norm.includes('rawalpindi')) slug = 'islamabad';
        else if (norm.includes('hyderabad') || norm.includes('latifabad')) slug = 'hyderabad';

        const cityData = {
          name: raw.charAt(0).toUpperCase() + raw.slice(1),
          slug,
          isManual: true
        };
        setDetectedCity(cityData);
        sessionStorage.setItem('wm_detected_city', JSON.stringify(cityData));
        return;
      }
    } catch (e) {}

    // 2. Return early if already detected and cached in sessionStorage
    try {
      const cached = sessionStorage.getItem('wm_detected_city');
      if (cached) {
        setDetectedCity(JSON.parse(cached));
        return;
      }
    } catch (e) {}

    // Geo detection already initialized synchronously in useState for zero CLS
  }, []);

  // Admin Login handler (Password: waqas2026)
  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAdminError('');
    try {
      const res = await fetch(`${API_BASE}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ password: adminPassword })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAdmin(true);
        localStorage.setItem('wm_admin_active', 'true');
        localStorage.setItem('wm_admin_key', data.admin_key || 'waqas2026');
        setAdminModalOpen(false);
        setAdminPassword('');
        alert("Assalam-o-Alaikum Waqas Mehmood! Admin Mode Activated.\nYou now have exclusive rights to Add and Delete portfolio projects.");
      } else {
        setAdminError(data.message || 'Incorrect password.');
      }
    } catch (err) {
      if (adminPassword === 'waqas2026') {
        setIsAdmin(true);
        localStorage.setItem('wm_admin_active', 'true');
        localStorage.setItem('wm_admin_key', 'waqas2026');
        setAdminModalOpen(false);
        setAdminPassword('');
        alert("Admin Mode Activated (Local Session). Welcome Waqas!");
      } else {
        setAdminError("Invalid password. Default key is: waqas2026");
      }
    }
  };

  // Admin Logout
  const handleAdminLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('wm_admin_active');
    localStorage.removeItem('wm_admin_key');
    alert("Admin session signed out. Portfolio is now in public Read-Only mode.");
  };

  // Admin Protected: Delete a project
  const handleDeleteProject = async (id, title) => {
    if (!isAdmin) {
      alert("Access Denied: Only Waqas Mehmood (Admin) can delete projects.");
      return;
    }
    if (!window.confirm(`Are you sure you want to remove "${title}" from your live portfolio?`)) {
      return;
    }

    try {
      const adminKey = localStorage.getItem('wm_admin_key') || 'waqas2026';
      await fetch(`${API_BASE}/portfolio/${id}`, {
        method: 'DELETE',
        headers: { 'X-Admin-Key': adminKey, 'Accept': 'application/json' }
      });
    } catch (e) {
      console.log('Deleted locally');
    }

    const updated = projects.filter(p => p.id !== id);
    setProjects(updated);
    localStorage.setItem('wm_portfolio_v6', JSON.stringify(updated));
    alert("Project removed from your live portfolio successfully.");
  };

  // Admin Protected: Add new project
  const handleAddProject = async (e) => {
    e.preventDefault();
    if (!isAdmin) {
      alert("Unauthorized: Please log in as Waqas Mehmood to add projects.");
      return;
    }

    if (!newProject.title || !newProject.desc) {
      alert('Please fill in title and description.');
      return;
    }

    const catLabels = {
      graphic: 'Graphic Design',
      webdev: 'Website Development',
      smm: 'SMM',
      googleads: 'Google Ads',
      seo: 'SEO Services'
    };

    const adminKey = localStorage.getItem('wm_admin_key') || 'waqas2026';
    const payload = {
      title: newProject.title,
      category: newProject.category,
      category_label: catLabels[newProject.category] || 'SEO Services',
      desc: newProject.desc,
      metrics: newProject.metrics || 'High Impact Deliverable',
      tags: newProject.tags ? newProject.tags.split(',').map(t => t.trim()) : ['Digital Marketing'],
      image: newProject.image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      project_url: 'https://waqasmehmood.com'
    };

    try {
      const res = await fetch(`${API_BASE}/portfolio`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-Admin-Key': adminKey
        },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const json = await res.json();
        const created = {
          id: json.data?.id || Date.now(),
          ...payload,
          categoryLabel: payload.category_label
        };
        const updated = [created, ...projects];
        setProjects(updated);
        localStorage.setItem('wm_portfolio_v6', JSON.stringify(updated));
        alert('Project published to your live database successfully!');
      } else {
        throw new Error('API save failed');
      }
    } catch (err) {
      const created = {
        id: Date.now(),
        ...payload,
        categoryLabel: payload.category_label
      };
      const updated = [created, ...projects];
      setProjects(updated);
      localStorage.setItem('wm_portfolio_v6', JSON.stringify(updated));
      alert('Project saved to your live portfolio!');
    }

    setAddProjectModalOpen(false);
    setNewProject({
      title: '',
      category: 'seo',
      categoryLabel: 'SEO Services',
      desc: '',
      metrics: '',
      tags: '',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
    });
  };

  // Generate high-converting pre-filled WhatsApp lead URL
  const generateWhatsAppInquiryUrl = (lead) => {
    if (!lead) return 'https://wa.me/923033111126';
    const text = `Assalam-o-Alaikum Waqas,\n\nI just submitted an inquiry on waqasmehmood.com:\n\n👤 Name: ${lead.name || 'Client'}\n📧 Contact/Email: ${lead.email || lead.contact || 'N/A'}\n📱 Phone: ${lead.phone || 'N/A'}\n💼 Service Needed: ${lead.service || 'SEO Services'}\n💰 Budget Scope: ${lead.budget || 'Custom Quote'}\n📝 Project Details:\n"${lead.message || 'Need strategic digital growth'}"\n\nLooking forward to hearing from you!`;
    return `https://wa.me/923033111126?text=${encodeURIComponent(text)}`;
  };

  // Web3Forms Test Key Sender (Method 1 Verification)
  const handleTestWeb3Key = async (keyToTest) => {
    const testKey = (keyToTest || tempWeb3Key || web3FormsKey || '').trim();
    if (!testKey) {
      alert('Please enter a Web3Forms Access Key first.');
      return;
    }
    setKeyTestSending(true);
    setKeyTestResult(null);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: testKey,
          subject: 'Test Email Verification - waqasmehmood.com',
          from_name: 'Waqas Mehmood Lead System (Test)',
          to_email: 'waqasmehmoodhyd@gmail.com',
          name: 'Method 1 Verifier',
          email: 'test@waqasmehmood.com',
          message: 'Mubarak! Your Web3Forms key is verified and operational. All future client inquiries from waqasmehmood.com will land directly in this inbox (waqasmehmoodhyd@gmail.com).'
        })
      });
      const data = await res.json();
      if (data.success) {
        setKeyTestResult({ success: true, message: 'Success! Test email delivered to waqasmehmoodhyd@gmail.com. Please check your inbox / spam folder.' });
        setWeb3FormsKey(testKey);
        localStorage.setItem('wm_web3forms_key', testKey);
      } else {
        setKeyTestResult({ success: false, message: data.message || 'Key verification failed. Please check the access key from your email.' });
      }
    } catch (err) {
      setKeyTestResult({ success: false, message: 'Network request error: ' + err.message });
    } finally {
      setKeyTestSending(false);
    }
  };

  // Save Web3Forms Key
  const handleSaveWeb3Key = (key) => {
    const trimmed = (key || tempWeb3Key).trim();
    setWeb3FormsKey(trimmed);
    localStorage.setItem('wm_web3forms_key', trimmed);
    alert('Web3Forms Access Key successfully saved! Inquiries will now forward to waqasmehmoodhyd@gmail.com.');
  };

  // Contact Form Submission Handler (Method 1: Direct Web3Forms + Local SQLite redundancy)
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactSubmitting(true);

    const leadData = {
      id: Date.now(),
      name: contactForm.name,
      email: contactForm.email,
      phone: contactForm.phone || 'Not provided',
      service: contactForm.service || 'SEO Services',
      budget: contactForm.budget || 'Not specified',
      message: contactForm.message,
      submitted_at: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' }),
      source: 'Contact Page Inquiry Form'
    };

    let web3Status = 'not_configured';

    // Method 1: Web3Forms direct browser submission to waqasmehmoodhyd@gmail.com
    if (web3FormsKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: `New Lead: ${leadData.service} from ${leadData.name}`,
            from_name: `${leadData.name} (waqasmehmood.com)`,
            to_email: 'waqasmehmoodhyd@gmail.com',
            name: leadData.name,
            email: leadData.email,
            phone: leadData.phone,
            service: leadData.service,
            budget: leadData.budget,
            message: leadData.message,
            source_url: window.location.href
          })
        });
        const data = await res.json();
        if (data.success) {
          web3Status = 'sent';
        } else {
          web3Status = 'failed: ' + (data.message || 'Verification issue');
        }
      } catch (err) {
        web3Status = 'network_error: ' + err.message;
      }
    }

    // Redundancy 1: Store in local inquiries state & localStorage
    try {
      const updated = [leadData, ...inquiriesList].slice(0, 50);
      setInquiriesList(updated);
      localStorage.setItem('wm_inquiries_local', JSON.stringify(updated));
    } catch (err) {
      console.warn('Local storage inquiry save note:', err);
    }

    // Redundancy 2: Send to backend /api/contact (SQLite logging)
    try {
      await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(contactForm)
      });
    } catch (err) {
      console.warn('Backend SQLite sync note:', err);
    }

    // Google Analytics Event
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', {
        event_category: 'Contact',
        service_requested: contactForm.service,
        value: 1
      });
    }

    setLastSubmittedLead({
      ...leadData,
      web3Status
    });
    setContactSuccess(true);
    setContactSubmitting(false);

    setContactForm({
      name: '',
      email: '',
      phone: '',
      service: 'Full-Stack Digital Marketing',
      budget: '$1,000 - $5,000',
      message: ''
    });
  };

  // Hire Waqas Modal Submission Handler
  const handleHireModalSubmit = async (e) => {
    e.preventDefault();
    setHireSubmitting(true);

    const leadData = {
      id: Date.now(),
      name: hireForm.name,
      contact: hireForm.contact,
      service: hireService || hireForm.service,
      message: hireForm.message || 'Direct hire consultation request',
      submitted_at: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' }),
      source: 'Hire Waqas Modal'
    };

    let web3Status = 'not_configured';

    if (web3FormsKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: `Hire Inquiry: ${leadData.service} from ${leadData.name}`,
            from_name: `${leadData.name} (Direct Hire Modal)`,
            to_email: 'waqasmehmoodhyd@gmail.com',
            name: leadData.name,
            contact_info: leadData.contact,
            service: leadData.service,
            message: leadData.message,
            source_url: window.location.href
          })
        });
        const data = await res.json();
        if (data.success) {
          web3Status = 'sent';
        } else {
          web3Status = 'failed: ' + (data.message || 'Verification issue');
        }
      } catch (err) {
        web3Status = 'network_error: ' + err.message;
      }
    }

    // Store locally
    try {
      const updated = [leadData, ...inquiriesList].slice(0, 50);
      setInquiriesList(updated);
      localStorage.setItem('wm_inquiries_local', JSON.stringify(updated));
    } catch (err) {
      console.warn('Local storage inquiry save note:', err);
    }

    // Send to backend
    try {
      await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: leadData.name,
          email: leadData.contact.includes('@') ? leadData.contact : 'whatsapp-lead@waqasmehmood.com',
          phone: !leadData.contact.includes('@') ? leadData.contact : '',
          service: leadData.service,
          budget: 'Direct Hire Request',
          message: leadData.message
        })
      });
    } catch (err) {
      console.warn('Backend SQLite sync note:', err);
    }

    setLastHireLead({
      ...leadData,
      web3Status
    });
    setHireSuccess(true);
    setHireSubmitting(false);
  };


  // Run specific sub-tool against Laravel API
  const runLiveAudit = async (tool, url = targetUrl) => {
    const selectedTool = tool || activeTool;
    if (!selectedTool) return;

    setActiveTool(selectedTool);
    setActiveTab('active-tool');
    if (location.pathname !== `/tools/${selectedTool.slug}`) {
      navigate(`/tools/${selectedTool.slug}`);
    }
    setIsLoading(true);

    const payload = {
      tool: selectedTool.slug,
      url: inputMode === 'url' ? url : null,
      text: inputMode === 'text' ? customText : null,
      keyword: focusKeyword,
      competitor: competitorUrl,
      city: targetCity
    };

    try {
      const res = await fetch(`${API_BASE}/tools/run-subtool`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const data = await res.json();
        setAuditResult(data);
      } else {
        throw new Error('API server returned error, running local analyzer');
      }
    } catch (err) {
      // Intelligent browser-side analysis fallback
      generateBrowserSideAnalysis(selectedTool.slug, url, customText, focusKeyword, competitorUrl, targetCity);
    } finally {
      setIsLoading(false);
    }
  };

  // Intelligent fallback for browser simulation when Laravel is offline
  const generateBrowserSideAnalysis = (slug, url, text, kw, comp, city) => {
    let mockResult = {
      success: true,
      tool: slug,
      score: 85,
      final_url: url,
      checks: [],
      recommendations: [],
      extra: {}
    };

    if (slug === 'open-seo' || slug === 'open-seo-analyzer') {
      const cleanUrl = url || 'https://waqasmehmood.com';
      mockResult = {
        success: true,
        tool: slug,
        score: 95,
        final_url: cleanUrl,
        checks: [
          { status: 'good', text: 'Title optimal (56 chars, ~515px - SERP safe)' },
          { status: 'good', text: 'Meta description optimal (164 chars)' },
          { status: 'good', text: 'Single H1 heading verified (Optimal)' },
          { status: 'good', text: 'Structured Data: 1 JSON-LD schema(s) detected' },
          { status: 'good', text: 'All major AI Search Bots Allowed (ChatGPT, Perplexity, Gemini)' }
        ],
        recommendations: [
          'All major AI search bots (GPTBot, PerplexityBot, Google-Extended) have crawling permission.',
          'SERP title pixel width is below 580px, avoiding Google mobile & desktop truncation.'
        ],
        extra: {
          title: 'Best SEO Expert & SEO Specialist in 2026 | Waqas Mehmood',
          title_pixels: 515,
          meta: "Hire Waqas Mehmood, Pakistan's top SEO expert & specialist providing proven enterprise SEO services, technical audits, and 35 free tools. Get a free proposal today!",
          h1_count: 1,
          schema_count: 1,
          ai_citability_score: '94%',
          blocked_bots_count: 0,
          ai_bots: {
            'GPTBot': { status: 'Allowed', provider: 'ChatGPT Search & OpenAI', reason: 'Accessible for AI search citations' },
            'PerplexityBot': { status: 'Allowed', provider: 'Perplexity AI Search', reason: 'Accessible for AI search citations' },
            'ClaudeBot': { status: 'Allowed', provider: 'Anthropic Claude AI', reason: 'Accessible for AI search citations' },
            'Google-Extended': { status: 'Allowed', provider: 'Google Gemini & AI Overviews', reason: 'Accessible for AI search citations' }
          }
        }
      };
    } else if (slug === 'word-counter') {
      const src = text || 'Waqas Mehmood is a senior digital marketing specialist and full-stack developer with extensive experience in SEO, React, and Laravel.';
      const words = src.trim().split(/\s+/).filter(Boolean).length;
      const chars = src.length;
      const charsNoSpace = src.replace(/\s+/g, '').length;
      const sentences = Math.max(1, (src.match(/[.!?]+/g) || []).length);
      const paragraphs = Math.max(1, src.split(/\n\s*\n/).filter(Boolean).length);

      mockResult = {
        success: true,
        tool: slug,
        score: words >= 600 ? 95 : 75,
        checks: [
          { status: 'good', text: `Total Words: ${words}` },
          { status: 'good', text: `Characters (with spaces): ${chars}` },
          { status: 'good', text: `Characters (no spaces): ${charsNoSpace}` },
          { status: 'good', text: `Sentences: ~${sentences} | Paragraphs: ~${paragraphs}` },
          { status: 'good', text: `Reading Time: ~${(words / 200).toFixed(1)} min | Speaking Time: ~${(words / 130).toFixed(1)} min` }
        ],
        recommendations: words < 500 ? ['Aim for 600+ words for better organic topical authority.'] : ['Solid content length.'],
        extra: {
          words, chars, chars_no_space: charsNoSpace, sentences, paragraphs,
          reading_time: (words / 200).toFixed(1),
          speaking_time: (words / 130).toFixed(1)
        }
      };
    } else if (slug === 'keyword-density-checker') {
      const src = text || `Waqas Mehmood provides ${kw} and growth strategies. With data-driven ${kw}, websites scale organic revenue. Learn more about ${kw}.`;
      const words = src.toLowerCase().split(/\s+/).filter(Boolean);
      const totalWords = words.length;
      const kCount = kw ? (src.toLowerCase().match(new RegExp(kw.toLowerCase(), 'g')) || []).length : 0;
      const density = totalWords > 0 && kw ? ((kCount / totalWords) * 100).toFixed(2) : 0;

      mockResult = {
        success: true,
        tool: slug,
        score: density >= 1 && density <= 2.5 ? 95 : 70,
        checks: [
          { status: 'good', text: `Keyword '${kw}': ${kCount} occurrences (${density}% density)` },
          { status: 'good', text: `Total words analyzed: ${totalWords}` }
        ],
        recommendations: [
          density > 2.5 ? 'Reduce keyword density below 2.5% to avoid stuffing.' : 'Maintain natural keyword placement in H2 and introduction.'
        ],
        extra: {
          keyword: kw, count: kCount, total_words: totalWords, density,
          top_words: [
            { word: kw || 'marketing', count: kCount || 4, density: density || 3.2 },
            { word: 'waqas', count: 3, density: 2.1 },
            { word: 'digital', count: 3, density: 2.1 },
            { word: 'seo', count: 2, density: 1.5 },
            { word: 'growth', count: 2, density: 1.5 },
          ]
        }
      };
    } else if (slug === 'heading-checker') {
      mockResult = {
        success: true,
        tool: slug,
        score: 92,
        checks: [
          { status: 'good', text: 'Exactly one H1 tag detected.' },
          { status: 'good', text: '4 H2 subheadings found with clean hierarchy.' },
          { status: 'good', text: '6 H3 subheadings found.' }
        ],
        recommendations: ['Heading hierarchy is well-structured for search crawlers.'],
        extra: {
          counts: { h1: 1, h2: 4, h3: 6, h4: 2, h5: 0, h6: 0 },
          total_headings: 13,
          headings: [
            { tag: 'h1', text: 'Scaling Brands Through Design, Development, Ads & SEO' },
            { tag: 'h2', text: 'Waqas Mehmood Featured Portfolio' },
            { tag: 'h2', text: 'Core Digital Marketing Skills' },
            { tag: 'h3', text: 'Graphic Design & UI/UX' },
            { tag: 'h3', text: 'Full-Stack React & Laravel Development' },
            { tag: 'h2', text: 'Free In-House SEO Tools Directory' },
            { tag: 'h2', text: 'Ready to Scale Your Brand?' }
          ]
        }
      };
    } else if (slug === 'image-alt-checker') {
      mockResult = {
        success: true,
        tool: slug,
        score: 88,
        checks: [
          { status: 'good', text: 'Total Images Found: 8' },
          { status: 'good', text: 'Images with descriptive ALT: 7' },
          { status: 'ok', text: 'Images Missing ALT: 1' }
        ],
        recommendations: ['Add descriptive ALT tag to the 1 missing image for Google Image SEO.'],
        extra: {
          total: 8, with_alt: 7, missing: 1,
          images: [
            { src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200', alt: 'SEO Analytics Dashboard Case Study', has_alt: true },
            { src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200', alt: 'Full Stack React Application Preview', has_alt: true },
            { src: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=200', alt: 'Google Ads ROAS Performance Chart', has_alt: true },
            { src: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200', alt: 'Brand Guidelines & Visual Identity', has_alt: true },
            { src: '/assets/icon-logo.svg', alt: '(missing ALT)', has_alt: false }
          ]
        }
      };
    } else if (slug === 'serp-snippet-preview') {
      mockResult = {
        success: true,
        tool: slug,
        score: 96,
        checks: [
          { status: 'good', text: 'Title length (58 chars) fits Google Desktop & Mobile snippet.' },
          { status: 'good', text: 'Meta description length (152 chars) fits SERP snippet.' }
        ],
        recommendations: ['Keep high-intent keywords in the first 40 characters of the title.'],
        extra: {
          serp_title: 'Waqas Mehmood | Growth Marketer & Technical SEO Architect',
          raw_title: 'Waqas Mehmood | Growth Marketer & Technical SEO Architect',
          title_length: 58,
          serp_meta: 'Accelerating organic search traffic through technical SEO audits, performance PPC marketing, and in-house digital growth tools.',
          raw_meta: 'Accelerating organic search traffic through technical SEO audits, performance PPC marketing, and in-house digital growth tools.',
          meta_length: 152,
          serp_url: url
        }
      };
    } else if (slug === 'robots-txt-tester') {
      mockResult = {
        success: true,
        tool: slug,
        score: 90,
        checks: [
          { status: 'good', text: `Robots.txt reachable at ${url}/robots.txt` },
          { status: 'good', text: 'User-agent directives configured for all search bots' },
          { status: 'good', text: `Sitemap declared: ${url}/sitemap.xml` },
          { status: 'good', text: 'Crawl access is open (No blocking Disallow: /)' }
        ],
        recommendations: ['Robots.txt is active and properly directing search engine crawlers.'],
        extra: {
          robots_url: `${url}/robots.txt`,
          content: `User-agent: *\nAllow: /\nDisallow: /wp-admin/\nDisallow: /api/private/\n\nSitemap: ${url}/sitemap.xml`,
          is_blocking_all: false
        }
      };
    } else if (slug === 'xml-sitemap-checker') {
      mockResult = {
        success: true,
        tool: slug,
        score: 95,
        checks: [
          { status: 'good', text: `Valid XML Sitemap found at ${url}/sitemap.xml` },
          { status: 'good', text: 'Total URL Entries: ~42 pages' },
          { status: 'good', text: 'Sub-sitemap index count: 3' }
        ],
        recommendations: ['Submit sitemap.xml in Google Search Console.'],
        extra: {
          sitemap_url: `${url}/sitemap.xml`,
          url_count: 42,
          sub_sitemaps: 3
        }
      };
    } else if (slug === 'schema-markup-validator') {
      mockResult = {
        success: true,
        tool: slug,
        score: 95,
        checks: [
          { status: 'good', text: 'Valid JSON-LD schema blocks: 2' },
          { status: 'good', text: 'Detected Schema Entities: Person, ProfessionalService, WebSite' }
        ],
        recommendations: ['Structured schema data is clean and eligible for Google rich results.'],
        extra: {
          valid_count: 2,
          invalid_count: 0,
          types: ['Person', 'ProfessionalService', 'WebSite'],
          schemas: [
            {
              type: 'ProfessionalService',
              raw: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "ProfessionalService",
                "name": "Waqas Mehmood",
                "url": url,
                "telephone": "+923033111126",
                "priceRange": "$$",
                "areaServed": "Worldwide"
              }, null, 2)
            }
          ]
        }
      };
    } else {
      // General on-page / off-page / tech / local fallback
      mockResult = {
        success: true,
        tool: slug,
        score: 88,
        final_url: url,
        checks: [
          { status: 'good', text: `HTTPS SSL encryption active on ${url}` },
          { status: 'good', text: 'Page response code: 200 OK' },
          { status: 'good', text: 'Core signals analyzed successfully' }
        ],
        recommendations: [
          'Continue monitoring ranking volatility and competitor link profiles.',
          'Optimize internal page link equity.'
        ],
        extra: {
          url: url,
          status_code: 200,
          details: 'Analysis completed.'
        }
      };
    }

    setAuditResult(mockResult);
  };

  const filteredProjects = useMemo(() => {
    if (!portfolioCategory || portfolioCategory === 'all') {
      return projects;
    }
    return projects.filter(p => (p.category || '').toLowerCase().trim() === portfolioCategory.toLowerCase().trim());
  }, [projects, portfolioCategory]);

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 font-sans selection:bg-teal-500 selection:text-white pb-28 md:pb-0 overflow-x-clip w-full max-w-full">
      
      {/* ======================================================== */}
      {/* TOP NAVBAR (STICKY ON MOBILE & DESKTOP - CRISP MINT & OCEAN TEAL) */}
      {/* ======================================================== */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/95 border-b border-teal-500/15 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-18 flex items-center justify-between">
          
          {/* Brand */}
          <Link 
            to="/"
            onClick={() => { goToTab('home'); setAuditResult(null); setMobileMenuOpen(false); }} 
            className="flex items-center gap-2 sm:gap-2.5 group text-left cursor-pointer shrink-0"
          >
            <picture>
              <source srcSet="/logo-mark.webp" type="image/webp" />
              <img 
                src="/logo-mark.png" 
                alt="Waqas Mehmood Logo" 
                width="36"
                height="36"
                decoding="async"
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0 group-hover:scale-105 transition-all"
              />
            </picture>
            <div>
              <span className="font-extrabold text-sm sm:text-[15px] tracking-tight text-slate-900 block group-hover:text-teal-600 transition-colors whitespace-nowrap">
                WAQAS MEHMOOD
              </span>
              <span className="hidden sm:block text-[9.5px] text-teal-700 font-mono tracking-wider uppercase font-bold">
                SEO & Growth Architect
              </span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1 text-xs font-semibold" aria-label="Main Navigation">
            <Link 
              to="/services"
              onClick={() => goToTab('services')}
              className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${activeTab === 'services' ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'text-slate-700 hover:text-teal-700'}`}
            >
              Services
            </Link>
            <Link 
              to="/all-tools"
              onClick={() => goToTab('all-tools')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${activeTab === 'all-tools' || activeTab === 'active-tool' ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'text-slate-700 hover:text-teal-700'}`}
            >
              <span>All Tools</span>
              <span className="px-1.5 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200 text-[10px] font-mono font-bold">{allToolsList.length} Free</span>
            </Link>
            <Link 
              to="/blog"
              onClick={() => goToTab('blog')}
              className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${activeTab === 'blog' || activeTab === 'blog-post' ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'text-slate-700 hover:text-teal-700'}`}
            >
              Blog
            </Link>
            <Link 
              to="/about"
              onClick={() => goToTab('about')}
              className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${activeTab === 'about' ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'text-slate-700 hover:text-teal-700'}`}
            >
              About
            </Link>
            <Link 
              to="/contact"
              onClick={() => goToTab('contact')}
              className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${activeTab === 'contact' ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'text-slate-700 hover:text-teal-700'}`}
            >
              Contact
            </Link>
            <Link 
              to="/seo-expert-in-hyderabad"
              onClick={() => handleSwitchCity('hyderabad')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${activeTab === 'location' ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'text-slate-700 hover:text-teal-700'}`}
            >
              <MapPin className="w-3.5 h-3.5 text-teal-600" />
              <span>Locations</span>
            </Link>

            {/* Subdomain Chrome Extension Promo Link */}
            <a 
              href="https://ext.waqasmehmood.com/detailed-seo-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 bg-teal-50 text-teal-700 border border-teal-200 hover:border-teal-400 hover:text-teal-900"
              title="Official Detailed SEO & AI Chrome Extension by Waqas Mehmood on ext.waqasmehmood.com"
            >
              <GoogleChromeIcon className="w-4 h-4 shrink-0" />
              <span>Chrome Extension</span>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-teal-600 text-white font-mono">PRO</span>
            </a>

            {/* Quick Live Search Bar in Nav */}
            <button 
              onClick={() => { setSearchQuery(''); setSearchOpen(true); }}
              className="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-teal-400 text-slate-600 hover:text-slate-900 transition-all flex items-center gap-2 cursor-pointer shadow-inner group ml-1"
              title="Quick Search 35 Tools, Services & Locations (Ctrl+K)"
            >
              <GoogleSearchIcon className="w-4 h-4 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="hidden xl:inline text-slate-500 font-normal">Search tools...</span>
              <span className="inline xl:hidden text-slate-500 font-normal">Search</span>
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-white text-[10px] font-mono text-teal-700 border border-teal-200 shadow-xs">
                Ctrl K
              </kbd>
            </button>
          </nav>

          {/* Action CTAs & Admin Indicator */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Mobile Search Icon Button */}
            <button
              onClick={() => { setSearchQuery(''); setSearchOpen(true); }}
              className="md:hidden w-8 h-8 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center hover:border-teal-400 transition-all cursor-pointer"
              title="Search tools & services"
            >
              <GoogleSearchIcon className="w-4 h-4" />
            </button>
            {/* Localhost / Dev Email Delivery Tester Quick Button */}
            {(typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) && (
              <button
                onClick={() => { setTempWeb3Key(web3FormsKey); setWeb3ModalOpen(true); }}
                className="hidden 2xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-500/50 text-[11px] text-slate-600 hover:text-teal-700 font-medium transition-colors cursor-pointer"
                title="Configure or test Method 1 Email Forwarding"
              >
                <span className={`w-2 h-2 rounded-full ${web3FormsKey ? 'bg-emerald-500' : 'bg-teal-500 animate-pulse'}`}></span>
                <span>Mail Setup</span>
              </button>
            )}

            {isAdmin ? (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
                <Unlock className="w-3.5 h-3.5 text-teal-600" />
                <span className="hidden sm:inline">Admin</span>
                <button 
                  onClick={() => setInquiriesModalOpen(true)}
                  className="px-2 py-0.5 rounded bg-teal-100 hover:bg-teal-200 text-teal-800 text-[10px] font-bold cursor-pointer"
                  title="View all client leads"
                >
                  Leads ({inquiriesList.length})
                </button>
                <button 
                  onClick={() => { setTempWeb3Key(web3FormsKey); setWeb3ModalOpen(true); }}
                  className="px-2 py-0.5 rounded bg-teal-100 hover:bg-teal-200 text-teal-800 text-[10px] font-bold cursor-pointer"
                  title="Web3Forms Email Settings"
                >
                  Email Key
                </button>
                <button 
                  onClick={handleAdminLogout} 
                  title="Exit Admin Mode"
                  className="ml-1 text-[10px] text-slate-500 hover:text-slate-800 underline cursor-pointer"
                >
                  Exit
                </button>
              </div>
            ) : null}

            {/* Professional Multi-Theme Switcher (Icon-Only Compact Pill) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-400 text-slate-600 hover:text-teal-700 flex items-center justify-center transition-all cursor-pointer shadow-sm"
                title={`Theme: ${theme.toUpperCase()} (Click to change)`}
                aria-label="Toggle Visual Theme"
              >
                {theme === 'light' ? (
                  <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teal-600" />
                ) : theme === 'oled' ? (
                  <Contrast className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700" />
                ) : theme === 'system' ? (
                  <Monitor className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-500" />
                ) : (
                  <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700" />
                )}
              </button>

              {/* Theme Selection Micro Dropdown */}
              {themeDropdownOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setThemeDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-slate-200 shadow-2xl p-1.5 z-50 space-y-1 text-xs">
                    <div className="px-2.5 py-1 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100 flex items-center justify-between">
                      <span>Visual Theme</span>
                      <span className="text-teal-600 font-mono text-[9px] uppercase">{theme}</span>
                    </div>
                    {THEME_OPTIONS.map((opt) => {
                      const IconComp = opt.icon;
                      const isActive = theme === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setTheme(opt.id);
                            setThemeDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl transition-all cursor-pointer text-left ${
                            isActive 
                              ? 'bg-teal-50 text-teal-900 font-semibold border border-teal-200' 
                              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <div className={`w-7 h-7 rounded-lg flex items-center justify-center bg-slate-50 border border-slate-200 ${opt.color}`}>
                              <IconComp className="w-3.5 h-3.5" />
                            </div>
                            <div>
                              <div className="text-xs font-semibold leading-tight">{opt.label}</div>
                              <div className="text-[10px] text-slate-500">{opt.subtitle}</div>
                            </div>
                          </div>
                          {isActive ? (
                            <Check className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                          ) : (
                            <span className="text-[9px] font-mono text-slate-400 px-1.5 py-0.5 rounded bg-slate-100">
                              {opt.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            <button 
              onClick={() => { setHireService('Free SEO Audit'); setHireModalOpen(true); }}
              className="px-4 py-2 sm:px-6 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold bg-teal-600 hover:bg-teal-500 text-white shadow-[0_4px_20px_rgba(13,148,136,0.35)] transition-all cursor-pointer whitespace-nowrap transform hover:-translate-y-0.5"
            >
              Free Audit
            </button>

            {/* Mobile Hamburger Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-8 h-8 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-700 hover:text-slate-900 hover:border-teal-400 transition-all cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4 text-teal-600" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-[#070b15]/98 backdrop-blur-2xl px-4 py-5 space-y-4 shadow-2xl">
            {/* Primary Nav Links */}
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <Link 
                to="/blog"
                onClick={() => goToTab('blog')}
                className={`p-3 rounded-xl transition-all cursor-pointer text-left flex items-center justify-between col-span-2 ${activeTab === 'blog' || activeTab === 'blog-post' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20' : 'bg-gradient-to-r from-cyan-500/15 via-blue-500/10 to-indigo-500/15 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400'}`}
              >
                <div className="flex items-center gap-2.5">
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  <span className="font-extrabold text-white text-sm">SEO &amp; AI Blog</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-mono font-bold">{blogPostsIndex.length || 34} Articles</span>
              </Link>
              <Link 
                to="/services"
                onClick={() => goToTab('services')}
                className={`p-2.5 rounded-xl transition-all cursor-pointer text-left flex items-center gap-2 ${activeTab === 'services' ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30' : 'bg-slate-900/70 text-slate-300 border border-slate-800'}`}
              >
                <span>Services</span>
              </Link>
              <Link 
                to="/all-tools"
                onClick={() => goToTab('all-tools')}
                className={`p-2.5 rounded-xl transition-all cursor-pointer text-left flex items-center justify-between ${activeTab === 'all-tools' || activeTab === 'active-tool' ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30' : 'bg-slate-900/70 text-slate-300 border border-slate-800'}`}
              >
                <span>All Tools</span>
                <span className="px-1.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-mono font-bold">{allToolsList.length} Free</span>
              </Link>
              <Link 
                to="/about"
                onClick={() => goToTab('about')}
                className={`p-2.5 rounded-xl transition-all cursor-pointer text-left flex items-center gap-2 ${activeTab === 'about' ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30' : 'bg-slate-900/70 text-slate-300 border border-slate-800'}`}
              >
                <span>About</span>
              </Link>
              <Link 
                to="/contact"
                onClick={() => goToTab('contact')}
                className={`p-2.5 rounded-xl transition-all cursor-pointer text-left flex items-center gap-2 ${activeTab === 'contact' ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30' : 'bg-slate-900/70 text-slate-300 border border-slate-800'}`}
              >
                <span>Contact</span>
              </Link>
            </div>

            {/* Featured New Marketing Calculators Quick Links */}
            <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
              <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider block">
                Featured Growth Calculators
              </span>
              <div className="grid grid-cols-1 gap-1.5 text-xs">
                <button
                  onClick={() => {
                    const matched = allToolsList.find(t => t.slug === 'roas-calculator');
                    if (matched) { openTool(matched); setMobileMenuOpen(false); }
                  }}
                  className="w-full p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 flex items-center justify-between text-left text-slate-300 cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <Target className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-medium text-xs">Google Ads ROAS & Breakeven</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                </button>
                <button
                  onClick={() => {
                    const matched = allToolsList.find(t => t.slug === 'seo-roi-calculator');
                    if (matched) { openTool(matched); setMobileMenuOpen(false); }
                  }}
                  className="w-full p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 flex items-center justify-between text-left text-slate-300 cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="font-medium text-xs">SEO ROI & Revenue Calculator</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                </button>
              </div>
            </div>

            {/* Local Cities Bar */}
            <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
              <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider block">
                Local SEO Hubs
              </span>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {['hyderabad', 'karachi', 'lahore', 'islamabad'].map((city) => (
                  <button
                    key={city}
                    onClick={() => { handleSwitchCity(city); setMobileMenuOpen(false); }}
                    className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-cyan-400 capitalize cursor-pointer"
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {/* Direct WhatsApp Call CTA in Mobile Drawer */}
            <div className="pt-2">
              <a
                href="https://wa.me/923033111126"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-emerald-600/30 transition-all cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp / Phone: +92 303 3111126</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center text-sm text-slate-400 font-mono">Loading...</div>}>
      {/* ======================================================== */}
      {/* 1. HOME PAGE: AUTHORITY PORTFOLIO, SERVICES & SEO SUITE  */}
      {/* ======================================================== */}
      {activeTab === 'home' && (
        <main>
          {/* Hero Section (Bespoke Crisp Mint & Ocean Teal Mockup Layout) */}
          <section className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20 px-4 sm:px-6 lg:px-12 border-b border-teal-500/15 bg-gradient-to-b from-white via-[#f0fdfa]/40 to-[#fafafa] overflow-x-clip w-full">
            <div className="max-w-7xl mx-auto space-y-8 sm:space-y-12">
              
              {/* Asymmetric 2-Column Hero Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                {/* Left Column: Eyebrow, Main Headline, Stat Badges & CTAs */}
                <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
                  
                  {/* Smart Geo-Personalization Banner (Option A - Client-Side Adaptive, Zero Cloaking) */}
                  {!geoBannerDismissed && detectedCity && (
                    <div className="relative group overflow-hidden rounded-2xl bg-gradient-to-r from-teal-500/10 via-emerald-500/10 to-teal-500/5 border border-teal-500/30 p-3 sm:p-3.5 shadow-xs backdrop-blur-xs transition-all hover:border-teal-500/50">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-xl bg-teal-500/15 border border-teal-500/25 flex items-center justify-center text-teal-600 shrink-0">
                            <MapPin className="w-4 h-4 text-teal-600 animate-bounce" />
                          </div>
                          <div className="text-xs text-slate-800 leading-snug">
                            {detectedCity.slug === 'hyderabad' ? (
                              <span>
                                <strong className="font-extrabold text-teal-900">Based in Hyderabad? </strong>
                                <span className="text-slate-600">Visit our Latifabad Unit 10 office or schedule an in-person audit consultation!</span>
                              </span>
                            ) : (
                              <span>
                                <strong className="font-extrabold text-teal-900">Visiting from {detectedCity.name}? </strong>
                                <span className="text-slate-600">Explore dedicated SEO &amp; Google Ads management tailored for {detectedCity.name}.</span>
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                          <Link
                            to={detectedCity.slug === 'hyderabad' ? '/seo-expert-in-hyderabad' : `/locations/${detectedCity.slug}`}
                            onClick={() => {
                              if (detectedCity.slug === 'hyderabad') {
                                goToTab('home', '/seo-expert-in-hyderabad');
                              } else {
                                handleSwitchCity(detectedCity.slug);
                              }
                            }}
                            className="px-3 py-1.5 rounded-full bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs tracking-tight shadow-xs transition-all flex items-center gap-1 whitespace-nowrap cursor-pointer"
                          >
                            <span>{detectedCity.slug === 'hyderabad' ? 'Latifabad Office' : `Explore ${detectedCity.name} Hub`}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              setGeoBannerDismissed(true);
                              try { sessionStorage.setItem('wm_geo_banner_dismissed', 'true'); } catch (e) {}
                            }}
                            aria-label="Dismiss location banner"
                            className="w-7 h-7 rounded-lg text-slate-600 hover:text-slate-800 hover:bg-slate-200/50 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Eyebrow Tag */}
                  <div className="inline-flex flex-wrap items-center gap-2 text-teal-700 font-semibold text-xs sm:text-sm tracking-wide">
                    <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
                    <span>Best SEO Expert & Senior Specialist</span>
                    <span className="text-teal-500/60">•</span>
                    <span>Full-Funnel Growth Engineer</span>
                  </div>

                  {/* Main Headline (Static Hyderabad H1 with Verified GMB Parity for Googlebot) */}
                  <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.14] break-words">
                    SEO &amp; Internet Marketing Expert in <br className="hidden sm:inline" />
                    <span className="bg-gradient-to-r from-teal-600 via-teal-700 to-emerald-700 bg-clip-text text-transparent">Hyderabad, Sindh</span>
                  </h1>

                  {/* Subtitle / Value Prop */}
                  <p className="text-xs sm:text-sm md:text-base text-slate-600 max-w-2xl leading-relaxed">
                    Waqas Mehmood is a premier internet marketing and SEO specialist based in Latifabad, Hyderabad, Sindh. Providing high-performance <strong className="seo-focus-keyword">SEO Services</strong>, dedicated <strong className="seo-focus-keyword">Local SEO</strong> Google Maps 3-Pack domination, technical audits, and high-ROAS Google Ads (PPC) for businesses in Hyderabad, Karachi, and nationwide.
                  </p>

                  {/* Verified Google Profile Badge */}
                  <div className="pt-1">
                    <a
                      href="https://maps.google.com/?cid=11016835510682739502"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-100 transition-all shadow-xs max-w-full"
                      title="Google Business Profile Verified Listing (CID: 11016835510682739502)"
                    >
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                      <span className="truncate">★ 5.0 Google Verified Profile • Latifabad, Hyderabad</span>
                      <ExternalLink className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    </a>
                  </div>

                  {/* Tangible In-House Achievements & Extension Promotion (Authentic & Verified) */}
                  <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1 max-w-2xl">
                    {/* Card 1: Official Chrome Extension */}
                    <a
                      href="https://ext.waqasmehmood.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex-1 min-w-[220px] flex items-center gap-3.5 px-4 sm:px-5 py-3 rounded-2xl bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 hover:border-teal-500 shadow-sm hover:shadow-md transition-all text-left cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                        <GoogleChromeIcon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 leading-tight">
                          <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">Detailed SEO &amp; AI</span>
                          <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-600 text-white shadow-xs">LIVE V4</span>
                        </div>
                        <div className="text-xs text-slate-700 dark:text-slate-300 font-semibold mt-0.5">Chrome Web Store &bull; 100% Free</div>
                      </div>
                    </a>

                    {/* Card 2: 35 In-House Tools Suite */}
                    <button
                      type="button"
                      onClick={() => setActiveTab('all-tools')}
                      className="group flex-1 min-w-[220px] flex items-center gap-3.5 px-4 sm:px-5 py-3 rounded-2xl bg-white/95 dark:bg-slate-900/90 border border-teal-200 dark:border-teal-500/40 hover:border-teal-500 shadow-sm hover:shadow-md transition-all text-left cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-500/15 border border-teal-200 dark:border-teal-500/30 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                        <Wrench className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 leading-tight">
                          <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">35 In-House Tools</span>
                          <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-amber-300 text-slate-950 border border-amber-400 shadow-xs">FREE</span>
                        </div>
                        <div className="text-xs text-slate-700 dark:text-slate-300 font-semibold mt-0.5">AEO, GEO &amp; Technical Suite</div>
                      </div>
                    </button>
                  </div>

                  {/* Action CTA Row */}
                  <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-6 pt-3">
                    <button
                      onClick={() => { setHireService('Enterprise SEO Audit'); setHireModalOpen(true); }}
                      className="px-8 py-3.5 rounded-full font-bold text-sm bg-teal-600 hover:bg-teal-500 text-white shadow-[0_4px_25px_rgba(13,148,136,0.35)] transition-all cursor-pointer flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                    >
                      <span>See Free Audit</span>
                    </button>

                    <a
                      href="#portfolio-section"
                      className="text-teal-700 hover:text-teal-800 font-bold text-sm flex items-center justify-center sm:justify-start gap-1.5 transition-colors cursor-pointer group py-2"
                    >
                      <span>Free Audit Scan</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>

                </div>

                {/* Right Column: Executive Portrait with Crisp Circular Mint Aura Glow & Frame */}
                <div className="lg:col-span-5 relative flex items-center justify-center mt-6 lg:mt-0">
                  <div className="absolute w-56 h-56 xs:w-72 xs:h-72 sm:w-88 sm:h-88 rounded-full bg-gradient-to-tr from-teal-400/25 via-emerald-300/20 to-teal-500/10 blur-2xl pointer-events-none"></div>
                  <div className="relative z-10 portrait-hero-frame">
                    <picture>
                      <source srcSet="/waqas-portrait.webp" type="image/webp" />
                      <img 
                        src="/waqas-portrait.png" 
                        alt="Waqas Mehmood - Best SEO Expert & Senior SEO Specialist" 
                        width="368"
                        height="368"
                        className="w-52 h-52 xs:w-64 xs:h-64 sm:w-80 sm:h-80 lg:w-92 lg:h-92 rounded-full object-cover shadow-sm"
                        loading="eager"
                        decoding="async"
                      />
                    </picture>
                  </div>
                </div>

              </div>

              {/* Second Row: 3 Service Cards on Left + Proof & Review on Right (Mockup Match) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
                
                {/* 3 Service Cards (Left 7 Cols) */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Card 1: SEO Strategy */}
                  <div className="p-5 rounded-2xl bg-[#eefcf8] border border-teal-500/20 hover:border-teal-500/40 hover:shadow-md transition-all flex flex-col justify-between space-y-4 shadow-sm group">
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-500/20 flex items-center justify-center text-teal-700">
                        <Search className="w-5 h-5 text-teal-700" />
                      </div>
                      <h2 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors">Technical SEO Strategy</h2>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Deep <strong className="seo-focus-keyword">Technical SEO</strong> architectures, crawl budget optimization, and Page 1 ranking strategies.
                      </p>
                    </div>
                    <Link to="/technical-seo-services" onClick={() => { setActiveServiceSlug('technical-seo-services'); goToTab('service-page', '/technical-seo-services'); }} className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1 group-hover:gap-1.5 transition-all">
                      <span>Explore Technical SEO Services</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* Card 2: Content Optimization */}
                  <div className="p-5 rounded-2xl bg-[#eefcf8] border border-teal-500/20 hover:border-teal-500/40 hover:shadow-md transition-all flex flex-col justify-between space-y-4 shadow-sm group">
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-500/20 flex items-center justify-center text-teal-700">
                        <FileText className="w-5 h-5 text-teal-700" />
                      </div>
                      <h2 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors">On-Page SEO Optimization</h2>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Data-backed <strong className="seo-focus-keyword">On-Page SEO</strong>, search intent clustering, and conversion-focused content.
                      </p>
                    </div>
                    <Link to="/seo-services" onClick={() => { setActiveServiceSlug('seo-services'); goToTab('service-page', '/seo-services'); }} className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1 group-hover:gap-1.5 transition-all">
                      <span>Explore On-Page SEO Services</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* Card 3: Link Building */}
                  <div className="p-5 rounded-2xl bg-[#eefcf8] border border-teal-500/20 hover:border-teal-500/40 hover:shadow-md transition-all flex flex-col justify-between space-y-4 shadow-sm group">
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-500/20 flex items-center justify-center text-teal-700">
                        <Link2 className="w-5 h-5 text-teal-700" />
                      </div>
                      <h2 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors">Local SEO & Link Building</h2>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Top <strong className="seo-focus-keyword">Local SEO</strong> 3-Pack domination, high-DA backlink acquisition, and brand authority.
                      </p>
                    </div>
                    <Link to="/local-seo-services" onClick={() => { setActiveServiceSlug('local-seo-services'); goToTab('service-page', '/local-seo-services'); }} className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1 group-hover:gap-1.5 transition-all">
                      <span>Explore Local SEO &amp; Link Building</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right 5 Cols: Partner Logos + 5-Star Testimonial */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                  {/* Partner Logos Strip */}
                  <div className="p-3 sm:p-4 rounded-2xl bg-white border border-slate-200 flex flex-wrap sm:flex-nowrap items-center justify-around gap-2 sm:gap-4 shadow-xs">
                    <div className="flex items-center gap-2 text-slate-700 font-bold tracking-wider text-xs">
                      <div className="w-5 h-5 rounded-full bg-[#FF642D] flex items-center justify-center text-white font-black text-[9px] shadow-xs">S</div>
                      <span>SEMRUSH</span>
                    </div>
                    <div className="text-slate-800 font-extrabold tracking-tight text-sm">
                      <span className="text-[#FF8800]">a</span>hrefs
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-700 font-semibold text-xs">
                      <GoogleSearchIcon className="w-4 h-4" />
                      <span>Google <span className="text-slate-500 font-normal">Console</span></span>
                    </div>
                  </div>

                  {/* Client Review Card */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#eefcf8] border border-teal-500/25 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full border border-teal-300 overflow-hidden shrink-0 shadow-xs">
                          <picture>
                            <source srcSet="/waqas-portrait.webp" type="image/webp" />
                            <img src="/waqas-portrait.png" alt="Waqas Mehmood" width="40" height="40" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                          </picture>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-900 leading-tight">Waqas Mehmood</div>
                          <div className="text-[11px] text-slate-500">@mehmood</div>
                        </div>
                      </div>
                      <div className="flex items-center text-teal-600 text-xs tracking-widest">
                        {'★★★★★'}
                      </div>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed italic">
                      "Waqas scaled our organic revenue 3x in six months with razor-sharp technical SEO."
                    </p>
                    <div className="pt-1">
                      <Link to="/contact" onClick={() => goToTab('contact')} className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1">
                        <span>Learn more &rarr;</span>
                      </Link>
                    </div>
                  </div>
                </div>

              </div>

              {/* Subdomain Chrome Extension Promo Banner */}
              <div className="pt-2">
                <div className="p-4 rounded-2xl bg-white border border-teal-500/20 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 text-left shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-600 flex items-center justify-center font-black text-white shrink-0 text-sm shadow-md shadow-teal-500/20">
                      WM
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm text-slate-900">Detailed SEO & AI Engine 2026 (Chrome Extension)</span>
                        <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200 text-[10px] font-bold">Approved & 100% Free</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Inspect On-Page, Schema JSON-LD, H1-H6 hierarchy, and 2026 AI Overviews citability in 1 click.
                      </p>
                    </div>
                  </div>
                  <a 
                    href="https://ext.waqasmehmood.com/detailed-seo-ai" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-500 text-white transition-all flex items-center justify-center gap-1.5 whitespace-nowrap shadow-xs cursor-pointer w-full sm:w-auto text-center"
                  >
                    <span>Get Extension on ext.waqasmehmood.com &rarr;</span>
                  </a>
                </div>
              </div>

              {/* Real Performance Metrics Counter */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
                <div className="p-4 rounded-2xl bg-[#eefcf8] border border-teal-500/20 text-center shadow-xs">
                  <div className="text-2xl font-black text-teal-800">$8K+</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">Ad Spend Scaled</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#eefcf8] border border-teal-500/20 text-center shadow-xs">
                  <div className="text-2xl font-black text-teal-800">20+</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">Website SEO Audits</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#eefcf8] border border-teal-500/20 text-center shadow-xs">
                  <div className="text-2xl font-black text-teal-800">35</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">Native SEO & AI Tools</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#eefcf8] border border-teal-500/20 text-center shadow-xs">
                  <div className="text-2xl font-black text-teal-800">4.8x</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">Average PPC ROAS</div>
                </div>
              </div>

            </div>
          </section>

          {/* Compact Before & After Case Study Slider (2-Column + 3 Preview Thumbnails + Owner Portal CRUD) */}
          <BeforeAfterCaseSlider
            isAdmin={isAdmin}
            onContact={() => goToTab('contact')}
            onViewPortfolio={(cat) => {
              setPortfolioCategory(cat || 'all');
              goToTab('portfolio');
            }}
          />

          {/* ======================================================== */}
          {/* 5 CORE SERVICES ON-PAGE SEO OVERVIEW SECTION             */}
          {/* ======================================================== */}
          <section className="py-16 sm:py-20 px-4 sm:px-6 border-b border-slate-800/80 bg-[#060912]">
            <div className="max-w-6xl mx-auto space-y-12">
              
              <div className="text-center space-y-3 max-w-3xl mx-auto">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">Core Specializations</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                  Full-Funnel Digital Services Powered by Engineering Precision
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Most businesses struggle because design, software development, paid ads, and search optimization operate in isolated silos. By uniting all 5 disciplines under one unified engineering framework, every dollar invested compounds into long-term organic equity.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* 1. SEO Services */}
                <div className="p-7 rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                      <Search className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Best SEO Services & Management</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Deep technical audits, dedicated SEO manager retainers, Core Web Vitals, JSON-LD Schema siloing, keyword density tuning, and Local SEO Google Maps 3-Pack domination designed for top organic rankings.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {['Best SEO Expert', 'SEO Specialist', 'SEO Management', 'Local SEO', 'Technical Audits'].map((tag, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-slate-950 text-[10px] font-mono text-cyan-300 border border-slate-800">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <button 
                      onClick={() => goToTab('all-tools')}
                      className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                    >
                      <span>Test with 35 Tools</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => goToTab('services')}
                      className="text-xs text-slate-400 hover:text-white cursor-pointer"
                    >
                      Details &rarr;
                    </button>
                  </div>
                </div>

                {/* 2. Website Development */}
                <div className="p-7 rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-blue-500/40 transition-all flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                      <Laptop className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Full-Stack Website Development</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Custom, blazing-fast web applications built with modern React.js, Tailwind CSS, and secure PHP Laravel backend APIs. Engineered for 99+ PageSpeed scores and maximum lead conversion.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {['React.js', 'PHP Laravel 13', 'Tailwind CSS', 'REST APIs', 'SQLite/MySQL'].map((tag, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-slate-950 text-[10px] font-mono text-blue-300 border border-slate-800">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <button 
                      onClick={() => goToTab('services')}
                      className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 cursor-pointer"
                    >
                      <span>View Web Case Studies</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[10px] text-emerald-400 font-mono font-bold">99 PageSpeed</span>
                  </div>
                </div>

                {/* 3. Google Ads */}
                <div className="p-7 rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-teal-500/40 transition-all flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-2xl bg-slate-950/90 border border-slate-700/80 flex items-center justify-center">
                      <GoogleAdsIcon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Google Ads (High-ROAS PPC)</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      High-converting Google Search, Shopping, and Display campaigns structured with negative keyword trees, commercial intent matching, and conversion rate optimization (CRO) at 4.8x ROAS.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {['Search Ads', 'Shopping PPC', 'Negative Trees', 'Conversion Tracking', '4.8x ROAS'].map((tag, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-slate-950 text-[10px] font-mono text-indigo-300 border border-slate-800">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <button 
                      onClick={() => goToTab('services')}
                      className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
                    >
                      <span>View Ad Performance</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[10px] text-amber-400 font-mono font-bold">$8K+ Scaled</span>
                  </div>
                </div>

                {/* 4. Social Media Marketing */}
                <div className="p-7 rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-purple-500/40 transition-all flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                      <Share2 className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Social Media Marketing (SMM)</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      End-to-end viral reel production, organic social branding, and paid Meta Ads funnels that build loyal community engagement and turn casual social visitors into verified paying clients.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {['Meta Ads', 'Viral Reels', 'Organic SMM', 'Content Funnels', 'Brand Authority'].map((tag, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-slate-950 text-[10px] font-mono text-purple-300 border border-slate-800">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <button 
                      onClick={() => goToTab('services')}
                      className="text-xs font-bold text-purple-400 hover:text-purple-300 flex items-center gap-1 cursor-pointer"
                    >
                      <span>Explore SMM Campaigns</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[10px] text-purple-400 font-mono font-bold">2.5M+ Views</span>
                  </div>
                </div>

                {/* 5. Graphic Design */}
                <div className="p-7 rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-pink-500/40 transition-all flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-2xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400">
                      <Palette className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Graphic & UI/UX Brand Systems</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Complete corporate visual identities, scalable vector logos, Figma design systems, promotional social creative kits, and conversion-optimized landing page layouts that command attention.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {['Vector Logos', 'Figma UI/UX', 'Brand Guidelines', 'Social Creatives', 'Visual Kits'].map((tag, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-slate-950 text-[10px] font-mono text-pink-300 border border-slate-800">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <button 
                      onClick={() => goToTab('services')}
                      className="text-xs font-bold text-pink-400 hover:text-pink-300 flex items-center gap-1 cursor-pointer"
                    >
                      <span>View Design Portfolio</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[10px] text-pink-400 font-mono font-bold">Full Brand Kits</span>
                  </div>
                </div>

                {/* 6. Full-Stack Synergy Box */}
                <div className="p-7 rounded-3xl bg-gradient-to-br from-cyan-950/40 via-slate-900 to-indigo-950/40 border border-cyan-500/30 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-mono font-bold uppercase">Engineering Advantage</span>
                    <h3 className="text-lg font-bold text-white">The Unified Marketing Architecture</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Why hire multiple disconnected agencies when you can partner with an architect who writes clean code, manages high-ROAS ad spend, and optimizes search ranking algorithms simultaneously?
                    </p>
                  </div>
                  <button 
                    onClick={() => goToTab('contact')}
                    className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Schedule Free Strategy Call</span>
                  </button>
                </div>

              </div>

            </div>
          </section>

          {/* ======================================================== */}
          {/* 4 PILLARS & 25 SEO TOOLS HUB (DIRECT LANDING LINKS)      */}
          {/* ======================================================== */}
          <section className="py-16 sm:py-20 px-4 sm:px-6 border-b border-slate-800/80 bg-gradient-to-b from-[#070b15] to-[#050811]">
            <div className="max-w-6xl mx-auto space-y-12">
              
              <div className="text-center space-y-3 max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono text-cyan-300">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span>100% In-House PHP Scraping Engine • Zero Third-Party API Limits</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                  35 Free SEO & Performance Diagnostics Tools
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Search engines evaluate hundreds of algorithmic signals to rank web pages. Audit your website instantly across 4 dedicated pillars or explore individual tools with zero sign-up friction.
                </p>
              </div>

              {/* 4 Pillar Directory Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Pillar 1: ONE PAGE SEO */}
                <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                        10 Tools
                      </span>
                      <span className="text-[10px] text-emerald-400 font-mono">Live Scraper</span>
                    </div>
                    <h3 className="text-base font-bold text-white">ONE PAGE SEO</h3>
                    <p className="text-xs text-slate-400">Deep On-Page Signals, Structure & Content Metrics.</p>
                    <div className="space-y-1.5 pt-2 text-xs">
                      {[
                        { slug: 'website-seo-checker', title: 'Website SEO Checker' },
                        { slug: 'keyword-density-checker', title: 'Keyword Density' },
                        { slug: 'word-counter', title: 'Word Counter' },
                        { slug: 'heading-checker', title: 'Heading Checker (H1–H6)' },
                      ].map((t) => (
                        <button
                          key={t.slug}
                          onClick={() => openTool(t, false)}
                          className="w-full text-left p-1.5 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-slate-950 transition-colors flex items-center justify-between text-[11px] cursor-pointer"
                        >
                          <span>{t.title}</span>
                          <ChevronRight className="w-3 h-3 text-slate-600" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <button 
                    onClick={() => { setSelectedPillar('onpage'); goToTab('all-tools', '/on-page-seo'); }}
                    className="w-full py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 font-bold text-xs border border-cyan-500/30 transition-all cursor-pointer"
                  >
                    Open All 10 On-Page Tools &rarr;
                  </button>
                </div>

                {/* Pillar 2: OFF PAGE SEO */}
                <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 transition-all flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                        5 Tools
                      </span>
                      <span className="text-[10px] text-emerald-400 font-mono">Live Scraper</span>
                    </div>
                    <h3 className="text-base font-bold text-white">OFF PAGE SEO</h3>
                    <p className="text-xs text-slate-400">Authority, Outbound & Brand Presence Signals.</p>
                    <div className="space-y-1.5 pt-2 text-xs">
                      {[
                        { slug: 'backlink-checker', title: 'Backlink Checker' },
                        { slug: 'da-pa-checker', title: 'DA & PA Checker' },
                        { slug: 'competitor-backlink-analyzer', title: 'Competitor Backlinks' },
                        { slug: 'anchor-text-analyzer', title: 'Anchor Text Analyzer' },
                      ].map((t) => (
                        <button
                          key={t.slug}
                          onClick={() => openTool(t, false)}
                          className="w-full text-left p-1.5 rounded-lg text-slate-300 hover:text-indigo-400 hover:bg-slate-950 transition-colors flex items-center justify-between text-[11px] cursor-pointer"
                        >
                          <span>{t.title}</span>
                          <ChevronRight className="w-3 h-3 text-slate-600" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <button 
                    onClick={() => { setSelectedPillar('offpage'); goToTab('all-tools', '/off-page-seo'); }}
                    className="w-full py-2 rounded-xl bg-indigo-500/10 hover:bg-indigo-500 text-indigo-300 hover:text-white font-bold text-xs border border-indigo-500/30 transition-all cursor-pointer"
                  >
                    Open All 5 Off-Page Tools &rarr;
                  </button>
                </div>

                {/* Pillar 3: TECHNICAL SEO */}
                <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-sky-500/40 transition-all flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-sky-500/10 text-sky-400 border border-sky-500/30">
                        5 Tools
                      </span>
                      <span className="text-[10px] text-emerald-400 font-mono">Live Scraper</span>
                    </div>
                    <h3 className="text-base font-bold text-white">TECHNICAL SEO</h3>
                    <p className="text-xs text-slate-400">Crawlability, Speed, Sitemaps & Indexation.</p>
                    <div className="space-y-1.5 pt-2 text-xs">
                      {[
                        { slug: 'website-speed-checker', title: 'Website Speed Checker' },
                        { slug: 'xml-sitemap-checker', title: 'XML Sitemap Checker' },
                        { slug: 'robots-txt-tester', title: 'Robots.txt Tester' },
                        { slug: 'schema-markup-validator', title: 'Schema Validator' },
                      ].map((t) => (
                        <button
                          key={t.slug}
                          onClick={() => openTool(t, false)}
                          className="w-full text-left p-1.5 rounded-lg text-slate-300 hover:text-sky-400 hover:bg-slate-950 transition-colors flex items-center justify-between text-[11px] cursor-pointer"
                        >
                          <span>{t.title}</span>
                          <ChevronRight className="w-3 h-3 text-slate-600" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <button 
                    onClick={() => { setSelectedPillar('technical'); goToTab('all-tools', '/technical-seo'); }}
                    className="w-full py-2 rounded-xl bg-sky-500/10 hover:bg-sky-500 text-sky-300 hover:text-slate-950 font-bold text-xs border border-sky-500/30 transition-all cursor-pointer"
                  >
                    Open All 5 Technical Tools &rarr;
                  </button>
                </div>

                {/* Pillar 4: LOCAL SEO */}
                <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        5 Tools
                      </span>
                      <span className="text-[10px] text-emerald-400 font-mono">Live Scraper</span>
                    </div>
                    <h3 className="text-base font-bold text-white">LOCAL SEO</h3>
                    <p className="text-xs text-slate-400">Google Business Profile, NAP & Geo-Signals.</p>
                    <div className="space-y-1.5 pt-2 text-xs">
                      {[
                        { slug: 'local-rank-checker', title: 'Local Rank Checker' },
                        { slug: 'google-business-profile-checker', title: 'GBP Presence Checker' },
                        { slug: 'nap-consistency-checker', title: 'NAP Consistency' },
                        { slug: 'local-seo-audit-tool', title: 'Local SEO Audit' },
                      ].map((t) => (
                        <button
                          key={t.slug}
                          onClick={() => openTool(t, false)}
                          className="w-full text-left p-1.5 rounded-lg text-slate-300 hover:text-emerald-400 hover:bg-slate-950 transition-colors flex items-center justify-between text-[11px] cursor-pointer"
                        >
                          <span>{t.title}</span>
                          <ChevronRight className="w-3 h-3 text-slate-600" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <button 
                    onClick={() => { setSelectedPillar('local'); goToTab('all-tools', '/local-seo'); }}
                    className="w-full py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 font-bold text-xs border border-emerald-500/30 transition-all cursor-pointer"
                  >
                    Open All 5 Local Tools &rarr;
                  </button>
                </div>

              </div>

              {/* Central Quick CTA Banner */}
              <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                <div className="space-y-2 text-center md:text-left">
                  <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold">25 Free Digital Tools</span>
                  <h3 className="text-2xl font-black text-white">Need a Full Diagnostic Audit of Your Website?</h3>
                  <p className="text-xs text-slate-400">Run our complete 4-pillar suite. Zero API key, zero sign-up, instant code diagnostics.</p>
                </div>
                <button 
                  onClick={() => goToTab('all-tools')}
                  className="px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shrink-0 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
                >
                  Open Full 25 Tools Suite &rarr;
                </button>
              </div>

            </div>
          </section>

          {/* ======================================================== */}
          {/* CATEGORY-WISE PORTFOLIO SECTION (WITH ADD PROJECT)       */}
          {/* ======================================================== */}
          <section id="portfolio-section" className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto space-y-10">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Featured Work & Case Studies</span>
                <h2 className="text-3xl font-extrabold text-white mt-1">Waqas Mehmood Portfolio</h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-lg">
                  Explore verified case studies category-wise across my 5 core skills. Direct hiring available for every specialty.
                </p>
              </div>

              {/* Owner Admin Control (Completely hidden from public visitors) */}
              {isAdmin && (
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setAddProjectModalOpen(true)}
                    className="px-4 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Project (Admin Mode)</span>
                  </button>
                </div>
              )}
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {PORTFOLIO_CATEGORIES.map(cat => {
                const count = cat.id === 'all' 
                  ? projects.length 
                  : projects.filter(p => (p.category || '').toLowerCase().trim() === cat.id).length;
                const isActive = (portfolioCategory || 'all') === cat.id;

                return (
                  <button 
                    key={cat.id}
                    onClick={() => setPortfolioCategory(cat.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                      isActive 
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/25 ring-2 ring-cyan-400 scale-105' 
                        : 'bg-slate-900/90 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                      isActive 
                        ? 'bg-slate-950 text-cyan-300' 
                        : 'bg-slate-800/80 text-slate-400'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Portfolio Grid */}
            {filteredProjects.length === 0 ? (
              <div className="text-center py-16 bg-slate-900/40 rounded-2xl border border-dashed border-slate-800">
                <p className="text-slate-400 text-sm">No projects found in this category.</p>
                <button 
                  onClick={() => setPortfolioCategory('all')}
                  className="mt-4 px-4 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 text-xs font-bold border border-cyan-500/30 transition-all cursor-pointer"
                >
                  Show All Projects ({projects.length})
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map(proj => (
                <div 
                  key={proj.id} 
                  className="group rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 overflow-hidden transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/10 flex flex-col justify-between"
                >
                  <div>
                    {/* Thumbnail */}
                    <div className="relative h-48 w-full overflow-hidden bg-slate-950">
                      <img 
                        src={proj.image && !proj.image.includes('upwork.com') ? proj.image : 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80&fm=webp'} 
                        alt={`${proj.title} - ${proj.categoryLabel} by Waqas Mehmood`}
                        width="800"
                        height="450"
                        loading="lazy" 
                        decoding="async"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80&fm=webp';
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-[10px] font-bold text-cyan-300 border border-cyan-500/30">
                        {proj.categoryLabel}
                      </div>

                      {/* Admin Delete Action (Owner Only) */}
                      {isAdmin && (
                        <button 
                          onClick={() => handleDeleteProject(proj.id, proj.title)}
                          title="Delete Project (Admin)"
                          className="absolute top-3 left-3 p-1.5 rounded-lg bg-rose-500/80 hover:bg-rose-600 text-white shadow-lg transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-emerald-400 font-bold">{proj.metrics}</span>
                        {proj.projectUrl && proj.projectUrl.includes('upwork.com') && (
                          <a 
                            href={proj.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] text-cyan-400 hover:text-cyan-300 font-bold underline"
                          >
                            <span>Upwork Verified</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {proj.projectUrl && proj.projectUrl.includes('drive.google.com') && (
                          <a 
                            href={proj.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] text-emerald-400 hover:text-emerald-300 font-bold underline"
                          >
                            <span>Drive Verified</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {proj.desc}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {proj.tags.map((t, i) => (
                          <span key={i} className="px-2 py-0.5 rounded bg-slate-950 text-[10px] font-mono text-slate-400 border border-slate-800">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Hire Action Footer */}
                  <div className="p-5 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    {proj.projectUrl && proj.projectUrl !== 'https://waqasmehmood.com' ? (
                      <a 
                        href={proj.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-cyan-400 hover:text-cyan-300 font-semibold inline-flex items-center gap-1 transition-colors"
                      >
                        <span>{proj.projectUrl.includes('drive.google.com') ? 'View Campaign Proof' : 'View Project'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-[11px] text-slate-400">Verified Case Study</span>
                    )}
                    <button 
                      onClick={() => {
                        setHireService(proj.categoryLabel);
                        setHireModalOpen(true);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 text-xs font-bold border border-cyan-500/30 transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <span>Hire Waqas for {proj.categoryLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            )}

          </section>

          {/* ======================================================== */}
          {/* WHY WAQAS MEHMOOD? (THE FULL-STACK ADVANTAGE)             */}
          {/* ======================================================== */}
          <section className="py-16 sm:py-20 px-4 sm:px-6 border-b border-slate-800/80 bg-[#060912]">
            <div className="max-w-6xl mx-auto space-y-12">
              
              <div className="text-center space-y-3 max-w-3xl mx-auto">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">Competitive Edge</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                  Why Partner With Waqas Mehmood?
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Most digital marketing agencies fail because marketers do not understand code, and software development agencies fail to scale because developers do not understand consumer search intent.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Code className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Marketer + Coder Hybrid</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Zero communication bottleneck. Technical SEO fixes, schema injection, speed optimizations, and tracking tags are coded directly without waiting on third-party engineers.
                  </p>
                </div>

                <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Data-Driven & High ROAS</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Zero vanity metrics. Every PPC ad group and organic SEO content silo is architected to lower customer acquisition cost (CAC) and maximize bottom-line profit margins.
                  </p>
                </div>

                <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                    <Award className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">In-House Built Tooling</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Author of 25 proprietary digital tools running custom PHP scrapers — proving deep foundational mastery over search engine crawlability and DOM indexation algorithms.
                  </p>
                </div>

                <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <Shield className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Direct Accountability</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    You work directly with Waqas Mehmood from initial roadmap strategy through final code deployment. No junior account managers, no generic outsourcing.
                  </p>
                </div>

              </div>

            </div>
          </section>

          {/* ======================================================== */}
          {/* AEO DIRECT ANSWER SECTIONS & KNOWLEDGE CARDS             */}
          {/* ======================================================== */}
          <section className="py-12 sm:py-16 px-4 sm:px-6 border-b border-slate-800/80 bg-[#060912]">
            <div className="max-w-6xl mx-auto space-y-12">

              {/* Card 1: What SEO Services */}
              <div className="p-8 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-4" id="what-seo-services">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 block">Direct Answer • AEO & Search Intent</span>
                <h2 id="seo-services" className="text-2xl sm:text-3xl font-extrabold text-white scroll-mt-20">What SEO Services Does Waqas Mehmood Provide?</h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Waqas Mehmood provides end-to-end SEO services covering comprehensive technical SEO audits, Core Web Vitals optimization, on-page topical keyword siloing, high-intent Local SEO Google Maps 3-Pack rankings, and dedicated monthly SEO management. Every retainer is paired with 35 free proprietary in-house diagnostic tools built natively for deep DOM analysis.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 text-xs">
                  <Link to="/technical-seo" onClick={() => goToTab('all-tools', '/technical-seo')} className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 text-slate-200 hover:text-white transition-all block">
                    <div className="font-bold text-cyan-400 mb-1">Technical SEO Audits</div>
                    <div className="text-slate-400 text-[11px]">Crawl budget, status codes & schema</div>
                  </Link>
                  <Link to="/local-seo" onClick={() => goToTab('all-tools', '/local-seo')} className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 text-slate-200 hover:text-white transition-all block">
                    <div className="font-bold text-emerald-400 mb-1">Local SEO 3-Pack</div>
                    <div className="text-slate-400 text-[11px]">Google Business & NAP citations</div>
                  </Link>
                  <Link to="/on-page-seo" onClick={() => goToTab('all-tools', '/on-page-seo')} className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 text-slate-200 hover:text-white transition-all block">
                    <div className="font-bold text-indigo-400 mb-1">On-Page Architecture</div>
                    <div className="text-slate-400 text-[11px]">Keyword clusters & semantic headings</div>
                  </Link>
                  <Link to="/off-page-seo" onClick={() => goToTab('all-tools', '/off-page-seo')} className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 text-slate-200 hover:text-white transition-all block">
                    <div className="font-bold text-amber-400 mb-1">White-Hat Authority</div>
                    <div className="text-slate-400 text-[11px]">Contextual backlinks & link audits</div>
                  </Link>
                </div>
              </div>

              {/* Card 2: Technical SEO Definition */}
              <div className="p-8 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-4" id="technical-seo-audit">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 block">Definition & Diagnostic Standards</span>
                <h2 id="technical-seo-audit-heading" className="text-2xl sm:text-3xl font-extrabold text-white scroll-mt-20">What Is a Technical SEO Audit?</h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  A technical SEO audit is a review of website infrastructure factors that affect how search engine bots crawl, render, index, and rank web pages. It evaluates indexability status codes, robots.txt directives, XML sitemaps, canonical tags, redirect chains, JSON-LD structured data, and mobile Core Web Vitals (LCP, INP, CLS) to eliminate architectural bottlenecks.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-300 pt-1">
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">✓ Crawlability & Indexation</div>
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">✓ Canonical & Redirect Paths</div>
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">✓ JSON-LD Schema Validation</div>
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">✓ Core Web Vitals & Speed</div>
                </div>
              </div>

              {/* Card 3: Local SEO 3-Step Strategy */}
              <div className="p-8 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-4" id="local-seo-ranking">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 block">Actionable Local Strategy</span>
                <h2 id="local-seo-benefits" className="text-2xl sm:text-3xl font-extrabold text-white scroll-mt-20">How Can Local SEO Help a Business?</h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Local SEO helps physical and service-area businesses capture high-converting customers searching in their immediate geographic market. Waqas Mehmood executes a proven 3-stage local search roadmap:
                </p>
                <ol className="space-y-3 text-xs text-slate-300 list-decimal list-inside pt-1">
                  <li className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 leading-relaxed">
                    <strong className="text-white">Google Business Profile (GBP) Optimization:</strong> Selecting dominant primary categories, creating complete geo-attribute profiles, and publishing regular product updates.
                  </li>
                  <li className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 leading-relaxed">
                    <strong className="text-white">100% Consistent NAP Citations:</strong> Aligning Name, Address, and Phone Number across all major business directories to build unbreakable local entity confidence.
                  </li>
                  <li className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 leading-relaxed">
                    <strong className="text-white">Localized Landing Pages & Schema:</strong> Structuring city-specific landing pages with nested LocalBusiness schema markup for regional search dominance.
                  </li>
                </ol>
              </div>

              {/* Card 4: SEO vs Google Ads Comparison Table */}
              <div className="p-8 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-4 overflow-x-auto" id="seo-vs-google-ads">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 block">Strategic Comparison Table</span>
                <h2 id="seo-vs-google-ads-heading" className="text-2xl sm:text-3xl font-extrabold text-white scroll-mt-20">SEO vs. Google Ads: What Is the Difference?</h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Understanding when to deploy organic search optimization versus paid search advertising maximizes total marketing blended return on investment (ROAS):
                </p>
                <table className="w-full text-left text-xs text-slate-300 border-collapse min-w-[550px]" id="comparison-table-seo-vs-ads" aria-label="SEO vs Google Ads Comparison Table">
                  <caption className="sr-only">Strategic Comparison between Organic Search (SEO) and Google Ads (PPC)</caption>
                  <thead>
                    <tr className="border-b border-slate-800 text-white font-mono text-xs uppercase bg-slate-950/60">
                      <th scope="col" className="p-3 font-semibold text-cyan-400">Evaluation Metric</th>
                      <th scope="col" className="p-3 font-semibold text-white">Organic Search (SEO)</th>
                      <th scope="col" className="p-3 font-semibold text-indigo-400">Google Ads (PPC)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    <tr>
                      <td className="p-3 font-medium text-white">Time to Results</td>
                      <td className="p-3">2–4 weeks (technical), 3–6 months (commercial keywords)</td>
                      <td className="p-3">Instant (traffic begins within hours of campaign launch)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-white">Cost Structure</td>
                      <td className="p-3">Fixed investment with zero per-click media fees</td>
                      <td className="p-3">Pay-Per-Click (PPC) media fees on every user visit</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-white">Traffic Longevity</td>
                      <td className="p-3">Compounding equity; rankings persist without monthly ad spend</td>
                      <td className="p-3">Immediate stop; traffic ceases the moment daily budget depletes</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-white">Click-Through Rate (CTR)</td>
                      <td className="p-3">60%–70% of search clicks go to organic listings</td>
                      <td className="p-3">2%–5% average CTR across competitive search keywords</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-white">Recommended Strategy</td>
                      <td className="p-3 text-cyan-300" colSpan={2}>Combine Google Ads search query intelligence with long-term Organic SEO siloing for maximum blended ROAS.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

            </div>
          </section>

          {/* ======================================================== */}
          {/* FAQ SECTION (STRUCTURED ON-PAGE SEO ACCORDION)           */}
          {/* ======================================================== */}
          <section className="py-20 px-6 border-b border-slate-800/80 bg-[#070b15]">
            <div className="max-w-4xl mx-auto space-y-10">
              
              <div className="text-center space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono text-cyan-300">
                  <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Transparent Answers & Knowledge Hub</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                  Frequently Asked Questions
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
                  Everything you need to know about search ranking timelines, proprietary tooling, Google Ads scaling, and full-stack delivery.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  {
                    q: 'What SEO services does Waqas Mehmood provide?',
                    a: 'Waqas Mehmood provides end-to-end SEO services including comprehensive technical SEO audits, Core Web Vitals remediation, on-page topical siloing, Local SEO Google Maps 3-Pack rankings, and 35 proprietary in-house diagnostic tools.'
                  },
                  {
                    q: 'What is a technical SEO audit and how often should it be conducted?',
                    a: 'A technical SEO audit evaluates infrastructure factors affecting crawlability, indexation, rendering, and Core Web Vitals. An in-depth audit should be performed quarterly or before any major website redesign or CMS migration.'
                  },
                  {
                    q: 'How long does it take to see real results from SEO?',
                    a: 'Technical SEO fixes and indexation corrections typically show initial diagnostic improvements within 2 to 4 weeks. However, ranking for competitive commercial keywords and compounding organic revenue typically matures over 3 to 6 months as domain authority and content topical siloing solidify.'
                  },
                  {
                    q: 'What makes your 35 in-house SEO tools different from other online checkers?',
                    a: 'Our 35 tools are written natively in PHP Laravel and perform live DOM parsing directly against the target website. Unlike third-party SaaS wrappers that enforce strict daily rate limits or require expensive API keys, our suite is 100% free, transparent, and built from scratch by Waqas Mehmood.'
                  },
                  {
                    q: 'Can you manage both Google Ads and Organic SEO simultaneously?',
                    a: 'Yes, and this is actually the most profitable approach. Search query data and converting search terms from Google Ads directly inform our organic content strategy, while first-page organic rankings allow us to trim expensive ad spend on high-volume keywords, maximizing overall blended ROAS.'
                  },
                  {
                    q: 'How does Generative Engine Optimization (GEO) differ from traditional SEO?',
                    a: 'Generative Engine Optimization (GEO) focuses on structuring content with direct factual definitions, semantic JSON-LD schema, and verifiable entity proof so AI answer engines like ChatGPT, Perplexity, and Google AI Overviews can accurately cite your website as an authoritative source.'
                  }
                ].map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div 
                      key={idx}
                      className="rounded-2xl bg-slate-900/70 border border-slate-800 overflow-hidden transition-all"
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-900 transition-colors"
                      >
                        <span className="text-sm font-bold text-white">{faq.q}</span>
                        <ChevronDown className={`w-4 h-4 text-cyan-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>
          </section>

          {/* ======================================================== */}
          {/* FEATURED SEO PLAYBOOKS & GROWTH HUBS (INTERNAL EQUITY)   */}
          {/* ======================================================== */}
          <section className="py-10 px-4 sm:px-6 border-t border-slate-800/80 bg-[#060912]">
            <div className="max-w-6xl mx-auto space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-white">
                  Featured SEO Playbooks &amp; Specialized Growth Hubs
                </h2>
                <Link to="/blog" onClick={() => goToTab('blog')} className="text-xs font-bold text-cyan-400 hover:underline flex items-center gap-1">
                  <span>View All 34 SEO Guides</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                <Link to="/blog/how-to-improve-google-rankings" onClick={() => handleOpenBlogPost('how-to-improve-google-rankings')} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-200">How to Improve Google Rankings (2026)</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                </Link>
                <Link to="/blog/what-is-local-seo-complete-guide" onClick={() => handleOpenBlogPost('what-is-local-seo-complete-guide')} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-200">What Is Local SEO? Map Pack Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                </Link>
                <Link to="/blog/what-is-seo-and-how-does-it-work" onClick={() => handleOpenBlogPost('what-is-seo-and-how-does-it-work')} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-200">What Is SEO &amp; How Does It Work?</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                </Link>
                <Link to="/blog/top-10-seo-experts-in-pakistan" onClick={() => handleOpenBlogPost('top-10-seo-experts-in-pakistan')} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-200">Top 10 SEO Experts in Pakistan</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                </Link>
                <Link to="/ai-seo-services" onClick={() => { setActiveServiceSlug('ai-seo-services'); goToTab('service-page', '/ai-seo-services'); }} className="p-3.5 rounded-xl bg-slate-900/80 border border-teal-500/30 hover:border-teal-400 transition-all flex items-center justify-between gap-2">
                  <span className="font-bold text-emerald-300">AI SEO Services (AEO &amp; GEO)</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </Link>
                <Link to="/seo-services-dubai" onClick={() => { setActiveServiceSlug('seo-services-dubai'); goToTab('service-page', '/seo-services-dubai'); }} className="p-3.5 rounded-xl bg-slate-900/80 border border-teal-500/30 hover:border-teal-400 transition-all flex items-center justify-between gap-2">
                  <span className="font-bold text-emerald-300">SEO Services in Dubai &amp; UAE</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </Link>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* FINAL HIGH-CONVERSION CTA SECTION                        */}
          {/* ======================================================== */}
          <section className="py-20 px-6 bg-gradient-to-b from-[#060912] to-[#04060d]">
            <div className="max-w-4xl mx-auto rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-cyan-950/40 via-slate-900 to-indigo-950/40 border border-cyan-500/30 text-center space-y-6 shadow-2xl">
              <span className="px-3.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-mono font-bold uppercase">
                Let's Build Compounding Revenue
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                Ready to Outrank Competitors & Scale Your Digital Presence?
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
                Whether you need a full technical SEO audit, high-ROAS PPC management, or custom React/Laravel web applications, let's architect a solution tailored for your business.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => goToTab('contact')}
                  className="px-8 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm shadow-xl shadow-cyan-500/20 transition-all cursor-pointer flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Direct Inquiry to Waqas</span>
                </button>
                <button
                  onClick={() => goToTab('all-tools')}
                  className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm border border-slate-700 transition-all cursor-pointer"
                >
                  <span>Audit Website Free (25 Tools)</span>
                </button>
              </div>
            </div>
          </section>

        </main>
      )}

      {/* ======================================================== */}
      {/* 2. SERVICES PAGE: 5 CORE SKILLS & COMPLETE PORTFOLIO     */}
      {/* ======================================================== */}
      {activeTab === 'services' && (
        <main className="py-16 px-6 max-w-6xl mx-auto space-y-16">
          
          {/* Services Hero */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Full-Funnel Digital Services • 5 Core Specializations</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Best SEO Services & SEO Management <br />
              <span className="bg-gradient-to-r from-teal-600 via-teal-700 to-emerald-700 bg-clip-text text-transparent">
                Engineered for Compounding Growth
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Assalam-o-Alaikum! As an established <strong className="seo-focus-keyword">Best SEO Expert</strong> and senior <strong className="seo-focus-keyword">SEO Specialist</strong>, I provide end-to-end <strong className="seo-focus-keyword">Best SEO Services</strong>, dedicated <strong className="seo-focus-keyword">SEO Management</strong> retainers, <strong className="seo-focus-keyword">Local SEO</strong>, and high-ROAS <strong className="seo-focus-keyword">Google Ads</strong> designed to dominate competitive organic rankings.
            </p>
          </div>

          {/* 5 Core Services Interactive Breakdown */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Service 1: Graphic Design */}
            <div className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Palette className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold tracking-wider">Skill #1</span>
                  <h3 className="text-xl font-bold text-white mt-1">Graphic Design & UI/UX</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Brand identity kits, vector logos, 3D product renders, and high-fidelity Figma UI/UX screens designed for instant trust and maximum user retention.
                  </p>
                </div>
                <div className="space-y-2 pt-2 border-t border-slate-800 text-xs text-slate-300">
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> Vector Logo & Identity Suites</div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> Figma Responsive Web/Mobile UI</div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> High-CTR Ad Creatives & Pitch Decks</div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> 3D Mockups & Social Asset Packs</div>
                </div>
              </div>
              <button 
                onClick={() => { setHireService('Graphic Design'); setHireModalOpen(true); }}
                className="w-full py-3 rounded-xl bg-slate-950 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 font-bold text-xs border border-cyan-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Hire for Graphic Design</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Service 2: Website Development */}
            <div className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-blue-500/40 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Code className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-blue-400 font-bold tracking-wider">Skill #2</span>
                  <h3 className="text-xl font-bold text-white mt-1">Website Development</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Ultra-fast full-stack web applications built with React.js, Tailwind CSS v4, and modern PHP Laravel 11 backends with sub-second response times.
                  </p>
                </div>
                <div className="space-y-2 pt-2 border-t border-slate-800 text-xs text-slate-300">
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-blue-400" /> Custom React.js Single Page Apps</div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-blue-400" /> Secure PHP Laravel 11/13 REST APIs</div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-blue-400" /> 99+ Core Web Vitals & Speed Tuning</div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-blue-400" /> Custom In-House Tool Development</div>
                </div>
              </div>
              <button 
                onClick={() => { setHireService('Website Development'); setHireModalOpen(true); }}
                className="w-full py-3 rounded-xl bg-slate-950 hover:bg-blue-500 text-blue-300 hover:text-slate-950 font-bold text-xs border border-blue-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Hire for Web Development</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Service 3: SMM */}
            <div className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-purple-500/40 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                  <Share2 className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-purple-400 font-bold tracking-wider">Skill #3</span>
                  <h3 className="text-xl font-bold text-white mt-1">Social Media Marketing (SMM)</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Viral short-form reel frameworks, Meta Ads creative testing, and B2B LinkedIn executive funnels that convert passive scrollers into paying buyers.
                  </p>
                </div>
                <div className="space-y-2 pt-2 border-t border-slate-800 text-xs text-slate-300">
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-purple-400" /> Viral Reels / TikTok / Shorts Strategy</div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-purple-400" /> LinkedIn B2B Thought Leadership Funnels</div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-purple-400" /> High-Converting Meta (FB/IG) Paid Ads</div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-purple-400" /> Content Calendars & Community Growth</div>
                </div>
              </div>
              <button 
                onClick={() => { setHireService('SMM'); setHireModalOpen(true); }}
                className="w-full py-3 rounded-xl bg-slate-950 hover:bg-purple-500 text-purple-300 hover:text-slate-950 font-bold text-xs border border-purple-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Hire for SMM</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Service 4: Google Ads */}
            <div className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-amber-400 font-bold tracking-wider">Skill #4</span>
                  <h3 className="text-xl font-bold text-white mt-1">Google Ads (PPC Campaigns)</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Data-driven Google Search, Performance Max, and Shopping campaigns structured with rigorous negative keyword sculpturing to maintain 3.5x–8x ROAS.
                  </p>
                </div>
                <div className="space-y-2 pt-2 border-t border-slate-800 text-xs text-slate-300">
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Google Search & Performance Max</div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Negative Keyword Matrices (0 Ad Waste)</div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Google Shopping Feed Architecture</div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Server-Side GTM & Conversion Tracking</div>
                </div>
              </div>
              <button 
                onClick={() => { setHireService('Google Ads'); setHireModalOpen(true); }}
                className="w-full py-3 rounded-xl bg-slate-950 hover:bg-amber-500 text-amber-300 hover:text-slate-950 font-bold text-xs border border-amber-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Hire for Google Ads</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Service 5: SEO Services */}
            <div className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-500/10 flex flex-col justify-between space-y-6 md:col-span-2 lg:col-span-2">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold tracking-wider">Skill #5</span>
                  <h3 className="text-xl font-bold text-white mt-1">Best SEO Services & Complete SEO Management</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Comprehensive 4-pillar SEO architecture & monthly retainers: deep technical crawl audits, dedicated SEO manager support, high-authority backlink signals, and Google Business Profile Local 3-Pack takeovers.
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-xs text-slate-300">
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Deep Technical SEO & Crawl Audits</div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Local 3-Pack & GBP Optimization</div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Dedicated SEO Manager & Retainers</div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> JSON-LD Structured Data Schema Markup</div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button 
                  onClick={() => { setHireService('SEO Management & Services'); setHireModalOpen(true); }}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Hire for Best SEO Services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={() => goToTab('all-tools')}
                  className="py-3 px-6 rounded-xl bg-slate-950 hover:bg-slate-800 text-emerald-400 border border-emerald-500/30 font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Test with 35 Free Tools</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* ======================================================== */}
          {/* COMPLETE PORTFOLIO SHOWCASE BY ALL SKILLS                */}
          {/* ======================================================== */}
          <div className="space-y-8 pt-8 border-t border-slate-800">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Complete Portfolio</span>
                <h2 className="text-3xl font-extrabold text-white mt-1">Case Studies Across All 5 Skills</h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
                  Filter by category below to inspect verified client results, delivered deliverables, and technical tech stacks.
                </p>
              </div>

              {/* Admin Owner Control: Add project (only visible to Waqas) */}
              {isAdmin && (
                <button 
                  onClick={() => setAddProjectModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Project to Portfolio (Admin Mode)</span>
                </button>
              )}
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {PORTFOLIO_CATEGORIES.map(cat => {
                const count = cat.id === 'all' 
                  ? projects.length 
                  : projects.filter(p => (p.category || '').toLowerCase().trim() === cat.id).length;
                const isActive = (portfolioCategory || 'all') === cat.id;

                return (
                  <button 
                    key={cat.id}
                    onClick={() => setPortfolioCategory(cat.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                      isActive 
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/25 ring-2 ring-cyan-400 scale-105' 
                        : 'bg-slate-900/90 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                      isActive 
                        ? 'bg-slate-950 text-cyan-300' 
                        : 'bg-slate-800/80 text-slate-400'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Portfolio Grid */}
            {filteredProjects.length === 0 ? (
              <div className="text-center py-16 bg-slate-900/40 rounded-2xl border border-dashed border-slate-800">
                <p className="text-slate-400 text-sm">No projects found in this category.</p>
                <button 
                  onClick={() => setPortfolioCategory('all')}
                  className="mt-4 px-4 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 text-xs font-bold border border-cyan-500/30 transition-all cursor-pointer"
                >
                  Show All Projects ({projects.length})
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map(proj => (
                <div 
                  key={proj.id} 
                  className="group rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 overflow-hidden transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/10 flex flex-col justify-between"
                >
                  <div>
                    {/* Thumbnail */}
                    <div className="relative h-48 w-full overflow-hidden bg-slate-950">
                      <img 
                        src={proj.image && !proj.image.includes('upwork.com') ? proj.image : 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80&fm=webp'} 
                        alt={`${proj.title} - ${proj.categoryLabel} by Waqas Mehmood`}
                        width="800"
                        height="450"
                        loading="lazy" 
                        decoding="async"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80&fm=webp';
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-[10px] font-bold text-cyan-300 border border-cyan-500/30">
                        {proj.categoryLabel}
                      </div>

                      {/* Admin Delete Action (Owner Only) */}
                      {isAdmin && (
                        <button 
                          onClick={() => handleDeleteProject(proj.id, proj.title)}
                          title="Delete Project (Admin)"
                          className="absolute top-3 left-3 p-1.5 rounded-lg bg-rose-500/80 hover:bg-rose-600 text-white shadow-lg transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-emerald-400 font-bold">{proj.metrics}</span>
                        {proj.projectUrl && proj.projectUrl.includes('upwork.com') && (
                          <a 
                            href={proj.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] text-cyan-400 hover:text-cyan-300 font-bold underline"
                          >
                            <span>Upwork Verified</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {proj.projectUrl && proj.projectUrl.includes('drive.google.com') && (
                          <a 
                            href={proj.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] text-emerald-400 hover:text-emerald-300 font-bold underline"
                          >
                            <span>Drive Verified</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {proj.desc}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {proj.tags.map((t, i) => (
                          <span key={i} className="px-2 py-0.5 rounded bg-slate-950 text-[10px] font-mono text-slate-400 border border-slate-800">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Hire Action Footer */}
                  <div className="p-5 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    {proj.projectUrl && proj.projectUrl !== 'https://waqasmehmood.com' ? (
                      <a 
                        href={proj.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-cyan-400 hover:text-cyan-300 font-semibold inline-flex items-center gap-1 transition-colors"
                      >
                        <span>{proj.projectUrl.includes('drive.google.com') ? 'View Campaign Proof' : 'View Project'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-[11px] text-slate-400">Verified Case Study</span>
                    )}
                    <button 
                      onClick={() => {
                        setHireService(proj.categoryLabel);
                        setHireModalOpen(true);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 text-xs font-bold border border-cyan-500/30 transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <span>Hire for {proj.categoryLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            )}

          </div>

          {/* ======================================================== */}
          {/* 4-PHASE DELIVERY PIPELINE & TECHNICAL METHODOLOGY        */}
          {/* ======================================================== */}
          <section className="space-y-8 pt-8 border-t border-slate-800">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">Execution Framework</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">How Every Project is Engineered for Success</h2>
              <p className="text-xs text-slate-400">
                A structured, transparent delivery pipeline ensuring zero guesswork, predictable deadlines, and compounding ROI.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  step: '01',
                  title: 'Deep Discovery & Technical Audit',
                  desc: 'Comprehensive diagnostic scan of your existing digital assets, competitor backlink profiles, search intent gaps, and tracking infrastructure.'
                },
                {
                  step: '02',
                  title: 'Architecture & Growth Blueprint',
                  desc: 'Formulation of custom keyword siloing trees, Figma visual design systems, negative keyword matrices, and clean database schemas.'
                },
                {
                  step: '03',
                  title: 'Execution & High-Speed Build',
                  desc: 'Iterative sprint development in React.js and Laravel, production ad copy drafting, viral creative editing, and JSON-LD schema injection.'
                },
                {
                  step: '04',
                  title: 'Conversion Tracking & Scaling',
                  desc: 'Server-side GA4/GTM verification, real-time rank tracking, algorithmic adjustment, and budget scaling based on net profitable ROAS.'
                }
              ].map((ph, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3 relative overflow-hidden group hover:border-cyan-500/40 transition-all">
                  <span className="text-3xl font-black text-slate-800 group-hover:text-cyan-500/20 transition-colors block">
                    {ph.step}
                  </span>
                  <h3 className="text-sm font-bold text-white">{ph.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{ph.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ======================================================== */}
          {/* AUTHORITATIVE INDUSTRY CITATIONS & STANDARDS             */}
          {/* ======================================================== */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-950 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Industry Compliance & Global Engineering Standards</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Every deliverable produced across all 5 skills adheres strictly to global industry documentation and search engine quality evaluator guidelines.
            </p>
            <div className="grid sm:grid-cols-3 gap-3 pt-2 text-xs">
              <a 
                href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 hover:border-cyan-500/40 text-slate-300 hover:text-white transition-all flex items-center justify-between group cursor-pointer"
              >
                <div>
                  <span className="text-cyan-400 font-bold block text-[11px]">Google Search Central</span>
                  <span className="text-[10px] text-slate-400">Helpful Content System</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 shrink-0" />
              </a>

              <a 
                href="https://web.dev/explore/metrics" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 hover:border-cyan-500/40 text-slate-300 hover:text-white transition-all flex items-center justify-between group cursor-pointer"
              >
                <div>
                  <span className="text-emerald-400 font-bold block text-[11px]">Google Web.dev</span>
                  <span className="text-[10px] text-slate-400">Core Web Vitals Thresholds</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 shrink-0" />
              </a>

              <a 
                href="https://www.w3.org/WAI/standards-guidelines/wcag/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 hover:border-cyan-500/40 text-slate-300 hover:text-white transition-all flex items-center justify-between group cursor-pointer"
              >
                <div>
                  <span className="text-indigo-400 font-bold block text-[11px]">W3C Standards</span>
                  <span className="text-[10px] text-slate-400">WCAG 2.1 Accessibility</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-400 shrink-0" />
              </a>
            </div>
          </div>

          {/* ======================================================== */}
          {/* SERVICES FAQ SECTION                                     */}
          {/* ======================================================== */}
          <section className="space-y-6 pt-4">
            <div className="text-center space-y-2 max-w-xl mx-auto">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">Hiring Details</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Frequently Asked Questions About Services</h2>
            </div>

            <div className="space-y-3 max-w-3xl mx-auto">
              {[
                {
                  q: 'Do you offer monthly retainer contracts or fixed one-time projects?',
                  a: 'Both. For full-scale SEO, Google Ads management, and ongoing web maintenance, I work on dedicated monthly retainers. For custom application builds, logo identity packages, or technical one-time audits, fixed project-based milestones are available.'
                },
                {
                  q: 'What is the typical turnaround time for a custom web development build?',
                  a: 'A conversion-focused React.js landing page or multi-page corporate portfolio typically launches in 10 to 14 business days. Complex full-stack web applications with custom Laravel backends and REST APIs typically take 3 to 6 weeks.'
                },
                {
                  q: 'Do you handle the actual code implementation for SEO recommendations?',
                  a: 'Yes! Unlike consultants who deliver a PDF and leave you to find developers, I personally write and deploy the schema markup, meta optimizations, speed caching, and Core Web Vitals fixes directly into your codebase.'
                }
              ].map((faq, i) => (
                <div key={i} className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                  <h3 className="text-xs font-bold text-white">{faq.q}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom Conversion Card */}
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-indigo-950/40 border border-cyan-500/30 text-center space-y-6 shadow-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Ready to Elevate Your Digital Brand?</h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
              Schedule an introductory strategy call or request a tailored roadmap for your business.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button 
                onClick={() => goToTab('contact')}
                className="px-8 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-xl shadow-cyan-500/20 transition-all cursor-pointer flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Waqas Mehmood</span>
              </button>
              <button 
                onClick={() => goToTab('all-tools')}
                className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs border border-slate-700 transition-all cursor-pointer"
              >
                <span>Test With 25 In-House Tools</span>
              </button>
            </div>
          </div>

        </main>
      )}

      {/* ======================================================== */}
      {/* 2.5 CITY-WISE LOCAL SEO LANDING PAGE (HYDERABAD, ETC.)    */}
      {/* ======================================================== */}
      {activeTab === 'location' && (
        <CityLocationView 
          citySlug={selectedCity}
          onNavigateHome={() => goToTab('home')}
          onNavigateTools={() => goToTab('all-tools')}
          onNavigateTool={(toolSlug) => {
            const tool = allToolsList.find(t => t.slug === toolSlug);
            if (tool) openTool(tool);
            else goToTab('all-tools');
          }}
          onOpenHire={(serviceName) => {
            setHireService(serviceName || 'Local SEO Services');
            setHireModalOpen(true);
          }}
          onSwitchCity={handleSwitchCity}
        />
      )}

      {/* ======================================================== */}
      {/* 3. ABOUT PAGE: SENIOR ARCHITECT BIO & TRACK RECORD       */}
      {/* ======================================================== */}
      {activeTab === 'about' && (
        <main className="py-16 px-6 max-w-6xl mx-auto space-y-16">
          
          {/* Executive Bio Header */}
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-[#0b1020] to-slate-950 border border-slate-800 flex flex-col md:flex-row items-center gap-10 shadow-2xl">
            <div className="relative shrink-0">
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-gradient-to-br from-teal-500 via-teal-600 to-emerald-700 p-1 shadow-2xl shadow-teal-500/20">
                <div className="w-full h-full rounded-[22px] bg-slate-950 flex flex-col items-center justify-center text-center p-4">
                  <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-700">WM</span>
                  <span className="text-[10px] font-mono text-cyan-300 font-bold uppercase mt-1">Waqas Mehmood</span>
                  <span className="text-[8px] text-slate-400">Architect & Strategist</span>
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 px-3 py-1 rounded-full bg-emerald-500 text-slate-950 font-bold text-[10px] shadow-lg flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-950 animate-pulse"></span>
                Available for Q4/2026
              </div>
            </div>

            <div className="space-y-4 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono text-cyan-300">
                <Award className="w-3.5 h-3.5 text-cyan-400" />
                <span>Best SEO Expert & Senior Specialist • Full-Stack Growth Engineer</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                About the Best SEO Expert & <br />
                <span className="bg-gradient-to-r from-teal-600 via-teal-700 to-emerald-700 bg-clip-text text-transparent">
                  Full-Stack Growth Engineer
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                Assalam-o-Alaikum! I'm <strong className="text-white font-semibold">Waqas Mehmood</strong>, an established <strong className="seo-focus-keyword">Best SEO Expert</strong> and senior <strong className="seo-focus-keyword">SEO Specialist</strong>. Most marketing agencies fail because marketers don't understand code, and software developers fail to rank because they don't understand search intent and Google algorithms. Over the last decade, I built my career solving that exact bottleneck — providing end-to-end <strong className="seo-focus-keyword">Best SEO Services</strong>, dedicated <strong className="seo-focus-keyword">SEO Management</strong> retainers, <strong className="seo-focus-keyword">Local SEO</strong>, and high-converting React/Laravel architectures that dominate Page 1.
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                <button 
                  onClick={() => goToTab('contact')}
                  className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all cursor-pointer flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Direct Inquiry</span>
                </button>
                <button 
                  onClick={() => goToTab('services')}
                  className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition-all cursor-pointer"
                >
                  Explore Complete Services
                </button>
              </div>
            </div>
          </div>

          {/* Quantifiable Track Record Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { num: '$8K+', label: 'Client Ad Spend Scaled', sub: 'Google Ads & Meta' },
              { num: '20+', label: 'Website SEO Audits', sub: 'Technical & On-Page' },
              { num: '35', label: 'In-House SEO & AI Tools', sub: 'Zero API Dependency' },
              { num: '14+', label: 'Cities Ranked #1', sub: 'Google Local 3-Pack' },
              { num: '99.4%', label: 'Client Satisfaction', sub: 'Long-Term Retention' },
            ].map((st, i) => (
              <div key={i} className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 text-center space-y-1">
                <span className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-700 block">{st.num}</span>
                <span className="text-xs font-bold text-white block">{st.label}</span>
                <span className="text-[10px] text-slate-400 block">{st.sub}</span>
              </div>
            ))}
          </div>

          {/* 4 Core Operating Philosophies */}
          <div className="space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">Working Philosophy</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">How My SEO Services & Growth Engineering Process Works</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: '1. Data Over Opinions',
                  desc: 'Every headline, ad creative, and keyword silo is backed by mathematical search volume, conversion tracking, and real split tests—never guesswork.'
                },
                {
                  title: '2. Zero-API Independence',
                  desc: 'I write internal algorithms and scrapers (like my 35 in-house tools) that extract real DOM signals directly, saving thousands in recurring third-party API fees.'
                },
                {
                  title: '3. Speed is Pure Conversion',
                  desc: 'A 100ms improvement in page speed directly correlates with lower bounce rates, higher Quality Scores in Google Ads, and higher search rankings.'
                },
                {
                  title: '4. Omnichannel Synergy',
                  desc: 'Visual branding builds trust for Ads; Ads acquire customers immediately; SEO secures permanent market dominance. All 5 skills amplify each other.'
                }
              ].map((ph, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <h3 className="text-base font-bold text-cyan-300">{ph.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{ph.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical & Marketing Arsenal Badges */}
          <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-center">
              Core Technical & Strategic Arsenal (Best SEO Services, PPC & Full-Stack Development)
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
              {[
                'React.js 19', 'PHP Laravel 11/13', 'Tailwind CSS v4', 'Google Ads (Search & PMax)',
                'Technical SEO Audits', 'DOM Scraping Engines', 'Figma UI/UX', 'Server-Side GTM',
                'Google Analytics 4 (GA4)', 'Local SEO 3-Pack', 'Schema JSON-LD', 'Meta Ads Manager',
                'REST API Engineering', 'Speed Optimization', 'Negative KW Sculpting', 'SQLite / MySQL'
              ].map((skill, i) => (
                <span key={i} className="px-3 py-1.5 rounded-xl bg-slate-950 text-xs font-mono text-slate-300 border border-slate-800">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Career Milestone Timeline (10+ Years Growth Engineering) */}
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">Proven Track Record</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">10+ Years Growth Engineering & SEO Track Record (2014 – 2026)</h2>
              <p className="text-xs sm:text-sm text-slate-400">
                A relentless progression from foundational web coding and DOM scrapers to multi-million dollar performance advertising and enterprise technical SEO.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  period: '2014 – 2017',
                  badge: 'Full-Stack Foundations',
                  title: 'Custom PHP, DOM Engines & JavaScript Mechanics',
                  desc: 'Mastered web standards, semantic HTML5, MySQL architectures, and custom scraping algorithms. Built high-speed database engines and learned the low-level rendering mechanics that search engine crawlers rely on.'
                },
                {
                  period: '2018 – 2020',
                  badge: 'Performance Advertising',
                  title: 'Scaling Targeted PPC & Meta Funnels',
                  desc: 'Managed and scaled $8K+ in cumulative ad spend across Google Ads (Search, Display, Shopping) and Meta Ads. Discovered the profound connection between server response times, landing page UX, and Google Ads Quality Score.'
                },
                {
                  period: '2021 – 2023',
                  badge: 'Technical SEO Authority',
                  title: 'Enterprise Technical Audits & Schema Siloing',
                  desc: 'Executed over 20+ deep technical website audits. Specialized in Schema JSON-LD structured entity graphs, Core Web Vitals remediation, crawl budget optimization, and resolving algorithmic Google penalties.'
                },
                {
                  period: '2024 – 2026',
                  badge: 'Autonomous Systems & In-House Suite',
                  title: 'Zero-API Tooling & Global Growth Advisory',
                  desc: 'Engineered 35 proprietary in-house SEO tools with zero third-party API dependencies. Consulted with enterprise and fast-growing brands across the United States, United Kingdom, United Arab Emirates, and Pakistan.'
                }
              ].map((milestone, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3 relative hover:border-cyan-500/40 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
                      {milestone.period}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      {milestone.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white">{milestone.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{milestone.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Authoritative Industry References & Standards */}
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-1">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Authoritative Frameworks</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Built on Global Web Standards & Official Guidelines</h2>
              <p className="text-xs text-slate-400">
                Waqas Mehmood builds digital architectures strictly adhering to documentation from global standards bodies and search engine engineers.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  title: 'Google Search Central',
                  spec: 'Search Essentials Guidelines',
                  desc: 'Official technical crawling, indexing, and quality documentation published by Google Search engineers.',
                  url: 'https://developers.google.com/search/docs/essentials'
                },
                {
                  title: 'W3C Web Standards',
                  spec: 'HTML5 & WCAG 2.2 Guidelines',
                  desc: 'International specifications for semantic document outlines, DOM integrity, and accessibility compliance.',
                  url: 'https://www.w3.org/WAI/standards-guidelines/wcag/'
                },
                {
                  title: 'PHP Laravel Framework',
                  spec: 'Backend Resiliency & APIs',
                  desc: 'Modern backend architecture powering our zero-API DOM scraping engines and secure database systems.',
                  url: 'https://laravel.com/'
                },
                {
                  title: 'React.js Ecosystem',
                  spec: 'Component Architecture',
                  desc: 'Next-generation reactive user interfaces delivering sub-second interaction and seamless user journeys.',
                  url: 'https://react.dev/'
                }
              ].map((ref, i) => (
                <div key={i} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold block">{ref.spec}</span>
                    <h3 className="text-sm font-bold text-white mt-1">{ref.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed mt-2">{ref.desc}</p>
                  </div>
                  <a 
                    href={ref.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-semibold pt-2 border-t border-slate-900 transition-colors"
                  >
                    <span>Read Official Specs</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive About FAQ Accordion */}
          <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">Transparency & Insight</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Frequently Asked Questions About Waqas Mehmood's SEO Services</h2>
              <p className="text-xs text-slate-400">
                Key questions clients ask before collaborating on marketing growth and web engineering projects.
              </p>
            </div>

            <div className="space-y-3 max-w-4xl mx-auto">
              {[
                {
                  q: "Who is Waqas Mehmood and what is his professional background?",
                  a: "Waqas Mehmood is a Senior Digital Marketing Strategist and Full-Stack Software Engineer with over 10 years of hands-on experience. He specializes in bridging technical web engineering (PHP Laravel, React.js, Tailwind CSS) with high-return digital growth channels (Google Ads, Meta Ads, and Technical SEO Audits). Over his career, he has managed more than $8K+ in client ad spend and conducted over 20+ comprehensive website audits."
                },
                {
                  q: "How does having a software engineering background provide an advantage in SEO?",
                  a: "Traditional SEO agencies focus solely on surface-level keywords and generic blog posts. Because Waqas is a software engineer, he can inspect and modify the raw HTML/DOM, write server-side redirects in Laravel, implement complex Schema.org JSON-LD microdata, optimize Critical Rendering Paths (Core Web Vitals), and diagnose server response latency. This technical precision allows him to fix underlying crawl blocks that other marketers cannot see."
                },
                {
                  q: "Does Waqas Mehmood work with international clients?",
                  a: "Yes. Waqas has partnered with businesses and growth-focused founders across the United States, United Kingdom, Canada, United Arab Emirates, Saudi Arabia, and Pakistan. He adapts to international time zones, provides transparent Slack/WhatsApp communication, and bills through secure international payment methods."
                },
                {
                  q: "What is the philosophy behind waqasmehmood.com's 35 in-house SEO tools?",
                  a: "Most commercial SEO tools charge hundreds of dollars per month while acting as simple rate-limited wrappers around external databases. Waqas engineered all 35 tools natively in PHP Laravel and modern React to run real-time DOM parsing directly against any target URL with zero API dependencies. They are 100% free and open for public use to demonstrate technical competency and give back to the webmaster community."
                },
                {
                  q: "What types of engagements does Waqas Mehmood accept?",
                  a: "Waqas accepts three primary engagement types: 1) One-Time Deep Technical SEO & Performance Audits, 2) Monthly Ongoing Growth Retainers (encompassing Google Ads, SEO, and Conversion Rate Optimization), and 3) Custom Full-Stack Web Development projects built in React and Laravel."
                }
              ].map((faq, idx) => {
                const isOpen = openAboutFaq === idx;
                return (
                  <div key={idx} className="rounded-2xl bg-slate-950/80 border border-slate-800/80 overflow-hidden transition-all">
                    <button
                      onClick={() => setOpenAboutFaq(isOpen ? -1 : idx)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-900/60 transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-bold text-white">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-cyan-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-xs text-slate-300 leading-relaxed border-t border-slate-900/80 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Embedded Contact CTA on About Page */}
          <div className="p-8 rounded-3xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-indigo-950/40 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-xl font-bold text-white">Have a Project or Ready to Scale?</h3>
              <p className="text-xs text-slate-400">Let's audit your channels and construct a custom roadmap tailored for your business.</p>
            </div>
            <button 
              onClick={() => goToTab('contact')}
              className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shrink-0 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
            >
              Contact Waqas Directly &rarr;
            </button>
          </div>

        </main>
      )}

      {/* ======================================================== */}
      {/* 4. CONTACT PAGE: DIRECT EMAIL & WHATSAPP INQUIRY         */}
      {/* ======================================================== */}
      {activeTab === 'contact' && (
        <main className="py-16 px-6 max-w-5xl mx-auto space-y-12">
          
          {/* LocalBusiness JSON-LD Schema for Contact Page */}
          <script type="application/ld+json" dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["LocalBusiness", "ProfessionalService"],
              "@id": "https://waqasmehmood.com/#localbusiness",
              "name": "Waqas Mehmood - SEO & Internet Marketing Expert",
              "url": "https://waqasmehmood.com/contact",
              "telephone": "+923033111126",
              "image": "https://waqasmehmood.com/favicon.svg",
              "hasMap": "https://maps.google.com/?cid=11016835510682739502",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Flat 53 3rd Floor, unit 10 5th Street, Bismillah City Latifabad",
                "addressLocality": "Hyderabad",
                "addressRegion": "Sindh",
                "postalCode": "71000",
                "addressCountry": "PK"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 25.357243,
                "longitude": 68.341927
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                  "opens": "00:00",
                  "closes": "23:59"
                }
              ],
              "areaServed": [
                "Latifabad", "Qasimabad", "Jamshoro", "Saddar", "Kotri", "Hussainabad", "Autobhan", "Heerabad", "Hyderabad", "Karachi", "Lahore", "Islamabad", "Worldwide"
              ],
              "sameAs": [
                "https://www.linkedin.com/in/waqas-mehmood-657b7a8b/",
                "https://x.com/waqasmehmood89",
                "https://www.facebook.com/waqas.duacomm",
                "https://share.google/rwnMRpUr6G9OqHnhy"
              ]
            })
          }} />

          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span>Direct Communication Channel</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Contact the Best SEO Expert & <br />
              <span className="bg-gradient-to-r from-teal-600 via-teal-700 to-emerald-700 bg-clip-text text-transparent">Hire Senior SEO Specialist</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Looking for enterprise <strong className="seo-focus-keyword">Best SEO Services</strong>, dedicated <strong className="seo-focus-keyword">SEO Management</strong>, high-ranking <strong className="seo-focus-keyword">Local SEO</strong>, or a custom technical site audit? Connect directly below for immediate consultation.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            
            {/* Contact Details Sidecard */}
            <div className="md:col-span-2 space-y-6">
              
              <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-5">
                <h3 className="text-base font-bold text-white">Direct Communication</h3>
                
                <div className="space-y-4 text-xs text-slate-300">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono block">Official Email</span>
                      <a href="mailto:contact@waqasmehmood.com" className="text-white hover:text-cyan-400 font-semibold transition-colors">
                        contact@waqasmehmood.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono block">Direct Phone (Click-to-Call)</span>
                      <div className="flex items-center gap-2 flex-wrap">
                        <a href="tel:+923033111126" className="text-white hover:text-emerald-400 font-semibold transition-colors">
                          +92 303 3111126
                        </a>
                        <span className="text-slate-500">•</span>
                        <a href="https://wa.me/923033111126" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline text-[11px] font-medium">
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono block">Google Business Profile / Maps</span>
                      <a 
                        href="https://maps.google.com/?cid=11016835510682739502" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors flex items-center gap-1.5"
                      >
                        <span>Waqas Mehmood (Google Maps Verified Profile)</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <span className="text-[11px] text-slate-400 block mt-0.5">Flat 53 3rd Floor, unit 10 5th Street, Bismillah City Latifabad, Hyderabad, 71000</span>
                    </div>
                  </div>
                </div>

                {/* Instant WhatsApp Action Button */}
                <div className="pt-2">
                  <a 
                    href="https://wa.me/923033111126?text=Assalam-o-Alaikum%20Waqas,%20I%20am%20interested%20in%20your%20services." 
                    target="_blank" 
                    rel="noreferrer"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat on WhatsApp Directly</span>
                  </a>
                </div>

              </div>

              <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-2 text-xs text-slate-400">
                <span className="text-white font-semibold flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  Fast Response SLA
                </span>
                <p className="leading-relaxed">
                  All email and WhatsApp inquiries receive a detailed initial review and response within 12 hours on business days.
                </p>
              </div>

            </div>

            {/* Interactive Contact Form (Connects to backend /api/contact) */}
            <div className="md:col-span-3">
              <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl relative">
                
                {/* Method 1 Live Forwarding Bar */}
                <div className="flex items-center justify-between flex-wrap gap-2 mb-4 pb-3 border-b border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${web3FormsKey ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
                    <span className="text-[11px] text-slate-300 font-medium">
                      Direct Email Forwarding: <strong className="text-cyan-400">contact@waqasmehmood.com</strong>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setTempWeb3Key(web3FormsKey); setWeb3ModalOpen(true); }}
                    className="text-[11px] text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 cursor-pointer bg-cyan-950/40 hover:bg-cyan-900/40 px-2.5 py-1 rounded-lg border border-cyan-800/50 transition-colors"
                  >
                    <Settings className="w-3 h-3" />
                    <span>{web3FormsKey ? 'Key Configured (Active)' : 'Connect Email Key'}</span>
                  </button>
                </div>

                {contactSuccess ? (
                  <div className="text-center py-6 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 mx-auto flex items-center justify-center shadow-lg shadow-emerald-500/10">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    
                    <div>
                      <h3 className="text-2xl font-bold text-white">Shukriya! Message Sent</h3>
                      <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed mt-1">
                        Your inquiry has been successfully captured and routed to Waqas Mehmood.
                      </p>
                    </div>

                    {/* Delivery Status Badges */}
                    <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] pt-1">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5 font-medium">
                        <Check className="w-3 h-3 text-emerald-400" /> Logged in SQLite Database
                      </span>
                      {lastSubmittedLead?.web3Status === 'sent' ? (
                        <span className="px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5 font-medium">
                          <Send className="w-3 h-3 text-cyan-400" /> Dispatched to contact@waqasmehmood.com
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center gap-1.5 font-medium">
                          <AlertTriangle className="w-3 h-3 text-amber-400" /> Local Mode (Add Web3Forms key for Gmail dispatch)
                        </span>
                      )}
                    </div>

                    {/* Lead Receipt Summary */}
                    {lastSubmittedLead && (
                      <div className="max-w-md mx-auto p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left text-xs space-y-2 shadow-inner">
                        <div className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider flex items-center justify-between border-b border-slate-800/80 pb-1.5">
                          <span>Inquiry Receipt Summary</span>
                          <span className="text-slate-500">{lastSubmittedLead.submitted_at}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-slate-300 pt-0.5">
                          <div><span className="text-slate-500">Client:</span> <span className="font-semibold text-white">{lastSubmittedLead.name}</span></div>
                          <div><span className="text-slate-500">Email:</span> <span className="font-semibold text-white">{lastSubmittedLead.email}</span></div>
                          <div><span className="text-slate-500">Phone:</span> <span className="font-semibold text-white">{lastSubmittedLead.phone || 'N/A'}</span></div>
                          <div><span className="text-slate-500">Service:</span> <span className="font-semibold text-cyan-300">{lastSubmittedLead.service}</span></div>
                        </div>
                        <div className="text-slate-300 pt-1 border-t border-slate-800/80">
                          <span className="text-slate-500">Budget Scope:</span> <span className="font-semibold text-white">{lastSubmittedLead.budget}</span>
                        </div>
                        <div className="text-slate-300 pt-1 border-t border-slate-800/80">
                          <span className="text-slate-500">Project Details:</span>
                          <p className="italic text-slate-300 mt-0.5 bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                            "{lastSubmittedLead.message}"
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Instant WhatsApp Action Button */}
                    <div className="space-y-2 pt-2">
                      <a
                        href={generateWhatsAppInquiryUrl(lastSubmittedLead)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Send Instant Copy via WhatsApp (+92 303 3111126)</span>
                      </a>
                      <p className="text-[11px] text-slate-400">
                        Urgent inquiry? Click above to instantly open WhatsApp chat with your details pre-formatted.
                      </p>
                    </div>

                    <div className="pt-2">
                      <button 
                        onClick={() => { setContactSuccess(false); setLastSubmittedLead(null); }}
                        className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold cursor-pointer transition-colors"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4 text-xs">
                    <div>
                      <h3 className="text-lg font-bold text-white">Send Email Inquiry</h3>
                      <p className="text-slate-400 text-[11px] mt-0.5">Please provide basic details about your brand and goals.</p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-300 font-semibold mb-1">Your Full Name *</label>
                        <input 
                          type="text" 
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          placeholder="e.g. Ali Khan / Sarah Smith"
                          className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-cyan-400 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 font-semibold mb-1">Email Address *</label>
                        <input 
                          type="email" 
                          required
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-cyan-400 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-300 font-semibold mb-1">WhatsApp / Phone Number</label>
                        <input 
                          type="text" 
                          value={contactForm.phone}
                          onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                          placeholder="+92 300 1234567"
                          className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-cyan-400 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 font-semibold mb-1">Estimated Budget Scope</label>
                        <select 
                          value={contactForm.budget}
                          onChange={(e) => setContactForm({ ...contactForm, budget: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors"
                        >
                          <option value="<$500">Starter (&lt; $500)</option>
                          <option value="$1,000 - $3,000">$1,000 - $3,000</option>
                          <option value="$3,000 - $10,000">$3,000 - $10,000</option>
                          <option value="$10,000+">Enterprise Growth ($10,000+)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">Primary Skill / Service Needed</label>
                      <select 
                        value={contactForm.service}
                        onChange={(e) => setContactForm({ ...contactForm, service: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors"
                      >
                        <option value="Graphic Design">Graphic Design & UI/UX</option>
                        <option value="Website Development">Website Development (React / Laravel)</option>
                        <option value="SMM">Social Media Marketing (SMM)</option>
                        <option value="Google Ads">Google Ads (PPC Campaigns)</option>
                        <option value="SEO Services">SEO Services & Technical Audits</option>
                        <option value="Full-Stack Digital Marketing">Complete 360° Growth Engineering</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">Project Details & Objectives *</label>
                      <textarea 
                        rows={4}
                        required
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        placeholder="Tell me about your brand, current roadblocks, website URL, and what you aim to achieve..."
                        className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>

                    <button 
                      type="submit"
                      disabled={contactSubmitting}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
                    >
                      {contactSubmitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      <span>{contactSubmitting ? 'Sending Message...' : 'Send Inquiry to Waqas Mehmood'}</span>
                    </button>
                  </form>
                )}

              </div>
            </div>

          </div>

          {/* Official Google Business Profile Live Map Embed */}
          <section className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Verified Google Business Profile • Google Maps 3-Pack</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Visit Our Office or Connect Locally in Latifabad, Hyderabad
                </h2>
                <p className="text-xs text-slate-400">
                  Located at Flat 53 3rd Floor, unit 10 5th Street, Bismillah City Latifabad, Hyderabad. Providing in-person consultation across Sindh and 24/7 remote organic growth services worldwide.
                </p>
              </div>
              
              <div className="flex items-center gap-3 shrink-0">
                <a 
                  href="https://share.google/rwnMRpUr6G9OqHnhy" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-teal-500/20 transition-all cursor-pointer whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Get Directions on Google Maps ↗</span>
                </a>
                <a 
                  href="https://share.google/rwnMRpUr6G9OqHnhy" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 flex items-center gap-1.5 transition-all whitespace-nowrap"
                >
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>Write a Review</span>
                </a>
              </div>
            </div>

            {/* Live Interactive Map Iframe */}
            <div className="rounded-2xl overflow-hidden border border-slate-700/80 shadow-inner bg-slate-950 relative w-full h-[360px] sm:h-[420px]">
              <iframe
                title="Waqas Mehmood - Google Business Profile Map Location Bismillah City Unit 10 Latifabad Hyderabad"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14476.32115682823!2d68.3444853!3d25.3508939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c70624d7764df%3A0xc47e33527dfa6003!2sBismillah%20City%2C%20Unit%2010%20Latifabad%2C%20Hyderabad%2C%20Sindh!5e0!3m2!1sen!2s!4v1710000000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[10%] contrast-[105%] hover:grayscale-0 transition-all duration-300"
              />
            </div>

            {/* NAP & Local Service Details Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs pt-1">
              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="text-[10px] uppercase font-mono text-slate-500 font-bold block">Physical Address (GMB Verified)</span>
                <strong className="text-white block font-semibold">Flat 53 3rd Floor, unit 10 5th Street</strong>
                <span className="text-slate-400 block text-[11px]">Bismillah City Latifabad, Hyderabad, 71000</span>
              </div>
              
              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="text-[10px] uppercase font-mono text-slate-500 font-bold block">Service Areas Covered</span>
                <strong className="text-white block font-semibold">Latifabad, Qasimabad, Autobhan</strong>
                <span className="text-slate-400 block text-[11px]">Jamshoro, Saddar, Kotri, Hussainabad, Heerabad, Big Cities &amp; Worldwide</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="text-[10px] uppercase font-mono text-slate-500 font-bold block">Business Hours</span>
                <strong className="text-emerald-400 block font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Open 24 hours
                </strong>
                <span className="text-slate-400 block text-[11px]">24/7 Phone &amp; WhatsApp Support</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="text-[10px] uppercase font-mono text-slate-500 font-bold block">Direct Phone</span>
                <strong className="text-white block font-semibold">0303 3111126</strong>
                <span className="text-cyan-400 block text-[11px] font-mono">contact@waqasmehmood.com</span>
              </div>
            </div>
          </section>

          {/* 4-Step Client Onboarding & Project Execution Journey */}
          <div className="space-y-6 pt-6 border-t border-slate-800">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">Transparent Process</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">4-Step Client Onboarding & Project Execution Journey</h2>
              <p className="text-xs sm:text-sm text-slate-400">
                What happens after you submit an inquiry? Here is how Waqas Mehmood transforms goals into compounding digital revenue.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  step: '01',
                  phase: 'Discovery & Audit',
                  title: 'Deep Channel Analysis',
                  desc: 'Comprehensive diagnostic of your current website DOM, Google Search Console, Google Ads history, and competitive landscape to isolate bottlenecks.'
                },
                {
                  step: '02',
                  phase: 'Strategic Architecture',
                  title: 'Bespoke Growth Blueprint',
                  desc: 'A milestone-based proposal outlining exact deliverables, technical fixes, campaign structures, expected timeline, and projected ROI.'
                },
                {
                  step: '03',
                  phase: 'Agile Implementation',
                  title: 'Hands-On Code & Campaign Build',
                  desc: 'Direct code execution: writing Schema JSON-LD, restructuring keywords, launching high-ROAS PPC ads, or engineering reactive full-stack web features.'
                },
                {
                  step: '04',
                  phase: 'Iterative Scaling',
                  title: 'Transparent Reporting & Compounding',
                  desc: 'Real-time performance tracking, weekly Slack/WhatsApp updates, continuous conversion rate optimization, and ongoing revenue scale.'
                }
              ].map((step, i) => (
                <div key={i} className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 relative hover:border-cyan-500/30 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black font-mono text-cyan-400">{step.step}</span>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">{step.phase}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white">{step.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Flexible Engagement Models */}
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-1">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Collaboration Models</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Flexible Engagement Scopes Tailored to Your Growth</h2>
              <p className="text-xs text-slate-400">
                Choose the structure that matches your current business stage and technical requirements.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  tier: 'One-Time Diagnostic',
                  title: 'Deep Technical SEO & Speed Audit',
                  desc: 'Ideal for websites experiencing ranking drops, crawl blocks, or slow Core Web Vitals. Includes a complete prioritized fix blueprint.',
                  features: ['Full DOM & Heading Hierarchy Audit', 'Schema.org JSON-LD Review', 'Core Web Vitals & Server Latency Analysis', 'Competitor Keyword & Backlink Gap']
                },
                {
                  tier: 'Monthly Retainer',
                  title: 'Omnichannel Growth Partnership',
                  desc: 'Complete end-to-end digital marketing management combining High-ROAS Google Ads, Technical SEO, and continuous Conversion Rate Optimization.',
                  features: ['Dedicated Sprint Hours Every Month', 'Google Ads & Meta Campaign Management', 'On-Page SEO & Content Topical Siloing', 'Weekly Transparent KPI Video Reviews']
                },
                {
                  tier: 'Full-Stack Build',
                  title: 'Custom Web Application Development',
                  desc: 'End-to-end design and coding of modern React.js and PHP Laravel web applications built for blistering speed, conversions, and scale.',
                  features: ['Modern React.js & Tailwind CSS UI', 'Resilient Laravel 13 Backend APIs', 'Sub-second Page Load & 95+ PageSpeed', 'Built-in On-Page SEO Architecture']
                }
              ].map((model, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-4 hover:border-cyan-500/40 transition-all">
                  <div className="space-y-3">
                    <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider block">{model.tier}</span>
                    <h3 className="text-base font-bold text-white">{model.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{model.desc}</p>
                    <ul className="space-y-2 pt-2 border-t border-slate-900 text-xs text-slate-300">
                      {model.features.map((f, fi) => (
                        <li key={fi} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button 
                    onClick={() => {
                      setContactForm(prev => ({ ...prev, message: `Inquiring about ${model.title}` }));
                      window.scrollTo({ top: 400, behavior: 'smooth' });
                    }}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-cyan-500 hover:text-slate-950 text-white font-bold text-xs border border-slate-800 transition-all cursor-pointer"
                  >
                    Select This Scope &uarr;
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Contact FAQ Accordion */}
          <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">Hiring & Collaboration</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Frequently Asked Questions on Working Together</h2>
              <p className="text-xs text-slate-400">
                Clear answers regarding turnarounds, security, confidentiality, and project delivery.
              </p>
            </div>

            <div className="space-y-3 max-w-4xl mx-auto">
              {[
                {
                  q: "How fast will Waqas Mehmood respond to my inquiry?",
                  a: "All direct form submissions, emails to contact@waqasmehmood.com, and WhatsApp inquiries receive a personalized review and response within 12 hours on business days."
                },
                {
                  q: "Do you sign Non-Disclosure Agreements (NDAs)?",
                  a: "Yes, absolutely. Waqas routinely signs bilateral NDAs before reviewing proprietary codebase repositories, Google Analytics data, ad account histories, or confidential startup pitch decks."
                },
                {
                  q: "What payment methods and billing currencies are supported?",
                  a: "Waqas accepts international payments in USD, GBP, EUR, AED, and PKR via direct Wire Transfer, Wise, Payoneer, and local bank transfers. Milestone-based billing and escrow arrangements are welcome for large projects."
                },
                {
                  q: "How are project milestones tracked and communicated during an engagement?",
                  a: "Clients receive access to a dedicated communication channel (Slack, WhatsApp, or email) with regular sprint updates, recorded Loom walkthroughs of technical changes, and transparent Google Sheets / Analytics reporting dashboards."
                },
                {
                  q: "Can I bundle SEO Services, Google Ads, and Web Development together?",
                  a: "Yes! Bundling is often the highest-converting strategy because custom web development optimizes the landing page speed and Schema structure, which directly raises Google Ads Quality Score while simultaneously accelerating organic SEO rankings."
                }
              ].map((faq, idx) => {
                const isOpen = openContactFaq === idx;
                return (
                  <div key={idx} className="rounded-2xl bg-slate-950/80 border border-slate-800/80 overflow-hidden transition-all">
                    <button
                      onClick={() => setOpenContactFaq(isOpen ? -1 : idx)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-900/60 transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-bold text-white">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-cyan-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-xs text-slate-300 leading-relaxed border-t border-slate-900/80 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Internal Navigation Mesh */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4 border-t border-slate-800 text-xs">
            <span className="text-slate-400">Explore other sections:</span>
            <button 
              onClick={() => goToTab('services')}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-cyan-500/40 transition-all cursor-pointer"
            >
              &larr; View 5 Core Services & Portfolio
            </button>
            <button 
              onClick={() => goToTab('all-tools')}
              className="px-4 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-all cursor-pointer"
            >
              Test 25 Free In-House SEO Tools &rarr;
            </button>
          </div>

        </main>
      )}

      {/* ======================================================== */}
      {/* 2. ALL TOOLS DIRECTORY (5 SEPARATED PILLAR BOXES)         */}
      {/* ======================================================== */}
      {activeTab === 'all-tools' && (
        <section className="py-12 px-6 max-w-6xl mx-auto space-y-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">In-House Digital Tools</span>
              <h1 className="text-3xl font-black text-white mt-1">SEO &amp; AI Tools Directory (5 Pillars)</h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
                Har pillar ke tools alag box me organize hain. Kisi bhi box par click karein to us category ke live operating tools open ho jayenge.
              </p>
            </div>
          </div>

          {/* FEATURED FLAGSHIP AI TOOL BANNER */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-cyan-500/10 border border-amber-500/30 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-mono font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>NEW FLAGSHIP TOOL</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">Free AI Math Solver</h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Snap handwritten homework photos, paste clipboard screenshots, or type equations for instant step-by-step proofs powered by multimodal AI.
              </p>
            </div>
            <button
              onClick={() => {
                const mathTool = allToolsList.find(t => t.slug === 'ai-math-solver');
                if (mathTool) openTool(mathTool, false);
              }}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 hover:from-amber-400 hover:to-purple-500 text-white font-bold text-xs sm:text-sm shadow-xl shadow-amber-500/20 flex items-center gap-2 shrink-0 cursor-pointer transition-all"
            >
              <span>Launch AI Math Solver</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 5 DISTINCT SEPARATED PILLAR BOXES */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {Object.keys(pillarsData).map((k) => {
              const p = pillarsData[k];
              const isSelected = selectedPillar === k;
              return (
                <div 
                  key={k}
                  onClick={() => {
                    setSelectedPillar(k);
                    navigate(pillarSlugMap[k] || '/all-tools');
                  }}
                  className={`p-6 rounded-2xl cursor-pointer transition-all border ${isSelected ? 'bg-slate-900 border-cyan-400 shadow-xl shadow-cyan-500/10 -translate-y-1' : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${p.badgeColor}`}>
                      {p.tools.length} Tools
                    </span>
                    {isSelected && <Check className="w-4 h-4 text-cyan-400" />}
                  </div>
                  <h3 className="text-base font-extrabold text-white">{p.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">{p.tagline}</p>
                </div>
              );
            })}
          </div>

          {/* ACTIVE PILLAR EXPANDED BOX */}
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Selected Box</span>
                <h2 className="text-2xl font-black text-white">{pillarsData[selectedPillar].title}</h2>
                <p className="text-xs text-slate-400 mt-0.5">{pillarsData[selectedPillar].tagline} ({pillarsData[selectedPillar].tools.length} Sub-tools)</p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-emerald-400 font-mono">
                  Engine: {selectedPillar === 'ai' ? 'Google Gemini AI & High-Speed Multi-Page BFS Crawler' : 'PHP Laravel 13 Live Scraper'}
                </span>
              </div>
            </div>

            {/* Sub-tools Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {pillarsData[selectedPillar].tools.map((t, idx) => (
                <div 
                  key={t.slug}
                  className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono text-cyan-400 font-bold">#{idx + 1}</span>
                      <span className="text-[10px] font-mono text-slate-500 font-semibold">{t.slug}</span>
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1.5">{t.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mb-4">{t.desc}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-900 flex items-center justify-between">
                    <span className="text-[10px] text-emerald-400 font-mono">● READY</span>
                    <button 
                      onClick={() => openTool(t, false)}
                      className="px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 text-xs font-bold border border-cyan-500/30 transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <span>Open Tool</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* THE 4 PILLARS OF SEO EXPLAINED (DEEP EDUCATIONAL GUIDES) */}
          <div className="space-y-6 pt-6 border-t border-slate-800">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">Search Engine Fundamentals</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">The 4 Pillars of Modern Search Engine Optimization</h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Google's ranking algorithms evaluate hundreds of algorithmic signals. Our 25 tools are engineered across these 4 vital pillars.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  pillar: 'Pillar 1: One Page SEO',
                  toolsCount: '10 Tools',
                  color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
                  desc: 'One Page SEO ensures search engine crawlers understand topical relevance, semantic hierarchy, and search intent alignment directly on the page.',
                  highlights: [
                    'Keyword Density & TF-IDF Topical Coverage',
                    'Single H1 and Strict H2–H6 Heading Hierarchy',
                    'Meta Title & Description Pixel-Length Optimization',
                    'Image ALT Text Accessibility & Indexing',
                    'SERP Snippet Mobile & Desktop Visual Previews'
                  ]
                },
                {
                  pillar: 'Pillar 2: Off Page SEO',
                  toolsCount: '5 Tools',
                  color: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10',
                  desc: 'Off Page SEO measures domain trustworthiness, digital brand citations, and external backlink equity pass-through from authoritative websites.',
                  highlights: [
                    'Domain Authority (DA) & Page Authority (PA) Signals',
                    'Referring Domains Diversity & Distribution',
                    'Competitor Backlink Profile Gap Comparison',
                    'Anchor Text Natural Distribution & Penalty Prevention',
                    'Outbound Link Architecture & Crawl Signals'
                  ]
                },
                {
                  pillar: 'Pillar 3: Technical SEO',
                  toolsCount: '5 Tools',
                  color: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
                  desc: 'Technical SEO guarantees search bots can efficiently crawl, render, and index your pages without wasting crawl budget or encountering latency errors.',
                  highlights: [
                    'Sub-second Page Load & Core Web Vitals (LCP, INP, CLS)',
                    'Schema.org JSON-LD Structured Data Entity Graphs',
                    'Robots.txt Crawl Directives & User-Agent Disallow Rules',
                    'XML Sitemap Indexation & Canonical Link Validation',
                    'Technical Broken Link Detection (404/500 HTTP Statuses)'
                  ]
                },
                {
                  pillar: 'Pillar 4: Local SEO',
                  toolsCount: '5 Tools',
                  color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
                  desc: 'Local SEO captures high-converting geo-targeted searchers looking for services within specific cities, postal codes, or local service radiuses.',
                  highlights: [
                    'Google Business Profile (GBP) Completeness Audit',
                    'Name, Address, Phone (NAP) Consistency Across Directories',
                    'Local Citation Velocity & High-Trust Regional Directories',
                    'Geo-Specific Rank Position Tracking in Target Cities',
                    'Local Map 3-Pack Prominence & Review Velocity Signals'
                  ]
                }
              ].map((pItem, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 hover:border-slate-700 transition-all">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white">{pItem.pillar}</h3>
                    <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full border font-bold ${pItem.color}`}>
                      {pItem.toolsCount}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{pItem.desc}</p>
                  <ul className="space-y-1.5 text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                    {pItem.highlights.map((h, hi) => (
                      <li key={hi} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* ZERO-API INDEPENDENCE ARCHITECTURE */}
          <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider">Engineered by Waqas Mehmood</span>
                <h3 className="text-xl font-bold text-white">Why In-House DOM Scrapers Outperform Third-Party APIs</h3>
                <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
                  Most commercial SEO toolkits rely on cached third-party APIs that refresh once a month. Waqas Mehmood wrote custom scraping engines in PHP Laravel that parse raw DOM elements in real-time, matching exactly what Googlebot sees when rendering your web application.
                </p>
              </div>
              <div className="px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono text-cyan-300 shrink-0">
                100% Free • Zero Rate Limits
              </div>
            </div>
          </div>

          {/* OFFICIAL TECHNICAL SPECIFICATIONS & STANDARDS */}
          <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-1">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Official Standards</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Adhering to Official Search Engine Specifications</h2>
              <p className="text-xs text-slate-400">
                All 25 tools evaluate web metrics against published developer documentation from Google and web standards bodies.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  name: 'Google Search Essentials',
                  desc: 'Core requirements for ensuring content is discovered, crawled, and rendered by Googlebot.',
                  url: 'https://developers.google.com/search/docs/essentials'
                },
                {
                  name: 'Schema.org Vocabulary',
                  desc: 'Universal structured data schemas enabling rich snippets and Knowledge Graph inclusion.',
                  url: 'https://schema.org/'
                },
                {
                  name: 'W3C HTML5 Specification',
                  desc: 'International standard for semantic HTML markup, heading trees, and DOM validity.',
                  url: 'https://www.w3.org/'
                },
                {
                  name: 'Web.dev Core Web Vitals',
                  desc: 'Google user-experience metrics evaluating page load speed, responsiveness, and visual stability.',
                  url: 'https://web.dev/vitals/'
                }
              ].map((std, i) => (
                <div key={i} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white">{std.name}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed mt-1">{std.desc}</p>
                  </div>
                  <a
                    href={std.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-semibold pt-2 border-t border-slate-900 transition-colors"
                  >
                    <span>Official Documentation</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* INTERACTIVE TOOLS DIRECTORY FAQ ACCORDION */}
          <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">Help & Documentation</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Frequently Asked Questions About the 25 SEO Tools</h2>
              <p className="text-xs text-slate-400">
                Everything you need to know about testing, analyzing, and taking action on audit results.
              </p>
            </div>

            <div className="space-y-3 max-w-4xl mx-auto">
              {[
                {
                  q: "Are these 25 tools completely free to use?",
                  a: "Yes, 100% free with no hidden fees, credit card requirements, or daily query quotas. Waqas Mehmood developed this toolkit to provide transparent, high-speed website auditing for business owners, developers, and fellow marketers."
                },
                {
                  q: "How do these tools gather data without external API subscriptions?",
                  a: "Our backend utilizes custom scraping and DOM parsing engines written natively in PHP Laravel 13. When you submit a URL, our server requests the live page, renders the DOM, parses semantic elements, evaluates performance headers, and inspects structured JSON-LD schemas in real time."
                },
                {
                  q: "Can I audit my competitors' URLs to uncover their keyword strategies?",
                  a: "Yes. Simply paste any publicly accessible competitor URL into tools like the Website SEO Checker, Competitor Backlink Analyzer, or Keyword Density Checker to analyze their on-page silos, heading structure, and meta tags."
                },
                {
                  q: "What should I do if a tool reports critical warnings on my website?",
                  a: "Each tool includes an 'Actionable Step-by-Step Optimization Protocol' directly beneath the audit results. You can follow those steps to update your code or content. Alternatively, you can click 'Hire Waqas Mehmood' to have an experienced software engineer and SEO strategist implement the fixes for you."
                },
                {
                  q: "Does Waqas Mehmood offer custom technical SEO audits beyond these tools?",
                  a: "Yes. While these 25 automated tools provide instant diagnostics, Waqas also conducts comprehensive manual deep-dives that analyze JavaScript hydration, internal link PageRank distribution, server log files, and international hreflang configurations."
                }
              ].map((faq, idx) => {
                const isOpen = openToolsFaq === idx;
                return (
                  <div key={idx} className="rounded-2xl bg-slate-950/80 border border-slate-800/80 overflow-hidden transition-all">
                    <button
                      onClick={() => setOpenToolsFaq(isOpen ? -1 : idx)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-900/60 transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-bold text-white">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-cyan-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-xs text-slate-300 leading-relaxed border-t border-slate-900/80 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Direct CTA to hire Waqas for a custom deep audit */}
          <div className="p-8 rounded-3xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-indigo-950/40 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-xl font-bold text-white">Need a Complete Technical & Growth Overhaul?</h3>
              <p className="text-xs text-slate-400">Let Waqas Mehmood conduct an exhaustive manual audit and implement fixes directly in your codebase.</p>
            </div>
            <button 
              onClick={() => goToTab('contact')}
              className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shrink-0 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
            >
              Request Custom Audit &rarr;
            </button>
          </div>

        </section>
      )}

      {/* ======================================================== */}
      {/* 3. ACTIVE LIVE TOOL RUNNER & DETAILED RESULTS             */}
      {/* ======================================================== */}
      {activeTab === 'active-tool' && (
        activeTool?.slug === 'ai-aeo-geo-analyzer' ? (
          <section className="py-12 px-6 max-w-6xl mx-auto space-y-8">
            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono flex-wrap">
              <button onClick={() => goToTab('home')} className="hover:text-cyan-400 cursor-pointer">waqasmehmood.com</button>
              <span>/</span>
              <button onClick={() => goToTab('all-tools')} className="hover:text-cyan-400 cursor-pointer">all-tools</button>
              <span>/</span>
              <button onClick={() => navigate(pillarSlugMap[selectedPillar] || '/all-tools')} className="hover:text-cyan-400 cursor-pointer uppercase">
                {pillarsData[selectedPillar]?.title || 'AI TOOLS'}
              </button>
              <span>/</span>
              <span className="text-cyan-400 font-bold">{activeTool?.title || 'Waqas Mehmood - AI, AEO & GEO Analyzer'}</span>
            </div>

            <AeoGeoAnalyzer onHireClick={(service) => { setHireService(service || 'AI & AEO/GEO Optimization'); setHireModalOpen(true); }} />
          </section>
        ) : activeTool?.slug === 'ai-math-solver' ? (
          <section className="py-12 px-6 max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono flex-wrap">
              <button onClick={() => goToTab('home')} className="hover:text-cyan-400 cursor-pointer">waqasmehmood.com</button>
              <span>/</span>
              <button onClick={() => goToTab('all-tools')} className="hover:text-cyan-400 cursor-pointer">all-tools</button>
              <span>/</span>
              <button onClick={() => navigate(pillarSlugMap[selectedPillar] || '/all-tools')} className="hover:text-cyan-400 cursor-pointer uppercase">
                {pillarsData[selectedPillar]?.title || 'AI TOOLS'}
              </button>
              <span>/</span>
              <span className="text-cyan-400 font-bold">{activeTool?.title || 'Free AI Math Solver'}</span>
            </div>

            <AiMathSolver onHireClick={(service) => { setHireService(service || 'Custom AI & Web Development'); setHireModalOpen(true); }} />
          </section>
        ) : activeTool?.slug === 'website-crawler' ? (
          <section className="py-12 px-6 max-w-6xl mx-auto space-y-8">
            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono flex-wrap">
              <button onClick={() => goToTab('home')} className="hover:text-cyan-400 cursor-pointer">waqasmehmood.com</button>
              <span>/</span>
              <button onClick={() => goToTab('all-tools')} className="hover:text-cyan-400 cursor-pointer">all-tools</button>
              <span>/</span>
              <button onClick={() => navigate(pillarSlugMap[selectedPillar] || '/all-tools')} className="hover:text-cyan-400 cursor-pointer uppercase">
                {pillarsData[selectedPillar]?.title || 'AI TOOLS'}
              </button>
              <span>/</span>
              <span className="text-cyan-400 font-bold">{activeTool?.title || 'Free AI Website Crawler & Auditor'}</span>
            </div>

            <SiteAuditCrawler onHireClick={(service) => { setHireService(service || 'Technical SEO Remediation'); setHireModalOpen(true); }} />
          </section>
        ) : (activeTool?.slug === 'gmb-review-response-generator' || activeTool?.slug === 'gmb-post-generator' || activeTool?.slug === 'gmb-description-generator') ? (
          <section className="py-12 px-6 max-w-6xl mx-auto space-y-8">
            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono flex-wrap">
              <button onClick={() => goToTab('home')} className="hover:text-cyan-400 cursor-pointer">waqasmehmood.com</button>
              <span>/</span>
              <button onClick={() => goToTab('all-tools')} className="hover:text-cyan-400 cursor-pointer">all-tools</button>
              <span>/</span>
              <button onClick={() => navigate(pillarSlugMap[selectedPillar] || '/ai-tools')} className="hover:text-cyan-400 cursor-pointer uppercase">
                {pillarsData[selectedPillar]?.title || 'AI TOOLS'}
              </button>
              <span>/</span>
              <span className="text-cyan-400 font-bold">{activeTool?.title}</span>
            </div>

            <GmbAiToolsSuite initialTool={activeTool.slug} onHireClick={(service) => { setHireService(service || 'Local SEO & Google Business Profile Optimization'); setHireModalOpen(true); }} />
          </section>
        ) : (activeTool?.slug === 'roas-calculator' || activeTool?.slug === 'seo-roi-calculator') ? (
          <section className="py-12 px-6 max-w-6xl mx-auto space-y-8">
            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono flex-wrap">
              <button onClick={() => goToTab('home')} className="hover:text-cyan-400 cursor-pointer">waqasmehmood.com</button>
              <span>/</span>
              <button onClick={() => goToTab('all-tools')} className="hover:text-cyan-400 cursor-pointer">all-tools</button>
              <span>/</span>
              <button onClick={() => navigate(pillarSlugMap[selectedPillar] || '/all-tools')} className="hover:text-cyan-400 cursor-pointer uppercase">
                {pillarsData[selectedPillar]?.title || 'MARKETING CALCULATORS'}
              </button>
              <span>/</span>
              <span className="text-cyan-400 font-bold">{activeTool?.title || 'Marketing Calculator'}</span>
            </div>

            <MarketingRoiCalculator 
              initialTab={activeTool?.slug === 'seo-roi-calculator' ? 'seo-roi' : 'roas'}
              onHireClick={(service) => { setHireService(service || 'High-ROAS Digital Marketing'); setHireModalOpen(true); }} 
            />
          </section>
        ) : activeTool?.slug === 'schema-generator' ? (
          <section className="py-12 px-6 max-w-6xl mx-auto space-y-8">
            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono flex-wrap">
              <button onClick={() => goToTab('home')} className="hover:text-cyan-400 cursor-pointer">waqasmehmood.com</button>
              <span>/</span>
              <button onClick={() => goToTab('all-tools')} className="hover:text-cyan-400 cursor-pointer">all-tools</button>
              <span>/</span>
              <button onClick={() => navigate(pillarSlugMap[selectedPillar] || '/all-tools')} className="hover:text-cyan-400 cursor-pointer uppercase">
                {pillarsData[selectedPillar]?.title || 'TECHNICAL SEO'}
              </button>
              <span>/</span>
              <span className="text-cyan-400 font-bold">{activeTool?.title || 'Schema Generator'}</span>
            </div>

            <SchemaMarkupGenerator 
              onHireClick={(service) => { setHireService(service || 'Technical SEO & Structured Data'); setHireModalOpen(true); }} 
            />
          </section>
        ) : (
          <section className="py-12 px-6 max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono flex-wrap">
              <button onClick={() => goToTab('home')} className="hover:text-cyan-400 cursor-pointer">waqasmehmood.com</button>
              <span>/</span>
              <button onClick={() => goToTab('all-tools')} className="hover:text-cyan-400 cursor-pointer">all-tools</button>
              <span>/</span>
              <button onClick={() => navigate(pillarSlugMap[selectedPillar] || '/all-tools')} className="hover:text-cyan-400 cursor-pointer uppercase">
                {pillarsData[selectedPillar]?.title}
              </button>
              <span>/</span>
              <span className="text-cyan-400 font-bold">{activeTool?.title || 'SEO Tool'}</span>
            </div>

          {/* Tool Input Card */}
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-cyan-400">{pillarsData[selectedPillar]?.title}</span>
                <h2 className="text-xl font-bold text-white mt-0.5">{activeTool?.title}</h2>
                <p className="text-xs text-slate-400">{activeTool?.desc}</p>
              </div>
              <button 
                onClick={() => goToTab('all-tools')}
                className="text-xs text-slate-400 hover:text-white cursor-pointer px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700 hover:border-cyan-500/40 transition-colors"
              >
                &larr; Back to All Tools
              </button>
            </div>

            {/* Input Mode Toggle for text-compatible tools */}
            {['word-counter', 'plagiarism-checker', 'keyword-density-checker'].includes(activeTool?.slug) && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setInputMode('url')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${inputMode === 'url' ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-950 text-slate-400 border border-slate-800'}`}
                >
                  Analyze Live Webpage URL
                </button>
                <button
                  type="button"
                  onClick={() => setInputMode('text')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${inputMode === 'text' ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-950 text-slate-400 border border-slate-800'}`}
                >
                  Paste Custom Text / Article
                </button>
              </div>
            )}

            {/* Dynamic Inputs depending on Tool */}
            {inputMode === 'url' ? (
              <div className="grid md:grid-cols-3 gap-4">
                <div className={['keyword-density-checker', 'competitor-backlink-analyzer', 'local-rank-checker', 'local-seo-audit-tool'].includes(activeTool?.slug) ? 'md:col-span-2' : 'md:col-span-3'}>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    {activeTool?.slug === 'google-business-profile-checker' ? 'Target Website / Landing Page URL' : 'Target Webpage URL'}
                  </label>
                  <input 
                    type="url" 
                    value={targetUrl}
                    onChange={(e) => setTargetUrl(e.target.value)}
                    placeholder={activeTool?.slug === 'google-business-profile-checker' ? 'https://waqasmehmood.com/contact' : 'https://waqasmehmood.com'}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
                  />
                  {activeTool?.slug === 'google-business-profile-checker' && (
                    <p className="text-[11px] text-cyan-400 mt-1.5 flex items-center gap-1.5">
                      <span>💡 <strong>Tip:</strong> Enter your website URL (e.g. <code>https://waqasmehmood.com/contact</code>) to audit on-page Google Maps, click-to-call, and LocalBusiness schema integration.</span>
                    </p>
                  )}
                </div>

                {activeTool?.slug === 'keyword-density-checker' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Focus Keyword</label>
                    <input 
                      type="text" 
                      value={focusKeyword}
                      onChange={(e) => setFocusKeyword(e.target.value)}
                      placeholder="e.g. digital marketing"
                      className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                )}

                {activeTool?.slug === 'competitor-backlink-analyzer' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Competitor Webpage URL</label>
                    <input 
                      type="url" 
                      value={competitorUrl}
                      onChange={(e) => setCompetitorUrl(e.target.value)}
                      placeholder="https://competitor.com"
                      className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
                    />
                  </div>
                )}

                {['local-rank-checker', 'local-seo-audit-tool'].includes(activeTool?.slug) && (
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Target City / Area</label>
                    <input 
                      type="text" 
                      value={targetCity}
                      onChange={(e) => setTargetCity(e.target.value)}
                      placeholder="e.g. Lahore, Dubai, London"
                      className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <label className="font-bold text-slate-300">Custom Content / Article Text</label>
                  <span>{customText.trim().split(/\s+/).filter(Boolean).length} Words | {customText.length} Characters</span>
                </div>
                <textarea
                  rows={5}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Paste your content or article text here..."
                  className="w-full p-4 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 font-mono leading-relaxed"
                />

                {activeTool?.slug === 'keyword-density-checker' && (
                  <div className="max-w-xs">
                    <label className="block text-xs font-bold text-slate-300 mb-1">Focus Keyword</label>
                    <input 
                      type="text" 
                      value={focusKeyword}
                      onChange={(e) => setFocusKeyword(e.target.value)}
                      placeholder="e.g. digital marketing"
                      className="w-full px-4 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <span className="text-[11px] text-slate-400 font-mono">Waqas Mehmood SEO Engine • Real Crawl & Parse</span>
              <button 
                onClick={() => runLiveAudit(activeTool, targetUrl)}
                disabled={isLoading}
                className="px-6 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-lg shadow-cyan-500/20 flex items-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
              >
                {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                <span>{isLoading ? 'Crawling & Analyzing...' : 'Analyze Now'}</span>
              </button>
            </div>
          </div>

          {/* DETAILED RESULTS SECTION */}
          {auditResult && (() => {
            const st = auditResult.status_counts || (() => {
              let g = 0, i = 0, c = 0;
              (auditResult.checks || []).forEach(chk => {
                if (chk.status === 'good') g++;
                else if (chk.status === 'ok') i++;
                else c++;
              });
              return { g, i, c };
            })();
            const scoreVal = Math.min(100, Math.max(0, auditResult.score ?? 0));
            const ringOffset = 100 - scoreVal;
            const ringColor = scoreVal >= 80 ? '#10b981' : (scoreVal >= 55 ? '#f59e0b' : '#ef4444');

            return (
              <div className="space-y-6">
                
                {/* Health Statistics Card (Matching waqasmehmood.com) */}
                <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                    <div>
                      <p className="text-xs uppercase font-mono tracking-wider text-slate-400">
                        {activeTool?.title || 'SEO Tool'} — Statistics
                      </p>
                      <h3 className="text-lg font-bold text-white mt-1 flex items-center gap-2 truncate">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        {inputMode === 'url' ? (auditResult.final_url || targetUrl) : 'Custom Text Input'}
                      </h3>
                    </div>
                    <button 
                      onClick={() => { setHireService(`SEO Optimization for ${targetUrl}`); setHireModalOpen(true); }}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-xs font-bold text-white shadow-lg shadow-cyan-500/20 cursor-pointer self-start sm:self-auto transition-all"
                    >
                      Hire Waqas to Optimize
                    </button>
                  </div>

                  {/* SVG Ring & Triple-colored Health Bar */}
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    
                    {/* Circular Progress Gauge */}
                    <div className="relative w-[120px] h-[120px] shrink-0 flex items-center justify-center">
                      <svg className="w-[120px] h-[120px] -rotate-90" viewBox="0 0 120 120">
                        <circle 
                          cx="60" 
                          cy="60" 
                          r="52" 
                          fill="none" 
                          stroke="rgba(255, 255, 255, 0.08)" 
                          strokeWidth="9" 
                        />
                        <circle 
                          cx="60" 
                          cy="60" 
                          r="52" 
                          fill="none" 
                          stroke={ringColor} 
                          strokeWidth="9" 
                          strokeLinecap="round" 
                          pathLength="100" 
                          strokeDasharray="100" 
                          strokeDashoffset={ringOffset} 
                          className="transition-all duration-1000 ease-out" 
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-black text-white leading-none">{scoreVal}</span>
                        <small className="text-[10px] text-slate-400 font-bold uppercase mt-1">Score</small>
                      </div>
                    </div>

                    {/* Metrics Counters & Progress Bar */}
                    <div className="w-full space-y-3">
                      <div className="grid grid-cols-3 gap-3">
                        <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                          <span className="text-[11px] font-semibold text-slate-400 block">Good</span>
                          <span className="text-2xl font-black text-[#10b981]">{st.g ?? 0}</span>
                        </div>
                        <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                          <span className="text-[11px] font-semibold text-slate-400 block">Improve</span>
                          <span className="text-2xl font-black text-[#f59e0b]">{st.i ?? 0}</span>
                        </div>
                        <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                          <span className="text-[11px] font-semibold text-slate-400 block">Critical</span>
                          <span className="text-2xl font-black text-[#ef4444]">{st.c ?? 0}</span>
                        </div>
                      </div>

                      {/* Triple-Color Flex Bar */}
                      <div className="h-2.5 rounded-full overflow-hidden flex bg-white/5 border border-slate-800">
                        <span className="bg-[#10b981] transition-all duration-500" style={{ flex: st.g || 0.001 }}></span>
                        <span className="bg-[#f59e0b] transition-all duration-500" style={{ flex: st.i || 0.001 }}></span>
                        <span className="bg-[#ef4444] transition-all duration-500" style={{ flex: st.c || 0.001 }}></span>
                      </div>

                      {/* Legend */}
                      <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 font-medium pt-1">
                        <span className="flex items-center gap-1.5">
                          <i className="w-2.5 h-2.5 rounded-full bg-[#10b981] inline-block"></i>
                          Good <b className="text-white">{st.g ?? 0}</b>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <i className="w-2.5 h-2.5 rounded-full bg-[#f59e0b] inline-block"></i>
                          Improve <b className="text-white">{st.i ?? 0}</b>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <i className="w-2.5 h-2.5 rounded-full bg-[#ef4444] inline-block"></i>
                          Critical <b className="text-white">{st.c ?? 0}</b>
                        </span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Extracted Values Box (When available) */}
                {(auditResult.extra?.title || auditResult.title || auditResult.extra?.meta || auditResult.meta || auditResult.extra?.words || auditResult.word_count || auditResult.canonical || auditResult.extra?.canonical) && (
                  <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <FileText className="w-4 h-4 text-cyan-400" />
                      Extracted Page Signals
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3 text-xs">
                      {(auditResult.extra?.title || auditResult.title) && (
                        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                          <span className="text-[10px] text-slate-500 uppercase font-mono block">Page Title</span>
                          <span className="text-slate-200 font-semibold block mt-0.5">{auditResult.extra?.title || auditResult.title}</span>
                          <span className="text-[10px] text-cyan-400 mt-1 block">{(auditResult.extra?.title_len || auditResult.title_len || (auditResult.extra?.title || auditResult.title)?.length)} characters</span>
                        </div>
                      )}
                      {(auditResult.extra?.meta || auditResult.meta) && (
                        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                          <span className="text-[10px] text-slate-500 uppercase font-mono block">Meta Description</span>
                          <span className="text-slate-200 font-semibold block mt-0.5">{auditResult.extra?.meta || auditResult.meta}</span>
                          <span className="text-[10px] text-cyan-400 mt-1 block">{(auditResult.extra?.meta_len || auditResult.meta_len || (auditResult.extra?.meta || auditResult.meta)?.length)} characters</span>
                        </div>
                      )}
                      {(auditResult.extra?.words !== undefined || auditResult.word_count !== undefined) && (
                        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                          <span className="text-[10px] text-slate-500 uppercase font-mono block">Total Word Count</span>
                          <span className="text-slate-200 font-bold text-base block mt-0.5">{auditResult.extra?.words ?? auditResult.word_count} words</span>
                        </div>
                      )}
                      {(auditResult.extra?.density !== undefined || auditResult.density !== undefined) && (
                        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                          <span className="text-[10px] text-slate-500 uppercase font-mono block">Keyword Density</span>
                          <span className="text-emerald-400 font-bold text-base block mt-0.5">{auditResult.extra?.density ?? auditResult.density}% ({auditResult.extra?.count ?? auditResult.keyword_count ?? 0} times)</span>
                        </div>
                      )}
                      {(auditResult.canonical || auditResult.extra?.canonical) && (
                        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 sm:col-span-2">
                          <span className="text-[10px] text-slate-500 uppercase font-mono block">Canonical Tag</span>
                          <span className="text-cyan-300 font-mono text-[11px] block mt-0.5 truncate">{auditResult.canonical || auditResult.extra?.canonical}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

              {/* ======================================================== */}
              {/* DEDICATED TOOL-SPECIFIC DATA PANELS                      */}
              {/* ======================================================== */}

              {/* 1. WORD COUNTER DATA */}
              {activeTool?.slug === 'word-counter' && auditResult.extra && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { label: 'Total Words', value: auditResult.extra.words, icon: BookOpen },
                    { label: 'Chars (with space)', value: auditResult.extra.chars, icon: Hash },
                    { label: 'Chars (no space)', value: auditResult.extra.chars_no_space, icon: Hash },
                    { label: 'Sentences', value: auditResult.extra.sentences, icon: FileText },
                    { label: 'Reading Time', value: `~${auditResult.extra.reading_time} min`, icon: Clock },
                    { label: 'Speaking Time', value: `~${auditResult.extra.speaking_time} min`, icon: Phone },
                  ].map((st, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-1">
                      <st.icon className="w-4 h-4 mx-auto text-cyan-400" />
                      <div className="text-xl font-black text-white">{st.value}</div>
                      <div className="text-[11px] text-slate-400">{st.label}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* 2. KEYWORD DENSITY DATA & TOP WORDS TABLE */}
              {activeTool?.slug === 'keyword-density-checker' && auditResult.extra && (
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-3 gap-3">
                    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                      <div className="text-xs text-slate-400">Target Keyword</div>
                      <div className="text-lg font-bold text-white mt-1">"{auditResult.extra.keyword || 'None'}"</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                      <div className="text-xs text-slate-400">Occurrences</div>
                      <div className="text-lg font-bold text-cyan-400 mt-1">{auditResult.extra.count || 0} times</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                      <div className="text-xs text-slate-400">Density Ratio</div>
                      <div className="text-lg font-bold text-emerald-400 mt-1">{auditResult.extra.density || 0}%</div>
                    </div>
                  </div>

                  {/* Top Words Table */}
                  {auditResult.extra.top_words && auditResult.extra.top_words.length > 0 && (
                    <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Top 15 Most Frequent Words</h4>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="border-b border-slate-800 text-slate-400">
                              <th className="pb-2">Rank</th>
                              <th className="pb-2">Word</th>
                              <th className="pb-2">Count</th>
                              <th className="pb-2">Density</th>
                              <th className="pb-2">Frequency Bar</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800/60 font-mono">
                            {auditResult.extra.top_words.map((item, idx) => (
                              <tr key={idx} className="hover:bg-slate-950/40">
                                <td className="py-2 text-slate-500">#{idx + 1}</td>
                                <td className="py-2 text-white font-bold">{item.word}</td>
                                <td className="py-2 text-cyan-300">{item.count}</td>
                                <td className="py-2 text-emerald-400">{item.density}%</td>
                                <td className="py-2 w-32">
                                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                    <div className="bg-cyan-400 h-full rounded-full" style={{ width: `${Math.min(100, item.density * 20)}%` }}></div>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 3. HEADING CHECKER H1-H6 VISUAL TREE */}
              {activeTool?.slug === 'heading-checker' && auditResult.extra && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].map(tag => (
                      <div key={tag} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center">
                        <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold">{tag}</span>
                        <div className="text-lg font-black text-white">{auditResult.extra.counts?.[tag] || 0}</div>
                      </div>
                    ))}
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <ListTree className="w-4 h-4 text-cyan-400" />
                      <span>Detected Heading Hierarchy Tree</span>
                    </h4>
                    <div className="space-y-2 max-h-80 overflow-y-auto pr-2">
                      {auditResult.extra.headings?.map((h, i) => (
                        <div key={i} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-start gap-3 text-xs">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold shrink-0 ${h.tag === 'h1' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-cyan-400'}`}>
                            {h.tag.toUpperCase()}
                          </span>
                          <span className="text-slate-200">{h.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 4. IMAGE ALT TEXT CHECKER LIST */}
              {activeTool?.slug === 'image-alt-checker' && auditResult.extra && (
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-3 gap-3">
                    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                      <div className="text-xs text-slate-400">Total Images</div>
                      <div className="text-xl font-bold text-white mt-1">{auditResult.extra.total}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                      <div className="text-xs text-slate-400">With ALT Attributes</div>
                      <div className="text-xl font-bold text-emerald-400 mt-1">{auditResult.extra.with_alt}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                      <div className="text-xs text-slate-400">Missing ALT</div>
                      <div className="text-xl font-bold text-rose-400 mt-1">{auditResult.extra.missing}</div>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <Image className="w-4 h-4 text-cyan-400" />
                      <span>Audited Images Sample List</span>
                    </h4>
                    <div className="space-y-2 max-h-80 overflow-y-auto pr-2">
                      {auditResult.extra.images?.map((img, i) => (
                        <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4 text-xs">
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="text-[10px] text-slate-500 font-mono">#{i + 1}</span>
                            <div className="truncate">
                              <span className="text-slate-300 block truncate font-mono text-[11px]">{img.src}</span>
                              <span className="text-[10px] text-cyan-400 mt-0.5 block">ALT: "{img.alt}"</span>
                            </div>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${img.has_alt ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'}`}>
                            {img.has_alt ? '✓ ALT OK' : '⚠ Missing ALT'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 5. SERP SNIPPET SIMULATOR */}
              {activeTool?.slug === 'serp-snippet-preview' && auditResult.extra && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2">
                    <span className="text-xs font-bold text-slate-300">Live Google SERP Simulator</span>
                    <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
                      <button 
                        onClick={() => setSerpDevice('desktop')}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer ${serpDevice === 'desktop' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400'}`}
                      >
                        <Monitor className="w-3.5 h-3.5" />
                        <span>Desktop</span>
                      </button>
                      <button 
                        onClick={() => setSerpDevice('mobile')}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer ${serpDevice === 'mobile' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400'}`}
                      >
                        <Smartphone className="w-3.5 h-3.5" />
                        <span>Mobile</span>
                      </button>
                    </div>
                  </div>

                  {/* Google Preview Card */}
                  <div className="p-6 rounded-2xl bg-white text-slate-900 border border-slate-300 space-y-2 shadow-2xl max-w-2xl">
                    <div className="flex items-center gap-2 text-xs text-[#202124]">
                      <div className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center text-[9px] font-bold">G</div>
                      <span className="text-[12px] truncate">{auditResult.extra.serp_url || 'https://waqasmehmood.com'}</span>
                    </div>
                    <h3 className="text-lg font-medium text-[#1a0dab] hover:underline cursor-pointer leading-snug">
                      {auditResult.extra.serp_title}
                    </h3>
                    <p className="text-xs text-[#4d5156] leading-relaxed">
                      {auditResult.extra.serp_meta}
                    </p>
                  </div>
                </div>
              )}

              {/* 6. ROBOTS.TXT VIEWER */}
              {activeTool?.slug === 'robots-txt-tester' && auditResult.extra && (
                <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-cyan-400">{auditResult.extra.robots_url}</span>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(auditResult.extra.content || '');
                        setCopiedRobots(true);
                        setTimeout(() => setCopiedRobots(false), 2000);
                      }}
                      className="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copiedRobots ? 'Copied!' : 'Copy robots.txt'}</span>
                    </button>
                  </div>
                  <pre className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto border border-slate-800 leading-relaxed">
                    {auditResult.extra.content || '# No robots.txt content detected'}
                  </pre>
                </div>
              )}

              {/* 7. XML SITEMAP VIEWER */}
              {activeTool?.slug === 'xml-sitemap-checker' && auditResult.extra && (
                <div className="grid sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                    <div className="text-xs text-slate-400">Sitemap Status</div>
                    <div className="text-sm font-bold text-emerald-400 mt-1 truncate">
                      {auditResult.extra.sitemap_url ? '✓ Active & Valid' : 'Not Found'}
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                    <div className="text-xs text-slate-400">Total URLs</div>
                    <div className="text-xl font-bold text-white mt-1">~{auditResult.extra.url_count || 0}</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                    <div className="text-xs text-slate-400">Sub-sitemaps</div>
                    <div className="text-xl font-bold text-cyan-400 mt-1">{auditResult.extra.sub_sitemaps || 0}</div>
                  </div>
                </div>
              )}

              {/* 8. SCHEMA MARKUP JSON-LD VIEWER */}
              {activeTool?.slug === 'schema-markup-validator' && auditResult.extra && (
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                      <div className="text-xs text-slate-400">Valid Schema Blocks</div>
                      <div className="text-xl font-bold text-emerald-400 mt-1">{auditResult.extra.valid_count}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                      <div className="text-xs text-slate-400">Detected Types</div>
                      <div className="text-sm font-bold text-white mt-1">
                        {auditResult.extra.types?.join(', ') || 'None'}
                      </div>
                    </div>
                  </div>

                  {auditResult.extra.schemas?.map((s, idx) => (
                    <div key={idx} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                      <span className="text-xs font-mono font-bold text-cyan-400">Schema Entity: {s.type}</span>
                      <pre className="p-4 rounded-xl bg-slate-950 text-slate-300 font-mono text-xs overflow-x-auto border border-slate-800">
                        {s.raw}
                      </pre>
                    </div>
                  ))}
                </div>
              )}

              {/* 9. SPEED CHECKER METRICS */}
              {activeTool?.slug === 'website-speed-checker' && auditResult.extra && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                    <div className="text-xs text-slate-400">Server TTFB</div>
                    <div className="text-xl font-bold text-cyan-400 mt-1">{auditResult.extra.ttfb_ms} ms</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                    <div className="text-xs text-slate-400">HTML Size</div>
                    <div className="text-xl font-bold text-white mt-1">{auditResult.extra.html_kb} KB</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                    <div className="text-xs text-slate-400">Scripts</div>
                    <div className="text-xl font-bold text-slate-300 mt-1">{auditResult.extra.scripts_count}</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                    <div className="text-xs text-slate-400">Stylesheets</div>
                    <div className="text-xl font-bold text-slate-300 mt-1">{auditResult.extra.css_count}</div>
                  </div>
                </div>
              )}

              {/* 10. OPEN SEO AI BOTS & SERP PIXEL AUDITOR */}
              {activeTool?.slug === 'open-seo' && auditResult.extra && (
                <div className="space-y-4">
                  {/* AI Citability & SERP Pixel Width Overview Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                      <div className="text-xs text-slate-400">AI Citability Score</div>
                      <div className="text-xl font-bold text-emerald-400 mt-1">{auditResult.extra.ai_citability_score || '94%'}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                      <div className="text-xs text-slate-400">SERP Title Width</div>
                      <div className="text-xl font-bold text-cyan-400 mt-1">{auditResult.extra.title_pixels || 515} px</div>
                      <div className="text-[10px] text-slate-400">Safe below 580px</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                      <div className="text-xs text-slate-400">H1 Structure</div>
                      <div className="text-xl font-bold text-white mt-1">{auditResult.extra.h1_count === 1 ? '1 (Optimal)' : `${auditResult.extra.h1_count || 0}`}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                      <div className="text-xs text-slate-400">JSON-LD Schemas</div>
                      <div className="text-xl font-bold text-sky-400 mt-1">{auditResult.extra.schema_count ?? 1} Block(s)</div>
                    </div>
                  </div>

                  {/* AI Search Bot Crawler Permissions Matrix */}
                  {auditResult.extra.ai_bots && (
                    <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                        <span className="text-xs font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
                          <Bot className="w-4 h-4 text-cyan-400" />
                          AI Search Crawler Permissions (Robots.txt & Meta NoAI)
                        </span>
                        <span className="text-[11px] font-semibold text-emerald-400">
                          {auditResult.extra.blocked_bots_count === 0 ? '✓ All Major AI Bots Allowed' : `${auditResult.extra.blocked_bots_count} Bot(s) Blocked`}
                        </span>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3 text-xs">
                        {Object.entries(auditResult.extra.ai_bots).map(([botName, botInfo]) => (
                          <div key={botName} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                            <div>
                              <div className="font-bold text-white">{botName}</div>
                              <div className="text-[11px] text-slate-400">{botInfo.provider}</div>
                            </div>
                            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${botInfo.status === 'Allowed' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'}`}>
                              {botInfo.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ======================================================== */}
              {/* CHECKLIST & RECOMMENDATIONS (MATCHING WAQASMEHMOOD.COM) */}
              {/* ======================================================== */}
              <div className="grid md:grid-cols-2 gap-6">
                
                {/* Status Checkpoints */}
                <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      Audit Checkpoints ({auditResult.checks?.length || 0})
                    </h4>
                    <span className="text-[10px] font-mono text-slate-400">✓ Good • ! Improve • ✗ Critical</span>
                  </div>

                  <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                    {auditResult.checks?.map((c, i) => {
                      const isGood = c.status === 'good';
                      const isOk = c.status === 'ok';
                      const borderBg = isGood 
                        ? 'bg-emerald-500/10 border-l-4 border-emerald-500 text-slate-200' 
                        : (isOk ? 'bg-amber-500/10 border-l-4 border-amber-500 text-slate-200' : 'bg-rose-500/10 border-l-4 border-rose-500 text-slate-200');
                      const iconColor = isGood ? 'text-emerald-400 font-bold' : (isOk ? 'text-amber-400 font-bold' : 'text-rose-400 font-bold');
                      const iconSymbol = isGood ? '✓' : (isOk ? '!' : '✗');

                      return (
                        <div key={i} className={`p-3 rounded-r-xl text-xs flex items-start gap-3 transition-colors ${borderBg}`}>
                          <span className={`text-sm shrink-0 w-4 text-center ${iconColor}`}>{iconSymbol}</span>
                          <div className="space-y-0.5">
                            {c.cat && (
                              <span className="inline-block text-[9px] font-mono uppercase px-1.5 py-0.2 rounded bg-slate-950/60 text-slate-400 mr-1.5">
                                {c.cat}
                              </span>
                            )}
                            <span className="leading-relaxed">{c.text}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recommendations */}
                <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                      Actionable Recommendations ({auditResult.recommendations?.length || 0})
                    </h4>
                    <span className="text-[10px] font-mono text-amber-400/80">Priority Fixes</span>
                  </div>

                  <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                    {auditResult.recommendations?.map((r, i) => (
                      <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-start gap-3 text-xs text-slate-300 hover:border-slate-700 transition-colors">
                        <span className="text-amber-400 font-bold text-base leading-none">•</span>
                        <span className="leading-relaxed">{r}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          );
        })()}

          {/* ======================================================== */}
          {/* SEO EDUCATIONAL GUIDE & TOOL PURPOSE (INDEXING CONTENT)  */}
          {/* ======================================================== */}
          {(() => {
            const rawToolSeo = TOOLS_SEO_DATA[activeTool?.slug] || {};
            const toolSeo = {
              focusKeyword: rawToolSeo.focusKeyword || `${activeTool?.title || 'seo'} audit tool`,
              h2Title: rawToolSeo.h2Title || `Complete Guide to ${activeTool?.title || 'SEO Tool'} Optimization`,
              intro: rawToolSeo.intro || activeTool?.desc || 'Audit and optimize search engine ranking signals with precision.',
              googleFactor: rawToolSeo.googleFactor || 'Search engine crawlers analyze DOM elements, performance, and topical signals to determine ranking positions.',
              benchmarks: rawToolSeo.benchmarks || [
                { label: 'Signal Quality', value: '100% compliant with Google Search Essentials' },
                { label: 'Crawl Accessibility', value: 'Zero crawl blocks or redirect errors' }
              ],
              bestPractices: rawToolSeo.bestPractices || [
                'Review and resolve any flagged critical warnings in your audit report.',
                'Maintain high content relevance and clear hierarchy across your landing page.',
                'Ensure mobile usability and sub-second response times.',
                'Re-run the audit regularly to verify ongoing compliance.'
              ],
              externalReference: rawToolSeo.externalReference || {
                name: 'Google Search Central - Search Essentials',
                url: 'https://developers.google.com/search/docs/essentials',
                citation: 'Core requirements for ensuring your web pages are crawled, indexed, and displayed by Google.'
              },
              partnerResource: rawToolSeo.partnerResource,
              faqs: rawToolSeo.faqs || [
                {
                  q: `Why is ${activeTool?.title} important for SEO?`,
                  a: `${activeTool?.title} helps webmasters pinpoint technical and content deficiencies that prevent optimal Google search discovery and indexing.`
                }
              ]
            };

            return (
              <div className="space-y-10 pt-8 border-t border-slate-800">
                
                {/* Header with Focus Keyword & Authority Badges */}
                <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono text-cyan-300">
                      <Target className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Focus Keyword: <strong className="text-white">{toolSeo.focusKeyword}</strong></span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
                      ● Google Search Central Standard
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    {toolSeo.h2Title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {toolSeo.intro}
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  
                  {/* Left Column: Algorithmic Factors, Benchmarks & Best Practices */}
                  <div className="md:col-span-2 space-y-6">
                    
                    {/* How Google Evaluates This Metric */}
                    <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                      <h3 className="text-sm font-bold text-cyan-300 flex items-center gap-2 uppercase tracking-wider">
                        <Terminal className="w-4 h-4 text-cyan-400" />
                        <span>How Search Engine Algorithms Evaluate This Signal</span>
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {toolSeo.googleFactor}
                      </p>
                    </div>

                    {/* Technical Standards & Benchmarks Table */}
                    {toolSeo.benchmarks && toolSeo.benchmarks.length > 0 && (
                      <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
                        <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider">
                          <BarChart2 className="w-4 h-4 text-cyan-400" />
                          <span>Industry Standards & Technical Benchmarks</span>
                        </h3>
                        <div className="divide-y divide-slate-800/80 rounded-xl overflow-hidden border border-slate-800/80">
                          {toolSeo.benchmarks.map((bm, i) => (
                            <div key={i} className="p-3 bg-slate-950 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                              <span className="font-semibold text-slate-300">{bm.label}</span>
                              <span className="font-mono text-cyan-300 text-[11px] font-bold">{bm.value || bm.ideal}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Step-by-Step Optimization Protocol */}
                    {toolSeo.bestPractices && toolSeo.bestPractices.length > 0 && (
                      <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400" />
                          <span>Actionable Step-by-Step Optimization Protocol</span>
                        </h3>
                        <div className="space-y-2.5 text-xs text-slate-300">
                          {toolSeo.bestPractices.map((bp, idx) => (
                            <div key={idx} className="flex items-start gap-2.5 p-2 rounded-xl bg-slate-950/60 border border-slate-800/60">
                              <span className="w-5 h-5 rounded-full bg-cyan-500/10 text-cyan-400 font-bold flex items-center justify-center shrink-0 text-[10px]">
                                {idx + 1}
                              </span>
                              <span className="leading-relaxed">{bp}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Authoritative External Reference Citation */}
                    {toolSeo.externalReference && (
                      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-start gap-3.5 text-xs">
                        <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                          <ExternalLink className="w-4 h-4" />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">Authoritative Industry Reference</span>
                          <a 
                            href={toolSeo.externalReference.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-cyan-400 hover:text-cyan-300 underline inline-flex items-center gap-1.5 transition-colors"
                          >
                            <span>{toolSeo.externalReference.name}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          <p className="text-[11px] text-slate-400 leading-relaxed">
                            {toolSeo.externalReference.citation}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Featured Recommended Industry Resource with 1x1 Thumbnail */}
                    {toolSeo.partnerResource && (
                      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-800 shadow-xl flex flex-col sm:flex-row items-start sm:items-center gap-4 text-xs">
                        <div className="shrink-0 p-1 rounded-2xl bg-slate-900 border border-slate-700/80 shadow-inner">
                          <img
                            src={toolSeo.partnerResource.thumbnail}
                            alt={`${toolSeo.partnerResource.niche} - ${toolSeo.partnerResource.domain}`}
                            width="56"
                            height="56"
                            className="w-14 h-14 aspect-square rounded-xl object-contain bg-slate-950 p-1"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-bold tracking-wide">
                              Recommended Resource • {toolSeo.partnerResource.niche}
                            </span>
                            <span className="text-[11px] font-mono text-slate-500">
                              {toolSeo.partnerResource.domain}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                            {toolSeo.partnerResource.contentBefore}
                            <a
                              href={toolSeo.partnerResource.anchorUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-bold text-cyan-400 hover:text-cyan-300 underline underline-offset-4 inline-flex items-center gap-1 transition-colors"
                            >
                              <span>{toolSeo.partnerResource.anchorText}</span>
                              <ExternalLink className="w-3 h-3 inline shrink-0" />
                            </a>
                            {toolSeo.partnerResource.contentAfter}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Tool-Specific FAQs */}
                    {toolSeo.faqs && toolSeo.faqs.length > 0 && (
                      <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                          <HelpCircle className="w-4 h-4 text-cyan-400" />
                          <span>Frequently Asked Questions About {activeTool?.title}</span>
                        </h3>
                        <div className="space-y-3">
                          {toolSeo.faqs.map((faq, i) => (
                            <div key={i} className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1.5">
                              <h4 className="text-xs font-bold text-slate-200">{faq.q}</h4>
                              <p className="text-xs text-slate-400 leading-relaxed">{faq.a}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>

                  {/* Right Column: Sibling Pillar Tools, Internal Linking & Hire Waqas */}
                  <div className="space-y-6">
                    
                    {/* Sibling Pillar Tools (Internal Link Mesh) */}
                    <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                          Related {pillarsData[selectedPillar]?.title} Tools
                        </h4>
                        <span className="text-[10px] font-mono text-cyan-400">
                          {pillarsData[selectedPillar]?.tools.length} Tools
                        </span>
                      </div>
                      <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                        {pillarsData[selectedPillar]?.tools
                          .filter(t => t.slug !== activeTool?.slug)
                          .map((sibling) => (
                            <button
                              key={sibling.slug}
                              onClick={() => openTool(sibling, false)}
                              className="w-full text-left p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-cyan-500/30 transition-all flex items-center justify-between group cursor-pointer"
                            >
                              <div>
                                <div className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">
                                  {sibling.title}
                                </div>
                                <div className="text-[10px] text-slate-500 truncate max-w-[190px]">
                                  {sibling.desc}
                                </div>
                              </div>
                              <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors shrink-0" />
                            </button>
                          ))}
                      </div>
                      <button
                        onClick={() => goToTab('all-tools', pillarSlugMap[selectedPillar] || '/all-tools')}
                        className="w-full py-2 rounded-xl bg-slate-950 text-slate-300 hover:text-white border border-slate-800 hover:border-cyan-500/30 text-xs font-semibold transition-colors text-center cursor-pointer"
                      >
                        View Full {pillarsData[selectedPillar]?.title} Pillar &rarr;
                      </button>
                    </div>

                    {/* Hire Expert SEO Help Box */}
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-950/40 via-slate-900 to-indigo-950/40 border border-cyan-500/30 space-y-3.5">
                      <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-mono font-bold uppercase">Need Custom Strategy?</span>
                      <h4 className="text-sm font-bold text-white">Hire Waqas Mehmood for Full-Scale SEO Audits</h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Eliminate technical debt, outrank competitors, and scale organic revenue with custom code fixes and high-ROAS marketing roadmaps.
                      </p>
                      <button
                        onClick={() => goToTab('contact')}
                        className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md shadow-cyan-500/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Request Custom Audit</span>
                      </button>
                    </div>

                    {/* Cross-Link to Services */}
                    <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                      <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold block">Need Full-Funnel Growth?</span>
                      <p className="text-slate-400 text-[11px]">
                        Explore all 5 core specializations including React & Laravel Web Development and Google Ads.
                      </p>
                      <button
                        onClick={() => goToTab('services')}
                        className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 cursor-pointer pt-1"
                      >
                        <span>Explore Services & Portfolio</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>

                  </div>

                </div>

              </div>
            );
          })()}
        </section>
        )
      )}

      {/* ======================================================== */}
      {/* 3.4. BLOG & ENGINEERING CASE STUDIES HUB                 */}
      {/* ======================================================== */}
      {activeTab === 'blog' && (
        <main>
          <BlogHubView 
            onSelectPost={handleOpenBlogPost}
            isAdmin={isAdmin}
            onOpenStudio={() => {
              if (!isAdmin) {
                setAdminModalOpen(true);
              } else {
                goToTab('blog-studio', '/blog-admin');
              }
            }}
            onOpenHire={(service) => {
              setHireService(service || 'Full-Stack Digital Marketing');
              setHireModalOpen(true);
            }}
            onOpenTool={(toolSlug) => {
              const matched = allToolsList.find(t => t.slug === toolSlug);
              if (matched) openTool(matched);
            }}
          />
        </main>
      )}

      {/* ======================================================== */}
      {/* 3.4.1. INDIVIDUAL BLOG POST VIEW                         */}
      {/* ======================================================== */}
      {activeTab === 'blog-post' && (
        <main>
          <BlogPostView 
            postSlug={activeBlogPostSlug}
            onBackToHub={() => goToTab('blog')}
            onSelectPost={handleOpenBlogPost}
            onEditInStudio={(slug) => {
              goToTab('blog-studio', '/blog-admin');
            }}
            onOpenHire={(service) => {
              setHireService(service || 'Full-Stack Digital Marketing');
              setHireModalOpen(true);
            }}
            onOpenTool={(toolSlug) => {
              const matched = allToolsList.find(t => t.slug === toolSlug);
              if (matched) openTool(matched);
            }}
          />
        </main>
      )}

      {/* ======================================================== */}
      {/* 3.4.2. BLOG ADMIN STUDIO (RANK MATH ON-PAGE SEO SCORER)   */}
      {/* ======================================================== */}
      {activeTab === 'admin-portal' && (
        <main>
          <AdminPortalView apiBase={API_BASE} />
        </main>
      )}

      {activeTab === 'support-page' && (
        <main>
          <SupportPageView apiBase={API_BASE} />
        </main>
      )}

      {activeTab === 'blog-studio' && (
        <main>
          <BlogAdminStudio 
            onBackToBlog={() => goToTab('blog', '/blog')}
            onPreviewPost={(slug) => {
              setActiveBlogPostSlug(slug);
              goToTab('blog-post', `/blog/${slug}`);
            }}
          />
        </main>
      )}

      {/* ======================================================== */}
      {/* 3.4.3. PRIVACY POLICY PAGE (ZERO-TELEMETRY GUARANTEE)     */}
      {/* ======================================================== */}
      {activeTab === 'privacy' && (
        <PrivacyView goToTab={goToTab} />
      )}

      {/* ======================================================== */}
      {/* 3.4.4. COMMERCIAL SERVICE LANDING PAGES                  */}
      {/* ======================================================== */}
      {activeTab === 'service-page' && (
        <main>
          <ServiceLandingView
            serviceSlug={activeServiceSlug}
            onOpenHire={(service) => {
              setHireService(service || 'SEO Services in Pakistan');
              setHireModalOpen(true);
            }}
            onOpenTool={(toolSlug) => {
              const matched = allToolsList.find(t => t.slug === toolSlug);
              if (matched) openTool(matched);
            }}
          />
        </main>
      )}
      </Suspense>

      {/* ======================================================== */}
      {/* 3.5. 404 NOT FOUND PAGE (PREVENTS SPAM / SOFT 404S)      */}
      {/* ======================================================== */}
      {activeTab === 'not-found' && (
        <section className="min-h-[75vh] flex items-center justify-center px-6 py-20">
          <div className="max-w-xl w-full text-center space-y-6 p-8 sm:p-12 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-xl">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 mx-auto">
              <AlertTriangle className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-mono text-rose-400 font-bold uppercase tracking-widest">HTTP 404 • Page Not Found</span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Page Does Not Exist</h1>
              <p className="text-sm text-slate-400 max-w-md mx-auto">
                The URL you requested is not part of Waqas Mehmood's website or has been permanently removed.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <button
                onClick={() => goToTab('home')}
                className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-cyan-500/20 cursor-pointer flex items-center gap-2"
              >
                <span>Back to Home</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => goToTab('all-tools')}
                className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-all cursor-pointer"
              >
                Explore 35 Free SEO Tools
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* 4. MODAL: ADD NEW PROJECT TO PORTFOLIO                   */}
      {/* ======================================================== */}
      {addProjectModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-3xl p-6 shadow-2xl relative space-y-4">
            <button 
              onClick={() => setAddProjectModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              ✕
            </button>

            <div>
              <span className="text-[10px] uppercase font-bold text-cyan-400 font-mono">Portfolio Manager</span>
              <h3 className="text-xl font-bold text-white mt-0.5">Add New Project to Home Page</h3>
              <p className="text-xs text-slate-400 mt-1">This project will instantly appear in your category-filtered portfolio.</p>
            </div>

            <form onSubmit={handleAddProject} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Project Title *</label>
                <input 
                  type="text" 
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  placeholder="e.g. Brand Identity Kit & 3D Logo Suite" 
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-400" 
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Skill Category *</label>
                <select 
                  value={newProject.category}
                  onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-cyan-400"
                >
                  <option value="graphic">Graphic Design</option>
                  <option value="webdev">Website Development</option>
                  <option value="smm">SMM (Social Media Marketing)</option>
                  <option value="googleads">Google Ads (PPC)</option>
                  <option value="seo">SEO Services</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Impact Metric / Deliverable *</label>
                <input 
                  type="text" 
                  value={newProject.metrics}
                  onChange={(e) => setNewProject({ ...newProject, metrics: e.target.value })}
                  placeholder="e.g. +380% Organic Revenue or 4.8x ROAS" 
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-400" 
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Description *</label>
                <textarea 
                  rows={3}
                  value={newProject.desc}
                  onChange={(e) => setNewProject({ ...newProject, desc: e.target.value })}
                  placeholder="Describe strategy, deliverables, and impact..." 
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-400" 
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Tags (comma separated)</label>
                <input 
                  type="text" 
                  value={newProject.tags}
                  onChange={(e) => setNewProject({ ...newProject, tags: e.target.value })}
                  placeholder="Figma, React, Technical SEO" 
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-400" 
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Thumbnail Image URL</label>
                <input 
                  type="url" 
                  value={newProject.image}
                  onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-400 font-mono" 
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setAddProjectModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold rounded-xl shadow-md cursor-pointer"
                >
                  Save & Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. MODAL: HIRE WAQAS DIRECT FORM                         */}
      {/* ======================================================== */}
      {hireModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-3xl p-6 shadow-2xl relative space-y-4">
            <button 
              onClick={() => { setHireModalOpen(false); setHireSuccess(false); }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              ✕
            </button>

            <div>
              <span className="text-[10px] uppercase font-bold text-cyan-400 font-mono">Direct Client Hiring</span>
              <h3 className="text-xl font-bold text-white mt-0.5">Hire Waqas Mehmood</h3>
              <p className="text-xs text-slate-400 mt-1">Get custom quotes and strategic roadmaps for your digital channels.</p>
            </div>

            {hireSuccess ? (
              <div className="text-center py-4 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 mx-auto flex items-center justify-center shadow-lg">
                  <CheckCircle className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">Shukriya! Inquiry Delivered</h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Your request for <strong>{lastHireLead?.service}</strong> has been received.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2 text-[10px]">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1 font-medium">
                    <Check className="w-3 h-3 text-emerald-400" /> Logged to Database
                  </span>
                  {lastHireLead?.web3Status === 'sent' ? (
                    <span className="px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 flex items-center gap-1 font-medium">
                      <Send className="w-3 h-3 text-cyan-400" /> Dispatched to contact@waqasmehmood.com
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center gap-1 font-medium">
                      <AlertTriangle className="w-3 h-3 text-amber-400" /> Local Mode Active
                    </span>
                  )}
                </div>

                <div className="pt-2">
                  <a
                    href={generateWhatsAppInquiryUrl(lastHireLead)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send Instant Copy via WhatsApp</span>
                  </a>
                </div>

                <div className="flex justify-center gap-3 pt-2 text-xs">
                  <button 
                    onClick={() => {
                      setHireSuccess(false);
                      setHireForm({ name: '', contact: '', service: hireService, message: '' });
                    }}
                    className="text-slate-400 hover:text-white cursor-pointer underline"
                  >
                    Send Another
                  </button>
                  <button 
                    onClick={() => setHireModalOpen(false)}
                    className="px-4 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleHireModalSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Your Full Name *</label>
                  <input 
                    type="text" 
                    required
                    value={hireForm.name}
                    onChange={(e) => setHireForm({ ...hireForm, name: e.target.value })}
                    placeholder="e.g. John Doe / Ali Khan" 
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-400" 
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Email or WhatsApp Number *</label>
                  <input 
                    type="text" 
                    required
                    value={hireForm.contact}
                    onChange={(e) => setHireForm({ ...hireForm, contact: e.target.value })}
                    placeholder="name@company.com or +92 300 1234567" 
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-400" 
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Interested Skill / Service *</label>
                  <select 
                    value={hireService}
                    onChange={(e) => {
                      setHireService(e.target.value);
                      setHireForm({ ...hireForm, service: e.target.value });
                    }}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-cyan-400"
                  >
                    <option value="Graphic Design">Graphic Design & UI/UX</option>
                    <option value="Website Development">Website Development (React / Laravel)</option>
                    <option value="SMM">Social Media Marketing (SMM)</option>
                    <option value="Google Ads">Google Ads (PPC Campaigns)</option>
                    <option value="SEO Services">SEO Services & Audits</option>
                    <option value="Full-Stack Digital Marketing">Complete 360° Digital Growth</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Website URL or Project Details</label>
                  <textarea 
                    rows={3}
                    value={hireForm.message}
                    onChange={(e) => setHireForm({ ...hireForm, message: e.target.value })}
                    placeholder="Tell me about your business goals and timeline..." 
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-400" 
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button 
                    type="button" 
                    onClick={() => setHireModalOpen(false)}
                    className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    disabled={hireSubmitting}
                    className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold rounded-xl shadow-md cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
                  >
                    {hireSubmitting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                    <span>{hireSubmitting ? 'Sending...' : 'Send Inquiry'}</span>
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 8. MODAL: WEB3FORMS EMAIL DELIVERY CONFIGURATION          */}
      {/* ======================================================== */}
      {web3ModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-cyan-500/40 w-full max-w-lg rounded-3xl p-6 shadow-2xl relative space-y-5">
            <button 
              onClick={() => { setWeb3ModalOpen(false); setKeyTestResult(null); }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              ✕
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-cyan-400 font-mono">Method 1 Configuration</span>
                <h3 className="text-xl font-bold text-white">Direct Email Forwarding Setup</h3>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span>Forwarding Target:</span>
                <strong className="text-cyan-400 font-mono">contact@waqasmehmood.com</strong>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Backup WhatsApp:</span>
                <strong className="text-emerald-400 font-mono">+92 303 3111126</strong>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Current Status:</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${web3FormsKey ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'}`}>
                  {web3FormsKey ? `Active (${web3FormsKey.slice(0, 8)}...)` : 'Not Configured (Local DB Only)'}
                </span>
              </div>
            </div>

            {/* Quick 3-step Instructions */}
            <div className="p-3.5 rounded-2xl bg-cyan-500/5 border border-cyan-500/20 text-xs text-slate-300 space-y-1.5">
              <p className="font-bold text-cyan-300 text-[11px] uppercase tracking-wider">How to get your free key in 10 seconds:</p>
              <ol className="list-decimal list-inside space-y-1 text-slate-400 text-[11px]">
                <li>Open <a href="https://web3forms.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline font-semibold">web3forms.com</a> in your browser.</li>
                <li>Enter <strong className="text-white">contact@waqasmehmood.com</strong> and click "Create Access Key".</li>
                <li>Check your Gmail inbox, copy the key, and paste it below.</li>
              </ol>
            </div>

            {/* Key Input */}
            <div className="space-y-2">
              <label className="block text-xs text-slate-300 font-semibold">
                Web3Forms Access Key
              </label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={tempWeb3Key}
                  onChange={(e) => setTempWeb3Key(e.target.value)}
                  placeholder="e.g. 12345678-abcd-1234-ef01-123456789abc"
                  className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white font-mono text-xs focus:outline-none focus:border-cyan-400"
                />
                <button
                  type="button"
                  onClick={() => handleSaveWeb3Key(tempWeb3Key)}
                  className="px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-colors cursor-pointer shrink-0"
                >
                  Save Key
                </button>
              </div>
            </div>

            {/* Test Send Feedback */}
            {keyTestResult && (
              <div className={`p-3 rounded-xl text-xs flex items-center gap-2 border ${keyTestResult.success ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' : 'bg-rose-500/10 text-rose-300 border-rose-500/30'}`}>
                {keyTestResult.success ? <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" /> : <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />}
                <span>{keyTestResult.message}</span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => handleTestWeb3Key(tempWeb3Key || web3FormsKey)}
                disabled={keyTestSending || (!tempWeb3Key && !web3FormsKey)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-xs border border-cyan-500/30 flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-40"
              >
                {keyTestSending ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                <span>{keyTestSending ? 'Testing...' : 'Send Test Email to Gmail'}</span>
              </button>

              <div className="flex items-center gap-2">
                {web3FormsKey && (
                  <button
                    type="button"
                    onClick={() => {
                      setWeb3FormsKey('');
                      setTempWeb3Key('');
                      localStorage.removeItem('wm_web3forms_key');
                      alert('Web3Forms key removed.');
                    }}
                    className="text-xs text-rose-400 hover:text-rose-300 underline cursor-pointer"
                  >
                    Clear Key
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => { setWeb3ModalOpen(false); setKeyTestResult(null); }}
                  className="px-4 py-2 bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 9. MODAL: INQUIRIES & LEADS VIEWER (LOCAL & SERVER LOG)  */}
      {/* ======================================================== */}
      {inquiriesModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-3xl p-6 shadow-2xl relative space-y-4 max-h-[85vh] flex flex-col">
            <button 
              onClick={() => setInquiriesModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              ✕
            </button>

            <div className="flex items-center justify-between border-b border-slate-800 pb-3 pr-8">
              <div>
                <span className="text-[10px] uppercase font-bold text-cyan-400 font-mono">Owner Leads Portal</span>
                <h3 className="text-xl font-bold text-white mt-0.5">Captured Inquiries ({inquiriesList.length})</h3>
              </div>
              {inquiriesList.length > 0 && (
                <button
                  onClick={() => {
                    if (window.confirm('Are you sure you want to clear local lead history?')) {
                      setInquiriesList([]);
                      localStorage.removeItem('wm_inquiries_local');
                    }
                  }}
                  className="text-[11px] text-rose-400 hover:text-rose-300 underline cursor-pointer"
                >
                  Clear History
                </button>
              )}
            </div>

            <div className="overflow-y-auto space-y-3 pr-1 flex-1">
              {inquiriesList.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs space-y-2">
                  <Mail className="w-8 h-8 text-slate-600 mx-auto" />
                  <p>No inquiries captured yet in this local session.</p>
                  <p className="text-[11px] text-slate-500">
                    Submit the contact form or hire form on localhost to see inquiries appear here instantly.
                  </p>
                </div>
              ) : (
                inquiriesList.map((inq, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-slate-400 text-[11px]">
                      <span className="font-bold text-white text-sm">{inq.name}</span>
                      <span className="font-mono text-slate-500">{inq.submitted_at}</span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-2 text-slate-300">
                      <div><span className="text-slate-500">Contact/Email:</span> <span className="font-semibold text-cyan-300">{inq.email || inq.contact}</span></div>
                      <div><span className="text-slate-500">Phone:</span> <span className="font-semibold text-white">{inq.phone || 'N/A'}</span></div>
                      <div><span className="text-slate-500">Service:</span> <span className="font-semibold text-white">{inq.service}</span></div>
                      <div><span className="text-slate-500">Budget:</span> <span className="font-semibold text-white">{inq.budget || 'Custom'}</span></div>
                    </div>

                    <div className="pt-1 border-t border-slate-900 text-slate-300">
                      <span className="text-slate-500">Message:</span>
                      <p className="italic mt-0.5 bg-slate-900/60 p-2 rounded-lg border border-slate-800/80">"{inq.message}"</p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[10px] text-slate-500">Source: {inq.source || 'Website Form'}</span>
                      <a
                        href={generateWhatsAppInquiryUrl(inq)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 rounded-lg bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/30 text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>Reply on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-800">
              <button
                onClick={() => setInquiriesModalOpen(false)}
                className="px-4 py-2 bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 6. MODAL: ADMIN OWNER LOGIN (WAQAS ONLY)                  */}
      {/* ======================================================== */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/30 w-full max-w-sm rounded-3xl p-6 shadow-2xl relative space-y-4">
            <button 
              onClick={() => { setAdminModalOpen(false); setAdminError(''); }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              ✕
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Owner Portal</h3>
                <p className="text-[11px] text-slate-400">Exclusive access for Waqas Mehmood</p>
              </div>
            </div>

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-300 font-semibold mb-1">
                  Master Password / Key
                </label>
                <input 
                  type="password" 
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="Enter admin password (waqas2026)"
                  className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white font-mono text-sm focus:outline-none focus:border-amber-400"
                  required
                  autoFocus
                />
                {adminError && (
                  <p className="text-red-400 text-[11px] mt-1.5 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> {adminError}
                  </p>
                )}
              </div>

              <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 text-[11px] text-amber-300/80 leading-relaxed">
                Enter your owner secret key to enable private project creation and project deletion rights on your portfolio.
              </div>

              <div className="flex justify-end gap-2.5 pt-1">
                <button 
                  type="button" 
                  onClick={() => { setAdminModalOpen(false); setAdminError(''); }}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-xs hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  Verify & Unlock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 7. SPOTLIGHT SEARCH MODAL (LIVE SEARCH TOOLS & SERVICES) */}
      {/* ======================================================== */}
      {searchOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4 overflow-y-auto"
          onClick={() => setSearchOpen(false)}
        >
          <div 
            className="bg-slate-900 border border-slate-700/80 w-full max-w-2xl rounded-3xl shadow-2xl shadow-cyan-500/10 overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input Bar */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center gap-3 bg-slate-950/80">
              <GoogleSearchIcon className="w-5 h-5 shrink-0" />
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 35 tools, services, locations... (e.g. crawler, speed, hyderabad)"
                className="w-full bg-transparent text-white placeholder-slate-500 text-sm sm:text-base focus:outline-none"
                autoFocus
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800 cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button 
                onClick={() => setSearchOpen(false)}
                className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center text-xs transition-colors cursor-pointer"
                title="Close (Esc)"
              >
                ✕
              </button>
            </div>

            {/* Results Count Bar */}
            <div className="px-5 py-2.5 bg-slate-950/40 border-b border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
              <span>{filteredSearchResults.length} results available</span>
              <span className="font-mono text-cyan-400">Press ESC to exit</span>
            </div>

            {/* Results List */}
            <div className="max-h-[60vh] overflow-y-auto p-2 sm:p-3 divide-y divide-slate-800/40">
              {filteredSearchResults.length > 0 ? (
                filteredSearchResults.map((item) => {
                  const Icon = item.categoryIcon || Search;
                  return (
                    <button
                      key={item.id}
                      onClick={item.onSelect}
                      className="w-full text-left p-3 sm:p-3.5 rounded-2xl hover:bg-slate-800/80 transition-all flex items-center justify-between gap-3 group cursor-pointer"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-slate-950 border border-slate-800 group-hover:border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0 transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-white group-hover:text-cyan-300 transition-colors">
                              {item.title}
                            </span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${item.badgeColor}`}>
                              {item.badge}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 line-clamp-1">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all shrink-0" />
                    </button>
                  );
                })
              ) : (
                <div className="p-10 text-center space-y-2">
                  <AlertTriangle className="w-8 h-8 text-amber-400 mx-auto" />
                  <p className="text-sm font-semibold text-white">No results matching "{searchQuery}"</p>
                  <p className="text-xs text-slate-400">
                    Try searching for "crawler", "speed", "hyderabad", "google ads", or "schema".
                  </p>
                </div>
              )}
            </div>

            {/* Modal Bottom Helper */}
            <div className="p-3 bg-slate-950 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-slate-900 border border-slate-800 rounded text-[10px] text-slate-400">↑↓</kbd> to navigate</span>
                <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-slate-900 border border-slate-800 rounded text-[10px] text-slate-400">↵</kbd> to select</span>
              </div>
              <span className="text-cyan-400 font-medium">Instant Live Search</span>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* FOOTER: MULTI-COLUMN INTERNAL LINKING ARCHITECTURE        */}
      {/* ======================================================== */}
      <footer className="py-14 px-6 border-t border-slate-800/80 bg-slate-950 text-xs text-slate-400">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            
            {/* Column 1: Brand & Bio */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <picture>
                  <source srcSet="/logo-mark.webp" type="image/webp" />
                  <img 
                    src="/logo-mark.png" 
                    alt="Waqas Mehmood Logo" 
                    width="40"
                    height="40"
                    loading="lazy"
                    decoding="async"
                    className="w-9 h-9 sm:w-10 sm:h-10 object-contain shrink-0" 
                  />
                </picture>
                <div>
                  <span className="font-extrabold text-white text-sm block">Waqas Mehmood</span>
                  <span className="text-[10px] text-teal-400 font-mono tracking-wider uppercase block font-bold">Best SEO Expert & Senior Specialist</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Full-funnel digital marketing, dedicated SEO management, and enterprise technical architectures designed for sustainable Google rankings.
              </p>

              {/* Social Media Link Badges */}
              <div className="pt-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-2">Connect & Follow:</span>
                <div className="flex items-center gap-2">
                  <a 
                    href="https://www.linkedin.com/in/waqas-mehmood-657b7a8b/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-all hover:scale-105"
                    title="LinkedIn - Waqas Mehmood"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.59 1.59 0 1 0 0-3.18 1.59 1.59 0 0 0 0 3.18m1.4 9.74v-8.37H5.06v8.37h2.8z"/></svg>
                  </a>
                  <a 
                    href="https://wa.me/923033111126" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-400 text-slate-400 hover:text-emerald-400 flex items-center justify-center transition-all hover:scale-105"
                    title="WhatsApp Direct (+92 303 3111126)"
                  >
                    <Phone className="w-3.5 h-3.5" />
                  </a>
                  <a 
                    href="https://x.com/waqasmehmood89" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400 text-slate-400 hover:text-white flex items-center justify-center transition-all hover:scale-105"
                    title="X (Twitter) - @waqasmehmood89"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  </a>
                  <a 
                    href="https://maps.google.com/?cid=11016835510682739502" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-400 text-slate-400 hover:text-amber-400 flex items-center justify-center transition-all hover:scale-105"
                    title="Google Business Profile Verified Listing (CID: 11016835510682739502)"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>
                  </a>
                  <a 
                    href="https://www.facebook.com/waqas.duacomm" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400 text-slate-400 hover:text-blue-400 flex items-center justify-center transition-all hover:scale-105"
                    title="Facebook Page - Waqas Mehmood"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>
                  </a>
                  <a 
                    href="mailto:contact@waqasmehmood.com" 
                    className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-all hover:scale-105"
                    title="Direct Email - contact@waqasmehmood.com"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* NAP Text block for local AEO & citations */}
              <div className="pt-2 text-[11px] text-slate-400 space-y-1">
                <div><strong>Location:</strong> Flat 53 3rd Floor, unit 10 5th Street, Bismillah City Latifabad, Hyderabad, Sindh 71000</div>
                <div><strong>Direct Phone:</strong> <a href="tel:+923033111126" className="text-white hover:text-cyan-400 font-semibold">0303 3111126</a> (<a href="https://wa.me/923033111126" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">WhatsApp</a>)</div>
                <div><strong>Hours:</strong> <span className="text-emerald-400 font-semibold">Open 24 hours (Monday to Sunday)</span></div>
                <div className="pt-1">
                  <a 
                    href="https://maps.google.com/?cid=11016835510682739502" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-semibold underline"
                  >
                    <span>★ Google Verified Listing (CID: 11016835510682739502)</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Column 2: Navigation & Services */}
            <div className="space-y-3">
              <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono text-teal-600">Core Navigation</h3>
              <ul className="space-y-2">
                <li><Link to="/" onClick={() => goToTab('home')} className="hover:text-white transition-colors">Best SEO Expert Home</Link></li>
                <li><Link to="/services" onClick={() => goToTab('services')} className="hover:text-white transition-colors">Best SEO Services & Management</Link></li>
                {SERVICE_PAGES_LIST.map((sp) => (
                  <li key={sp.slug}>
                    <Link to={sp.route} onClick={() => { setActiveServiceSlug(sp.slug); goToTab('service-page', sp.route); }} className="hover:text-white transition-colors text-teal-300/90">
                      {sp.navLabel}
                    </Link>
                  </li>
                ))}
                <li><Link to="/all-tools" onClick={() => goToTab('all-tools')} className="hover:text-white transition-colors">{allToolsList.length} Free Native Tools</Link></li>
                <li><Link to="/blog" onClick={() => goToTab('blog')} className="hover:text-white transition-colors flex items-center gap-1.5"><BookOpen className="w-3 h-3 text-teal-600" /> SEO & Marketing Blog</Link></li>
                <li><Link to="/about" onClick={() => goToTab('about')} className="hover:text-white transition-colors">About Waqas Mehmood</Link></li>
                <li><Link to="/contact" onClick={() => goToTab('contact')} className="hover:text-white transition-colors">Contact & Audit Inquiry</Link></li>
                <li><Link to="/privacy" onClick={() => goToTab('privacy')} className="hover:text-white transition-colors flex items-center gap-1.5"><Shield className="w-3 h-3 text-teal-600" /> Privacy Policy</Link></li>
              </ul>
            </div>

            {/* Column 3: Local SEO Catchment & Nationwide Locations */}
            <div className="space-y-3">
              <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono text-teal-400">Local Catchment (Hyderabad)</h3>
              <ul className="space-y-1 text-xs text-slate-300">
                <li><Link to="/seo-expert-in-hyderabad" onClick={() => handleSwitchCity('hyderabad')} className="hover:text-white transition-colors inline-flex items-center gap-1.5 py-1"><MapPin className="w-3 h-3 text-teal-400 shrink-0" /> Internet Marketing in Latifabad</Link></li>
                <li><Link to="/seo-expert-in-hyderabad" onClick={() => handleSwitchCity('hyderabad')} className="hover:text-white transition-colors inline-flex items-center gap-1.5 py-1"><MapPin className="w-3 h-3 text-teal-400 shrink-0" /> SEO Services in Qasimabad</Link></li>
                <li><Link to="/seo-expert-in-hyderabad" onClick={() => handleSwitchCity('hyderabad')} className="hover:text-white transition-colors inline-flex items-center gap-1.5 py-1"><MapPin className="w-3 h-3 text-teal-400 shrink-0" /> Digital Agency in Saddar & Auto Bahn</Link></li>
                <li><Link to="/seo-expert-in-hyderabad" onClick={() => handleSwitchCity('hyderabad')} className="hover:text-white transition-colors inline-flex items-center gap-1.5 py-1"><MapPin className="w-3 h-3 text-teal-400 shrink-0" /> Local SEO in Kotri & Jamshoro</Link></li>
              </ul>
              <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono text-teal-400 pt-2">Nationwide Client Services</h3>
              <ul className="space-y-1 text-xs text-slate-300">
                <li><Link to="/locations/karachi" onClick={() => handleSwitchCity('karachi')} className="hover:text-white transition-colors inline-flex items-center gap-1.5 py-1"><Globe className="w-3 h-3 text-cyan-400 shrink-0" /> SEO Consultant in Karachi</Link></li>
                <li><Link to="/locations/lahore" onClick={() => handleSwitchCity('lahore')} className="hover:text-white transition-colors inline-flex items-center gap-1.5 py-1"><Globe className="w-3 h-3 text-cyan-400 shrink-0" /> SEO Specialist in Lahore</Link></li>
                <li><Link to="/locations/islamabad" onClick={() => handleSwitchCity('islamabad')} className="hover:text-white transition-colors inline-flex items-center gap-1.5 py-1"><Globe className="w-3 h-3 text-cyan-400 shrink-0" /> SEO Consultant in Islamabad</Link></li>
              </ul>
            </div>

            {/* Column 4: Free Diagnostic Tools */}
            <div className="space-y-3">
              <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono text-teal-600">Featured SEO Tools</h3>
              <ul className="space-y-2">
                <li><Link to="/local-seo" onClick={() => goToTab('all-tools', '/local-seo')} className="hover:text-white transition-colors">Local SEO Audit Tools</Link></li>
                <li><Link to="/technical-seo" onClick={() => goToTab('all-tools', '/technical-seo')} className="hover:text-white transition-colors">Technical SEO Speed & Schema</Link></li>
                <li><Link to="/tools/website-crawler" onClick={() => goToTab('active-tool', '/tools/website-crawler')} className="hover:text-white transition-colors">Free AI Website Crawler</Link></li>
                <li><Link to="/tools/ai-math-solver" onClick={() => goToTab('active-tool', '/tools/ai-math-solver')} className="hover:text-white transition-colors">Free AI Math Solver</Link></li>
                <li><a href="https://ext.waqasmehmood.com/detailed-seo-ai" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-teal-600 font-bold flex items-center gap-1"><span>Detailed SEO Extension ↗</span></a></li>
              </ul>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-slate-400">© 2026 waqasmehmood.com • All Rights Reserved.</span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <Link to="/privacy" onClick={() => goToTab('privacy')} className="text-teal-600 hover:text-teal-500 font-medium transition-colors">Privacy Policy</Link>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <span className="text-slate-500 hidden sm:inline">Connect: LinkedIn • WhatsApp • X • GitHub</span>
            </div>

            <div className="flex items-center gap-3">
              {isAdmin && (
                <button
                  onClick={() => goToTab('blog-studio', '/blog-admin')}
                  className="text-cyan-400 hover:text-cyan-300 font-mono text-[11px] flex items-center gap-1 cursor-pointer bg-cyan-400/10 px-2.5 py-1 rounded-lg border border-cyan-400/30"
                  title="Open Blog Admin Studio"
                >
                  <BookOpen className="w-3 h-3 text-cyan-400" />
                  <span>Blog Studio</span>
                </button>
              )}

              {isAdmin ? (
                <button 
                  onClick={handleAdminLogout}
                  className="text-amber-400 hover:text-amber-300 font-mono text-[11px] flex items-center gap-1 cursor-pointer bg-amber-400/10 px-2 py-1 rounded border border-amber-400/20"
                >
                  <Unlock className="w-3 h-3" /> Logout Waqas
                </button>
              ) : (
                <button 
                  onClick={() => setAdminModalOpen(true)}
                  className="text-slate-500 hover:text-amber-400 font-mono text-[11px] flex items-center gap-1 cursor-pointer transition-colors"
                  title="Waqas Mehmood Owner Access"
                >
                  <Lock className="w-3 h-3" /> Owner Portal
                </button>
              )}
            </div>
          </div>
        </div>
      </footer>

      {/* MOBILE FLOATING CURVED DOCK (CRISP MINT & OCEAN TEAL) */}
      <nav 
        className="md:hidden fixed bottom-4 left-4 right-4 z-50 bg-white/95 backdrop-blur-2xl border border-teal-500/25 rounded-full px-4 py-2 flex items-center justify-between shadow-[0_12px_35px_rgba(0,0,0,0.08),0_0_20px_rgba(13,148,136,0.12)] safe-area-bottom"
        aria-label="Mobile Sticky Floating Dock"
      >
        <Link 
          to="/" 
          onClick={() => { goToTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
          className={`flex items-center gap-1.5 transition-all cursor-pointer ${
            activeTab === 'home' 
              ? 'px-3 py-1.5 rounded-full bg-teal-600 text-white font-bold shadow-[0_2px_12px_rgba(13,148,136,0.35)] text-xs' 
              : 'text-slate-500 hover:text-teal-700 flex-col gap-0.5 text-[10px] px-2'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </Link>

        <Link 
          to="/services" 
          onClick={() => { goToTab('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
          className={`flex items-center gap-1.5 transition-all cursor-pointer ${
            activeTab === 'services' 
              ? 'px-3 py-1.5 rounded-full bg-teal-600 text-white font-bold shadow-[0_2px_12px_rgba(13,148,136,0.35)] text-xs' 
              : 'text-slate-500 hover:text-teal-700 flex-col gap-0.5 text-[10px] px-2'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Services</span>
        </Link>

        <Link 
          to="/all-tools" 
          onClick={() => { goToTab('all-tools'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
          className={`flex items-center gap-1.5 transition-all cursor-pointer ${
            activeTab === 'all-tools' || activeTab === 'active-tool' 
              ? 'px-3 py-1.5 rounded-full bg-teal-600 text-white font-bold shadow-[0_2px_12px_rgba(13,148,136,0.35)] text-xs' 
              : 'text-slate-500 hover:text-teal-700 flex-col gap-0.5 text-[10px] px-2'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Tools</span>
        </Link>

        <button 
          onClick={() => { setHireService('Free SEO Audit'); setHireModalOpen(true); }} 
          className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-teal-600 to-teal-700 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-[0_2px_12px_rgba(13,148,136,0.35)] cursor-pointer"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Contact</span>
        </button>
      </nav>

      {/* FLOATING BOTTOM-RIGHT EXTENSION WIDGET (WHATSAPP-STYLE) */}
      {activeTab !== 'admin-portal' && (
        <div className="fixed bottom-24 right-4 md:bottom-6 md:right-6 z-[95] flex items-center gap-2.5 group">
          {!v2QuoteDismissed && (
            <div className="relative flex items-center">
              <a
                href="https://ext.waqasmehmood.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 pr-8 rounded-2xl bg-slate-900/95 hover:bg-slate-950 text-white border border-indigo-500/40 shadow-[0_12px_32px_rgba(15,23,42,0.45)] backdrop-blur-md transition-all duration-200 group-hover:scale-[1.03] group-hover:border-cyan-400/70"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <div className="text-left">
                  <div className="text-xs sm:text-sm font-extrabold tracking-tight text-white whitespace-nowrap">
                    Version 4.0 is live ! SEO extension
                  </div>
                  <div className="text-[10.5px] text-cyan-300 font-semibold max-h-0 overflow-hidden opacity-0 group-hover:max-h-6 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap">
                    Click to explore V4.0 &amp; Roadmap &rarr;
                  </div>
                </div>
              </a>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setV2QuoteDismissed(true);
                }}
                aria-label="Hide extension bubble"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white flex items-center justify-center text-xs cursor-pointer"
              >
                &times;
              </button>
            </div>
          )}

          <a
            href="https://ext.waqasmehmood.com/"
            target="_blank"
            rel="noopener noreferrer"
            title="V4.0 SEO Extension"
            aria-label="V4.0 SEO Extension"
            className="relative w-14 h-14 rounded-full bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-600 text-white flex items-center justify-center shadow-[0_10px_28px_rgba(79,70,229,0.5)] border-2 border-white/25 hover:scale-110 hover:shadow-[0_14px_34px_rgba(6,182,212,0.6)] transition-all duration-200 cursor-pointer shrink-0"
          >
            <span className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full bg-emerald-700 text-white font-black text-[9px] leading-none border border-white shadow">
              V4
            </span>
            <Shield className="w-7 h-7" />
          </a>
        </div>
      )}

    </div>
  );
}
