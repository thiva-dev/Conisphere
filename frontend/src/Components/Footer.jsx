import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin, Phone, Mail, ExternalLink, ShieldCheck,
  ChevronRight, Globe, Laptop, CreditCard, Award
} from 'lucide-react';
import './Footer.css';

// Optional ISO Logo Image Slot
const isoBadgeImg = '/Pictures/certified_training.avif';

const quickLinks = [
  { label: 'NEBOSH IGC', to: '/nebosh-igc-certificate', showUaeLocations: true, cityPathPrefix: '/nebosh-course-' },
  { label: 'NEBOSH HSW', to: '/nebosh-hsw' },
  { label: 'IOSH', to: 'iosh-managing-safely-course', showUaeLocations: true, cityPathPrefix: '/iosh-course-' },
  { label: 'Highfield International', to: '/highfield' },
  { label: 'ISO', to: '/iso-lead-auditor' },
  { label: 'OSHA 30hrs General Industry', to: '/osha-30-general' },
  { label: 'OSHA 10hrs General Industry', to: '/osha-10-general' },
  { label: 'OSHA 30hrs Construction Industry', to: '/osha-30-construction' },
  { label: 'OSHA 10hrs Construction Industry', to: '/osha-10-construction' },
];

const quickLinkUaeCities = [
  { name: 'Dubai', slug: 'dubai' },
  { name: 'Abu Dhabi', slug: 'abu-dhabi' },
  { name: 'Sharjah', slug: 'sharjah' },
  { name: 'Ajman', slug: 'ajman' },
  { name: 'Fujairah', slug: 'fujairah' },
  { name: 'Ras Al Khaimah', slug: 'rak' },
  { name: 'Umm Al Quwain', slug: 'umm-al-quwain' },
];

const policyLinks = [
  { label: 'Privacy Policy', to: '/policies/privacy' },
  { label: 'Refund & Cancellation Policy', to: '/policies/refund' },
  { label: 'Compliance & Grievance Policy', to: '/policies/compliance' },
];

const presenceData = {
  UAE: [
    { name: 'Abu Dhabi', href: '/nebosh-course-abu-dhabi' },
    { name: 'Ajman', href: '/nebosh-course-ajman' },
    { name: 'Dubai', href: '/nebosh-course-dubai' },
    { name: 'Fujairah', href: '/nebosh-course-fujairah' },
    { name: 'Ras Al Khaimah', href: '/nebosh-course-rak' },
    { name: 'Sharjah', href: '/nebosh-course-sharjah' },
    { name: 'Umm Al Quwain', href: '/nebosh-course-umm-al-quwain' },
  ],
  India: [
    { name: 'Delhi', href: '/locations/delhi' },
    { name: 'Chennai', href: '/locations/chennai' },
    { name: 'Trichy', href: '/locations/trichy' },
    { name: 'Coimbatore', href: '/locations/coimbatore' },
  ],
};

// Branch Offices (Dubai & Chennai Only — Click panna Address + Phone + Column 1 Map sync aagum!)
const branchOffices = [
  {
    id: 'dubai',
    label: 'UAE - Dubai',
    short: 'Dubai',
    address: 'Ground Floor, Giovanni Boutique Suites – Roma – Dubai Sports City – Dubai – United Arab Emirates.',
    phones: ['+971523764712'],
    mapQuery: 'Giovanni Boutique Suites Dubai Sports City Dubai',
  },
  {
    id: 'Delhi',
    label: 'India - Delhi',
    short: 'Delhi',
    address: 'E 44/3, Pocket D, Okhla Phase II, Okhla Industrial Estate, New Delhi, Delhi  110020.',
    phones: ['+91 96670 78893'],
    mapQuery: ' E 44/3 Pocket D Okhla Phase II New Delhi Delhi  110020',
  },

  {
    id: 'chennai',
    label: 'India - Chennai',
    short: 'Chennai',
    address: 'Cabin No. 301, Regus Shyamala Gardens, 136, Arcot Road 3rd Floor, Shyamala Tower, Saligramam, Chennai, Tamil Nadu 600092.',
    phones: ['+91 73057 33883'],
    mapQuery: 'Shyamala Tower Saligramam Chennai 600092',
  },
  {
    id: 'coimbatore',
    label: 'India - Coimbatore',
    short: 'Coimbatore',
    address: '35/9, Desabandhu St, Ramarkovk, Ram Nagar, Coimbatore, Tamil Nadu 641009.',
    phones: ['+91 90431 33993'],
    mapQuery: '35/9 Desabandhu St Ram Nagar Coimbatore 641009',
  },
  {
    id: 'trichy',
    label: 'India - Trichy',
    short: 'Trichy',
    address: '60/3, Krishna Complex, Second Floor, Sastri Road, Thennur, Trichy - 620 017. Landmark: Opposite Old Sippy Theatre.',
    phones: ['+91 90431 33663', '+91 97899 35573'],
    mapQuery: 'Krishna Complex Sastri Road Thennur Trichy 620017',
  },
];

// Clean SVG Social Icons
const socialLinks = [
  { name: 'Facebook', href: '#', svg: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /> },
  { name: 'Instagram', href: '#', svg: <><rect width="20" height="20" x="2" y="2" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></> },
  { name: 'LinkedIn', href: '#', svg: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></> },
  { name: 'YouTube', href: '#', svg: <><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></> },
  { name: 'TikTok', href: '#', svg: <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /> },
];

export default function Footer() {
  const [regionTab, setRegionTab] = useState('UAE');
  const [activeBranchIndex, setActiveBranchIndex] = useState(0);

  const [hoveredQuickCourse, setHoveredQuickCourse] = useState(null);

  const hoveredCourseIndex = quickLinks.findIndex(
    (q) => q.label === hoveredQuickCourse && q.showUaeLocations
  );
  const visibleQuickLinks =
    hoveredCourseIndex !== -1 ? quickLinks.slice(0, hoveredCourseIndex + 1) : quickLinks;
  const activeQuickCourseObj =
    hoveredCourseIndex !== -1 ? quickLinks[hoveredCourseIndex] : null;

  const activeBranch = branchOffices[activeBranchIndex];
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(activeBranch.mapQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
  const mapOpenUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeBranch.mapQuery)}`;

  return (
    <footer className="footer-surface w-full text-[#211859]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-11">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-7">

          {/* ================= COLUMN 1: BRAND, SOCIALS, FREE LIVE MAP & ISO ================= */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="text-lg font-bold text-[#211859] leading-snug">
                Cognisphere Management and Consultancy
              </h3>
              <p className="text-xs font-medium text-[#a62675] mt-1">
                Empowering Safety, Protecting Lives
              </p>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-2.5">
              {socialLinks.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.name}
                  className="footer-social-btn w-9 h-9 rounded-full flex items-center justify-center"
                >
                  <svg className="w-4 h-4 fill-none stroke-current stroke-[2]" viewBox="0 0 24 24">
                    {soc.svg}
                  </svg>
                </a>
              ))}
            </div>

            {/* 100% Free Interactive Google Map Embed (Syncs with Dubai / Chennai!) */}
            <div className="footer-card rounded-2xl overflow-hidden">
              <div className="relative h-44 w-full bg-[#ede8f8]">
                <iframe
                  title={`Map - ${activeBranch.label}`}
                  src={mapEmbedUrl}
                  loading="lazy"
                  className="w-full h-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href={mapOpenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/95 text-[11px] font-semibold text-[#211859] shadow-md hover:text-[#a62675]"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="px-3 py-2 bg-[#faf9fd] border-t border-[#ece7f6] flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#211859]">Showing: {activeBranch.short}</span>
                <span className="text-[#a62675] font-medium">Live Map</span>
              </div>
            </div>

            {/* ISO 9001:2015 Certified Card */}
            <div className="footer-card rounded-2xl p-3.5 flex items-center gap-3 border-l-4 border-l-[#E0B04A]">
              <div className="w-12 h-12 rounded-xl bg-[#f8f7fc] border border-[#e3dbf3] flex items-center justify-center shrink-0">
                {isoBadgeImg ? (
                  <img src={isoBadgeImg} alt="ISO 9001:2015" className="w-10 h-10 object-contain" />
                ) : (
                  <Award className="w-6 h-6 text-[#211859]" />
                )}
              </div>
              <div>
                <p className="text-xs font-bold text-[#211859]">ISO 9001:2015 Certified</p>
                <p className="text-[11px] text-slate-500">Safety Training Institute</p>
              </div>
            </div>
          </div>

          {/* ================= COLUMN 2: QUICK LINKS, POLICIES & PORTAL BUTTONS ================= */}
          <div className="lg:col-span-3 space-y-6">
           <div onMouseLeave={() => setHoveredQuickCourse(null)}>
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#a62675] mb-3">
                Quick Links
              </h4>
              <ul className="space-y-1.5">
                {visibleQuickLinks.map((item) => {
                  const isActiveCourse = activeQuickCourseObj?.label === item.label;
                  return (
                    <li
                      key={item.label}
                      onMouseEnter={() =>
                        setHoveredQuickCourse(item.showUaeLocations ? item.label : null)
                      }
                    >
                      <Link
                        to={item.to}
                        data-bc-reset="true"
                        className={`footer-link-item inline-flex items-center gap-1.5 text-[13px] font-medium text-[#211859]/85 ${
                          isActiveCourse ? '!text-[#fcd34d] font-bold' : ''
                        }`}
                      >
                        <ChevronRight className="w-3.5 h-3.5 text-[#a62675] shrink-0" />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Hovered Course (NEBOSH IGC or IOSH) -> Courses below disappear & 7 UAE Locations appear! */}
              {activeQuickCourseObj && (
                <div className="mt-2.5 pl-3 border-l-2 border-[#E0B04A] space-y-1.5">
                  <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#E0B04A]">
                    {activeQuickCourseObj.label} &bull; UAE Locations
                  </p>
                  <ul className="space-y-1">
                    {quickLinkUaeCities.map((city) => (
                      <li key={`${activeQuickCourseObj.label}-${city.slug}`}>
                        <Link
                          to={`${activeQuickCourseObj.cityPathPrefix}${city.slug}`}
                          data-bc-label={city.name}
                          data-bc-parent={activeQuickCourseObj.label}
                          data-bc-parent-to={activeQuickCourseObj.to}
                          className="footer-link-item inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#211859]/85"
                          >
                          <MapPin className="w-3 h-3 text-[#a62675] shrink-0" />
                          <span>{city.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#a62675] mb-2.5">
                Cognisphere Policies
              </h4>
              <ul className="space-y-1.5">
                {policyLinks.map((pol) => (
                  <li key={pol.label}>
                    <Link
                      to={pol.to}
                      className="footer-link-item inline-flex items-center gap-1.5 text-[13px] font-medium text-[#211859]/85"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-[#211859]/60 shrink-0" />
                      <span>{pol.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#a62675] mb-2.5">
                Get Membership
              </h4>
              <div className="flex flex-col gap-2.5 max-w-[245px]">
                <Link
                  to=""
                  className="footer-portal-btn inline-flex items-center justify-between py-2.5 px-4 rounded-xl text-xs font-bold tracking-wide"
                >
                  <span className="inline-flex items-center gap-2">
                    <Laptop className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>HSE Learning Portal</span>
                  </span>
                  <ChevronRight className="w-4 h-4 opacity-80 shrink-0" />
                </Link>

                <Link
                  to="/payment"
                  className="footer-payment-btn inline-flex items-center justify-between py-2.5 px-4 rounded-xl text-xs font-extrabold tracking-wide"
                >
                  <span className="inline-flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-[#211859] shrink-0" />
                    <span>Pay and Enrolled</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#211859] shrink-0" />
                </Link>
              </div>
            </div>
          </div>

          {/* ================= COLUMN 3: INTERACTIVE OUR PRESENCE (UAE & INDIA ONLY) ================= */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#a62675] mb-3">
              Our Presence
            </h4>

            {/* Region Switcher Tabs: UAE & India */}
            <div className="flex flex-wrap gap-2 mb-4">
              {Object.keys(presenceData).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setRegionTab(tab)}
                  className={`footer-tab-pill px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    regionTab === tab ? 'is-active' : ''
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Active Region Locations Grid */}
            <div className="footer-card rounded-2xl p-4">
              <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#f0ebf8]">
                <span className="text-xs font-bold text-[#211859] inline-flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#a62675]" />
                  {regionTab} Training Hubs
                </span>
                <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-[#f3effa] text-[#a62675]">
                  {presenceData[regionTab].length}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {presenceData[regionTab].map((loc) => (
              <a
                key={loc.name}
                href={loc.href}
                data-bc-label={loc.name}
                data-bc-parent={regionTab}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#faf9fd] border border-[#ece7f6] text-xs font-medium text-[#211859] no-underline cursor-pointer transition-all hover:bg-[#f3effa] hover:border-[#a62675] hover:text-[#a62675]"
              >
                    <MapPin className="w-3 h-3 text-[#a62675] shrink-0" />
                    <span className="truncate">{loc.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ================= COLUMN 4: EMAIL + INTERACTIVE BRANCH ADDRESSES (DUBAI & CHENNAI) ================= */}
          <div className="lg:col-span-3 space-y-5">
            {/* Email Card */}
            <div className="footer-card rounded-2xl p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#a62675]">
                Get Details Via Email
              </p>
              <a
                href="mailto:info@cognispheremc.com"
                className="mt-1.5 inline-flex items-center gap-2 text-sm font-bold text-[#211859] hover:text-[#a62675] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#a62675] shrink-0" />
                <span>info@cognispheremc.com</span>
              </a>
            </div>

            {/* Interactive Branch Selector (Dubai & Chennai Only -> Syncs with Live Map!) */}
            <div className="footer-card rounded-2xl p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#a62675] mb-2.5">
                Branch Offices (Tap to View Map)
              </p>

              {/* Branch Pill Tabs */}
              <div className="flex flex-wrap gap-2 mb-3.5">
                {branchOffices.map((br, idx) => (
                  <button
                    key={br.id}
                    type="button"
                    onClick={() => setActiveBranchIndex(idx)}
                    className={`footer-tab-pill px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      activeBranchIndex === idx ? 'is-active' : ''
                    }`}
                  >
                    {br.short}
                  </button>
                ))}
              </div>

              {/* Active Branch Full Address & Clickable Phones */}
              <div className="bg-[#faf9fd] rounded-xl p-3.5 border border-[#ece7f6]">
                <p className="text-xs font-bold text-[#211859] mb-1">{activeBranch.label}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{activeBranch.address}</p>

                <div className="mt-3 pt-2.5 border-t border-[#e8e2f4] flex flex-col gap-1.5">
                  {activeBranch.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#211859] hover:text-[#a62675]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#a62675] shrink-0" />
                      <span>{num}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ================= BOTTOM COPYRIGHT BAR ================= */}
      <div className="bg-white border-t border-[#e7e1f4] py-4 px-4 text-center">
        <p className="text-xs sm:text-[13px] font-medium text-[#211859]/80">
          &copy; {new Date().getFullYear()} Cognisphere Management and Consultancy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}