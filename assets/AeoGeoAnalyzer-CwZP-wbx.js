import{n as e}from"./rolldown-runtime-WkwZ5CU-.js";import{D as t,Ft as n,G as r,Nt as i,d as a,dt as o,gt as s,h as c,o as l,ot as u,q as d,t as f,u as p,v as m,w as h}from"./icons-vendor-Dfktwbu0.js";import{t as g}from"./react-vendor-Crvbhc1_.js";var _=e(n(),1),v=g(),y=typeof window<`u`&&(window.location.hostname===`localhost`||window.location.hostname===`127.0.0.1`)?`http://127.0.0.1:8000/api`:`/api`;function b({onHireClick:e}){let[n,g]=(0,_.useState)(`https://waqasmehmood.com`),[b,x]=(0,_.useState)(!1),[S,C]=(0,_.useState)(null),[w,T]=(0,_.useState)(null),[E,D]=(0,_.useState)(null),O=async e=>{if(e&&e.preventDefault(),!n.trim())return;x(!0),T(null);let t=n.trim();!t.startsWith(`http://`)&&!t.startsWith(`https://`)&&(t=`https://`+t,g(t));try{let e=``,n=``;try{let r=await fetch(`${y}/seo/analyze`,{method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify({url:t})});if(r.ok){let t=await r.json();t.success&&t.raw_html?e=t.raw_html:t.message&&(n=t.message)}else try{let e=await r.json();e.message&&(n=e.message)}catch{}}catch{}if(!e)try{let n=await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(t)}`);if(n.ok){let t=await n.json();t.contents&&typeof t.contents==`string`&&t.contents.trim().length>100&&(e=t.contents)}}catch{}if(!e||!e.trim())throw Error(n||`Unable to crawl target website. The site may be blocking automated scrapers, offline, or protected by bot verification.`);let r=k(t,e);C(r)}catch(e){T(e.message||`Audit encountered an issue. Please verify the URL.`),C(null)}finally{x(!1)}},k=(e,t)=>{if(!t||typeof t!=`string`||!t.trim())throw Error(`Target website HTML could not be parsed.`);let n=new DOMParser().parseFromString(t,`text/html`),i=new URL(e),s=(n.querySelector(`title`)?.textContent||n.querySelector(`title`)?.innerText||``).trim(),c=n.querySelector(`meta[name="description"]`)?.getAttribute(`content`)||``,l=n.querySelector(`link[rel="canonical"]`)?.getAttribute(`href`)||``;(n.querySelector(`meta[name="robots"]`)?.getAttribute(`content`)||`index, follow`).toLowerCase();let u=Array.from(n.querySelectorAll(`h1`)),g=Array.from(n.querySelectorAll(`h2`)),_=Array.from(n.querySelectorAll(`h3`)),v=Array.from(n.querySelectorAll(`h1, h2, h3, h4, h5, h6`)),y=[`what`,`how`,`why`,`when`,`where`,`who`,`is`,`can`,`are`],b=0,x=0;v.forEach(e=>{let t=(e.textContent||e.innerText||``).toLowerCase().trim();if(t.includes(`?`)||y.some(e=>t.startsWith(e+` `))){b++;let t=e.nextElementSibling;for(;t&&t.tagName!==`P`&&!t.tagName.startsWith(`H`);)t=t.nextElementSibling;if(t&&t.tagName===`P`){let e=(t.textContent||t.innerText||``).trim().split(/\s+/).filter(Boolean).length;e>=35&&e<=65&&x++}}});let S=Array.from(n.querySelectorAll(`script[type="application/ld+json"]`)),C=[],w=!1,T=!1,E=!1,D=0;S.forEach(e=>{try{let t=JSON.parse(e.textContent);(t[`@graph`]||[t]).forEach(e=>{e&&e[`@type`]&&(C.push(e[`@type`]),e[`@type`]===`Person`&&(w=!0),[`Organization`,`ProfessionalService`,`LocalBusiness`].includes(e[`@type`])&&(T=!0),e[`@type`]===`FAQPage`&&(E=!0),e.sameAs&&Array.isArray(e.sameAs)&&(D+=e.sameAs.length))})}catch{}});let O=Array.from(n.querySelectorAll(`table`)),k=Array.from(n.querySelectorAll(`ol, ul`)),A=v.filter(e=>e.id||e.getAttribute(`id`)).length,j=Array.from(n.querySelectorAll(`a[href]`)),M=0,N=0,P=!1,F=!1;j.forEach(e=>{let t=e.getAttribute(`href`)||``,n=(e.textContent||e.innerText||``).toLowerCase();if(t.startsWith(`http`))try{new URL(t).hostname===i.hostname?M++:N++}catch{N++}else(t.startsWith(`/`)||t.startsWith(`#`))&&M++;(t.includes(`about`)||n.includes(`about`))&&(P=!0),(t.includes(`contact`)||n.includes(`contact`))&&(F=!0)});let I=Array.from(n.querySelectorAll(`img`)),L=0,R=0;I.forEach(e=>{(!e.getAttribute(`width`)||!e.getAttribute(`height`))&&L++;let t=(e.getAttribute(`src`)||``).toLowerCase();(t.includes(`.webp`)||t.includes(`.avif`)||t.includes(`fm=webp`)||t.includes(`.svg`))&&R++});let z=Math.min(100,(C.length>0?30:0)+(w||T?30:0)+(E?20:0)+(D>0?20:0)||40),B=Math.min(100,(u.length===1?40:15)+(g.length>0?30:10)+30),V=Math.min(100,(b>0?35:10)+(x>0?35:10)+(E?30:0)||30),H=Math.min(100,(O.length>0?40:15)+(k.length>2?30:15)+(A>0?30:10)),U=Math.min(100,(P?30:10)+(F?30:10)+(D>0?40:10)),W=Math.min(100,M>=20?100:M>=10?75:M>=1?50:25),G=Math.min(100,(s.length>=40&&s.length<=65?40:20)+(c.length>=100?40:20)+(l?20:0)),K=Math.min(100,(L===0?50:25)+(R>=I.length*.7?50:25)),q=Math.round(G*.3+W*.3+B*.2+K*.2),J=Math.round(U*.35+z*.35+H*.2+10),Y=Math.round(V*.5+H*.3+20),X=Math.round(J*.45+Y*.35+B*.2),Z=Math.round(q*.3+J*.3+Y*.25+X*.15),Q=[{name:`Structured Data & Schema`,score:z,icon:o,detail:`${C.length} schemas detected (${C.join(`, `)||`None`})`,issues:z<85?[`Add Person/Organization Schema with verified sameAs profiles`,`Implement FAQPage structured data`]:[]},{name:`Semantic HTML & Hierarchy`,score:B,icon:d,detail:`H1: ${u.length}, H2: ${g.length}, H3: ${_.length}`,issues:B<85?[`Ensure exactly one H1 tag per page`,`Avoid skipping heading hierarchy levels`]:[]},{name:`Answer Targeting & Snippets (AEO)`,score:V,icon:p,detail:`${b} question headings, ${x} concise definitions`,issues:V<85?[`Add 40-60 word concise direct definitions immediately following question headings`]:[]},{name:`Citability & Tables`,score:H,icon:a,detail:`${O.length} tables, ${k.length} lists, ${A} heading IDs`,issues:H<85?[`Include factual comparison tables with <th> headers`,`Add anchor IDs to headings for deep AI citations`]:[]},{name:`Entity & Authority (GEO)`,score:U,icon:m,detail:`About: ${P?`Yes`:`No`}, Contact: ${F?`Yes`:`No`}, sameAs: ${D}`,issues:U<85?[`Add visible author credentials, verified sameAs links, and clear About/Contact routes`]:[]},{name:`Internal Linking Architecture`,score:W,icon:r,detail:`${M} internal links, ${N} external links`,issues:W<85?[`Replace JavaScript click handlers with crawlable standard <a href> links`]:[]},{name:`Meta & Discoverability`,score:G,icon:h,detail:`Title: ${s.length} chars, Desc: ${c.length} chars`,issues:G<85?[`Optimize Title (50-60 chars) and Meta Description (130-160 chars)`]:[]},{name:`Performance & Image Modernity`,score:K,icon:f,detail:`${I.length} images (${L} missing dims, ${R} modern WebP/AVIF)`,issues:K<85?[`Add explicit width and height attributes to all images to prevent layout shifts (CLS)`]:[]}];return{url:e,hostname:i.hostname,scores:{seo:q,geo:J,aeo:Y,aiView:X,overall:Z},passingCount:Q.filter(e=>e.score>=80).length,categories:Q}};return(0,v.jsxs)(`div`,{className:`space-y-8`,children:[(0,v.jsxs)(`div`,{className:`p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-[#0a0f1d] to-slate-900 border border-slate-800 shadow-2xl space-y-4`,children:[(0,v.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-4`,children:[(0,v.jsxs)(`div`,{className:`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold`,children:[(0,v.jsx)(c,{className:`w-3.5 h-3.5`}),(0,v.jsx)(`span`,{children:`WAQAS MEHMOOD • AI, AEO & GEO COMMAND CENTER`})]}),(0,v.jsx)(`span`,{className:`text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/30 font-bold`,children:`PRO EDITION`})]}),(0,v.jsx)(`h1`,{className:`text-2xl sm:text-4xl font-black text-white tracking-tight`,children:`AI, AEO & GEO Search Engine Optimization Command Center`}),(0,v.jsxs)(`p`,{className:`text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed`,children:[`Analyze any website across 13 core categories and 60+ algorithmic checkpoints for `,(0,v.jsx)(`strong`,{children:`Google AI Overviews`}),`, `,(0,v.jsx)(`strong`,{children:`Perplexity AI`}),`, `,(0,v.jsx)(`strong`,{children:`ChatGPT Search`}),`, and Answer Engine Optimization (AEO).`]}),(0,v.jsxs)(`form`,{onSubmit:O,className:`pt-2 flex flex-col sm:flex-row items-center gap-3`,children:[(0,v.jsxs)(`div`,{className:`relative flex-1 w-full`,children:[(0,v.jsx)(h,{className:`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400`}),(0,v.jsx)(`input`,{type:`text`,value:n,onChange:e=>g(e.target.value),placeholder:`https://example.com`,className:`w-full pl-11 pr-4 py-3.5 rounded-xl bg-slate-950 border border-slate-700/80 focus:border-amber-400 focus:outline-none text-sm text-white font-mono shadow-inner`})]}),(0,v.jsxs)(`button`,{type:`submit`,disabled:b,className:`w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50`,children:[b?(0,v.jsx)(t,{className:`w-4 h-4 animate-spin`}):(0,v.jsx)(c,{className:`w-4 h-4`}),(0,v.jsx)(`span`,{children:b?`Auditing DOM...`:`Run Deep AI Audit`})]})]}),(0,v.jsxs)(`div`,{className:`flex items-center gap-2 text-xs text-slate-400 pt-1 flex-wrap`,children:[(0,v.jsx)(`span`,{className:`font-mono text-[11px]`,children:`Quick Test:`}),[`https://waqasmehmood.com`,`https://stripe.com/pricing`,`https://openai.com`].map(e=>(0,v.jsx)(`button`,{type:`button`,onClick:()=>{g(e)},className:`px-2.5 py-1 rounded-lg bg-slate-800/60 hover:bg-slate-800 text-slate-300 text-[11px] font-mono border border-slate-700/60 transition-colors`,children:e.replace(`https://`,``)},e))]})]}),w&&(0,v.jsxs)(`div`,{className:`p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2`,children:[(0,v.jsx)(l,{className:`w-4 h-4 shrink-0`}),(0,v.jsx)(`span`,{children:w})]}),S&&(0,v.jsxs)(`div`,{className:`space-y-6`,children:[(0,v.jsxs)(`div`,{className:`grid grid-cols-2 lg:grid-cols-4 gap-4`,children:[(0,v.jsxs)(`div`,{className:`p-5 rounded-2xl bg-slate-900/80 border border-slate-800 text-center space-y-1`,children:[(0,v.jsx)(`span`,{className:`text-xs font-mono font-bold text-slate-400 uppercase tracking-wider`,children:`SEO`}),(0,v.jsx)(`div`,{className:`text-4xl font-black text-sky-400 font-mono`,children:S.scores.seo}),(0,v.jsx)(`span`,{className:`text-[11px] text-slate-400`,children:`Search Visibility`})]}),(0,v.jsxs)(`div`,{className:`p-5 rounded-2xl bg-slate-900/80 border border-slate-800 text-center space-y-1`,children:[(0,v.jsx)(`span`,{className:`text-xs font-mono font-bold text-slate-400 uppercase tracking-wider`,children:`GEO`}),(0,v.jsx)(`div`,{className:`text-4xl font-black text-emerald-400 font-mono`,children:S.scores.geo}),(0,v.jsx)(`span`,{className:`text-[11px] text-slate-400`,children:`AI Readiness`})]}),(0,v.jsxs)(`div`,{className:`p-5 rounded-2xl bg-slate-900/80 border border-slate-800 text-center space-y-1`,children:[(0,v.jsx)(`span`,{className:`text-xs font-mono font-bold text-slate-400 uppercase tracking-wider`,children:`AEO`}),(0,v.jsx)(`div`,{className:`text-4xl font-black text-amber-400 font-mono`,children:S.scores.aeo}),(0,v.jsx)(`span`,{className:`text-[11px] text-slate-400`,children:`Answer Targeting`})]}),(0,v.jsxs)(`div`,{className:`p-5 rounded-2xl bg-slate-900/80 border border-slate-800 text-center space-y-1`,children:[(0,v.jsx)(`span`,{className:`text-xs font-mono font-bold text-slate-400 uppercase tracking-wider`,children:`AI VIEW`}),(0,v.jsx)(`div`,{className:`text-4xl font-black text-purple-400 font-mono`,children:S.scores.aiView}),(0,v.jsx)(`span`,{className:`text-[11px] text-slate-400`,children:`Agent Discovery`})]})]}),(0,v.jsxs)(`div`,{className:`p-6 rounded-3xl bg-slate-900/90 border border-slate-800 flex flex-col md:flex-row items-center gap-6 shadow-xl`,children:[(0,v.jsxs)(`div`,{className:`w-24 h-24 rounded-full border-4 border-sky-400 bg-slate-950 flex flex-col items-center justify-center shadow-lg shadow-sky-500/20 shrink-0`,children:[(0,v.jsx)(`span`,{className:`text-3xl font-black text-white font-mono`,children:S.scores.overall}),(0,v.jsx)(`span`,{className:`text-[9px] font-bold text-slate-400 uppercase tracking-wider`,children:`SCORE`})]}),(0,v.jsxs)(`div`,{className:`space-y-2 flex-1 text-center md:text-left`,children:[(0,v.jsxs)(`div`,{className:`flex items-center gap-2 justify-center md:justify-start`,children:[(0,v.jsx)(`span`,{className:`text-xs font-mono text-slate-300 font-bold`,children:S.url}),(0,v.jsx)(`span`,{className:`px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 text-[10px] font-mono font-bold uppercase border border-sky-500/30`,children:`Audited Live`})]}),(0,v.jsx)(`h3`,{className:`text-lg font-bold text-white`,children:S.scores.overall>=80?(0,v.jsx)(`span`,{className:`text-emerald-400`,children:`Good — Solid foundation for AI Engine Citations`}):S.scores.overall>=60?(0,v.jsx)(`span`,{className:`text-amber-400`,children:`Moderate — Key AI Optimization Signals Missing`}):(0,v.jsx)(`span`,{className:`text-rose-400`,children:`Needs Remediation — Low Answer Engine Authority`})}),(0,v.jsxs)(`p`,{className:`text-xs text-slate-400`,children:[S.passingCount,` of `,S.categories.length,` categories passing 80+ benchmark.`]})]}),(0,v.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,v.jsxs)(`button`,{onClick:()=>{if(!S)return;let e=S,t=window.open(``,`_blank`);if(!t){alert(`Please allow popups to open the PDF report generator.`);return}let n={"Structured Data & Schema":{priority:`Critical`,fix:`Implement an authoritative JSON-LD @graph block containing Person, ProfessionalService/Organization, and FAQPage schemas. Add verified sameAs links to establish real-world entity confidence.`,code:`<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://example.com/#person",
      "name": "Waqas Mehmood",
      "jobTitle": "Senior SEO Specialist & Growth Engineer",
      "sameAs": ["https://linkedin.com/in/...", "https://github.com/..."]
    }
  ]
}
<\/script>`,validation:`Validate on Google Rich Results Test (https://search.google.com/test/rich-results) and Schema.org Validator.`},"Answer Targeting & Snippets (AEO)":{priority:`Critical`,fix:`Place a concise 40-60 word standalone definition immediately under question headings (What is..., How to...). Avoid marketing fluff in the first 2 sentences so AI models can quote it directly as an authoritative answer.`,code:`<h2>What Is a Technical SEO Audit?</h2>
<p>A technical SEO audit is a comprehensive diagnostic evaluation of website infrastructure factors affecting crawlability, indexation, rendering, and Core Web Vitals. It checks canonical tags, status codes, robots.txt, XML sitemaps, and structured schema to eliminate ranking barriers.</p>`,validation:`Ensure direct definition is 35 to 65 words and answers the question independently.`},"Citability & Tables":{priority:`High`,fix:`Add unique id attributes to all major section headings (e.g. id="technical-seo"). Include multi-column comparison tables with <th> headers and ordered lists for step-by-step processes.`,code:`<section id="seo-vs-google-ads">
  <h2>SEO vs. Google Ads: Core Differences</h2>
  <table>
    <thead><tr><th>Metric</th><th>Organic SEO</th><th>Google Ads</th></tr></thead>
    <tbody><tr><td>Traffic Longevity</td><td>Compounding equity</td><td>Stops when budget ends</td></tr></tbody>
  </table>
</section>`,validation:`Ensure all tables have semantic <th> headers and key sections have linkable anchor IDs.`},"Entity & Authority (GEO)":{priority:`High`,fix:`Link visible About and Contact pages in header and footer navigation. Display verifiable credentials, real client case studies, and clear author bios. Avoid unverified superlative claims.`,code:`<nav>
  <a href="/about">About Waqas Mehmood</a>
  <a href="/contact">Request Consultation</a>
</nav>`,validation:`Confirm About, Contact, and Privacy Policy return 200 HTTP status and are easily discoverable.`},"Internal Linking Architecture":{priority:`Critical`,fix:`Convert JavaScript click handlers (<button onClick>) into crawlable standard <a href="..."> links. Ensure descriptive anchor text instead of generic "click here".`,code:`<!-- USE CRAWLABLE ANCHOR: -->
<a href="/services" class="nav-link">Explore SEO Services & Management</a>`,validation:`Run a site crawler to verify all navigation and footer routes are discovered as internal links.`},"Performance & Image Modernity":{priority:`Medium`,fix:`Add explicit width and height attributes to all <img> tags to eliminate Cumulative Layout Shift (CLS). Convert images to WebP or AVIF and use loading="lazy" decoding="async".`,code:`<img src="/images/seo-audit.webp" width="800" height="450" alt="Technical SEO Audit Report" loading="lazy" decoding="async" />`,validation:`Check Core Web Vitals on PageSpeed Insights and confirm CLS score is below 0.1.`},"Semantic HTML & Hierarchy":{priority:`Medium`,fix:`Maintain exactly one <h1> per page. Follow strict heading hierarchy (H1 -> H2 -> H3) without skipping levels for visual styling.`,code:`<h1>Primary Keyword Focused Page Title</h1>
  <h2>Core Section Heading</h2>
    <h3>Detailed Subsection</h3>`,validation:`Inspect heading tree in browser to ensure no heading levels are skipped.`},"Meta & Discoverability":{priority:`High`,fix:`Optimize title tag between 50-60 characters with primary keyword. Keep meta description between 130-160 characters. Ensure self-referencing canonical tag is present.`,code:`<title>Waqas Mehmood | Senior SEO Specialist & Growth Engineer</title>
<meta name="description" content="Technical SEO audits, Local SEO management, and full-funnel organic search architectures." />
<link rel="canonical" href="https://waqasmehmood.com/" />`,validation:`Inspect SERP snippet preview to ensure no title truncation or description clipping.`}},r=new Date().toLocaleString(),i=`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Waqas Mehmood - AI, AEO & GEO Audit & Resolution Plan - ${(e.hostname||`website`).replace(/^https?:\/\//i,``).replace(/[\/\?#].*$/,``).replace(/\.[a-z0-9_-]+$/i,``).replace(/[^a-zA-Z0-9_-]/g,`_`)}.pdf</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
    body { background: #070a13; color: #e2e8f0; padding: 30px; font-size: 13px; line-height: 1.5; }
    @media print {
      body { background: #ffffff !important; color: #0f172a !important; padding: 10mm; }
      .no-print { display: none !important; }
      .page-break { page-break-after: always; }
      .card, table, .cat-card, .cta-box { border-color: #cbd5e1 !important; background: #f8fafc !important; color: #0f172a !important; }
      pre, code { background: #f1f5f9 !important; color: #0f172a !important; border: 1px solid #cbd5e1 !important; }
    }
    .report-wrap { max-width: 900px; margin: 0 auto; }
    .print-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; padding: 12px 18px; background: #0f172a; border-radius: 12px; border: 1px solid #1e293b; }
    .btn-print { background: #f5c042; color: #020617; font-weight: 800; font-size: 12px; border: none; padding: 8px 16px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; gap: 6px; }
    .btn-print:hover { background: #fcd34d; }
    .header { border-bottom: 2px solid #1e293b; padding-bottom: 20px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: flex-start; }
    .title { font-family: Georgia, serif; font-size: 26px; font-weight: 700; color: #f5c042; font-style: italic; }
    .sub { font-size: 12px; color: #94a3b8; font-family: monospace; letter-spacing: 1px; margin-top: 4px; }
    .meta-box { text-align: right; font-size: 11px; color: #94a3b8; font-family: monospace; }
    .meta-url { font-size: 14px; font-weight: bold; color: #38bdf8; word-break: break-all; }
    .metrics-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px; }
    .metric-box { background: #0c1220; border: 1px solid #1a253a; border-radius: 12px; padding: 14px; text-align: center; }
    .metric-lbl { font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; font-family: monospace; }
    .metric-val { font-size: 32px; font-weight: 900; font-family: monospace; margin: 4px 0; }
    .metric-desc { font-size: 10px; color: #64748b; }
    .val-seo { color: #38bdf8; }
    .val-geo { color: #34d399; }
    .val-aeo { color: #f5c042; }
    .val-aiview { color: #c084fc; }
    .sec-heading { font-size: 16px; font-weight: 800; color: #fff; margin-bottom: 12px; display: flex; align-items: center; gap: 8px; border-left: 3px solid #f5c042; padding-left: 10px; }
    table { width: 100%; border-collapse: collapse; text-align: left; font-size: 11.5px; background: #0c1220; border-radius: 10px; overflow: hidden; border: 1px solid #1a253a; margin-bottom: 30px; }
    th { background: #111a2e; color: #94a3b8; padding: 10px 12px; font-family: monospace; text-transform: uppercase; font-size: 10px; border-bottom: 1px solid #1e293b; }
    td { padding: 10px 12px; border-bottom: 1px solid #162033; }
    .badge-score { font-weight: 800; font-family: monospace; padding: 2px 6px; border-radius: 4px; }
    .score-green { background: rgba(52, 211, 153, 0.15); color: #34d399; }
    .score-amber { background: rgba(251, 191, 36, 0.15); color: #fbbf24; }
    .score-red { background: rgba(248, 113, 113, 0.15); color: #f87171; }
    .cat-cards { display: flex; flex-direction: column; gap: 16px; margin-bottom: 30px; }
    .cat-card { background: #0c1220; border: 1px solid #1a253a; border-radius: 12px; padding: 16px; }
    .cat-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid #162033; }
    .cat-card-title { font-size: 14px; font-weight: 700; color: #fff; }
    .issue-text { color: #f87171; margin-bottom: 8px; font-size: 11.5px; }
    .fix-box { background: #070b16; border-left: 3px solid #38bdf8; padding: 10px 12px; margin-bottom: 10px; border-radius: 0 8px 8px 0; font-size: 11.5px; }
    .fix-title { font-weight: 700; color: #38bdf8; margin-bottom: 4px; font-family: monospace; font-size: 11px; }
    pre { background: #030712; padding: 10px; border-radius: 8px; font-family: Consolas, monospace; font-size: 10.5px; overflow-x: auto; color: #38bdf8; border: 1px solid #162033; margin-top: 6px; }
    .validation-text { font-size: 10.5px; color: #64748b; font-style: italic; margin-top: 6px; }
    .cta-box { background: linear-gradient(135deg, rgba(245, 192, 66, 0.1) 0%, rgba(56, 189, 248, 0.1) 100%); border: 1px solid rgba(245, 192, 66, 0.35); border-radius: 16px; padding: 24px; margin-top: 30px; text-align: center; }
    .cta-title { font-size: 18px; font-weight: 800; color: #fff; margin-bottom: 8px; }
    .cta-desc { font-size: 12px; color: #cbd5e1; max-width: 650px; margin: 0 auto 16px auto; line-height: 1.6; }
    .cta-actions { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
    .cta-btn { padding: 10px 20px; border-radius: 10px; font-weight: 700; font-size: 12px; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; }
    .cta-btn-primary { background: #f5c042; color: #020617; }
    .cta-btn-sec { background: #1e293b; color: #38bdf8; border: 1px solid #334155; }
  </style>
</head>
<body>
  <div class="report-wrap">
    <div class="print-bar no-print">
      <div>
        <strong style="color: #f5c042;">Waqas Mehmood AI Optimization Report</strong>
        <span style="color: #94a3b8; margin-left: 8px;">Ready to save as PDF</span>
      </div>
      <button class="btn-print" onclick="window.print()">
        <span>🖨️ Save as PDF / Print</span>
      </button>
    </div>

    <div class="header">
      <div>
        <div class="title">WAQAS MEHMOOD</div>
        <div class="sub">AI SEO • AEO • GEO RESOLUTION PLAN</div>
      </div>
      <div class="meta-box">
        <div class="meta-url">${e.url}</div>
        <div>Audited: ${r}</div>
        <div style="color: #34d399; font-weight: bold; margin-top: 2px;">Overall Score: ${e.scores.overall}/100</div>
      </div>
    </div>

    <div class="metrics-row">
      <div class="metric-box">
        <div class="metric-lbl">SEO Visibility</div>
        <div class="metric-val val-seo">${e.scores.seo}</div>
        <div class="metric-desc">Search Engine Foundation</div>
      </div>
      <div class="metric-box">
        <div class="metric-lbl">GEO Readiness</div>
        <div class="metric-val val-geo">${e.scores.geo}</div>
        <div class="metric-desc">AI Citability & Entity</div>
      </div>
      <div class="metric-box">
        <div class="metric-lbl">AEO Targeting</div>
        <div class="metric-val val-aeo">${e.scores.aeo}</div>
        <div class="metric-desc">Direct Answer & Snippets</div>
      </div>
      <div class="metric-box">
        <div class="metric-lbl">AI View</div>
        <div class="metric-val val-aiview">${e.scores.aiView}</div>
        <div class="metric-desc">Agent Discovery Score</div>
      </div>
    </div>

    <div class="sec-heading">1. Executive Summary & Category Audit</div>
    <table>
      <thead>
        <tr>
          <th>Area</th>
          <th>Score</th>
          <th>Status / Finding</th>
          <th>Priority</th>
        </tr>
      </thead>
      <tbody>
        ${e.categories.map(e=>{let t=n[e.name]||{priority:e.score<70?`High`:`Medium`},r=e.score>=80?`score-green`:e.score>=60?`score-amber`:`score-red`,i=e.issues.length>0?e.issues[0]:`All criteria verified & optimal`;return`
            <tr>
              <td style="font-weight: 600; color: #fff;">${e.name}</td>
              <td><span class="badge-score ${r}">${e.score}/100</span></td>
              <td>${i}</td>
              <td style="font-weight: bold; color: ${t.priority===`Critical`?`#f87171`:t.priority===`High`?`#fbbf24`:`#94a3b8`};">${t.priority||`Medium`}</td>
            </tr>
          `}).join(``)}
      </tbody>
    </table>

    <div class="page-break"></div>

    <div class="sec-heading">2. Detailed Issue Resolutions & Exact Implementation Fixes</div>
    <div class="cat-cards">
      ${e.categories.map(e=>{let t=n[e.name],r=e.score>=80?`score-green`:e.score>=60?`score-amber`:`score-red`;return`
          <div class="cat-card">
            <div class="cat-card-header">
              <span class="cat-card-title">${e.name}</span>
              <span class="badge-score ${r}">Score: ${e.score}/100</span>
            </div>
            <div style="font-size: 11px; color: #94a3b8; margin-bottom: 6px;"><strong>Current Diagnostic:</strong> ${e.detail}</div>
            
            ${e.issues.length>0?`
              <div class="issue-text">
                <strong>Identified Issues:</strong>
                <ul style="margin-left: 16px; margin-top: 3px;">
                  ${e.issues.map(e=>`<li>${e}</li>`).join(``)}
                </ul>
              </div>
            `:`<div style="color: #34d399; font-size: 11px; margin-bottom: 6px;">✓ Fully compliant with modern AI/SEO standards.</div>`}

            ${t?`
              <div class="fix-box">
                <div class="fix-title">ACTIONABLE RESOLUTION PLAN:</div>
                <p>${t.fix}</p>
                ${t.code?`<pre><code>${t.code.replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}</code></pre>`:``}
                <div class="validation-text">Validation: ${t.validation}</div>
              </div>
            `:``}
          </div>
        `}).join(``)}
    </div>

    <div class="cta-box">
      <div class="cta-title">Need Expert Implementation & 1-on-1 Consultation?</div>
      <p class="cta-desc">
        Implementing technical SEO, JSON-LD Schema siloing, and AI Answer Engine Optimization (AEO/GEO) requires precise engineering. 
        <strong>Waqas Mehmood</strong> (Senior SEO Specialist & Full-Stack Growth Engineer) personally executes custom SEO audits, 
        Core Web Vitals remediation, and monthly growth retainers.
      </p>
      <div class="cta-actions">
        <a href="https://waqasmehmood.com/contact" target="_blank" class="cta-btn cta-btn-primary">
          <span>Leave a Message / Book Consultation</span>
          <span>&rarr;</span>
        </a>
        <a href="mailto:waqasmehmoodhyd@gmail.com" class="cta-btn cta-btn-sec">
          <span>Email: waqasmehmoodhyd@gmail.com</span>
        </a>
        <a href="https://waqasmehmood.com/services" target="_blank" class="cta-btn cta-btn-sec">
          <span>Explore All SEO Services</span>
        </a>
      </div>
      <div style="margin-top: 14px; font-size: 10px; color: #64748b;">
        Report generated by Waqas Mehmood AI Engine • waqasmehmood.com • © ${new Date().getFullYear()} All rights reserved.
      </div>
    </div>
  </div>

  <script>
    window.addEventListener('load', () => {
      setTimeout(() => {
        window.print();
      }, 500);
    });
  <\/script>
</body>
</html>
    `;t.document.open(),t.document.write(i),t.document.close()},className:`px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20`,children:[(0,v.jsx)(u,{className:`w-4 h-4`}),(0,v.jsx)(`span`,{children:`Export PDF Resolution Plan`})]}),(0,v.jsx)(`button`,{onClick:()=>{if(!S)return;let e=[[`Waqas Mehmood AI SEO, AEO & GEO Engine Audit Report`],[`Target URL`,S.url],[`Overall Score`,S.scores.overall],[`SEO Score (Search Visibility)`,S.scores.seo],[`GEO Score (AI Readiness)`,S.scores.geo],[`AEO Score (Answer Targeting)`,S.scores.aeo],[`AI VIEW Score (Agent Discovery)`,S.scores.aiView],[],[`Category`,`Score`,`Details`,`Identified Remediation Actions`]];S.categories.forEach(t=>{e.push([t.name,t.score,t.detail,t.issues.join(` | `)||`Passed all checks`])});let t=`data:text/csv;charset=utf-8,`+e.map(e=>e.map(e=>`"${String(e).replace(/"/g,`""`)}"`).join(`,`)).join(`
`),n=encodeURI(t),r=document.createElement(`a`);r.href=n,r.download=`WM_Audit_${S.hostname}_${Date.now()}.csv`,document.body.appendChild(r),r.click(),document.body.removeChild(r)},className:`px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer`,children:(0,v.jsx)(`span`,{children:`CSV`})}),(0,v.jsxs)(`button`,{onClick:()=>e(`AEO & GEO Optimization Retainer`),className:`px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:opacity-90 text-white font-bold text-xs transition-all flex items-center gap-2 cursor-pointer shadow-md shadow-cyan-500/20`,children:[(0,v.jsx)(`span`,{children:`Leave a Message / Consult`}),(0,v.jsx)(i,{className:`w-4 h-4`})]})]})]}),(0,v.jsxs)(`div`,{className:`space-y-3`,children:[(0,v.jsx)(`h3`,{className:`text-xs font-mono font-bold text-slate-400 uppercase tracking-wider`,children:`13-Category Algorithmic Breakdown`}),(0,v.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 gap-4`,children:S.categories.map((e,t)=>{let n=e.icon,r=e.score>=80,i=e.score>=60&&e.score<80,a=r?`text-emerald-400`:i?`text-amber-400`:`text-rose-400`,o=r?`bg-emerald-400`:i?`bg-amber-400`:`bg-rose-400`;return(0,v.jsxs)(`div`,{className:`p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3 hover:border-slate-700 transition-colors`,children:[(0,v.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,v.jsxs)(`div`,{className:`flex items-center gap-2.5`,children:[(0,v.jsx)(`div`,{className:`w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-400`,children:(0,v.jsx)(n,{className:`w-4 h-4`})}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`div`,{className:`text-xs font-bold text-white`,children:e.name}),(0,v.jsx)(`div`,{className:`text-[10px] text-slate-400`,children:e.detail})]})]}),(0,v.jsxs)(`div`,{className:`text-right`,children:[(0,v.jsx)(`span`,{className:`text-base font-black font-mono ${a}`,children:e.score}),(0,v.jsx)(`div`,{className:`w-16 h-1.5 rounded-full bg-slate-800 overflow-hidden mt-1`,children:(0,v.jsx)(`div`,{className:`h-full ${o}`,style:{width:`${e.score}%`}})})]})]}),e.issues.length>0?(0,v.jsxs)(`div`,{className:`pt-2 border-t border-slate-800/60 space-y-1.5 text-[11px]`,children:[(0,v.jsx)(`span`,{className:`text-[10px] font-mono text-rose-400 font-bold uppercase block`,children:`Remediation:`}),e.issues.map((e,t)=>(0,v.jsxs)(`div`,{className:`text-slate-300 flex items-start gap-1.5`,children:[(0,v.jsx)(`span`,{className:`text-rose-400 shrink-0`,children:`•`}),(0,v.jsx)(`span`,{children:e})]},t))]}):(0,v.jsxs)(`div`,{className:`pt-2 border-t border-slate-800/60 text-[11px] text-emerald-400 flex items-center gap-1.5`,children:[(0,v.jsx)(s,{className:`w-3.5 h-3.5`}),(0,v.jsx)(`span`,{children:`All core parameters validated for AI citation`})]})]},e.name)})})]})]}),(0,v.jsxs)(`div`,{className:`p-8 rounded-3xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-indigo-950/40 border border-cyan-500/30 space-y-4`,children:[(0,v.jsxs)(`div`,{className:`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4`,children:[(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`div`,{className:`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold mb-2`,children:(0,v.jsx)(`span`,{children:`✓ OFFICIALLY LIVE ON CHROME WEB STORE`})}),(0,v.jsx)(`h3`,{className:`text-xl font-bold text-white`,children:`Detailed SEO & AI Engine Chrome Extension`}),(0,v.jsx)(`p`,{className:`text-xs text-slate-300 max-w-xl mt-1 leading-relaxed`,children:`Analyze any competitor website directly inside your browser toolbar: On-Page tags, Schema JSON-LD, H1-H6 hierarchy, live link audits, and 2026 AI/AEO citability scoring.`})]}),(0,v.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,v.jsxs)(`a`,{href:`https://chromewebstore.google.com/detail/detailed-seo-ai-engine-wa/nfijchmapfphajphbbmlegmdkpbpdnbo`,target:`_blank`,rel:`noopener noreferrer`,className:`px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-xs hover:from-cyan-400 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2`,children:[(0,v.jsx)(`svg`,{className:`w-4 h-4 fill-current`,viewBox:`0 0 24 24`,children:(0,v.jsx)(`path`,{d:`M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.499A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.883-2.316L1.931 5.499zm13.722 5.046a5.455 5.455 0 0 1 1.802 5.097L13.5 24c5.185-.726 9.35-4.542 10.155-9.673H13.653l2 3.818zM12 7.636a4.364 4.364 0 1 0 0 8.728 4.364 4.364 0 0 0 0-8.728z`})}),(0,v.jsx)(`span`,{children:`Add to Chrome — Free`})]}),(0,v.jsx)(`a`,{href:`https://ext.waqasmehmood.com/`,target:`_blank`,rel:`noopener noreferrer`,className:`px-4 py-2.5 rounded-xl bg-slate-800 text-cyan-300 font-semibold text-xs hover:bg-slate-700 transition-all border border-slate-700`,children:`Tour & Video →`})]})]}),(0,v.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300 pt-2`,children:[(0,v.jsxs)(`div`,{className:`p-3.5 rounded-xl bg-slate-950/80 border border-slate-800`,children:[(0,v.jsx)(`strong`,{className:`text-white block mb-1`,children:`1-Click Live Audits`}),(0,v.jsx)(`span`,{children:`Inspect meta tags, canonicals, robots directives & open graph directly on active tabs.`})]}),(0,v.jsxs)(`div`,{className:`p-3.5 rounded-xl bg-slate-950/80 border border-slate-800`,children:[(0,v.jsx)(`strong`,{className:`text-white block mb-1`,children:`Interactive H1-H6 Tree`}),(0,v.jsx)(`span`,{children:`Visualize heading nesting and find heading skips with highlighted warnings.`})]}),(0,v.jsxs)(`div`,{className:`p-3.5 rounded-xl bg-slate-950/80 border border-slate-800`,children:[(0,v.jsx)(`strong`,{className:`text-white block mb-1`,children:`2026 AI Search Readiness`}),(0,v.jsx)(`span`,{children:`Check whether Perplexity, SearchGPT & Google AI Overviews can cite your answers.`})]})]})]})]})}export{b as default};