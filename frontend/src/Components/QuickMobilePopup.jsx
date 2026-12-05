import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, X, ArrowRight, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';
import { submitQuickMobileLead } from '../api';
import './QuickMobilePopup.css';

function getPageTopic(pathname) {
  if (pathname === '/') return 'Home Page Enquiry';
  if (pathname.includes('nebosh-igc')) return 'NEBOSH IGC';
  if (pathname.includes('nebosh-hsw')) return 'NEBOSH HSW';
  if (pathname.includes('osha')) return 'OSHA';
  if (pathname.includes('iosh')) return 'IOSH Managing Safely';
  if (pathname.includes('upcoming-batches')) return 'Upcoming Batches';
  if (pathname.includes('jobs')) return 'HSE Jobs';
  return 'HSE Course';
}

export default function QuickMobilePopup() {
  const { pathname } = useLocation();
  const [showModal, setShowModal] = useState(false);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showWelcomeToast, setShowWelcomeToast] = useState(false);

  // Admin Login & Admin Dashboard thavira website pages-la 5 seconds-la popup varum
  const isHiddenRoute =
    pathname.startsWith('/lms-login') || pathname.startsWith('/admin-dashboard');

  useEffect(() => {
    if (isHiddenRoute) {
      setShowModal(false);
      return;
    }

    const alreadyCaptured = localStorage.getItem('cg_mobile_captured');
    const dismissedSession = sessionStorage.getItem('cg_mobile_dismissed');

    if (alreadyCaptured || dismissedSession) {
      // Returning user already done -> trigger Register Offer timer directly on Home
      if (pathname === '/') {
        const directTimer = setTimeout(() => {
          window.dispatchEvent(new CustomEvent('mobile-popup-finished'));
        }, 5000);
        return () => clearTimeout(directTimer);
      }
      return;
    }

    // 1. Website open aagi EXACT 5 Seconds-la Mobile Popup varum!
    const openTimer = setTimeout(() => {
      setShowModal(true);
    }, 5000);

    return () => clearTimeout(openTimer);
  }, [pathname, isHiddenRoute]);

  useEffect(() => {
    document.body.style.overflow = showModal ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showModal]);

  // Action 1: Top-Right X Cancel -> Close + 5s Offer Popup Trigger
  const handleClose = () => {
    sessionStorage.setItem('cg_mobile_dismissed', 'true');
    setShowModal(false);
    window.dispatchEvent(new CustomEvent('mobile-popup-finished'));
  };

  // Action 2: Continue Submit -> Save DB + Show Welcome Toast + 5s Offer Popup Trigger
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) {
      setError('Please enter a valid mobile number (e.g. +971 50... or +91 90...)');
      return;
    }

    setLoading(true);
    try {
      await submitQuickMobileLead({
        whatsapp_number: phone.trim(),
        preferred_course: getPageTopic(pathname),
        page_path: pathname,
      });

      localStorage.setItem('cg_mobile_captured', 'true');
      setShowModal(false);
      setPhone('');

      // Show Top "WELCOME TO COGNISPHERE" Popup!
      setShowWelcomeToast(true);
      setTimeout(() => setShowWelcomeToast(false), 4500);

      // Action mudinja exact 5 seconds-la Offer Register Popup trigger pannum!
      window.dispatchEvent(new CustomEvent('mobile-popup-finished'));
    } catch (err) {
      const msg =
        err?.response?.data?.whatsapp_number?.[0] ||
        err?.response?.data?.detail ||
        'Please enter a valid mobile number.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ================= TOP "WELCOME TO COGNISPHERE" NOTIFICATION ================= */}
      {showWelcomeToast && (
        <div className="welcome-toast-wrap fixed top-4 left-1/2 -translate-x-1/2 z-[80] w-[92%] max-w-md">
          <div className="welcome-toast-card text-white rounded-2xl px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <p className="text-sm sm:text-[15px] font-extrabold tracking-wide text-white">
                  WELCOME TO COGNISPHERE
                </p>
                <p className="text-[11px] text-purple-100">
                  Thank you! Our HSE advisor will connect with you shortly.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowWelcomeToast(false)}
              className="p-1 rounded-lg hover:bg-white/15 text-white/80 cursor-pointer shrink-0"
              aria-label="Close Notification"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="welcome-toast-timer" aria-hidden="true" />
          </div>
        </div>
      )}

      {/* ================= CLASSY MOBILE NUMBER POPUP (OPENS AT 5 SECONDS) ================= */}
      {showModal && (
        <div
          onClick={handleClose}
          className="qmp-backdrop fixed inset-0 z-[55] bg-[#0d0826]/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="qmp-card rounded-3xl max-w-[380px] w-full overflow-hidden relative"
          >
            {/* Top Gradient Accent Bar */}
            <div className="qmp-top-accent w-full" />

            {/* Top-Right X Cancel Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Cancel"
              className="qmp-close-btn absolute top-4 right-4 w-8 h-8 rounded-full bg-[#f8f7fc] hover:bg-[#a62675] text-[#211859] hover:text-white border border-[#e2daf3] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-6 sm:p-7">
              <div className="text-center mb-5">
                <div className="qmp-icon-ring w-14 h-14 rounded-2xl text-[#a62675] flex items-center justify-center mx-auto mb-3.5">
                  <Phone className="w-6 h-6" />
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[#211859] leading-snug">
                  Continue with your mobile number
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  Get instant clarity on <strong className="text-[#a62675]">{getPageTopic(pathname)}</strong> fees, batches &amp; career scope.
                </p>
              </div>

              {error && (
                <div className="mb-3 flex items-start gap-2 p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="quick-mobile-tel"
                    name="tel"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Tap to auto-fill or enter mobile (+971 / +91...)"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-sm text-[#211859] focus:outline-none focus:border-[#a62675] focus:bg-white transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden w-full py-3.5 rounded-xl text-sm font-bold gap-2 cursor-pointer disabled:opacity-60"
                >
                  <span>{loading ? 'Please wait...' : 'Continue'}</span>
                  {!loading && <ArrowRight className="w-4 h-4" />}
                </button>
              </form>

              <p className="mt-4 text-[10.5px] text-slate-400 text-center inline-flex items-center justify-center gap-1 w-full">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>100% Private • Instant WhatsApp &amp; Call Support</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}