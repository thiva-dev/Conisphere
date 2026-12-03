import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import {
  Image as ImageIcon, Award, ShieldCheck, MapPin,
  Phone, Copy, Check, ArrowRight
} from 'lucide-react';

import 'swiper/css';
import 'swiper/css/pagination';
import './TrainingAndContacts.css';

// Part 1: Training Approach Photo & Numbered Pillars
const approachImg = '/Pictures/training.webp'; 
const approachSteps = [
  { title: 'Clear Instruction', desc: 'Clear, easy-to-understand instruction.' },
  { title: 'Scenario-Based Learning', desc: 'Interactive activities and scenario-based learning.' },
  { title: 'Industry Best Practices', desc: 'Real-world examples based on industry best practices.' },
  { title: 'Assessments', desc: ' Assessments that reinforce key concepts.' },
];

// Official UAE Dirham Symbol SVG (Never shows missing font boxes!)
const UaeDirhamIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-5 h-5 inline-block text-[#211859] shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-label="UAE Dirham"
  >
    <path d="M6 4v16" />
    <path d="M6 4h6a7 7 0 0 1 0 16H6" />
    <path d="M3 10h11" />
    <path d="M3 14h11" />
  </svg>
);

// Part 2: Our Popular Courses (img & price values later easily add pannalam!)
const popularCourses = [
  {
    title: 'NEBOSH IGC',
    passRate: 'Most Enrolled',
    accent: 'from-[#211859] to-[#a62675]',
    img: '/Homepages/popular-2.jpg', 
    desc: 'Internationally recognised qualification in Occupational Health & Safety — ideal for safety officers and HSE leaders globally.',
    price: 'XXXX', // <-- 1st Course Price Shown (4-digit XXXX)
    to: '/courses/nebosh-igc',
  },
  {
    title: 'OSHA 30hrs General Industry',
    passRate: '95% Pass Rate',
    accent: 'from-[#a62675] to-[#e14b9e]',
    img: '/Homepages/popular-2.jpg', // <-- ADD '/images/course-osha-30.jpg'
    desc: 'Comprehensive US OSHA workplace safety program covering hazard recognition, avoidance, abatement, and prevention.',
    price: '', // <-- Later add 4-digit price here (e.g. '1500')
    to: '/courses/osha-30-general',
  },
  {
    title: 'IOSH Managing Safely',
    passRate: '95% Pass Rate',
    accent: 'from-[#372985] to-[#6d28d9]',
    img: '/Homepages/popular-2.jpg', // <-- ADD '/images/course-iosh.jpg'
    desc: 'Leading UK qualification equipping managers and supervisors with practical tools to assess and control workplace risks.',
    price: '', // <-- Later add 4-digit price here (e.g. '1200')
    to: '/courses/iosh-managing-safely',
  },
  {
    title: 'Delivering Training – IADT',
    passRate: 'Highfield L3',
    accent: 'from-[#211859] to-[#E0B04A]',
    img: '/Homepages/popular-2.jpg', // <-- ADD '/images/course-highfield-iadt.jpg'
    desc: 'Highfield International Level 3 Award designed for aspiring HSE trainers to plan, deliver, and assess safety sessions.',
    price: '', // <-- Later add 4-digit price here (e.g. '1800')
    to: '/courses/highfield-l3-iadt',
  },
];

// Part 3: Regional Contact Numbers with Region Tags
const regionTabs = ['All', 'UAE'];
const regionalContacts = [
  { city: 'Dubai', region: 'UAE', phone:  '+971 52 376 4712' },
  { city: 'Abu Dhabi', region: 'UAE', phone:  '+971 52 376 4712' },
  { city: 'Ajman', region: 'UAE', phone:  '+971 52 376 4712' },
  { city: 'Fujairah', region: 'UAE', phone:  '+971 52 376 4712' },
  { city: 'Ras AI Khaimah', region: 'UAE', phone:  '+971 52 376 4712' },
  { city: 'Sharjah', region: 'UAE', phone:  '+971 52 376 4712' },
  { city: 'Umm AI Quwain', region: 'UAE', phone:  '+971 52 376 4712' },
];

export default function TrainingAndContacts() {
  // Region Filter & Copy Feedback States
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [copiedCity, setCopiedCity] = useState(null);

  // Selected tab padi cities-ah filter pannum
  const visibleCities =
    selectedRegion === 'All'
      ? regionalContacts
      : regionalContacts.filter((item) => item.region === selectedRegion);

  // One-Tap Phone Number Copy Function
  const handleCopy = (city, phone) => {
    navigator.clipboard.writeText(phone);
    setCopiedCity(city);
    setTimeout(() => setCopiedCity(null), 1500);
  };

  return (
    <>

     {/* ================= PART 2: OUR POPULAR COURSES (4-COLUMN REFERENCE STYLE) ================= */}
      <section id="popular-courses" className="scroll-mt-24 w-full bg-white py-14 sm:py-16 border-t border-[#ece7f6]">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-9 sm:mb-11">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#a62675]">
              INTERNATIONALLY ACCREDITED
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#211859]">
              Our Popular Courses
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {popularCourses.map((course) => (
              <Link
                key={course.title}
                to={course.to}
                className="popular-course-card group rounded-3xl p-4 sm:p-5 flex flex-col justify-between h-full"
              >
                  <span className="popular-top-bar" aria-hidden="true" />
                <div>
                  {/* Top Photo Box + Pass Rate Floating Badge (Matches Reference Layout!) */}
                  <div className="relative h-44 rounded-2xl overflow-hidden bg-[#f4f1fb] border border-[#e8e2f5]">
                    {course.img ? (
                      <img
                        src={course.img}
                        alt={course.title}
                        className="course-thumb-img w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-[#211859]/55 p-4 text-center">
                        <Award className="w-8 h-8 text-[#E0B04A] mb-1.5" />
                        <span className="text-[11px] font-semibold">Course Photo Slot</span>
                      </div>
                    )}

                    {/* Subtle Right-Edge Brand Accent Curve */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-y-0 right-0 w-3 bg-gradient-to-b ${course.accent} opacity-90`}
                    />

                    {/* Bottom-Left Pass Rate Badge */}
                    <div className="absolute bottom-2.5 left-2.5 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl shadow-md border border-[#ece7f6] text-left leading-tight">
                      <span className="block text-[11px] font-extrabold text-[#211859]">
                        {course.passRate}
                      </span>
                    </div>
                  </div>

                  {/* Course Title & Description */}
                  <h3 className="mt-4 text-lg font-bold text-[#211859] group-hover:text-[#a62675] transition-colors leading-snug">
                    {course.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {course.desc}
                  </p>
                </div>

                {/* Bottom Divider + Price (Shown when `price` is set; 1st Course has XXXX!) */}
                <div className="mt-6 pt-4">
                  <div className={`w-10 h-[3px] rounded-full bg-gradient-to-r ${course.accent} mb-3`} />

                  {course.price ? (
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Prices Start From
                      </p>
                      <div className="mt-1 flex items-center gap-1.5 text-2xl font-extrabold text-[#211859]">
                        <UaeDirhamIcon />
                        <span>{course.price}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#a62675] group-hover:translate-x-1 transition-transform">
                      <span>Explore Course</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* ================= PART 2: INTERACTIVE REGIONAL CONTACTS (PURE WHITE) ================= */}
      <section className="w-full bg-white py-7 sm:py-10 px-4 sm:px-6 border-t border-[#ece7f6]">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-6 sm:mb-8">
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-[#211859]">
              Regional Contact Numbers
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
              Get in touch with our offices across different locations
            </p>
          </div>

          {/* Interactive Region Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-7 sm:mb-9">
            {regionTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedRegion(tab)}
                className={`region-filter-pill px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-xs sm:text-[13px] font-semibold cursor-pointer ${
                  selectedRegion === tab ? 'is-active' : ''
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Spacious 4-Column Desktop / 2-Column Tablet & Mobile Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {visibleCities.map((item) => {
              const isCopied = copiedCity === item.city;
              return (
                <div key={item.city} className="region-pro-card rounded-2xl p-4 flex flex-col justify-between">
                  
                  {/* Top Row: City + Region Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#a62675] shrink-0" />
                      <h3 className="text-[15px] font-bold text-[#211859]">{item.city}</h3>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#f8f7fc] text-slate-500 border border-[#ebe5f7]">
                      {item.region}
                    </span>
                  </div>

                  {/* Phone Number */}
                  <p className="mt-2.5 text-sm font-semibold text-[#211859]/85 tracking-wide">
                    {item.phone}
                  </p>

                  {/* Action Buttons: Instant Call + One-Tap Copy */}
                  <div className="mt-3.5 pt-3 border-t border-[#f1edf9] flex items-center gap-2">
                    <a
                      href={`tel:${item.phone.replace(/\s+/g, '')}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#211859] hover:bg-[#a62675] text-white text-xs font-semibold transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.city, item.phone)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 border transition-colors cursor-pointer ${
                        isCopied
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : 'bg-[#f8f7fc] text-[#211859] border-[#e2daf3] hover:border-[#a62675]'
                      }`}
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{isCopied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>
    </>
  );
}