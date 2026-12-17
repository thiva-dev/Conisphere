import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Search, Scale, ClipboardCheck, Globe, CheckCircle2, GraduationCap,
  Clock, Compass, ArrowLeft, ArrowRight, ChevronRight, Image as ImageIcon,
  Award, Laptop, Calendar,ShieldCheck,HelpCircle, Star,Calculator, AlertTriangle, TrendingUp, RotateCcw, Sparkles, XCircle,
  Video, Users, Check,Infinity as InfinityIcon, PlayCircle,ChevronUp,ChevronDown
} from 'lucide-react';
import { fetchPublicBatches } from '../api';
import Breadcrumbs from '../Components/Breadcrumbs';
import './Iosh.css';
import ReviewsAndFeedback from '../Components/ReviewsAndFeedback';
// Image Slots (
const ioshHeroImg = '';   // <-- Top-Right Hero Banner Image Slot (e.g. '/Course/iosh-banner.webp')
// const ioshBadgeImg = '';  // <-- Bottom IOSH Approved Provider 5331 Badge Slot
// const ioshCertImg = '';   // <-- Bottom IOSH Sample Certificate Slot
const ioshOnlineBatchImg = '';    // <-- Card 1 Right Visual Image Slot (e.g. '/Course/iosh-online-laptop.webp')
const ioshELearningBatchImg = ''; // <-- Card 2 Right Visual Image Slot (e.g. '/Course/iosh-elearning-laptop.webp')
const faqBannerImg = '/Course/Dubai-Nebosh.png'; 

const WHATSAPP_NUMBER = '971523764712';
const WHATSAPP_MSG = 'Hi Cognisphere MC, I would like to know more about the IOSH Managing Safely Course.';

// 1. Section 1 Cards
const whyIoshCards = [
  {
    icon: Search,
    iconBg: 'bg-[#f3effa] text-[#211859]',
    title: 'Proactive Risk Control',
    desc: 'Master structured 5×5 risk matrices to spot operational hazards early and implement proportionate controls before incidents occur.',
  },
  {
    icon: Scale,
    iconBg: 'bg-emerald-50 text-emerald-600',
    title: 'Clear Accountability',
    desc: 'Understand moral, legal, and financial responsibilities in plain English—empowering leaders to make confident decisions every day.',
  },
  {
    icon: ClipboardCheck,
    iconBg: 'bg-amber-50 text-amber-600',
    title: 'Practical Assessment',
    desc: 'Complete an end-of-course multiple-choice exam plus a real-world workplace risk assessment project you can apply immediately at work.',
  },
  {
    icon: Globe,
    iconBg: 'bg-pink-50 text-[#a62675]',
    title: 'Global Recognition',
    desc: 'Recognized across construction, manufacturing, logistics, healthcare, corporate offices, and energy sectors in over 130 countries.',
  },
];

// 2. Section 2 Audience
const targetAudience = [
  'Team Leaders & Shift Supervisors',
  'Operations & Facility Managers',
  'Project & Site Engineers',
  'HR, Compliance & Office Heads',
];

// 3. Section 3 Interactive 7 Core Modules
const ioshModules = [
  {
    code: 'M01',
    num: '01',
    title: 'Introducing Managing Safely',
    hours: '1.5 Hours',
    desc: 'Establishes why safety and health leadership is an indispensable pillar of operational success, focusing on the moral, legal, and financial imperatives for managers.',
    outcomes: [
      'Articulate the business case for proactive safety management beyond mere compliance.',
      'Clarify where ultimate accountability sits versus day-to-day operational delegation.',
      'Recognize how strong safety performance boosts staff retention and productivity.',
    ],
    workshop: 'Case-study workshop analyzing the true hidden costs of workplace incidents.',
  },
  {
    code: 'M02',
    num: '02',
    title: 'Assessing Risks',
    hours: '3.5 Hours',
    desc: 'Equips managers with practical skills to identify workplace hazards, evaluate likelihood and severity using a 5×5 risk matrix, and prioritize action plans.',
    outcomes: [
      'Define the difference between hazards, hazardous events, and workplace risks clearly.',
      'Calculate accurate risk ratings using the structured 5×5 likelihood × consequence matrix.',
      'Conduct repeatable, site-ready risk assessments across diverse operational environments.',
    ],
    workshop: 'Hands-on 5×5 risk matrix scoring exercise based on real UAE/GCC worksite scenarios.',
  },
  {
    code: 'M03',
    num: '03',
    title: 'Controlling Risks',
    hours: '3.0 Hours',
    desc: 'Focuses on selecting proportionate, cost-effective risk controls using the Hierarchy of Risk Control—from elimination down to PPE.',
    outcomes: [
      'Apply the 5-step Hierarchy of Risk Control systematically to reduce residual risk.',
      'Balance risk reduction benefits against time, effort, and cost ("reasonably practicable").',
      'Design preventive and protective measures that teams consistently follow on site.',
    ],
    workshop: 'Group exercise re-engineering high-risk tasks using engineering & administrative controls.',
  },
  {
    code: 'M04', 
    num: '04',
    title: 'Understanding Responsibilities',
    hours: '2.5 Hours',
    desc: 'Clarifies legal duties of employers and managers, introducing key principles of Plan-Do-Check-Act health and safety management systems.',
    outcomes: [
      'Understand civil and criminal responsibilities regarding workplace health and safety.',
      'Implement the Plan-Do-Check-Act (PDCA) framework within everyday department workflows.',
      'Manage contractor, visitor, and temporary worker safety duties effectively.',
    ],
    workshop: 'Interactive legal & leadership accountability review across real supervisory scenarios.',
  },
  {
    code: 'M05',
    num: '05',
    title: 'Understanding Hazards',
    hours: '4.5 Hours',
    desc: 'Covers the most common workplace hazards—including mechanical, electrical, fire, chemical, ergonomic, noise, vibration, and psychosocial risks.',
    outcomes: [
      'Recognize early warning signs of physical, chemical, biological, and ergonomic hazards.',
      'Implement practical fire prevention, manual handling, and DSE workstation safeguards.',
      'Address workplace stress and human factors before they trigger operational errors.',
    ],
    workshop: 'Multi-hazard spot-the-risk simulation covering construction, warehouse, and office zones.',
  },
  {
    code: 'M06',
    num: '06',
    title: 'Investigating Incidents',
    hours: '2.5 Hours',
    desc: 'Demonstrates a structured, blame-free approach to investigating accidents and near-misses to uncover immediate, underlying, and root causes.',
    outcomes: [
      'Understand why investigating near-misses is critical to preventing major injuries.',
      'Follow a 6-step structured investigation process: preserve, interview, analyze, and act.',
      'Distinguish between immediate triggers, underlying failures, and root management causes.',
    ],
    workshop: 'Root-cause tree investigation workshop analyzing a realistic workplace near-miss.',
  },
  {
    code: 'M07',
    num: '07',
    title: 'Measuring Performance',
    hours: '2.0 Hours',
    desc: 'Explains how proactive leading indicators and reactive lagging metrics work together with internal audits to drive continuous safety improvement.',
    outcomes: [
      'Combine proactive (inspections, training) and reactive (incident rate) performance KPIs.',
      'Understand the purpose and scope of internal and external health & safety audits.',
      'Use performance data to brief senior leadership and sustain safety culture momentum.',
    ],
    workshop: 'Safety KPI scorecard design & workplace audit checklist review exercise.',
  },
];

// 4. Section 4: ROI Sectors
const roiSectors = [
  { label: 'Corporate, Retail & Hospitality', multiplier: 1.0 },
  { label: 'Manufacturing, Logistics & Warehousing', multiplier: 1.5385 },
  { label: 'Construction, Engineering & Utilities', multiplier: 1.8462 },
  { label: 'Healthcare, Laboratories & Education', multiplier: 1.2693 },
];

// 5. Section 4: 60-Second Risk Quiz
const riskQuizQuestions = [
  {
    question:
      'According to the IOSH Hierarchy of Control, which action is the MOST effective way to manage a newly identified workplace hazard?',
    options: [
      'Issue high-grade Personal Protective Equipment (PPE) to all staff',
      'Eliminate the hazard completely by redesigning the process',
      'Install warning signage and run a toolbox safety talk',
    ],
    correctIndex: 1,
    explanation:
      'Elimination sits at the very top of the Hierarchy of Control—removing the hazard completely is always more effective than signage or PPE.',
  },
  {
    question:
      'In a standard 5×5 IOSH Risk Matrix, if a hazard has a Likelihood score of 4 and a Consequence score of 4, what is the Risk Rating and priority?',
    options: [
      '8 (Low Priority) – Monitor during annual audit',
      '16 (High Risk) – Requires urgent action and senior control measures',
      '20 (Medium Risk) – Acceptable with basic warning labels',
    ],
    correctIndex: 1,
    explanation:
      'Risk Rating = Likelihood (4) × Consequence (4) = 16, which falls in the High/Red action zone requiring immediate risk-reduction controls.',
  },
  {
    question:
      'Why does IOSH Managing Safely® emphasize investigating workplace "near-misses" alongside actual injuries?',
    options: [
      'To discipline supervisors before regulatory inspections occur',
      'To uncover root system failures early before a serious injury happens',
      'Because near-miss forms replace formal risk assessments',
    ],
    correctIndex: 1,
    explanation:
      'Near-misses expose the exact same underlying management and process weaknesses as major accidents—fixing them early prevents real harm.',
  },
];

// 6. Section 5: Choose Your Preferred Study Format (Exact Screenshots 1 & 2 Content)
const studyFormats = [
  {
    key: 'elearning',
    pill: 'On-Demand Online',
    pillStyle: 'bg-[#f3effa] text-[#211859] border border-[#e2daf3]',
    icon: Laptop,
    iconColor: 'text-slate-400',
    title: 'Interactive E-Learning',
    desc: 'Study anytime, anywhere at your own pace with interactive animations and dedicated tutor feedback.',
    price: '$295',
    priceUnit: '/ delegate (all-inclusive)',
    subNote: 'Instant access upon enrollment',
    subNoteColor: 'text-emerald-600',
    features: [
      '6 months 24/7 cloud portal access',
      'Avg. 16–22 hours self-paced study',
      'Direct email & phone tutor support',
      'Online assessment & IOSH certificate',
    ],
    btnText: 'Enroll in E-Learning',
    source: 'iosh_elearning',
    featured: false,
  },
  {
    key: 'virtual',
    pill: 'Zoom / MS Teams Live',
    pillStyle: 'bg-[#f3effa] text-[#a62675] border border-[#e2daf3]',
    icon: Video,
    iconColor: 'text-[#a62675]',
    title: 'Live Virtual Classroom',
    desc: 'Real-time instructor-led workshops, breakout group exercises, and live Q&A without travel costs.',
    price: '$495',
    priceUnit: '/ delegate (all-inclusive)',
    subNote: '3 Consecutive Days (09:00 – 16:30)',
    subNoteColor: 'text-[#a62675]',
    features: [
      'Live Chartered IOSH-accredited trainer',
      'Interactive peer syndicate workshops',
      'Digital workbook & risk toolkit included',
      'Free exam resit guarantee included',
    ],
    btnText: 'Reserve Virtual Seat',
    source: 'iosh_virtual',
    featured: true,
  },
  {
    key: 'classroom',
    pill: 'Face-to-Face / On-Site',
    pillStyle: 'bg-amber-50 text-amber-700 border border-amber-200',
    icon: Users,
    iconColor: 'text-amber-500',
    title: 'Classroom & In-House',
    desc: 'Attend at our regional training hubs or bring our lead trainer directly to your company facility.',
    price: '$645',
    priceUnit: '/ delegate (or group flat rate)',
    subNote: 'Save up to 35% for 6+ staff on-site',
    subNoteColor: 'text-amber-600',
    features: [
      'Printed IOSH Managing Safely® manual',
      "Tailored to your site's actual hazards",
      'Lunch & refreshments at public venues',
      'Dedicated corporate account manager',
    ],
    btnText: 'Book Classroom / Group',
    source: 'iosh_classroom',
    featured: false,
  },
];

  const faqItems = [
  {
    num: '01',
    question: 'Is NEBOSH suitable for engineers and non-engineering graduates?',
    answer:
      'Yes. NEBOSH IGC is suitable for learners from different academic backgrounds. Engineering, science, arts, commerce, diploma, and other graduates can consider this qualification if they are interested in workplace health and safety.',
  },
  {
    num: '02',
    question: 'Is NEBOSH IGC recognised in Dubai and the UAE?',
    answer:
      'Yes. NEBOSH is an internationally recognised awarding organisation, and its qualifications are valued by many employers in the UAE and other countries. However, individual employers may have different qualification, experience, and industry-specific requirements.',
  },
  {
    num: '03',
    question: 'How much does the NEBOSH IGC course cost in Dubai?',
    answer:
      'NEBOSH IGC course fees in Dubai start from 2,200 AED and may vary depending on the training provider, learning mode, tutor support, study materials, and assessment registration charges. Before enrolling, request a complete fee breakdown to understand what is included in the course package.',
  },
  {
    num: '04',
    question: 'How long does it take to complete the NEBOSH IGC course in Dubai?',
    answer:
      'The duration depends on the training schedule and learning method. Instructor-led classroom and live online programmes are commonly delivered over approximately 10–28 training days, followed by assessment preparation and submission. Part-time options may take longer.',
  },
  {
    num: '05',
    question: 'Can I study NEBOSH IGC online while living in Dubai?',
    answer:
      'Yes. You can choose live virtual NEBOSH training and attend instructor-led classes from your home or anywhere in Dubai. Online learning is a convenient option for working professionals who want to balance their studies with existing responsibilities.',
  },
  {
    num: '06',
    question: 'Are offline classroom NEBOSH classes available in Dubai?',
    answer:
      'Classroom-based NEBOSH training is offered by selected training providers in Dubai. Availability depends on the provider\'s location and batch schedule. Contact the Cognisphere team to confirm current classroom options before registration.',
  },
];

export default function Iosh() {
    const [activeIdx, setActiveIdx] = useState(0);
    const activeMod = ioshModules[activeIdx];
    // Section 4: ROI Tool & 60-Second Risk Quiz States
    const [toolTab, setToolTab] = useState('roi');
    const [leadersCount, setLeadersCount] = useState(1);
    const [workforceCount, setWorkforceCount] = useState(10);
    const [selectedSector, setSelectedSector] = useState(roiSectors[0].label);

    // Quiz States
    const [quizIdx, setQuizIdx] = useState(0);
    const [quizScore, setQuizScore] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [quizFinished, setQuizFinished] = useState(false);
    const [quizSeconds, setQuizSeconds] = useState(60);
    
    // FAQ
    const [openIndex, setOpenIndex] = useState(0);
  // 60-Second Timer (Runs smoothly only while Risk Quiz tab is active)
  useEffect(() => {
    if (toolTab !== 'quiz' || quizFinished) return;
    const timer = setInterval(() => {
      setQuizSeconds((prev) => {
        if (prev <= 1) {
          setQuizFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [toolTab, quizFinished]);

  // Accurate Business ROI Math (Calibrated: 1 Leader + 10 Staff + Corporate = $2,600 | 3 Days | 5.3x)
  const sectorFactor =
    roiSectors.find((s) => s.label === selectedSector)?.multiplier || 1.0;

  const annualRiskReductionValue =
    Math.round(((workforceCount * 180 + leadersCount * 800) * sectorFactor) / 100) * 100;

  const lostWorkdaysSaved = Math.max(
    1,
    Math.round((workforceCount * 0.22 + leadersCount * 0.8) * sectorFactor)
  );

  // Per-leader corporate investment scales realistically with group size
  const perLeaderCost = leadersCount >= 15 ? 380 : leadersCount >= 5 ? 430 : 490;
  const totalTrainingCost = leadersCount * perLeaderCost;
  const netTrainingRoi = (annualRiskReductionValue / totalTrainingCost).toFixed(1);

  const leaderSliderPct = ((leadersCount - 1) / (50 - 1)) * 100;
  const staffSliderPct = ((workforceCount - 10) / (1000 - 10)) * 100;

  const currentQuestion = riskQuizQuestions[quizIdx];

  const handleSelectQuizOption = (optIdx) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIdx);
    if (optIdx === currentQuestion.correctIndex) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizIdx + 1 >= riskQuizQuestions.length) {
      setQuizFinished(true);
    } else {
      setQuizIdx((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleRestartQuiz = () => {
    setQuizIdx(0);
    setQuizScore(0);
    setSelectedOption(null);
    setQuizFinished(false);
    setQuizSeconds(60);
  };

  // Section 7: Live Upcoming IOSH Batches (PostgreSQL Synced!)

  const [ioshBatchFilter, setIoshBatchFilter] = useState('All');
  const [liveIoshBatches, setLiveIoshBatches] = useState([]);

  useEffect(() => {
    fetchPublicBatches()
      .then((res) => {
        const matched = (res.data || []).filter((b) => b.course_name === 'IOSH Managing Safely');
        setLiveIoshBatches(matched);
      })
      .catch(() => {});
  }, []);

  const onlineDbBatch = liveIoshBatches.find((b) => b.batch_type === 'Online');
  const elearningDbBatch = liveIoshBatches.find((b) => b.batch_type === 'E-Learning');

  const ioshBatchCards = [
    {
      key: 'Online',
      badge: 'Online',
      badgeStyle: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
      badgeIcon: Laptop,
      title: 'Online Safety Training Program',
      subtitle: onlineDbBatch?.schedule_days || 'Flexible Learning, Expert Guidance',
      meta1Icon: Calendar,
      meta1Text: onlineDbBatch?.date_range || 'Every Month',
      meta2Icon: InfinityIcon,
      meta2Text: 'Unlimited Seats',
      enquiredCount: onlineDbBatch?.enquired_count ?? null,
      img: ioshOnlineBatchImg,
      btnText: 'Book Seat',
      source: 'iosh_online_batch',
    },
    {
      key: 'E-Learning',
      badge: 'E-Learning',
      badgeStyle: 'bg-[#f3effa] text-[#a62675] border border-[#e2daf3]',
      badgeIcon: GraduationCap,
      title: 'Safety E-Learning Modules',
      subtitle: 'Interactive content, assessments and certificates – 24/7',
      meta1Icon: PlayCircle,
      meta1Text: elearningDbBatch?.date_range || '24/7 Access',
      meta2Icon: Award,
      meta2Text: 'Certificate Provided',
      enquiredCount: elearningDbBatch?.enquired_count ?? null,
      img: ioshELearningBatchImg,
      btnText: 'Start Learning',
      source: 'iosh_elearning_batch',
    },
  ];

    const handleBookCourse = () => {
    window.dispatchEvent(
      new CustomEvent('open-register-popup', {
        detail: { course: 'IOSH Managing Safely', source: 'iosh_page' },
      })
    );
  };
  // FAQ section

  const handleToggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  const scrollToRegister = () => {
    const regEl = document.getElementById('nebosh-register') || document.getElementById('register');
    if (regEl) {
      regEl.scrollIntoView({ behavior: 'smooth' });
    }
  };
  const visibleBatchCards =
    ioshBatchFilter === 'All'
      ? ioshBatchCards
      : ioshBatchCards.filter((c) => c.key === ioshBatchFilter);

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MSG)}`;

  return (
    <div className="w-full bg-[#f8f7fc]">

      {/* =====================================================================
          TOP HERO SECTION (Screenshot 1 Layout + Screenshot 2 Content & Fade!)
         ===================================================================== */}
      <section className="iosh-hero-bg w-full text-white pt-6 pb-16 sm:pt-8 sm:pb-20">
        <div className="w-[90%] max-w-[1400px] mx-auto">
          <Breadcrumbs variant="dark" className="mb-5" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

            {/* LEFT: Exact Screenshot 2 Pill, Title with Smooth Right-Fade, & Copy */}
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] sm:text-xs font-semibold tracking-wide text-purple-100">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span>Updated 2026 Curriculum &bull; Globally Recognized Qualification</span>
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.12] tracking-tight text-white">
                IOSH Managing Safely&reg;{' '}
                <span className="block iosh-hero-fade-text mt-1">
                  Practical Safety Leadership for Modern Managers
                </span>
              </h1>

              <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed max-w-xl">
                Equip supervisors, team leaders, and department managers with actionable tools to
                assess workplace risks, eliminate hazards, investigate incidents, and drive a
                proactive safety culture&mdash;without drowning in legal jargon.
              </p>

              {/* 3 Hero Buttons: Upcoming Batches | Enroll | WhatsApp Icon Only */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/upcoming-batches"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#211859] hover:bg-amber-300 text-xs sm:text-sm font-extrabold tracking-wide shadow-lg transition-colors"
                >
                  <Calendar className="w-4 h-4 text-[#a62675]" />
                  <span>Upcoming Batches</span>
                </Link>

                <button
                  type="button"
                  onClick={handleBookCourse}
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
                  className="iosh-wa-cta w-12 h-12 rounded-xl inline-flex items-center justify-center shrink-0"
                >
                  <svg viewBox="0 0 32 32" className="w-6 h-6 fill-white" aria-hidden="true">
                    <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 29l6.78-1.78a12.75 12.75 0 0 0 6.13 1.56h.01c7.06 0 12.79-5.73 12.79-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2zm7.46 18.17c-.31.88-1.82 1.68-2.52 1.78-.65.1-1.47.14-2.37-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.48-6.47-5.73-.19-.26-1.55-2.06-1.55-3.93 0-1.87.98-2.79 1.33-3.17.35-.38.76-.48 1.01-.48.25 0 .51 0 .73.01.24.01.55-.09.86.66.31.76 1.07 2.62 1.17 2.81.09.19.16.41.03.67-.13.26-.19.42-.38.64-.19.22-.4.5-.57.67-.19.19-.39.4-.17.78.22.38.98 1.62 2.11 2.62 1.45 1.29 2.67 1.69 3.05 1.88.38.19.6.16.82-.1.22-.25.95-1.11 1.2-1.49.26-.38.51-.32.86-.19.35.13 2.24 1.06 2.62 1.25.38.19.64.28.73.44.1.16.1.91-.21 1.79z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* RIGHT: Outer Border Banner Image Slot */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="iosh-banner-frame rounded-3xl p-2 sm:p-2.5 w-full max-w-[490px]">
                {ioshHeroImg ? (
                  <img
                    src={ioshHeroImg}
                    alt="Cognisphere IOSH Managing Safely Training"
                    className="w-full h-auto object-contain rounded-2xl block bg-white"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-purple-300/35 rounded-2xl">
                    <ImageIcon className="w-10 h-10 text-amber-300/80 mb-2" />
                    <p className="text-sm font-bold text-white">IOSH Managing Safely Banner Slot</p>
                    <span className="text-xs text-purple-200/80 mt-1">
                      Add path in <code className="text-amber-300">ioshHeroImg</code>
                    </span>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================================================
          FLOATING 4-STAT BAR (Matches Screenshot 1!)
         ===================================================================== */}
      <div className="w-[90%] max-w-[1400px] mx-auto -mt-10 sm:-mt-12 relative z-10 pb-8 sm:pb-10">
        <div className="iosh-floating-stats rounded-2xl sm:rounded-3xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#ebe5f7] overflow-hidden">
          <div className="iosh-stat-tile p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-[#f3effa] flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-[#a62675]" />
            </div>
            <div>
              <span className="inline-block px-2 py-0.5 rounded bg-[#a62675] text-white text-[10px] font-bold uppercase tracking-wider mb-1">
                Duration
              </span>
              <p className="text-lg font-extrabold text-[#211859] leading-tight">3–4 Days</p>
              <p className="text-xs font-medium text-slate-500">7 Core Modules</p>
            </div>
          </div>

          <div className="iosh-stat-tile p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-[#f3effa] flex items-center justify-center shrink-0">
              <Laptop className="w-5 h-5 text-[#211859]" />
            </div>
            <div>
              <span className="inline-block px-2 py-0.5 rounded bg-[#211859] text-white text-[10px] font-bold uppercase tracking-wider mb-1">
                Training Mode
              </span>
              <p className="text-lg font-extrabold text-[#211859] leading-tight">Online/Offline</p>
              <p className="text-xs font-medium text-slate-500">Free Recorded Classes</p>
            </div>
          </div>

          <div className="iosh-stat-tile p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl font-extrabold text-[#211859] leading-tight">95%</p>
              <p className="text-xs font-semibold text-slate-600">First-Time Pass Rate</p>
            </div>
          </div>

          <div className="iosh-stat-tile p-5 flex items-center gap-4">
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
          SECTION 1: WHY IOSH MANAGING SAFELY®?
         ===================================================================== */}
      <section className="w-full bg-white py-10 sm:py-14 border-t border-b border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#a62675]">
              WHY IOSH MANAGING SAFELY&reg;?
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-[#211859] tracking-tight leading-tight">
              Turn Safety Compliance Into Operational Excellence
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Designed by the Institution of Occupational Safety and Health (IOSH), this flagship
              program bridges the gap between executive policy and everyday shop-floor reality.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyIoshCards.map((card) => {
              const IconComp = card.icon;
              return (
                <div key={card.title} className="iosh-feature-card rounded-2xl p-6 flex flex-col">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${card.iconBg}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#211859]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: WHO SHOULD TAKE IOSH + ASSESSMENT BLUEPRINT
         ===================================================================== */}
      <section className="w-full bg-white py-10 sm:py-14">
        <div className="w-[90%] max-w-[1400px] mx-auto">
          <div className="iosh-dark-card rounded-3xl p-6 sm:p-10 lg:p-12 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                Who Should Take IOSH Managing Safely&reg;?
              </h2>
              <p className="text-xs sm:text-[15px] text-purple-100/90 leading-relaxed max-w-xl">
                No prior health and safety qualifications are required. This course is purpose-built
                for anyone responsible for people, processes, or workspaces:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {targetAudience.map((role) => (
                  <div key={role} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#E0B04A] shrink-0" />
                    <span>{role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="iosh-blueprint-box rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-3.5 pb-3 border-b border-white/10">
                  <div className="w-11 h-11 rounded-xl bg-[#a62675]/30 border border-[#a62675]/60 text-[#E0B04A] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-widest text-purple-200/80">
                      ASSESSMENT BLUEPRINT
                    </p>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      2-Part Practical Evaluation
                    </h3>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs sm:text-[13.5px]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-purple-100/85">1. Knowledge Assessment (30 Qs):</span>
                    <span className="font-bold text-emerald-400 shrink-0">45 Mins (60% Pass)</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-purple-100/85">2. Workplace Risk Project:</span>
                    <span className="font-bold text-emerald-400 shrink-0">2-Week Window</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-1 border-t border-white/10">
                    <span className="text-purple-100/85">Certificate Validity:</span>
                    <span className="font-bold text-amber-300 shrink-0">Lifetime (3-Yr Refresher Rec.)</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: INTERACTIVE CURRICULUM — EXPLORE ALL 7 CORE MODULES
         ===================================================================== */}
      <section className="w-full bg-[#f8f7fc] py-12 sm:py-16 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#a62675]">
              INTERACTIVE CURRICULUM
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#211859]">
              Explore All 7 Core Modules
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Select any module below to inspect learning outcomes, practical exercises, and
              real-world management takeaways.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

            <div className="lg:col-span-5 space-y-2.5">
              {ioshModules.map((mod, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={mod.code}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`iosh-mod-btn w-full rounded-2xl p-3.5 sm:p-4 flex items-center justify-between gap-3 text-left cursor-pointer ${
                      isActive ? 'is-active' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-10 h-10 rounded-xl text-xs font-extrabold flex items-center justify-center shrink-0 ${
                          isActive
                            ? 'bg-white/20 text-amber-300 border border-white/25'
                            : 'bg-[#f3effa] text-[#a62675]'
                        }`}
                      >
                        {mod.code}
                      </span>
                      <div className="min-w-0">
                        <h3 className={`text-sm font-bold truncate ${isActive ? 'text-white' : 'text-[#211859]'}`}>
                          {mod.title}
                        </h3>
                        <p className={`text-[11px] font-medium mt-0.5 ${isActive ? 'text-purple-100' : 'text-slate-500'}`}>
                          {mod.hours}
                        </p>
                      </div>
                    </div>

                    <ChevronRight className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div className="iosh-mod-detail-card rounded-3xl p-6 sm:p-8 space-y-6">

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f3effa] text-[#211859] text-xs font-bold border border-[#e2daf3]">
                    <Compass className="w-3.5 h-3.5 text-[#a62675]" />
                    <span>Module {activeMod.num} of 07</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f8f7fc] text-slate-600 text-xs font-semibold border border-[#ece7f6]">
                    <Clock className="w-3.5 h-3.5 text-[#a62675]" />
                    <span>Study Time: {activeMod.hours}</span>
                  </span>
                </div>

                <div className="space-y-2.5 pb-4 border-b border-[#f0ebf8]">
                  <h3 className="text-2xl sm:text-[26px] font-extrabold text-[#211859]">
                    {activeMod.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {activeMod.desc}
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    KEY LEARNING OUTCOMES
                  </p>
                  <ul className="space-y-2.5">
                    {activeMod.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#211859]">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="iosh-workshop-box rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#211859]">
                      PRACTICAL WORKSHOP EXERCISE:
                    </p>
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {activeMod.workshop}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={activeIdx === 0}
                      onClick={() => setActiveIdx((prev) => Math.max(0, prev - 1))}
                      aria-label="Previous Module"
                      className="w-10 h-10 rounded-xl bg-white border border-[#dcd3ef] text-[#211859] hover:border-[#a62675] flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveIdx((prev) => (prev + 1) % ioshModules.length)}
                      className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold gap-1.5 cursor-pointer"
                    >
                      <span>{activeIdx === ioshModules.length - 1 ? 'First Module' : 'Next Module'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================================================
          OPTIONAL IMAGE SLOTS + ENROLL CTA
         ===================================================================== */}
      {/* <section className="w-full bg-white py-12 sm:py-14 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="iosh-feature-card rounded-2xl p-3 flex flex-col items-center justify-center text-center aspect-square">
              {ioshBadgeImg ? (
                <img src={ioshBadgeImg} alt="IOSH Approved Training Provider 5331" className="w-full h-full object-contain rounded-xl" />
              ) : (
                <div className="w-full h-full border-2 border-dashed border-[#dcd3ef] rounded-xl bg-[#faf9fd] flex flex-col items-center justify-center p-3">
                  <Award className="w-8 h-8 text-[#E0B04A] mb-1.5" />
                  <p className="text-xs font-bold text-[#211859]">IOSH Badge Slot</p>
                  <span className="text-[10px] text-[#a62675] mt-0.5">ioshBadgeImg</span>
                </div>
              )}
            </div>

            <div className="iosh-feature-card rounded-2xl p-3 flex flex-col items-center justify-center text-center aspect-square">
              {ioshCertImg ? (
                <img src={ioshCertImg} alt="IOSH Managing Safely Sample Certificate" className="w-full h-full object-contain rounded-xl" />
              ) : (
                <div className="w-full h-full border-2 border-dashed border-[#dcd3ef] rounded-xl bg-[#faf9fd] flex flex-col items-center justify-center p-3">
                  <ImageIcon className="w-8 h-8 text-[#a62675]/75 mb-1.5" />
                  <p className="text-xs font-bold text-[#211859]">Certificate Slot</p>
                  <span className="text-[10px] text-[#a62675] mt-0.5">ioshCertImg</span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f3effa] border border-[#e2daf3] text-xs font-bold text-[#a62675]">
              <Laptop className="w-3.5 h-3.5" />
              IOSH Approved Training Provider &bull; Centre 5331
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#211859]">
              Ready to Book Your IOSH Managing Safely&reg; Course?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
              Join our upcoming live online batches with expert IOSH tutors, digital study packs,
              and full project assessment guidance across UAE, GCC &amp; India.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={handleBookCourse}
                className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold gap-2 cursor-pointer"
              >
                <span>Book IOSH Course</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section> */}

            {/* =====================================================================
          SECTION 4: INTERACTIVE DIAGNOSTIC & ROI TOOL (Screenshots 1–4 Exact!)
         ===================================================================== */}
      <section className="w-full bg-white py-12 sm:py-16 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto">

          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#a62675]">
              INTERACTIVE DIAGNOSTIC &amp; ROI TOOL
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-[#211859] leading-tight">
              Calculate Your Team&apos;s Safety ROI &amp; Readiness
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Adjust your team size and current incident profile to estimate annual savings from
              proactive safety leadership&mdash;or test your hazard-spotting instincts.
            </p>
          </div>

         <div className="flex justify-center mb-9">
            <div className="iosh-tool-switcher inline-flex flex-nowrap items-center justify-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-2xl max-w-full">
              <button
                type="button"
                onClick={() => setToolTab('roi')}
                className={`iosh-tool-tab inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-sm font-bold whitespace-nowrap cursor-pointer ${
                  toolTab === 'roi' ? 'is-active' : ''
                }`}
              >
                <Calculator className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#a62675] shrink-0" />
                <span>Training ROI Estimator</span>
              </button>

              <button
                type="button"
                onClick={() => setToolTab('quiz')}
                className={`iosh-tool-tab inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-sm font-bold whitespace-nowrap cursor-pointer ${
                  toolTab === 'quiz' ? 'is-active' : ''
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E0B04A] shrink-0" />
                <span>60-Second Risk Quiz</span>
              </button>
            </div>
          </div>

          {/* ================= TAB 1: TRAINING ROI ESTIMATOR ================= */}
          {toolTab === 'roi' ? (
            <div className="iosh-roi-shell rounded-3xl p-6 sm:p-9 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

              {/* LEFT CONTROLS: 2 Sliders + Sector Dropdown */}
              <div className="lg:col-span-6 space-y-6">

                {/* Slider 1: Managers / Supervisors to Train */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="roi-leaders" className="text-xs sm:text-sm font-bold text-[#211859]">
                      Managers / Supervisors to Train
                    </label>
                    <span className="px-3 py-1 rounded-full bg-[#f3effa] text-[#a62675] text-xs font-extrabold border border-[#e2daf3]">
                      {leadersCount} {leadersCount === 1 ? 'Leader' : 'Leaders'}
                    </span>
                  </div>

                  <input
                    id="roi-leaders"
                    type="range"
                    min={1}
                    max={50}
                    value={leadersCount}
                    onChange={(e) => setLeadersCount(Number(e.target.value))}
                    className="iosh-range-input"
                    style={{
                      background: `linear-gradient(to right, #a62675 0%, #211859 ${leaderSliderPct}%, #e5ddf5 ${leaderSliderPct}%, #e5ddf5 100%)`,
                    }}
                  />

                  <div className="flex justify-between text-[11px] font-medium text-slate-400">
                    <span>1 Leader</span>
                    <span>25 Leaders</span>
                    <span>50 Leaders</span>
                  </div>
                </div>

                {/* Slider 2: Total Workforce Supervised */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="roi-workforce" className="text-xs sm:text-sm font-bold text-[#211859]">
                      Total Workforce Supervised
                    </label>
                    <span className="px-3 py-1 rounded-full bg-[#f3effa] text-[#211859] text-xs font-extrabold border border-[#e2daf3]">
                      {workforceCount.toLocaleString()} Employees
                    </span>
                  </div>

                  <input
                    id="roi-workforce"
                    type="range"
                    min={10}
                    max={1000}
                    step={10}
                    value={workforceCount}
                    onChange={(e) => setWorkforceCount(Number(e.target.value))}
                    className="iosh-range-input"
                    style={{
                      background: `linear-gradient(to right, #a62675 0%, #211859 ${staffSliderPct}%, #e5ddf5 ${staffSliderPct}%, #e5ddf5 100%)`,
                    }}
                  />

                  <div className="flex justify-between text-[11px] font-medium text-slate-400">
                    <span>10 Staff</span>
                    <span>500 Staff</span>
                    <span>1,000 Staff</span>
                  </div>
                </div>

                {/* Dropdown: Primary Operational Sector */}
                <div className="space-y-2">
                  <label htmlFor="roi-sector" className="block text-xs sm:text-sm font-bold text-[#211859]">
                    Primary Operational Sector
                  </label>
                  <select
                    id="roi-sector"
                    value={selectedSector}
                    onChange={(e) => setSelectedSector(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-xs sm:text-sm font-semibold text-[#211859] focus:outline-none focus:border-[#a62675] cursor-pointer"
                  >
                    {roiSectors.map((sec) => (
                      <option key={sec.label} value={sec.label}>
                        {sec.label}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* RIGHT OUTPUT CARD: Projected Annual Value + Workdays + Net ROI + Claim Quote */}
              <div className="lg:col-span-6">
                <div className="iosh-roi-result-panel rounded-3xl p-6 sm:p-7 space-y-6">

                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#ebe5f7]">
                    <div>
                      <p className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-widest text-slate-500">
                        PROJECTED ANNUAL RISK REDUCTION VALUE
                      </p>
                      <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-emerald-600 tracking-tight tabular-nums">
                        ${annualRiskReductionValue.toLocaleString()}
                      </p>
                    </div>

                    <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                  </div>

                  {/* 2 Metric Tiles */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="rounded-2xl bg-white border border-[#e6e0f3] p-4 shadow-sm">
                      <p className="text-[11px] font-medium text-slate-500">
                        Est. Lost Workdays Saved
                      </p>
                      <p className="mt-1 text-lg sm:text-xl font-extrabold text-[#211859] tabular-nums">
                        {lostWorkdaysSaved} {lostWorkdaysSaved === 1 ? 'Day' : 'Days'} / yr
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white border border-[#e6e0f3] p-4 shadow-sm">
                      <p className="text-[11px] font-medium text-slate-500">
                        Net Training ROI
                      </p>
                      <p className="mt-1 text-lg sm:text-xl font-extrabold text-[#a62675] tabular-nums">
                        {netTrainingRoi}x Return
                      </p>
                    </div>
                  </div>

                  {/* Bottom Rate Info + Claim Team Quote CTA */}
                  <div className="rounded-2xl bg-[#f3effa] border border-[#e2daf3] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#211859]">
                        {leadersCount >= 5
                          ? 'Corporate Group Discount Unlocked'
                          : 'Individual Fast-Track Rate Available'}
                      </p>
                      <p className="text-[11px] text-slate-600 mt-0.5">
                        Based on training {leadersCount} {leadersCount === 1 ? 'manager' : 'managers'} together.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleBookCourse}
                      className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-5 py-2.5 rounded-xl text-xs font-bold gap-1.5 shrink-0 cursor-pointer"
                    >
                      <span>Claim Team Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              </div>

            </div>
          ) : (
            /* ================= TAB 2: 60-SECOND RISK QUIZ ================= */
            <div className="iosh-roi-shell rounded-3xl p-6 sm:p-9 max-w-4xl mx-auto">
              {quizFinished ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#f3effa] border border-[#e2daf3] text-[#a62675] flex items-center justify-center mx-auto">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#a62675]">
                    60-SECOND READINESS RESULT
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#211859]">
                    You Scored {quizScore} out of {riskQuizQuestions.length}!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    {quizScore === riskQuizQuestions.length
                      ? 'Outstanding safety leadership instincts! Take the IOSH Managing Safely® course to earn your globally recognized credential.'
                      : 'Great start! Our 7-module IOSH Managing Safely® course will sharpen your risk matrix and incident investigation skills.'}
                  </p>

                  <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleRestartQuiz}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#f3effa] hover:bg-[#e5dcf5] text-[#211859] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4 text-[#a62675]" />
                      <span>Retake Quiz</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleBookCourse}
                      className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold gap-2 cursor-pointer"
                    >
                      <span>Book IOSH Course</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Top Bar: Question Progress + Score + 60s Timer */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#f0ebf8]">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#211859]/70">
                      QUESTION {quizIdx + 1} OF {riskQuizQuestions.length}
                    </span>

                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#f3effa] text-[#211859] text-[11px] font-bold">
                        <Clock className="w-3 h-3 text-[#a62675]" />
                        <span>{quizSeconds}s</span>
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#a62675]">
                        SCORE: {quizScore}
                      </span>
                    </div>
                  </div>

                  {/* Question */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#211859] leading-snug">
                    {currentQuestion.question}
                  </h3>

                  {/* 3 Option Cards */}
                  <div className="space-y-3">
                    {currentQuestion.options.map((opt, optIdx) => {
                      const isPicked = selectedOption === optIdx;
                      const isCorrect = optIdx === currentQuestion.correctIndex;
                      const showResult = selectedOption !== null;

                      let stateStyle = '';
                      if (showResult) {
                        if (isCorrect) {
                          stateStyle = '!border-emerald-500 !bg-emerald-50 text-emerald-900 font-semibold';
                        } else if (isPicked && !isCorrect) {
                          stateStyle = '!border-rose-400 !bg-rose-50 text-rose-900';
                        } else {
                          stateStyle = 'opacity-60';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={showResult}
                          onClick={() => handleSelectQuizOption(optIdx)}
                          className={`iosh-quiz-option w-full rounded-xl p-4 text-left text-xs sm:text-sm text-[#211859] flex items-center justify-between gap-3 cursor-pointer ${stateStyle}`}
                        >
                          <span>{opt}</span>
                          {showResult && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {showResult && isPicked && !isCorrect && (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Instant Explanation + Next Question Button */}
                  {selectedOption !== null && (
                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#f8f7fc] border border-[#e6e0f3] rounded-2xl p-4">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        <strong className="text-[#211859]">Key Takeaway:</strong>{' '}
                        {currentQuestion.explanation}
                      </p>

                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-5 py-2.5 rounded-xl text-xs font-bold gap-1.5 shrink-0 cursor-pointer"
                      >
                        <span>
                          {quizIdx + 1 === riskQuizQuestions.length ? 'See Result' : 'Next Question'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

        </div>
      </section>

      {/* =====================================================================
          SECTION 5: CHOOSE YOUR PREFERRED STUDY FORMAT (3 CARDS)
         ===================================================================== */}
      <section className="w-full bg-[#f8f7fc] py-14 sm:py-18 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto">

          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#a62675]">
              FLEXIBLE LEARNING PATHWAYS
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-[#211859] leading-tight">
              Choose Your Preferred Study Format
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              All delivery routes lead to the exact same accredited IOSH Managing Safely&reg;
              certificate, complete with tutor support and official exam fees included.
            </p>
          </div>

          {/* 3 Study Format Cards (Center Card Always Highlighted!) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch pt-2">
            {studyFormats.map((fmt) => {
              const IconComp = fmt.icon;
              return (
                <div
                  key={fmt.key}
                  className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between ${
                    fmt.featured ? 'iosh-format-card-featured' : 'iosh-format-card'
                  }`}
                >
                  {/* Top Center Badge for Highlighted Card */}
                  {fmt.featured && (
                    <span className="iosh-format-badge absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10.5px] font-extrabold uppercase tracking-wider whitespace-nowrap">
                      MOST POPULAR CHOICE
                    </span>
                  )}

                  <div>
                    {/* Top Pill + Corner Icon */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${fmt.pillStyle}`}>
                        {fmt.pill}
                      </span>
                      <IconComp className={`w-5 h-5 shrink-0 ${fmt.iconColor}`} />
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#211859]">
                      {fmt.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13.5px] text-slate-600 leading-relaxed min-h-[60px]">
                      {fmt.desc}
                    </p>

                    {/* Price & Sub-Note */}
                    <div className="mt-5 pb-5 border-b border-[#ece7f6]">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-3xl sm:text-4xl font-extrabold text-[#211859] tracking-tight">
                          {fmt.price}
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                          {fmt.priceUnit}
                        </span>
                      </div>
                      <p className={`mt-1.5 text-xs font-bold ${fmt.subNoteColor}`}>
                        {fmt.subNote}
                      </p>
                    </div>

                    {/* 4 Feature Checkpoints */}
                    <ul className="mt-5 space-y-3">
                      {fmt.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-[13.5px] text-[#211859]">
                          <Check className="w-4 h-4 text-emerald-500 stroke-[2.5] shrink-0 mt-0.5" />
                          <span className="leading-snug">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action CTA Button (Triggers GlobalOfferPopup with IOSH Managing Safely!) */}
                  <div className="mt-7 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent('open-register-popup', {
                            detail: { course: 'IOSH Managing Safely', source: fmt.source },
                          })
                        )
                      }
                      className={`w-full py-3 px-5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                        fmt.featured
                          ? 'brand-glow-btn inline-flex items-center justify-center relative overflow-hidden'
                          : 'iosh-format-outline-btn'
                      }`}
                    >
                      {fmt.btnText}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>      
      {/* =====================================================================
          SECTION 6: UPCOMING 2026–2027 BATCHES (LIVE DB SYNCED!)
         ===================================================================== */}
      <section id="iosh-upcoming-batches" className="iosh-batches-outer w-full py-14 sm:py-18 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto space-y-8">

          {/* Top Bar: Left Heading + Right 3-Tab Filter */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-start gap-3.5">
              <span className="w-1 h-12 rounded-full bg-gradient-to-b from-[#211859] to-[#a62675] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#211859] tracking-tight">
                  Upcoming 2026&ndash;2027 Batches
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Filter and book your preferred learning mode. Learn anytime, anywhere.
                </p>
              </div>
            </div>

            {/* 3-Tab Filter Pill */}
            <div className="iosh-batch-filter-bar inline-flex flex-nowrap items-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-2xl w-fit max-w-full">
              {[
                { key: 'All', label: 'All Batches', icon: Users },
                { key: 'Online', label: 'Online', icon: Laptop },
                { key: 'E-Learning', label: 'E-Learning', icon: GraduationCap },
              ].map((tab) => {
                const TabIcon = tab.icon;
                const isActive = ioshBatchFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setIoshBatchFilter(tab.key)}
                    className={`iosh-batch-filter-btn inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-2 rounded-xl text-[11px] sm:text-xs font-bold whitespace-nowrap cursor-pointer ${
                      isActive ? 'is-active' : ''
                    }`}
                  >
                    <TabIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Outer Glass Stage + 2 Batch Cards */}
          <div className="iosh-batch-stage rounded-3xl p-4 sm:p-6">
            <div
              className={`grid gap-5 sm:gap-6 ${
                visibleBatchCards.length === 1
                  ? 'grid-cols-1 max-w-2xl mx-auto'
                  : 'grid-cols-1 lg:grid-cols-2'
              }`}
            >
              {visibleBatchCards.map((card) => {
                const BadgeIcon = card.badgeIcon;
                const Meta1Icon = card.meta1Icon;
                const Meta2Icon = card.meta2Icon;

                return (
                  <article
                    key={card.key}
                    className="iosh-batch-card rounded-3xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-center"
                  >
                    {/* Left Info & CTA */}
                    <div className="sm:col-span-7 p-6 space-y-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${card.badgeStyle}`}>
                        <BadgeIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>{card.badge}</span>
                      </span>

                      <div>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-[#211859] leading-snug">
                          {card.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {card.subtitle}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#211859]">
                        <span className="inline-flex items-center gap-1.5">
                          <Meta1Icon className="w-4 h-4 text-[#a62675] shrink-0" />
                          <span>{card.meta1Text}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Meta2Icon className="w-4 h-4 text-[#211859] shrink-0" />
                          <span>{card.meta2Text}</span>
                        </span>
                      </div>

                      {card.enquiredCount !== null && (
                        <p className="text-[11px] font-bold text-[#a62675]">
                          Live Enquired: {card.enquiredCount} {card.enquiredCount === 1 ? 'Learner' : 'Learners'}
                        </p>
                      )}

                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            window.dispatchEvent(
                              new CustomEvent('open-register-popup', {
                                detail: { course: 'IOSH Managing Safely', source: card.source },
                              })
                            )
                          }
                          className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold gap-2 cursor-pointer"
                        >
                          <span>{card.btnText}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Right Curved Visual / Image Slot */}
                    <div className="sm:col-span-5 h-full min-h-[190px] sm:min-h-[240px] bg-gradient-to-br from-[#f3effa] via-[#ede6f8] to-[#e6dcf5] sm:rounded-l-[120px] flex items-center justify-center p-5 overflow-hidden">
                      {card.img ? (
                        <img
                          src={card.img}
                          alt={card.title}
                          className="w-full h-full max-h-[200px] object-contain rounded-2xl"
                        />
                      ) : (
                        /* Crisp Cognisphere Brand Laptop Mockup SVG (Until Real Photo Added) */
                        <div className="w-full max-w-[175px] rounded-xl bg-white p-2 shadow-lg border border-[#dcd3ef]">
                          <div className="rounded-lg bg-gradient-to-br from-[#211859] to-[#a62675] aspect-[16/10] flex flex-col items-center justify-center text-white p-3 text-center">
                            {card.key === 'Online' ? (
                              <>
                                <Award className="w-6 h-6 text-amber-300 mb-1" />
                                <span className="text-[10px] font-extrabold tracking-wide">COGNISPHERE</span>
                                <span className="text-[8.5px] text-purple-200 uppercase tracking-widest">ONLINE</span>
                              </>
                            ) : (
                              <div className="w-9 h-9 rounded-full bg-white/20 border border-white/50 flex items-center justify-center">
                                <PlayCircle className="w-5 h-5 text-white" />
                              </div>
                            )}
                          </div>
                          <div className="h-2 w-16 mx-auto mt-1.5 rounded-full bg-[#e5ddf5]" />
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

        </div>
      </section>
{/* =====================================================================
          SECTION 7: VIDEO TESTIMONIALS & GOOGLE REVIEWS
         ===================================================================== */}
      <ReviewsAndFeedback />

  {/*  =====================================================================
         SECTION 8: Frequently Questions section
    ===================================================================== */}
          <section className="faq-stage-bg w-full py-6 sm:py-8 border-t border-[#ece7f6]">
            {/* Subtle Top-Left & Top-Right Dotted Pattern */}
            <div className="faq-dots-pattern hidden md:block absolute top-8 left-8 w-40 h-30 pointer-events-none" aria-hidden="true" />
            <div className="faq-dots-pattern hidden md:block absolute top-8 right-8 w-40 h-30 pointer-events-none" aria-hidden="true" />
            <div className="w-[90%] max-w-[1400px] mx-auto relative z-10">
      
              {/* ================= TOP CENTERED HEADER ================= */}
              <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f3effa] border border-[#e1d7f3] text-[11px] font-bold uppercase tracking-widest text-[#211859]">
                  <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#211859] to-[#a62675] text-white flex items-center justify-center">
                    <HelpCircle className="w-3.5 h-3.5" />
                  </span>
                  <span>FAQ</span>
                </span>
      
                <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#211859] tracking-tight">
                  Frequently Asked Questions &ndash; <span className="text-[#a62675]">NEBOSH</span>
                </h2>
      
                <div className="w-12 h-[3px] rounded-full bg-gradient-to-r from-[#211859] to-[#a62675] mx-auto my-3" />
      
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Find quick answers to common questions about NEBOSH IGC course.
                </p>
              </div>
      
              {/* ================= 2-COLUMN CONTENT: TILTED VISUAL + COMPACT FAQ STACK ================= */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-10 items-center">
      
                {/* LEFT (5 Cols): Tilted Photo + Purple Backing + 2 White Pill Cards */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="faq-photo-wrap relative w-full max-w-[380px] sm:max-w-[420px] py-5 px-2 sm:px-4">
      
                    {/* Tilted Dark Purple/Magenta Backing */}
                    <div
                      aria-hidden="true"
                      className="faq-back-tilt absolute inset-x-4 sm:inset-x-6 top-6 bottom-6 rounded-3xl shadow-xl pointer-events-none"
                    />
      
                    {/* Tilted Foreground Photo Frame */}
                    <div className="faq-photo-tilt relative z-10 rounded-3xl overflow-hidden bg-white aspect-[4/3] w-full flex items-center justify-center">
                      {faqBannerImg ? (
                        <img
                          src={faqBannerImg}
                          alt="NEBOSH Safety Helmet & Industrial Training"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#1b134a] via-[#211859] to-[#5a1f73] flex flex-col items-center justify-center text-center p-6 text-white">
                          <ImageIcon className="w-10 h-10 text-amber-300 mb-2" />
                          <p className="text-sm font-bold">NEBOSH FAQ Visual Slot</p>
                          <span className="text-[11px] text-purple-200 mt-1">
                            Add path in <code className="text-amber-300">faqBannerImg</code>
                          </span>
                        </div>
                      )}
                    </div>
      
                    {/* TOP-LEFT FLOATING WHITE PILL CARD: Your Safety Career / Our Priority */}
                    <div className="faq-float-pill absolute top-0 left-0 sm:-left-3 z-20 rounded-2xl px-3.5 py-2.5 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#211859] to-[#a62675] text-white flex items-center justify-center shrink-0 shadow-sm">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div className="text-left leading-tight">
                        <p className="text-xs sm:text-[13px] font-bold text-[#211859]">Your Safety Career</p>
                        <p className="text-[11px] sm:text-xs font-bold text-[#a62675] mt-0.5">Our Priority</p>
                      </div>
                    </div>
      
                    {/* BOTTOM-LEFT FLOATING WHITE PILL CARD: Get Expert Guidance */}
                    <button
                      type="button"
                      onClick={scrollToRegister}
                      className="faq-float-pill absolute -bottom-1 left-2 sm:left-4 right-4 sm:right-auto z-20 rounded-2xl px-4 py-2.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#f3effa] text-[#211859] border border-[#e1d7f3] flex items-center justify-center shrink-0">
                          <GraduationCap className="w-5 h-5 text-[#211859]" />
                        </div>
                        <div className="leading-tight">
                          <p className="text-xs sm:text-[13px] font-bold text-[#211859]">Get Expert Guidance</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">for your NEBOSH Journey</p>
                        </div>
                      </div>
      
                      <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#a62675] to-[#7c1d63] text-white flex items-center justify-center shrink-0 shadow-sm">
                        <ChevronRight className="w-4 h-4" />
                      </span>
                    </button>
      
                  </div>
                </div>
      
                {/* RIGHT (7 Cols): Compact 6 Accordion Pill Cards (No Extra Gaps!) */}
                <div className="lg:col-span-7 space-y-3">
                  {faqItems.map((item, idx) => {
                    const isOpen = openIndex === idx;
                    return (
                      <div
                        key={item.num}
                        className={`faq-item-card rounded-2xl overflow-hidden ${isOpen ? 'is-open' : ''}`}
                      >
                        {isOpen && <span className="faq-active-bar" aria-hidden="true" />}
      
                        <button
                          type="button"
                          onClick={() => handleToggle(idx)}
                          className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <span
                              className={`w-7 h-7 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 transition-colors ${
                                isOpen
                                  ? 'bg-[#f3effa] text-[#211859] border border-[#dcd3ef]'
                                  : 'bg-[#f3effa] text-[#211859]'
                              }`}
                            >
                              {item.num}
                            </span>
                            <h3 className="text-xl sm:text-2xl font-bold text-[#211859] leading-snug">
                              {item.question}
                            </h3>
                          </div>
      
                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                              isOpen
                                ? 'bg-gradient-to-br from-[#a62675] to-[#7c1d63] text-white shadow-sm'
                                : 'text-[#211859]/75 hover:bg-[#f3effa]'
                            }`}
                          >
                            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </span>
                        </button>
      
                        {isOpen && (
                          <div className="bg-[#f4effb] border-t border-[#eae2f6] px-4 sm:px-5 py-3.5 pl-14 sm:pl-[62px]">
                            <p className="text-xs sm:text-[13.5px] text-[#211859]/85 leading-relaxed">
                              {item.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
            
              </div>
              
            </div>
            <div className="faq-dots-pattern hidden md:block absolute bottom-10 left-8 w-40 h-30 pointer-events-none" aria-hidden="true" />
          </section>
    </div>
  );
}