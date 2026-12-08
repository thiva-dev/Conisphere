import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar, ChevronDown, ChevronUp, GraduationCap, Wrench, Building2,
  Briefcase, Globe, Laptop, Clock, MapPin, Phone,
  Copy, Check, Image as ImageIcon, User, Mail, BookOpen, Send,
  CheckCircle2, AlertCircle, Flame, ArrowRight,
  FileText, Download, Eye, UserCheck, Trophy, TrendingUp
} from 'lucide-react';
import { fetchPublicBatches, submitEnquiry } from '../api';
import GoogleRecaptcha from '../Components/GoogleRecaptcha';
import './NeboshIgc.css';
import PhoneInput from '../Components/PhoneInput';
import ReviewsAndFeedback from '../Components/ReviewsAndFeedback';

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
  { icon: UserCheck, title: 'Expert Tutors', highlight: '15+ Years Experience', desc: 'Learn from Chartered Health & Safety Professionals with 15+ years of industry experience.' },
  { icon: Trophy, title: 'Proven Success', highlight: 'High Pass Rates', desc: 'Consistently high pass rates with comprehensive exam preparation support.' },
  { icon: Laptop, title: 'Flexible Learning', highlight: '100% Live Online', desc: 'Study from anywhere with interactive live online classes and flexible batch schedules.' },
  { icon: TrendingUp, title: 'Career Advancement', highlight: '90% Salary Growth', desc: '90% of our graduates report promotion or salary increase within 12 months.' },
  { icon: Globe, title: 'Global Recognition', highlight: '180+ Countries', desc: 'NEBOSH qualifications are respected by employers in over 180 countries.' },
  { icon: Wrench, title: 'Practical Skills', highlight: 'Real Case Studies', desc: 'Real-world case studies and practical workplace risk assessment practice.' },
];

const whoCanEnroll = [
  { label: 'Fresh Graduates', icon: GraduationCap },
  { label: 'Hands-on Learners', icon: Wrench },
  { label: 'Corporate Teams', icon: Building2 },
  { label: 'Working Professionals', icon: Briefcase },
  { label: 'International Learners', icon: Globe },
  { label: 'Remote Students', icon: Laptop },
];

const courseLocations = [
  { name: 'Dubai', slug: 'dubai' },
  { name: 'Abu Dhabi', slug: 'abu-dhabi' },
  { name: 'Ajman', slug: 'Ajman' },
  { name: 'Fujairah', slug: 'Fujairah' },
  { name: 'Ras AI Khaimah', slug: 'Ras AI Khaimah' },
  { name: 'Sharjah', slug: 'Sharjah' },
  { name: 'Umm AI Quwain', slug: 'Umm AI Quwain' },
];

const regionTabs = ['All', 'UAE'];
const regionalContacts = [
  { city: 'Dubai', region: 'UAE', phone: '+971 52 376 4712' },
  { city: 'Abu Dhabi', region: 'UAE', phone: '+971 52 376 4712' },
  { city: 'Ajman', region: 'UAE', phone: '+971 52 376 4712' },
  { city: 'Fujairah', region: 'UAE', phone: '+971 52 376 4712' },
  { city: 'Ras AI Khaimah', region: 'UAE', phone: '+971 52 376 4712' },
  { city: 'Sharjah', region: 'UAE', phone: '+971 52 376 4712' },
  { city: 'Umm AI Quwain', region: 'UAE', phone: '+971 52 376 4712' },
];

const courseOptions = [
  'NEBOSH IGC (International General Certificate)',
  'NEBOSH HSW (Health & Safety at Work)',
  'IOSH Managing Safely',
  'OSHA 30-Hour Construction / General',
  'Highfield International Level 3',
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

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    whatsapp_number: '',
    preferred_course: 'NEBOSH IGC (International General Certificate)',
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
      preferred_course: 'NEBOSH IGC (International General Certificate)',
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
        preferred_course: 'NEBOSH IGC (International General Certificate)',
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
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#a62675]">COGNISPHERE ADVANTAGE</p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#211859]">Why Choose Our NEBOSH Training</h2>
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
                <span>{showAllReasons ? 'Show Less' : 'View More Benefits (6)'}</span>
                {showAllReasons ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* 10th: Who Can Enroll? */}
          <div className="pt-4 border-t border-[#ece7f6]">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#211859] text-center mb-6">
              Who Can Enroll?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {whoCanEnroll.map((item) => {
                const IconComp = item.icon;
                return (
                  <div key={item.label} className="igc-enroll-pill rounded-2xl px-5 py-3.5 flex items-center gap-3.5">
                    <span className="w-9 h-9 rounded-xl bg-[#f3effa] text-[#a62675] flex items-center justify-center shrink-0">
                      <IconComp className="w-4 h-4" />
                    </span>
                    <span className="text-sm font-bold text-[#211859]">{item.label}</span>
                  </div>
                );
              })}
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
            <h2 className="text-xl sm:text-2xl font-bold text-[#211859] text-center mb-6">
              We&rsquo;re also offering the NEBOSH Certificate Course in these Locations:
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {courseLocations.map((loc) => (
                <Link key={loc.slug} to={`/locations/${loc.slug}`} className="igc-enroll-pill inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-[#211859] hover:text-[#a62675]">
                  <MapPin className="w-3.5 h-3.5 text-[#a62675]" />
                  <span>{loc.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="text-center mb-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#211859]">Regional Contact Numbers</h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">Get in touch with our offices across different locations</p>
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
      <section className="w-full bg-white py-7 sm:py-10 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto space-y-12">

          {/* Balanced Learner's Journey Size & Tight Middle Spacing */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#211859] text-center mb-8">
              NEBOSH IGC Course Registration and Process Overview
            </h2>

            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-6 space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#f3effa] text-[#a62675] text-[11px] font-bold uppercase tracking-wider">
                  Step-by-Step Support
                </span>
                <h4 className=" font-bold text-[#211859] leading-snug">
                  NEBOSH IGC Training &ndash; Learner&rsquo;s Journey at Cognisphere
                </h4>
                <p className="text-sm text-black leading-relaxed">
                  At Cognisphere Management and Consultancy, learners are supported at every stage of
                  their NEBOSH IGC journey&mdash;from initial inquiry to certification and beyond.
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
                        {courseOptions.map((c) => (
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