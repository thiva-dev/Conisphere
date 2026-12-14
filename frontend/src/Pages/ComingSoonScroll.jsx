import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, ChevronsDown, Send, X, CheckCircle2,
  AlertCircle, User, Mail, Phone, MapPin, Sparkles
} from 'lucide-react';
import { submitEnquiry } from '../api';
import GoogleRecaptcha from '../Components/GoogleRecaptcha';
import Breadcrumbs from '../Components/Breadcrumbs';
import './ComingSoonScroll.css';

// Exact count of frame_0001.webp ... inside frontend/public/Coming-soon-frames/
const TOTAL_FRAMES = 226;
const getFrameUrl = (index) =>
  `/Coming-soon-frames/frame_${String(index + 1).padStart(4, '0')}.webp`;

const WHATSAPP_NUMBER = '971523764712';

const titleMap = {
  'nebosh-hsw': 'NEBOSH HSW',
  'osha-30-general': 'OSHA 30hrs General Industry',
  'osha-10-general': 'OSHA 10hrs General Industry',
  'osha-30-construction': 'OSHA 30hrs Construction Industry',
  'osha-10-construction': 'OSHA 10hrs Construction Industry',
  'iosh-managing-safely': 'IOSH Managing Safely',
  'highfield-l4-health-safety': 'Health and Safety in the Workplace',
  'highfield-l4-food-manufacturing': 'Food Safety Management for Manufacturing',
  'highfield-l4-haccp-catering': 'HACCP Management for Catering',
  'highfield-l4-food-catering': 'Managing Food Safety for Catering',
  'highfield-l3-iadt': 'Delivering Training – IADT',
  'highfield-l3-haccp-catering': 'HACCP for Catering',
  'highfield-l3-haccp-manufacturing': 'HACCP for Food Manufacturing',
  'highfield-l3-first-aid': 'First Aid at Work and Use of an AED',
  'highfield-l2-risk-assessment': 'Risk Assessment',
  'highfield-l2-fire-safety': 'Fire Safety',
  'highfield-l2-coshh': 'Control of Substances Hazardous to Health (COSHH)',
  'post-diploma': 'Post Diploma',
  'advanced-diploma': 'Advanced Diploma',
  'diploma-fire-industrial-safety': 'Diploma in Fire and Industrial Safety',
  'diploma-fire-safety': 'Diploma in Fire and Safety',
  'iso-9001-qms': 'ISO 9001:2015 QMS',
  'iso-14001-ems': 'ISO 14001:2015 EMS',
  'iso-45001-ohsms': 'ISO 45001:2018 OHSMS',
  'bcsp-asp': 'Associate Safety Professional (ASP)',
  'bcsp-csp': 'Certified Safety Professional (CSP)',
  about: 'About Cognisphere',
  blogs: 'Safety Blogs',
  contact: 'Contact Us',
};

function getReadableTopic(pathname) {
  const seg = pathname.split('/').filter(Boolean).pop() || 'HSE Course';
  const decoded = decodeURIComponent(seg);
  if (titleMap[decoded]) return titleMap[decoded];
  return decoded.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function extractApiError(error) {
  const data = error?.response?.data;
  if (!data) return 'Network error! Please check your connection.';
  if (typeof data === 'string') return data;
  if (Array.isArray(data.non_field_errors) && data.non_field_errors.length > 0) {
    return data.non_field_errors[0];
  }
  if (data.detail) return data.detail;
  const firstKey = Object.keys(data)[0];
  const firstVal = data[firstKey];
  return Array.isArray(firstVal) ? `${firstKey}: ${firstVal[0]}` : String(firstVal);
}

export default function ComingSoonScroll() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const topicTitle = getReadableTopic(pathname);

  const trackRef = useRef(null);
  const canvasRef = useRef(null);
  const framesRef = useRef([]);
  const currentFrameRef = useRef(0);

  const [hasScrolled, setHasScrolled] = useState(false);
  const [atScrollEnd, setAtScrollEnd] = useState(false);

  const [showEnquiry, setShowEnquiry] = useState(false);
  const [form, setForm] = useState({ full_name: '', email: '', whatsapp_number: '', city: '' });
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaReset, setCaptchaReset] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');

  const drawFrame = (frameIndex) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let img = framesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let i = frameIndex - 1; i >= 0; i--) {
        const candidate = framesRef.current[i];
        if (candidate && candidate.complete && candidate.naturalWidth > 0) {
          img = candidate;
          break;
        }
      }
    }

    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (canvas.width !== cw * dpr || canvas.height !== ch * dpr) {
      canvas.width = cw * dpr;
      canvas.height = ch * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#f8f7fc';
    ctx.fillRect(0, 0, cw, ch);

    if (img && img.complete && img.naturalWidth > 0) {
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      ctx.drawImage(img, (cw - drawW) / 2, (ch - drawH) / 2, drawW, drawH);
    }
    ctx.restore();
  };

  // Preload All Frames
  useEffect(() => {
    let cancelled = false;
    framesRef.current = new Array(TOTAL_FRAMES);

    const loadSingle = (idx) => {
      const img = new Image();
      img.src = getFrameUrl(idx);
      img.onload = () => {
        if (!cancelled && idx === currentFrameRef.current) {
          drawFrame(idx);
        }
      };
      framesRef.current[idx] = img;
    };

    loadSingle(0);
    for (let i = 1; i < TOTAL_FRAMES; i++) {
      loadSingle(i);
    }

    const onResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener('resize', onResize);
    return () => {
      cancelled = true;
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Scroll Sync + Blinking Prompt Grace Timer (Always Visible on Open!)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setHasScrolled(false);
    setAtScrollEnd(false);
    currentFrameRef.current = 0;
    drawFrame(0);

    let rafId = null;
    let ready = false;
    const readyTimer = setTimeout(() => { ready = true; }, 350);

    const handleScroll = () => {
      if (ready && window.scrollY > 30) {
        setHasScrolled(true);
      }

      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolledInside = Math.min(Math.max(-rect.top, 0), totalScrollable);
      const progress = scrolledInside / totalScrollable;

      setAtScrollEnd(progress >= 0.85);

      const targetFrame = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(progress * (TOTAL_FRAMES - 1)))
      );

      if (targetFrame !== currentFrameRef.current) {
        currentFrameRef.current = targetFrame;
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => drawFrame(targetFrame));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(readyTimer);
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = showEnquiry ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showEnquiry]);

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!captchaToken) {
      setSubmitError('Please complete the "I\'m not a robot" verification.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitEnquiry({
        ...form,
        preferred_course: topicTitle,
        source: 'coming_soon_page',
        notes: `Enquired from Coming Soon page: ${pathname}`,
        recaptcha_token: captchaToken,
      });

      setSubmitSuccess(res.data?.message || 'Enquiry submitted successfully!');
      setForm({ full_name: '', email: '', whatsapp_number: '', city: '' });
      setCaptchaReset((p) => p + 1);
    } catch (err) {
      setSubmitError(extractApiError(err));
      setCaptchaReset((p) => p + 1);
    } finally {
      setSubmitting(false);
    }
  };

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Cognisphere MC, I would like to enquire about ${topicTitle}.`
  )}`;

  return (
    <div ref={trackRef} className="relative w-full h-[190vh] sm:h-[210vh] bg-[#f8f7fc]">
      <div className="sticky top-16 lg:top-20 h-[calc(100dvh-64px)] lg:h-[calc(100dvh-80px)] w-full overflow-hidden">

        {/* Top-Left Sharp Frosted Breadcrumbs Pill */}
        <div className="absolute top-4 left-0 right-0 z-20 pointer-events-none">
          <div className="w-[90%] max-w-[1400px] mx-auto">
            <div className="pointer-events-auto inline-flex px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#e3dbf3] shadow-sm">
              <Breadcrumbs variant="light" />
            </div>
          </div>
        </div>

        {/* Video Frame Canvas */}
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* END OF SCROLL: 3 DYNAMIC BUTTONS */}
        {atScrollEnd && (
          <div className="scroll-end-panel absolute inset-x-0 bottom-0 z-30 px-4 pt-12 pb-20 sm:pb-10 flex flex-col items-center text-center gap-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold uppercase tracking-widest text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              Page Launching Soon
            </span>

            <h1 className="text-xl sm:text-3xl font-bold text-white max-w-2xl">
              {topicTitle}
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xs sm:text-sm font-bold backdrop-blur-md transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSubmitError('');
                  setSubmitSuccess('');
                  setShowEnquiry(true);
                }}
                className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-6 py-3 rounded-xl text-xs sm:text-sm font-bold gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Enquiry about to {topicTitle}</span>
              </button>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25d366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold shadow-lg transition-colors"
              >
                <svg viewBox="0 0 32 32" className="w-4 h-4 sm:w-5 sm:h-5 fill-white shrink-0" aria-hidden="true">
                  <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 29l6.78-1.78a12.75 12.75 0 0 0 6.13 1.56h.01c7.06 0 12.79-5.73 12.79-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2zm7.46 18.17c-.31.88-1.82 1.68-2.52 1.78-.65.1-1.47.14-2.37-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.48-6.47-5.73-.19-.26-1.55-2.06-1.55-3.93 0-1.87.98-2.79 1.33-3.17.35-.38.76-.48 1.01-.48.25 0 .51 0 .73.01.24.01.55-.09.86.66.31.76 1.07 2.62 1.17 2.81.09.19.16.41.03.67-.13.26-.19.42-.38.64-.19.22-.4.5-.57.67-.19.19-.39.4-.17.78.22.38.98 1.62 2.11 2.62 1.45 1.29 2.67 1.69 3.05 1.88.38.19.6.16.82-.1.22-.25.95-1.11 1.2-1.49.26-.38.51-.32.86-.19.35.13 2.24 1.06 2.62 1.25.38.19.64.28.73.44.1.16.1.91-.21 1.79z" />
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* BLINKING SCROLL PROMPT (Outside overflow-hidden -> Always Visible Until User Scrolls!) */}
      {!hasScrolled && (
        <div className="scroll-hint-blink fixed bottom-6 left-1/2 z-[48] px-5 py-2.5 rounded-full flex items-center gap-2 text-white text-xs sm:text-sm font-bold pointer-events-none whitespace-nowrap">
          <ChevronsDown className="w-4 h-4 text-amber-300 animate-bounce" />
          <span>Scroll down to explore</span>
        </div>
      )}

      {/* DYNAMIC ENQUIRY POPUP MODAL */}
      {showEnquiry && (
        <div
          onClick={() => setShowEnquiry(false)}
          className="fixed inset-0 z-50 bg-[#0d0826]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-[#dfd6f2] relative max-h-[92vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setShowEnquiry(false)}
              aria-label="Close Modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#f8f7fc] hover:bg-[#a62675] text-[#211859] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {submitSuccess ? (
              <div className="text-center py-8">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-[#211859]">Enquiry Submitted!</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-2">{submitSuccess}</p>
                <button
                  type="button"
                  onClick={() => setShowEnquiry(false)}
                  className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden mt-6 px-7 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-3.5">
                <div className="pr-8">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#f3effa] text-[#a62675] text-[10.5px] font-bold uppercase tracking-wider">
                    Cognisphere Admissions
                  </span>
                  <h3 className="text-xl font-bold text-[#211859] mt-1">
                    Enquire: {topicTitle}
                  </h3>
                </div>

                {submitError && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="relative">
                  <User className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input type="text" required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Enter Your Full Name" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-sm focus:outline-none focus:border-[#a62675]" />
                </div>

                <div className="relative">
                  <Mail className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email Address" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-sm focus:outline-none focus:border-[#a62675]" />
                </div>

                <div className="relative">
                  <Phone className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input type="tel" required value={form.whatsapp_number} onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })} placeholder="WhatsApp Number (+971 / +91...)" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-sm focus:outline-none focus:border-[#a62675]" />
                </div>

                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input type="text" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Enter Your City" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-sm focus:outline-none focus:border-[#a62675]" />
                </div>

                <GoogleRecaptcha onTokenChange={setCaptchaToken} resetTrigger={captchaReset} />

                <button
                  type="submit"
                  disabled={submitting}
                  className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden w-full py-3 rounded-xl text-sm font-semibold gap-2 cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}