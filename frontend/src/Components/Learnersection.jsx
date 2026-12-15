import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { Award, ShieldCheck } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import './Learnersection.css';

// Compact Learners List
const learners = [
  { name: 'Ms. MARIYA KHATIP', course: 'Hightfeild International Level 3 IADT', img: '/Pictures/learner-1.webp', to: '/courses/iosh' },
  { name: 'Mr. ALEX KANNAN', course: 'NEBOSH IGC', img: '/Pictures/learner-2.webp', to: '/courses/nebosh-igc' },
  { name: 'Ms. EDWIN DEVADHAS SELVARAJ', course: 'Highfield International Level 3 IADT', img: '/Pictures/learner-3.webp', to: '/courses/highfield' },
  { name: 'Mr. KIRAN KUMAR POLOJU', course: 'IOSH MS', img: '/Pictures/learner-4.webp', to: '/courses/nebosh-igc' },
  { name: 'Mr. KAVIN K', course: 'NEBOSH IGC', img: '/Pictures/learner-5.webp', to: '/courses/osha' },
  { name: 'Mr. PRANEET', course: 'IOSH MS', img: '/Pictures/learner-6.webp', to: '/courses/nebosh-idip' },
  { name: 'Mr. KALIYAPERUMAL', course: 'NEBOSH IGC', img: '/Pictures/learner-7.webp', to: '/courses/bcsp' },
];

const neboshCertImg = '/Pictures/Gold-Certificate.webp';

function Learnersection() {
  return (
    <section className="w-full bg-white py-7 sm:py-10 overflow-hidden">
      <div className="w-[90%] max-w-[1400px] mx-auto">

        {/* Heading */}
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#a62675]">
            Learners who crossed the finish line and completed their courses successfully.
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-[#211859]">
            Meet the Achievers Who Mastered the Course
          </h2>
        </div>

        {/* 3D Curved Coverflow Slider (Mobile: Clean 1-by-1, No Side Edges | Desktop: Balanced 3 Cards) */}
        <Swiper
          modules={[Autoplay, EffectCoverflow, Pagination]}
          effect="coverflow"
          centeredSlides
          loop
          grabCursor
          initialSlide={1}
          speed={2500}
          autoplay={{ delay: 2500, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          coverflowEffect={{
            rotate: 18,
            stretch: 0,
            depth: 95,
            modifier: 1,
            slideShadows: false,
          }}
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 24 },
            640: { slidesPerView: 3, spaceBetween: 16 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}
          className="learners-swiper"
        >
          {learners.map((item) => (
            <SwiperSlide key={item.name}>
              <div className="learner-card flex flex-col items-center text-center py-2">

                {/* Photo Slot (Compact on Phone | Larger on Laptop to fill space!) */}
                <div className="learner-photo-box w-48 h-56 sm:w-56 sm:h-64 lg:w-[275px] lg:h-[305px] rounded-2xl overflow-hidden bg-[#f8f7fc] flex items-center justify-center">
                  {item.img && (
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                </div>

                {/* Name */}
                <h3 className="mt-4 text-sm font-bold text-[#211859] uppercase tracking-wide">
                  {item.name}
                </h3>

                {/* Redirect Course Button (Cleanly visible on Mobile & Desktop) */}
                {/* <Link
                  to={item.to}
                  className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden mt-2.5 gap-1.5 px-5 py-2 rounded-lg text-xs font-semibold text-white max-w-[235px] lg:max-w-[275px]"
                > */}
                  <Award className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>{item.course}</span>
                {/* </Link> */}

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* ================= PART 2: NEBOSH GOLD LEARNING PARTNER CERTIFICATE ================= */}
        <div className="mt-8 sm:mt-10 pt-8 sm:pt-10 border-t border-[#ece7f6]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* LEFT: Certificate Image Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="nebosh-cert-frame w-full max-w-[310px] sm:max-w-[360px] lg:max-w-[400px] aspect-[3/4] rounded-2xl overflow-hidden p-3 flex items-center justify-center">
                {neboshCertImg ? (
                  <img
                    src={neboshCertImg}
                    alt="NEBOSH Gold Learning Partner Certificate - Cognisphere"
                    className="w-full h-full object-contain rounded-xl"
                  />
                ) : (
                  <div className="w-full h-full border-2 border-dashed border-[#dfd6f2] rounded-xl bg-[#f8f7fc] flex flex-col items-center justify-center text-center p-6">
                    <Award className="w-12 h-12 text-[#E0B04A] mb-3" />
                    <p className="text-sm font-bold text-[#211859]">NEBOSH Gold Certificate</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Learning Partner • Gold 1844
                    </p>
                  
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT: Title, Description */}
            <div className="lg:col-span-7 text-left">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f3effa] border border-[#e2daf3] text-xs font-semibold text-[#211859] mb-4">
                <ShieldCheck className="w-4 h-4 text-[#E0B04A]" />
                NEBOSH Gold Learning Partner | Official Recognition
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#211859] leading-snug">
                Excellence in Safety Education – Proud to Be a {' '}
                 <span className="text-[#a62675]">NEBOSH Gold Learning Partner</span>
              </h2>

              <div className="mt-5 space-y-4 text-sm sm:text-[15px] text-black leading-relaxed">
                <p>
                  At Cognisphere Management and Consultancy, we are proud to be recognized as an official <strong><Link to="https://apps.nebosh.org.uk/where-to-study/SearchResult?tab=partner&keyword=1844"className=' text-[#a62675]'>NEBOSH Gold Learning Partner (1844)</Link></strong>. This recognition reflects our commitment to delivering quality NEBOSH training, providing dedicated learner support and maintaining high standards in professional safety education.
                </p>
                <p>
                 Our goal is to make internationally recognized safety qualifications more accessible while helping learners develop the knowledge, confidence and competencies required to succeed in the health and safety profession.
                </p>
                <p>
                 Through experienced trainers, structured learning programs, comprehensive study resources and personalized academic guidance, we strive to create a supportive learning experience at every stage – from initial enrolment to assessment preparation.
                </p>
                <p>
                 Choosing Cognisphere means learning with a recognized NEBOSH Gold Learning Partner that places quality education, learner development and professional growth at the heart of its training approach
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Learnersection;