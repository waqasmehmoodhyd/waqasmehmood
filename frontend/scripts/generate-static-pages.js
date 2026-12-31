import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { TOOLS_SEO_DATA, PARTNER_RESOURCES } from '../src/data/toolsSeoData.js';
import { CITIES_DATA } from '../src/data/citiesData.js';
import { BLOG_POSTS } from '../src/data/blogData.js';
import { SERVICE_PAGES_LIST } from '../src/data/servicePagesData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '../dist');
const ROOT_DIR = path.resolve(__dirname, '../../');

if (!fs.existsSync(DIST_DIR)) {
  console.error('Error: dist directory does not exist. Run vite build first.');
  process.exit(1);
}

const templatePath = path.join(DIST_DIR, 'index.html');
const baseTemplate = fs.readFileSync(templatePath, 'utf8');

// Global navigation header for crawlable pre-rendered HTML (Crisp Mint & Ocean Teal)
const renderHeader = (currentPath) => `
<a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-teal-600 focus:text-white font-bold rounded-lg shadow-lg">Skip to main content</a>
<header class="w-full border-b border-teal-500/20 bg-white/95 py-3.5 sm:py-4 px-4 sm:px-6 sticky top-0 z-50 backdrop-blur-xl">
  <div class="max-w-7xl mx-auto flex items-center justify-between">
    <a href="/" class="flex items-center gap-2.5 text-slate-900 font-bold text-base hover:text-teal-600 transition-colors">
      <picture>
        <source srcset="/logo-mark.webp" type="image/webp">
        <img src="/logo-mark.png" alt="Waqas Mehmood Logo" width="36" height="36" decoding="async" class="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0" />
      </picture>
      <div class="leading-tight">
        <span class="block font-extrabold text-[15px] tracking-tight text-slate-900">WAQAS MEHMOOD</span>
        <span class="hidden sm:block text-[9.5px] text-teal-700 font-mono tracking-wider uppercase font-bold">SEO & Growth Architect</span>
      </div>
    </a>
    <nav class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700" aria-label="Main Navigation">
      <a href="/" class="hover:text-teal-600 transition-colors ${currentPath === '/' ? 'text-teal-600 font-semibold' : ''}">Home</a>
      <a href="/services" class="hover:text-teal-600 transition-colors ${currentPath === '/services' ? 'text-teal-600 font-semibold' : ''}">Services</a>
      <a href="/all-tools" class="hover:text-teal-600 transition-colors ${currentPath === '/all-tools' ? 'text-teal-600 font-semibold' : ''}">All Tools</a>
      <a href="/blog" class="hover:text-teal-600 transition-colors ${currentPath === '/blog' ? 'text-teal-600 font-semibold' : ''}">Blog</a>
      <a href="/on-page-seo" class="hover:text-teal-600 transition-colors ${currentPath === '/on-page-seo' ? 'text-teal-600 font-semibold' : ''}">On-Page</a>
      <a href="/technical-seo" class="hover:text-teal-600 transition-colors ${currentPath === '/technical-seo' ? 'text-teal-600 font-semibold' : ''}">Technical</a>
      <a href="/local-seo" class="hover:text-teal-600 transition-colors ${currentPath === '/local-seo' ? 'text-teal-600 font-semibold' : ''}">Local SEO</a>
      <a href="/about" class="hover:text-teal-600 transition-colors ${currentPath === '/about' ? 'text-teal-600 font-semibold' : ''}">About</a>
      <a href="/contact" class="hover:text-teal-600 transition-colors ${currentPath === '/contact' ? 'text-teal-600 font-semibold' : ''}">Contact</a>
      <a href="https://ext.waqasmehmood.com/" target="_blank" rel="noopener noreferrer" class="hidden xl:inline-flex items-center gap-1 text-teal-600 hover:text-teal-700 font-semibold">Extension ⚡</a>
    </nav>
    <div class="flex items-center gap-3">
      <a href="https://ext.waqasmehmood.com/" target="_blank" rel="noopener noreferrer" class="hidden sm:inline-flex px-3 py-1.5 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200 hover:bg-teal-600 hover:text-white transition-all">Chrome Extension</a>
      <a href="/contact" class="px-5 py-2 rounded-full text-xs font-bold bg-teal-600 hover:bg-teal-500 text-white shadow-[0_0_20px_rgba(13,148,136,0.35)] transition-all">Free Audit</a>
    </div>
  </div>
</header>
`;

// Global crawlable footer with extensive contextual internal links
const renderFooter = () => `
<footer class="w-full border-t border-slate-200 bg-[#f8fafc] py-12 px-4 sm:px-6 text-slate-600 text-xs">
  <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
    <div>
      <div class="flex items-center gap-3 text-slate-900 font-bold text-base mb-3">
        <picture>
          <source srcset="/logo-mark.webp" type="image/webp">
          <img src="/logo-mark.png" alt="Waqas Mehmood Logo" width="40" height="40" loading="lazy" decoding="async" class="w-9 h-9 sm:w-10 sm:h-10 object-contain shrink-0" />
        </picture>
        <div>
          <span class="block text-slate-900 font-extrabold text-sm leading-tight">Waqas Mehmood</span>
          <span class="block text-[10px] text-teal-700 font-mono tracking-wider uppercase font-bold">Best SEO Expert & Senior Specialist</span>
        </div>
      </div>
      <p class="leading-relaxed mb-3 text-slate-600">Senior SEO Specialist, Growth Engineer & Full-Stack Developer providing high-impact SEO management, technical audits, and 35 free in-house digital marketing tools.</p>
      
      <div class="mb-3 text-xs text-slate-600 space-y-1">
        <div><strong>Location:</strong> Flat 53 3rd Floor, unit 10 5th Street, Bismillah City Latifabad, Hyderabad, Sindh 71000</div>
        <div><strong>Direct Phone:</strong> <a href="tel:+923033111126" class="text-teal-700 font-bold hover:underline">0303 3111126</a> (<a href="https://wa.me/923033111126" target="_blank" rel="noopener noreferrer" class="text-emerald-700 hover:underline">WhatsApp: +92 303 3111126</a>)</div>
        <div><strong>Hours:</strong> <span class="text-emerald-700 font-semibold">Open 24 hours (Monday to Sunday)</span></div>
      </div>

      <div class="mb-4">
        <span class="text-[11px] font-mono uppercase tracking-wider block mb-2 font-bold text-teal-700">Verified Profiles:</span>
        <div class="flex items-center gap-3">
          <a href="https://maps.google.com/?cid=11016835510682739502" target="_blank" rel="noopener noreferrer" class="hover:text-teal-600 font-bold text-teal-800 transition-colors flex items-center gap-1" title="Official Google Business Profile (CID: 11016835510682739502)">
            <span>Google Maps Profile</span>
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
          </a>
          <span>•</span>
          <a href="https://www.linkedin.com/in/waqas-mehmood-657b7a8b/" target="_blank" rel="noopener noreferrer" class="hover:text-teal-600 transition-colors" title="LinkedIn">LinkedIn</a>
          <span>•</span>
          <a href="https://wa.me/923033111126" target="_blank" rel="noopener noreferrer" class="hover:text-teal-600 transition-colors" title="WhatsApp">WhatsApp</a>
          <span>•</span>
          <a href="https://x.com/waqasmehmood89" target="_blank" rel="noopener noreferrer" class="hover:text-teal-600 transition-colors" title="X (Twitter)">X</a>
          <span>•</span>
          <a href="https://www.facebook.com/waqas.duacomm" target="_blank" rel="noopener noreferrer" class="hover:text-teal-600 transition-colors" title="Facebook">Facebook</a>
        </div>
      </div>

      <p class="text-slate-500">&copy; ${new Date().getFullYear()} Waqas Mehmood. All rights reserved. • <a href="/privacy" class="text-teal-600 hover:underline">Privacy Policy</a></p>
    </div>
    <div>
      <h3 class="text-slate-900 font-semibold text-sm mb-3">Commercial Services</h3>
      <ul class="space-y-2 mb-4">
        ${SERVICE_PAGES_LIST.map(sp => `<li><a href="${sp.route}" class="hover:text-teal-600 font-medium text-teal-700">${sp.navLabel}</a></li>`).join('\n        ')}
      </ul>
      <h3 class="text-slate-900 font-semibold text-sm mb-3">Core Tool Pillars</h3>
      <ul class="space-y-2">
        <li><a href="/on-page-seo" class="hover:text-teal-600">One Page SEO Tools</a></li>
        <li><a href="/off-page-seo" class="hover:text-teal-600">Off Page & Backlink Tools</a></li>
        <li><a href="/technical-seo" class="hover:text-teal-600">Technical SEO & Schema</a></li>
        <li><a href="/local-seo" class="hover:text-teal-600">Local SEO & Google Business</a></li>
        <li><a href="/ai-tools" class="hover:text-teal-600">Free AI Tools</a></li>
        <li><a href="/blog" class="hover:text-teal-600 font-semibold text-teal-700">SEO & Growth Blog &rarr;</a></li>
        <li><a href="/privacy" class="hover:text-teal-600">Privacy Policy</a></li>
      </ul>
    </div>
    <div>
      <h3 class="text-slate-900 font-semibold text-sm mb-3">Featured Free Tools</h3>
      <ul class="space-y-2">
        <li><a href="/tools/website-seo-checker" class="hover:text-teal-600">Website SEO Checker</a></li>
        <li><a href="/tools/keyword-density-checker" class="hover:text-teal-600">Keyword Density Checker</a></li>
        <li><a href="/tools/heading-checker" class="hover:text-teal-600">Heading Checker (H1-H6)</a></li>
        <li><a href="/tools/broken-link-checker" class="hover:text-teal-600">Broken Link Checker</a></li>
        <li><a href="/tools/schema-markup-validator" class="hover:text-teal-600">Schema Markup Validator</a></li>
        <li><a href="/tools/website-crawler" class="hover:text-teal-600">Free AI Website Crawler</a></li>
        <li><a href="/tools/ai-math-solver" class="hover:text-teal-600">Free AI Math Solver</a></li>
        <li><a href="https://ext.waqasmehmood.com/" target="_blank" rel="noopener noreferrer" class="hover:text-teal-600 text-teal-700 font-bold flex items-center gap-1"><span>Detailed SEO Chrome Extension ↗</span></a></li>
      </ul>
    </div>
    <div>
      <h3 class="text-slate-900 font-semibold text-sm mb-2.5">Local Catchment (Hyderabad & Surrounding)</h3>
      <ul class="space-y-1.5 text-xs mb-4">
        <li><a href="/locations/hyderabad#services" class="hover:text-teal-600 flex items-center gap-1.5"><span class="text-teal-600">📍</span> Internet Marketing in Latifabad</a></li>
        <li><a href="/locations/hyderabad#areas" class="hover:text-teal-600 flex items-center gap-1.5"><span class="text-teal-600">📍</span> SEO Services in Qasimabad</a></li>
        <li><a href="/locations/hyderabad#areas" class="hover:text-teal-600 flex items-center gap-1.5"><span class="text-teal-600">📍</span> Digital Agency in Saddar & Auto Bahn</a></li>
        <li><a href="/locations/hyderabad#areas" class="hover:text-teal-600 flex items-center gap-1.5"><span class="text-teal-600">📍</span> Local SEO in Kotri & Jamshoro</a></li>
        <li><a href="/locations/hyderabad" class="text-teal-700 font-bold hover:underline flex items-center gap-1.5"><span class="text-teal-600">⭐</span> SEO Expert in Hyderabad (HQ)</a></li>
      </ul>
      <h3 class="text-slate-900 font-semibold text-sm mb-2">Nationwide Client Services (Organic)</h3>
      <ul class="space-y-1 text-xs">
        <li><a href="/locations/karachi" class="hover:text-teal-600 flex items-center gap-1.5"><span>🌐</span> SEO Expert in Karachi</a></li>
        <li><a href="/locations/lahore" class="hover:text-teal-600 flex items-center gap-1.5"><span>🌐</span> SEO Services in Lahore</a></li>
        <li><a href="/locations/islamabad" class="hover:text-teal-600 flex items-center gap-1.5"><span>🌐</span> SEO Services in Islamabad &amp; Rawalpindi</a></li>
        <li><a href="/seo-services-dubai" class="hover:text-teal-600 flex items-center gap-1.5"><span>🌐</span> Dubai SEO Expert &amp; UAE Services</a></li>
        <li><a href="/contact" class="hover:text-teal-600 font-semibold text-teal-700">Request Custom SEO Audit &rarr;</a></li>
      </ul>
    </div>
  </div>
</footer>
`;

// Mobile sticky bottom navigation dock (Floating curved dock matching mockup)
const renderMobileDock = (currentPath) => `
<nav 
  class="md:hidden fixed bottom-4 left-4 right-4 z-50 bg-white/95 backdrop-blur-2xl border border-teal-500/25 rounded-full px-4 py-2 flex items-center justify-between shadow-[0_12px_35px_rgba(0,0,0,0.08),0_0_20px_rgba(13,148,136,0.12)] safe-area-bottom"
  aria-label="Mobile Bottom Navigation"
>
  <a href="/" class="flex items-center gap-1.5 transition-all ${currentPath === '/' ? 'px-3 py-1.5 rounded-full bg-teal-600 text-white font-bold shadow-[0_0_15px_rgba(13,148,136,0.35)] text-xs' : 'text-slate-600 hover:text-teal-600 flex-col gap-0.5 text-[10px] px-2'}">
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
    <span>Home</span>
  </a>
  <a href="/services" class="flex items-center gap-1.5 transition-all ${currentPath === '/services' ? 'px-3 py-1.5 rounded-full bg-teal-600 text-white font-bold shadow-[0_0_15px_rgba(13,148,136,0.35)] text-xs' : 'text-slate-600 hover:text-teal-600 flex-col gap-0.5 text-[10px] px-2'}">
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
    <span>Services</span>
  </a>
  <a href="/all-tools" class="flex items-center gap-1.5 transition-all ${currentPath === '/all-tools' ? 'px-3 py-1.5 rounded-full bg-teal-600 text-white font-bold shadow-[0_0_15px_rgba(13,148,136,0.35)] text-xs' : 'text-slate-600 hover:text-teal-600 flex-col gap-0.5 text-[10px] px-2'}">
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
    <span>Tools</span>
  </a>
  <a href="/contact" class="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-teal-600 to-teal-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-[0_0_15px_rgba(13,148,136,0.35)]">
    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
    <span>Contact</span>
  </a>
</nav>
`;

// Helper to assemble full HTML for any route
function generatePageHtml(options) {
  const {
    path: pagePath,
    title,
    description,
    canonicalPath = pagePath,
    robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    schemaJson,
    contentHtml
  } = options;

  let html = baseTemplate;

  // 1. Replace Title
  html = html.replace(/<title>.*?<\/title>/s, () => `<title>${title}</title>`);
  html = html.replace(/<meta name="title" content=".*?" \/>/s, () => `<meta name="title" content="${title}" />`);
  html = html.replace(/<meta property="og:title" content=".*?" \/>/s, () => `<meta property="og:title" content="${title}" />`);
  html = html.replace(/<meta (name|property)="twitter:title" content=".*?" \/>/s, () => `<meta name="twitter:title" content="${title}" />`);

  // 2. Replace Description
  html = html.replace(/<meta name="description" content=".*?" \/>/s, () => `<meta name="description" content="${description}" />`);
  html = html.replace(/<meta property="og:description" content=".*?" \/>/s, () => `<meta property="og:description" content="${description}" />`);
  html = html.replace(/<meta (name|property)="twitter:description" content=".*?" \/>/s, () => `<meta name="twitter:description" content="${description}" />`);

  // 3. Replace Canonical & OG URL (Self-referencing!)
  const fullCanonicalUrl = `https://waqasmehmood.com${canonicalPath === '/' ? '/' : canonicalPath}`;
  html = html.replace(/<link rel="canonical" href=".*?" \/>/s, () => `<link rel="canonical" href="${fullCanonicalUrl}" />`);
  html = html.replace(/<meta property="og:url" content=".*?" \/>/s, () => `<meta property="og:url" content="${fullCanonicalUrl}" />`);
  html = html.replace(/<meta (name|property)="twitter:url" content=".*?" \/>/s, () => `<meta name="twitter:url" content="${fullCanonicalUrl}" />`);

  // 4. Replace Robots
  html = html.replace(/<meta name="robots" content=".*?" \/>/s, `<meta name="robots" content="${robots}" />`);

  // 4.5 Ensure Open Graph & Twitter Social Image Cards (1200x630)
  const ogImageUrl = options.image || 'https://waqasmehmood.com/og-image.png';
  if (html.includes('property="og:image"')) {
    html = html.replace(/<meta property="og:image" content=".*?" \/>/s, `<meta property="og:image" content="${ogImageUrl}" />`);
  } else {
    html = html.replace('</head>', `  <meta property="og:image" content="${ogImageUrl}" />\n  <meta property="og:image:width" content="1200" />\n  <meta property="og:image:height" content="630" />\n  <meta property="og:image:alt" content="Waqas Mehmood - Best SEO Expert, Specialist & Growth Architect" />\n</head>`);
  }
  if (html.includes('name="twitter:image"') || html.includes('property="twitter:image"')) {
    html = html.replace(/<meta (name|property)="twitter:image" content=".*?" \/>/s, `<meta name="twitter:image" content="${ogImageUrl}" />`);
  } else {
    html = html.replace('</head>', `  <meta name="twitter:image" content="${ogImageUrl}" />\n</head>`);
  }

  // 5. Injected JSON-LD schema if provided
  if (schemaJson) {
    const schemaTag = `<script type="application/ld+json">\n${JSON.stringify(schemaJson, null, 2)}\n</script>`;
    html = html.replace('</head>', `  ${schemaTag}\n</head>`);
  }

  // 6. Inject crawlable semantic pre-rendered HTML into <div id="root">
  const rootContent = `
<div id="root" class="pb-28 md:pb-0 bg-[#fafafa] text-slate-800 overflow-x-clip w-full max-w-full">
  ${renderHeader(pagePath)}
  <main class="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-h-screen text-slate-700" id="main-content">
    ${contentHtml}
  </main>
  ${renderFooter()}
  ${renderMobileDock(pagePath)}
</div>
  `.trim();

  if (!html.includes('data-theme=')) {
    html = html.replace('<html lang="en">', '<html lang="en" data-theme="light">');
  } else {
    html = html.replace(/data-theme="[^"]*"/, 'data-theme="light"');
  }

  if (html.includes('<div id="root"></div>')) {
    html = html.replace('<div id="root"></div>', rootContent);
  } else {
    html = html.replace(/<div id="root">[\s\S]*?<\/body>/s, `${rootContent}\n  </body>`);
  }

  return html;
}

// Write file helper ensuring parent directory exists
function writeRouteFile(routePath, htmlContent) {
  let targetPath;
  if (routePath === '/' || routePath === '') {
    targetPath = path.join(DIST_DIR, 'index.html');
  } else if (routePath === '/404' || routePath === '404.html') {
    targetPath = path.join(DIST_DIR, '404.html');
  } else {
    const cleanRoute = routePath.replace(/^\//, '').replace(/\/$/, '');
    const dirPath = path.join(DIST_DIR, cleanRoute);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    targetPath = path.join(dirPath, 'index.html');
  }

  fs.writeFileSync(targetPath, htmlContent, 'utf8');
}

console.log('--- Starting Waqas Mehmood SSG & Pre-Rendering Engine ---');

const generatedRoutes = [];

// =========================================================================
// 1. HOMEPAGE (/)
// =========================================================================
const homeHtml = `
<!-- Bespoke Mockup Hero Section (Crisp Mint & Ocean Teal 2-Column Grid) -->
<section class="mb-16">
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
    <!-- Left Column: Eyebrow, Headline, Badges, CTAs -->
    <div class="lg:col-span-7 space-y-6 text-left">
      <div class="inline-flex items-center gap-2 text-teal-700 font-semibold text-xs sm:text-sm tracking-wide">
        <span class="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
        <span>Best SEO Expert in Pakistan &amp; Growth Engineer</span>
        <span class="text-teal-500/60">•</span>
        <span>Pakistan &amp; Global</span>
      </div>

      <h1 class="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
        Waqas Mehmood — Best SEO Expert in <br class="hidden sm:inline" />
        <span class="bg-gradient-to-r from-teal-600 via-teal-700 to-emerald-700 bg-clip-text text-transparent">Pakistan &amp; Growth Engineer</span>
      </h1>

      <p class="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
        Hire <strong class="seo-focus-keyword">Waqas Mehmood</strong>, a senior <strong class="seo-focus-keyword">SEO expert in Pakistan</strong> and full-stack growth engineer. Delivering developer-led <a href="/seo-services" class="text-teal-700 font-semibold hover:underline">SEO services in Pakistan</a>, <a href="/local-seo-services" class="text-teal-700 font-semibold hover:underline">local SEO expert</a> Google Maps 3-Pack domination, <a href="/technical-seo-services" class="text-teal-700 font-semibold hover:underline">technical SEO audits</a>, and certified <a href="/google-ads-management" class="text-teal-700 font-semibold hover:underline">Google Ads management</a> across <a href="/locations/hyderabad" class="text-teal-700 font-semibold hover:underline">Hyderabad</a>, <a href="/locations/karachi" class="text-teal-700 font-semibold hover:underline">Karachi</a>, <a href="/locations/lahore" class="text-teal-700 font-semibold hover:underline">Lahore</a>, <a href="/locations/islamabad" class="text-teal-700 font-semibold hover:underline">Islamabad</a>, and <a href="/seo-services-dubai" class="text-teal-700 font-semibold hover:underline">Dubai/UAE</a>.
      </p>

      <div class="pt-1">
        <a 
          href="https://maps.google.com/?cid=11016835510682739502" 
          target="_blank" 
          rel="noopener noreferrer" 
          class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 transition-all shadow-sm"
          title="Google Business Profile Verified Listing (CID: 11016835510682739502)"
        >
          <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>★ 5.0 Google Verified Profile • Latifabad, Hyderabad</span>
          <svg class="w-3.5 h-3.5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
        </a>
      </div>

      <!-- Tangible In-House Achievements & Extension Promotion (Authentic & Verified) -->
      <div class="flex flex-wrap items-center gap-4 pt-1 max-w-2xl">
        <!-- Card 1: Official Chrome Extension -->
        <a href="https://ext.waqasmehmood.com/" target="_blank" rel="noopener noreferrer" class="group flex items-center gap-3.5 px-4 sm:px-5 py-3 rounded-2xl bg-white border border-teal-500/25 hover:border-teal-500/60 shadow-sm hover:shadow-md transition-all text-left">
          <div class="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0 group-hover:scale-105 transition-transform">
            <svg class="w-5 h-5 text-teal-600" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.499A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.883-2.316L1.931 5.499zm13.722 5.046a5.455 5.455 0 0 1 1.802 5.097L13.5 24c5.185-.726 9.35-4.542 10.155-9.673H13.653l2 3.818zM12 7.636a4.364 4.364 0 1 0 0 8.728 4.364 4.364 0 0 0 0-8.728z"/>
            </svg>
          </div>
          <div>
            <div class="flex items-center gap-1.5 leading-tight">
              <span class="text-base sm:text-lg font-black text-slate-900 group-hover:text-teal-700 transition-colors">Detailed SEO &amp; AI</span>
              <span class="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">LIVE</span>
            </div>
            <div class="text-xs text-slate-500 font-medium mt-0.5">Chrome Web Store &bull; 100% Free</div>
          </div>
        </a>

        <!-- Card 2: 35 In-House Tools Suite -->
        <a href="/all-tools" class="group flex items-center gap-3.5 px-4 sm:px-5 py-3 rounded-2xl bg-white border border-teal-500/25 hover:border-teal-500/60 shadow-sm hover:shadow-md transition-all text-left">
          <div class="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0 group-hover:scale-105 transition-transform">
            <svg class="w-5 h-5 text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
            </svg>
          </div>
          <div>
            <div class="flex items-center gap-1.5 leading-tight">
              <span class="text-base sm:text-lg font-black text-slate-900 group-hover:text-teal-700 transition-colors">35 In-House Tools</span>
              <span class="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-teal-100 text-teal-800 border border-teal-300">FREE</span>
            </div>
            <div class="text-xs text-slate-500 font-medium mt-0.5">AEO, GEO &amp; Technical Suite</div>
          </div>
        </a>
      </div>

      <!-- Action CTAs in Ocean Teal -->
      <div class="flex flex-wrap items-center gap-6 pt-3">
        <a href="/contact" class="px-8 py-3.5 rounded-full font-bold text-sm bg-teal-600 hover:bg-teal-500 text-white shadow-[0_4px_25px_rgba(13,148,136,0.35)] transition-all">
          See Free Audit
        </a>
        <a href="#what-seo-services" class="text-teal-600 hover:text-teal-700 font-semibold text-sm flex items-center gap-1.5 transition-colors">
          <span>Free Audit Scan &rarr;</span>
        </a>
      </div>
    </div>

    <!-- Right Column: Executive Portrait with Crisp Circular Mint Aura Glow & Frame -->
    <div class="lg:col-span-5 relative flex items-center justify-center mt-6 lg:mt-0">
      <div class="absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full bg-gradient-to-tr from-teal-400/25 via-emerald-300/20 to-teal-500/10 blur-2xl pointer-events-none"></div>
      <div class="relative z-10 portrait-hero-frame">
        <picture>
          <source srcset="/waqas-portrait.webp" type="image/webp">
          <img src="/waqas-portrait.png" alt="Waqas Mehmood - Best SEO Expert & Senior SEO Specialist" width="368" height="368" class="w-64 h-64 sm:w-80 sm:h-80 lg:w-92 lg:h-92 rounded-full object-cover shadow-sm" loading="eager" decoding="async" />
        </picture>
      </div>
    </div>
  </div>

  <!-- Row Below Hero: 3 Service Cards on Left + Proof & Review on Right (Mint & Teal) -->
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 mb-8">
    <!-- 3 Cards on Left -->
    <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="p-5 rounded-2xl bg-white border border-teal-500/20 hover:border-teal-500/40 transition-all flex flex-col justify-between space-y-4 shadow-sm">
        <div class="space-y-3">
          <div class="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 font-bold">🔍</div>
          <h3 class="text-base font-bold text-slate-900">Technical SEO Strategy</h3>
          <p class="text-xs text-slate-600 leading-relaxed">Deep <strong class="seo-focus-keyword">Technical SEO</strong> architectures, crawl budget optimization, and Page 1 ranking strategies.</p>
        </div>
        <a href="/services" class="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1">Learn More &rarr;</a>
      </div>

      <div class="p-5 rounded-2xl bg-white border border-teal-500/20 hover:border-teal-500/40 transition-all flex flex-col justify-between space-y-4 shadow-sm">
        <div class="space-y-3">
          <div class="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 font-bold">📝</div>
          <h3 class="text-base font-bold text-slate-900">On-Page SEO Optimization</h3>
          <p class="text-xs text-slate-600 leading-relaxed">Data-backed <strong class="seo-focus-keyword">On-Page SEO</strong>, search intent clustering, and conversion-focused content.</p>
        </div>
        <a href="/services" class="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1">Learn More &rarr;</a>
      </div>

      <div class="p-5 rounded-2xl bg-white border border-teal-500/20 hover:border-teal-500/40 transition-all flex flex-col justify-between space-y-4 shadow-sm">
        <div class="space-y-3">
          <div class="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 font-bold">🔗</div>
          <h3 class="text-base font-bold text-slate-900">Local SEO & Link Building</h3>
          <p class="text-xs text-slate-600 leading-relaxed">Top <strong class="seo-focus-keyword">Local SEO</strong> 3-Pack domination, high-DA backlink acquisition, and brand authority.</p>
        </div>
        <a href="/services" class="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1">Learn More &rarr;</a>
      </div>
    </div>

    <!-- Right Side: Partner Logos + 5-Star Testimonial -->
    <div class="lg:col-span-5 flex flex-col justify-between space-y-4">
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-around gap-4 shadow-sm">
        <div class="flex items-center gap-2 text-slate-700 font-bold tracking-wider text-xs">
          <span class="w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center text-white font-black text-[9px]">S</span>
          <span>SEMRUSH</span>
        </div>
        <div class="text-slate-700 font-extrabold tracking-tight text-sm">
          <span class="text-teal-600">a</span>hrefs
        </div>
        <div class="flex items-center gap-1.5 text-slate-700 font-semibold text-xs">
          <span>Google Console</span>
        </div>
      </div>

      <div class="p-5 rounded-2xl bg-[#f0fdf4] border border-teal-500/25 shadow-sm space-y-3">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full border border-teal-300 overflow-hidden shrink-0 shadow-sm">
              <picture>
                <source srcset="/waqas-portrait.webp" type="image/webp">
                <img src="/waqas-portrait.png" alt="Waqas Mehmood" width="40" height="40" loading="lazy" decoding="async" class="w-full h-full object-cover" />
              </picture>
            </div>
            <div>
              <div class="text-sm font-bold text-slate-900 leading-tight">Waqas Mehmood</div>
              <div class="text-[11px] text-slate-500">@mehmood</div>
            </div>
          </div>
          <div class="flex items-center text-teal-600 text-xs tracking-widest">
            ★★★★★
          </div>
        </div>
        <p class="text-xs text-slate-700 leading-relaxed italic">
          "Waqas scaled our organic revenue 3x in six months with razor-sharp technical SEO."
        </p>
        <div class="pt-1">
          <a href="/contact" class="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1">
            <span>Learn more &rarr;</span>
          </a>
        </div>
      </div>
    </div>
  </div>

  <!-- Extension Promo Banner in Mint & Teal -->
  <div class="p-4 rounded-2xl bg-gradient-to-r from-white via-[#f0fdf4] to-teal-50/50 border border-teal-500/25 flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 shadow-sm">
    <div class="flex items-center gap-3">
      <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-600 flex items-center justify-center font-black text-white shrink-0 text-sm shadow-sm">
        WM
      </div>
      <div>
        <div class="flex items-center gap-2">
          <span class="font-bold text-sm text-slate-900">Detailed SEO & AI Engine 2026 (Official Chrome Extension)</span>
          <span class="px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 border border-teal-200 text-[10px] font-bold">Approved & Free</span>
        </div>
        <p class="text-xs text-slate-600 mt-0.5">
          Inspect On-Page tags, Schema JSON-LD, H1-H6 hierarchy, and 2026 AI Overviews citability in 1 click.
        </p>
      </div>
    </div>
    <a href="https://ext.waqasmehmood.com/" target="_blank" rel="noopener noreferrer" class="shrink-0 px-4 py-2 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-500 text-white transition-all whitespace-nowrap shadow-sm">
      <span>Get Extension &rarr;</span>
    </a>
  </div>
</section>

<section class="mb-16 grid grid-cols-1 md:grid-cols-4 gap-6">
  <div class="p-6 rounded-2xl bg-white border border-teal-500/20 shadow-sm">
    <div class="text-3xl font-black text-teal-700 mb-1">10+ Years</div>
    <div class="text-xs text-slate-600 font-medium">Digital Marketing & SEO Engineering</div>
  </div>
  <div class="p-6 rounded-2xl bg-white border border-teal-500/20 shadow-sm">
    <div class="text-3xl font-black text-teal-700 mb-1">35 In-House</div>
    <div class="text-xs text-slate-600 font-medium">Native Free On-Page & Technical SEO Tools</div>
  </div>
  <div class="p-6 rounded-2xl bg-white border border-teal-500/20 shadow-sm">
    <div class="text-3xl font-black text-emerald-600 mb-1">340% Avg</div>
    <div class="text-xs text-slate-600 font-medium">Organic Revenue & Ranking Growth</div>
  </div>
  <div class="p-6 rounded-2xl bg-white border border-teal-500/20 shadow-sm">
    <div class="text-3xl font-black text-teal-700 mb-1">Sub-Second</div>
    <div class="text-xs text-slate-600 font-medium">Core Web Vitals & PageSpeed Architecture</div>
  </div>
</section>

<!-- AEO DIRECT ANSWER: WHAT SEO SERVICES -->
<section class="mb-16" id="what-seo-services">
  <div class="p-8 rounded-3xl bg-slate-900/70 border border-slate-800">
    <span class="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 mb-2 block">Direct Answer • AEO & Search Intent</span>
    <h2 id="seo-services" class="text-2xl md:text-3xl font-bold text-white mb-4 scroll-mt-20">What SEO Services Does Waqas Mehmood Provide?</h2>
    <p class="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
      Waqas Mehmood provides end-to-end SEO services covering comprehensive technical SEO audits, Core Web Vitals optimization, on-page topical keyword siloing, high-intent Local SEO Google Maps 3-Pack rankings, and dedicated monthly SEO management. Every retainer is paired with 35 free proprietary in-house diagnostic tools built natively for deep DOM analysis.
    </p>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
      <a href="/technical-seo" class="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 text-slate-200 hover:text-white transition-all block">
        <div class="font-bold text-amber-400 mb-1">Technical SEO Audits</div>
        <div class="text-slate-400 text-[11px]">Crawl budget, status codes & schema</div>
      </a>
      <a href="/local-seo" class="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 text-slate-200 hover:text-white transition-all block">
        <div class="font-bold text-emerald-400 mb-1">Local SEO 3-Pack</div>
        <div class="text-slate-400 text-[11px]">Google Business & NAP citations</div>
      </a>
      <a href="/on-page-seo" class="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 text-slate-200 hover:text-white transition-all block">
        <div class="font-bold text-orange-400 mb-1">On-Page Architecture</div>
        <div class="text-slate-400 text-[11px]">Keyword clusters & semantic headings</div>
      </a>
      <a href="/off-page-seo" class="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 text-slate-200 hover:text-white transition-all block">
        <div class="font-bold text-amber-400 mb-1">White-Hat Authority</div>
        <div class="text-slate-400 text-[11px]">Contextual backlinks & link audits</div>
      </a>
    </div>
  </div>
</section>

<!-- AEO DIRECT ANSWER: TECHNICAL SEO AUDIT -->
<section class="mb-16" id="technical-seo-audit">
  <div class="p-8 rounded-3xl bg-slate-900/70 border border-slate-800">
    <span class="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 mb-2 block">Definition & Diagnostic Standards</span>
    <h2 id="technical-seo-audit-heading" class="text-2xl md:text-3xl font-bold text-white mb-4 scroll-mt-20">What Is a Technical SEO Audit?</h2>
    <p class="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
      A technical SEO audit is a review of website infrastructure factors that affect how search engine bots crawl, render, index, and rank web pages. It evaluates indexability status codes, robots.txt directives, XML sitemaps, canonical tags, redirect chains, JSON-LD structured data, and mobile Core Web Vitals (LCP, INP, CLS) to eliminate architectural bottlenecks.
    </p>
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-300">
      <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">✓ Crawlability & Indexation</div>
      <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">✓ Canonical & Redirect Paths</div>
      <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">✓ JSON-LD Schema Validation</div>
      <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">✓ Core Web Vitals & Speed</div>
    </div>
  </div>
</section>

<!-- AEO DIRECT ANSWER: LOCAL SEO -->
<section class="mb-16" id="local-seo-ranking">
  <div class="p-8 rounded-3xl bg-slate-900/70 border border-slate-800">
    <span class="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 mb-2 block">Actionable Local Strategy</span>
    <h2 id="local-seo-benefits" class="text-2xl md:text-3xl font-bold text-white mb-4 scroll-mt-20">How Can Local SEO Help a Business?</h2>
    <p class="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
      Local SEO helps physical and service-area businesses capture high-converting customers searching in their immediate geographic market. Waqas Mehmood executes a proven 3-stage local search roadmap:
    </p>
    <ol class="space-y-4 text-xs sm:text-sm text-slate-300 list-decimal list-inside">
      <li class="p-3 rounded-xl bg-slate-950 border border-slate-800 leading-relaxed">
        <strong class="text-white">Google Business Profile (GBP) Optimization:</strong> Selecting dominant primary categories, creating complete geo-attribute profiles, and publishing regular product updates.
      </li>
      <li class="p-3 rounded-xl bg-slate-950 border border-slate-800 leading-relaxed">
        <strong class="text-white">100% Consistent NAP Citations:</strong> Aligning Name, Address, and Phone Number across all major business directories to build unbreakable local entity confidence.
      </li>
      <li class="p-3 rounded-xl bg-slate-950 border border-slate-800 leading-relaxed">
        <strong class="text-white">Localized Landing Pages & Schema:</strong> Structuring city-specific landing pages (such as <a href="/seo-expert-in-hyderabad" class="text-amber-400 hover:underline">Hyderabad</a>, <a href="/locations/karachi" class="text-amber-400 hover:underline">Karachi</a>, <a href="/locations/lahore" class="text-amber-400 hover:underline">Lahore</a>, and <a href="/locations/islamabad" class="text-amber-400 hover:underline">Islamabad</a>) with nested LocalBusiness schema markup.
      </li>
    </ol>
  </div>
</section>

<!-- AEO COMPARISON TABLE: SEO VS GOOGLE ADS -->
<section class="mb-16" id="seo-vs-google-ads">
  <div class="p-8 rounded-3xl bg-slate-900/70 border border-slate-800 overflow-x-auto">
    <span class="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 mb-2 block">Strategic Comparison Table</span>
    <h2 id="seo-vs-google-ads-heading" class="text-2xl md:text-3xl font-bold text-white mb-4 scroll-mt-20">SEO vs. Google Ads: What Is the Difference?</h2>
    <p class="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
      Understanding when to deploy organic search optimization versus paid search advertising maximizes total marketing blended return on investment (ROAS):
    </p>
    <table class="w-full text-left text-xs sm:text-sm text-slate-300 border-collapse min-w-[550px]" id="comparison-table-seo-vs-ads" aria-label="SEO vs Google Ads Comparison Table">
      <caption class="sr-only">Strategic Comparison between Organic Search (SEO) and Google Ads (PPC)</caption>
      <thead>
        <tr class="border-b border-slate-800 text-white font-mono text-xs uppercase bg-slate-950/60">
          <th scope="col" class="p-3 font-semibold text-amber-400">Evaluation Metric</th>
          <th scope="col" class="p-3 font-semibold text-white">Organic Search (SEO)</th>
          <th scope="col" class="p-3 font-semibold text-orange-400">Google Ads (PPC)</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-800/60">
        <tr>
          <td class="p-3 font-medium text-white">Time to Results</td>
          <td class="p-3">2–4 weeks (technical), 3–6 months (commercial keywords)</td>
          <td class="p-3">Instant (traffic begins within hours of campaign launch)</td>
        </tr>
        <tr>
          <td class="p-3 font-medium text-white">Cost Structure</td>
          <td class="p-3">Fixed investment with zero per-click media fees</td>
          <td class="p-3">Pay-Per-Click (PPC) media fees on every user visit</td>
        </tr>
        <tr>
          <td class="p-3 font-medium text-white">Traffic Longevity</td>
          <td class="p-3">Compounding equity; rankings persist without monthly ad spend</td>
          <td class="p-3">Immediate stop; traffic ceases the moment daily budget depletes</td>
        </tr>
        <tr>
          <td class="p-3 font-medium text-white">Click-Through Rate (CTR)</td>
          <td class="p-3">60%–70% of search clicks go to organic organic listings</td>
          <td class="p-3">2%–5% average CTR across competitive search keywords</td>
        </tr>
        <tr>
          <td class="p-3 font-medium text-white">Recommended Strategy</td>
          <td class="p-3 text-amber-300" colspan="2">Combine Google Ads search query intelligence with long-term Organic SEO siloing for maximum blended ROAS.</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>

<!-- 4 PILLARS DIRECTORY -->
<section class="mb-16" id="four-pillars-section">
  <h2 id="four-pillars" class="text-2xl md:text-3xl font-bold text-white mb-6 scroll-mt-20">Four Pillars of Organic Search Dominance</h2>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div class="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-amber-500/40 transition-all">
      <h3 id="pillar-one-page-seo" class="text-xl font-bold text-amber-400 mb-3"><a href="/on-page-seo" class="hover:underline">1. One Page SEO (10 Free Analyzers)</a></h3>
      <p class="text-slate-300 text-sm leading-relaxed mb-4">Deep DOM keyword density checks, meta tag length analysis, H1-H6 heading hierarchy validation, SERP visualizers, and content uniqueness scoring.</p>
      <a href="/on-page-seo" class="text-xs font-semibold text-amber-400 hover:text-amber-300">Open One-Page SEO Suite &rarr;</a>
    </div>
    <div class="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-amber-500/40 transition-all">
      <h3 id="pillar-off-page-seo" class="text-xl font-bold text-orange-400 mb-3"><a href="/off-page-seo" class="hover:underline">2. Off Page SEO & Backlink Analyzers</a></h3>
      <p class="text-slate-300 text-sm leading-relaxed mb-4">Backlink readiness testing, domain authority signals, referring domain diversity, and anchor text over-optimization risk detection.</p>
      <a href="/off-page-seo" class="text-xs font-semibold text-orange-400 hover:text-orange-300">Explore Backlink Tools &rarr;</a>
    </div>
    <div class="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-amber-500/40 transition-all">
      <h3 id="pillar-technical-seo" class="text-xl font-bold text-emerald-400 mb-3"><a href="/technical-seo" class="hover:underline">3. Technical SEO & Schema Markup</a></h3>
      <p class="text-slate-300 text-sm leading-relaxed mb-4">Core Web Vitals TTFB testing, XML sitemap validation, robots.txt bot directives analysis, and JSON-LD structured data validation.</p>
      <a href="/technical-seo" class="text-xs font-semibold text-emerald-400 hover:text-emerald-300">Run Technical SEO Tools &rarr;</a>
    </div>
    <div class="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-amber-500/40 transition-all">
      <h3 id="pillar-local-seo" class="text-xl font-bold text-amber-400 mb-3"><a href="/local-seo" class="hover:underline">4. Local SEO & Google Business Profile</a></h3>
      <p class="text-slate-300 text-sm leading-relaxed mb-4">Google Maps 3-Pack rank tracking, NAP consistency verification across citations, and LocalBusiness schema generators.</p>
      <a href="/local-seo" class="text-xs font-semibold text-amber-400 hover:text-amber-300">Audit Local SEO Signals &rarr;</a>
    </div>
  </div>
</section>

<!-- FREQUENTLY ASKED QUESTIONS (AEO STRUCTURED) -->
<section class="mb-16" id="faq">
  <h2 id="frequently-asked-questions" class="text-2xl font-bold text-white mb-6 scroll-mt-20">Frequently Asked Questions</h2>
  <div class="space-y-4">
    <div class="p-6 rounded-2xl bg-slate-900/40 border border-slate-800">
      <h3 id="faq-services-provided" class="font-bold text-white text-base mb-2">What SEO services does Waqas Mehmood provide?</h3>
      <p class="text-slate-300 text-sm leading-relaxed">Waqas Mehmood provides end-to-end SEO services including comprehensive technical SEO audits, Core Web Vitals remediation, on-page topical siloing, Local SEO Google Maps 3-Pack rankings, and 35 proprietary in-house diagnostic tools.</p>
    </div>
    <div class="p-6 rounded-2xl bg-slate-900/40 border border-slate-800">
      <h3 id="faq-technical-audit-frequency" class="font-bold text-white text-base mb-2">What is a technical SEO audit and how often should it be conducted?</h3>
      <p class="text-slate-300 text-sm leading-relaxed">A technical SEO audit evaluates infrastructure factors affecting crawlability, indexation, rendering, and Core Web Vitals. An in-depth audit should be performed quarterly or before any major website redesign or CMS migration.</p>
    </div>
    <div class="p-6 rounded-2xl bg-slate-900/40 border border-slate-800">
      <h3 id="faq-seo-results-timeline" class="font-bold text-white text-base mb-2">How long does it take to see real results from SEO?</h3>
      <p class="text-slate-300 text-sm leading-relaxed">Technical SEO fixes and indexation corrections show diagnostic improvements within 2 to 4 weeks. High-intent commercial rankings typically mature within 3 to 6 months as topical authority builds.</p>
    </div>
    <div class="p-6 rounded-2xl bg-slate-900/40 border border-slate-800">
      <h3 id="faq-proprietary-tools" class="font-bold text-white text-base mb-2">What makes your 35 in-house SEO tools different from SaaS tools?</h3>
      <p class="text-slate-300 text-sm leading-relaxed">Our 35 tools are custom written natively in PHP Laravel without third-party API dependencies or paywalls. They perform direct live DOM parsing, providing transparent and instant SEO insights without sign-up friction.</p>
    </div>
    <div class="p-6 rounded-2xl bg-slate-900/40 border border-slate-800">
      <h3 id="faq-combining-ads-seo" class="font-bold text-white text-base mb-2">Can you manage both Google Ads and Organic SEO simultaneously?</h3>
      <p class="text-slate-300 text-sm leading-relaxed">Yes, combining PPC with organic SEO is optimal. Converting search query data from Google Ads directly informs the organic content strategy, while first-page organic rankings allow reducing expensive ad spend on high-volume terms.</p>
    </div>
    <div class="p-6 rounded-2xl bg-slate-900/40 border border-slate-800">
      <h3 id="faq-geo-engine-optimization" class="font-bold text-white text-base mb-2">How does Generative Engine Optimization (GEO) differ from traditional SEO?</h3>
      <p class="text-slate-300 text-sm leading-relaxed">Generative Engine Optimization (GEO) focuses on structuring content with direct factual definitions, semantic JSON-LD schema, and verifiable entity proof so AI answer engines like ChatGPT, Perplexity, and Google AI Overviews can accurately cite your website as an authoritative source.</p>
    </div>
  </div>
</section>
`;

writeRouteFile('/', generatePageHtml({
  path: '/',
  title: 'Waqas Mehmood — Best SEO Expert in Pakistan & Local SEO Specialist',
  description: 'Hire Waqas Mehmood — Top SEO Expert in Pakistan & Hyderabad. Proven Google Maps 3-Pack, Technical SEO audits, AI Search (GEO) & 35 free SEO tools. Get a free audit!',
  contentHtml: homeHtml
}));
generatedRoutes.push('/');

// =========================================================================
// 2. SERVICES (/services)
// =========================================================================
const servicesHtml = `
<nav aria-label="Breadcrumb" class="mb-6 text-xs text-slate-400">
  <ol class="flex items-center gap-2">
    <li><a href="/" class="hover:text-cyan-400">Home</a></li>
    <li>/</li>
    <li class="text-cyan-400 font-semibold">Services</li>
  </ol>
</nav>
<section class="mb-16">
  <h1 class="text-3xl md:text-5xl font-black text-white tracking-tight mb-6">
    Best SEO Services & Dedicated SEO Management
  </h1>
  <p class="text-base md:text-lg text-slate-300 max-w-3xl mb-8 leading-relaxed">
    Looking for a reliable, technical partner to take complete ownership of your search engine rankings? <strong class="text-white">Waqas Mehmood</strong> provides end-to-end <strong class="seo-focus-keyword">Best SEO Services</strong> and monthly <strong class="seo-focus-keyword">SEO Management</strong> retainers that bridge the gap between technical software development and aggressive growth marketing.
  </p>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
    <div class="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
      <h2 class="text-lg font-bold text-cyan-400 mb-2">Technical SEO Audits</h2>
      <p class="text-slate-300 text-xs leading-relaxed">Fix crawl errors, JavaScript rendering issues, redirect loops, and Core Web Vitals to maximize Google crawl budget efficiency.</p>
    </div>
    <div class="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
      <h2 class="text-lg font-bold text-indigo-400 mb-2">On-Page Content Siloing</h2>
      <p class="text-slate-300 text-xs leading-relaxed">Topical authority clustering, keyword intent mapping, meta optimization, and internal anchor text hierarchy.</p>
    </div>
    <div class="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
      <h2 class="text-lg font-bold text-emerald-400 mb-2">White-Hat Link Authority</h2>
      <p class="text-slate-300 text-xs leading-relaxed">High-relevance contextual backlinks, digital PR outreach, and competitor link profile interception.</p>
    </div>
  </div>
  <div class="p-8 rounded-2xl bg-gradient-to-r from-cyan-950/40 to-indigo-950/40 border border-cyan-800/40">
    <h3 class="text-xl font-bold text-white mb-2">Ready to scale your organic search traffic?</h3>
    <p class="text-slate-300 text-sm mb-6">Schedule a 1-on-1 discovery session with Waqas Mehmood and receive a customized 6-month growth roadmap.</p>
    <a href="/contact" class="px-6 py-3 rounded-xl font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all inline-block">Contact Waqas Now</a>
  </div>
</section>
`;

writeRouteFile('/services', generatePageHtml({
  path: '/services',
  title: 'Best SEO Services & SEO Management (2026) | Waqas Mehmood',
  description: 'Hire Waqas Mehmood for high-ROAS SEO management, technical audits, link building, and organic scaling. Get your custom data-driven SEO proposal today!',
  contentHtml: servicesHtml
}));
generatedRoutes.push('/services');

// =========================================================================
// 2.5. DEDICATED COMMERCIAL SERVICE LANDING PAGES (5 MONEY PAGES)
// =========================================================================
for (const sp of SERVICE_PAGES_LIST) {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `https://waqasmehmood.com${sp.route}#service`,
        "name": sp.focusKeyword,
        "description": sp.seoDesc,
        "url": `https://waqasmehmood.com${sp.route}`,
        "provider": {
          "@type": "Person",
          "name": "Waqas Mehmood",
          "url": "https://waqasmehmood.com/about"
        },
        "areaServed": ["Pakistan", "Hyderabad", "Karachi", "Lahore", "Islamabad", "UAE"]
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://waqasmehmood.com${sp.route}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://waqasmehmood.com/" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://waqasmehmood.com/services" },
          { "@type": "ListItem", "position": 3, "name": sp.navLabel, "item": `https://waqasmehmood.com${sp.route}` }
        ]
      },
      ...(sp.faqs && sp.faqs.length > 0 ? [{
        "@type": "FAQPage",
        "@id": `https://waqasmehmood.com${sp.route}#faq`,
        "mainEntity": sp.faqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a }
        }))
      }] : [])
    ]
  };

  const spHtml = `
<nav aria-label="Breadcrumb" class="mb-6 text-xs text-slate-500 font-mono">
  <ol class="flex items-center gap-2">
    <li><a href="/" class="hover:text-teal-600">Home</a></li>
    <li>/</li>
    <li><a href="/services" class="hover:text-teal-600">Services</a></li>
    <li>/</li>
    <li class="text-teal-700 font-bold">${sp.navLabel}</li>
  </ol>
</nav>
<section class="rounded-3xl bg-white border border-teal-500/20 shadow-sm p-8 sm:p-12 space-y-6 mb-12">
  <span class="inline-block px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-xs font-bold text-teal-700">${sp.eyebrow}</span>
  <h1 class="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">${sp.h1}</h1>
  <p class="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">${sp.heroLead}</p>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
    ${sp.highlights.map(h => `
      <div class="p-4 rounded-2xl bg-[#f0fdf4] border border-teal-500/20">
        <div class="text-2xl font-black text-teal-700">${h.value}</div>
        <div class="text-xs text-slate-600 font-medium mt-0.5">${h.label}</div>
      </div>
    `).join('')}
  </div>
  <div class="flex flex-wrap items-center gap-4 pt-3">
    <a href="/contact" class="px-7 py-3.5 rounded-full font-bold text-sm bg-teal-600 hover:bg-teal-500 text-white shadow-lg transition-all">Request Free Audit &amp; Proposal &rarr;</a>
    <a href="https://wa.me/923033111126" target="_blank" rel="noopener noreferrer" class="px-6 py-3.5 rounded-full font-bold text-sm bg-slate-900 hover:bg-slate-800 text-white transition-all">WhatsApp: +92 303 3111126</a>
  </div>
</section>
<nav aria-label="Table of Contents" class="mb-10 p-5 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-mono font-bold uppercase tracking-wider text-teal-700 mb-2">Table of Contents — Quick Jump</div>
  <ul class="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-slate-700">
    <li><a href="#deliverables" class="hover:text-teal-600 hover:underline">1. Core Deliverables</a></li>
    <li><a href="#process" class="hover:text-teal-600 hover:underline">2. Execution Process</a></li>
    <li><a href="#tools" class="hover:text-teal-600 hover:underline">3. Free Diagnostic Tools &amp; Guides</a></li>
    <li><a href="#references" class="hover:text-teal-600 hover:underline">4. Official Standards &amp; City Coverage</a></li>
    <li><a href="#faq" class="hover:text-teal-600 hover:underline">5. Frequently Asked Questions</a></li>
  </ul>
</nav>
<section class="mb-12 space-y-6">
  <h2 id="deliverables" class="text-2xl sm:text-3xl font-black text-slate-900">${sp.focusKeyword}: Core Deliverables</h2>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
    ${sp.deliverables.map(d => `
      <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
        <h3 class="text-base font-bold text-slate-900">✓ ${d.title}</h3>
        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${d.desc}</p>
      </div>
    `).join('')}
  </div>
</section>
<section class="rounded-3xl bg-slate-900 p-8 sm:p-10 text-white space-y-6 mb-12">
  <h2 id="process" class="text-2xl sm:text-3xl font-black text-white">How We Execute ${sp.focusKeyword}</h2>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    ${sp.processSteps.map(st => `
      <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
        <div class="text-xs font-mono font-black text-cyan-400">STEP ${st.step}</div>
        <h3 class="text-sm font-bold text-white">${st.title}</h3>
        <p class="text-xs text-slate-400 leading-relaxed">${st.desc}</p>
      </div>
    `).join('')}
  </div>
</section>
<section id="tools" class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
  <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
    <h3 class="text-sm font-bold text-slate-900">Free In-House Diagnostic Tools</h3>
    <ul class="space-y-2 text-xs font-bold text-teal-700">
      ${sp.relatedTools.map(t => `<li><a href="${t.url}" class="hover:underline">${t.title} &rarr;</a></li>`).join('')}
      <li><a href="/detailed-seo-ai" class="hover:underline">Detailed SEO &amp; AI Engine — Free SEO Chrome Extension &rarr;</a></li>
    </ul>
  </div>
  <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
    <h3 class="text-sm font-bold text-slate-900">Related Engineering Playbooks</h3>
    <ul class="space-y-2 text-xs font-bold text-teal-700">
      ${sp.relatedBlogs.map(b => `<li><a href="${b.url}" class="hover:underline">${b.title} &rarr;</a></li>`).join('')}
      <li><a href="/all-tools" class="hover:underline">Explore All 25+ Free SEO &amp; AI Audit Tools &rarr;</a></li>
    </ul>
  </div>
</section>
<section id="references" class="mb-12 p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
  <h2 class="text-lg font-bold text-slate-900">Compliance Standards &amp; Regional Service Coverage</h2>
  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
    All ${sp.focusKeyword} strictly follow <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer" class="text-teal-700 font-semibold hover:underline">Google Search Central SEO Starter Guidelines</a>, <a href="https://web.dev/articles/vitals" target="_blank" rel="noopener noreferrer" class="text-teal-700 font-semibold hover:underline">Web.dev Core Web Vitals</a>, and <a href="https://schema.org/" target="_blank" rel="noopener noreferrer" class="text-teal-700 font-semibold hover:underline">Schema.org structured data standards</a>. Available across <a href="/locations/hyderabad" class="text-teal-700 font-semibold hover:underline">Hyderabad</a>, <a href="/locations/karachi" class="text-teal-700 font-semibold hover:underline">Karachi</a>, <a href="/locations/lahore" class="text-teal-700 font-semibold hover:underline">Lahore</a>, <a href="/locations/islamabad" class="text-teal-700 font-semibold hover:underline">Islamabad &amp; Rawalpindi</a>, and <a href="/seo-services-dubai" class="text-teal-700 font-semibold hover:underline">Dubai/UAE</a>.
  </p>
</section>
<section class="space-y-4 mb-12">
  <h2 id="faq" class="text-2xl font-black text-slate-900">Frequently Asked Questions — ${sp.focusKeyword}</h2>
  <div class="space-y-3">
    ${sp.faqs.map(f => `
      <div class="p-5 rounded-2xl bg-white border border-slate-200">
        <h3 class="text-sm font-bold text-slate-900 mb-1.5">${f.q}</h3>
        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${f.a}</p>
      </div>
    `).join('')}
  </div>
</section>
  `;

  writeRouteFile(sp.route, generatePageHtml({
    path: sp.route,
    title: sp.seoTitle,
    description: sp.seoDesc,
    canonicalPath: sp.route,
    schemaJson: serviceSchema,
    contentHtml: spHtml
  }));
  generatedRoutes.push(sp.route);
}

// =========================================================================
// 3. ABOUT (/about)
// =========================================================================
const aboutHtml = `
<nav aria-label="Breadcrumb" class="mb-6 text-xs text-slate-400">
  <ol class="flex items-center gap-2">
    <li><a href="/" class="hover:text-cyan-400">Home</a></li>
    <li>/</li>
    <li class="text-cyan-400 font-semibold">About</li>
  </ol>
</nav>
<section class="mb-16">
  <h1 class="text-3xl md:text-5xl font-black text-white tracking-tight mb-6">
    About Waqas Mehmood | Best SEO Expert & Senior Specialist
  </h1>
  <p class="text-base md:text-lg text-slate-300 max-w-3xl mb-8 leading-relaxed">
    Assalam-o-Alaikum! I'm <strong class="text-white">Waqas Mehmood</strong>, an established <strong class="seo-focus-keyword">Best SEO Expert</strong> and senior <strong class="seo-focus-keyword">SEO Specialist</strong> delivering high-converting organic acquisition funnels, enterprise <strong class="seo-focus-keyword">Best SEO Services</strong>, and dedicated <strong class="seo-focus-keyword">SEO Management</strong> retainers.
  </p>
  <div class="space-y-6 text-slate-300 text-sm leading-relaxed max-w-3xl">
    <p>Unlike traditional SEO consultants who rely solely on third-party PDF generators, Waqas is a software developer fluent in React.js, Vite, PHP Laravel, Apache, and Linux server environments. He personally diagnoses source code bottlenecks, implements JSON-LD rich snippet schema, and fine-tunes Core Web Vitals to sub-second load times.</p>
    <h2 class="text-xl font-bold text-white mt-8 mb-3">Proven Technical & Organic Capabilities</h2>
    <ul class="list-disc pl-5 space-y-2">
      <li><strong>Architectural Technical SEO:</strong> Solving JavaScript rendering bloat, canonical loops, 404 dead ends, and HTTP 410 permanent spam de-indexing.</li>
      <li><strong>Programmatic & Local SEO:</strong> Dominating Google Map Pack 3-Pack and geo-targeted keywords across Hyderabad, Karachi, Lahore, and Islamabad.</li>
      <li><strong>Full-Stack Tool Development:</strong> Built the 35-tool native suite on waqasmehmood.com with zero third-party API dependencies.</li>
    </ul>
    <div class="mt-8 pt-6 border-t border-slate-800">
      <a href="/contact" class="px-6 py-3 rounded-xl font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 inline-block transition-all">Work with Waqas</a>
    </div>
  </div>
</section>
`;

writeRouteFile('/about', generatePageHtml({
  path: '/about',
  title: 'About Waqas Mehmood — Senior SEO Expert & Growth Engineer',
  description: 'Meet Waqas Mehmood, Senior SEO Expert in Pakistan. See verified GSC growth case studies, 35 free SEO & AI tools, and how we rank businesses on Page 1.',
  contentHtml: aboutHtml
}));
generatedRoutes.push('/about');

// =========================================================================
// 4. CONTACT (/contact)
// =========================================================================
const contactHtml = `
<nav aria-label="Breadcrumb" class="mb-6 text-xs text-slate-400">
  <ol class="flex items-center gap-2">
    <li><a href="/" class="hover:text-cyan-400">Home</a></li>
    <li>/</li>
    <li class="text-cyan-400 font-semibold">Contact</li>
  </ol>
</nav>
<section class="mb-16">
  <h1 class="text-3xl md:text-5xl font-black text-white tracking-tight mb-6">
    Contact the Best SEO Expert & Hire Senior SEO Specialist
  </h1>
  <p class="text-base md:text-lg text-slate-300 max-w-3xl mb-8 leading-relaxed">
    Ready to discuss your website audit, ongoing <strong class="seo-focus-keyword">SEO Management</strong> retainer, <strong class="seo-focus-keyword">Local SEO</strong> domination, or custom <strong class="seo-focus-keyword">Best SEO Services</strong>? Get in touch directly with Waqas Mehmood.
  </p>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
    <div class="p-8 rounded-2xl bg-slate-900/70 border border-slate-800">
      <h2 class="text-xl font-bold text-white mb-4">Direct Contact Channels</h2>
      <div class="space-y-4 text-sm text-slate-300">
        <div>
          <span class="block text-xs text-slate-500 font-mono uppercase">Direct Email</span>
          <a href="mailto:contact@waqasmehmood.com" class="text-cyan-400 font-semibold hover:underline">contact@waqasmehmood.com</a>
        </div>
        <div>
          <span class="block text-xs text-slate-500 font-mono uppercase">Click-to-Call Phone & WhatsApp</span>
          <div class="flex items-center gap-3">
            <a href="tel:+923033111126" class="text-white font-semibold hover:text-emerald-400 hover:underline">+92 303 3111126</a>
            <span class="text-slate-500">•</span>
            <a href="https://wa.me/923033111126" class="text-emerald-400 font-semibold hover:underline">WhatsApp Direct</a>
          </div>
        </div>
        <div>
          <span class="block text-xs text-slate-500 font-mono uppercase">Google Business Profile / Maps</span>
          <a href="https://share.google/rwnMRpUr6G9OqHnhy" target="_blank" rel="noopener noreferrer" class="text-amber-400 font-semibold hover:underline">
            Waqas Mehmood - Verified Google Business Profile & Maps
          </a>
        </div>
        <div>
          <span class="block text-xs text-slate-500 font-mono uppercase">Physical Location (GMB Verified)</span>
          <span class="text-slate-200">Flat 53 3rd Floor, unit 10 5th Street, Bismillah City Latifabad, Hyderabad, 71000</span>
        </div>
      </div>
    </div>
    <div class="p-8 rounded-2xl bg-slate-900/70 border border-slate-800">
      <h2 class="text-xl font-bold text-white mb-4">Inquiry Scope</h2>
      <p class="text-xs text-slate-400 mb-4">You can reach out for:</p>
      <ul class="text-xs text-slate-300 space-y-2 list-disc pl-4">
        <li>Comprehensive Website Technical & On-Page SEO Audits</li>
        <li>Monthly Full-Service SEO Management Retainers</li>
        <li>Local SEO & Google Business Profile 3-Pack Takeover</li>
        <li>React, Vite & PHP Laravel Web Development</li>
      </ul>
    </div>
  </div>

  <!-- Official Google Business Profile Live Map Embed Section -->
  <div class="mt-10 p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
      <div>
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-2">
          <span>✓ Verified Google Business Profile &bull; Google Maps 3-Pack</span>
        </span>
        <h2 class="text-xl sm:text-2xl font-bold text-white tracking-tight">Visit Our Office or Connect Locally in Latifabad, Hyderabad</h2>
        <p class="text-xs text-slate-400 mt-1">Located at Flat 53 3rd Floor, unit 10 5th Street, Bismillah City Latifabad, Hyderabad. Serving clients across Sindh and worldwide.</p>
      </div>
      <div class="flex items-center gap-3 shrink-0">
        <a href="https://share.google/rwnMRpUr6G9OqHnhy" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-teal-500/20 transition-all whitespace-nowrap">
          <span>Get Directions on Google Maps ↗</span>
        </a>
        <a href="https://share.google/rwnMRpUr6G9OqHnhy" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-semibold text-xs border border-slate-700 flex items-center gap-1 transition-all whitespace-nowrap">
          <span>★ Write a Review</span>
        </a>
      </div>
    </div>

    <!-- Live Interactive Map Iframe -->
    <div class="rounded-2xl overflow-hidden border border-slate-700/80 shadow-inner bg-slate-950 relative w-full h-[360px] sm:h-[420px]">
      <iframe
        title="Waqas Mehmood - Google Business Profile Map Location Bismillah City Unit 10 Latifabad Hyderabad"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14476.32115682823!2d68.3444853!3d25.3508939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c70624d7764df%3A0xc47e33527dfa6003!2sBismillah%20City%2C%20Unit%2010%20Latifabad%2C%20Hyderabad%2C%20Sindh!5e0!3m2!1sen!2s!4v1710000000000!5m2!1sen!2s"
        width="100%"
        height="100%"
        style="border:0;"
        allowfullscreen=""
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        class="w-full h-full grayscale-[10%] contrast-[105%] hover:grayscale-0 transition-all duration-300"
      ></iframe>
    </div>

    <!-- NAP Details Strip -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs pt-1">
      <div class="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
        <span class="text-[10px] uppercase font-mono text-slate-500 font-bold block">Physical Address (GMB Verified)</span>
        <strong class="text-white block font-semibold">Flat 53 3rd Floor, unit 10 5th Street</strong>
        <span class="text-slate-400 block text-[11px]">Bismillah City Latifabad, Hyderabad, 71000</span>
      </div>
      <div class="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
        <span class="text-[10px] uppercase font-mono text-slate-500 font-bold block">Service Areas Covered</span>
        <strong class="text-white block font-semibold">Latifabad, Qasimabad, Autobhan</strong>
        <span class="text-slate-400 block text-[11px]">Jamshoro, Saddar, Kotri, Hussainabad, Heerabad, Big Cities &amp; Worldwide</span>
      </div>
      <div class="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
        <span class="text-[10px] uppercase font-mono text-slate-500 font-bold block">Business Hours</span>
        <strong class="text-emerald-400 block font-semibold flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Open 24 hours
        </strong>
        <span class="text-slate-400 block text-[11px]">24/7 Phone &amp; WhatsApp Support</span>
      </div>
      <div class="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
        <span class="text-[10px] uppercase font-mono text-slate-500 font-bold block">Direct Phone</span>
        <strong class="text-white block font-semibold">0303 3111126</strong>
        <span class="text-cyan-400 block text-[11px] font-mono">contact@waqasmehmood.com</span>
      </div>
    </div>
  </div>
</section>
`;

writeRouteFile('/contact', generatePageHtml({
  path: '/contact',
  title: 'Contact Waqas Mehmood — Free 5-Min SEO & Google Maps Audit',
  description: 'Book a free Technical & Local SEO audit with Waqas Mehmood. Direct WhatsApp (+92 303 3111126) & email (contact@waqasmehmood.com) response in under 2 hours.',
  schemaJson: {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": "https://waqasmehmood.com/#localbusiness",
    "name": "Waqas Mehmood - SEO Expert & Growth Consulting",
    "url": "https://waqasmehmood.com/contact",
    "telephone": "+923033111126",
    "image": "https://waqasmehmood.com/favicon.svg",
    "hasMap": "https://share.google/rwnMRpUr6G9OqHnhy",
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
      "latitude": 25.3509,
      "longitude": 68.3445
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
  },
  contentHtml: contactHtml
}));
generatedRoutes.push('/contact');

// =========================================================================
// 4.1. PRIVACY POLICY (/privacy)
// =========================================================================
const privacyHtml = `
<nav aria-label="Breadcrumb" class="mb-6 text-xs text-slate-400">
  <ol class="flex items-center gap-2">
    <li><a href="/" class="hover:text-cyan-400">Home</a></li>
    <li>/</li>
    <li class="text-cyan-400 font-semibold">Privacy Policy</li>
  </ol>
</nav>
<article class="space-y-12">
  <section class="p-8 sm:p-12 rounded-3xl bg-slate-900/80 border border-slate-800">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-6">
      <span>Official Privacy Policy • 100% Zero-Telemetry Guarantee</span>
    </div>
    <h1 class="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
      Privacy Policy & Data Protection Architecture
    </h1>
    <p class="text-base text-slate-300 max-w-3xl leading-relaxed">
      Transparent details on how Waqas Mehmood protects user data. 100% zero-telemetry guarantee for 35 native SEO diagnostic tools, GDPR & CCPA rights compliance, and safe client communication practices.
    </p>
  </section>

  <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
    <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
      <h2 class="text-base font-bold text-white mb-2">Zero Tool Telemetry</h2>
      <p class="text-xs text-slate-400 leading-relaxed">All 35 in-house SEO tools, crawlers, and AI analyzers execute live in memory without recording, logging, or reselling your target domain data.</p>
    </div>
    <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
      <h2 class="text-base font-bold text-white mb-2">No Tracking Cookies</h2>
      <p class="text-xs text-slate-400 leading-relaxed">We do not employ cross-site tracking pixels or third-party ad retargeting cookies. Browser localStorage is strictly used for UI theme preferences.</p>
    </div>
    <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
      <h2 class="text-base font-bold text-white mb-2">GDPR & CCPA Rights</h2>
      <p class="text-xs text-slate-400 leading-relaxed">Full ownership over communication records. Request permanent deletion or export of your proposal messages at any time.</p>
    </div>
  </section>

  <section class="p-8 sm:p-10 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-8 text-sm text-slate-300 leading-relaxed">
    <div class="space-y-3">
      <h2 class="text-xl font-bold text-white">1. Identity & Data Controller</h2>
      <p>This website (waqasmehmood.com) and the official subdomain (ext.waqasmehmood.com) are operated by <strong>Waqas Mehmood</strong>, Senior SEO Specialist & Growth Engineer located at Flat 53 3rd Floor, unit 10 5th Street, Bismillah City Latifabad, Hyderabad, Sindh 71000, Pakistan. Contact email: <a href="mailto:contact@waqasmehmood.com" class="text-cyan-400 hover:underline">contact@waqasmehmood.com</a>.</p>
    </div>

    <div class="space-y-3">
      <h2 class="text-xl font-bold text-white">2. Zero-Telemetry Diagnostic Guarantee</h2>
      <p>All in-house SEO diagnostic tools, site crawlers, schema validators, and AI analyzers parse pages ephemerally. No target URLs, audit reports, or client site structures are brokered to advertising databases.</p>
    </div>

    <div class="space-y-3">
      <h2 class="text-xl font-bold text-white">3. Information Collected via Direct Inquiries</h2>
      <p>We only collect personal information that you voluntarily submit when requesting custom SEO proposals (Name, Email, WhatsApp number, and Website URL). This information is used strictly for direct business correspondence.</p>
    </div>

    <div class="space-y-3">
      <h2 class="text-xl font-bold text-white">4. Google Analytics 4 Telemetry</h2>
      <p>We use Google Analytics 4 (G-GJ5ZJKLLT0) with IP anonymization enabled by default to monitor general aggregate metrics (page load speeds, country distribution, device screen sizes). You can opt out via standard browser privacy extensions.</p>
    </div>

    <div class="space-y-3">
      <h2 class="text-xl font-bold text-white">5. Detailed SEO & AI Engine Chrome Extension</h2>
      <p>The official Chrome Extension distributed via the Google Chrome Web Store operates under a certified Zero-Data-Collection manifest. It does not access personal browsing history or transmit user telemetry.</p>
    </div>

    <div class="space-y-3">
      <h2 class="text-xl font-bold text-white">6. Contact & Data Deletion Requests</h2>
      <p>To request permanent deletion of your inquiry data under GDPR or CCPA, email <a href="mailto:contact@waqasmehmood.com" class="text-cyan-400 hover:underline font-mono">contact@waqasmehmood.com</a> or message via WhatsApp at <a href="https://wa.me/923033111126" class="text-emerald-400 hover:underline font-mono">+92 303 3111126</a>.</p>
    </div>
  </section>
</article>
`;

writeRouteFile('/privacy', generatePageHtml({
  path: '/privacy',
  title: 'Privacy Policy | Waqas Mehmood - Best SEO Expert',
  description: 'Official Privacy Policy for waqasmehmood.com. Transparent details on cookies, zero-telemetry diagnostics, data protection, and user rights.',
  contentHtml: privacyHtml
}));
generatedRoutes.push('/privacy');

// =========================================================================
// 5. ALL TOOLS (/all-tools)
// =========================================================================
const allToolsHtml = `
<nav aria-label="Breadcrumb" class="mb-6 text-xs text-slate-400">
  <ol class="flex items-center gap-2">
    <li><a href="/" class="hover:text-cyan-400">Home</a></li>
    <li>/</li>
    <li class="text-cyan-400 font-semibold">All Tools</li>
  </ol>
</nav>
<section class="mb-16">
  <h1 class="text-3xl md:text-5xl font-black text-white tracking-tight mb-6">
    35 Free SEO Tools &amp; AI Audit Analyzers Online
  </h1>
  <p class="text-base md:text-lg text-slate-300 max-w-3xl mb-8 leading-relaxed">
    Explore 35 native <strong class="seo-focus-keyword">free SEO tools online</strong> and AI search analyzers developed by Waqas Mehmood. Run instant <a href="/tools/ai-aeo-geo-analyzer" class="text-cyan-400 hover:underline">free AI AEO &amp; GEO analysis</a>, <a href="/tools/nap-consistency-checker" class="text-cyan-400 hover:underline">NAP consistency checks</a>, <a href="/tools/local-seo-audit-tool" class="text-cyan-400 hover:underline">local SEO audits</a>, <a href="/tools/website-crawler" class="text-cyan-400 hover:underline">website SEO crawling</a>, or install our <a href="/detailed-seo-ai" class="text-cyan-400 hover:underline">free SEO Chrome extension</a>.
  </p>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    <a href="/on-page-seo" class="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/50 transition-all">
      <h2 class="font-bold text-cyan-400 mb-1">One-Page SEO (11)</h2>
      <p class="text-xs text-slate-400">Keyword density, meta tags, SERP preview, headings, word counter, AI bot audit.</p>
    </a>
    <a href="/off-page-seo" class="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-indigo-500/50 transition-all">
      <h2 class="font-bold text-indigo-400 mb-1">Off-Page SEO (5)</h2>
      <p class="text-xs text-slate-400">Backlink checker, DA/PA, competitor backlink analyzer, anchor text.</p>
    </a>
    <a href="/technical-seo" class="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/50 transition-all">
      <h2 class="font-bold text-emerald-400 mb-1">Technical SEO (6)</h2>
      <p class="text-xs text-slate-400">Speed check, sitemap validator, robots.txt tester, JSON-LD schema, schema generator.</p>
    </a>
    <a href="/local-seo" class="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/50 transition-all">
      <h2 class="font-bold text-amber-400 mb-1">Local SEO (5)</h2>
      <p class="text-xs text-slate-400">Local rank, Google Business Profile audit, NAP consistency checker.</p>
    </a>
  </div>
  <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
    <h2 class="text-lg font-bold text-white mb-3">Most Popular Free SEO &amp; AI Tools</h2>
    <ul class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs font-semibold text-cyan-400">
      <li><a href="/detailed-seo-ai" class="hover:underline">Detailed SEO &amp; AI Engine — Free SEO Chrome Extension &rarr;</a></li>
      <li><a href="/tools/ai-aeo-geo-analyzer" class="hover:underline">Free AI AEO &amp; GEO Analyzer &rarr;</a></li>
      <li><a href="/tools/nap-consistency-checker" class="hover:underline">Free NAP Consistency Checker &rarr;</a></li>
      <li><a href="/tools/local-seo-audit-tool" class="hover:underline">Free Local SEO Audit Tool &rarr;</a></li>
      <li><a href="/tools/website-crawler" class="hover:underline">Free Website SEO Crawler &rarr;</a></li>
      <li><a href="/tools/gmb-review-response-generator" class="hover:underline">Free AI GMB Review Response Generator &rarr;</a></li>
      <li><a href="/tools/schema-generator" class="hover:underline">Free JSON-LD Schema Generator &rarr;</a></li>
      <li><a href="/tools/schema-markup-validator" class="hover:underline">Free Schema Markup Validator &rarr;</a></li>
      <li><a href="/tools/roas-calculator" class="hover:underline">Free Google Ads ROAS Calculator &rarr;</a></li>
    </ul>
  </div>
</section>
`;

writeRouteFile('/all-tools', generatePageHtml({
  path: '/all-tools',
  title: '35 Free SEO & AI Audit Tools Online | Waqas Mehmood',
  description: 'Use 35 free SEO tools online: AI AEO/GEO analyzer, NAP consistency checker, local SEO audit, website crawler, JSON-LD schema & free SEO Chrome extension.',
  contentHtml: allToolsHtml
}));
generatedRoutes.push('/all-tools');

// =========================================================================
// 6-10. THE 4 PILLARS & AI TOOLS
// =========================================================================
const PILLARS_CONFIG = [
  {
    path: '/on-page-seo',
    title: 'Best On-Page SEO Tools & Page Analyzers | Waqas Mehmood',
    description: 'Free On-Page SEO tools: Website SEO checker, keyword density, meta tag analyzer, SERP preview, and broken link audit. Test your webpage URLs free now!',
    h1: 'One Page SEO Tools - 11 Free On-Page Analyzers',
    tools: [
      { slug: 'website-seo-checker', name: 'Website SEO Checker' },
      { slug: 'seo-analyzer', name: 'SEO Analyzer' },
      { slug: 'keyword-density-checker', name: 'Keyword Density Checker' },
      { slug: 'meta-tag-analyzer', name: 'Meta Tag Analyzer' },
      { slug: 'serp-snippet-preview', name: 'SERP Snippet Preview' },
      { slug: 'word-counter', name: 'Word Counter' },
      { slug: 'plagiarism-checker', name: 'Plagiarism Checker' },
      { slug: 'image-alt-checker', name: 'Image ALT Text Checker' },
      { slug: 'heading-checker', name: 'Heading Checker (H1-H6)' },
      { slug: 'broken-link-checker', name: 'Broken Link Checker' },
      { slug: 'open-seo', name: 'Open SEO AI & Bot Analyzer' }
    ]
  },
  {
    path: '/off-page-seo',
    title: 'Off Page SEO Tools & Backlink Analyzers | Waqas Mehmood',
    description: 'Free Off-Page SEO tools: Backlink checker, DA & PA analyzer, competitor backlinks, referring domains, and anchor text analysis. Analyze backlinks free now!',
    h1: 'Off Page SEO Tools & Backlink Analyzers',
    tools: [
      { slug: 'backlink-checker', name: 'Backlink Checker' },
      { slug: 'da-pa-checker', name: 'DA & PA Checker' },
      { slug: 'competitor-backlink-analyzer', name: 'Competitor Backlink Analyzer' },
      { slug: 'referring-domains-checker', name: 'Referring Domains Checker' },
      { slug: 'anchor-text-analyzer', name: 'Anchor Text Analyzer' }
    ]
  },
  {
    path: '/technical-seo',
    title: 'Technical SEO Tools & Schema Analyzers | Waqas Mehmood',
    description: 'Free Technical SEO tools: Website speed check, technical broken links, XML sitemap validator, robots.txt tester, and Schema JSON-LD. Audit technical SEO free!',
    h1: 'Technical SEO Tools & Schema Analyzers',
    tools: [
      { slug: 'website-speed-checker', name: 'Website Speed Checker' },
      { slug: 'tech-broken-link-checker', name: 'Technical Broken Link Checker' },
      { slug: 'xml-sitemap-checker', name: 'XML Sitemap Checker' },
      { slug: 'robots-txt-tester', name: 'Robots.txt Tester' },
      { slug: 'schema-markup-validator', name: 'Schema Markup Validator' },
      { slug: 'schema-generator', name: '1-Click Schema JSON-LD Generator' }
    ]
  },
  {
    path: '/local-seo',
    title: 'Local SEO & Google Maps Ranking Tools | Waqas Mehmood',
    description: 'Free Local SEO tools: Local rank checker, Google Business Profile audit, local citation checker, and NAP consistency analyzer. Dominate Google Maps 3-Pack free!',
    h1: 'Local SEO Tools & Google Business Profile Analyzers',
    tools: [
      { slug: 'local-rank-checker', name: 'Local Rank Checker' },
      { slug: 'google-business-profile-checker', name: 'Google Business Profile Checker' },
      { slug: 'local-citation-checker', name: 'Local Citation Checker' },
      { slug: 'nap-consistency-checker', name: 'NAP Consistency Checker' },
      { slug: 'local-seo-audit-tool', name: 'Local SEO Audit Tool' }
    ]
  },
  {
    path: '/ai-tools',
    title: 'Free AI Tools & Google Business Profile Suite (2026) | Waqas Mehmood',
    description: 'Explore free AI web tools by Waqas Mehmood: AI AEO & GEO Analyzer, Google Business Profile AI Review Responder, GMB Post Generator, 750-Char Description Creator, Free AI Math Solver, and Website Crawler.',
    h1: 'Free AI Tools & Google Business Profile Suite',
    tools: [
      { slug: 'ai-aeo-geo-analyzer', name: 'AI, AEO & GEO Search Engine Analyzer' },
      { slug: 'gmb-review-response-generator', name: 'AI GMB Review Response Generator' },
      { slug: 'gmb-post-generator', name: 'AI GMB Post & Update Creator' },
      { slug: 'gmb-description-generator', name: 'AI GMB 750-Char Description Generator' },
      { slug: 'ai-math-solver', name: 'Free AI Math Solver' },
      { slug: 'website-crawler', name: 'Free AI Website Crawler & Auditor' },
      { slug: 'roas-calculator', name: 'Google Ads ROAS & Breakeven Calculator' },
      { slug: 'seo-roi-calculator', name: 'SEO ROI & Revenue Calculator' }
    ]
  }
];

for (const p of PILLARS_CONFIG) {
  const pillarHtml = `
<nav aria-label="Breadcrumb" class="mb-6 text-xs text-slate-400">
  <ol class="flex items-center gap-2">
    <li><a href="/" class="hover:text-cyan-400">Home</a></li>
    <li>/</li>
    <li><a href="/all-tools" class="hover:text-cyan-400">All Tools</a></li>
    <li>/</li>
    <li class="text-cyan-400 font-semibold">${p.h1}</li>
  </ol>
</nav>
<section class="mb-16">
  <h1 class="text-3xl md:text-5xl font-black text-white tracking-tight mb-6">
    ${p.h1}
  </h1>
  <p class="text-base md:text-lg text-slate-300 max-w-3xl mb-8 leading-relaxed">
    ${p.description}
  </p>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    ${p.tools.map(t => `
      <div class="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/50 transition-all">
        <h2 class="text-lg font-bold text-white mb-2"><a href="/tools/${t.slug}" class="hover:text-cyan-400">${t.name}</a></h2>
        <p class="text-xs text-slate-400 mb-4">Run live DOM audit and diagnostic checks directly in your browser.</p>
        <a href="/tools/${t.slug}" class="text-xs font-semibold text-cyan-400 hover:underline">Launch Tool &rarr;</a>
      </div>
    `).join('')}
  </div>
</section>
  `;

  writeRouteFile(p.path, generatePageHtml({
    path: p.path,
    title: p.title,
    description: p.description,
    contentHtml: pillarHtml
  }));
  generatedRoutes.push(p.path);
}

// =========================================================================
// 11. ALL 35 TOOLS (/tools/:slug)
// =========================================================================
for (const [slug, data] of Object.entries(TOOLS_SEO_DATA)) {
  const toolRoute = `/tools/${slug}`;
  const toolTitle = data.metaTitle;
  const toolDesc = data.metaDesc;

  const toolHtml = `
<nav aria-label="Breadcrumb" class="mb-6 text-xs text-slate-400">
  <ol class="flex items-center gap-2">
    <li><a href="/" class="hover:text-cyan-400">Home</a></li>
    <li>/</li>
    <li><a href="/all-tools" class="hover:text-cyan-400">Tools</a></li>
    <li>/</li>
    <li class="text-cyan-400 font-semibold">${slug}</li>
  </ol>
</nav>

<article class="mb-16">
  <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
    <span>Free In-House SEO Tool by Waqas Mehmood</span>
  </div>
  <h1 class="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
    ${toolTitle.split(' | ')[0].split(' - ')[0]} - Free Online Tool
  </h1>
  <p class="text-base text-slate-300 max-w-3xl mb-8 leading-relaxed">
    ${data.intro || toolDesc}
  </p>

  <!-- Interactive notice -->
  <div class="p-4 rounded-xl bg-cyan-950/30 border border-cyan-800/40 text-cyan-300 text-xs flex items-center justify-between gap-4 mb-8">
    <div class="flex items-center gap-2">
      <span class="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
      <span><strong>Live Interactive Tool:</strong> Enter your input in the interface above to run instant client-side diagnostics. 100% free, zero login required.</span>
    </div>
    <a href="#how-to-use" class="text-xs font-semibold underline text-cyan-400 hover:text-white shrink-0">Usage Guide &darr;</a>
  </div>

  <!-- How to use this tool section -->
  <section id="how-to-use" class="p-8 rounded-2xl bg-slate-900/90 border border-slate-800 mb-8 space-y-6">
    <h2 class="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
      <span>How to Use ${toolTitle.split(' | ')[0].split(' - ')[0]} Online for Free</span>
    </h2>
    <p class="text-sm text-slate-300 leading-relaxed">
      Follow these 4 simple steps to run real-time audits, diagnostic checks, and code generations with zero third-party software dependencies:
    </p>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
      <div class="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1.5">
        <div class="font-mono text-cyan-400 font-bold uppercase text-[11px]">Step 01</div>
        <strong class="text-white block text-sm">Input Target URL or Data</strong>
        <p class="text-slate-400 leading-relaxed">Paste your website URL, schema code, text content, or parameters into the interactive input field at the top of the page.</p>
      </div>
      <div class="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1.5">
        <div class="font-mono text-cyan-400 font-bold uppercase text-[11px]">Step 02</div>
        <strong class="text-white block text-sm">Execute Live In-Memory Audit</strong>
        <p class="text-slate-400 leading-relaxed">Click the action button (Analyze, Check, or Generate) to initiate real-time browser execution without server queues.</p>
      </div>
      <div class="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1.5">
        <div class="font-mono text-cyan-400 font-bold uppercase text-[11px]">Step 03</div>
        <strong class="text-white block text-sm">Review Diagnostic Errors & Scores</strong>
        <p class="text-slate-400 leading-relaxed">Inspect color-coded status badges, compliance benchmarks, and pinpointed code bottlenecks detected by our native parser.</p>
      </div>
      <div class="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1.5">
        <div class="font-mono text-cyan-400 font-bold uppercase text-[11px]">Step 04</div>
        <strong class="text-white block text-sm">Export Code or Apply Optimizations</strong>
        <p class="text-slate-400 leading-relaxed">Copy validated JSON-LD schema, download clean CSV/PDF audit summaries, or apply direct fixes to your site's HTML markup.</p>
      </div>
    </div>
  </section>

  <!-- Deep Audit Guide & Algorithmic Background -->
  <section class="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 mb-8">
    <h2 class="text-xl md:text-2xl font-bold text-white mb-4">
      ${data.h2Title || 'Comprehensive Audit & Optimization Guide'}
    </h2>
    <p class="text-sm text-slate-300 leading-relaxed mb-6">
      ${data.googleFactor || 'Google algorithms continuously evaluate on-page semantic markers, performance signals, and DOM accuracy to rank web pages.'}
    </p>

    ${data.bestPractices && data.bestPractices.length > 0 ? `
      <div class="mb-8">
        <h3 class="text-sm font-mono uppercase text-emerald-400 font-bold mb-3 tracking-wider flex items-center gap-1.5">
          <span>&check; Recommended SEO Best Practices & Standards</span>
        </h3>
        <ul class="space-y-2 text-xs sm:text-sm text-slate-300">
          ${data.bestPractices.map(bp => `
            <li class="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950 border border-slate-800/80">
              <span class="text-emerald-400 font-bold">&check;</span>
              <span>${bp}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    ` : ''}

    ${data.benchmarks && data.benchmarks.length > 0 ? `
      <h3 class="text-sm font-mono uppercase text-cyan-400 font-bold mb-3 tracking-wider">Target SEO Benchmarks</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        ${data.benchmarks.map(b => `
          <div class="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div class="text-xs text-slate-400">${b.label}</div>
            <div class="text-sm font-bold text-white mt-1">${b.ideal || b.value}</div>
          </div>
        `).join('')}
      </div>
    ` : ''}

    ${data.faqs && data.faqs.length > 0 ? `
      <h3 class="text-lg font-bold text-white mb-4">Frequently Asked Questions</h3>
      <div class="space-y-4">
        ${data.faqs.map(f => `
          <div class="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <div class="font-semibold text-white text-sm mb-1">${f.q}</div>
            <div class="text-xs text-slate-400 leading-relaxed">${f.a}</div>
          </div>
        `).join('')}
      </div>
    ` : ''}
  </section>

  <!-- Related Diagnostic Tools Cross-Linking Silo -->
  ${data.relatedSlugs && data.relatedSlugs.length > 0 ? `
    <section class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 mb-8 space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-bold text-white">Related In-House SEO Tools</h3>
        <a href="/all-tools" class="text-xs text-cyan-400 hover:underline">Explore All 35 Tools &rarr;</a>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        ${data.relatedSlugs.map(rSlug => `
          <a href="/tools/${rSlug}" class="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-white text-xs font-semibold block transition-all text-center">
            ${rSlug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </a>
        `).join('')}
      </div>
    </section>
  ` : ''}

  <section class="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
    <div>
      <h3 class="text-sm font-bold text-white">Need a professional custom audit or full-service SEO management?</h3>
      <p class="text-xs text-slate-400">Hire Waqas Mehmood to audit and fix your code, content, and rankings directly.</p>
    </div>
    <a href="/contact" class="px-5 py-2.5 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs hover:opacity-95 transition-all">Request Full Audit</a>
  </section>
</article>
  `;

  const toolSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `https://waqasmehmood.com${toolRoute}#app`,
        "name": toolTitle.split(' | ')[0],
        "description": toolDesc,
        "url": `https://waqasmehmood.com${toolRoute}`,
        "applicationCategory": "SEOApplication",
        "operatingSystem": "All modern browsers",
        "browserRequirements": "Requires JavaScript. Requires HTML5.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "author": {
          "@type": "Person",
          "name": "Waqas Mehmood",
          "url": "https://waqasmehmood.com/about"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://waqasmehmood.com${toolRoute}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://waqasmehmood.com/" },
          { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://waqasmehmood.com/all-tools" },
          { "@type": "ListItem", "position": 3, "name": toolTitle.split(' | ')[0], "item": `https://waqasmehmood.com${toolRoute}` }
        ]
      },
      ...(data.faqs && data.faqs.length > 0 ? [{
        "@type": "FAQPage",
        "@id": `https://waqasmehmood.com${toolRoute}#faq`,
        "mainEntity": data.faqs.map(f => ({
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

  writeRouteFile(toolRoute, generatePageHtml({
    path: toolRoute,
    title: toolTitle,
    description: toolDesc,
    canonicalPath: toolRoute,
    schemaJson: toolSchema,
    contentHtml: toolHtml
  }));
  generatedRoutes.push(toolRoute);
}

// =========================================================================
// 12. CITIES LOCAL SEO (/locations/:city & /seo-expert-in-hyderabad)
// =========================================================================
for (const [slug, city] of Object.entries(CITIES_DATA)) {
  const cityRoute = `/locations/${city.slug}`;
  const cityTitle = city.metaTitle;
  const cityDesc = city.metaDesc;

  const cityHtml = `
<nav aria-label="Breadcrumb" class="mb-6 text-xs text-slate-400">
  <ol class="flex items-center gap-2">
    <li><a href="/" class="hover:text-cyan-400">Home</a></li>
    <li>/</li>
    <li><a href="/local-seo" class="hover:text-cyan-400">Local SEO</a></li>
    <li>/</li>
    <li class="text-cyan-400 font-semibold">${city.cityName}</li>
  </ol>
</nav>

<article class="mb-16">
  <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
    <span>${city.heroBadge}</span>
  </div>
  <h1 class="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
    ${city.headline}
  </h1>
  <p class="text-base text-slate-300 max-w-3xl mb-8 leading-relaxed">
    ${city.intro}
  </p>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
    <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
      <div class="text-2xl font-black text-cyan-400 mb-1">${city.stats.clientsServed}</div>
      <div class="text-xs text-slate-400">Local ${city.cityName} Businesses Served</div>
    </div>
    <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
      <div class="text-2xl font-black text-indigo-400 mb-1">${city.stats.avgRankingBoost}</div>
      <div class="text-xs text-slate-400">Average Organic Traffic Increase</div>
    </div>
    <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
      <div class="text-2xl font-black text-emerald-400 mb-1">${city.stats.mapTop3Rate}</div>
      <div class="text-xs text-slate-400">Google Map Pack 3-Pack Rate</div>
    </div>
  </div>

  <nav aria-label="Table of Contents" class="mb-8 p-5 rounded-2xl bg-slate-900/70 border border-slate-800">
    <div class="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 mb-2">Table of Contents — ${city.cityName} SEO Guide</div>
    <ul class="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-slate-300">
      <li><a href="#services" class="hover:text-cyan-400 hover:underline">1. SEO Services in ${city.cityName}</a></li>
      <li><a href="#areas" class="hover:text-cyan-400 hover:underline">2. Commercial Hubs Covered</a></li>
      <li><a href="#faq" class="hover:text-cyan-400 hover:underline">3. ${city.cityName} SEO FAQs</a></li>
      <li><a href="/tools/local-seo-audit-tool" class="hover:text-cyan-400 hover:underline">4. Free Local SEO Audit Tool &rarr;</a></li>
    </ul>
  </nav>

  <section id="services" class="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 mb-10">
    <h2 class="text-xl md:text-2xl font-bold text-white mb-4">
      Local SEO Services in ${city.cityName}, ${city.province}
    </h2>
    <ul class="space-y-3 mb-8">
      ${city.services.map(s => `
        <li class="flex items-center gap-2 text-sm text-slate-300">
          <span class="text-cyan-400 font-bold">&check;</span>
          <span>${s}</span>
        </li>
      `).join('')}
    </ul>

    <h3 id="areas" class="text-sm font-mono uppercase text-slate-400 font-bold mb-3 tracking-wider">Key Neighborhoods &amp; Commercial Hubs Covered</h3>
    <div class="flex flex-wrap gap-2 mb-8">
      ${city.localAreas.map(a => `
        <span class="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300">${a}</span>
      `).join('')}
    </div>

    <p class="text-xs text-slate-400 leading-relaxed mb-8">
      Need broader coverage? Explore our nationwide <a href="/seo-services" class="text-cyan-400 hover:underline">SEO services in Pakistan</a>, <a href="/local-seo-services" class="text-cyan-400 hover:underline">local SEO expert services</a>, <a href="/google-ads-management" class="text-cyan-400 hover:underline">Google Ads management</a>, or test your listing against <a href="https://support.google.com/business/answer/3038177" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:underline">Google Business Profile guidelines</a> using our <a href="/tools/nap-consistency-checker" class="text-cyan-400 hover:underline">free NAP consistency checker</a>.
    </p>

    ${city.faqs && city.faqs.length > 0 ? `
      <h3 id="faq" class="text-lg font-bold text-white mb-4">${city.cityName} Local SEO FAQs</h3>
      <div class="space-y-4">
        ${city.faqs.map(f => `
          <div class="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <div class="font-semibold text-white text-sm mb-1">${f.q}</div>
            <div class="text-xs text-slate-400 leading-relaxed">${f.a}</div>
          </div>
        `).join('')}
      </div>
    ` : ''}
  </section>

  <div class="p-8 rounded-2xl bg-gradient-to-r from-cyan-950/40 to-indigo-950/40 border border-cyan-800/40 flex flex-wrap items-center justify-between gap-6">
    <div>
      <h3 class="text-xl font-bold text-white mb-1">Rank your ${city.cityName} business on Google Page 1</h3>
      <p class="text-xs text-slate-300">Get a complimentary local audit and competitor gap analysis from Waqas Mehmood.</p>
    </div>
    <a href="/contact" class="px-6 py-3 rounded-xl font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs transition-all">Schedule Consultation</a>
  </div>
</article>
  `;

  const citySchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `https://waqasmehmood.com${cityRoute}#business`,
        "name": `Waqas Mehmood - Best SEO Expert in ${city.cityName}`,
        "description": cityDesc,
        "url": `https://waqasmehmood.com${cityRoute}`,
        "telephone": "+923033111126",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": city.cityName === 'Hyderabad' ? "Flat 53 3rd Floor, unit 10 5th Street, Bismillah City Latifabad" : city.cityName,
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
        "areaServed": city.localAreas.map(area => ({
          "@type": "AdministrativeArea",
          "name": area
        })),
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "09:00",
            "closes": "18:00"
          }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://waqasmehmood.com${cityRoute}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://waqasmehmood.com/" },
          { "@type": "ListItem", "position": 2, "name": "Local SEO", "item": "https://waqasmehmood.com/local-seo" },
          { "@type": "ListItem", "position": 3, "name": city.cityName, "item": `https://waqasmehmood.com${cityRoute}` }
        ]
      },
      ...(city.faqs && city.faqs.length > 0 ? [{
        "@type": "FAQPage",
        "@id": `https://waqasmehmood.com${cityRoute}#faq`,
        "mainEntity": city.faqs.map(f => ({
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

  writeRouteFile(cityRoute, generatePageHtml({
    path: cityRoute,
    title: cityTitle,
    description: cityDesc,
    canonicalPath: cityRoute,
    schemaJson: citySchema,
    contentHtml: cityHtml
  }));
  generatedRoutes.push(cityRoute);

  // If hyderabad, also generate /seo-expert-in-hyderabad with its own unique title, H1 & deep playbook content
  if (slug === 'hyderabad') {
    const hyderabadExpertHtml = `
<nav aria-label="Breadcrumb" class="mb-6 text-xs text-slate-400">
  <ol class="flex items-center gap-2">
    <li><a href="/" class="hover:text-cyan-400">Home</a></li>
    <li>/</li>
    <li><a href="/local-seo" class="hover:text-cyan-400">Local SEO</a></li>
    <li>/</li>
    <li class="text-cyan-400 font-semibold">SEO Expert in Hyderabad</li>
  </ol>
</nav>

<article class="mb-16 space-y-10">
  <div>
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-4">
      <span>★ 5.0 Rated Local SEO Specialist • Bismillah City Latifabad, Hyderabad</span>
    </div>
    <h1 class="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
      Best SEO Expert in Hyderabad, Sindh (2026 Framework)
    </h1>
    <p class="text-base text-slate-300 max-w-3xl leading-relaxed">
      Assalam-o-Alaikum! I'm <strong>Waqas Mehmood</strong>, Senior SEO Specialist and Growth Engineer based at Flat 53 3rd Floor, unit 10 5th Street, Bismillah City Latifabad, Hyderabad. I help local clinics, law firms, e-commerce retailers, and service providers across Latifabad, Qasimabad, Autobhan, and interior Sindh achieve sustainable #1 rankings in Google Search and dominate the coveted Google Maps 3-Pack.
    </p>
  </div>

  <!-- Verified Google Profile Callout -->
  <div class="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
    <div>
      <div class="flex items-center gap-2 text-emerald-400 font-bold text-sm mb-1">
        <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>Google Business Profile Verified (CID: 11016835510682739502)</span>
      </div>
      <p class="text-xs text-slate-400">
        Centrally operating in Latifabad Unit 10. Direct physical verification with 100% NAP consistency.
      </p>
    </div>
    <a 
      href="https://maps.google.com/?cid=11016835510682739502" 
      target="_blank" 
      rel="noopener noreferrer" 
      class="px-5 py-2.5 rounded-xl font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs transition-all flex items-center gap-1.5"
    >
      <span>Open in Google Maps &rarr;</span>
    </a>
  </div>

  <!-- 4-Pillar Local Domination Framework -->
  <section class="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6">
    <h2 class="text-2xl font-bold text-white">The 4-Pillar Hyderabad Local Search Framework</h2>
    <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
      Most agencies in Sindh apply generic overseas templates that fail in Pakistani local search. Our proprietary 4-pillar methodology is built specifically for local search patterns:
    </p>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
      <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
        <strong class="text-cyan-400 block font-bold text-sm">Pillar 1: Hyper-Local Proximity &amp; GBP Category Optimization</strong>
        <p class="text-slate-400 leading-relaxed">Primary category alignment (Internet Marketing Service), exact geo-coordinates, and precise service area tagging covering Latifabad, Qasimabad, Autobhan, Saddar, Jamshoro, and Kotri.</p>
      </div>
      <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
        <strong class="text-emerald-400 block font-bold text-sm">Pillar 2: 100% NAP Consistency &amp; Pakistani Citations</strong>
        <p class="text-slate-400 leading-relaxed">Systematic auditing across Pakistani directories (PakPages, BusinessList, OLX, social channels) to ensure identical phone (0303 3111126) and address records.</p>
      </div>
      <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
        <strong class="text-amber-400 block font-bold text-sm">Pillar 3: LocalBusiness JSON-LD Schema &amp; Landmark Mentions</strong>
        <p class="text-slate-400 leading-relaxed">Injecting semantic schema with exact latitude/longitude coordinates and incorporating local landmarks into service content to feed Google NLP algorithms.</p>
      </div>
      <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
        <strong class="text-purple-400 block font-bold text-sm">Pillar 4: Geo-Targeted Review Acquisition &amp; WhatsApp Velocity</strong>
        <p class="text-slate-400 leading-relaxed">Systematizing 5-star customer reviews that naturally reference specific services and neighborhood names to expand ranking radius across the entire 5km grid.</p>
      </div>
    </div>
  </section>

  <!-- Local Catchment Sub-Area Hubs (Grid Dominance) -->
  <section class="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6">
    <div class="flex items-center justify-between flex-wrap gap-2">
      <div>
        <span class="text-xs font-mono font-bold text-teal-400 uppercase tracking-wider block mb-1">Local Catchment Zones</span>
        <h2 class="text-2xl font-bold text-white">Serving High-Intent Businesses Across Hyderabad Districts</h2>
      </div>
      <span class="px-3 py-1 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/30 text-xs font-bold">15km Extended Radius</span>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
      <div id="latifabad" class="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 hover:border-teal-500/50 transition-all">
        <div class="flex items-center gap-2 text-teal-400 font-bold text-sm">
          <span>📍</span>
          <span>Latifabad (Units 7, 8, 10, 11) - Physical HQ</span>
        </div>
        <p class="text-slate-300 leading-relaxed">
          Operating directly from Bismillah City Unit 10. Providing dedicated SEO, local citation cleanup, Google Maps 3-Pack optimization, and high-ROAS PPC advertising for retail clinics, salons, pharmacies, and commercial offices across all Latifabad units.
        </p>
      </div>

      <div id="qasimabad" class="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 hover:border-teal-500/50 transition-all">
        <div class="flex items-center gap-2 text-cyan-400 font-bold text-sm">
          <span>📍</span>
          <span>Qasimabad &amp; Citizen Colony</span>
        </div>
        <p class="text-slate-300 leading-relaxed">
          Targeting the affluent commercial hubs of Naseem Nagar, Citizen Colony, and Wadhu Wah Road. We help restaurants, real estate consultants, diagnostic labs, and professional service firms capture Page 1 rankings.
        </p>
      </div>

      <div id="autobahn-saddar" class="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 hover:border-teal-500/50 transition-all">
        <div class="flex items-center gap-2 text-amber-400 font-bold text-sm">
          <span>📍</span>
          <span>Auto Bahn Road &amp; Saddar Cantonment</span>
        </div>
        <p class="text-slate-300 leading-relaxed">
          Dominating commercial intent along Auto Bahn's retail corridor and Saddar's wholesale market. Delivering local competitor gap analysis, transactional keyword siloing, and verified Google Business Profile review acquisition.
        </p>
      </div>

      <div id="kotri-jamshoro" class="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 hover:border-teal-500/50 transition-all">
        <div class="flex items-center gap-2 text-purple-400 font-bold text-sm">
          <span>📍</span>
          <span>Kotri Industrial Area &amp; Jamshoro</span>
        </div>
        <p class="text-slate-300 leading-relaxed">
          Providing specialized B2B SEO, lead generation, and technical web engineering for industrial manufacturing units, export businesses, engineering suppliers, and educational institutions in Kotri and Jamshoro.
        </p>
      </div>
    </div>
  </section>

  <!-- Interactive Map & NAP Card -->
  <section class="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6">
    <h2 class="text-2xl font-bold text-white">Visit Our Office or Connect in Latifabad</h2>
    <div class="rounded-2xl overflow-hidden border border-slate-800 w-full h-[360px]">
      <iframe
        title="Waqas Mehmood - Google Business Profile Map Location Latifabad Hyderabad"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14476.32115682823!2d68.3444853!3d25.3508939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c70624d7764df%3A0xc47e33527dfa6003!2sBismillah%20City%2C%20Unit%2010%20Latifabad%2C%20Hyderabad%2C%20Sindh!5e0!3m2!1sen!2s!4v1710000000000!5m2!1sen!2s"
        width="100%"
        height="100%"
        style="border:0;"
        allowfullscreen=""
        loading="lazy"
      ></iframe>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
      <div class="p-4 rounded-xl bg-slate-950 border border-slate-800">
        <div class="text-slate-500 font-mono text-[10px] uppercase font-bold mb-1">Physical Location</div>
        <div class="text-white font-semibold">Flat 53 3rd Floor, unit 10 5th Street</div>
        <div class="text-slate-400">Bismillah City Latifabad, Hyderabad, 71000</div>
      </div>
      <div class="p-4 rounded-xl bg-slate-950 border border-slate-800">
        <div class="text-slate-500 font-mono text-[10px] uppercase font-bold mb-1">Direct Communication</div>
        <div class="text-white font-semibold"><a href="tel:+923033111126" class="hover:text-cyan-400">0303 3111126</a></div>
        <div class="text-slate-400">WhatsApp: <a href="https://wa.me/923033111126" target="_blank" class="text-emerald-400 hover:underline">+92 303 3111126</a></div>
      </div>
      <div class="p-4 rounded-xl bg-slate-950 border border-slate-800">
        <div class="text-slate-500 font-mono text-[10px] uppercase font-bold mb-1">Working Hours</div>
        <div class="text-emerald-400 font-semibold">Open 24 hours</div>
        <div class="text-slate-400">Monday to Sunday (24/7 Response)</div>
      </div>
    </div>
  </section>

  <!-- Hyderabad FAQs -->
  <section class="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4">
    <h2 class="text-2xl font-bold text-white mb-2">Frequently Asked Questions: Hyderabad SEO</h2>
    <div class="space-y-4 text-xs">
      <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
        <strong class="text-white block text-sm">How long does it take for a local Hyderabad business to reach the Google Maps 3-Pack?</strong>
        <p class="text-slate-400 leading-relaxed">For low-to-medium competition local queries in Latifabad and Qasimabad, noticeable ranking improvements occur within 30 to 45 days. Highly competitive medical clinics, jewelry stores, or real estate firms typically reach top positions in 60 to 90 days.</p>
      </div>
      <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
        <strong class="text-white block text-sm">Can Waqas Mehmood optimize both our website and Google Business Profile?</strong>
        <p class="text-slate-400 leading-relaxed">Yes. Our framework integrates on-page LocalBusiness JSON-LD schema, local landing pages, Core Web Vitals speed optimization, and GBP citation alignment into a single cohesive strategy.</p>
      </div>
      <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
        <strong class="text-white block text-sm">Do you offer in-person consultations in Hyderabad?</strong>
        <p class="text-slate-400 leading-relaxed">Yes. In-person strategy sessions can be scheduled at our Bismillah City Latifabad office or conducted online via Google Meet or WhatsApp video call.</p>
      </div>
    </div>
  </section>

  <div class="p-8 rounded-3xl bg-gradient-to-r from-cyan-950/40 to-indigo-950/40 border border-cyan-800/40 flex flex-wrap items-center justify-between gap-6">
    <div>
      <h3 class="text-xl font-bold text-white mb-1">Ready to dominate Google Maps 3-Pack in Hyderabad?</h3>
      <p class="text-xs text-slate-300">Request a free 15-minute Local SEO diagnostic scan with Waqas Mehmood.</p>
    </div>
    <a href="/contact" class="px-6 py-3 rounded-xl font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs transition-all">Claim Free Local Audit</a>
  </div>
</article>
`;
    writeRouteFile('/seo-expert-in-hyderabad', generatePageHtml({
      path: '/seo-expert-in-hyderabad',
      title: 'Best SEO Expert in Hyderabad Sindh: Organic Growth & Maps 3-Pack | Waqas Mehmood',
      description: 'Looking for the top SEO expert in Hyderabad, Sindh? Waqas Mehmood helps local businesses in Latifabad and Qasimabad dominate Google Maps 3-Pack. Book a free audit!',
      canonicalPath: '/seo-expert-in-hyderabad',
      schemaJson: citySchema,
      contentHtml: hyderabadExpertHtml
    }));
    generatedRoutes.push('/seo-expert-in-hyderabad');

    writeRouteFile('/seo-services-hyderabad', generatePageHtml({
      path: '/seo-services-hyderabad',
      title: 'Best SEO & Digital Marketing Services in Hyderabad, Sindh | Waqas Mehmood',
      description: 'Top-rated SEO and digital marketing services across Latifabad, Qasimabad, Auto Bahn Road, and Kotri. Dominate Google Maps 3-Pack with Waqas Mehmood.',
      canonicalPath: '/seo-services-hyderabad',
      schemaJson: citySchema,
      contentHtml: hyderabadExpertHtml
    }));
    generatedRoutes.push('/seo-services-hyderabad');
  }
}

// =========================================================================
// 12.5. BLOG HUB (/blog) & CASE STUDIES (/blog/:slug)
// =========================================================================

// A. Blog Hub (/blog)
const blogHubHtml = `
<nav aria-label="Breadcrumb" class="mb-6 text-xs text-slate-400">
  <ol class="flex items-center gap-2">
    <li><a href="/" class="hover:text-cyan-400">Home</a></li>
    <li>/</li>
    <li class="text-cyan-400 font-semibold">Blog</li>
  </ol>
</nav>
<section class="py-6 max-w-5xl mx-auto space-y-12">
  <div class="text-center space-y-4 max-w-3xl mx-auto">
    <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300">
      <span>Engineering-Grade Insights & Playbooks</span>
    </div>
    <h1 class="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
      SEO, PPC & Growth Architecture <br />
      <span class="bg-gradient-to-r from-teal-600 via-teal-700 to-emerald-700 bg-clip-text text-transparent">Technical Knowledge Base</span>
    </h1>
    <p class="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
      Battle-tested frameworks, <strong class="seo-focus-keyword">Local SEO</strong> Google Maps ranking playbooks, and negative keyword PPC methodologies engineered by established <strong class="seo-focus-keyword">Best SEO Expert Waqas Mehmood</strong>.
    </p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    ${BLOG_POSTS.map(post => `
      <article class="group rounded-2xl bg-white border border-slate-200/90 hover:border-teal-500/40 shadow-sm hover:shadow-xl overflow-hidden transition-all flex flex-col justify-between">
        <div>
          <a href="/blog/${post.slug}" class="block aspect-[16/9] w-full overflow-hidden bg-slate-50 border-b border-slate-100">
            <img src="${post.coverImage}" alt="${post.title}" width="1200" height="675" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
          </a>
          <div class="p-5 sm:p-6 space-y-2.5">
            <div class="text-[11px] font-extrabold tracking-widest uppercase text-rose-600">${post.categoryLabel}</div>
            <h2 class="text-base sm:text-lg font-black text-slate-900 hover:text-teal-700 transition-colors leading-snug">
              <a href="/blog/${post.slug}">${post.title}</a>
            </h2>
            <p class="text-xs text-slate-600 leading-relaxed line-clamp-2">${post.excerpt}</p>
          </div>
        </div>
        <div class="px-5 sm:px-6 pb-5 pt-0">
          <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
            <a href="/blog/${post.slug}" class="text-xs font-semibold text-teal-700 hover:underline flex items-center gap-1">Read Article &rarr;</a>
            <span class="text-[11px] font-mono text-slate-400">${post.readTime}</span>
          </div>
        </div>
      </article>
    `).join('')}
  </div>

  <div class="p-8 rounded-2xl bg-gradient-to-r from-cyan-950/40 to-indigo-950/40 border border-cyan-800/40 flex flex-wrap items-center justify-between gap-6">
    <div>
      <h3 class="text-xl font-bold text-white mb-1">Need a custom SEO & growth strategy for your business?</h3>
      <p class="text-xs text-slate-300">Hire Waqas Mehmood for full-funnel organic search management and high-ROAS PPC campaigns.</p>
    </div>
    <a href="/contact" class="px-6 py-3 rounded-xl font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs transition-all">Request Custom Audit</a>
  </div>
</section>
`;

const blogHubSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://waqasmehmood.com/blog#collection",
      "name": "SEO & Growth Engineering Blog",
      "description": "In-depth technical SEO case studies, Google Ads scaling blueprints, and modern web growth engineering by Waqas Mehmood.",
      "url": "https://waqasmehmood.com/blog",
      "author": {
        "@type": "Person",
        "name": "Waqas Mehmood",
        "url": "https://waqasmehmood.com/about"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://waqasmehmood.com/blog#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://waqasmehmood.com/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://waqasmehmood.com/blog" }
      ]
    }
  ]
};

writeRouteFile('/blog', generatePageHtml({
  path: '/blog',
  title: 'SEO & Growth Engineering Blog (2026) | Waqas Mehmood',
  description: 'Read actionable technical SEO guides, Google Ads scaling playbooks, Local SEO maps blueprints, and AI search case studies. Explore expert growth articles!',
  canonicalPath: '/blog',
  schemaJson: blogHubSchema,
  contentHtml: blogHubHtml
}));
generatedRoutes.push('/blog');

// Markdown anchor link helper
function formatMd(str) {
  if (!str || typeof str !== 'string') return '';
  return str.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, label, url) => {
    const isExt = url.startsWith('http');
    const attrs = isExt ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${url}"${attrs} class="text-cyan-400 hover:text-cyan-300 underline font-semibold">${label}</a>`;
  });
}

// B. Individual Blog Posts (/blog/:slug)
for (const post of BLOG_POSTS) {
  const postRoute = `/blog/${post.slug}`;
  const rawTitle = post.seoTitle || post.title;
  const postTitle = rawTitle.includes('Waqas Mehmood') ? rawTitle : `${rawTitle} | Waqas Mehmood`;
  const postDesc = post.seoDesc || post.excerpt;

  const postSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `https://waqasmehmood.com${postRoute}#article`,
        "headline": post.title,
        "description": post.excerpt,
        "url": `https://waqasmehmood.com${postRoute}`,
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
          "@id": `https://waqasmehmood.com${postRoute}`
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://waqasmehmood.com${postRoute}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://waqasmehmood.com/" },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://waqasmehmood.com/blog" },
          { "@type": "ListItem", "position": 3, "name": post.title, "item": `https://waqasmehmood.com${postRoute}` }
        ]
      },
      ...(post.faqs && post.faqs.length > 0 ? [{
        "@type": "FAQPage",
        "@id": `https://waqasmehmood.com${postRoute}#faq`,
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

  const postHtml = `
<nav aria-label="Breadcrumb" class="mb-6 text-xs text-slate-400 max-w-4xl mx-auto">
  <ol class="flex items-center gap-2">
    <li><a href="/" class="hover:text-cyan-400">Home</a></li>
    <li>/</li>
    <li><a href="/blog" class="hover:text-cyan-400">Blog</a></li>
    <li>/</li>
    <li class="text-cyan-400 font-semibold truncate max-w-xs">${post.title}</li>
  </ol>
</nav>

<article class="max-w-4xl mx-auto py-6 px-4 sm:px-6 space-y-10">
  <div class="flex items-center justify-between text-xs font-mono text-slate-400 pb-4 border-b border-slate-800">
    <a href="/blog" class="text-cyan-400 hover:text-cyan-300 font-semibold">&larr; Back to Blog Hub</a>
    <span>Published: ${post.publishedAt} • Updated: ${post.updatedAt}</span>
  </div>

  <header class="space-y-4">
    <span class="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-bold uppercase">${post.categoryLabel}</span>
    <h1 class="text-3xl sm:text-4xl font-extrabold text-white leading-tight">${post.title}</h1>
    <p class="text-base text-slate-300 leading-relaxed">${post.excerpt}</p>
    <div class="flex items-center gap-3 pt-2 text-xs text-slate-400 font-mono">
      <span>By Waqas Mehmood (Senior SEO Specialist)</span>
      <span>•</span>
      <span>${post.readTime}</span>
    </div>
    ${post.coverImage ? `
      <div class="relative rounded-3xl overflow-hidden aspect-[16/9] w-full shadow-2xl border border-slate-800 bg-slate-50 mt-4">
        <img src="${post.coverImage}" alt="${post.title} - ${post.focusKeyword || post.categoryLabel} Guide" width="1200" height="675" loading="eager" decoding="async" class="w-full h-full object-cover" />
      </div>
    ` : ''}
  </header>

  ${post.sections && post.sections.length > 0 ? `
    <nav aria-label="Table of Contents" class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
      <h3 class="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">Table of Contents: ${post.focusKeyword || post.categoryLabel}</h3>
      <ol class="space-y-1.5 text-xs">
        ${post.sections.map((sec, idx) => `
          <li>
            <a href="#${sec.id}" class="block text-slate-300 hover:text-cyan-400 transition-colors py-0.5">
              <span class="text-slate-500 font-mono mr-2">${idx + 1}.</span>
              <span>${sec.title}</span>
            </a>
          </li>
        `).join('')}
      </ol>
    </nav>
  ` : ''}

  <div class="space-y-10 text-sm text-slate-300 leading-relaxed">
    ${post.sections.map(section => `
      <section aria-labelledby="${section.id}" class="space-y-4 pt-4">
        <h2 id="${section.id}" class="text-2xl font-bold text-white tracking-tight border-b border-slate-800/80 pb-2">${section.title}</h2>
        
        ${section.directAnswer ? `
          <p class="text-sm sm:text-base font-semibold text-cyan-200/95 bg-slate-900/90 border-l-4 border-cyan-400 p-4 rounded-r-xl leading-relaxed my-3">${formatMd(section.directAnswer)}</p>
        ` : ''}

        ${section.content ? `
          <div class="space-y-3.5 text-slate-300 leading-relaxed">
            ${section.content.split('\n\n').map(p => `<p class="leading-relaxed">${formatMd(p.trim())}</p>`).join('')}
          </div>
        ` : ''}

        ${section.table ? `
          <div class="overflow-x-auto my-6 rounded-2xl border border-slate-800 bg-slate-950/80 shadow-xl">
            <table class="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr class="bg-slate-900/90 border-b border-slate-800 text-cyan-300 font-mono">
                  ${section.table.headers.map(th => `<th class="p-3 sm:p-4 font-bold uppercase tracking-wider">${th}</th>`).join('')}
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800/60 text-slate-300">
                ${section.table.rows.map(row => `
                  <tr class="hover:bg-slate-900/40 transition-colors">
                    ${row.map(cell => `<td class="p-3 sm:p-4 leading-relaxed">${formatMd(cell)}</td>`).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}
        
        ${section.checklist ? `
          <ul class="space-y-2.5 my-4">
            ${section.checklist.map(item => `
              <li class="flex items-start gap-2.5">
                <span class="text-cyan-400 font-bold">&check;</span>
                <span class="text-slate-200">${formatMd(item)}</span>
              </li>
            `).join('')}
          </ul>
        ` : ''}

        ${section.callout ? `
          <div class="p-4 rounded-xl bg-cyan-950/30 border border-cyan-800/40 text-xs my-4">
            <strong class="text-cyan-300 block mb-1 uppercase font-mono">${section.callout.title}</strong>
            <p class="text-slate-300">${formatMd(section.callout.text)}</p>
          </div>
        ` : ''}
      </section>
    `).join('')}
  </div>

  ${post.toolCta ? `
    <div class="p-6 rounded-2xl bg-slate-900 border border-cyan-500/30 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h3 class="text-base font-bold text-white mb-1">Recommended In-House Tool: ${post.toolCta.toolTitle}</h3>
        <p class="text-xs text-slate-400">Put this strategy to work immediately with 100% free browser execution.</p>
      </div>
      <a href="/tools/${post.toolCta.toolSlug}" class="px-5 py-2.5 rounded-xl font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs transition-all">${post.toolCta.buttonText} &rarr;</a>
    </div>
  ` : ''}

  ${post.relatedResources && post.relatedResources.length > 0 ? `
    <div class="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
      <div class="text-white font-bold text-base flex items-center gap-2">
        <span>Recommended In-House Tools & Related Playbooks</span>
      </div>
      <p class="text-xs text-slate-400 leading-relaxed">
        Strengthen your search visibility by combining this playbook with our related diagnostic tools and sibling strategic guides:
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
        ${post.relatedResources.map(res => `
          <a href="${res.url}" class="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900/70 transition-all block space-y-1.5">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-mono uppercase font-bold text-cyan-400">${res.type}</span>
              <span class="text-xs text-cyan-400">&rarr;</span>
            </div>
            <div class="text-sm font-bold text-white">${res.title}</div>
            <p class="text-xs text-slate-400 leading-relaxed">${res.desc}</p>
          </a>
        `).join('')}
      </div>
    </div>
  ` : ''}

  ${post.faqs && post.faqs.length > 0 ? `
    <section class="space-y-4 pt-6 border-t border-slate-800">
      <h3 class="text-xl font-bold text-white">Frequently Asked Questions</h3>
      <div class="space-y-3">
        ${post.faqs.map(faq => `
          <div class="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <h4 class="font-bold text-white text-sm mb-1">${faq.q}</h4>
            <p class="text-xs text-slate-400 leading-relaxed">${faq.a}</p>
          </div>
        `).join('')}
      </div>
    </section>
  ` : ''}

  <div class="p-8 rounded-2xl bg-gradient-to-r from-cyan-950/40 to-indigo-950/40 border border-cyan-800/40 flex flex-wrap items-center justify-between gap-6">
    <div>
      <h3 class="text-xl font-bold text-white mb-1">Dominate Google Rankings with Waqas Mehmood</h3>
      <p class="text-xs text-slate-300">Hire senior digital marketing management with direct ROI accountability.</p>
    </div>
    <a href="/contact" class="px-6 py-3 rounded-xl font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs transition-all">${post.serviceCta ? post.serviceCta.buttonText : 'Contact Waqas Mehmood'}</a>
  </div>
</article>
  `;

  const ogCoverImage = post.coverImage
    ? (post.coverImage.startsWith('http') ? post.coverImage : `https://waqasmehmood.com${post.coverImage}`)
    : 'https://waqasmehmood.com/og-image.png';

  writeRouteFile(postRoute, generatePageHtml({
    path: postRoute,
    title: postTitle,
    description: postDesc,
    canonicalPath: postRoute,
    image: ogCoverImage,
    schemaJson: postSchema,
    contentHtml: postHtml
  }));
  generatedRoutes.push(postRoute);
}

// =========================================================================
// 13. 404 NOT FOUND (/404)
// =========================================================================
const notFoundHtml = `
<section class="py-20 text-center">
  <div class="text-6xl font-black text-cyan-500 mb-4">404</div>
  <h1 class="text-3xl font-bold text-white mb-4">Page Not Found</h1>
  <p class="text-slate-400 max-w-md mx-auto mb-8 text-sm">
    The page you are looking for does not exist, has been moved, or has been permanently removed.
  </p>
  <div class="flex flex-wrap justify-center gap-4">
    <a href="/" class="px-5 py-2.5 rounded-xl font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs">Back to Home</a>
    <a href="/all-tools" class="px-5 py-2.5 rounded-xl font-bold bg-slate-900 border border-slate-700 text-white text-xs hover:border-cyan-500/50">Explore SEO Tools</a>
  </div>
</section>
`;

writeRouteFile('/404', generatePageHtml({
  path: '/404',
  title: '404: Page Not Found | Waqas Mehmood',
  description: 'The page you are looking for does not exist or has been permanently removed.',
  robots: 'noindex, follow',
  contentHtml: notFoundHtml
}));
generatedRoutes.push('/404');

console.log(`\nSuccessfully pre-rendered ${generatedRoutes.length} static HTML routes with full SEO!`);

// =========================================================================
// AUTO-GENERATE CLEAN CANONICAL SITEMAP.XML (EXCLUDING REDIRECTS & 404)
// =========================================================================
const SITEMAP_EXCLUDED_ROUTES = new Set([
  '/404',
  '/seo-expert-in-hyderabad',
  '/seo-services-hyderabad'
]);
const canonicalSitemapRoutes = [...new Set(generatedRoutes)].filter(
  (r) => !SITEMAP_EXCLUDED_ROUTES.has(r)
);
const todayIso = new Date().toISOString().split('T')[0];

function getSitemapMeta(route) {
  if (route === '/') return { changefreq: 'weekly', priority: '1.0' };
  if (route === '/services' || route.endsWith('-services') || route === '/google-ads-management' || route === '/seo-services-dubai' || route.startsWith('/locations/')) {
    return { changefreq: 'weekly', priority: '0.9' };
  }
  if (route === '/blog' || route === '/all-tools' || route === '/about' || route === '/contact' || route === '/detailed-seo-ai' || route.endsWith('-seo') || route === '/ai-tools') {
    return { changefreq: 'weekly', priority: '0.8' };
  }
  if (route === '/privacy') return { changefreq: 'monthly', priority: '0.5' };
  return { changefreq: 'monthly', priority: '0.7' };
}

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${canonicalSitemapRoutes.map((route) => {
  const { changefreq, priority } = getSitemapMeta(route);
  const loc = route === '/' ? 'https://waqasmehmood.com/' : `https://waqasmehmood.com${route}`;
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
}).join('\n')}\n</urlset>\n`;

fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(ROOT_DIR, 'frontend/public/sitemap.xml'), sitemapXml, 'utf8');
console.log(`Generated clean canonical sitemap.xml with ${canonicalSitemapRoutes.length} URLs!`);

// =========================================================================
// COPY PRE-RENDERED FILES & ASSETS TO ROOT DIRECTORY (FOR APACHE SERVING)
// =========================================================================
function copyDirRecursive(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

console.log('Syncing dist files to project root for Apache direct delivery...');
copyDirRecursive(DIST_DIR, ROOT_DIR);
console.log('Project root updated with pre-rendered pages & static assets successfully!');
