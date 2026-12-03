import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import {
  User, Mail, Phone, BookOpen, MapPin, Send, CheckCircle2,
  X, Image as ImageIcon, AlertCircle, Sparkles, Calendar, Clock
} from 'lucide-react';
import { fetchUpcomingBatches, fetchPublicOffer, submitEnquiry } from '../api';
import GoogleRecaptcha from './GoogleRecaptcha';
import './RegisterSection.css';

const sectionContactImg = '/Pictures/contactus.webp';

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

// Helper: Calculate Days, Hours, Mins, Secs until Offer End Time (Returns null if expired!)
function calculateCountdown(startIso, endIso) {
  const now = Date.now();
  const start = new Date(startIso).getTime();
  const end = new Date(endIso).getTime();

  if (Number.isNaN(start) || Number.isNaN(end) || now < start || now >= end) {
    return null; // Expired or not yet started -> Auto-disappears!
  }

  const diffSec = Math.floor((end - now) / 1000);
  const days = Math.floor(diffSec / 86400);
  const hours = Math.floor((diffSec % 86400) / 3600);
  const mins = Math.floor((diffSec % 3600) / 60);
  const secs = diffSec % 60;

  return { days, hours, mins, secs };
}

export default function RegisterSection() {
  const location = useLocation();
  const [batches, setBatches] = useState([]);

  // Dynamic Offer Banner & Live Countdown States
  const [activeOffer, setActiveOffer] = useState(null);
  const [countdown, setCountdown] = useState(null);

  // Page Form States
  const [pageForm, setPageForm] = useState(emptyForm);
  const [pageToken, setPageToken] = useState('');
  const [pageReset, setPageReset] = useState(0);
  const [pageLoading, setPageLoading] = useState(false);
  const [pageError, setPageError] = useState('');
  const [pageSuccess, setPageSuccess] = useState('');

  // Popup Form States
  const [popupForm, setPopupForm] = useState(emptyForm);
  const [popupToken, setPopupToken] = useState('');
  const [popupReset, setPopupReset] = useState(0);
  const [popupLoading, setPopupLoading] = useState(false);
  const [popupError, setPopupError] = useState('');
  const [popupSuccess, setPopupSuccess] = useState('');

  const [showPopup, setShowPopup] = useState(false);
  const nameRef = useRef(null);

  // 1. Load Live Batches + Live Offer Banner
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

  // 2. Real-Time 1-Second Countdown Tick (Auto-disappears immediately when time runs out!)
  useEffect(() => {
    if (!activeOffer) {
      setCountdown(null);
      return;
    }

    const updateTimer = () => {
      const remaining = calculateCountdown(activeOffer.start_at, activeOffer.end_at);
      setCountdown(remaining);
      if (!remaining) {
        setActiveOffer(null); // Time finished -> Auto-hide full offer banner section!
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [activeOffer]);

  // 3. Auto-Open Popup or Scroll-to-Register from Upcoming Batches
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

      setTimeout(() => {
        document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });
        nameRef.current?.focus();
      }, 150);

      window.history.replaceState({}, document.title);
      return;
    }

    const timer = setTimeout(() => setShowPopup(true), 7000);
    return () => clearTimeout(timer);
  }, [location.state]);

  // 4. Listen for Hero "Book Your Seat" Popup Trigger
  useEffect(() => {
    const openPopupHandler = () => setShowPopup(true);
    window.addEventListener('open-register-popup', openPopupHandler);
    return () => window.removeEventListener('open-register-popup', openPopupHandler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = showPopup ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showPopup]);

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
          PART 1: ON-PAGE REGISTER NOW SECTION
         ===================================================================== */}
      <section id="register" className="w-full bg-white py-14 sm:py-18 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto">

          <div className="text-center mb-9 sm:mb-12">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#a62675]">
              START YOUR SAFETY CAREER
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-[#211859]">
              Register Now
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">
              Get free syllabus, batch timings &amp; career guidance for India, Dubai/GCC &amp; Global Online classes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-7 reg-left-card rounded-3xl h-full min-h-[260px] sm:min-h-[360px]">
              {sectionContactImg ? (
                <img src={sectionContactImg} alt="Contact Cognisphere" className="reg-left-img" />
              ) : (
                <div className="w-full h-full min-h-[260px] sm:min-h-[360px] flex flex-col items-center justify-center text-center p-6 bg-[#faf9fd] text-[#211859]/60">
                  <ImageIcon className="w-12 h-12 text-[#a62675]/75 mb-2" />
                  <p className="text-sm font-bold text-[#211859]">Big Contact Photo Slot</p>
                  <span className="text-xs text-slate-400 mt-1">
                    Add your image path in <code className="text-[#a62675]">sectionContactImg</code>
                  </span>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 reg-form-card rounded-3xl p-5 sm:p-7 flex flex-col justify-center">
              {pageSuccess ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="text-xl font-bold text-[#211859]">Registration Successful!</h3>
                  <p className="text-sm text-slate-500 mt-2 max-w-sm mx-auto">{pageSuccess}</p>
                  <button
                    type="button"
                    onClick={() => setPageSuccess('')}
                    className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden mt-6 px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={(e) => handleFormSubmit(e, 'home_page')} className="space-y-3">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-bold text-[#211859]">Request Free Counselling</h3>
                    <button
                      type="button"
                      onClick={() => setShowPopup(true)}
                      className="text-[11px] font-semibold text-[#a62675] hover:underline cursor-pointer"
                    >
                      Open Popup ✨
                    </button>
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
                      ref={nameRef}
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
        </div>
      </section>

      {/* =====================================================================
          PART 2: AUTO-OPEN POPUP MODAL WITH LIVE ADMIN OFFER BANNER + COUNTDOWN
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

            {/* LEFT OFFER BANNER + LIVE COUNTDOWN (Zero Crop + Zero Side Space + Small Border!) */}
            {hasLiveOffer && (
              <div className="popup-dark-banner w-full md:w-[335px] shrink-0 md:rounded-l-2xl p-2.5 flex flex-col justify-between gap-2.5 text-white">
                {/* Full Uncropped Poster (bg-white matches poster cleanly) */}
                <div className="offer-banner-frame rounded-xl overflow-hidden bg-white flex items-center justify-center">
                  <img
                    src={activeOffer.banner_image}
                    alt={activeOffer.title || 'Special Offer'}
                    className="w-full h-auto max-h-[405px] object-contain block mx-auto"
                  />
                </div>

                {/* Live Countdown Strip */}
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

            {/* RIGHT FORM PANEL */}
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
                    Back to Website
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