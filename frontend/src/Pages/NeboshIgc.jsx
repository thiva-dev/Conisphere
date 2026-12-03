import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import {
  ArrowLeft, Clock, Laptop, Award, Star, Send, X,
  CheckCircle2, AlertCircle, User, Mail, Phone, MapPin, Calendar,
  Image as ImageIcon, ShieldCheck, BookOpen, ClipboardCheck, Layers,
  ZoomIn, Check, ChevronDown, ChevronUp, Users,
} from 'lucide-react';
import { fetchPublicBatches, submitEnquiry } from '../api';
import GoogleRecaptcha from '../Components/GoogleRecaptcha';
import './NeboshIgc.css';
import Breadcrumbs from '../Components/Breadcrumbs';

// Image Slots
const neboshHeroImg = '/Course/Niboshigc-banner.webp';
const neboshStripImg = '';
const neboshSampleCertImg = '/Course/nebosh-certificate.webp';

const WHATSAPP_NUMBER = '971523764712';
const WHATSAPP_MSG = 'Hi Cognisphere MC, I would like to know more about the NEBOSH IGC Certificate Course.';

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
  'Live virtual classes with expert tutors',
  'Recorded sessions for revision',
  'Digital study materials and mock exams',
  'One-to-one academic support',
  'Learn from anywhere, anytime',
];

function extractApiError(error) {
  const data = error?.response?.data;
  if (!data) return 'Network error! Please check your connection.';
  if (typeof data === 'string') return data;
  if (Array.isArray(data.non_field_errors) && data.non_field_errors.length > 0) {
    return data.non_field_errors[0];
  }
  if (data.detail) return data.detail;
  const firstKey = Object.keys(data)[0];
  const firstVal = data[firstKey];
  return Array.isArray(firstVal) ? firstVal[0] : String(firstVal);
}

export default function NeboshIgc() {
  const navigate = useNavigate();

  const [showEnquiry, setShowEnquiry] = useState(false);
  const [igcBatches, setIgcBatches] = useState([]);
  const [form, setForm] = useState({ full_name: '', email: '', whatsapp_number: '', batch: '', city: '' });
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaReset, setCaptchaReset] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');

  const [syllabusSwiper, setSyllabusSwiper] = useState(null);
  const [activeUnit, setActiveUnit] = useState(0);
  const [expandedUnits, setExpandedUnits] = useState({});

  const [certPreview, setCertPreview] = useState(false);
  const [certTab, setCertTab] = useState('recognition');

  useEffect(() => {
    fetchPublicBatches()
      .then((res) => setIgcBatches((res.data || []).filter((b) => b.course_name === 'NEBOSH IGC')))
      .catch(() => {});
  }, []);

  useEffect(() => {
    document.body.style.overflow = showEnquiry || certPreview ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showEnquiry, certPreview]);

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

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!captchaToken) {
      setSubmitError('Please complete the "I\'m not a robot" verification.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitEnquiry({
        ...form,
        preferred_course: 'NEBOSH IGC (International General Certificate)',
        batch: form.batch ? Number(form.batch) : null,
        source: 'nebosh_igc_page',
        recaptcha_token: captchaToken,
      });

      setSubmitSuccess(res.data?.message || 'Enquiry submitted successfully!');
      setForm({ full_name: '', email: '', whatsapp_number: '', batch: '', city: '' });
      setCaptchaReset((prev) => prev + 1);
    } catch (err) {
      setSubmitError(extractApiError(err));
      setCaptchaReset((prev) => prev + 1);
    } finally {
      setSubmitting(false);
    }
  };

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
                Pass and Get NEBOSH IGC Certificate
              </h1>
              <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed max-w-xl">
                Join 50,000+ professionals who enhanced their careers through our expert-led NEBOSH
                IGC Certificate Course via online and classroom training.
              </p>

              {/* 3 Buttons: 1) Upcoming Batches | 2) Enroll | 3) WhatsApp Icon Only */}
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
                  onClick={() => {
                    setSubmitError('');
                    setSubmitSuccess('');
                    setShowEnquiry(true);
                  }}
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
              <p className="text-lg font-extrabold text-[#211859] leading-tight">Virtual / Offline</p>
              <p className="text-xs font-medium text-slate-500">Flexible Learning</p>
            </div>
          </div>

          <div className="nebosh-stat-tile p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl font-extrabold text-[#211859] leading-tight">89%</p>
              <p className="text-xs font-semibold text-slate-600">First-Time Pass Rate</p>
            </div>
          </div>

          <div className="nebosh-stat-tile p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-amber-50 text-[#E0B04A] flex items-center justify-center shrink-0">
              <Star className="w-5 h-5 fill-[#E0B04A]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <p className="text-xl font-extrabold text-[#211859] leading-tight">4.6/5</p>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#E0B04A] text-[#E0B04A]" />
                  ))}
                </div>
              </div>
              <p className="text-xs font-semibold text-slate-600">Average Student Rating</p>
            </div>
          </div>
        </div>
      </div>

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
      <section className="w-full bg-[#f8f7fc] py-7 sm:py-10 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto space-y-6">

          {/* 1st: NEBOSH IGC Certificate Syllabus */}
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

          {/* 2nd: Mark & Result */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="mark-result-card rounded-3xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <h3 className="text-lg font-bold text-[#211859]">Mark</h3>
                <span className="px-3 py-1 rounded-full bg-[#211859] text-amber-300 text-[11px] font-bold">
                  60% Pass Mark (GIC 2)
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                It will transition from &lsquo;met/not met&rsquo; to a points-based marking system,
                with a mark breakdown document automatically issued to the learner. The pass mark
                for GIC 2 will be 60%.
              </p>
            </div>

            <div className="mark-result-card rounded-3xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <h3 className="text-lg font-bold text-[#211859]">Result</h3>
                <span className="px-3 py-1 rounded-full bg-[#f3effa] border border-[#e1d7f3] text-[#a62675] text-[11px] font-bold">
                  60 Working Days • Same Day
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Both units&rsquo; results will be issued on the same day, 60 working days from the
                24-hour scenario-based assessment (GIC1). This means that learners will receive the
                outcome of their whole qualification at the same time.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* =====================================================================
          3rd & 4th: CERTIFICATION & RECOGNITION + OUR NEBOSH TRAINING MODES
         ===================================================================== */}
      <section className="w-full bg-white py-7 sm:py-10 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto space-y-12">

          {/* 3rd: NEBOSH IGC Certification & Recognition (Compact Certificate Matching Right Height) */}
          <div>
            <div className="mb-7 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#211859]">
                NEBOSH IGC <span className="text-[#a62675]">Certification &amp; Recognition</span>
              </h2>
              <div className="w-full rounded-xl bg-[#f3effa] border border-[#e6dff5] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs sm:text-sm font-semibold text-[#211859]">
                  NEBOSH International General Certificate in Occupational Health and Safety
                </p>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white text-[#a62675] border border-[#e2daf3]">
                  Gold Learning Partner • 1844
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Compact Certificate Preview Matching Qualification 3 Points Height */}
              <div className="lg:col-span-4 lg:border-r lg:border-[#e6e0f3] lg:pr-8 flex flex-col items-center">
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2.5">
                  Sample Certificate Preview
                </p>

                <button
                  type="button"
                  onClick={() => neboshSampleCertImg && setCertPreview(true)}
                  className={`sample-cert-card group relative w-full max-w-[235px] sm:max-w-[250px] aspect-[3/4] rounded-2xl overflow-hidden p-2 flex items-center justify-center ${
                    neboshSampleCertImg ? 'cursor-zoom-in' : 'cursor-default'
                  }`}
                >
                  {neboshSampleCertImg ? (
                    <>
                      <img
                        src={neboshSampleCertImg}
                        alt="NEBOSH IGC Sample Certificate"
                        className="w-full h-full object-contain rounded-xl"
                      />
                      <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#211859]/90 text-white text-[10.5px] font-semibold inline-flex items-center gap-1 shadow-md group-hover:bg-[#a62675] transition-colors">
                        <ZoomIn className="w-3 h-3" /> Zoom
                      </span>
                    </>
                  ) : (
                    <div className="w-full h-full border-2 border-dashed border-[#dcd3ef] rounded-xl bg-[#faf9fd] flex flex-col items-center justify-center text-center p-4">
                      <Award className="w-10 h-10 text-[#E0B04A] mb-2" />
                      <p className="text-xs font-bold text-[#211859]">Sample Certificate</p>
                      <span className="mt-1.5 text-[10px] px-2.5 py-0.5 rounded-full bg-[#f3effa] text-[#a62675] font-semibold">
                        Image Slot
                      </span>
                    </div>
                  )}
                </button>
              </div>

              {/* Right Tabs (Pinned cleanly to top with items-start -> Zero Up/Down Jump!) */}
              <div className="lg:col-span-8 space-y-5 lg:pt-1">
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setCertTab('recognition')}
                    className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      certTab === 'recognition'
                        ? 'bg-[#211859] text-white shadow-md shadow-[#211859]/20'
                        : 'bg-[#f3effa] text-[#211859] hover:bg-[#e7def7]'
                    }`}
                  >
                    Recognition
                  </button>

                  <button
                    type="button"
                    onClick={() => setCertTab('qualification')}
                    className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      certTab === 'qualification'
                        ? 'bg-[#211859] text-white shadow-md shadow-[#211859]/20'
                        : 'bg-[#f3effa] text-[#211859] hover:bg-[#e7def7]'
                    }`}
                  >
                    Qualification Entitlements
                  </button>
                </div>

                {certTab === 'recognition' ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-xl bg-[#f3effa] text-[#a62675] flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5" />
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#211859]">
                        Global Accreditation &amp; Recognition
                      </h3>
                    </div>

                    <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      NEBOSH International General Certificate in Occupational Health and Safety will
                      continue to be accredited and credit rated by the Scottish Qualifications
                      Authority (SQA) Accreditation.
                    </p>

                    <div className="p-4 rounded-2xl bg-[#f8f7fc] border border-[#e6e0f3] space-y-2">
                      <p className="text-xs sm:text-sm text-[#211859] leading-relaxed">
                        This is listed in the <strong>Scottish Credit and Qualifications Framework (SCQF)</strong> at{' '}
                        <strong className="text-[#a62675]">SCQF Level 6 with 11 SCQF credit points</strong>.
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        SCQF Level 6 is comparable to <strong>RQF/CQFW Level 3</strong> in England,
                        Wales and Northern Ireland.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-xl bg-[#f3effa] text-[#211859] flex items-center justify-center shrink-0">
                        <Users className="w-5 h-5" />
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#211859]">
                        Qualification holders are also entitled to
                      </h3>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        'Associate Membership (AIIRSM) of the International Institute of Risk and Safety Management (IIRSM).',
                        'Affiliate Membership (AIOSH) of the Institution of Occupational Safety and Health (IOSH).',
                        'The qualification also meets the academic requirements for Technical Membership (Tech IOSH) of IOSH with appropriate experience. (Assessments must be taken in the UK to be eligible for IOSH membership).',
                      ].map((point) => (
                        <div
                          key={point}
                          className="p-3 rounded-2xl bg-[#f8f7fc] border border-[#e6e0f3] flex items-start gap-3"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#211859] text-amber-300 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{point}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4th: Our NEBOSH Training Modes (Join Online Batch -> Scrolls to Upcoming Batches) */}
          <div className="pt-4 border-t border-[#ece7f6]">
            <div className="text-center max-w-xl mx-auto mb-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#a62675]">100% LIVE VIRTUAL LEARNING</p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#211859]">Our NEBOSH Training Modes</h2>
            </div>

            <div className="online-mode-showcase rounded-3xl p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-6 space-y-3.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Online Mode Only
                </span>
                <h3 className="text-2xl font-bold text-[#211859]">Online NEBOSH Course</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Flexible, interactive, and designed for working professionals across India, Dubai, GCC &amp; worldwide.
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
          </div>

        </div>
      </section>

      {/* =====================================================================
          "ENROLL" POPUP MODAL
         ===================================================================== */}
      {showEnquiry && (
        <div
          onClick={() => setShowEnquiry(false)}
          className="fixed inset-0 z-50 bg-[#0d0826]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-[#dfd6f2] relative max-h-[92vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setShowEnquiry(false)}
              aria-label="Close Enquiry Modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#f8f7fc] hover:bg-[#a62675] text-[#211859] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {submitSuccess ? (
              <div className="text-center py-8">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-[#211859]">Enquiry Submitted!</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-2">{submitSuccess}</p>
                <button
                  type="button"
                  onClick={() => setShowEnquiry(false)}
                  className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden mt-6 px-7 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-3.5">
                <div className="pr-8">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#f3effa] text-[#a62675] text-[10.5px] font-bold uppercase tracking-wider">
                    NEBOSH Gold Partner Admissions
                  </span>
                  <h3 className="text-xl font-bold text-[#211859] mt-1">
                    Enquire for NEBOSH IGC
                  </h3>
                </div>

                {submitError && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="relative">
                  <User className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    placeholder="Enter Your Full Name"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-sm focus:outline-none focus:border-[#a62675]"
                  />
                </div>

                <div className="relative">
                  <Mail className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Email Address"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-sm focus:outline-none focus:border-[#a62675]"
                  />
                </div>

                <div className="relative">
                  <Phone className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={form.whatsapp_number}
                    onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })}
                    placeholder="WhatsApp Number (+91 ...)"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-sm focus:outline-none focus:border-[#a62675]"
                  />
                </div>

                {igcBatches.length > 0 && (
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      required
                      value={form.batch}
                      onChange={(e) => setForm({ ...form, batch: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-sm cursor-pointer focus:outline-none focus:border-[#a62675]"
                    >
                      <option value="">Select Upcoming NEBOSH IGC Batch *</option>
                      {igcBatches.map((b) => (
                        <option key={b.id} value={b.id} disabled={b.seats_left === 0}>
                          {b.schedule_days} ({b.date_range}) — {b.seats_left}/{b.total_seats} Seats
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Enter Your City"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-sm focus:outline-none focus:border-[#a62675]"
                  />
                </div>

                <GoogleRecaptcha onTokenChange={setCaptchaToken} resetTrigger={captchaReset} />

                <button
                  type="submit"
                  disabled={submitting}
                  className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden w-full py-3 rounded-xl text-sm font-semibold gap-2 cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          SAMPLE CERTIFICATE ZOOM MODAL
         ===================================================================== */}
      {certPreview && neboshSampleCertImg && (
        <div
          onClick={() => setCertPreview(false)}
          className="fixed inset-0 z-50 bg-[#0d0826]/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full p-4 relative shadow-2xl border border-[#e3dbf3]"
          >
            <button
              type="button"
              onClick={() => setCertPreview(false)}
              className="absolute top-3 right-3 p-2 rounded-full bg-[#f8f7fc] hover:bg-[#a62675] text-[#211859] hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={neboshSampleCertImg}
              alt="NEBOSH IGC Sample Certificate Zoom"
              className="w-full max-h-[82vh] object-contain rounded-2xl"
            />
          </div>
        </div>
      )}

    </div>
  );
}