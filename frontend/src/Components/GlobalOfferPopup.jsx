import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  User, Mail, Phone, BookOpen, MapPin, Send, CheckCircle2,
  X, AlertCircle, Sparkles, Calendar, Clock
} from 'lucide-react';
import { fetchUpcomingBatches, fetchPublicOffer, submitEnquiry } from '../api';
import GoogleRecaptcha from './GoogleRecaptcha';
import PhoneInput from './PhoneInput';
import './RegisterSection.css';

// Exact 18 Courses From Your Screenshot
export const ALL_COURSE_OPTIONS = [
  'NEBOSH IGC',
  'NEBOSH HSW',
  'IOSH Managing Safely',
  'Certified Safety Professional',
  'Associate Safety Professional',
  'Highfield International Level 4 Award in Health and Safety in the Workplace',
  'Highfield Level 4 Award in HACCP for Management for Catering',
  'Highfield Level 4 Award in Food Safety Management for Manufacturing',
  'Highfield Level 3 Award in HACCP for Catering',
  'Highfield Level 3 Award in HACCP for Food Manufacturing',
  'Highfield Level 3 International Award in Delivering Training – IADT',
  'Highfield Level 3 International Award in First Aid at Work and Use of an AED',
  'Highfield Level 2 Award in Risk Assessment',
  'Highfield Level 2 International Award in Fire Safety',
  'Highfield Level 2 International Award in the Control of Substances Hazardous to Health (COSHH)',
  'ISO 9001 2015 QMS Lead Auditor Training',
  'ISO 14001 2015 EMS Lead Auditor Training',
  'ISO 45001 2018 OHSMS Lead Auditor Training',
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
  if (Number.isNaN(start) || Number.isNaN(end) || now < start || now >= end) return null;

  const diffSec = Math.floor((end - now) / 1000);
  return {
    days: Math.floor(diffSec / 86400),
    hours: Math.floor((diffSec % 86400) / 3600),
    mins: Math.floor((diffSec % 3600) / 60),
    secs: diffSec % 60,
  };
}

export default function GlobalOfferPopup() {
  const location = useLocation();
  const [batches, setBatches] = useState([]);
  const [activeOffer, setActiveOffer] = useState(null);
  const [countdown, setCountdown] = useState(null);

  const [showPopup, setShowPopup] = useState(false);
  const [popupSource, setPopupSource] = useState('offer_popup');
  const [popupForm, setPopupForm] = useState(emptyForm);
  const [popupToken, setPopupToken] = useState('');
  const [popupReset, setPopupReset] = useState(0);
  const [popupLoading, setPopupLoading] = useState(false);
  const [popupError, setPopupError] = useState('');
  const [popupSuccess, setPopupSuccess] = useState('');

  // Load Batches + Active Offer Banner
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

  // Real-time 1s Countdown (Auto-hides Offer Banner cleanly once expired!)
  useEffect(() => {
    if (!activeOffer) {
      setCountdown(null);
      return;
    }
    const updateTimer = () => {
      const remaining = calculateCountdown(activeOffer.start_at, activeOffer.end_at);
      setCountdown(remaining);
      if (!remaining) setActiveOffer(null);
    };
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [activeOffer]);

  // Listen to ALL triggers across ANY page + 6s Auto-Open on Home Page
  useEffect(() => {
    let offerTimer;

    if (location.state?.scrollToRegister) {
      const matchedCourse =
        ALL_COURSE_OPTIONS.find((c) =>
          c.toLowerCase().startsWith((location.state.preselectCourse || '').toLowerCase())
        ) || location.state.preselectCourse || '';

      setPopupForm((prev) => ({
        ...prev,
        preferred_course: matchedCourse,
        batch: location.state.preselectBatchId ? String(location.state.preselectBatchId) : '',
      }));
      setPopupSource('upcoming_batches');
      setShowPopup(true);
      window.history.replaceState({}, document.title);
    } else if (location.pathname === '/') {
      offerTimer = setTimeout(() => {
        setPopupSource('offer_popup');
        setShowPopup(true);
      }, 6000);
    }

    const handleGlobalOpen = (e) => {
      clearTimeout(offerTimer);
      setPopupError('');
      setPopupSuccess('');
      setPopupToken('');
      setPopupSource(e?.detail?.source || 'offer_popup');
      if (e?.detail?.course) {
        setPopupForm((prev) => ({ ...prev, preferred_course: e.detail.course, batch: '' }));
      }
      setShowPopup(true);
    };

    window.addEventListener('open-register-popup', handleGlobalOpen);
    return () => {
      clearTimeout(offerTimer);
      window.removeEventListener('open-register-popup', handleGlobalOpen);
    };
  }, [location.pathname, location.state]);

  useEffect(() => {
    document.body.style.overflow = showPopup ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showPopup]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setPopupError('');
    if (!popupToken) {
      setPopupError('Please complete the "I\'m not a robot" verification.');
      return;
    }

    setPopupLoading(true);
    try {
      const response = await submitEnquiry({
        ...popupForm,
        batch: popupForm.batch ? Number(popupForm.batch) : null,
        source: popupSource,
        recaptcha_token: popupToken,
      });

      setPopupSuccess(response.data?.message || 'Registration successful!');
      setPopupForm(emptyForm);
      setPopupReset((prev) => prev + 1);
    } catch (err) {
      setPopupError(extractApiError(err));
      setPopupReset((prev) => prev + 1);
    } finally {
      setPopupLoading(false);
    }
  };

  if (!showPopup) return null;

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

        {/* OFFER BANNER + COUNTDOWN (Shows in ALL popups while active -> Auto-disappears when expired!) */}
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

        {/* RIGHT REGISTER FORM (With All 18 Courses!) */}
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
            <form onSubmit={handleFormSubmit} className="space-y-3.5">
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
                  <div className="relative">
                    <User className="w-4 h-4 text-[#a62675] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={popupForm.full_name}
                      onChange={(e) => setPopupForm({ ...popupForm, full_name: e.target.value })}
                      placeholder="Enter Your Full Name"
                      className="reg-input w-full pl-9 pr-3 py-2.5 rounded-lg text-xs sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#211859] mb-1">
                    <span className="text-[#a62675]">*</span> EMAIL ADDRESS
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#a62675] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={popupForm.email}
                      onChange={(e) => setPopupForm({ ...popupForm, email: e.target.value })}
                      placeholder="you@email.com"
                      className="reg-input w-full pl-9 pr-3 py-2.5 rounded-lg text-xs sm:text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#211859] mb-1">
                    <span className="text-[#a62675]">*</span> WHATSAPP NUMBER
                  </label>
                  <PhoneInput
                    value={popupForm.whatsapp_number}
                    onChange={(val) => setPopupForm((prev) => ({ ...prev, whatsapp_number: val }))}
                  />
                </div>

                <div>
                  <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#211859] mb-1">
                    <span className="text-[#a62675]">*</span> YOUR CITY
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#a62675] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={popupForm.city}
                      onChange={(e) => setPopupForm({ ...popupForm, city: e.target.value })}
                      placeholder="Dubai, Abu Dhabi, Chennai..."
                      className="reg-input w-full pl-9 pr-3 py-2.5 rounded-lg text-xs sm:text-sm"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#211859] mb-1">
                  <span className="text-[#a62675]">*</span> PREFERRED COURSE
                </label>
                <div className="relative">
                  <BookOpen className="w-4 h-4 text-[#a62675] absolute left-3 top-1/2 -translate-y-1/2" />
                  <select
                    required
                    value={popupForm.preferred_course}
                    onChange={(e) => setPopupForm((prev) => ({ ...prev, preferred_course: e.target.value, batch: '' }))}
                    className="reg-input w-full pl-9 pr-3 py-2.5 rounded-lg text-xs sm:text-sm cursor-pointer"
                  >
                    <option value="">Select Your Preferred Course</option>
                    {ALL_COURSE_OPTIONS.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {popupMatchingBatches.length > 0 && (
                <div>
                  <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#211859] mb-1">
                    <span className="text-[#a62675]">*</span> SELECT UPCOMING BATCH
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#a62675] absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      required
                      value={popupForm.batch}
                      onChange={(e) => setPopupForm({ ...popupForm, batch: e.target.value })}
                      className="reg-input w-full pl-9 pr-3 py-2.5 rounded-lg text-xs sm:text-sm cursor-pointer border-[#a62675]/50 bg-[#f8f7fc]"
                    >
                      <option value="">Choose Batch Date *</option>
                      {popupMatchingBatches.map((b) => (
                        <option key={b.id} value={b.id} disabled={!b.is_flexible && b.seats_left === 0}>
                          {b.course_name} • {b.schedule_days} ({b.date_range}) — {b.is_flexible ? 'Easy to Book' : `${b.seats_left}/${b.total_seats} Seats`}
                        </option>
                      ))}
                    </select>
                  </div>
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
  );
}