import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import {
  Clock, Laptop, Award, Star, MapPin, Calendar,
  Image as ImageIcon, ShieldCheck, BookOpen, ClipboardCheck, Layers,
  Check, ChevronDown, ChevronUp, TrendingUp,
} from 'lucide-react';
import './NeboshIgc.css';
import Breadcrumbs from '../Components/Breadcrumbs';

// Image Slots
const neboshHeroImg = '/Course/nebosh-igc-index-banner.jpg.jpeg';
const neboshStripImg = '';

const WHATSAPP_NUMBER = '971523764712';
const WHATSAPP_MSG = 'Hi Cognisphere MC, I would like to know more about the NEBOSH IGC Certificate Course.';

const neboshQuickNav = [
  { id: 'nebosh-syllabus', label: 'Syllabus', icon: BookOpen },
  { id: 'nebosh-modes', label: 'Training Modes', icon: Clock },
  { id: 'nebosh-exam', label: 'Exam Dates', icon: Award },
  { id: 'nebosh-schedules', label: ' Class Schedules', icon: ClipboardCheck },
  { id: 'nebosh-upcoming-nebosh-batches', label: 'Upcoming Batch', icon: TrendingUp },
  { id: 'nebosh-certificate', label: 'Certificate', icon: Laptop },
  { id: 'nebosh-why', label: ' Why Cognisphere', icon: ShieldCheck },
  { id: 'nebosh-review', label: 'Review', icon: Star },
];

const syllabusUnits = [
  {
    shortTitle: 'Unit GIC 1',
    fullTitle: 'Unit GIC 1 – Management of Health & Safety',
    topics: [
      'Why we should Manage Workplace Health and Safety',
      'How Health and Safety Management Systems Work and what they look like',
      'Managing Risk – Understanding People and Processes',
      'Health and Safety Monitoring and Measuring',
    ],
    assessment: 'It will continue as a 24-hour scenario-based assessment.',
    submission: '',
  },
  {
    shortTitle: 'Unit GIC 2',
    fullTitle: 'Unit GIC 2 – Risk Assessment',
    topics: [
      'Physical and Psychological Health',
      'Musculoskeletal Health',
      'Chemical and Biological Agents',
      'General Workplace Issues',
      'Work Equipment',
      'Fire',
      'Electricity',
    ],
    assessment: 'It will continue as a practical risk assessment with changes to:',
    submission:
      'The assessment will be submitted by the learner in the same way as Unit One, via the online NEBOSH Assessment Platform. The deadline to submit this unit will be 10 working days after the GIC1 assessment.',
  },
];

const onlineTrainingFeatures = [
  'Live Interactive Virtual Classes – Attend instructor-led sessions and interact directly with experienced NEBOSH tutors.',
  'Recorded Class Access – Revisit previous lessons and strengthen your understanding whenever you need revision.',
  'Digital Learning Resources – Access structured study materials, learning guides, and practice mock assessments.',
  'Personalised Academic Support – Get individual guidance and dedicated doubt-clearing assistance from our academic team.',
  'Learn From Anywhere – Enjoy the flexibility of online NEBOSH training without the need to travel or attend physical classrooms.',
];

const offlineTrainingFeatures = [
  'Face-to-face classroom sessions with experienced tutors.',
  'Direct interaction and real-time doubt clarification.',
  'Structured classroom learning and exam preparation.',
  'Guided practice sessions and learning resources.',
  'Supportive learning environment for focused preparation.',
];

export default function NeboshIgc() {
  const [syllabusSwiper, setSyllabusSwiper] = useState(null);
  const [activeUnit, setActiveUnit] = useState(0);
  const [expandedUnits, setExpandedUnits] = useState({});
  const [trainingModeTab, setTrainingModeTab] = useState('online');


  const scrollToBatches = () => {
    document.getElementById('upcoming-nebosh-batches')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleUnitTabClick = (index) => {
    setActiveUnit(index);
    syllabusSwiper?.slideTo(index);
  };

  const toggleUnitExpand = (unitKey) => {
    setExpandedUnits((prev) => ({ ...prev, [unitKey]: !prev[unitKey] }));
    setTimeout(() => syllabusSwiper?.updateAutoHeight(300), 60);
  };

  // Quick nav

  const [activeQuickNav, setActiveQuickNav] = useState(neboshQuickNav[0].id);

  const handleQuickNavClick = (id) => {
    setActiveQuickNav(id);
    const targetEl = document.getElementById(id);
    if (targetEl) {
      const yOffset = -90; // Sticky Navbar height gap
      const y = targetEl.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const onScroll = () => {
      let currentId = neboshQuickNav[0].id;
      for (let i = 0; i < neboshQuickNav.length; i++) {
        const el = document.getElementById(neboshQuickNav[i].id);
        if (el && el.getBoundingClientRect().top <= 160) {
          currentId = neboshQuickNav[i].id;
        }
      }
      setActiveQuickNav(currentId);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MSG)}`;

  return (
    <div className="w-full bg-[#f8f7fc]">

      {/* =====================================================================
          HERO SECTION (1. Upcoming Batches | 2. Enroll | 3. WhatsApp Icon Only)
         ===================================================================== */}
      <section className="nebosh-hero-bg w-full text-white pt-6 pb-16 sm:pt-8 sm:pb-20">
        <div className="w-[90%] max-w-[1400px] mx-auto">
          <Breadcrumbs variant="dark" className="mb-5" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300">
                NEBOSH INTERNATIONAL GENERAL CERTIFICATE
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.15] tracking-tight text-white">
                Get Your NEBOSH IGC Certificate in the UAE with Cognisphere
              </h1>
              <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed max-w-xl">
                Take the next step in your HSE career with expert-led NEBOSH International General Certificate (IGC) training. Join a growing community of 50,000+ professionals who have strengthened their knowledge and career prospects through our training programmes.
              </p>
              <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed max-w-xl">
                Choose flexible online or classroom training, learn from experienced trainers, and build the confidence to work towards your NEBOSH IGC course.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={scrollToBatches}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#211859] hover:bg-amber-300 text-xs sm:text-sm font-extrabold tracking-wide shadow-lg transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#a62675]" />
                  <span>Upcoming Batches</span>
                </button>

                 <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent('open-register-popup', {
                        detail: { course: 'NEBOSH IGC', source: 'nebosh_igc_page' },
                      })
                    )
                  }
                  className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-7 py-3.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide cursor-pointer"
                >
                  <span>Enroll</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  title="Chat on WhatsApp"
                  className="nebosh-wa-cta w-12 h-12 rounded-xl inline-flex items-center justify-center shrink-0"
                >
                  <svg viewBox="0 0 32 32" className="w-6 h-6 fill-white" aria-hidden="true">
                    <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 29l6.78-1.78a12.75 12.75 0 0 0 6.13 1.56h.01c7.06 0 12.79-5.73 12.79-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2zm7.46 18.17c-.31.88-1.82 1.68-2.52 1.78-.65.1-1.47.14-2.37-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.48-6.47-5.73-.19-.26-1.55-2.06-1.55-3.93 0-1.87.98-2.79 1.33-3.17.35-.38.76-.48 1.01-.48.25 0 .51 0 .73.01.24.01.55-.09.86.66.31.76 1.07 2.62 1.17 2.81.09.19.16.41.03.67-.13.26-.19.42-.38.64-.19.22-.4.5-.57.67-.19.19-.39.4-.17.78.22.38.98 1.62 2.11 2.62 1.45 1.29 2.67 1.69 3.05 1.88.38.19.6.16.82-.1.22-.25.95-1.11 1.2-1.49.26-.38.51-.32.86-.19.35.13 2.24 1.06 2.62 1.25.38.19.64.28.73.44.1.16.1.91-.21 1.79z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="nebosh-banner-frame rounded-3xl p-2 sm:p-2.5 w-full max-w-[490px]">
                {neboshHeroImg ? (
                  <img
                    src={neboshHeroImg}
                    alt="Cognisphere NEBOSH Gold Learning Partner IGC Training"
                    className="w-full h-auto object-contain rounded-2xl block bg-white"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-purple-300/35 rounded-2xl">
                    <ImageIcon className="w-10 h-10 text-amber-300/80 mb-2" />
                    <p className="text-sm font-bold text-white">NEBOSH IGC Banner Slot</p>
                    <span className="text-xs text-purple-200/80 mt-1">Full view image fits inside without cropping</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FLOATING 4-STAT BAR
         ===================================================================== */}
      <div className="w-[90%] max-w-[1400px] mx-auto -mt-10 sm:-mt-12 relative z-10 pb-8 sm:pb-10">
        <div className="nebosh-floating-stats rounded-2xl sm:rounded-3xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#ebe5f7] overflow-hidden">
          <div className="nebosh-stat-tile p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-[#f3effa] flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-[#a62675]" />
            </div>
            <div>
              <span className="inline-block px-2 py-0.5 rounded bg-[#a62675] text-white text-[10px] font-bold uppercase tracking-wider mb-1">Duration</span>
              <p className="text-lg font-extrabold text-[#211859] leading-tight">1 Month</p>
              <p className="text-xs font-medium text-slate-500">11 Units</p>
            </div>
          </div>

          <div className="nebosh-stat-tile p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-[#f3effa] flex items-center justify-center shrink-0">
              <Laptop className="w-5 h-5 text-[#211859]" />
            </div>
            <div>
              <span className="inline-block px-2 py-0.5 rounded bg-[#211859] text-white text-[10px] font-bold uppercase tracking-wider mb-1">Training Mode</span>
              <p className="text-lg font-extrabold text-[#211859] leading-tight">Online/Offline</p>
              <p className="text-xs font-medium text-slate-500">Free Recorded Classes</p>
            </div>
          </div>

          <div className="nebosh-stat-tile p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl font-extrabold text-[#211859] leading-tight">91%</p>
              <p className="text-xs font-semibold text-slate-600">Pass Rate on Recent Exams</p>
            </div>
          </div>

          <div className="nebosh-stat-tile p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-amber-50 text-[#E0B04A] flex items-center justify-center shrink-0">
              <Star className="w-5 h-5 fill-[#E0B04A]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <p className="text-xl font-extrabold text-[#211859] leading-tight">4.8/5</p>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#E0B04A] text-[#E0B04A]" />
                  ))}
                </div>
              </div>
              <p className="text-xs font-semibold text-slate-600">Average Google Rating</p>
            </div>
          </div>
        </div>
      </div>
      
       {/* =====================================================================
          NEBOSH QUICK SECTION NAVIGATION DOCK (WORKS ACROSS BOTH FILES)
         ===================================================================== */}
      <nav aria-label="NEBOSH Page Sections" className="iosh-quick-nav-wrap w-full py-2.5">
        <div className="w-[95%] max-w-[1400px] mx-auto">
          <div className="iosh-quick-nav-dock rounded-2xl p-1.5 sm:p-2">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:flex-wrap lg:items-center lg:justify-center gap-1.5">
              {neboshQuickNav.map((item) => {
                const Icon = item.icon;
                const isActive = activeQuickNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleQuickNavClick(item.id)}
                    className={`iosh-quick-nav-item w-full lg:w-auto inline-flex items-center justify-start lg:justify-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[10.5px] sm:text-[11px] font-bold leading-tight text-left lg:whitespace-nowrap cursor-pointer ${
                      isActive ? 'is-active' : ''
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-[#f3effa] text-[#a62675]'
                      }`}
                    >
                      <Icon className="w-3 h-3" />
                    </span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* =====================================================================
          NEBOSH GOLD LEARNING PARTNER RIBBON
         ===================================================================== */}
      <section className="w-full bg-white py-7 sm:py-10 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto">
          {neboshStripImg ? (
            <div className="rounded-2xl overflow-hidden border border-[#e4dcf3] shadow-lg">
              <img src={neboshStripImg} alt="NEBOSH Gold Learning Partner" className="w-full h-auto object-contain block" />
            </div>
          ) : (
            <div className="gold-partner-strip rounded-2xl sm:rounded-3xl px-6 py-5 sm:px-9 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#E0B04A]">
                  <ShieldCheck className="w-4 h-4" /> Official Accreditation
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                  We&apos;re Proud to be a <span className="text-[#E0B04A]">NEBOSH Gold Learning Partner</span>
                </h2>
                <p className="text-xs sm:text-sm text-purple-200">
                  Cognisphere Management and Consultancy • Internationally Recognized Excellence
                </p>
              </div>
              <div className="px-5 py-2.5 rounded-xl bg-white text-[#211859] font-extrabold text-xs sm:text-sm shadow-md border-b-4 border-[#E0B04A] shrink-0">
                NEBOSH GOLD • 1844
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          1st & 2nd: NEBOSH IGC CERTIFICATE SYLLABUS + MARK & RESULT
         ===================================================================== */}
      <section id='nebosh-syllabus' className="w-full bg-[#f8f7fc] py-7 sm:py-10 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto space-y-6">

          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#e2daf3] text-[11px] font-bold uppercase tracking-[0.16em] text-[#a62675]">
              <BookOpen className="w-3.5 h-3.5" />
              Course Curriculum
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#211859]">
              NEBOSH IGC Certificate Syllabus
            </h2>
          </div>

          <div className="syllabus-shell-card rounded-3xl overflow-hidden">
            <div className="relative border-b border-[#ece7f6] bg-white">
              <div className="grid grid-cols-2">
                {syllabusUnits.map((unit, idx) => (
                  <button
                    key={unit.shortTitle}
                    type="button"
                    onClick={() => handleUnitTabClick(idx)}
                    className={`syllabus-tab-btn py-3.5 px-3 sm:px-6 text-center cursor-pointer ${
                      activeUnit === idx ? 'is-active' : ''
                    }`}
                  >
                    <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#a62675]">
                      {unit.shortTitle}
                    </span>
                    <span className="block text-xs sm:text-sm font-bold leading-snug">
                      {idx === 0 ? 'Management of Health & Safety' : 'Risk Assessment'}
                    </span>
                  </button>
                ))}
              </div>
              <div className="syllabus-sliding-line w-1/2" style={{ transform: `translateX(${activeUnit * 100}%)` }} />
            </div>

            <Swiper
              autoHeight={true}
              speed={450}
              onSwiper={setSyllabusSwiper}
              onSlideChange={(swiper) => setActiveUnit(swiper.activeIndex)}
              className="w-full"
            >
              {syllabusUnits.map((unit) => {
                const isExpanded = Boolean(expandedUnits[unit.shortTitle]);
                const visibleTopics = isExpanded ? unit.topics : unit.topics.slice(0, 3);
                const remainingCount = unit.topics.length - 3;

                return (
                  <SwiperSlide key={unit.shortTitle}>
                    <div className="p-5 sm:p-7 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#f0ebf8]">
                        <h3 className="text-base sm:text-lg font-bold text-[#211859]">{unit.fullTitle}</h3>
                        <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#f3effa] text-[#a62675]">
                          {unit.topics.length} Key Elements
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5">
                        {visibleTopics.map((topic, tIdx) => (
                          <div key={topic} className="syllabus-topic-item rounded-xl px-4 py-3 flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-[#211859] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                              {tIdx + 1}
                            </span>
                            <span className="text-xs sm:text-sm font-medium text-[#211859] leading-snug">{topic}</span>
                          </div>
                        ))}
                      </div>

                      {remainingCount > 0 && (
                        <div className="flex justify-center pt-1">
                          <button
                            type="button"
                            onClick={() => toggleUnitExpand(unit.shortTitle)}
                            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#f3effa] hover:bg-[#e7def7] text-[#211859] text-xs font-bold transition-colors cursor-pointer"
                          >
                            <span>{isExpanded ? 'Show Less' : `View More (${remainingCount} More)`}</span>
                            {isExpanded ? <ChevronUp className="w-3.5 h-3.5 text-[#a62675]" /> : <ChevronDown className="w-3.5 h-3.5 text-[#a62675]" />}
                          </button>
                        </div>
                      )}

                      <div className="syllabus-assess-box rounded-2xl p-4 space-y-2 text-xs sm:text-sm text-[#211859]">
                        <div className="flex items-start gap-2.5">
                          <ClipboardCheck className="w-4 h-4 text-[#a62675] shrink-0 mt-0.5" />
                          <p><strong>Assessment:</strong> {unit.assessment}</p>
                        </div>
                        {unit.submission && (
                          <div className="flex items-start gap-2.5 pt-1.5 border-t border-[#e8e2f4]">
                            <Layers className="w-4 h-4 text-[#211859] shrink-0 mt-0.5" />
                            <p><strong>Submission:</strong> {unit.submission}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>

          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-center text-[#211859]">
            NEBOSH IGC Passing Marks – Unit-Wise Breakdown
          </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed">
                Understand the minimum passing requirements for each unit of the updated NEBOSH International General Certificate (IGC):
              </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="mark-result-card rounded-3xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <h3 className="text-lg font-bold text-[#211859]">GIC1 (Formerly IG1 – Scenario-Based Assessment)</h3>
                <span className="px-3 py-1 rounded-full bg-[#211859] text-amber-300 text-[8px] font-bold">
                  45% Pass Mark (GIC 1)
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Candidates need to achieve a provisional minimum score of 45 out of 100 marks in the 24-hour scenario-based assessment.
              </p>
            </div>

            <div className="mark-result-card rounded-3xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <h3 className="text-lg font-bold text-[#211859]">GIC2 (Formerly IG2 – Practical Risk Assessment)</h3>
                <span className="px-3 py-1 rounded-full bg-[#f3effa] border border-[#e1d7f3] text-[#a62675] text-[8px] font-bold">
                  60% Pass Mark (GIC 2)
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Candidates must secure at least 60% under the revised points-based marking system to meet the unit&apos;s passing requirement.
              </p>
            </div>
          </div>

          <div className="syllabus-assess-box rounded-2xl p-4 space-y-2 text-xs sm:text-sm text-[#211859]">
            <div className="flex items-start gap-2.5">
              <ClipboardCheck className="w-4 h-4 text-[#a62675] shrink-0 mt-0.5" />
              <p>
                <strong>Know the assessment criteria, prepare strategically, and take your next step towards achieving your NEBOSH IGC qualification!</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4th: EXPLORE OUR NEBOSH TRAINING MODES (Online / Offline Switcher)
         ===================================================================== */}
      <section id='nebosh-modes' className="w-full bg-white py-7 sm:py-10 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto">
          <div className="text-center max-w-xl mx-auto mb-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#a62675]">
              CHOOSE YOUR LEARNING STYLE
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#211859]">
              Explore Our NEBOSH Training Modes
            </h2>
          </div>

          <div className="flex justify-center mb-7">
            <div className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-[#f3effa] border border-[#e2daf3] shadow-inner">
              <button
                type="button"
                onClick={() => setTrainingModeTab('online')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                  trainingModeTab === 'online'
                    ? 'bg-gradient-to-r from-[#211859] to-[#a62675] text-white shadow-md shadow-[#211859]/20'
                    : 'text-[#211859] hover:bg-white/70'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${trainingModeTab === 'online' ? 'bg-emerald-400 animate-pulse' : 'bg-emerald-500'}`} />
                <Laptop className="w-4 h-4 shrink-0" />
                <span>Online Training</span>
              </button>

              <button
                type="button"
                onClick={() => setTrainingModeTab('offline')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                  trainingModeTab === 'offline'
                    ? 'bg-gradient-to-r from-[#211859] to-[#a62675] text-white shadow-md shadow-[#211859]/20'
                    : 'text-[#211859] hover:bg-white/70'
                }`}
              >
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Offline (UAE Classroom)</span>
              </button>
            </div>
          </div>

          {trainingModeTab === 'online' ? (
            <div className="online-mode-showcase rounded-3xl p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-6 space-y-3.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Flexible Online Learning – Learn Without Location Barriers
                </span>
                <h3 className="text-2xl font-bold text-[#211859]">Online NEBOSH Course</h3>
                <p className="text-sm text-black leading-relaxed">
                  Advance your health and safety knowledge through instructor-led virtual training
                  designed for freshers and working professionals. Join interactive NEBOSH classes
                  from anywhere in the UAE, the GCC, and across India, or around the world, with
                  expert academic guidance throughout your learning journey.
                </p>
                <p className="text-sm font-semibold text-[#a62675] leading-relaxed">
                  Start Learning Online
                </p>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={scrollToBatches}
                    className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold gap-2 cursor-pointer"
                  >
                    <Laptop className="w-4 h-4" />
                    <span>Join Online Batch</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-2.5">
                <h3 className="text-xl font-bold text-[#211859]">
                  What Makes Our Online NEBOSH Training Different?
                </h3>
                {onlineTrainingFeatures.map((feat) => (
                  <div key={feat} className="online-feature-pill rounded-xl px-4 py-2.5 flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-[#211859] text-amber-300 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#211859]">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="online-mode-showcase rounded-3xl p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-6 space-y-3.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f3effa] border border-[#dcd3ef] text-[#a62675] text-xs font-bold">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  UAE Face-to-Face Classroom Sessions
                </span>
                <h3 className="text-2xl font-bold text-[#211859]">
                  Offline NEBOSH Training in the UAE
                </h3>
                <p className="text-sm font-bold text-[#211859] leading-relaxed">
                  Classroom Learning. Direct Interaction. Focused Preparation.
                </p>
                <p className="text-sm text-black leading-relaxed">
                  Prefer traditional classroom learning in the UAE? Attend face-to-face NEBOSH
                  training sessions in a structured learning environment with direct interaction,
                  expert guidance, and collaborative learning opportunities.
                </p>

                <div className="pt-1">
                   <button
                      type="button"
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent('open-register-popup', {
                            detail: { course: 'NEBOSH IGC', source: 'nebosh_igc_classroom' },
                          })
                        ) 
                      }
                      className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold gap-2 cursor-pointer"
                    >
                    <MapPin className="w-4 h-4" />
                    <span>Enquire UAE Classroom</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-2.5">
                <h3 className="text-xl font-bold text-[#211859]">
                  What Makes Our UAE Classroom Training Different?
                </h3>
                {offlineTrainingFeatures.map((feat) => (
                  <div key={feat} className="online-feature-pill rounded-xl px-4 py-2.5 flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-[#a62675] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#211859]">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}