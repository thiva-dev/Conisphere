import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  User, Mail, Phone, BookOpen, MapPin, Send, CheckCircle2,
  X, Image as ImageIcon, AlertCircle, Sparkles, Calendar, Clock, ArrowRight
} from 'lucide-react';
import { fetchUpcomingBatches, fetchPublicOffer, submitEnquiry } from '../api';
import GoogleRecaptcha from './GoogleRecaptcha';
import './RegisterSection.css';

// Circular Portrait Image Slot (Unga round photo path inga podunga, e.g. '/Pictures/contactus.webp')
const supportHeroImg = '/Pictures/contactus.webp';

const courseOptions = [
  'NEBOSH IGC (International General Certificate)',
  'NEBOSH HSW (Health & Safety at Work)',
  'NEBOSH IDIP (International Diploma)',
  'IOSH Managing Safely',
  'OSHA 30-Hour Construction / General',
  'BCSP (ASP / CSP)',
  'Highfield International Level 3',
  'ISO 45001 Lead Auditor',
];

const emptyForm = {
  full_name: '',
  email: '',
  whatsapp_number: '',
  preferred_course: '',
  batch: '',
  city: '',
};

function extractApiError(error) {
  const data = error?.response?.data;
  if (!data) return 'Network error! Please check if the backend server is running.';
  if (typeof data === 'string') return data;
  if (Array.isArray(data.non_field_errors) && data.non_field_errors.length > 0) {
    return data.non_field_errors[0];
  }
  if (data.detail) return data.detail;
  const firstKey = Object.keys(data)[0];
  const firstVal = data[firstKey];
  return Array.isArray(firstVal) ? firstVal[0] : String(firstVal);
}

function getMatchingBatches(selectedCourse, allBatches) {
  if (!selectedCourse || !selectedCourse.toLowerCase().includes('nebosh')) return [];
  const lower = selectedCourse.toLowerCase();
  if (lower.includes('igc')) return allBatches.filter((b) => b.course_name === 'NEBOSH IGC');
  if (lower.includes('hsw')) return allBatches.filter((b) => b.course_name === 'NEBOSH HSW');
  return allBatches;
}

function calculateCountdown(startIso, endIso) {
  const now = Date.now();
  const start = new Date(startIso).getTime();
  const end = new Date(endIso).getTime();

  if (Number.isNaN(start) || Number.isNaN(end) || now < start || now >= end) {
    return null;
  }

  const diffSec = Math.floor((end - now) / 1000);
  const days = Math.floor(diffSec / 86400);
  const hours = Math.floor((diffSec % 86400) / 3600);
  const mins = Math.floor((diffSec % 3600) / 60);
  const secs = diffSec % 60;

  return { days, hours, mins, secs };
}

/* =========================================================
   MINI HSE SAFETY PROP SVGs (Waving Behind Circular Portrait)
   ========================================================= */
const SafetyHelmetSvg = () => (
  <svg viewBox="0 0 48 48" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
    <path d="M8 28c0-9.5 7.2-17 16-17s16 7.5 16 17H8z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
    <path d="M21 11h6v13h-6z" fill="#FEF08A" opacity="0.85" />
    <rect x="4" y="27" width="40" height="5" rx="2.5" fill="#EAB308" stroke="#A16207" strokeWidth="1.8" />
  </svg>
);

const SafetyVestSvg = () => (
  <svg viewBox="0 0 48 48" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
    <path d="M14 8l5 6h10l5-6 6 4-3 10v18H11V22L8 12l6-4z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" strokeLinejoin="round" />
    <rect x="11" y="25" width="26" height="3.5" fill="#E2E8F0" />
    <rect x="11" y="32" width="26" height="3.5" fill="#E2E8F0" />
    <path d="M24 14v26" stroke="#CA8A04" strokeWidth="1.6" />
  </svg>
);

const SafetyConeSvg = () => (
  <svg viewBox="0 0 48 48" className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true">
    <path d="M19 9h10l7 27H12l7-27z" fill="#F97316" stroke="#C2410C" strokeWidth="2" strokeLinejoin="round" />
    <path d="M16.5 19h15l1.2 4.5H15.3l1.2-4.5z" fill="#FFFFFF" />
    <path d="M14.2 27.5h19.6l1 4H13.2l1-4z" fill="#FFFFFF" />
    <rect x="7" y="36" width="34" height="4.5" rx="2" fill="#EA580C" />
  </svg>
);

const SafetyGogglesSvg = () => (
  <svg viewBox="0 0 48 48" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
    <path d="M6 19c0-2.5 2-4.5 4.5-4.5h27c2.5 0 4.5 2 4.5 4.5v8c0 3.5-2.8 6-6.2 6h-5.3c-2.2 0-4-1.5-4.7-3.5-.6-1.5-2.9-1.5-3.6 0-.7 2-2.5 3.5-4.7 3.5h-5.3C8.8 33 6 30.5 6 27v-8z" fill="#E0F2FE" stroke="#211859" strokeWidth="2.2" />
    <path d="M11 20l4-2M31 20l4-2" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const SafetyShieldSvg = () => (
  <svg viewBox="0 0 48 48" className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true">
    <path d="M24 6l14 5.5V23c0 9.5-6 16.5-14 19-8-2.5-14-9.5-14-19V11.5L24 6z" fill="#211859" stroke="#A62675" strokeWidth="2" />
    <path d="M17.5 24.5l4.5 4.5 9-9.5" fill="none" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function RegisterSection() {
  const location = useLocation();
  const [batches, setBatches] = useState([]);

  // Dynamic Offer Banner & Live Countdown States (UNTOUCHED)
  const [activeOffer, setActiveOffer] = useState(null);
  const [countdown, setCountdown] = useState(null);

  // "Get in Touch" Popup Register Form States
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [pageForm, setPageForm] = useState(emptyForm);
  const [pageToken, setPageToken] = useState('');
  const [pageReset, setPageReset] = useState(0);
  const [pageLoading, setPageLoading] = useState(false);
  const [pageError, setPageError] = useState('');
  const [pageSuccess, setPageSuccess] = useState('');

  // Auto-Open Offer Popup Form States (UNTOUCHED)
  const [popupForm, setPopupForm] = useState(emptyForm);
  const [popupToken, setPopupToken] = useState('');
  const [popupReset, setPopupReset] = useState(0);
  const [popupLoading, setPopupLoading] = useState(false);
  const [popupError, setPopupError] = useState('');
  const [popupSuccess, setPopupSuccess] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  // 1. Load Live Batches + Live Offer Banner (UNTOUCHED)
  useEffect(() => {
    fetchUpcomingBatches()
      .then((res) => setBatches(res.data || []))
      .catch(() => {});

    fetchPublicOffer()
      .then((res) => {
        if (res.data?.active && res.data?.offer) {
          setActiveOffer(res.data.offer);
        }
      })
      .catch(() => {});
  }, []);

  // 2. Real-Time 1-Second Countdown Tick (UNTOUCHED)
  useEffect(() => {
    if (!activeOffer) {
      setCountdown(null);
      return;
    }

    const updateTimer = () => {
      const remaining = calculateCountdown(activeOffer.start_at, activeOffer.end_at);
      setCountdown(remaining);
      if (!remaining) {
        setActiveOffer(null);
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [activeOffer]);

  // 3. Navigation Pre-Select Logic (Opens Get in Touch Form Modal)
  useEffect(() => {
    const navState = location.state;
    if (navState?.scrollToRegister) {
      setShowPopup(false);
      const matchedCourse =
        courseOptions.find((c) =>
          c.toLowerCase().startsWith((navState.preselectCourse || '').toLowerCase())
        ) || navState.preselectCourse || '';

      setPageForm((prev) => ({
        ...prev,
        preferred_course: matchedCourse,
        batch: navState.preselectBatchId ? String(navState.preselectBatchId) : '',
      }));
      setShowRegisterModal(true);

      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  // 4. Existing Mobile-Popup & Hero Trigger Listeners (100% UNTOUCHED!)
  useEffect(() => {
    let offerTimer;
    const handleAfterMobilePopup = () => {
      clearTimeout(offerTimer);
      offerTimer = setTimeout(() => {
        setShowPopup(true);
      }, 6000);
    };

    const handleDirectOpen = () => {
      clearTimeout(offerTimer);
      setShowPopup(true);
    };

    window.addEventListener('mobile-popup-finished', handleAfterMobilePopup);
    window.addEventListener('open-register-popup', handleDirectOpen);
    return () => {
      clearTimeout(offerTimer);
      window.removeEventListener('mobile-popup-finished', handleAfterMobilePopup);
      window.removeEventListener('open-register-popup', handleDirectOpen);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = showPopup || showRegisterModal ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showPopup, showRegisterModal]);

  const handleCourseChange = (isPopup, value) => {
    const updater = isPopup ? setPopupForm : setPageForm;
    updater((prev) => ({ ...prev, preferred_course: value, batch: '' }));
  };

  const handleFormSubmit = async (e, type) => {
    e.preventDefault();
    const isPopup = type === 'offer_popup';

    const currentForm = isPopup ? popupForm : pageForm;
    const currentToken = isPopup ? popupToken : pageToken;
    const setError = isPopup ? setPopupError : setPageError;
    const setSuccess = isPopup ? setPopupSuccess : setPageSuccess;
    const setLoading = isPopup ? setPopupLoading : setPageLoading;
    const resetForm = isPopup ? setPopupForm : setPageForm;
    const bumpReset = isPopup ? setPopupReset : setPageReset;

    setError('');
    if (!currentToken) {
      setError('Please complete the "I\'m not a robot" verification.');
      return;
    }

    setLoading(true);
    try {
      const response = await submitEnquiry({
        ...currentForm,
        batch: currentForm.batch ? Number(currentForm.batch) : null,
        source: type,
        recaptcha_token: currentToken,
      });

      setSuccess(response.data?.message || 'Registration successful!');
      resetForm(emptyForm);
      bumpReset((prev) => prev + 1);
    } catch (err) {
      setError(extractApiError(err));
      bumpReset((prev) => prev + 1);
    } finally {
      setLoading(false);
    }
  };

  const pageMatchingBatches = getMatchingBatches(pageForm.preferred_course, batches);
  const popupMatchingBatches = getMatchingBatches(popupForm.preferred_course, batches);
  const hasLiveOffer = Boolean(activeOffer && activeOffer.banner_image && countdown);

  const formattedEndDate = activeOffer
    ? new Date(activeOffer.end_at).toLocaleString('en-IN', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
    : '';

  return (
    <>
      {/* =====================================================================
          PART 1 (90% UNIFORM WIDTH): "WE'RE HERE TO HELP" + FLOATING SAFETY WAVE
         ===================================================================== */}
      <section id="register" className="support-hero-stage w-full py-14 sm:py-20 border-t border-[#ece7f6] overflow-hidden">
        <div className="w-[90%] max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* LEFT COLUMN: Support Heading + Get in Touch (Opens Register Form Popup) + Exam Hub */}
          <div className="lg:col-span-6 space-y-5">
            <div className="support-accent-line" />

            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#a62675]">
              SUPPORT
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#211859] tracking-tight leading-tight">
              We&rsquo;re Here to Help
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
              Need guidance? Reach out to our admissions &amp; academic desk for NEBOSH, IOSH,
              OSHA course details, upcoming online batch schedules, exam registration, and career
              guidance.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  setPageError('');
                  setPageSuccess('');
                  setShowRegisterModal(true);
                }}
                className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold gap-2 cursor-pointer"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/courses/nebosh-igc"
                className="support-secondary-btn inline-flex items-center justify-center px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold"
              >
                Upcoming Batches
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Circular Portrait + Blurry Brand Glow + Waving Safety Icons Behind */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-[300px] h-[300px] sm:w-[390px] sm:h-[390px] lg:w-[430px] lg:h-[430px] flex items-center justify-center">

              {/* 1. Blurry Cognisphere Brand Glow Behind Circle */}
              <div
                aria-hidden="true"
                className="support-blur-glow absolute inset-4 rounded-full pointer-events-none z-0"
              />

              {/* 2. Tilted Brand Geometric Accent Bar + Gold Circle */}
              <div
                aria-hidden="true"
                className="absolute top-3 left-3 sm:left-5 w-10 sm:w-12 h-28 sm:h-36 -rotate-[26deg] rounded-2xl bg-gradient-to-b from-[#a62675] to-[#211859] opacity-85 shadow-lg z-0"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-4 right-4 sm:right-6 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#fcd34d] to-[#f59e0b] opacity-90 shadow-lg z-0"
              />

              {/* 3. FLOATING SAFETY PROPS BEHIND THE CIRCLE (Smooth Wave Animation!) */}
              <div
                aria-hidden="true"
                className="safety-wave-card safety-wave-1 absolute top-2 right-6 sm:right-10 p-2.5 rounded-2xl z-0"
                title="Safety Helmet"
              >
                <SafetyHelmetSvg />
              </div>

              <div
                aria-hidden="true"
                className="safety-wave-card safety-wave-2 absolute bottom-8 left-1 sm:left-2 p-2.5 rounded-2xl z-0"
                title="High-Vis Safety Jacket"
              >
                <SafetyVestSvg />
              </div>

              <div
                aria-hidden="true"
                className="safety-wave-card safety-wave-3 absolute top-1/2 -translate-y-1/2 right-0 sm:-right-1 p-2 rounded-2xl z-0"
                title="Safety Goggles"
              >
                <SafetyGogglesSvg />
              </div>

              <div
                aria-hidden="true"
                className="safety-wave-card safety-wave-4 absolute top-1/3 left-0 sm:-left-2 p-2 rounded-2xl z-0"
                title="Safety Cone"
              >
                <SafetyConeSvg />
              </div>

              <div
                aria-hidden="true"
                className="safety-wave-card safety-wave-5 absolute bottom-2 left-1/3 p-2 rounded-2xl z-0"
                title="Safety Shield"
              >
                <SafetyShieldSvg />
              </div>

              {/* 4. FOREGROUND CIRCULAR PORTRAIT FRAME (z-10 sits cleanly in front!) */}
              <div className="support-circle-frame relative z-10 w-[220px] h-[220px] sm:w-[295px] sm:h-[295px] lg:w-[330px] lg:h-[330px] rounded-full overflow-hidden flex items-center justify-center">
                {supportHeroImg ? (
                  <img
                    src={supportHeroImg}
                    alt="Cognisphere HSE Support Advisor"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-b from-[#f8f7fc] to-[#ede7f8] flex flex-col items-center justify-center text-center p-6">
                    <ImageIcon className="w-11 h-11 text-[#a62675]/75 mb-2" />
                    <p className="text-xs sm:text-sm font-bold text-[#211859]">Support Portrait Slot</p>
                    <span className="text-[11px] text-slate-500 mt-1">
                      Add round photo in <code className="text-[#a62675]">supportHeroImg</code>
                    </span>
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* =====================================================================
          "GET IN TOUCH" POPUP MODAL (EXACT RIGHT-SIDE REGISTER FORM!)
         ===================================================================== */}
      {showRegisterModal && (
        <div
          onClick={() => setShowRegisterModal(false)}
          className="popup-backdrop fixed inset-0 z-50 bg-[#0d0826]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="popup-modal-shell bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 border border-[#dfd6f2] relative max-h-[92vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setShowRegisterModal(false)}
              aria-label="Close Registration Form"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#f8f7fc] hover:bg-[#a62675] text-[#211859] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {pageSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-xl font-bold text-[#211859]">Registration Successful!</h3>
                <p className="text-sm text-slate-500 mt-2 max-w-sm mx-auto">{pageSuccess}</p>
                <button
                  type="button"
                  onClick={() => { setPageSuccess(''); setShowRegisterModal(false); }}
                  className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden mt-6 px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => handleFormSubmit(e, 'home_page')} className="space-y-3">
                <div className="pr-8 mb-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#a62675]">
                    Start Your Safety Career
                  </span>
                  <h3 className="text-xl font-bold text-[#211859]">Register Now</h3>
                </div>

                {pageError && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{pageError}</span>
                  </div>
                )}

                <div className="relative">
                  <User className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={pageForm.full_name}
                    onChange={(e) => setPageForm({ ...pageForm, full_name: e.target.value })}
                    placeholder="Enter Your Full Name"
                    className="reg-input w-full pl-10 pr-4 py-2.5 rounded-xl text-sm"
                  />
                </div>

                <div className="relative">
                  <Mail className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={pageForm.email}
                    onChange={(e) => setPageForm({ ...pageForm, email: e.target.value })}
                    placeholder="Email Address"
                    className="reg-input w-full pl-10 pr-4 py-2.5 rounded-xl text-sm"
                  />
                </div>

                <div className="relative">
                  <Phone className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={pageForm.whatsapp_number}
                    onChange={(e) => setPageForm({ ...pageForm, whatsapp_number: e.target.value })}
                    placeholder="WhatsApp Number (e.g. +91 9043133663)"
                    className="reg-input w-full pl-10 pr-4 py-2.5 rounded-xl text-sm"
                  />
                </div>

                <div className="relative">
                  <BookOpen className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <select
                    required
                    value={pageForm.preferred_course}
                    onChange={(e) => handleCourseChange(false, e.target.value)}
                    className="reg-input w-full pl-10 pr-4 py-2.5 rounded-xl text-sm cursor-pointer"
                  >
                    <option value="">Select Your Preferred Course</option>
                    {courseOptions.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {pageMatchingBatches.length > 0 && (
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      required
                      value={pageForm.batch}
                      onChange={(e) => setPageForm({ ...pageForm, batch: e.target.value })}
                      className="reg-input w-full pl-10 pr-4 py-2.5 rounded-xl text-sm cursor-pointer border-[#a62675]/50 bg-[#f8f7fc]"
                    >
                      <option value="">Select Upcoming NEBOSH Batch *</option>
                      {pageMatchingBatches.map((b) => (
                        <option key={b.id} value={b.id} disabled={!b.is_flexible && b.seats_left === 0}>
                          {b.course_name} • {b.schedule_days} ({b.date_range}) — {b.is_flexible ? 'Easy to Book' : `${b.seats_left}/${b.total_seats} Seats`}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={pageForm.city}
                    onChange={(e) => setPageForm({ ...pageForm, city: e.target.value })}
                    placeholder="Enter Your City"
                    className="reg-input w-full pl-10 pr-4 py-2.5 rounded-xl text-sm"
                  />
                </div>

                <GoogleRecaptcha onTokenChange={setPageToken} resetTrigger={pageReset} />

                <button
                  type="submit"
                  disabled={pageLoading}
                  className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden w-full py-3 rounded-xl text-sm font-semibold gap-2 cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{pageLoading ? 'Submitting...' : 'Register Now'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          PART 2: AUTO-OPEN POPUP MODAL WITH LIVE ADMIN OFFER BANNER + COUNTDOWN
          (100% UNTOUCHED — ZERO CHANGES!)
         ===================================================================== */}
      {showPopup && (
        <div
          onClick={() => setShowPopup(false)}
          className="popup-backdrop fixed inset-0 z-50 bg-[#0d0826]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`popup-modal-shell bg-white rounded-2xl w-full max-h-[92vh] overflow-y-auto md:overflow-visible flex flex-col md:flex-row relative transition-all duration-300 ${
              hasLiveOffer ? 'max-w-[870px]' : 'max-w-[540px]'
            }`}
          >
            <button
              type="button"
              onClick={() => setShowPopup(false)}
              aria-label="Close Popup"
              className="absolute top-3 right-3 md:-top-3.5 md:-right-3.5 z-30 w-9 h-9 rounded-full bg-white text-[#211859] hover:bg-[#a62675] hover:text-white shadow-xl border border-[#e4dcf3] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>

            {hasLiveOffer && (
              <div className="popup-dark-banner w-full md:w-[335px] shrink-0 md:rounded-l-2xl p-2.5 flex flex-col justify-between gap-2.5 text-white">
                <div className="offer-banner-frame rounded-xl overflow-hidden bg-white flex items-center justify-center">
                  <img
                    src={activeOffer.banner_image}
                    alt={activeOffer.title || 'Special Offer'}
                    className="w-full h-auto max-h-[405px] object-contain block mx-auto"
                  />
                </div>

                <div className="offer-countdown-strip rounded-xl p-3 text-center space-y-2 shrink-0">
                  <span className="offer-pulse-tag inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    <Clock className="w-3 h-3 animate-pulse" />
                    <span>{activeOffer.title || 'Offer Ends In'}</span>
                  </span>

                  <div className="grid grid-cols-4 gap-1.5">
                    {[
                      { val: countdown.days, label: 'Days' },
                      { val: countdown.hours, label: 'Hours' },
                      { val: countdown.mins, label: 'Mins' },
                      { val: countdown.secs, label: 'Secs' },
                    ].map((unit) => (
                      <div key={unit.label} className="offer-time-box rounded-lg py-1.5 px-1">
                        <span className="block text-base font-extrabold tabular-nums text-white leading-none">
                          {String(unit.val).padStart(2, '0')}
                        </span>
                        <span className="block text-[9px] font-bold uppercase tracking-wider text-amber-300 mt-1">
                          {unit.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[11px] text-purple-200">
                    Offer Ends: <strong className="text-white">{formattedEndDate}</strong>
                  </p>
                </div>
              </div>
            )}

            <div className={`flex-1 p-5 sm:p-8 bg-white flex flex-col justify-center ${hasLiveOffer ? 'md:rounded-r-2xl' : 'rounded-2xl'}`}>
              {popupSuccess ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto mb-3" />
                  <h4 className="text-xl font-bold text-[#211859]">Thank You for Registering!</h4>
                  <p className="text-xs sm:text-sm text-slate-500 mt-2">{popupSuccess}</p>
                  <button
                    type="button"
                    onClick={() => { setPopupSuccess(''); setShowPopup(false); }}
                    className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden mt-6 px-7 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                  >
                    Back to Home
                  </button>
                </div>
              ) : (
                <form onSubmit={(e) => handleFormSubmit(e, 'offer_popup')} className="space-y-3.5">
                  <div className="pr-8">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#a62675]">
                      <Sparkles className="w-3.5 h-3.5" /> NEBOSH Gold Partner Admissions
                    </span>
                    <h3 className="text-xl font-bold text-[#211859] mt-0.5">
                      Claim Your Live Online Seat
                    </h3>
                  </div>

                  {popupError && (
                    <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{popupError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#211859] mb-1">
                        <span className="text-[#a62675]">*</span> FULL NAME
                      </label>
                      <input
                        type="text"
                        required
                        value={popupForm.full_name}
                        onChange={(e) => setPopupForm({ ...popupForm, full_name: e.target.value })}
                        placeholder="Enter Your Full Name"
                        className="reg-input w-full px-3.5 py-2.5 rounded-lg text-xs sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#211859] mb-1">
                        <span className="text-[#a62675]">*</span> EMAIL ADDRESS
                      </label>
                      <input
                        type="email"
                        required
                        value={popupForm.email}
                        onChange={(e) => setPopupForm({ ...popupForm, email: e.target.value })}
                        placeholder="you@email.com"
                        className="reg-input w-full px-3.5 py-2.5 rounded-lg text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#211859] mb-1">
                        <span className="text-[#a62675]">*</span> WHATSAPP NUMBER
                      </label>
                      <input
                        type="tel"
                        required
                        value={popupForm.whatsapp_number}
                        onChange={(e) => setPopupForm({ ...popupForm, whatsapp_number: e.target.value })}
                        placeholder="+91 9043133663"
                        className="reg-input w-full px-3.5 py-2.5 rounded-lg text-xs sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#211859] mb-1">
                        <span className="text-[#a62675]">*</span> YOUR CITY
                      </label>
                      <input
                        type="text"
                        required
                        value={popupForm.city}
                        onChange={(e) => setPopupForm({ ...popupForm, city: e.target.value })}
                        placeholder="Chennai, Dubai, Kochi..."
                        className="reg-input w-full px-3.5 py-2.5 rounded-lg text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#211859] mb-1">
                      <span className="text-[#a62675]">*</span> PREFERRED COURSE
                    </label>
                    <select
                      required
                      value={popupForm.preferred_course}
                      onChange={(e) => handleCourseChange(true, e.target.value)}
                      className="reg-input w-full px-3.5 py-2.5 rounded-lg text-xs sm:text-sm cursor-pointer"
                    >
                      <option value="">Select Your Preferred Course</option>
                      {courseOptions.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  {popupMatchingBatches.length > 0 && (
                    <div>
                      <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#211859] mb-1">
                        <span className="text-[#a62675]">*</span> SELECT UPCOMING BATCH
                      </label>
                      <select
                        required
                        value={popupForm.batch}
                        onChange={(e) => setPopupForm({ ...popupForm, batch: e.target.value })}
                        className="reg-input w-full px-3.5 py-2.5 rounded-lg text-xs sm:text-sm cursor-pointer border-[#a62675]/50 bg-[#f8f7fc]"
                      >
                        <option value="">Choose Batch Date *</option>
                        {popupMatchingBatches.map((b) => (
                          <option key={b.id} value={b.id} disabled={!b.is_flexible && b.seats_left === 0}>
                            {b.course_name} • {b.schedule_days} ({b.date_range}) — {b.is_flexible ? 'Easy to Book' : `${b.seats_left}/${b.total_seats} Seats`}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <GoogleRecaptcha onTokenChange={setPopupToken} resetTrigger={popupReset} />

                  <button
                    type="submit"
                    disabled={popupLoading}
                    className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden w-full sm:w-auto px-8 py-3 rounded-lg text-xs sm:text-sm font-bold tracking-wide gap-2 cursor-pointer disabled:opacity-60"
                  >
                    <span>{popupLoading ? 'SUBMITTING...' : 'REGISTER NOW'}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      )}
    </>
  );
}