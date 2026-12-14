import React from 'react';
import { Link } from 'react-router-dom';
import { Image as ImageIcon, ArrowRight } from 'lucide-react';
import './RegisterSection.css';

// Circular Portrait Image Slot
const supportHeroImg = '/Homepages/support.jpg';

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
  return (
    <section id="register" className="support-hero-stage w-full py-14 sm:py-20 border-t border-[#ece7f6] overflow-hidden">
      <div className="w-[90%] max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

        {/* LEFT COLUMN: Support Heading + Get in Touch (Triggers GlobalOfferPopup!) */}
        <div className="lg:col-span-6 space-y-5">
          <div className="support-accent-line" />

          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#a62675]">
            SUPPORT
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#211859] tracking-tight leading-tight">
            SUPPORT &amp; GUIDANCE
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
            Your Learning Journey Starts with the Right Guidance
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
            Get expert guidance on NEBOSH, IOSH and OSHA courses,{' '}
            <strong><Link to="/upcoming-batches" className=' text-[#a62675]'>Upcoming online batch schedules</Link></strong>,
            course details, examination registration and career development opportunities.
            We&rsquo;re here to help you make informed decisions and take the next step towards
            your professional goals.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent('open-register-popup', { detail: { source: 'home_get_in_touch' } })
                )
              }
              className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold gap-2 cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              to="/upcoming-batches"
              className="support-secondary-btn inline-flex items-center justify-center px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold"
            >
              Upcoming Batches
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN: Circular Portrait + Blurry Brand Glow + Waving Safety Icons */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <div className="relative w-[300px] h-[300px] sm:w-[390px] sm:h-[390px] lg:w-[430px] lg:h-[430px] flex items-center justify-center">
            <div aria-hidden="true" className="support-blur-glow absolute inset-4 rounded-full pointer-events-none z-0" />
            <div aria-hidden="true" className="absolute top-3 left-3 sm:left-5 w-10 sm:w-12 h-28 sm:h-36 -rotate-[26deg] rounded-2xl bg-gradient-to-b from-[#a62675] to-[#211859] opacity-85 shadow-lg z-0" />
            <div aria-hidden="true" className="absolute bottom-4 right-4 sm:right-6 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#fcd34d] to-[#f59e0b] opacity-90 shadow-lg z-0" />

            <div aria-hidden="true" className="safety-wave-card safety-wave-1 absolute top-2 right-6 sm:right-10 p-2.5 rounded-2xl z-0" title="Safety Helmet">
              <SafetyHelmetSvg />
            </div>
            <div aria-hidden="true" className="safety-wave-card safety-wave-2 absolute bottom-8 left-1 sm:left-2 p-2.5 rounded-2xl z-0" title="High-Vis Safety Jacket">
              <SafetyVestSvg />
            </div>
            <div aria-hidden="true" className="safety-wave-card safety-wave-3 absolute top-1/2 -translate-y-1/2 right-0 sm:-right-1 p-2 rounded-2xl z-0" title="Safety Goggles">
              <SafetyGogglesSvg />
            </div>
            <div aria-hidden="true" className="safety-wave-card safety-wave-4 absolute top-1/3 left-0 sm:-left-2 p-2 rounded-2xl z-0" title="Safety Cone">
              <SafetyConeSvg />
            </div>
            <div aria-hidden="true" className="safety-wave-card safety-wave-5 absolute bottom-2 left-1/3 p-2 rounded-2xl z-0" title="Safety Shield">
              <SafetyShieldSvg />
            </div>

            <div className="support-circle-frame relative z-10 w-[220px] h-[220px] sm:w-[295px] sm:h-[295px] lg:w-[330px] lg:h-[330px] rounded-full overflow-hidden flex items-center justify-center">
              {supportHeroImg ? (
                <img src={supportHeroImg} alt="Cognisphere HSE Support Advisor" className="w-full h-full object-cover object-top" />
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
  );
}