import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check, GraduationCap, Laptop, SlidersHorizontal, ShieldCheck,
  FileCheck2, ZoomIn, X, Briefcase, ArrowRight, Building2, User, Trophy, Users
} from 'lucide-react';
import './Placements.css';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

// Part 1 Data: Why Choose Us
const features = [
  { title: 'Certified Instructors', img: '/Pictures/train-1.webp', icon: GraduationCap },
  { title: 'Flexible Learning', img: '/Pictures/train-2.webp', icon: Laptop },
  { title: 'Customized Training', img: '/Pictures/train-3.webp', icon: SlidersHorizontal },
  { title: 'Regulatory Compliance', img: '/Pictures/train-4.webp', icon: ShieldCheck },
];

// Part 2 Data: Placement Offer Letters (img path kudutha offer letter load aagum)
const offerLetters = [
  { id: 1, role: 'Safety Officer', company: 'Repplen Projects Pvt. Ltd.', candidate: 'Mr. Silambarasan N', img: '/Pictures/placement-1.webp' },
  { id: 2, role: 'Jr. Engineer - Safety', company: 'Repplen Projects Pvt. Ltd.', candidate: 'Mr. Saran P', img: '/Pictures/placement-2.webp' },
  { id: 3, role: 'Safety Engineer', company: 'Repplen Projects Pvt. Ltd.', candidate: 'Mr. Kaliyaperumal M', img: '/Pictures/placement-3.webp' },
];

// Part 3 Data: Collaborating Companies (img path kudutha company logo load aagum)
const companies = [
  { name: 'ADITHYA BIRLA', img: '/Pictures/Company-1.webp' },
  { name: 'CUSHMAN', img: '/Pictures/Company-2.webp' },
  { name: 'PROFAC', img: '/Pictures/Company-3.webp' },
  { name: 'BETTER COMMUNITIES', img: '/Pictures/Company-4.webp' },
  { name: 'GAIL', img: '/Pictures/Company-5.webp' },
  { name: 'CEAT', img: '/Pictures/Company-6.webp' },
  { name: 'HERO', img: '/Pictures/Company-7.webp' },
  { name: 'MAINETT', img: '/Pictures/Company-8.webp' },
  { name: 'TATA HITACHI', img: '/Pictures/Company-9.webp' },
  { name: 'IndianOil', img: '/Pictures/Company-10.webp' },
  { name: 'PI Industries', img: '/Pictures/Company-11.webp' },
  { name: 'M3M', img: '/Pictures/Company-12.webp' },
  { name: 'Haldirams', img: '/Pictures/Company-13.webp' },
  { name: 'ASOKA', img: '/Pictures/Company-14.webp' },
  
];

function Placements() {
  // Click panna offer letter zoom panni kaata simple state
  const [preview, setPreview] = useState(null);

  return (
    <>
      {/* ================= PART 1: WHY CHOOSE US ================= */}
      <section className="w-full bg-[#f8f7fc] py-7 sm:py-10 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-[#211859]">
              Why Choose Us?
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[#211859] to-[#a62675] mx-auto mt-3 rounded-full" />
          </div>

         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="why-card relative rounded-2xl overflow-hidden flex flex-col">
                  <div className="why-top-bar w-full" />
                  <div className="p-2.5 sm:p-3.5 pb-0">
                    <div className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#f3effa] flex items-center justify-center">
                      {item.img ? (
                        <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="flex flex-col items-center text-[#211859]/55">
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="p-3 sm:p-4 flex items-center justify-center gap-2 text-center mt-auto">
                    <span className="why-check-badge w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
                    </span>
                    <h3 className="text-xs sm:text-sm lg:text-[15px] font-semibold text-[#211859] leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
{/* ================= PART 2: ELEARNING TRAINING FOR INDIVIDUALS & CORPORATE ================= */}
      <section className="w-full bg-white py-12 sm:py-16 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto">

          {/* Heading + Center Icon Divider (Screenshot 1 Format Upgraded) */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#a62675]">
              FLEXIBLE GLOBAL HSE LEARNING
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#211859]">
              eLearning Training Courses for Individuals and Corporate Clients
            </h2>

            <div className="mt-4 flex items-center justify-center gap-3">
              <span className="h-[1.5px] flex-1 max-w-[180px] bg-gradient-to-r from-transparent to-[#211859]/40" />
              <span className="w-8 h-8 rounded-full bg-[#f3effa] border border-[#e2daf3] text-[#a62675] flex items-center justify-center">
                <Users className="w-4 h-4" />
              </span>
              <span className="h-[1.5px] flex-1 max-w-[180px] bg-gradient-to-l from-transparent to-[#211859]/40" />
            </div>
          </div>

          {/* 2-Column Balanced Split Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">

            {/* LEFT: Courses for Individuals */}
            <div className="elearn-split-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="text-center mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#a62675]">
                    Courses for Individuals
                  </h3>
                  <div className="mt-2 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#f3effa] text-[#211859]">
                    <User className="w-4 h-4" />
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Cognisphere offers a comprehensive range of internationally accredited{' '}
                  <strong className="text-[#211859]">
                    NEBOSH (IGC &amp; HSW), IOSH Managing Safely, OSHA (10hr &amp; 30hr), Highfield
                    International, National Diplomas, ISO &amp; BCSP
                  </strong>{' '}
                  live online courses designed for individuals looking to build high-paying HSE careers
                  across India, Dubai, UAE, and the GCC.
                </p>

                <div className="mt-5 pt-4 border-t border-[#ece7f6]">
                  <h4 className="text-sm sm:text-base font-bold text-[#211859]">
                    Training with Proven Results
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    As a proud <strong className="text-[#a62675]">NEBOSH Gold Learning Partner (1844)</strong>,
                    our learners achieve an 89%+ first-time pass rate with dedicated tutor mentoring,
                    recorded revision classes, and mock assessments.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex justify-center">
                <div className="elearn-badge-ring w-16 h-16 rounded-full flex items-center justify-center">
                  <Trophy className="w-7 h-7 text-[#E0B04A]" />
                </div>
              </div>
            </div>

            {/* RIGHT: Courses for Corporate */}
            <div className="elearn-split-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="text-center mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#a62675]">
                    Courses for Corporate
                  </h3>
                  <div className="mt-2 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#f3effa] text-[#211859]">
                    <Briefcase className="w-4 h-4" />
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Our corporate training division delivers tailored live virtual HSE workshops —
                  including{' '}
                  <strong className="text-[#211859]">
                    Working at Height, Fire Warden, COSHH, Confined Spaces, Workplace First Aid, and
                    ISO 45001 OHSMS
                  </strong>{' '}
                  — structured to fit every organization&rsquo;s operational and compliance model.
                </p>

                <div className="mt-5 pt-4 border-t border-[#ece7f6]">
                  <h4 className="text-sm sm:text-base font-bold text-[#211859]">
                    Best Practices for Business
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Our consultative HSE approach includes safety audits, risk assessments, workforce
                    competency building, and regulatory compliance support across UAE, GCC, and Indian
                    industries.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex justify-center">
                <div className="elearn-badge-ring w-16 h-16 rounded-full flex items-center justify-center">
                  <Building2 className="w-7 h-7 text-[#211859]" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= SIMPLE ZOOM PREVIEW MODAL ================= */}
      {preview && (
        <div
          onClick={() => setPreview(null)}
          className="fixed inset-0 z-50 bg-[#120c30]/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#e4dcf2]"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-[#f8f7fc] border-b border-[#ece7f6]">
              <div>
                <h4 className="text-sm font-bold text-[#211859]">{preview.candidate}</h4>
                <p className="text-xs text-[#a62675] font-medium">{preview.role} • {preview.company}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="p-1.5 rounded-lg bg-white border border-[#dfd6f2] text-[#211859] hover:bg-[#a62675] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 max-h-[75vh] overflow-y-auto flex justify-center bg-slate-50">
              {preview.img ? (
                <img src={preview.img} alt={preview.candidate} className="w-full rounded-lg object-contain" />
              ) : (
                <div className="py-16 text-center text-slate-500 text-xs">
                  Add <code className="text-[#a62675] font-semibold">img</code> path in <code className="text-[#211859] font-semibold">offerLetters</code> to view full offer letter here.
                </div>
              )}
            </div>
          </div>
        </div>
      )}


      {/* ================= PART 3: COLLABORATING COMPANIES ================= */}
      <section className="w-full bg-white pb-8 sm:pb-10 pt-2 px-4 sm:px-6">
        <div className="collab-box max-w-6xl mx-auto rounded-2xl sm:rounded-3xl px-4 sm:px-8 py-8 sm:py-10">

          {/* Heading */}
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="mt-1 text-xl sm:text-2xl lg:text-[28px] font-semibold text-[#211859]">
              We Collaborate with Leading Companies
            </h2>
          </div>

          {/* Smooth Auto-Sliding Logo Carousel */}
          <Swiper
            modules={[Autoplay, Pagination]}
            loop
            grabCursor
            speed={2000}
            autoplay={{ delay: 2200, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true }}
            breakpoints={{
              0: { slidesPerView: 2, spaceBetween: 12 },
              640: { slidesPerView: 3, spaceBetween: 18 },
              1024: { slidesPerView: 4, spaceBetween: 22 },
            }}
            className="collab-swiper"
          >
            {companies.map((comp) => (
              <SwiperSlide key={comp.name}>
                <div className="collab-logo-card h-24 sm:h-28 lg:h-32 rounded-xl p-2.5 sm:p-3 flex items-center justify-center">
                  {comp.img ? (
                    <img
                      src={comp.img}
                      alt={comp.name}
                      className="w-[95%] h-[85%] object-contain"
                    />
                  ) : (
                    <div className="flex items-center gap-2 text-[#211859]">
                    
                    </div>
                  )}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

        </div>
      </section>
    </>
  );
}

export default Placements;