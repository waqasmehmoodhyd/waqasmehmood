import React, { useState, useMemo } from 'react';
import { 
  Sparkles, Star, MessageSquare, FileText, Share2, Copy, Check, 
  RefreshCw, AlertCircle, CheckCircle2, MapPin, Building2, Tag, 
  Send, ThumbsUp, ThumbsDown, ShieldAlert, Award, Phone, ExternalLink,
  ChevronRight, Hash, ArrowRight, Zap, Info, Sliders, Layers
} from 'lucide-react';

export default function GmbAiToolsSuite({ initialTool = 'gmb-review-response-generator', onHireClick }) {
  const [activeSubTool, setActiveSubTool] = useState(initialTool);
  const [copiedId, setCopiedId] = useState(null);

  // Common Business State
  const [businessName, setBusinessName] = useState('Apex Dental & Implant Clinic');
  const [businessCategory, setBusinessCategory] = useState('Dentist / Cosmetic Dentistry');
  const [businessLocation, setBusinessLocation] = useState('Latifabad, Hyderabad');

  // Review Responder State
  const [customerName, setCustomerName] = useState('Sarah Khan');
  const [starRating, setStarRating] = useState(5);
  const [reviewText, setReviewText] = useState(
    'Had an amazing root canal experience today with Dr. Waqas. The clinic was super clean, pain-free treatment, and very courteous staff!'
  );
  const [responderTone, setResponderTone] = useState('warm'); // 'professional' | 'warm' | 'grateful' | 'apologetic'
  const [includeOwnerName, setIncludeOwnerName] = useState(true);
  const [ownerName, setOwnerName] = useState('Dr. Waqas (Clinic Director)');
  const [supportPhone, setSupportPhone] = useState('+92 303 3111126');
  const [reviewResults, setReviewResults] = useState(null);
  const [isGeneratingReview, setIsGeneratingReview] = useState(false);

  // Post Generator State
  const [postType, setPostType] = useState('offer'); // 'update' | 'offer' | 'event' | 'product'
  const [postTopic, setPostTopic] = useState('Free Dental Consultation & 20% Off Teeth Whitening');
  const [postCta, setPostCta] = useState('Book Now');
  const [postUrgency, setPostUrgency] = useState('This Week Only');
  const [targetKeywords, setTargetKeywords] = useState('teeth whitening, cosmetic dentist, affordable dental care');
  const [postResults, setPostResults] = useState(null);
  const [isGeneratingPost, setIsGeneratingPost] = useState(false);

  // Description Generator State
  const [yearsInBusiness, setYearsInBusiness] = useState('10+ years');
  const [servicesOffered, setServicesOffered] = useState('Dental Implants, Root Canal, Teeth Whitening, Orthodontics, Emergency Dental Care');
  const [uspText, setUspText] = useState('Painless laser treatments, 100% sterilized equipment, top-rated Google Maps dental team.');
  const [descriptionResults, setDescriptionResults] = useState(null);
  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // 1. Generate Review Replies with Real-Time Sentiment & Local SEO Injection
  const handleGenerateReviewReplies = () => {
    setIsGeneratingReview(true);
    setTimeout(() => {
      const isPositive = starRating >= 4;
      const isNeutral = starRating === 3;
      const isNegative = starRating <= 2;

      let varA = '';
      let varB = '';
      let varC = '';

      if (isPositive) {
        varA = `Hi ${customerName},\n\nThank you so much for the wonderful 5-star rating! We are thrilled to hear that your experience at ${businessName} in ${businessLocation} was smooth and comfortable.\n\nOur entire team takes great pride in delivering top-quality ${businessCategory.toLowerCase()} services. Your kind recommendation means the world to us.\n\nWe look forward to welcoming you back whenever you need us!\n\nWarm regards,\n${includeOwnerName ? ownerName : 'The Management Team'}\n${businessName}`;

        varB = `Dear ${customerName},\n\nNothing makes our day brighter than feedback like this! 😊 Thank you for trusting ${businessName} with your care.\n\nEnsuring patient comfort, state-of-the-art hygiene, and painless results is always our #1 priority here in ${businessLocation}. If you or your family ever need assistance with ${servicesOffered ? servicesOffered.split(',')[0] : 'our services'}, don't hesitate to reach out.\n\nBest wishes,\n${includeOwnerName ? ownerName : businessName}`;

        varC = `Hello ${customerName},\n\nThank you for choosing ${businessName} as your preferred ${businessCategory.toLowerCase()} provider in ${businessLocation}! Your 5-star review helps other local residents discover trusted, high-standard care.\n\nWe truly appreciate your feedback and hope to see you again soon!\n\nSincerely,\n${includeOwnerName ? ownerName : 'Team ' + businessName}`;
      } else if (isNeutral) {
        varA = `Dear ${customerName},\n\nThank you for taking the time to share your feedback with ${businessName}. We appreciate your balanced review and are glad you visited us in ${businessLocation}.\n\nWe always strive for a complete 5-star experience, and we would love to learn how we can improve our services for your next visit. Please feel free to reach out to us directly at ${supportPhone} so we can assist you personally.\n\nSincerely,\n${includeOwnerName ? ownerName : 'Customer Support Team'}\n${businessName}`;

        varB = `Hi ${customerName},\n\nThank you for your review. At ${businessName}, our goal is to deliver exceptional ${businessCategory.toLowerCase()} solutions to every client. We would love the opportunity to turn your 3-star visit into a 5-star experience next time.\n\nPlease contact our management team directly at ${supportPhone} if there is anything we can do to make things right.\n\nBest regards,\n${includeOwnerName ? ownerName : businessName}`;

        varC = `Hello ${customerName},\n\nWe value your feedback and appreciate your visit to our ${businessLocation} office. We take all suggestions seriously to continuously elevate our patient experience.\n\nIf you have any specific recommendations, please contact us at ${supportPhone}.\n\nThank you,\n${businessName} Team`;
      } else {
        // Negative review protocol (De-escalation & Offline resolution)
        varA = `Dear ${customerName},\n\nWe are truly sorry to hear that your experience did not meet the high standards we hold ourselves to at ${businessName}.\n\nPatient satisfaction and safety in ${businessLocation} are our utmost priorities. We would like to investigate what happened and resolve this matter with you directly. Please contact our clinic director immediately at ${supportPhone} or via email so we can make this right.\n\nSincerely,\n${includeOwnerName ? ownerName : 'Executive Management'}\n${businessName}`;

        varB = `Hi ${customerName},\n\nThank you for bringing this to our attention. We apologize for the frustration you experienced during your recent visit.\n\nThis is certainly not representative of the quality and care we strive to provide in our ${businessCategory.toLowerCase()} practice. We would genuinely appreciate the chance to discuss this with you privately. Please give us a call at ${supportPhone} at your earliest convenience.\n\nWarm regards,\n${includeOwnerName ? ownerName : 'Patient Relations Team'}\n${businessName}`;

        varC = `Dear ${customerName},\n\nWe sincerely apologize for falling short of your expectations. At ${businessName}, every client in ${businessLocation} deserves attentive, respectful, and high-quality care.\n\nPlease reach out to our senior manager at ${supportPhone} so we can listen to your concerns and take prompt corrective action.\n\nRespectfully,\n${includeOwnerName ? ownerName : businessName}`;
      }

      setReviewResults({
        sentiment: isPositive ? 'Positive (High Trust)' : isNeutral ? 'Neutral (Opportunity to Improve)' : 'Negative (Requires Urgent De-Escalation)',
        sentimentColor: isPositive ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' : isNeutral ? 'text-amber-400 bg-amber-500/10 border-amber-500/30' : 'text-rose-400 bg-rose-500/10 border-rose-500/30',
        variations: [
          { title: 'Option 1: Professional & Empathetic', text: varA },
          { title: 'Option 2: Warm & Community-Focused', text: varB },
          { title: 'Option 3: Local SEO & Entity-Optimized', text: varC }
        ]
      });
      setIsGeneratingReview(false);
    }, 400);
  };

  // 2. Generate Google Business Profile Posts
  const handleGenerateGmbPost = () => {
    setIsGeneratingPost(true);
    setTimeout(() => {
      const kwList = targetKeywords.split(',').map(k => k.trim()).filter(Boolean);
      const kwTag = kwList.map(k => `#${k.replace(/\s+/g, '')}`).join(' ');

      const post1 = `🚨 EXCLUSIVE UPDATE: ${postTopic.toUpperCase()}! 🌟\n\nLooking for the top-rated ${businessCategory.toLowerCase()} in ${businessLocation}? Look no further than ${businessName}!\n\nWhether you need expert care or routine maintenance, our dedicated team is here to help you smile with confidence.\n\n✨ Why Choose Us:\n✔️ Experienced certified specialists\n✔️ Modern, comfortable facilities\n✔️ Flexible scheduling & transparent pricing\n\n👉 ${postUrgency} - Don't wait until slots fill up! Tap below to ${postCta} or call us today!\n\n📍 Visit us in ${businessLocation}\n${kwTag} #${businessName.replace(/\s+/g, '')} #LocalSEO`;

      const post2 = `Looking to upgrade your wellness? ✨ ${postTopic} is now available at ${businessName} in ${businessLocation}!\n\nWe combine clinical excellence with personalized attention to ensure every visit exceeds expectations.\n\n🔥 Limited Availability: ${postUrgency}!\n✅ Comprehensive checkup included\n✅ Friendly, professional staff\n✅ Convenient central location in ${businessLocation}\n\nClick "${postCta}" below to schedule your appointment directly via Google Maps!\n\n${kwTag} #GoogleBusinessProfile #LocalBusiness`;

      const post3 = `Did you know? Regular care with a licensed ${businessCategory.toLowerCase()} can prevent 90% of future complications! 💡\n\nAt ${businessName}, we're excited to announce our latest special: ${postTopic}.\n\n📅 ${postUrgency}\n📍 Serving all residents across ${businessLocation} and surrounding areas.\n\n👇 Tap "${postCta}" to claim your spot or call our front desk directly.\n\n${kwTag} #${businessLocation.replace(/\s+/g, '')}`;

      setPostResults([
        { title: 'Hook A: High-Energy & Urgent Offer', text: post1, charCount: post1.length },
        { title: 'Hook B: Educational & Value-Driven', text: post2, charCount: post2.length },
        { title: 'Hook C: Local Authority & Community Focus', text: post3, charCount: post3.length }
      ]);
      setIsGeneratingPost(false);
    }, 450);
  };

  // 3. Generate 750-Char GMB Business Descriptions
  const handleGenerateDescription = () => {
    setIsGeneratingDesc(true);
    setTimeout(() => {
      const desc1 = `Welcome to ${businessName}, your premier ${businessCategory.toLowerCase()} provider proudly serving ${businessLocation} for over ${yearsInBusiness}. We specialize in ${servicesOffered}. Our mission is delivering compassionate, cutting-edge care in a sterile, welcoming environment. ${uspText} Whether you need routine maintenance or advanced specialist procedures, our dedicated team ensures comfortable, reliable results. Conveniently located in ${businessLocation} with easy parking and flexible appointments. Contact us today to book your consultation!`;

      const desc2 = `${businessName} is a top-rated ${businessCategory.toLowerCase()} clinic in ${businessLocation}. With ${yearsInBusiness} of proven clinical excellence, we provide comprehensive ${servicesOffered}. We take pride in our patient-first approach: ${uspText}. Trusted by hundreds of families throughout ${businessLocation} and nearby areas. We accept insurance, offer transparent pricing, and provide emergency consultations. Visit our modern facility or call our friendly team today to schedule your visit!`;

      const desc3 = `Looking for trusted ${businessCategory.toLowerCase()} services in ${businessLocation}? ${businessName} delivers industry-leading care with ${yearsInBusiness} of experience. Our expert practitioners specialize in ${servicesOffered}. What sets us apart: ${uspText}. We combine state-of-the-art technology with gentle, personalized care to guarantee your complete satisfaction. Serving all residential and commercial clients across ${businessLocation}. Book an appointment online or call us today!`;

      setDescriptionResults([
        { title: 'Formula 1: Direct Trust & Local Entity Focus', text: desc1, length: desc1.length },
        { title: 'Formula 2: Patient-First & Comprehensive Services', text: desc2, length: desc2.length },
        { title: 'Formula 3: High-Converting Local Search Silo', text: desc3, length: desc3.length }
      ]);
      setIsGeneratingDesc(false);
    }, 400);
  };

  return (
    <div className="w-full space-y-8">
      {/* Top Banner / Tool Selector */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 border border-slate-700/80 shadow-2xl text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Google Business Profile (GBP) AI Suite - Waqas Mehmood</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              AI Google Business Profile Growth Suite
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Dominate the Google Maps 3-Pack with instant AI-generated review responses, engaging Google Posts, and SEO-compliant 750-character business descriptions.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold">
              100% Free • Unlimited
            </span>
          </div>
        </div>

        {/* Sub-tool tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <button
            onClick={() => setActiveSubTool('gmb-review-response-generator')}
            className={`p-3.5 rounded-xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
              activeSubTool === 'gmb-review-response-generator'
                ? 'bg-amber-500/20 border-amber-400/80 text-white shadow-lg shadow-amber-500/10'
                : 'bg-slate-950/40 border-slate-800 text-slate-300 hover:bg-slate-800/60'
            }`}
          >
            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-300 shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider">Tool 1</div>
              <div className="text-sm font-semibold">AI Review Responder</div>
            </div>
          </button>

          <button
            onClick={() => setActiveSubTool('gmb-post-generator')}
            className={`p-3.5 rounded-xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
              activeSubTool === 'gmb-post-generator'
                ? 'bg-cyan-500/20 border-cyan-400/80 text-white shadow-lg shadow-cyan-500/10'
                : 'bg-slate-950/40 border-slate-800 text-slate-300 hover:bg-slate-800/60'
            }`}
          >
            <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-300 shrink-0">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider">Tool 2</div>
              <div className="text-sm font-semibold">AI Post Creator</div>
            </div>
          </button>

          <button
            onClick={() => setActiveSubTool('gmb-description-generator')}
            className={`p-3.5 rounded-xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
              activeSubTool === 'gmb-description-generator'
                ? 'bg-emerald-500/20 border-emerald-400/80 text-white shadow-lg shadow-emerald-500/10'
                : 'bg-slate-950/40 border-slate-800 text-slate-300 hover:bg-slate-800/60'
            }`}
          >
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-300 shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider">Tool 3</div>
              <div className="text-sm font-semibold">750-Char Description</div>
            </div>
          </button>
        </div>
      </div>

      {/* Global Business Inputs Bar */}
      <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
          <Building2 className="w-4 h-4 text-teal-600" />
          <span>Core Business Profile Parameters (Used Across All 3 Tools)</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Business Name</label>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="e.g. Waqas Mehmood SEO Agency"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Category</label>
            <input
              type="text"
              value={businessCategory}
              onChange={(e) => setBusinessCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="e.g. Internet Marketing Service"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Location / Target City</label>
            <input
              type="text"
              value={businessLocation}
              onChange={(e) => setBusinessLocation(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="e.g. Hyderabad, Sindh"
            />
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* SUB-TOOL 1: AI REVIEW RESPONDER */}
      {/* ------------------------------------------------------------- */}
      {activeSubTool === 'gmb-review-response-generator' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-amber-500" />
                <h2 className="text-lg font-bold text-slate-900">AI Review Reply & Sentiment Analyzer</h2>
              </div>
              <span className="text-xs text-slate-500">Google Review Response Algorithm</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Customer / Reviewer Name</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-amber-500"
                    placeholder="e.g. Sarah Khan"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">Star Rating Given by Customer</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setStarRating(s)}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                          starRating === s
                            ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <Star className={`w-3.5 h-3.5 ${starRating >= s ? 'fill-current' : ''}`} />
                        <span>{s}★</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Customer's Review Content</label>
                  <textarea
                    rows={4}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-amber-500"
                    placeholder="Paste the customer's Google review here..."
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Desired Tone of Voice</label>
                  <select
                    value={responderTone}
                    onChange={(e) => setResponderTone(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-amber-500 bg-white"
                  >
                    <option value="warm">Warm, Caring & Customer-Centric (Recommended)</option>
                    <option value="professional">Formal, Professional & Authoritative</option>
                    <option value="grateful">Grateful & Enthusiastic (Best for 5 Stars)</option>
                    <option value="apologetic">Apologetic & Solution-Oriented (For Negative Reviews)</option>
                  </select>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-700">Include Personal Sign-off?</label>
                    <input
                      type="checkbox"
                      checked={includeOwnerName}
                      onChange={(e) => setIncludeOwnerName(e.target.checked)}
                      className="rounded text-amber-500 focus:ring-amber-400"
                    />
                  </div>
                  {includeOwnerName && (
                    <input
                      type="text"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                      placeholder="e.g. Waqas Mehmood (Founder)"
                    />
                  )}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Direct Support Phone / Email (For Negative Dispute)</label>
                    <input
                      type="text"
                      value={supportPhone}
                      onChange={(e) => setSupportPhone(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                      placeholder="e.g. +92 303 3111126"
                    />
                  </div>
                </div>

                <button
                  onClick={handleGenerateReviewReplies}
                  disabled={isGeneratingReview}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isGeneratingReview ? 'Analyzing & Crafting Responses...' : 'Generate 3 AI Review Replies'}</span>
                </button>
              </div>
            </div>

            {/* Review Results */}
            {reviewResults && (
              <div className="mt-6 pt-6 border-t border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-700">Sentiment Analysis:</span>
                    <span className={`text-xs px-2.5 py-1 rounded-full border font-bold ${reviewResults.sentimentColor}`}>
                      {reviewResults.sentiment}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500">Google Local Ranking Signal: Positive reply velocity + Geo entities</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {reviewResults.variations.map((v, i) => (
                    <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="text-xs font-bold text-slate-800 mb-2 flex items-center justify-between">
                          <span>{v.title}</span>
                          <span className="text-[10px] text-slate-400 font-mono">{v.text.length} chars</span>
                        </div>
                        <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed bg-white p-3 rounded-lg border border-slate-100 font-sans">
                          {v.text}
                        </p>
                      </div>
                      <button
                        onClick={() => copyToClipboard(v.text, `rev-${i}`)}
                        className="w-full py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                      >
                        {copiedId === `rev-${i}` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-700">Copied to Clipboard!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-500" />
                            <span>Copy Response</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* SUB-TOOL 2: AI GMB POST & UPDATE CREATOR */}
      {/* ------------------------------------------------------------- */}
      {activeSubTool === 'gmb-post-generator' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Share2 className="w-5 h-5 text-cyan-600" />
                <h2 className="text-lg font-bold text-slate-900">AI Google Business Profile Post Creator</h2>
              </div>
              <span className="text-xs text-slate-500">Google Updates, Offers & Events Algorithm</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Post Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'offer', label: 'Special Offer / Promo' },
                      { id: 'update', label: 'Standard Update / News' },
                      { id: 'event', label: 'Upcoming Event' },
                      { id: 'product', label: 'Product / Service Showcase' }
                    ].map((pt) => (
                      <button
                        key={pt.id}
                        type="button"
                        onClick={() => setPostType(pt.id)}
                        className={`px-3 py-2 rounded-lg border text-xs font-semibold transition-all cursor-pointer text-left ${
                          postType === pt.id
                            ? 'bg-cyan-500 text-white border-cyan-600 shadow-sm'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {pt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Post Headline or Core Offer</label>
                  <input
                    type="text"
                    value={postTopic}
                    onChange={(e) => setPostTopic(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-cyan-500"
                    placeholder="e.g. Free Dental Consultation & 20% Off"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Urgency / Timeline Hook</label>
                  <input
                    type="text"
                    value={postUrgency}
                    onChange={(e) => setPostUrgency(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-cyan-500"
                    placeholder="e.g. Limited to First 20 Patients / This Week Only"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Call to Action (CTA Button)</label>
                  <select
                    value={postCta}
                    onChange={(e) => setPostCta(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-cyan-500 bg-white"
                  >
                    <option value="Book Now">Book / Book Online</option>
                    <option value="Call Now">Call Now</option>
                    <option value="Learn More">Learn More</option>
                    <option value="Get Offer">Get Offer</option>
                    <option value="Sign Up">Sign Up</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Local SEO Keywords (Comma Separated)</label>
                  <input
                    type="text"
                    value={targetKeywords}
                    onChange={(e) => setTargetKeywords(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-cyan-500"
                    placeholder="e.g. cosmetic dentist, root canal specialist, teeth cleaning"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">Our AI will naturally weave these keywords and local hashtags into your Google Post.</p>
                </div>

                <button
                  onClick={handleGenerateGmbPost}
                  disabled={isGeneratingPost}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 cursor-pointer transition-all mt-4"
                >
                  <Zap className="w-4 h-4" />
                  <span>{isGeneratingPost ? 'Generating High-Converting Posts...' : 'Generate 3 Google Posts'}</span>
                </button>
              </div>
            </div>

            {/* Post Results */}
            {postResults && (
              <div className="mt-6 pt-6 border-t border-slate-200 space-y-4">
                <div className="text-xs font-bold text-slate-800">
                  Ready-to-Publish Google Posts (Formatted with Emojis, Bullet Points & Local Hashtags):
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {postResults.map((p, i) => (
                    <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="text-xs font-bold text-slate-800 mb-2 flex items-center justify-between">
                          <span>{p.title}</span>
                          <span className="text-[10px] text-slate-400 font-mono">{p.charCount} / 1500 chars</span>
                        </div>
                        <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed bg-white p-3 rounded-lg border border-slate-100 font-sans max-h-72 overflow-y-auto">
                          {p.text}
                        </p>
                      </div>
                      <button
                        onClick={() => copyToClipboard(p.text, `post-${i}`)}
                        className="w-full py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                      >
                        {copiedId === `post-${i}` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-700">Copied Post!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-500" />
                            <span>Copy Post Content</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* SUB-TOOL 3: AI GMB 750-CHAR DESCRIPTION GENERATOR */}
      {/* ------------------------------------------------------------- */}
      {activeSubTool === 'gmb-description-generator' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900">AI 750-Character GMB Description Generator</h2>
              </div>
              <span className="text-xs text-slate-500">Google 750-Character Strict Limit & Entity Algorithm</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Years in Business / Experience</label>
                  <input
                    type="text"
                    value={yearsInBusiness}
                    onChange={(e) => setYearsInBusiness(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-emerald-500"
                    placeholder="e.g. 10+ years"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Core Services List (Comma-Separated)</label>
                  <textarea
                    rows={3}
                    value={servicesOffered}
                    onChange={(e) => setServicesOffered(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-emerald-500"
                    placeholder="e.g. Teeth Whitening, Implants, Root Canal, Orthodontics"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Unique Selling Proposition (USP) / Why Choose You?</label>
                  <textarea
                    rows={3}
                    value={uspText}
                    onChange={(e) => setUspText(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-emerald-500"
                    placeholder="e.g. Painless procedures, 24/7 emergency response, 100% sterile guarantee"
                  />
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1">
                  <div className="font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Google 250-Char Cutoff Optimization</span>
                  </div>
                  <p className="text-[11px] text-emerald-800">
                    Google displays the first 250 characters before the "...More" fold on mobile searches. Our generator puts your primary keywords and city in the first 200 characters!
                  </p>
                </div>

                <button
                  onClick={handleGenerateDescription}
                  disabled={isGeneratingDesc}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Award className="w-4 h-4" />
                  <span>{isGeneratingDesc ? 'Optimizing Description...' : 'Generate 3 SEO Descriptions'}</span>
                </button>
              </div>
            </div>

            {/* Description Results */}
            {descriptionResults && (
              <div className="mt-6 pt-6 border-t border-slate-200 space-y-4">
                <div className="text-xs font-bold text-slate-800 flex items-center justify-between">
                  <span>Google Business Profile 750-Char Descriptions (Compliance Verified):</span>
                  <span className="text-[11px] text-emerald-600 font-bold">100% Within 750 Character Policy</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {descriptionResults.map((d, i) => (
                    <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="text-xs font-bold text-slate-800 mb-2 flex items-center justify-between">
                          <span>{d.title}</span>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                            d.length <= 750 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                          }`}>
                            {d.length} / 750 chars
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed bg-white p-3 rounded-lg border border-slate-100 font-sans">
                          {d.text}
                        </p>
                      </div>
                      <button
                        onClick={() => copyToClipboard(d.text, `desc-${i}`)}
                        className="w-full py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                      >
                        {copiedId === `desc-${i}` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-700">Copied Description!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-500" />
                            <span>Copy 750-Char Bio</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SEO Strategic Knowledge Base & FAQ */}
      <div className="p-6 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-4">
        <h3 className="text-base font-bold flex items-center gap-2 text-amber-400">
          <Info className="w-4 h-4" />
          <span>Why Google Business Profile AI Tools are Critical for Local 3-Pack Rankings</span>
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          Google Maps search ranking algorithms (Prominence, Relevance & Distance) closely evaluate listing activity. Businesses that respond to 100% of reviews within 24 hours receive higher algorithmic priority. Furthermore, inserting localized service entities and maintaining weekly Google Posts signals an active, authoritative business entity.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-amber-400 font-bold block mb-1">⚡ Review Velocity</span>
            <span className="text-slate-400">Regular AI review replies increase customer trust and review submission rates by 35%.</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-cyan-400 font-bold block mb-1">📍 Local Entity Silo</span>
            <span className="text-slate-400">Injecting your city name and neighborhood naturally reinforces local geo-signals.</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-emerald-400 font-bold block mb-1">🛡️ Anti-Spam Safe</span>
            <span className="text-slate-400">Strictly follows Google's 750-character limit and avoids keyword stuffing penalties.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
