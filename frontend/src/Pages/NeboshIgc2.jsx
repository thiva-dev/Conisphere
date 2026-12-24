import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar, ChevronDown, ChevronUp, GraduationCap, Wrench, Building2,
  Briefcase, Globe, Laptop, Clock, MapPin, Phone,
  Copy, Check, Image as ImageIcon, User, Mail, BookOpen, Send,
  CheckCircle2, AlertCircle, Flame, ArrowRight,
  FileText, Download, Eye, Headphones, ClipboardCheck, Trophy,
  Users, ShieldCheck, RefreshCw, Video, TrendingUp, Award, ZoomIn, X
} from 'lucide-react';

import { fetchPublicBatches, submitEnquiry } from '../api';
import GoogleRecaptcha from '../Components/GoogleRecaptcha';
import './NeboshIgc.css';
import PhoneInput from '../Components/PhoneInput';
import ReviewsAndFeedback from '../Components/ReviewsAndFeedback';
import { ALL_COURSE_OPTIONS } from '../Components/GlobalOfferPopup';

const neboshSampleCertImg = '/Course/nebosh-certificate.webp';
const learnersJourneyImg = '/Course/journey.webp';
const posterLeftImg = '/Course/Reg-1.webp';

const examDates = [
  { monthYear: 'August 2026', year: '2026', examDate: 'Wednesday 05 August 2026', resultDate: 'Thursday 15 October 2026' },
  { monthYear: 'October 2026', year: '2026', examDate: 'Wednesday 07 October 2026', resultDate: 'Friday 08 January 2027' },
  { monthYear: 'November 2026', year: '2026', examDate: 'Wednesday 04 November 2026', resultDate: 'Friday 05 February 2027' },
  { monthYear: 'January 2027', year: '2027', examDate: 'Wednesday 06 January 2027', resultDate: 'Friday 02 April 2027' },
  { monthYear: 'February 2027', year: '2027', examDate: 'Wednesday 03 February 2027', resultDate: 'Friday 30 April 2027' },
  { monthYear: 'April 2027', year: '2027', examDate: 'Wednesday 07 April 2027', resultDate: 'Friday 02 July 2027' },
  { monthYear: 'May 2027', year: '2027', examDate: 'Wednesday 05 May 2027', resultDate: 'Thursday 29 July 2027' },
  { monthYear: 'July 2027', year: '2027', examDate: 'Wednesday 07 July 2027', resultDate: 'Thursday 30 September 2027' },
  { monthYear: 'August 2027', year: '2027', examDate: 'Wednesday 04 August 2027', resultDate: 'Thursday 28 October 2027' },
  { monthYear: 'October 2027', year: '2027', examDate: 'Wednesday 06 October 2027', resultDate: 'Friday 07 January 2028' },
  { monthYear: 'November 2027', year: '2027', examDate: 'Wednesday 03 November 2027', resultDate: 'Friday 04 February 2028' },
];

const classSchedules = [
  { mode: 'Online / Offline', days: 'Weekdays (Mon-Fri)', time: '08:30 PM – 11:30 PM IST', duration: '1 Month', students: 20 },
  { mode: 'Online / Offline', days: 'Weekend (Sunday)', time: '10:30 AM – 05:30 PM IST', duration: '10 Days', students: 20 },
  { mode: 'Online / Offline', days: 'Full Day Class', time: '10:00 AM – 06:00 PM IST', duration: '10 Days', students: 20 },
];

const questionPapers = [
  { month: 'May 2026', tag: 'NEBOSH IGC • OBE Paper', pdfUrl: '/Papers/NEBOSH-IGC-August-2026-Exam-Question-Paper-1.pdf', fileName: 'NEBOSH-IGC-May-2026.pdf' },
  { month: 'June 2026', tag: 'NEBOSH IGC • OBE Paper', pdfUrl: '/Papers/NEBOSH-IGC-July-2026-Exam-Question-Paper-1.pdf', fileName: 'NEBOSH-IGC-June-2026.pdf' },
  { month: 'July 2026', tag: 'NEBOSH IGC • OBE Paper', pdfUrl: '/Papers/NEBOSH-IGC-June-2026-Exam-Question-Paper-1.pdf', fileName: 'NEBOSH-IGC-July-2026.pdf' },
  { month: 'August 2026', tag: 'NEBOSH IGC • OBE Paper', pdfUrl: '/Papers/NEBOSH-IGC-May-2026-Exam-Question-Paper.pdf', fileName: 'NEBOSH-IGC-August-2026.pdf' },
  { month: 'September 2026', tag: 'NEBOSH IGC • OBE Paper', pdfUrl: '/Papers/NEBOSH-IGC-Nov-2026-Exam-Question-Paper.pdf', fileName: 'NEBOSH-IGC-September-2026.pdf' },
  { month: 'October 2026', tag: 'NEBOSH IGC • OBE Paper', pdfUrl: '/Papers/NEBOSH-IGC-Oct-2026-Exam-Question-Paper.pdf', fileName: 'NEBOSH-IGC-October-2026.pdf' },
  { month: 'November 2026', tag: 'NEBOSH IGC • OBE Paper', pdfUrl: '/Papers/NEBOSH-IGC-Sep-2026-Exam-Question-Paper.pdf', fileName: 'NEBOSH-IGC-November-2026.pdf' },
];

const whyChooseItems = [
  { icon: BookOpen, title: 'Original NEBOSH IGC E-book', highlight: 'Official Study Material', desc: 'Access official NEBOSH learning materials to support your studies and exam preparation.' },
  { icon: Video, title: 'Free Recorded Class Sessions', highlight: 'Anytime Revision', desc: 'Revisit recorded lessons anytime to revise important topics and strengthen your understanding.' },
  { icon: ClipboardCheck, title: ' Exam-Focused Mock Assessments', highlight: 'OBE Practice Tests', desc: 'Practise with structured mock tests to evaluate your knowledge and improve exam readiness.' },
  { icon: GraduationCap, title: 'Easy-to-Understand Teaching', highlight: 'Clear Explanations ', desc: 'Learn complex safety concepts through clear explanations, practical examples, and trainer-led sessions.' },
  { icon: Headphones, title: 'Complete Learning Support', highlight: 'Dedicated Guidance', desc: 'Receive continuous academic assistance and guidance throughout your NEBOSH learning journey.' },
  { icon: Trophy, title: 'Strong Recent Examination Performance', highlight: 'Proven Pass Record', desc: 'Learn with a training team that has demonstrated a strong pass record in recent NEBOSH IGC examinations.' },
];

const HardHatIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 15a8 8 0 0 1 16 0" />
    <path d="M10 7.2V15M14 7.2V15" />
    <path d="M2 15h20v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2Z" />
  </svg>
);


const qualificationEntitlements = [
  {
    heading: '1. International Institute of Risk and Safety Management (IIRSM)',
    paragraphs: [
      'Eligible qualification holders can apply for Associate Membership (AIIRSM), providing an opportunity to connect with a professional network dedicated to risk and safety management.',
    ],
  },
  {
    heading: '2. Institution of Occupational Safety and Health (IOSH)',
    paragraphs: [
      'NEBOSH IGC holders may be eligible to apply for Affiliate Membership (AIOSH) of IOSH.',
    ],
  },
  {
    heading: '3. Technical Membership of IOSH (TechIOSH)',
    paragraphs: [
      "The NEBOSH IGC also meets the academic qualification requirement for Technical Membership (TechIOSH), subject to meeting IOSH's additional eligibility criteria, including the required professional experience and membership assessment requirements.",
      'Important: IOSH membership eligibility may depend on where the NEBOSH assessments are completed. Candidates should verify the applicable assessment-location and membership requirements directly with IOSH before applying.',
    ],
  },
];

// 2. Who Can Enroll? (7 Exact Categories)
const whoCanEnroll = [
  {
    label: 'Fresh Graduates & Job Seekers',
    desc: 'Individuals looking to enter the Health, Safety and Environment (HSE) profession.',
    icon: GraduationCap,
    iconBg: 'bg-[#f3effa] text-[#211859]',
  },
  {
    label: 'Aspiring Safety Professionals',
    desc: 'Those planning to pursue careers as Safety Officers, HSE Supervisors, or Safety Engineers.',
    icon: ShieldCheck,
    iconBg: 'bg-pink-50 text-[#a62675]',
  },
  {
    label: 'Working Professionals',
    desc: 'Employees interested in developing their workplace safety knowledge and responsibilities.',
    icon: Briefcase,
    iconBg: 'bg-[#f3effa] text-[#211859]',
  },
  {
    label: 'Engineers & Technical Graduates',
    desc: 'Professionals from Mechanical, Civil, Electrical, Chemical, and other engineering backgrounds.',
    icon: Wrench,
    iconBg: 'bg-pink-50 text-[#a62675]',
  },
  {
    label: 'Construction & Industrial Workers',
    desc: 'Individuals seeking to understand workplace hazards and risk control measures.',
    icon: HardHatIcon,
    iconBg: 'bg-amber-50 text-amber-600',
  },
  {
    label: 'Supervisors & Managers',
    desc: 'Team leaders and management professionals responsible for maintaining safe working environments.',
    icon: Users,
    iconBg: 'bg-[#f3effa] text-[#211859]',
  },
  {
    label: 'Career Changers',
    desc: 'Individuals from different educational or professional backgrounds interested in transitioning into the HSE field.',
    icon: RefreshCw,
    iconBg: 'bg-pink-50 text-[#a62675]',
    isWide: true,
  },
];

const courseLocations = [
  { name: 'NEBOSH Course in Dubai', slug: 'dubai', path:'/nebosh-course-dubai'},
  { name: 'NEBOSH Course in Abu Dhabi', slug: 'abu-dhabi', path:'/nebosh-course-abu-dhabi' },
  { name: 'NEBOSH Course in Ajman', slug: 'Ajman', path:"/nebosh-course-ajman" },
  { name: 'NEBOSH Course in Fujairah', slug: 'Fujairah', path:"/nebosh-course-fujairah" },
  { name: 'NEBOSH Course in Ras Al Khaimah', slug: 'Ras AI Khaimah', path:"/nebosh-course-rak" },
  { name: 'NEBOSH Course in Sharjah', slug: 'Sharjah', path:"/nebosh-course-sharjah" },
  { name: 'NEBOSH Course in Umm Al Quwain', slug: 'Umm Al Quwain', path:"/nebosh-course-umm-al-quwain" },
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

export default function NeboshIgc2() {
  const [yearFilter, setYearFilter] = useState('All');
  const [showAllDates, setShowAllDates] = useState(false);
  const [igcBatches, setIgcBatches] = useState([]);
  const [showAllPapers, setShowAllPapers] = useState(false);
  const [showAllReasons, setShowAllReasons] = useState(false);
  const [regionTab, setRegionTab] = useState('All');
  const [copiedCity, setCopiedCity] = useState(null);
  const [showAllEnroll, setShowAllEnroll] = useState(false);
  const visibleEnrollItems = showAllEnroll ? whoCanEnroll : whoCanEnroll.slice(0, 3);
 
  const [certPreview, setCertPreview] = useState(false);
  const [certTab, setCertTab] = useState('recognition');
  const [showAllEntitlements, setShowAllEntitlements] = useState(false);

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    whatsapp_number: '',
    preferred_course: 'NEBOSH IGC',
    batch: '',
    city: '',
  });
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaReset, setCaptchaReset] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');
  const registerSectionRef = useRef(null);

  const loadBatches = () => {
    fetchPublicBatches()
      .then((res) => setIgcBatches((res.data || []).filter((b) => b.course_name === 'NEBOSH IGC')))
      .catch(() => {});
  };

  useEffect(() => {
    loadBatches();
  }, []);

  const filteredExamDates = yearFilter === 'All' ? examDates : examDates.filter((d) => d.year === yearFilter);
  const visibleExamDates = showAllDates ? filteredExamDates : filteredExamDates.slice(0, 5);
  const visiblePapers = showAllPapers ? questionPapers : questionPapers.slice(0, 4);
  const visibleReasons = showAllReasons ? whyChooseItems : whyChooseItems.slice(0, 3);
  const visibleContacts = regionTab === 'All' ? regionalContacts : regionalContacts.filter((c) => c.region === regionTab);

  const handleCopyPhone = (city, phone) => {
    navigator.clipboard.writeText(phone);
    setCopiedCity(city);
    setTimeout(() => setCopiedCity(null), 1500);
  };

  const handleSelectBatchAndScroll = (batchId) => {
    setForm((prev) => ({
      ...prev,
      preferred_course: 'NEBOSH IGC',
      batch: String(batchId),
    }));
    registerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFormSubmit = async (e) => {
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
        batch: form.batch ? Number(form.batch) : null,
        source: 'nebosh_igc_bottom_form',
        recaptcha_token: captchaToken,
      });

      setSubmitSuccess(res.data?.message || 'Registration successful!');
      setForm({
        full_name: '',
        email: '',
        whatsapp_number: '',
        preferred_course: 'NEBOSH IGC',
        batch: '',
        city: '',
      });
      setCaptchaReset((prev) => prev + 1);
      loadBatches();
    } catch (err) {
      setSubmitError(extractApiError(err));
      setCaptchaReset((prev) => prev + 1);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* =====================================================================
          5th: NEBOSH IGC EXAM DATES 2026 - 2027
         ===================================================================== */}
      <section className="w-full bg-[#f8f7fc] py-7 sm:py-10 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#e2daf3] text-[11px] font-bold uppercase tracking-[0.16em] text-[#a62675]">
              <Calendar className="w-3.5 h-3.5" />
              Official Exam Calendar
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#211859]">
              NEBOSH IGC Exam Dates 2026 &ndash; 2027
            </h2>
          </div>

          <div className="flex items-center justify-center gap-2 mb-5">
            {['All', '2026', '2027'].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => { setYearFilter(yr); setShowAllDates(false); }}
                className={`igc-filter-pill px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold cursor-pointer ${
                  yearFilter === yr ? 'is-active' : ''
                }`}
              >
                {yr === 'All' ? 'All (2026–2027)' : yr}
              </button>
            ))}
          </div>

          <div className="hidden sm:block igc-table-wrap rounded-2xl overflow-hidden">
            <table className="igc-table">
              <thead>
                <tr>
                  <th>Month/Year</th>
                  <th>Exam Date</th>
                  <th>Result Date</th>
                </tr>
              </thead>
              <tbody>
                {visibleExamDates.map((row) => (
                  <tr key={row.monthYear}>
                    <td className="font-bold text-[#a62675]">{row.monthYear}</td>
                    <td className="font-medium">{row.examDate}</td>
                    <td className="font-medium text-slate-600">{row.resultDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="sm:hidden space-y-2.5">
            {visibleExamDates.map((row) => (
              <div key={row.monthYear} className="igc-exec-card rounded-2xl p-4 space-y-1">
                <p className="text-sm font-bold text-[#a62675]">{row.monthYear}</p>
                <p className="text-xs text-[#211859]"><strong>Exam Date:</strong> {row.examDate}</p>
                <p className="text-xs text-slate-600"><strong>Result Date:</strong> {row.resultDate}</p>
              </div>
            ))}
          </div>

          {filteredExamDates.length > 5 && (
            <div className="text-center mt-5">
              <button
                type="button"
                onClick={() => setShowAllDates((prev) => !prev)}
                className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold gap-1.5 cursor-pointer"
              >
                <span>{showAllDates ? 'Show Fewer Dates' : `View All ${filteredExamDates.length} Exam Dates`}</span>
                {showAllDates ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          6th & 7th: NEBOSH CLASS SCHEDULES & UPCOMING NEBOSH COURSE BATCHES
         ===================================================================== */}
      <section className="w-full bg-white py-7 sm:py-10 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto space-y-12">

          {/* 6th: NEBOSH Class Schedules */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#211859] text-center mb-6">
              NEBOSH Class Schedules
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {classSchedules.map((sch) => (
                <div key={sch.days} className="igc-exec-card rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#211859] text-white text-[11px] font-bold">{sch.mode}</span>
                    <span className="text-xs font-bold text-[#a62675]">Max {sch.students} Students</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#211859]">{sch.days}</h3>
                  <div className="pt-2 border-t border-[#f0ebf8] space-y-1.5 text-xs sm:text-sm text-slate-600">
                    <p className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#a62675] shrink-0" />
                      <span className="font-semibold text-[#211859]">{sch.time}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#211859]/60 shrink-0" />
                      <span>Total Duration: <strong>{sch.duration}</strong></span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 7th: Upcoming NEBOSH Course Batches (Scroll Target!) */}
          <div id="upcoming-nebosh-batches" className="scroll-mt-28">
            <div className="text-center mb-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#211859]">
                Upcoming NEBOSH Course Batches
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Live seat availability — click Enroll to reserve your batch below
              </p>
            </div>
            {igcBatches.length > 0 && (
              <>
                <div className="hidden md:block igc-table-wrap rounded-2xl overflow-hidden">
                  <table className="igc-table">
                    <thead>
                      <tr>
                        <th>Course</th>
                        <th>Mode</th>
                        <th>Day</th>
                        <th>Date</th>
                        <th>Seats Left</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {igcBatches.map((b) => {
                        const isLow = b.seats_left > 0 && b.seats_left < 5;
                        return (
                          <tr key={b.id}>
                            <td className="font-bold">{b.course_name}</td>
                            <td>
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                {b.mode}
                              </span>
                            </td>
                            <td className="font-semibold">{b.schedule_days}</td>
                            <td className="font-medium text-[#a62675]">{b.date_range}</td>
                            <td>
                              <span className={`inline-flex items-center gap-1 font-extrabold text-xs px-2.5 py-1 rounded-full ${
                                isLow ? 'bg-rose-50 text-rose-600 border border-rose-200' : 'bg-[#f3effa] text-[#211859]'
                              }`}>
                                {isLow && <Flame className="w-3.5 h-3.5" />}
                                {b.seats_left} / {b.total_seats}
                              </span>
                            </td>
                            <td>
                              <button
                                type="button"
                                disabled={b.seats_left === 0}
                                onClick={() => handleSelectBatchAndScroll(b.id)}
                                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#211859] hover:bg-[#a62675] text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                              >
                                <span>{b.seats_left === 0 ? 'Full' : 'Enroll'}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="md:hidden space-y-3">
                  {igcBatches.map((b) => (
                    <div key={b.id} className="igc-exec-card rounded-2xl p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-[#211859]">{b.course_name}</span>
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">{b.mode}</span>
                      </div>
                      <p className="text-xs font-semibold text-[#a62675]">{b.date_range}</p>
                      <p className="text-xs text-slate-600">{b.schedule_days}</p>
                      <div className="flex items-center justify-between pt-2 border-t border-[#f0ebf8]">
                        <span className="text-xs font-bold text-[#211859]">Seats Left: {b.seats_left} / {b.total_seats}</span>
                        <button type="button" disabled={b.seats_left === 0} onClick={() => handleSelectBatchAndScroll(b.id)} className="px-3.5 py-1.5 rounded-lg bg-[#211859] text-white text-xs font-semibold">
                          Enroll
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

        </div>
      </section>
{/*      =====================================================================
          CERTIFICATION & RECOGNITION + SAMPLE CERTIFICATE ZOOM MODAL
         ===================================================================== */}
      <section className="w-full bg-white py-7 sm:py-10 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto">
          <div className="mb-7 space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#211859]">
              NEBOSH IGC <span className="text-[#a62675]">Certification &amp; International Recognition and Qualification Value</span>
            </h2>
            <div className="w-full rounded-xl bg-[#f3effa] border border-[#e6dff5] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs sm:text-sm font-semibold text-[#211859]">
                Globally Recognised Occupational Health and Safety Qualification
              </p>
              <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white text-[#a62675] border border-[#e2daf3]">
                Gold Learning Partner • 1844
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Compact Certificate Preview */}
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

            {/* Right Tabs */}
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
                      Globally Recognised Occupational Health and Safety Qualification
                    </h3>
                  </div>

                  <p className="text-sm sm:text-[15px] text-black leading-relaxed">
                    The NEBOSH International General Certificate (IGC) in Occupational Health and Safety is an internationally recognised qualification designed to develop essential knowledge and practical understanding of workplace health and safety.
                  </p>
                  <p>
                    The qualification is accredited and credit-rated by SQA Accreditation (Scottish Qualifications Authority Accreditation) and is included in the Scottish Credit and Qualifications Framework (SCQF) at Level 6, carrying 11 SCQF credit points
                  </p>
                  <div className="p-4 rounded-2xl bg-[#f8f7fc] border border-[#e6e0f3] space-y-2">
                    <p className="text-xs sm:text-sm text-[#211859] leading-relaxed">
                      Its  <strong className="text-[#a62675]">SCQF Level 6 classification is comparable to Level 3</strong> of the{' '} <strong>Regulated Qualifications Framework (RQF)</strong>
                    </p>
                    <p className="text-xs sm:text-sm text-black leading-relaxed">
                     in England and the  <strong>Credit and Qualifications Framework for Wales</strong> (CQFW).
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
                      Professional Membership Opportunities After NEBOSH IGC
                    </h3>
                  </div>
                  <p className="text-sm sm:text-[15px] text-black leading-relaxed">
                    Achieving the NEBOSH International General Certificate can also support your professional development and provide access to membership opportunities with recognised health and safety organisations, subject to their individual eligibility requirements.
                  </p>
                  <div className="space-y-2.5">
                    {(showAllEntitlements
                      ? qualificationEntitlements
                      : qualificationEntitlements.slice(0, 2)
                    ).map((item) => (
                      <div
                        key={item.heading}
                        className="p-3.5 rounded-2xl bg-[#f8f7fc] border border-[#e6e0f3] flex items-start gap-3"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#211859] text-amber-300 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>

                        <div className="space-y-1.5">
                          <h4 className="text-xs sm:text-sm font-bold text-[#211859] leading-snug">
                            {item.heading}
                          </h4>
                          {item.paragraphs.map((para, pIdx) => (
                            <p key={pIdx} className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                              {para.startsWith('Important:') ? (
                                <>
                                  <strong className="text-[#a62675]">Important:</strong>
                                  {para.replace('Important:', '')}
                                </>
                              ) : (
                                para
                              )}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => setShowAllEntitlements((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f3effa] hover:bg-[#e7def7] text-[#211859] text-xs font-bold transition-colors cursor-pointer"
                      >
                        <span>{showAllEntitlements ? 'Show Less' : 'View More'}</span>
                        {showAllEntitlements ? (
                          <ChevronUp className="w-3.5 h-3.5 text-[#a62675]" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5 text-[#a62675]" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Sample Certificate Zoom Modal */}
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
      {/* =====================================================================
          8th: DOWNLOAD NEBOSH IGC EXAM QUESTION PAPERS 2026 (View + Download)
         ===================================================================== */}
      <section className="w-full bg-[#f8f7fc] py-7 sm:py-10 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#e2daf3] text-[11px] font-bold uppercase tracking-[0.16em] text-[#a62675]">
              <FileText className="w-3.5 h-3.5" />
              2026 OBE Exam Archive • PDF
            </span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#211859]">
              Download NEBOSH IGC Exam Question Papers 2026
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visiblePapers.map((paper) => (
              <div key={paper.month} className="paper-download-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="paper-pdf-icon w-11 h-11 rounded-xl flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-[#211859] truncate">{paper.month}</h3>
                    <p className="text-xs font-medium text-slate-500">{paper.tag}</p>
                  </div>
                </div>

                {/* View PDF + Download PDF Buttons Side-by-Side */}
                <div className="flex items-center gap-2.5 shrink-0">
                  <a
                    href={paper.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-3.5 py-2.5 rounded-xl bg-[#f3effa] hover:bg-[#211859] text-[#211859] hover:text-white border border-[#dfd6f2] text-xs font-semibold gap-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </a>

                  <a
                    href={paper.pdfUrl}
                    download={paper.fileName}
                    className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-4 py-2.5 rounded-xl text-xs font-semibold gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {questionPapers.length > 4 && (
            <div className="text-center mt-6">
              <button
                type="button"
                onClick={() => setShowAllPapers((prev) => !prev)}
                className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-7 py-2.5 rounded-full text-xs sm:text-sm font-semibold gap-2 cursor-pointer"
              >
                <span>
                  {showAllPapers ? 'Show Less' : `View More (${questionPapers.length - 4})`}
                </span>
                {showAllPapers ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          9th & 10th: WHY CHOOSE OUR NEBOSH TRAINING & WHO CAN ENROLL?
         ===================================================================== */}
      <section className="w-full bg-white py-7 sm:py-10 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto space-y-12">

          {/* 9th: Why Choose Our NEBOSH Training */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-6">
              <h2 className="mt-1 mb-3 text-2xl sm:text-3xl font-bold text-[#211859]">Why Choose Our NEBOSH IGC Training?</h2>

              <p className="text-[11px] font-bold tracking-[0.10em] text-slate-600">Get the right learning resources, expert guidance, and academic support to prepare confidently for your NEBOSH IGC examination.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {visibleReasons.map((item) => {
                const IconComp = item.icon;
                return (
                  <div key={item.title} className="why-nebosh-card rounded-2xl p-5 flex flex-col items-center text-center h-full">
                    <div className="why-icon-halo w-12 h-12 rounded-2xl flex items-center justify-center mb-3">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#f3effa] text-[#a62675] mb-1.5">
                      {item.highlight}
                    </span>
                    <h3 className="text-base font-bold text-[#211859]">{item.title}</h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="text-center mt-6">
              <button
                type="button"
                onClick={() => setShowAllReasons((prev) => !prev)}
                className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-7 py-2.5 rounded-full text-xs sm:text-sm font-semibold gap-2 cursor-pointer"
              >
                <span>{showAllReasons ? 'Show Less' : 'View More Benefits (3)'}</span>
                {showAllReasons ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>

{/* 10th Who Can Enroll in the NEBOSH IGC Course? (Reference UI Upgraded!) */}

          <div className="pt-4 border-t border-[#ece7f6] space-y-8">

            {/* Top Split: Heading Left + 3D Helmet & Safety Shield Visual Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f3effa] border border-[#e2daf3] text-xs font-bold text-[#211859]">
                  <Users className="w-3.5 h-3.5 text-[#a62675]" />
                  <span>Explore Your Eligibility</span>
                </span>

                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#211859] leading-tight">
                  Who Can Enroll in the{' '}
                  <span className="text-[#a62675]">NEBOSH IGC</span> Course?
                </h2>

                <div className="w-14 h-[3px] rounded-full bg-gradient-to-r from-[#211859] to-[#a62675]" />

                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-xl">
                  The NEBOSH International General Certificate (IGC) is suitable for individuals
                  looking to build, advance, or strengthen their careers in occupational health and safety.
                </p>
              </div>

              {/* Crisp Inline 3D-Style Yellow Helmet + Royal Indigo Safety Shield Graphic */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative w-64 sm:w-72 h-44 sm:h-48 rounded-3xl bg-gradient-to-br from-[#f3effa] via-white to-[#fce7f3]/60 border border-[#e6dff5] flex items-center justify-center overflow-hidden shadow-sm">
                  {/* Subtle Industrial Skyline Silhouette */}
                  <svg viewBox="0 0 280 160" className="w-full h-full" aria-hidden="true">
                    <defs>
                      <linearGradient id="cgShieldGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#211859" />
                        <stop offset="100%" stopColor="#a62675" />
                      </linearGradient>
                      <linearGradient id="cgHelmetGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#fde047" />
                        <stop offset="100%" stopColor="#eab308" />
                      </linearGradient>
                    </defs>

                    {/* Faint Background Circle & Plant Silhouette */}
                    <circle cx="155" cy="90" r="72" fill="#ede8f8" opacity="0.7" />
                    <path d="M20 135V95h16v40M42 135V80h18v55M210 135V85h14v50M232 135V70h16v65" stroke="#d4cae8" strokeWidth="3" fill="none" />

                    {/* Royal Indigo-Magenta Safety Shield */}
                    <path
                      d="M180 28 L228 45 V82 C228 112 206 132 180 140 C154 132 132 112 132 82 V45 Z"
                      fill="url(#cgShieldGrad)"
                      stroke="#ffffff"
                      strokeWidth="4"
                    />
                    <path
                      d="M164 85 L176 97 L200 71"
                      fill="none"
                      stroke="#fcd34d"
                      strokeWidth="6.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Glossy Yellow Safety Helmet */}
                    <path
                      d="M66 112 C66 76 90 54 120 54 C150 54 172 76 172 112 Z"
                      fill="url(#cgHelmetGrad)"
                      stroke="#ca8a04"
                      strokeWidth="2.5"
                    />
                    <path d="M110 55 H130 V98 H110 Z" fill="#fef08a" opacity="0.75" />
                    <rect x="56" y="109" width="126" height="13" rx="6.5" fill="#facc15" stroke="#a16207" strokeWidth="2.5" />
                    <ellipse cx="120" cy="133" rx="62" ry="6" fill="#211859" opacity="0.1" />
                  </svg>
                </div>
              </div>
            </div>

           {/* First 3 Cards Shown Initially -> View More Expands All 7 (Static Non-Clickable Cards) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {visibleEnrollItems.map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`enroll-pro-card rounded-2xl p-5 flex items-start gap-4 ${
                      item.isWide ? 'md:col-span-2 lg:col-span-3 enroll-wide-wave items-center' : ''
                    }`}
                  >
                    <span className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${item.iconBg}`}>
                      <IconComp className="w-6 h-6" />
                    </span>

                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-[15px] font-bold text-[#211859] leading-snug">
                        {item.label}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Clean View More / Show Less Toggle */}
            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => setShowAllEnroll((prev) => !prev)}
                className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-7 py-2.5 rounded-full text-xs sm:text-sm font-semibold gap-1.5 cursor-pointer"
              >
                <span>{showAllEnroll ? 'Show Less' : `View More (${whoCanEnroll.length - 3} More)`}</span>
                {showAllEnroll ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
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
              Find NEBOSH Courses in Your Preferred Location in the UAE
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
              <h2 className="text-2xl sm:text-3xl font-bold text-[#211859]">Get NEBOSH Course Information for Your Preferred Location</h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">Connect with our team in the UAE to receive location-specific information about course availability,training schedules, fees, learning options, and registration.</p>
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
<ReviewsAndFeedback />
     {/* =====================================================================
          REMAINING: LEARNER'S JOURNEY + REGISTER COURSE & EXAM (30% IMG + 70% FORM)
         ===================================================================== */}
      <section className="w-full bg-white border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto space-y-12">

          <div>
            <h2 className="text-2xl sm:text-3xl py-4 sm:py-7 font-bold text-[#211859] leading-snug text-center">
                  NEBOSH IGC Registration &amp; Certification Journey
                </h2> 
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-6 space-y-3">               
                <h3 className="text-xl sm:text-2xl font-bold text-[#211859] leading-snug">
                  Your NEBOSH Learning Journey, Simplified &ndash; Step by Step
                </h3>
                <p className="text-sm text-black leading-relaxed"> From Course Enquiry to Certification &ndash; We&apos;re With You at Every Step!</p>
                <p className="text-sm text-black leading-relaxed">
                  Starting your NEBOSH International General Certificate (IGC) journey is easier with the right guidance. At <strong>Cognisphere Management and Consultancy</strong>, we provide dedicated learner support throughout every stage of your training journey, from your initial course enquiry and registration to expert-led training, mock tests for examination preparation, and certification guidance.
                </p>
                <p className="text-sm text-black leading-relaxed">
                  Our structured approach ensures you understand each step, stay on track with your learning, and receive the academic assistance you need to work towards your NEBOSH IGC qualification.
                </p>
              </div>

              <div className="lg:col-span-6 flex justify-center lg:justify-end">
                <div className="igc-exec-card rounded-3xl p-2.5 bg-white overflow-hidden w-full max-w-[400px]">
                    <img
                      src={learnersJourneyImg}
                      alt="NEBOSH IGC Learner's Journey at Cognisphere"
                      className="w-full max-h-[350px] sm:max-h-[380px] object-contain rounded-2xl block mx-auto"
                    />
                </div>
              </div>
            </div>
          </div>

          {/* Register Section: 30% Left Poster + 70% Right Form (With Subtitle Header!) */}
          <div ref={registerSectionRef} id="nebosh-register" className="scroll-mt-28 pt-6 border-t border-[#ece7f6]">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#211859] text-center mb-7">
              Register NEBOSH IGC Course &amp; Exam
            </h2>

            <div className="flex flex-col lg:flex-row gap-6 items-stretch">

              {/* 30% Left Poster */}
              <div className="w-full lg:w-[30%] igc-exec-card rounded-3xl overflow-hidden flex items-center justify-center bg-white p-2.5">
                {posterLeftImg ? (
                  <img
                    src={posterLeftImg}
                    alt="NEBOSH Course Process"
                    className="w-full h-full max-h-[450px] object-contain rounded-2xl"
                  />
                ) : (
                  <div className="w-full min-h-[320px] rounded-2xl border-2 border-dashed border-[#dcd3ef] bg-[#faf9fd] flex flex-col items-center justify-center text-center p-6">
                    <ImageIcon className="w-10 h-10 text-[#a62675]/75 mb-2" />
                    <p className="text-sm font-bold text-[#211859]">Poster Slot 1</p>
                    <span className="text-xs text-slate-400 mt-1">Add path in posterLeftImg</span>
                  </div>
                )}
              </div>

              {/* 70% Right Registration Form (Top Header + Subtitle Fixes Extra Space!) */}
              <div className="w-full lg:w-[70%] igc-exec-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
                {submitSuccess ? (
                  <div className="text-center py-10 my-auto">
                    <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto mb-3" />
                    <h3 className="text-xl font-bold text-[#211859]">Registration Successful!</h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-2">{submitSuccess}</p>
                    <button type="button" onClick={() => setSubmitSuccess('')} className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden mt-6 px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer">
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    {/* Form Top Title & Subtitle */}
                    <div className="pb-3 border-b border-[#ece7f6]">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#a62675]">
                        Free Admissions &amp; Exam Counselling
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-[#211859] mt-0.5">
                        Enroll Now or Request Batch Details
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Fill in your details below — our NEBOSH Gold Partner advisor will reach out within 24 hours.
                      </p>
                    </div>

                    {submitError && (
                      <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="relative">
                        <User className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input type="text" required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Enter Your Full Name" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-sm focus:outline-none focus:border-[#a62675]" />
                      </div>

                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email Address" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-sm focus:outline-none focus:border-[#a62675]" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <PhoneInput
                            value={form.whatsapp_number}
                            onChange={(val) => setForm({ ...form, whatsapp_number: val })}
                        />
                      </div>

                      <div className="relative">
                        <MapPin className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input type="text" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Enter Your City" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-sm focus:outline-none focus:border-[#a62675]" />
                      </div>
                    </div>

                    <div className="relative">
                      <BookOpen className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <select required value={form.preferred_course} onChange={(e) => setForm({ ...form, preferred_course: e.target.value, batch: '' })} className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-sm cursor-pointer focus:outline-none focus:border-[#a62675]">
                        <option value="">Select Your Preferred Course</option>
                        {ALL_COURSE_OPTIONS.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    {form.preferred_course.toLowerCase().includes('nebosh') && igcBatches.length > 0 && (
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-[#a62675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <select required value={form.batch} onChange={(e) => setForm({ ...form, batch: e.target.value })} className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f8f7fc] border border-[#a62675]/50 text-sm cursor-pointer focus:outline-none focus:border-[#a62675]">
                          <option value="">Select Upcoming NEBOSH Batch *</option>
                          {igcBatches.map((b) => (
                            <option key={b.id} value={b.id} disabled={b.seats_left === 0}>
                              {b.schedule_days} ({b.date_range}) — {b.seats_left}/{b.total_seats} Seats
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <GoogleRecaptcha onTokenChange={setCaptchaToken} resetTrigger={captchaReset} />

                    <button type="submit" disabled={submitting} className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden w-full sm:w-auto px-10 py-3 rounded-xl text-sm font-semibold gap-2 cursor-pointer disabled:opacity-60">
                      <Send className="w-4 h-4" />
                      <span>{submitting ? 'Submitting...' : 'Register Now'}</span>
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>

        </div>
      </section>
    </>
  );
}