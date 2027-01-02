import React, { useState, useEffect,useRef  } from 'react';
import { Link } from 'react-router-dom';
import {
  Search, Scale, ClipboardCheck, Globe, CheckCircle2, GraduationCap,
  Clock, Compass, ArrowLeft, ArrowRight, ChevronRight, Image as ImageIcon,
  Award, Laptop, Calendar,ShieldCheck,HelpCircle, Star, AlertTriangle, TrendingUp, RotateCcw, Sparkles, XCircle,
  Check,Infinity as InfinityIcon, ChevronUp ,Video, Users, PlayCircle, 
  ChevronDown, BookOpen, Plus, X,EmiratiDirham ,MapPin, Phone, Copy,
} from 'lucide-react';
import { fetchPublicBatches } from '../api';
import Breadcrumbs from '../Components/Breadcrumbs';
import './Iosh.css';
import '../Pages/NeboshIgc.css';
import ReviewsAndFeedback from '../Components/ReviewsAndFeedback';
// Image Slots (
const ioshHeroImg = '';   // <-- Top-Right Hero Banner Image Slot (e.g. '/Course/iosh-banner.webp')
// const ioshBadgeImg = '';  // <-- Bottom IOSH Approved Provider 5331 Badge Slot
// const ioshCertImg = '';   // <-- Bottom IOSH Sample Certificate Slot
const ioshOnlineBatchImg = '/IOSH/Online.png';  
const ioshELearningBatchImg = '/IOSH/E-Learning.png'; 
const faqBannerImg = '/Course/Dubai-Nebosh.png'; 
const ioshDurationImg = '/IOSH/Cource-Duration.png';
const ioshCertImg = '/IOSH/certificate.jpeg'; // <-- Sample IOSH Certificate Image Slot


const WHATSAPP_NUMBER = '971523764712';
const WHATSAPP_MSG = 'Hi Cognisphere MC, I would like to know more about the IOSH Managing Safely Course.';

// 1. Section 1 Cards
// 1. Section 1 Cards (Top 4 + Extra 3 View More)

const ioshQuickNav = [
  { id: 'iosh-modules', label: 'Syllabus', icon: BookOpen },
  { id: 'iosh-duration', label: 'Course Duration', icon: Clock },
  { id: 'iosh-assessment', label: 'Certificate', icon: Award },
  { id: 'iosh-quiz', label: 'Quiz', icon: ClipboardCheck },
  { id: 'iosh-career', label: 'Career Scope', icon: TrendingUp },
  { id: 'iosh-formats', label: 'Learning Options', icon: Laptop },
  { id: 'iosh-upcoming-batches', label: 'Upcoming Batches', icon: Calendar },
  { id: 'iosh-why', label: 'Why Cognisphere', icon: ShieldCheck },
  { id: 'iosh-review', label: 'Review', icon: Star },
];

const whyIoshCards = [
  {
    icon: ShieldCheck,
    iconBg: 'bg-[#f3effa] text-[#211859]',
    title: 'Approved IOSH Training Provider (5331)',
    desc: 'Training delivered through the appropriate IOSH-approved arrangements.',
  },
  {
    icon: Laptop,
    iconBg: 'bg-emerald-50 text-emerald-600',
    title: 'Flexible Learning',
    desc: 'Choose online training or e-learning based on your requirements.',
  },
  {
    icon: Award,
    iconBg: 'bg-amber-50 text-amber-600',
    title: 'Expert Trainer Guidance',
    desc: 'Learn with guidance from experienced safety trainers.',
  },
  {
    icon: PlayCircle,
    iconBg: 'bg-pink-50 text-[#a62675]',
    title: 'Digital Learning Resources',
    desc: 'Access structured course materials to support your studies.',
  },
];

const whyIoshExtraCards = [
  {
    icon: ClipboardCheck,
    iconBg: 'bg-[#f3effa] text-[#211859]',
    title: 'Assessment Support',
    desc: 'Receive guidance to prepare for the required assessments.',
  },
  {
    icon: TrendingUp,
    iconBg: 'bg-emerald-50 text-emerald-600',
    title: 'Professional Development',
    desc: 'Strengthen your understanding of workplace safety management.',
  },
  {
    icon: HelpCircle,
    iconBg: 'bg-pink-50 text-[#a62675]',
    title: 'Learner Assistance',
    desc: 'Get support throughout your learning journey.',
  },
];

// 2. Section 2 Audience
const targetAudience = [
  'Team Leaders & Shift Supervisors',
  'Operations & Facility Managers',
  'Project & Site Engineers',
  'HR, Compliance & Office Heads',
];

// 3. Section -1 Interactive 7 Core Modules
const ioshModules = [
  {
    code: 'M01',
    num: '01',
    title: 'Introducing Managing Safely',
    hours: '1.5 Hours',
    desc: 'Some managers may see safety and health as an add-on to their role – even an intrusion. This first module makes it clear that managers are accountable for their teams and makes a persuasive case for managing safely.',
    workshop: 'Case-study workshop analyzing the true hidden costs of workplace incidents.',
  },
  {
    code: 'M02',
    num: '02',
    title: 'Assessing Risks',
    hours: '3.5 Hours',
    desc: 'Defining and demystifying ‘risk’ and ‘risk assessment’. Introducing risk assessments and a simple scoring system. A series of assessments for delegates to carry out.',
    workshop: 'Hands-on 5×5 risk matrix scoring exercise based on real UAE/GCC worksite scenarios.',
  },
  {
    code: 'M03',
    num: '03',
    title: 'Controlling Risks',
    hours: '3.0 Hours',
    desc: 'Reducing risks, concentrating on the best techniques to control key risks and how to choose the right method.',
    workshop: 'Group exercise re-engineering high-risk tasks using engineering & administrative controls.',
  },
  {
    code: 'M04', 
    num: '04',
    title: 'Understanding Responsibilities',
    hours: '2.5 Hours',
    desc: 'The demands of the law and how the legal system works. The course is adaptable for those working in countries with differing guidelines and/or laws: delegates receive guidance on the relevant information they need to gather in a safety and health management system',
    workshop: 'Interactive legal & leadership accountability review across real supervisory scenarios.',
  },
  {
    code: 'M05',
    num: '05',
    title: 'Understanding Hazards',
    hours: '4.5 Hours',
    desc: 'A topic-by-topic treatment of all the main issues any operation has to deal with – aggression and violence, asbestos, bullying, chemicals, computer workstations, confined spaces, drugs and alcohol, electricity, fire, getting in and out, heights, housekeeping, lighting, manual handling, noise, plant and machinery, radiation, slips and trips, stress, temperature, vehicles and transport, and vibration.',
    workshop: 'Multi-hazard spot-the-risk simulation covering construction, warehouse, and office zones.',
  },
  {
    code: 'M06',
    num: '06',
    title: 'Investigating Incidents',
    hours: '2.5 Hours',
    desc: 'Why incidents should be investigated. Why things go wrong and how to carry out an investigation when they do.',
    workshop: 'Root-cause tree investigation workshop analyzing a realistic workplace near-miss.',
  },
  {
    code: 'M07',
    num: '07',
    title: 'Measuring Performance',
    hours: '2.0 Hours',
    desc: 'How checking performance can help to improve safety and health. How to develop basic performance indicators and get to grips with auditing and proactive and reactive measures.',
    workshop: 'Safety KPI scorecard design & workplace audit checklist review exercise.',
  },
];

// 60-Second Safety Readiness Quiz (5 Questions)
const readinessQuizQuestions = [
  {
    question: 'What is the first step in conducting a workplace risk assessment?',
    options: [
      'Identify hazards',
      'Purchase PPE',
      'Report employee attendance',
    ],
    correctIndex: 0,
  },
  {
    question: 'What is the main purpose of risk control measures?',
    options: [
      'Increase production speed',
      'Eliminate or reduce workplace risks',
      'Reduce employee training time',
    ],
    correctIndex: 1,
  },
  {
    question: 'What should a manager do after a workplace incident?',
    options: [
      'Ignore minor incidents',
      'Investigate the incident and identify its causes',
      'Resume work without reviewing the incident',
    ],
    correctIndex: 1,
  },
  {
    question: 'Why is monitoring workplace safety performance important?',
    options: [
      'To identify areas requiring improvement',
      'To increase paperwork',
      'To avoid workplace inspections',
    ],
    correctIndex: 0,
  },
  {
    question: 'Who is responsible for maintaining workplace safety?',
    options: [
      'Only the Safety Officer',
      'Only senior management',
      'Everyone has a role, with defined management responsibilities',
    ],
    correctIndex: 2,
  },
];

// 6. Section 5: Choose Your Preferred Study Format (Exact Screenshots 1 & 2 Content)
const studyFormats = [
  {
    key: 'elearning',
    pill: '100% flexible study anytime, anywhere',
    pillStyle: 'bg-[#f3effa] text-[#211859] border border-[#e2daf3]',
    icon: Laptop,
    iconColor: 'text-slate-400',
    title: 'Self-Paced E-Learning',
    desc: 'Study anytime, anywhere at your own pace with interactive animations and dedicated tutor feedback.',
    price: 'XXX',
    priceUnit: '/ delegate (all-inclusive)',
    subNote: 'Instant access upon enrollment',
    subNoteColor: 'text-emerald-600',
    features: [
      { label: 'Schedule', text: '100% flexible—study anytime, anywhere' },
      { label: 'Instruction', text: 'Interactive digital modules & multimedia lessons' },
      { label: 'Interaction', text: 'Independent learning with trainer support access' },
      { label: 'Best For', text: 'Working professionals with shifting or busy schedules' },
    ],
    btnText: 'Enroll in E-Learning',
    source: 'iosh_elearning',
    featured: true,
  },
  {
    key: 'virtual',
    pill: 'Fixed Live Virtua Sessions',
    pillStyle: 'bg-[#f3effa] text-[#a62675] border border-[#e2daf3]',
    icon: Video,
    iconColor: 'text-[#a62675]',
    title: 'Live Online Course',
    desc: 'Real-time instructor-led workshops, breakout group exercises, and live Q&A without travel costs.',
    price: 'XXX',
    priceUnit: '/ delegate (all-inclusive)',
    subNote: '3 Consecutive Days (09:00 – 16:30)',
    subNoteColor: 'text-[#a62675]',
    features: [
      { label: 'Schedule', text: 'Fixed live virtual sessions' },
      { label: 'Instruction', text: 'Real-time guidance from experienced trainers' },
      { label: 'Interaction', text: 'Live Q&A and group discussions' },
      { label: 'Best For', text: 'Learners who prefer classroom-style structure' },
    ],
    btnText: 'Reserve Virtual Seat',
    source: 'iosh_virtual',
    featured: false,
  },
];

const courseLocations = [
  { name: 'IOSH Course in Dubai', slug: 'Dubai', path:'/iosh-course-dubai' },
  { name: 'IOSH Course in Abu Dhabi', slug: 'abu-dhabi', path:'/iosh-course-abu-dhabi' },
  { name: 'IOSH Course in Fujairah', slug: 'Fujairah', path:'/iosh-course-fujairah' },
  { name: 'IOSH Course in Ras AI Khaimah', slug: 'Ras AI Khaimah', path:'/iosh-course-rak' },
  { name: 'IOSH Course in Sharjah', slug: 'Sharjah', path:'/iosh-course-sharjah' },
  { name: 'IOSH Course in Ajman', slug: 'Ajman', path:'/iosh-course-ajman' },
];

const regionTabs = ['All', 'UAE'];
const regionalContacts = [
  { city: 'Dubai', region: 'UAE', phone: '+971 52 376 4712' },
  { city: 'Abu Dhabi', region: 'UAE', phone: '+971 52 376 4712' },
  { city: 'Ajman', region: 'UAE', phone: '+971 52 376 4712' },
  { city: 'Fujairah', region: 'UAE', phone: '+971 52 376 4712' },
  { city: 'Ras AI Khaimah', region: 'UAE', phone: '+971 52 376 4712' },
  { city: 'Sharjah', region: 'UAE', phone: '+971 52 376 4712' },
  { city: 'Umm Al Quwain', region: 'UAE', phone: '+971 52 376 4712' },
];

  const faqItems = [
  {
    num: '01',
    question: 'Can I complete the IOSH Managing Safely Course in Umm Al Quwain? ',
    answer:'Yes. You can choose suitable online training or e-learning arrangements through Cognisphere in Umm Al Quwain, subject to the available approved delivery options',
  },
  {
    num: '02',
    question: 'What is the duration of IOSH Managing Safely training in Umm Al Quwain?',
    answer:'The traditional course is typically delivered from three days of structured learning in Umm Al Quwain. Actual online or e-learning schedules may vary depending on the delivery arrangement.',
  },
  {
    num: '03',
    question: 'Does IOSH Managing Safely include an examination?',
    answer:
      'The programme includes a knowledge assessment and a practical risk assessment exercise. Learners must meet the required assessment standards to achieve the certificate.',
  },
  {
    num: '04',
    question: 'What certificate will I receive after completing IOSH Managing Safely?',
    answer:'Successful learners receive the IOSH Managing Safely certificate after fulfilling the applicable assessment and certification requirements.',
  },
  {
    num: '05',
    question: 'What is the difference between IOSH Managing Safely and NEBOSH IGC?',
    answer:'IOSH Managing Safely focuses primarily on providing managers and supervisors with practical knowledge of workplace safety management. NEBOSH International General Certificate offers more extensive occupational health and safety education and is designed for individuals developing their careers in health and safety in Umm Al Quwain and accross UAE.',
  },
  {
    num: '06',
    question: 'Can IOSH Managing Safely help me become a Safety Officer in Umm Al Quwain?',
    answer:
      'The course can improve your understanding of workplace safety, but it does not independently establish professional competence or guarantee employment as a Safety Officer in Umm Al Quwain. Additional qualifications, experience and relevant skills may be required.',
  },
];
const careerSupportRoles = [
  'Safety Supervisors.',
  'HSE Officers.',
  'Construction Supervisors.',
  'Production Supervisors.',
  'Operations Managers.',
  'Warehouse Managers.',
  'Engineering Supervisors.',
  'Department Managers.',
];

export default function IoshUmmAlQuwain() {
    const [activeIdx, setActiveIdx] = useState(0);

    const [showMoreWhy, setShowMoreWhy] = useState(false);

    const [assessmentTab, setAssessmentTab] = useState('knowledge');
    const [showCertModal, setShowCertModal] = useState(false);
    const [regionTab, setRegionTab] = useState('All');
  const [copiedCity, setCopiedCity] = useState(null);

  const visibleContacts =
    regionTab === 'All'
      ? regionalContacts
      : regionalContacts.filter((c) => c.region === regionTab);

  const handleCopyPhone = (city, phone) => {
    navigator.clipboard.writeText(phone);
    setCopiedCity(city);
    setTimeout(() => setCopiedCity(null), 1500);
  };
    const activeMod = ioshModules[activeIdx];

    const moduleDetailRef = useRef(null);

  const handleSelectModule = (idx) => {
    setActiveIdx(idx);
    // Mobile / Tablet stacked view-auto scroll in syllabus
    if (window.innerWidth < 1024 && moduleDetailRef.current) {
      setTimeout(() => {
        const yOffset = -90; // Sticky Navbar mela marakkama irukka gap
        const y =
          moduleDetailRef.current.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }, 60);
    }
  };

  const [activeQuickNav, setActiveQuickNav] = useState(ioshQuickNav[0].id);

  const handleQuickNavClick = (id) => {
    setActiveQuickNav(id);
    const targetEl = document.getElementById(id);
    if (targetEl) {
      const yOffset = -90; // Sticky Navbar height gap
      const y = targetEl.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Auto-highlight active pill while scrolling
  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = ioshQuickNav.length - 1; i >= 0; i--) {
        const el = document.getElementById(ioshQuickNav[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveQuickNav(ioshQuickNav[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

    // Standalone 60-Second Safety Readiness Quiz (5 Questions)
  const [readyQuizIdx, setReadyQuizIdx] = useState(0);
  const [readyAnswers, setReadyAnswers] = useState(
    () => Array(readinessQuizQuestions.length).fill(null)
  );
  const [readySeconds, setReadySeconds] = useState(60);
  const [readyTimerActive, setReadyTimerActive] = useState(false);
  const [readyFinished, setReadyFinished] = useState(false);

  useEffect(() => {
    if (!readyTimerActive || readyFinished) return;
    const timer = setInterval(() => {
      setReadySeconds((prev) => {
        if (prev <= 1) {
          setReadyFinished(true);
          setReadyTimerActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [readyTimerActive, readyFinished]);

  const currentReadyQuestion = readinessQuizQuestions[readyQuizIdx];
  const readyProgressPct = ((readyQuizIdx + 1) / readinessQuizQuestions.length) * 100;
  const readyScore = readyAnswers.reduce(
    (acc, ans, idx) => (ans === readinessQuizQuestions[idx].correctIndex ? acc + 1 : acc),
    0
  );
  

  const handleSelectReadyOption = (optIdx) => {
    if (readyFinished) return;
    if (!readyTimerActive) setReadyTimerActive(true);
    setReadyAnswers((prev) => {
      const updated = [...prev];
      updated[readyQuizIdx] = optIdx;
      return updated;
    });
  };

  const handleReadyPrev = () => {
    if (readyQuizIdx > 0) setReadyQuizIdx((prev) => prev - 1);
  };

  const handleReadyNext = () => {
    if (!readyTimerActive) setReadyTimerActive(true);
    if (readyQuizIdx + 1 >= readinessQuizQuestions.length) {
      setReadyFinished(true);
      setReadyTimerActive(false);
    } else {
      setReadyQuizIdx((prev) => prev + 1);
    }
  };

  const handleRestartReadyQuiz = () => {
    setReadyQuizIdx(0);
    setReadyAnswers(Array(readinessQuizQuestions.length).fill(null));
    setReadySeconds(60);
    setReadyTimerActive(false);
    setReadyFinished(false);
  };
    
    // FAQ
    const [openIndex, setOpenIndex] = useState(0);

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
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] sm:text-xs font-semibold tracking-wide text-purple-100">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span>IOSH Managing Safely - Version 5.0</span>
              </span>

              <h1 className="block iosh-hero-fade-text text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.12] tracking-tight text-white">
                Professional IOSH Course in Umm Al Quwain for Individuals and Companies
              </h1>

              <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed max-w-xl">
               Looking for a recognised IOSH course in Umm Al Quwain to strengthen your workplace health and safety knowledge? Cognisphere Management and Consultancy offers professional IOSH training designed to help individuals, and companies, understand workplace hazards, assess risks and implement effective safety practices.
              </p>
              <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed max-w-xl">
               Explore course details, including the IOSH Managing Safely syllabus, training options, fees, assessment process and certification requirements. Choose a learning option that suits your schedule and take a step towards developing your health and safety skills.
              </p>

              {/* 3 Hero Buttons: Upcoming Batches | Enroll | WhatsApp Icon Only */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <a
                  href="#iosh-upcoming-batches"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('iosh-upcoming-batches')?.scrollIntoView({ behavior: 'smooth' });
                   }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-white text-[#211859] hover:bg-amber-300 text-xs sm:text-sm font-bold tracking-wide shadow-lg transition-colors"
                >
                  <Calendar className="w-4 h-4 text-[#a62675]" />
                  <span>Upcoming Batches</span>
                </a>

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
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="iosh-banner-frame rounded-3xl p-2 sm:p-2.5 w-full max-w-[1000px]">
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
              <p className="text-lg font-bold text-[#211859] leading-tight">3–4 Days</p>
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
              <p className="text-lg font-bold text-[#211859] leading-tight">Online/Offline</p>
              <p className="text-xs font-medium text-slate-500">Free Recorded Classes</p>
            </div>
          </div>

          <div className="iosh-stat-tile p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl font-bold text-[#211859] leading-tight">99%</p>
              <p className="text-xs font-semibold text-slate-600">High Pass Rate</p>
            </div>
          </div>

          <div className="iosh-stat-tile p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-amber-50 text-[#E0B04A] flex items-center justify-center shrink-0">
              <Star className="w-5 h-5 fill-[#E0B04A]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <p className="text-xl font-bold text-[#211859] leading-tight">4.8/5</p>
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
          QUICK SECTION NAVIGATION DOCK (COMPACT — FITS INSIDE BOX ON WEB & MOBILE)
         ===================================================================== */}
      <nav aria-label="IOSH Page Sections" className="iosh-quick-nav-wrap w-full py-2.5">
        <div className="w-[95%] max-w-[1400px] mx-auto">
          <div className="iosh-quick-nav-dock rounded-2xl p-2.5 sm:p-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:flex-wrap lg:items-center lg:justify-center gap-1.5">
              {ioshQuickNav.map((item) => {
                const Icon = item.icon;
                const isActive = activeQuickNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleQuickNavClick(item.id)}
                    className={`iosh-quick-nav-item w-full lg:w-auto inline-flex items-center justify-start lg:justify-center gap-1.5 px-4.5 py-2.5 rounded-xl text-[12px] sm:text-[14px] font-bold leading-tight text-left lg:whitespace-nowrap cursor-pointer ${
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
          SECTION 1: INTERACTIVE CURRICULUM — EXPLORE ALL 7 CORE MODULES
         ===================================================================== */}
      <section id="iosh-modules" className="w-full bg-[#f8f7fc] py-12 sm:py-16 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto">

          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#a62675]">
              INTERACTIVE CURRICULUM
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#211859]">
               IOSH Managing Safely Course Syllabus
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
                    onClick={() => handleSelectModule(idx)}
                    className={`iosh-mod-btn w-full rounded-2xl p-3.5 sm:p-4 flex items-center justify-between gap-3 text-left cursor-pointer ${
                      isActive ? 'is-active' : ''
                    }`}
                  >
                    <div ref={moduleDetailRef} className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-10 h-10 rounded-xl text-xs font-bold flex items-center justify-center shrink-0 ${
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
                  <h3 className="text-2xl sm:text-[26px] font-bold text-[#211859]">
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
         Section 3: COURSE DURATION SECTION
         ===================================================================== */}
      <section id= "iosh-duration" className="iosh-duration-outer relative w-full py-14 sm:py-20 overflow-hidden border-t border-[#ece7f6]">
        {/* Subtle Ambient Background Arcs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-10 w-[460px] h-[460px] rounded-full border border-[#e3dbf5]/70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 top-28 w-[340px] h-[340px] rounded-full border border-[#e9d7ee]/60"
        />

        <div className="relative w-[90%] max-w-[1320px] mx-auto">
          {/* Top 2-Column Row: Curved Picture (Left) + Heading Content (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">

            {/* LEFT: Picture Area with Curved Arch Halo & Bottom Mist Blur */}
            <div className="lg:col-span-5 relative">
              {/* Outer Curved Halo Ribbon behind photo */}
              <div
                aria-hidden="true"
                className="iosh-duration-curve-halo absolute -top-3 -right-4 sm:-right-6 bottom-4 left-3 pointer-events-none"
              />

              {/* Curved Image Frame */}
              <div className="iosh-duration-img-frame relative w-full h-[290px] sm:h-[340px] lg:h-[370px] overflow-hidden">
                {ioshDurationImg ? (
                  <img
                    src={ioshDurationImg}
                    alt="IOSH Managing Safely 3 Days Course Duration"
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  /* Clean 3-Days Calendar Fallback Mockup (Until Real Photo Added) */
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 pb-16 bg-gradient-to-br from-[#ede7f9] via-[#f4effb] to-[#e4dcf4]">
                    <div className="relative w-52 sm:w-56 rounded-2xl bg-white shadow-[0_18px_40px_rgba(33,24,89,0.14)] border border-[#e3daf4] overflow-hidden">
                      {/* Calendar Top Rings */}
                      <div className="h-7 bg-gradient-to-r from-[#211859] to-[#a62675] flex items-center justify-evenly px-5">
                        {[0, 1, 2, 3, 4].map((ring) => (
                          <span
                            key={ring}
                            className="w-2.5 h-4 -mt-3 rounded-full bg-white border-2 border-[#211859]"
                          />
                        ))}
                      </div>
                      {/* Calendar Body */}
                      <div className="px-5 py-5 text-center space-y-2">
                        <div className="w-9 h-9 mx-auto rounded-full bg-[#f3effa] flex items-center justify-center text-[#211859]">
                          <Clock className="w-5 h-5 text-[#a62675]" />
                        </div>
                        <p className="text-3xl sm:text-4xl font-black tracking-tight text-[#211859]">
                          3 DAYS
                        </p>
                        <span className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-[#211859] to-[#a62675] text-[11px] font-bold text-white shadow-sm">
                          Course Duration
                        </span>
                        <div className="w-16 h-[2px] mx-auto bg-[#e3daf4] mt-2" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Smooth Fade + Blur Overlay (Melts seamlessly behind cards) */}
                <div
                  aria-hidden="true"
                  className="iosh-duration-bottom-blur pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-32"
                />
              </div>
            </div>

            {/* RIGHT: Badge + Divider + Dots + Bold Heading + Description */}
            <div className="lg:col-span-7 space-y-5 lg:pl-4 pb-4 lg:pb-12">
              {/* Top Pill + Thin Line + 3 Decorative Dots */}
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#dfd5f2] shadow-sm text-xs font-bold text-[#211859] shrink-0">
                  <ShieldCheck className="w-4 h-4 text-[#a62675]" />
                  <span>IOSH Managing Safely Course Duration</span>
                </span>
                <span className="h-[1px] flex-1 bg-[#dcd3ef] hidden sm:block" />
              </div>

              {/* Main Headline */}
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#211859] leading-[1.15] tracking-tight">
                 How Long Does the IOSH Course Take in Umm Al Quwain?
                </h2>
                <div className="w-12 h-1 rounded-full bg-gradient-to-r from-[#a62675] to-[#211859]" />
              </div>

              {/* Description Paragraph */}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                The IOSH Managing Safely Course is typically delivered over three days of classroom in Umm Al Quwain or equivalent structured online or e-learning, depending on the training arrangement.
              </p>
            </div>
          </div>

          {/* Middle Row: 2 Floating White Glass Cards (Bridging Up Into Image Bottom Blur) */}
          <div className="relative z-20 -mt-6 sm:-mt-10 lg:-mt-14 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {/* Card 1: Flexible Learning */}
            <article className="iosh-duration-card rounded-2xl p-5 sm:p-6 flex items-center gap-5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#f3effa] border border-[#e3daf4] flex items-center justify-center shrink-0">
                <Laptop className="w-6 h-6 sm:w-7 sm:h-7 text-[#211859]" />
              </div>
              <span className="w-[1px] self-stretch bg-[#e3daf4] shrink-0" />
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-[#211859]">
                  Flexible Learning
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  With Cognisphere&apos;s online and e-learning options, learners can access flexible study arrangements while completing the required learning activities and assessments.
                </p>
              </div>
            </article>

            {/* Card 2: Plan Your Schedule */}
            <article className="iosh-duration-card rounded-2xl p-5 sm:p-6 flex items-center gap-5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#fdf2f8] border border-[#f2d6e7] flex items-center justify-center shrink-0">
                <Calendar className="w-6 h-6 sm:w-7 sm:h-7 text-[#a62675]" />
              </div>
              <span className="w-[1px] self-stretch bg-[#e3daf4] shrink-0" />
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-[#211859]">
                  Plan Your Schedule
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  The actual completion schedule may vary depending on the selected learning option,
                  training timetable and individual study progress.
                </p>
              </div>
            </article>
          </div>

          {/* Bottom Full-Width Gradient CTA Banner */}
          <div className="relative z-20 mt-6">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent('open-register-popup', {
                    detail: { course: 'IOSH Managing Safely', source: 'iosh_duration_advisor' },
                  })
                )
              }
              className="iosh-duration-cta w-full rounded-2xl px-5 sm:px-7 py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
            >
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <span className="w-[1px] h-7 bg-white/30 shrink-0 hidden sm:block" />
                <p className="text-xs sm:text-[15px] font-semibold text-white leading-snug">
                  Contact our course advisors for the latest batch schedules and available learning
                  arrangements.
                </p>
              </div>

              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/55 flex items-center justify-center text-white shrink-0 group-hover:bg-white group-hover:text-[#211859] transition-colors">
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
            </button>
          </div>
        </div>
      </section>


{/* =====================================================================
          ASSESSMENT & CERTIFICATE SECTION (LEFT CERT PREVIEW + RIGHT TAB PANEL)
         ===================================================================== */}
      <section id="iosh-assessment" className="w-full py-14 sm:py-18 bg-[#faf9fd] border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1320px] mx-auto space-y-8">

          {/* Top Left-Aligned Heading & Description */}
          <div className="max-w-4xl space-y-3">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#211859] tracking-tight leading-tight">
              IOSH Managing Safely Assessment and Certificate
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              The IOSH Managing Safely programme in Umm Al Quwain includes assessments designed to evaluate a learner's understanding of workplace health and safety management principles.
            </p>
          </div>

          {/* Main 2-Column Rounded Card */}
          <div className="iosh-assess-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-[#e9e2f6]">

            {/* LEFT COLUMN: Certificate Preview + View Certificate Button */}
            <div className="lg:col-span-4 xl:col-span-3 p-6 sm:p-7 flex flex-col items-center justify-center gap-5 bg-gradient-to-b from-[#faf8fe] to-white border-b lg:border-b-0 border-[#e9e2f6]">
              {/* Portrait Certificate Frame */}
              <button
                type="button"
                onClick={() => setShowCertModal(true)}
                className="iosh-cert-frame w-[185px] sm:w-[200px] rounded-xl p-2 cursor-pointer text-left"
                title="Click to enlarge certificate"
              >
                {ioshCertImg ? (
                  <img
                    src={ioshCertImg}
                    alt="IOSH Managing Safely Sample Certificate"
                    className="w-full aspect-[3/4] object-cover rounded-lg"
                  />
                ) : (
                  /* Clean IOSH Sample Certificate Mockup (Until Real Certificate Image Added) */
                  <div className="w-full aspect-[3/4] rounded-lg bg-gradient-to-b from-[#f7f4fc] via-white to-[#f4effa] border border-[#e5ddf5] overflow-hidden flex flex-col justify-between p-3.5 relative">
                    {/* Top Corner Accent Shapes */}
                    <div className="absolute top-0 inset-x-0 h-12 bg-gradient-to-r from-[#211859] via-[#5c1e69] to-[#a62675] clip-path-cert">
                      <div className="px-3 pt-2.5 flex items-center justify-between text-white">
                        <span className="text-[11px] font-black tracking-wider">IOSH</span>
                        <Award className="w-4 h-4 text-amber-300" />
                      </div>
                    </div>

                    <div className="pt-12 space-y-1.5">
                      <p className="text-[9.5px] font-extrabold text-[#211859] leading-tight">
                        IOSH Managing Safely&reg;
                      </p>
                      <p className="text-[7.5px] font-semibold text-[#a62675] leading-tight">
                        Approved Training Provider 5331
                      </p>
                      <div className="pt-2 space-y-0.5">
                        <p className="text-[7px] text-slate-500">This is to certify that</p>
                        <p className="text-[10px] font-extrabold text-[#211859]">Your Name</p>
                        <p className="text-[6.8px] text-slate-500 leading-snug">
                          successfully completed the IOSH Managing Safely training &amp; assessment
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#e7dff6] flex items-end justify-between">
                      <div>
                        <div className="w-12 h-[1px] bg-[#211859]/40 mb-1" />
                        <p className="text-[6.5px] font-bold text-[#211859]">Cognisphere MC</p>
                        <p className="text-[6px] text-slate-400">Authorized Signatory</p>
                      </div>
                      <div className="w-7 h-7 rounded bg-[#211859]/10 border border-[#211859]/20 flex items-center justify-center">
                        <ShieldCheck className="w-4 h-4 text-[#a62675]" />
                      </div>
                    </div>
                  </div>
                )}
              </button>

              {/* + View Certificate Pill Button */}
              <button
                type="button"
                onClick={() => setShowCertModal(true)}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-[#a62675]/45 text-xs sm:text-sm font-bold text-[#211859] shadow-sm hover:border-[#a62675] hover:bg-[#f6f2fb] hover:text-[#a62675] transition-all cursor-pointer"
              >
                <span className="w-4 h-4 rounded-full bg-gradient-to-r from-[#211859] to-[#a62675] text-white flex items-center justify-center shrink-0">
                  <Plus className="w-3 h-3" />
                </span>
                <span>View Certificate</span>
              </button>
            </div>

            {/* RIGHT COLUMN: Pill Tab Switcher + Horizontal Divider + Tab Details */}
            <div className="lg:col-span-8 xl:col-span-9 p-6 sm:p-8 flex flex-col justify-start">
              {/* Top Pill Tabs */}
              <div className="flex flex-nowrap items-center gap-2 sm:gap-3 pb-5 border-b border-[#ece7f6] overflow-x-auto">
                <button
                  type="button"
                  onClick={() => setAssessmentTab('knowledge')}
                  className={`iosh-assess-tab inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-[11px] sm:text-sm font-bold whitespace-nowrap cursor-pointer ${
                    assessmentTab === 'knowledge' ? 'is-active' : ''
                  }`}
                >
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>Knowledge Assessment</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAssessmentTab('practical')}
                  className={`iosh-assess-tab inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-[11px] sm:text-sm font-bold whitespace-nowrap cursor-pointer ${
                    assessmentTab === 'practical' ? 'is-active' : ''
                  }`}
                >
                  <AlertTriangle
                    className={`w-4 h-4 shrink-0 ${
                      assessmentTab === 'practical' ? 'text-amber-300' : 'text-[#a62675]'
                    }`}
                  />
                  <span>Practical Risk Assessment</span>
                </button>
              </div>

              {/* Active Tab Content */}
              {assessmentTab === 'knowledge' ? (
                <div className="pt-6 space-y-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#211859]">
                    Knowledge Assessment
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                    An assessment to evaluate your understanding of the course topics, including risk assessment, hazard identification, incident investigation and safety management responsibilities.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f6f4fb] border border-[#e3dbf4] text-xs font-semibold text-[#211859]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#a62675]" />
                      <span>Covers All 7 Core Modules</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f6f4fb] border border-[#e3dbf4] text-xs font-semibold text-[#211859]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Trainer Guidance Included</span>
                    </span>
                  </div>
                </div>
              ) : (
                <div className="pt-6 space-y-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#211859]">
                    Practical Risk Assessment
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                   A practical workplace risk assessment task that allows you to demonstrate your ability to identify hazards, evaluate risks and recommend suitable control measures.
                  </p>
                   <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                    Upon successfully meeting the assessment requirements, learners receive the IOSH Managing Safely certificate, subject to the awarding body's certification procedures.
                  </p>
                   <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                    The qualification provides evidence of your training in managing workplace health and safety responsibilities.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f6f4fb] border border-[#e3dbf4] text-xs font-semibold text-[#211859]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#a62675]" />
                      <span>Real Workplace Application</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f6f4fb] border border-[#e3dbf4] text-xs font-semibold text-[#211859]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>IOSH Certificate Upon Completion</span>
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Certificate Zoom Modal */}
      {showCertModal && (
        <div
          className="fixed inset-0 z-50 bg-[#211859]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowCertModal(false)}
        >
          <div
            className="relative w-full max-w-md bg-white rounded-3xl p-5 sm:p-6 shadow-2xl border border-[#e6dff5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#ece7f6]">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#a62675]" />
                <h4 className="text-sm sm:text-base font-bold text-[#211859]">
                  IOSH Managing Safely&reg; Certificate
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setShowCertModal(false)}
                className="w-8 h-8 rounded-full bg-[#f6f4fb] hover:bg-[#a62675] text-[#211859] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {ioshCertImg ? (
              <img
                src={ioshCertImg}
                alt="IOSH Managing Safely Certificate Preview"
                className="w-full max-h-[70vh] object-contain rounded-xl border border-[#e5ddf5]"
              />
            ) : (
              <div className="w-full aspect-[3/4] rounded-2xl bg-gradient-to-b from-[#f7f4fc] via-white to-[#f4effa] border border-[#e5ddf5] overflow-hidden flex flex-col justify-between p-6 relative">
                <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-r from-[#211859] via-[#5c1e69] to-[#a62675] px-6 flex items-center justify-between text-white">
                  <div>
                    <p className="text-lg font-black tracking-wider">IOSH</p>
                    <p className="text-[10px] text-purple-200 uppercase tracking-widest">
                      Managing Safely&reg;
                    </p>
                  </div>
                  <Award className="w-8 h-8 text-amber-300" />
                </div>

                <div className="pt-20 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#a62675]">
                    Approved Training Provider 5331
                  </p>
                  <div className="space-y-1 pt-2">
                    <p className="text-xs text-slate-500">This is to certify that</p>
                    <p className="text-2xl font-bold text-[#211859]">Your Name</p>
                    <p className="text-xs text-slate-600 leading-relaxed pt-1">
                      has successfully completed the IOSH Managing Safely training programme and
                      assessments delivered by Cognisphere Management and Consultancy.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#e5ddf5] flex items-end justify-between">
                  <div>
                    <div className="w-24 h-[1px] bg-[#211859]/40 mb-1.5" />
                    <p className="text-xs font-bold text-[#211859]">Cognisphere MC</p>
                    <p className="text-[10px] text-slate-500">Authorized Training Signatory</p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-[#211859]/10 border border-[#211859]/20 flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-[#a62675]" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
     
{/* =====================================================================
      SECTION 4: 60-SECOND SAFETY READINESS QUIZ (5 QUESTIONS)
    ===================================================================== */}
      <section id="iosh-quiz" className="w-full py-14 sm:py-14 bg-[#faf9fd] border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[920px] mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f3effa] text-[#a62675] text-xs font-bold border border-[#e2daf3]">
            <Clock className="w-3.5 h-3.5 text-[#a62675]" />
            <p>60-Second Safety Readiness Quiz</p>
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#211859] mb-14 leading-tight tracking-tight">
              New to safety? Test your knowledge before enrolling
            </h2>
          <div className="iosh-ready-quiz-stage relative rounded-[30px] p-5 sm:p-9 overflow-hidden">
            {/* Soft Corner Decorative Blobs */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#a62675]/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 w-52 h-52 rounded-full bg-[#211859]/8"
            />

            <div className="relative z-10 space-y-6">
              {/* Top Header Row: Shield Icon + Title + 60s Timer Pill */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#211859] to-[#a62675] shadow-[0_10px_24px_rgba(166,38,117,0.28)] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="sm:text-xl font-bold text-[#211859] tracking-tight leading-snug">
                      60-Second Quiz
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      New to safety? Test your knowledge before enrolling
                    </p>
                  </div>
                </div>

                {/* Live Countdown Badge */}
                <div
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border shadow-sm self-start sm:self-auto shrink-0 ${
                    readySeconds <= 10 && readyTimerActive
                      ? 'border-rose-300 text-rose-600'
                      : 'border-[#e2d9f3] text-[#211859]'
                  }`}
                >
                  <Clock
                    className={`w-4 h-4 ${
                      readySeconds <= 10 && readyTimerActive ? 'text-rose-500' : 'text-[#a62675]'
                    }`}
                  />
                  <span className="text-sm font-bold tabular-nums">{readySeconds}s</span>
                </div>
              </div>

              {/* Progress Bar + Counter (e.g., 1 / 5) */}
              {!readyFinished && (
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-2.5 rounded-full bg-[#e6dff5] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#211859] to-[#a62675] transition-all duration-300"
                      style={{ width: `${readyProgressPct}%` }}
                    />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#211859] tabular-nums shrink-0">
                    {readyQuizIdx + 1} / {readinessQuizQuestions.length}
                  </span>
                </div>
              )}

              {/* Inner White Card */}
              <div className="iosh-ready-quiz-card rounded-3xl p-5 sm:p-8">
                {!readyFinished ? (
                  <div className="space-y-6">
                    {/* Question Pill + Question Text */}
                    <div className="space-y-3">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f3effa] border border-[#e1d6f5] text-xs font-bold text-[#a62675]">
                        Question {readyQuizIdx + 1} of {readinessQuizQuestions.length}
                      </span>
                      <h3 className="text-lg sm:text-2xl font-bold text-[#211859] leading-snug">
                        {currentReadyQuestion.question}
                      </h3>
                    </div>

                    {/* Radio Options */}
                    <div className="space-y-3">
                      {currentReadyQuestion.options.map((opt, idx) => {
                        const isSelected = readyAnswers[readyQuizIdx] === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleSelectReadyOption(idx)}
                            className={`iosh-ready-option w-full rounded-xl px-4 sm:px-5 py-3.5 flex items-center gap-3.5 text-left cursor-pointer ${
                              isSelected ? 'is-selected' : ''
                            }`}
                          >
                            {/* Radio Circle */}
                            <span
                              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                                isSelected
                                  ? 'border-[#a62675] bg-gradient-to-br from-[#211859] to-[#a62675]'
                                  : 'border-[#c5bbd9] bg-white'
                              }`}
                            >
                              {isSelected && <span className="w-2 h-2 rounded-full bg-white" />}
                            </span>

                            <span
                              className={`text-sm sm:text-[15px] leading-snug ${
                                isSelected
                                  ? 'font-bold text-[#211859]'
                                  : 'font-medium text-slate-700'
                              }`}
                            >
                              {opt}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Bottom Navigation Bar */}
                    <div className="pt-5 border-t border-[#ece7f6] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={handleReadyPrev}
                        disabled={readyQuizIdx === 0}
                        className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-all ${
                          readyQuizIdx === 0
                            ? 'border-[#ece7f6] text-slate-300 bg-slate-50 cursor-not-allowed'
                            : 'border-[#dfd6f2] text-[#211859] bg-white hover:border-[#a62675] hover:text-[#a62675] cursor-pointer'
                        }`}
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Previous</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleReadyNext}
                        className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#211859] to-[#a62675] text-white text-xs sm:text-sm font-bold shadow-[0_8px_20px_rgba(166,38,117,0.28)] hover:shadow-[0_12px_26px_rgba(166,38,117,0.38)] hover:-translate-y-0.5 transition-all cursor-pointer"
                      >
                        <span>
                          {readyQuizIdx + 1 === readinessQuizQuestions.length
                            ? 'Finish Quiz'
                            : 'Next'}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Completed Result & Answer Review */
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#ece7f6]">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-2xl bg-[#f3effa] border border-[#e1d6f5] flex items-center justify-center shrink-0">
                          <Award className="w-6 h-6 text-[#a62675]" />
                        </div>
                        <div>
                          <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#a62675]">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Quiz Completed</span>
                          </span>
                          <h3 className="text-xl sm:text-2xl font-bold text-[#211859]">
                            Your Score: {readyScore} / {readinessQuizQuestions.length}
                          </h3>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f6f4fb] border border-[#e3dbf4] text-xs font-bold text-[#211859]">
                        <span>
                          {readyScore >= 4
                            ? 'Strong Safety Foundation!'
                            : 'Great Start — IOSH Will Sharpen Your Skills!'}
                        </span>
                      </div>
                    </div>

                    {/* Compact Question-by-Question Answer Key */}
                    <div className="space-y-2.5">
                      {readinessQuizQuestions.map((q, idx) => {
                        const userAns = readyAnswers[idx];
                        const isCorrect = userAns === q.correctIndex;
                        return (
                          <div
                            key={idx}
                            className={`rounded-xl p-3.5 border text-xs sm:text-sm ${
                              isCorrect
                                ? 'bg-emerald-50/60 border-emerald-200'
                                : 'bg-rose-50/50 border-rose-200'
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              {isCorrect ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              ) : (
                                <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                              )}
                              <div className="space-y-1">
                                <p className="font-bold text-[#211859]">
                                  {idx + 1}. {q.question}
                                </p>
                                <p className="text-slate-600">
                                  Correct Answer:{' '}
                                  <span className="font-bold text-emerald-700">
                                    {q.options[q.correctIndex]}
                                  </span>
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={handleRestartReadyQuiz}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#dfd6f2] bg-white text-xs sm:text-sm font-bold text-[#211859] hover:border-[#a62675] hover:text-[#a62675] transition-all cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Retake Quiz</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          window.dispatchEvent(
                            new CustomEvent('open-register-popup', {
                              detail: { course: 'IOSH Managing Safely', source: 'iosh_readiness_quiz' },
                            })
                          )
                        }
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#211859] to-[#a62675] text-white text-xs sm:text-sm font-bold shadow-[0_8px_20px_rgba(166,38,117,0.28)] hover:shadow-[0_12px_26px_rgba(166,38,117,0.38)] transition-all cursor-pointer"
                      >
                        <span>Enroll in IOSH Managing Safely</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
 
      {/* =====================================================================
          HOW CAN IOSH MANAGING SAFELY COURSE SUPPORT YOUR CAREER?
         ===================================================================== */}
         
      <section id="iosh-career" className="iosh-career-outer w-full py-10 sm:py-15 border-t border-[#ece7f6]">
         <p className="text-[11px] sm:text-xs mb-12 text-center font-extrabold uppercase tracking-[0.18em] text-[#a62675]">
              Career Benefits of IOSH Managing Safely Course
          </p>
        <div className="w-[90%] max-w-[1320px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

            {/* LEFT COLUMN: Heading + 2 Paragraphs + Important Notice Card */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-start gap-4">
                <span className="w-1.5 h-16 sm:h-20 rounded-full bg-gradient-to-b from-[#211859] to-[#a62675] shrink-0 mt-1" />
                <h2 className="text-2xl sm:text-4xl font-bold text-[#211859] leading-[1.18] tracking-tight">
                  How Can IOSH Managing Safely Course Support Your Career?
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-[15.5px] text-slate-600 leading-relaxed pl-0 sm:pl-5">
                <p>
                  Workplace health and safety knowledge is valuable across industries where
                  managers and supervisors oversee employees, equipment and operational activities.
                </p>
                <p>
                  Completing the IOSH Managing Safely Course can strengthen your professional
                  understanding of safety management and help you demonstrate awareness of
                  workplace risk control.
                </p>
              </div>

              {/* Important Disclaimer Callout Card */}
              <div className="sm:ml-5 rounded-2xl bg-white border border-[#e6dff5] border-l-4 border-l-[#a62675] shadow-[0_10px_28px_rgba(33,24,89,0.05)] p-4 sm:p-5 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0 mt-0.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <span className="font-extrabold text-[#211859]">Important:</span> IOSH Managing
                  Safely is primarily a safety management awareness and skills programme. It does
                  not automatically qualify someone as a competent or professionally certified
                  Safety Officer.
                </p>
              </div>
            </div>

            {/* RIGHT COLUMN: White Card Stage + 8 Role Cards */}
            <div className="lg:col-span-6">
              <div className="iosh-career-panel rounded-3xl p-6 sm:p-8">
                <p className="text-sm sm:text-base font-extrabold text-[#211859] leading-snug pb-5 mb-5 border-b border-[#ece7f6]">
                  It can be a valuable addition to the professional development of:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {careerSupportRoles.map((role, idx) => (
                    <div
                      key={idx}
                      className="iosh-career-role-card rounded-2xl px-4 py-3.5 flex items-center gap-3 group"
                    >
                      <span className="w-8 h-8 rounded-xl bg-white border border-[#e3daf4] group-hover:border-[#a62675]/40 flex items-center justify-center shrink-0 shadow-xs transition-colors">
                        <CheckCircle2 className="w-4 h-4 text-[#a62675]" />
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#211859] leading-snug">
                        {role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

  
      {/* =====================================================================
          SECTION 5: CHOOSE YOUR PREFERRED STUDY FORMAT (2 CARDS)
         ===================================================================== */}
      <section id="iosh-formats" className="w-full scroll-mt-28  bg-[#f8f7fc] py-14 sm:py-18 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto">

          {/* Heading */}
          <div className="text-center max-w-5xl mx-auto mb-12">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#a62675]">
              FLEXIBLE LEARNING PATHWAYS
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#211859] leading-tight">
              Choose Your IOSH Course Learning Option in Umm Al Quwain
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Cognisphere offers two flexible delivery formats in Umm Al Quwain so you can learn the way that works best for you.
            </p>
          </div>

          {/* 3 Study Format Cards (Center Card Always Highlighted!) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7 items-stretch pt-2">
            {studyFormats.map((fmt) => {
              const IconComp = fmt.icon;
              return (
                <div
                  key={fmt.key}
                  className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between  ${
                    fmt.featured ? 'iosh-format-card-featured' : 'iosh-format-card'
                  }`}
                >
                  {/* Top Center Badge for Highlighted Card */}
                  {fmt.featured && (
                    <span className="iosh-format-badge absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-wider whitespace-nowrap">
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
                    <h3 className="text-xl sm:text-2xl font-bold text-[#211859]">
                      {fmt.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13.5px] text-slate-600 leading-relaxed min-h-[60px]">
                      {fmt.desc}
                    </p>

                    {/* Price & Sub-Note */}
                    <div className="mt-5 pb-5 border-b border-[#ece7f6]">
                      <div className="flex items-baseline gap-2.5">
                         <span className="text-2xl sm:text-3xl font-bold text-[#211859] inline-flex items-center gap-2 tracking-tight">
                             {/* <EmiratiDirham  /> */} 
                             {fmt.price}
                            <p className="w-6 h-7 sm:w-8 sm:h-9 shrink-0">AED</p>
                          </span>
                        <span className="text-xs p-5 font-medium text-slate-500">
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
                        <li
                          key={feat.label}
                          className="text-xs sm:text-[13.5px] text-slate-600 leading-snug"
                        >
                          <span className="font-bold text-[#211859]">{feat.label}:</span>{' '}
                          <span>{feat.text}</span>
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
      <section  id="iosh-upcoming-batches" className="iosh-batches-outer w-full py-14 sm:py-18 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto space-y-8">

          {/* Top Bar: Left Heading + Right 3-Tab Filter */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-start gap-3.5">
              <span className="w-1 h-12 rounded-full bg-gradient-to-b from-[#211859] to-[#a62675] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#211859] tracking-tight">
                 Upcoming 2026&ndash;2027 IOSH Course Batches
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
                        <h3 className="text-xl sm:text-2xl font-bold text-[#211859] leading-snug">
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
                                <span className="text-[10px] font-bold tracking-wide">COGNISPHERE</span>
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
          SECTION 7: WHY CHOOSE COGNISPHERE FOR IOSH MANAGING SAFELY
         ===================================================================== */}
      <section id="iosh-why" className="w-full py-14 sm:py-18 bg-[#faf9fd]">
        <div className="w-[90%] max-w-[1400px] mx-auto">

          {/* Heading & Intro Paragraphs */}
          <div className="max-w-7xl mx-auto text-center space-y-3.5">
            <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-[#a62675]">
              Why Choose Cognisphere Management and Consultancy ?
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#211859] leading-tight tracking-tight">
               Why Choose Cognisphere for IOSH Training in Umm Al Quwain?
            </h2>
            <div className="space-y-2 pt-1 text-sm sm:text-[14px] text-slate-600 leading-relaxed">
              <p>
               At Cognisphere Management and Consultancy, we aim to make professional health and safety education accessible through flexible learning solutions and structured training support in Umm Al Quwain.
              </p>
              <p>
                We focus on helping learners understand workplace safety concepts and develop practical knowledge that can be applied across different industries.
              </p>
            </div>
          </div>

          {/* Sub-heading Badge */}
          <div className="mt-9 mb-6 flex justify-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#e5def3] shadow-sm text-xs sm:text-sm font-bold text-[#211859]">
              <Sparkles className="w-3.5 h-3.5 text-[#a62675] shrink-0" />
              <span>What Makes Cognisphere a Suitable Training Choice?</span>
            </span>
          </div>

          {/* Row 1: 4 Main Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyIoshCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <article
                  key={idx}
                  className="bg-white rounded-2xl p-3 border border-[#ece7f6] shadow-[0_8px_28px_rgba(33,24,89,0.04)] hover:border-[#a62675]/40 hover:shadow-[0_14px_34px_rgba(33,24,89,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 shrink-0 ${card.iconBg}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[15px] sm:text-base font-bold text-[#211859] leading-snug mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {card.desc}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Row 2: Extra 3 Centered Cards (Shown on View More 3) */}
          {showMoreWhy && (
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[1045px] mx-auto">
              {whyIoshExtraCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <article
                    key={idx}
                    className="bg-white rounded-2xl p-6 border border-[#ece7f6] shadow-[0_8px_28px_rgba(33,24,89,0.04)] hover:border-[#a62675]/40 hover:shadow-[0_14px_34px_rgba(33,24,89,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 shrink-0 ${card.iconBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-[15px] sm:text-base font-bold text-[#211859] leading-snug mb-2">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {card.desc}
                    </p>
                  </article>
                );
              })}
            </div>
          )}

          {/* View More (3) / Show Less Button */}
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={() => setShowMoreWhy((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#dfd6f2] text-xs sm:text-sm font-bold text-[#211859] shadow-sm hover:border-[#a62675] hover:text-[#a62675] hover:shadow-md transition-all duration-200 cursor-pointer"
            >
              <span>{showMoreWhy ? 'Show Less' : 'View More (3)'}</span>
              {showMoreWhy ? (
                <ChevronUp className="w-4 h-4 text-[#a62675]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#a62675]" />
              )}
            </button>
          </div>

          {/* Closing Objective Note */}
          <div className="mt-7 max-w-5xl mx-auto">
            <div className="rounded-2xl bg-gradient-to-r from-[#f5f1fc] via-white to-[#fdf2f8] border border-[#e6def4] px-5 py-4 flex items-center justify-center gap-3 text-center">
              <CheckCircle2 className="w-5 h-5 text-[#a62675] shrink-0 hidden sm:block" />
              <p className="text-xs sm:text-sm font-semibold text-[#211859] leading-relaxed">
                Our objective is to help professionals build workplace safety knowledge and apply
                effective risk management practices with confidence.
              </p>
            </div>
          </div>

        </div>
      </section>

{/* =====================================================================
                      REMAINING: LOCATIONS & REGIONAL CONTACT NUMBERS
                     ===================================================================== */}
                <section className="w-full bg-[#f8f7fc] py-7 sm:py-10 border-t border-[#ece7f6]">
                    <div className="w-[90%] max-w-[1400px] mx-auto space-y-10">
            
                      <div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#211859] text-center mb-6">
                          Find IOSH Course in Your Preferred Location in the UAE
                        </h2>
                        <div className="flex flex-wrap items-center justify-center gap-2.5">
                                      {courseLocations.map((loc) => (
                                        <Link key={loc.slug} to={loc.path} className="igc-enroll-pill inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-[#211859] hover:text-[#a62675]">
                                          <MapPin className="w-3.5 h-3.5 text-[#a62675]" />
                                          <span>{loc.name}</span>
                                        </Link>
                                      ))}
                                    </div>
                      </div>
            
                      <div>
                        <div className="text-center mb-5">
                          <h2 className="text-2xl sm:text-3xl font-bold text-[#211859]">Get IOSH Course Information for Your Preferred Location</h2>
                          <p className="mt-1 text-xs sm:text-sm text-slate-500">Connect with our team in the Abu Dhabi to receive location-specific information about course availability, training schedules, fees, learning options, and registration.</p>
                        </div>
            
                        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                          {regionTabs.map((tab) => (
                            <button
                              key={tab}
                              type="button"
                              onClick={() => setRegionTab(tab)}
                              className={`igc-filter-pill px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold cursor-pointer ${
                                regionTab === tab ? 'is-active' : ''
                              }`}
                            >
                              {tab}
                            </button>
                          ))}
                        </div>
            
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                          {visibleContacts.map((item) => {
                            const isCopied = copiedCity === item.city;
                            return (
                              <div key={item.city} className="igc-exec-card rounded-2xl p-4 flex flex-col justify-between">
                                <div className="flex items-center justify-between">
                                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#211859]">
                                    <MapPin className="w-4 h-4 text-[#a62675]" />
                                    {item.city}
                                  </span>
                                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#f8f7fc] text-slate-500 border border-[#ebe5f7]">
                                    {item.region}
                                  </span>
                                </div>
                                <p className="mt-2 text-sm font-semibold text-[#211859]/85">{item.phone}</p>
                                <div className="mt-3 pt-2.5 border-t border-[#f0ebf8] flex items-center gap-2">
                                  <a href={`tel:${item.phone.replace(/\s+/g, '')}`} className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#211859] hover:bg-[#a62675] text-white text-xs font-semibold transition-colors">
                                    <Phone className="w-3.5 h-3.5" />
                                    <span>Call</span>
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() => handleCopyPhone(item.city, item.phone)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 border cursor-pointer ${
                                      isCopied ? 'bg-emerald-50 text-emerald-700 border-emerald-300' : 'bg-[#f8f7fc] text-[#211859] border-[#e2daf3]'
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
            
                    </div>
                </section>

{/* =====================================================================
          SECTION 7: VIDEO TESTIMONIALS & GOOGLE REVIEWS
         ===================================================================== */}
      <section id="iosh-review">
        <ReviewsAndFeedback />
      </section>
     

  {/*  =====================================================================
         SECTION 8: Frequently Questions section
    ===================================================================== */}
          <section id="iosh-faq" className="faq-stage-bg w-full py-6 sm:py-8 border-t border-[#ece7f6]">
            {/* Subtle Top-Left & Top-Right Dotted Pattern */}
            <div className="faq-dots-pattern hidden md:block absolute top-8 left-8 w-40 h-30 pointer-events-none" aria-hidden="true" />
            <div className="faq-dots-pattern hidden md:block absolute top-8 right-8 w-40 h-30 pointer-events-none" aria-hidden="true" />
            <div className="w-[90%] max-w-[1400px] mx-auto relative z-10">
      
              {/* ================= TOP CENTERED HEADER ================= */}
              <div className="text-center max-w-5xl mx-auto mb-10 sm:mb-12">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f3effa] border border-[#e1d7f3] text-[11px] font-bold uppercase tracking-widest text-[#211859]">
                  <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#211859] to-[#a62675] text-white flex items-center justify-center">
                    <HelpCircle className="w-3.5 h-3.5" />
                  </span>
                  <span>FAQ</span>
                </span>
      
                <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#211859] tracking-tight">
                  <span className="text-[#a62675]">IOSH Managing Safely Course </span> &ndash; Frequently Asked Questions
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
                    <button className="faq-float-pill absolute -bottom-1 left-2 sm:left-4 right-4 sm:right-auto z-20 rounded-2xl px-4 py-2.5 flex items-center justify-between gap-4 text-left"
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
      
                      {/* <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#a62675] to-[#7c1d63] text-white flex items-center justify-center shrink-0 shadow-sm">
                        <ChevronRight className="w-4 h-4" />
                      </span> */}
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
                              className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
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