import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown, ChevronRight, X, ArrowRight, PhoneCall, MapPin, ShieldCheck, BookOpen,Briefcase
} from 'lucide-react';
import './Navbar.css';

// 1. REAL IMAGE TAG PATHS (Inga unga Logo & NEBOSH Gold Badge image paths podunga!)
const companyLogoImg = '/Pictures/Logo-0.png';
const neboshBadgeImg = '/Pictures/Nebosh-logo-Horizontal.webp';


const courseUaeCities = [
  { label: 'Dubai', slug: 'dubai' },
  { label: 'Abu Dhabi', slug: 'abu-dhabi' },
  { label: 'Sharjah', slug: 'sharjah' },
  { label: 'Ajman', slug: 'ajman' },
  { label: 'Fujairah', slug: 'fujairah' },
  { label: 'Ras Al Khaimah', slug: 'rak' },
  { label: 'Umm Al Quwain', slug: 'umm-al-quwain' },
];
// 2. ONLY 4 COURSES (NEBOSH, OSHA, IOSH, Highfield International — Compact & With Full Forms!)
const coursesMegaData = [
  {
    key: 'NEBOSH',
    title: 'NEBOSH',
    subtitle: 'National Examination Board in Occupational Safety and Health (Gold Partner 1844)',
    columns: [
      {
        heading: 'NEBOSH Certifications',
        items: [
          {
            label: 'NEBOSH IGC',
            fullForm: 'International General Certificate in Occupational Health and Safety',
            path: '/nebosh-igc-certificate',
            showUaeLocations: true,
            cityPathPrefix: '/nebosh-course-',
          },
          {
            label: 'NEBOSH HSW',
            fullForm: 'Health and Safety at Work Award',
            path: '/nebosh-hsw',
          },
        ],
      },
    ],
  },
  {
    key: 'OSHA',
    title: 'OSHA',
    subtitle: 'Occupational Safety and Health Administration (USA Standards)',
    columns: [
      {
        heading: 'General Industry',
        items: [
          {
            label: 'OSHA 30hrs General Industry',
            fullForm: 'Occupational Safety & Health Administration – 30-Hr General Track',
            path: '/osha-30-general',
          },
          {
            label: 'OSHA 10hrs General Industry',
            fullForm: 'Occupational Safety & Health Administration – 10-Hr Foundation',
            path: '/osha-10-general',
          },
        ],
      },
      {
        heading: 'Construction Industry',
        items: [
          {
            label: 'OSHA 30hrs Construction Industry',
            fullForm: 'Occupational Safety & Health Administration – 30-Hr Site Safety',
            path: '/osha-30-construction',
          },
          {
            label: 'OSHA 10hrs Construction Industry',
            fullForm: 'Occupational Safety & Health Administration – 10-Hr Site Essentials',
            path: '/osha-10-construction',
          },
        ],
      },
    ],
  },
  {
    key: 'IOSH',
    title: 'IOSH',
    subtitle: 'Institution of Occupational Safety and Health (Approved Provider 5331)',
    columns: [
      {
        heading: 'Management & Supervisory Track',
        items: [
          {
            label: 'IOSH Managing Safely',
            fullForm: 'Institution of Occupational Safety and Health – Practical Workplace Risk Management',
            path: '/iosh-managing-safely-course',
            showUaeLocations: true,
            cityPathPrefix: '/iosh-course-',
          },
        ],
      },
    ],
  },
  {
    key: 'Highfield International',
    title: 'Highfield International',
    subtitle: 'UK Ofqual-Regulated Qualifications (Approved Centre No. 37570)',
    columns: [
      {
        heading: 'Level 4 Award',
        items: [
          { label: 'Health and Safety in the Workplace', path: '/highfield-l4-health-safety' },
          { label: 'Food Safety Management for Manufacturing', path: '/highfield-l4-food-manufacturing' },
          { label: 'HACCP Management for Catering', path: '/highfield-l4-haccp-catering' },
          { label: 'Managing Food Safety for Catering', path: '/highfield-l4-food-catering' },
        ],
      },
      {
        heading: 'Level 3 Award',
        items: [
          { label: 'Delivering Training – IADT', path: '/highfield-l3-iadt' },
          { label: 'HACCP for Catering', path: '/highfield-l3-haccp-catering' },
          { label: 'HACCP for Food Manufacturing', path: '/highfield-l3-haccp-manufacturing' },
          { label: 'First Aid at Work and Use of an AED', path: '/highfield-l3-first-aid' },
        ],
      },
      {
        heading: 'Level 2 Award',
        items: [
          { label: 'Risk Assessment', path: '/highfield-l2-risk-assessment' },
          { label: 'Fire Safety', path: '/highfield-l2-fire-safety' },
          { label: 'Control of Substances Hazardous to Health (COSHH)', path: '/highfield-l2-coshh' },
        ],
      },
    ],
  },
];

// 3. INTERACTIVE LOCATIONS DATA (Dubai & GCC Hubs Only)
const locationHubs = [
  {
    key: 'UAE',
    label: 'UAE',
    rightHeading: 'UAE Training Centres (7 Cities)',
    cities: [
      { label: 'Dubai', path: '/nebosh-course-dubai' },
      { label: 'Abu Dhabi', path: '/nebosh-course-abu-dhabi' },
      { label: 'Ajman', path: '/nebosh-course-ajman' },
      { label: 'Fujairah', path: '/nebosh-course-fujairah' },
      { label: 'Ras Al Khaimah', path: '/nebosh-course-rak' },
      { label: 'Sharjah', path: '/nebosh-course-sharjah' },
      { label: 'Umm Al Quwain', path: '/nebosh-course-umm-al-quwain' },
    ],
  },
  {
    key: 'GCC',
    label: 'GCC',
    rightHeading: 'GCC Training Countries (5 Regions)',
    cities: [
      { label: 'Saudi', path: '/locations/saudi' },
      { label: 'Kuwait', path: '/locations/kuwait' },
      { label: 'Qatar', path: '/locations/qatar' },
      { label: 'Oman', path: '/locations/oman' },
      { label: 'Bahrain', path: '/locations/bahrain' },
    ],
  },
];

// 4. CORPORATE TRAININGS & SERVICES DATA
const simpleMegaMenus = {
  'Corporate Trainings': {
    title: 'Corporate Trainings',
    desc: 'Deliver tailored workplace safety workshops directly to your workforce and leadership teams.',
    groups: [
      {
        heading: 'Emergency & Fire Safety',
        items: [
          { label: 'Workplace First Aid Training', path: '/corporate-trainings/workplace-first-aid' },
          { label: 'Fire Warden (Fire Marshal) Training', path: '/corporate-trainings/fire-warden' },
          { label: 'Fire Safety Awareness', path: '/corporate-trainings/fire-safety-awareness' },
          { label: 'Fire Risk Assessment Training', path: '/corporate-trainings/fire-risk-assessment' },
        ],
      },
      {
        heading: 'High-Risk Operations',
        items: [
          { label: 'Working at Height', path: '/corporate-trainings/working-at-height' },
          { label: 'Working in Confined Spaces', path: '/corporate-trainings/confined-spaces' },
          { label: 'Asbestos Awareness Course (Category A)', path: '/corporate-trainings/asbestos-awareness' },
        ],
      },
      {
        heading: 'Compliance & Management',
        items: [
          { label: 'Control of Substances Hazardous to Health (COSHH)', path: '/corporate-trainings/coshh' },
          { label: 'General Safety Awareness', path: '/corporate-trainings/general-safety-awareness' },
          { label: 'International Program for Real Estate Management', path: '/corporate-trainings/real-estate-management' },
        ],
      },
    ],
  },
  Services: {
    title: 'Consultancy & Services',
    desc: 'Practical and cost-effective operational compliance solutions backed by experienced HSE professionals.',
    groups: [
      {
        heading: 'Operations & Facilities',
        items: [
          { label: 'Facilities Management', path: '/services/facilities-management' },
          { label: 'Property Management', path: '/services/property-management' },
        ],
      },
      {
        heading: 'Safety & Governance',
        items: [
          { label: 'Health and Safety', path: '/services/health-and-safety' },
          { label: 'Compliance', path: '/services/compliance' },
        ],
      },
      {
        heading: 'Community & Talent',
        items: [
          { label: 'Community Association Management', path: '/services/community-association-management' },
          { label: 'Recruitment and Staffing', path: '/services/recruitment-and-staffing' },
        ],
      },
    ],
  },
};

function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [lastMenu, setLastMenu] = useState('Courses');
  const [activeCourseKey, setActiveCourseKey] = useState('NEBOSH');

  const [activeLocationHub, setActiveLocationHub] = useState('UAE');
  const [mobileLocHub, setMobileLocHub] = useState(null);

  const [logoFailed, setLogoFailed] = useState(false);
  const [badgeFailed, setBadgeFailed] = useState(false);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const [mobileCourseL1, setMobileCourseL1] = useState(null);
  const [mobileCourseL2, setMobileCourseL2] = useState(null);

  const [hoveredCourseItem, setHoveredCourseItem] = useState(null);

  const closeTimerRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Smooth Hover Handlers (Zero flicker!)
  const handleMenuHoverOpen = (name) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setLastMenu(name);
    setOpenMenu(name);
    setHoveredCourseItem(null);
  };

  const handleHeaderMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
      setHoveredCourseItem(null);
    }, 130);
  };

  const handleHeaderMouseEnter = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  };

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileAccordion(null);
    setMobileCourseL1(null);
    setMobileCourseL2(null);
  };
  
  const activeCourseObj =
    coursesMegaData.find((c) => c.key === activeCourseKey) || coursesMegaData[0];
    
  const activeHoveredCourse = activeCourseObj.columns
    .flatMap((c) => c.items)
    .find((item) => item.label === hoveredCourseItem && item.showUaeLocations);

  const displayMenu = openMenu || lastMenu;

  const activeLocationObj =
    locationHubs.find((h) => h.key === activeLocationHub) || locationHubs[0];

  return (
    <>
      {/* Dark Backdrop when Mega Curtain is Open */}
      <div
        onClick={() => setOpenMenu(null)}
        className={`hidden lg:block mega-backdrop ${openMenu ? 'is-open' : ''}`}
      />

      <header
        onMouseEnter={handleHeaderMouseEnter}
        onMouseLeave={handleHeaderMouseLeave}
        className="navbar-glass sticky top-0 z-40 w-full"
      >
        <div className="max-w-7xl mx-auto px-1 sm:px-1 flex items-center justify-between h-16 lg:h-20 gap-2">

          {/* LEFT: REAL <img> TAGS FOR COMPANY LOGO & NEBOSH GOLD BADGE */}
          <div className="flex items-center gap-3 shrink-0">
            <Link to="/" onClick={closeAll} className="flex items-center">
              {!logoFailed && companyLogoImg ? (
                <img
                  src={companyLogoImg}
                  alt="Cognisphere Management and Consultancy"
                  onError={() => setLogoFailed(true)}
                  className="h-10 lg:h-15 w-auto max-w-[175px] object-contain"
                />
              ) : (
                <div className="w-36 sm:w-40 h-10 lg:h-11 border-2 border-dashed border-[#c7bce4] rounded-lg bg-[#f8f7fc] flex items-center justify-center text-xs font-semibold text-[#211859]/60">
                  Company Logo
                </div>
              )}
            </Link>

            <div className="hidden xl:flex items-center">
              <Link to="https://apps.nebosh.org.uk/where-to-study/SearchResult?tab=partner&keyword=1844" className="flex items-center">
              {!badgeFailed && neboshBadgeImg ? (
                <img
                  src={neboshBadgeImg}
                  alt="NEBOSH Gold Learning Partner 1844"
                  onError={() => setBadgeFailed(true)}
                  className="h-10 lg:h-11 w-auto max-w-[120px] object-contain"
                />
              ) : (
                <div className="w-24 h-11 border-2 border-dashed border-amber-400/70 rounded-lg bg-amber-50/60 flex items-center justify-center text-[11px] font-semibold text-amber-700">
                  NEBOSH Gold
                </div>
              )}
              </Link>
            </div>
          </div>

          {/* CENTER: EXACT ORDER — Hover triggers smooth curtain roll! */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-[13.5px] xl:text-[14px] font-medium">
            <Link
              to="/"
              onMouseEnter={() => setOpenMenu(null)}
              onClick={closeAll}
              className="nav-link-item px-2.5 py-2"
            >
              Home
            </Link>

            {['Courses', 'Locations', 'Corporate Trainings', 'Services'].map((menuName) => (
              <button
                key={menuName}
                type="button"
                onMouseEnter={() => handleMenuHoverOpen(menuName)}
                onClick={() => handleMenuHoverOpen(menuName)}
                className={`nav-link-item inline-flex items-center gap-1 px-2.5 py-2 cursor-pointer whitespace-nowrap ${
                  openMenu === menuName ? 'is-active' : ''
                }`}
              >
                <span>{menuName}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    openMenu === menuName ? 'rotate-180 text-[#a62675]' : ''
                  }`}
                />
              </button>
            ))}

            <Link
              to="/about"
              onMouseEnter={() => setOpenMenu(null)}
              onClick={closeAll}
              className="nav-link-item px-2.5 py-2"
            >
              About
            </Link>

            <Link
              to="/blogs"
              onMouseEnter={() => setOpenMenu(null)}
              onClick={closeAll}
              className="nav-link-item px-2.5 py-2"
            >
              Blogs
            </Link>
          </nav>

          {/* RIGHT: Contact Us CTA + Mobile Hamburger */}
          <div className="flex items-center shrink-0">
            <button
           type="button"
           onMouseEnter={() => setOpenMenu(null)}
           onClick={() => {
             closeAll();
             window.dispatchEvent(new CustomEvent('open-register-popup', { detail: { source: 'navbar_contact' } }));
           }}
           className="nav-contact-cta hidden lg:inline-flex px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
         >
           Contact Us
         </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`flex lg:hidden flex-col items-center justify-center hamburger-btn ${
                mobileOpen ? 'is-open' : ''
              }`}
              aria-label="Toggle Menu"
            >
              <span className="hamburger-line line-top"></span>
              <span className="hamburger-line line-mid"></span>
              <span className="hamburger-line line-bot"></span>
            </button>
          </div>

        </div>

        {/* =================================================================
            60FPS GPU CURTAIN MEGA MENU (COMPACT UAE LUXURY EDITION)
           ================================================================= */}
        <div className={`hidden lg:block mega-curtain-shell ${openMenu ? 'is-open' : ''}`}>
          <div key={displayMenu} className="mega-animate-body max-w-7xl mx-auto px-6 py-5">

            {/* A. COMPACT COURSES MEGA MENU (ONLY 4 BOARDS + FULL FORMS + HIGHFIELD 3 COLUMNS) */}
            {displayMenu === 'Courses' && (
              <div className="grid grid-cols-12 gap-6 items-start">

                {/* Left 4 Course Boards */}
                <div className="col-span-3 space-y-1 pr-2">
                  <p className="text-[10.5px] font-bold uppercase tracking-widest text-[#E0B04A] mb-2">
                    Accredited Courses
                  </p>
                  {coursesMegaData.map((cat) => (
                    <button
                      key={cat.key}
                      type="button"
                     onMouseEnter={() => { setActiveCourseKey(cat.key); setHoveredCourseItem(null); }}
                      onClick={() => { setActiveCourseKey(cat.key); setHoveredCourseItem(null); }}
                      className={`mega-cat-btn w-full flex items-center justify-between px-3 py-2 rounded-r-xl text-left text-[13.5px] font-semibold cursor-pointer ${
                        activeCourseKey === cat.key ? 'is-active' : ''
                      }`}
                    >
                      <span>{cat.title}</span>
                      <ChevronRight className={`w-4 h-4 ${activeCourseKey === cat.key ? 'text-[#E0B04A]' : 'opacity-40'}`} />
                    </button>
                  ))}
                </div>

               
                {/* Right Compact Details Panel */}
                <div className="col-span-9 w-full mega-col-divider pl-6">
                  {activeCourseObj.columns.length === 1 ? (
                    <div className="grid grid-cols-12 gap-6 w-full items-start">
                      {/* Course List (Wide col-span-5 so text NEVER squishes vertically!) */}
                      <div className="col-span-5 min-w-0">
                        <p className="text-[10.5px] font-bold uppercase tracking-widest text-[#E0B04A] mb-2.5">
                          {activeCourseObj.columns[0].heading}
                        </p>
                        <div className="space-y-2">
                          {activeCourseObj.columns[0].items.map((item) => {
                            const isSubActive = activeHoveredCourse?.label === item.label;
                            return (
                              <Link
                                key={item.path}
                                to={item.path}
                                data-bc-label={item.label}
                                data-bc-reset="true"
                                onClick={closeAll}
                                onMouseEnter={() =>
                                  setHoveredCourseItem(item.showUaeLocations ? item.label : null)
                                }
                                className={`mega-course-link block w-full rounded-xl px-3.5 py-2.5 group ${
                                  isSubActive ? 'bg-white/10 ring-1 ring-[#E0B04A]/70' : ''
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className={`text-[13.5px] font-bold transition-colors leading-snug ${
                                      isSubActive ? 'text-amber-300' : 'text-white group-hover:text-amber-300'
                                    }`}
                                  >
                                    {item.label}
                                  </span>
                                  {item.showUaeLocations ? (
                                    <ChevronRight
                                      className={`w-4 h-4 shrink-0 transition-colors ${
                                        isSubActive ? 'text-[#E0B04A]' : 'text-purple-300 opacity-75'
                                      }`}
                                    />
                                  ) : (
                                    <ArrowRight className="w-3.5 h-3.5 text-purple-300 opacity-60 group-hover:opacity-100 shrink-0" />
                                  )}
                                </div>
                                {item.fullForm && (
                                  <p className="text-[11px] text-purple-200/80 mt-1 leading-relaxed">
                                    {item.fullForm}
                                  </p>
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      {/* Right Side: Exact "Locations" Mega Menu Style (Shows on Hovering NEBOSH IGC or IOSH Managing Safely!) */}
                      <div className="col-span-7 mega-col-divider pl-6 min-w-0">
                        {activeHoveredCourse ? (
                          <div className="mega-animate-body">
                            <p className="text-[10.5px] font-bold uppercase tracking-widest text-[#E0B04A] mb-3">
                              {activeHoveredCourse.label} &bull; UAE Training Locations (7 Cities)
                            </p>
                            <div className="grid grid-cols-2 gap-2.5">
                              {courseUaeCities.map((city) => (
                                <Link
                              key={`${activeHoveredCourse.label}-${city.slug}`}
                              to={`${activeHoveredCourse.cityPathPrefix}${city.slug}`}
                              data-bc-label={city.label}
                              data-bc-parent={activeHoveredCourse.label}
                              data-bc-parent-to={activeHoveredCourse.path}
                              onClick={closeAll}
                              className="mega-course-link rounded-lg px-3 py-2 flex items-center justify-between text-[13px] font-semibold text-purple-100 hover:text-amber-300 group"
                            >
                                  <span className="inline-flex items-center gap-2 min-w-0">
                                    <MapPin className="w-3.5 h-3.5 text-[#a62675] shrink-0" />
                                    <span className="truncate">{city.label}</span>
                                  </span>
                                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                                </Link>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div className="h-full min-h-[140px] flex flex-col justify-center text-purple-200/60 text-xs">
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    /* OSHA (2 cols) & Highfield International (3 cols) stay 100% intact! */
                    <div
                      className={`grid gap-4 w-full ${
                        activeCourseObj.columns.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
                      }`}
                    >
                      {activeCourseObj.columns.map((col, cIdx) => (
                        <div key={col.heading} className={cIdx > 0 ? 'mega-col-divider pl-4' : ''}>
                          <p className="text-[10.5px] font-bold uppercase tracking-widest text-[#E0B04A] mb-2">
                            {col.heading}
                          </p>
                          <div className="space-y-1.5">
                            {col.items.map((item) => (
                              <Link
                                key={item.path}
                                to={item.path}
                                onClick={closeAll}
                                className="mega-course-link block rounded-lg px-3 py-2 group"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[13px] font-bold text-white group-hover:text-amber-300 transition-colors leading-tight">
                                    {item.label}
                                  </span>
                                  <ArrowRight className="w-3 h-3 text-purple-300 opacity-60 group-hover:opacity-100 shrink-0" />
                                </div>
                                {item.fullForm && (
                                  <p className="text-[11px] text-purple-200/75 mt-0.5 leading-snug">
                                    {item.fullForm}
                                  </p>
                                )}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* B. BALANCED SYMMETRICAL LOCATIONS MEGA MENU (UAE Flagship + 3x4 India Grid) */}
            {displayMenu === 'Locations' && (
              <div className="grid grid-cols-12 gap-6 items-start">

                {/* Left: UAE Flagship Hubs */}
                <div className="col-span-4 pr-2 space-y-3">
                  <div>
                    <div className="w-9 h-0.5 bg-[#E0B04A] mb-2" />
                    <h3 className="text-lg font-bold text-white">Global &amp; Middle East Hubs</h3>
                    <p className="text-[11.5px] text-purple-200/80 mt-0.5">
                      100% Live Interactive HSE Classes across Middle East &amp; India.
                    </p>
                  </div>

                  <div className="grid grid-cols gap-2.5 pt-1">
                    {locationHubs.map((hub) => {
                      const isHubActive = activeLocationHub === hub.key;
                      return (
                        <button
                          key={hub.key}
                          type="button"
                          onClick={() => setActiveLocationHub(hub.key)}
                          onMouseEnter={() => setActiveLocationHub(hub.key)}
                          className={`uae-hub-card rounded-xl p-3 flex flex-col justify-between text-left group cursor-pointer ${
                            isHubActive ? 'ring-2 ring-[#E0B04A] brightness-110' : 'opacity-85 hover:opacity-100'
                          }`}
                        >
                          <span className="mt-1 text-sm font-bold text-white flex items-center justify-between w-full">
                            {hub.label}
                            <ArrowRight className="w-3.5 h-3.5 text-amber-300 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right: 3-Column Cities Grid (Updates Dynamically for Dubai / GCC!) */}
                <div className="col-span-8 mega-col-divider pl-6">
                  <p className="text-[10.5px] font-bold uppercase tracking-widest text-[#E0B04A] mb-3">
                    {activeLocationObj.rightHeading}
                  </p>
                  <div className="grid grid-cols-3 gap-2.5">
                    {activeLocationObj.cities.map((city) => (
                      <Link
                        key={activeLocationObj.key + '-' + city.label}
                        to={city.path}
                        data-bc-label={city.label}
                        data-bc-parent={activeLocationObj.label}
                        onClick={closeAll}
                        className="mega-course-link rounded-lg px-3 py-2 flex items-center justify-between text-[13px] font-semibold text-purple-100 hover:text-amber-300 group"
                      >
                        <span className="inline-flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[#a62675] shrink-0" />
                          <span>{city.label}</span>
                        </span>
                        <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* C. CORPORATE TRAININGS & SERVICES MEGA MENU */}
            {simpleMegaMenus[displayMenu] && (
              <div className="grid grid-cols-12 gap-6 items-start">
                <div className="col-span-3 pr-2">
                  <div className="w-9 h-0.5 bg-[#E0B04A] mb-2" />
                  <h3 className="text-xl font-bold text-white">
                    {simpleMegaMenus[displayMenu].title}
                  </h3>
                  <p className="text-xs text-purple-200/80 mt-2 leading-relaxed">
                    {simpleMegaMenus[displayMenu].desc}
                  </p>
                </div>

                <div className="col-span-9 grid grid-cols-3 gap-5">
                  {simpleMegaMenus[displayMenu].groups.map((grp) => (
                    <div key={grp.heading} className="mega-col-divider pl-4">
                      <p className="text-[10.5px] font-bold uppercase tracking-widest text-[#E0B04A] mb-2.5">
                        {grp.heading}
                      </p>
                      <ul className="space-y-1.5">
                        {grp.items.map((item) => (
                          <li key={item.path}>
                            <Link
                              to={item.path}
                              onClick={closeAll}
                              data-bc-reset="true"
                              className="flex items-center justify-between gap-2 text-[12.5px] font-medium text-purple-100 hover:text-amber-300 py-1 transition-colors group"
                            >
                              <span className="inline-flex items-center gap-1.5">
                                <ShieldCheck className="w-3.5 h-3.5 text-[#a62675] shrink-0" />
                                <span>{item.label}</span>
                              </span>
                              <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </header>

      {/* ================= MOBILE SMOOTH SIDE NAV DRAWER (< 1024px) ================= */}
      <div onClick={closeAll} className={`mobile-backdrop ${mobileOpen ? 'is-open' : ''}`} />

      <aside className={`mobile-side-drawer ${mobileOpen ? 'is-open' : ''}`}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#ece8f5] bg-[#f8f7fc]">
          {!logoFailed && companyLogoImg ? (
            <img
              src={companyLogoImg}
              alt="Cognisphere Logo"
              onError={() => setLogoFailed(true)}
              className="h-8 w-auto object-contain"
            />
          ) : (
            <div className="w-32 h-8 border-2 border-dashed border-[#c7bce4] rounded-md bg-white flex items-center justify-center text-[11px] font-semibold text-[#211859]/60">
              Cognisphere
            </div>
          )}
          <button type="button" onClick={closeAll} className="p-2 rounded-lg bg-white border border-[#e2daf3] text-[#211859] cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
          <Link to="/" onClick={closeAll} className="block px-3.5 py-2.5 rounded-xl font-semibold text-[#211859] hover:bg-[#f3effa]">
            Home
          </Link>

          {/* MOBILE JOB LISTING BUTTON */}
          <Link
            to="/jobs"
            onClick={closeAll}
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl font-semibold bg-[#f3effa] text-[#211859] border border-[#dfd6f2] hover:bg-[#e7def7] transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#a62675]" />
              <span>Job Listing</span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#a62675] text-white">
              Live
            </span>
          </Link>
          
          {/* Mobile 4 Courses Accordion */}
          <div>
            <button
              type="button"
              onClick={() => setMobileAccordion(mobileAccordion === 'Courses' ? null : 'Courses')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-semibold cursor-pointer ${
                mobileAccordion === 'Courses' ? 'bg-[#f3effa] text-[#a62675]' : 'text-[#211859]'
              }`}
            >
              <span>Courses</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileAccordion === 'Courses' ? 'rotate-180' : ''}`} />
            </button>

            {mobileAccordion === 'Courses' && (
              <div className="pl-3 py-1 space-y-1 border-l-2 border-[#a62675] ml-3 my-1">
                {coursesMegaData.map((cat) => {
                  const isL1Open = mobileCourseL1 === cat.key;
                  const hasMultiCols = cat.key === 'Highfield International';
                  return (
                    <div key={cat.key}>
                      <button
                        type="button"
                        onClick={() => {
                          setMobileCourseL1(isL1Open ? null : cat.key);
                          setMobileCourseL2(null);
                        }}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-sm font-semibold cursor-pointer ${
                          isL1Open ? 'text-[#a62675] bg-[#f8f7fc]' : 'text-[#211859]'
                        }`}
                      >
                        <span>{cat.title}</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isL1Open ? 'rotate-180' : ''}`} />
                      </button>

                      {isL1Open && (
                        <div className="pl-3 py-1 space-y-1 border-l border-[#dcd3ef] ml-2 my-1">
                          {hasMultiCols ? (
                            cat.columns.map((col) => {
                              const isL2Open = mobileCourseL2 === col.heading;
                              return (
                                <div key={col.heading}>
                                  <button
                                    type="button"
                                    onClick={() => setMobileCourseL2(isL2Open ? null : col.heading)}
                                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[13px] font-semibold cursor-pointer ${
                                      isL2Open ? 'text-[#a62675]' : 'text-[#211859]'
                                    }`}
                                  >
                                    <span>{col.heading}</span>
                                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isL2Open ? 'rotate-180' : ''}`} />
                                  </button>
                                  {isL2Open && (
                                    <div className="pl-3 py-1 space-y-1 border-l border-[#a62675]/50 ml-2">
                                      {col.items.map((leaf) => (
                                        <Link
                                          key={leaf.path}
                                          to={leaf.path}
                                          onClick={closeAll}
                                          className="block px-2 py-1 text-xs text-slate-600 hover:text-[#a62675]"
                                        >
                                          {leaf.label}
                                        </Link>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              );
                            })
                          ) : (
                            cat.columns.flatMap((c) => c.items).map((item) => (
                              <Link
                                key={item.path}
                                to={item.path}
                                onClick={closeAll}
                                className="block px-2.5 py-1.5 rounded-lg hover:bg-[#f8f7fc]"
                              >
                                <span className="block text-[13px] font-semibold text-[#211859]">{item.label}</span>
                                {item.fullForm && (
                                  <span className="block text-[11px] text-slate-500 leading-tight">{item.fullForm}</span>
                                )}
                              </Link>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Mobile Locations Accordion (Dubai & GCC) */}
          <div>
            <button
              type="button"
              onClick={() => setMobileAccordion(mobileAccordion === 'Locations' ? null : 'Locations')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-semibold cursor-pointer ${
                mobileAccordion === 'Locations' ? 'bg-[#f3effa] text-[#a62675]' : 'text-[#211859]'
              }`}
            >
              <span>Locations</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileAccordion === 'Locations' ? 'rotate-180' : ''}`} />
            </button>
            {mobileAccordion === 'Locations' && (
              <div className="pl-3 py-1 space-y-1 border-l-2 border-[#a62675] ml-3 my-1">
                {locationHubs.map((hub) => {
                  const isOpen = mobileLocHub === hub.key;
                  return (
                    <div key={hub.key}>
                      <button
                        type="button"
                        onClick={() => setMobileLocHub(isOpen ? null : hub.key)}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-sm font-semibold cursor-pointer ${
                          isOpen ? 'text-[#a62675] bg-[#f8f7fc]' : 'text-[#211859]'
                        }`}
                      >
                        <span>{hub.label}</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isOpen && (
                        <div className="pl-3 py-1 space-y-1 border-l border-[#dcd3ef] ml-2 my-1">
                          {hub.cities.map((city) => (
                            <Link
                              key={hub.key + '-' + city.label}
                              to={city.path}
                              onClick={closeAll}
                              className="block px-2.5 py-1 text-xs text-slate-700 hover:text-[#a62675]"
                            >
                              {city.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          
          {/* Mobile Corporate Trainings & Services */}
          {Object.keys(simpleMegaMenus).map((menu) => (
            <div key={menu}>
              <button
                type="button"
                data-bc-reset="true"
                onClick={() => setMobileAccordion(mobileAccordion === menu ? null : menu)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-semibold cursor-pointer ${
                  mobileAccordion === menu ? 'bg-[#f3effa] text-[#a62675]' : 'text-[#211859]'
                }`}
              >
                <span>{menu}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileAccordion === menu ? 'rotate-180' : ''}`} />
              </button>

              {mobileAccordion === menu && (
                <div className="pl-4 py-1 space-y-1 border-l-2 border-[#a62675] ml-3 my-1">
                  {simpleMegaMenus[menu].groups.flatMap((g) => g.items).map((item) => (
                    <Link key={item.path} to={item.path} data-bc-reset="true" onClick={closeAll} className="block px-3 py-1.5 text-sm text-slate-700 hover:text-[#a62675]">
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <Link to="/about" data-bc-reset="true" onClick={closeAll} className="block px-3.5 py-2.5 rounded-xl font-semibold text-[#211859] hover:bg-[#f3effa]">
            About
          </Link>
          <Link to="/blogs" data-bc-reset="true" onClick={closeAll} className="block px-3.5 py-2.5 rounded-xl font-semibold text-[#211859] hover:bg-[#f3effa]">
            Blogs
          </Link>
        </div>

        <div className="p-4 border-t border-[#ece8f5] bg-[#f8f7fc] space-y-2">
          <button
            type="button"
            onClick={() => {
              closeAll();
                window.dispatchEvent(new CustomEvent('open-register-popup', { detail: { source: 'navbar_contact' } }));
            }}
            className="nav-contact-cta w-full flex items-center justify-center gap-2 py-3 rounded-full text-sm font-semibold cursor-pointer"
            >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <a href="tel:+971 52 376 4712" className="w-full flex items-center justify-center gap-2 py-2 rounded-full border border-[#d9d0ee] bg-white text-[#211859] text-xs font-semibold">
            <PhoneCall className="w-3.5 h-3.5 text-[#a62675]" />
            <span>+971 52 376 4712</span>
          </a>
        </div>
      </aside>
    </>
  );
}

export default Navbar;