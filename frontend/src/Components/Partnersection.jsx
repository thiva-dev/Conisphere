import React from 'react';
import { Link } from 'react-router-dom';
import { Award } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import './Partnersection.css';

// 4 Accredited Partners (Equal Size & Symmetrical Alignment)
const partners = [
  {
    name: 'NEBOSH Learning Partner',
    code: 'Gold 1844',
    src: '/Pictures/Nebosh-logo-Horizontal.webp',
    redirectTo: '/courses/nebosh-igc',
  },
  {
    name: 'IOSH Approved Provider',
    code: 'Centre 5331',
    src: '/Pictures/partner-1.webp',
    redirectTo: '/courses/iosh',
  },
  {
    name: 'BCSP Certified',
    code: 'CSP & ASP',
    src: '/Pictures/partner-2.webp',
    redirectTo: '/courses/bcsp',
  },
  {
    name: 'Highfield Approved Centre',
    code: 'No. 37570',
    src: '/Pictures/partner-3.webp',
    redirectTo: '/courses/highfield',
  },
];

function Diamond() {
  return (
    <svg width="11" height="11" viewBox="0 0 14 14" aria-hidden="true" className="shrink-0">
      <rect x="2" y="2" width="10" height="10" transform="rotate(45 7 7)" fill="#E0B04A" />
    </svg>
  );
}

function Partnersection() {
  return (
    <section className="w-full py-6 sm:py-8">
      <div className="partners-box-bg relative w-[90%] max-w-[1400px] mx-auto rounded-2xl sm:rounded-3xl overflow-hidden px-5 sm:px-8 lg:px-10 py-7 sm:py-10">

        {/* Subtle Brand Ambient Glow */}
        <div
          aria-hidden="true"
          className="partners-glow pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] sm:h-[420px] sm:w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        />

        {/* Heading */}
        <div className="relative flex items-center justify-center gap-3 sm:gap-4">
          <span className="hidden h-0.5 w-12 sm:block md:w-20 bg-gradient-to-r from-transparent to-[#E0B04A]" />
          <Diamond />
          <h2 className="text-center text-xl sm:text-2xl lg:text-[30px] font-semibold tracking-wide text-[#211859]">
            Accredited Partners
          </h2>
          <Diamond />
          <span className="hidden h-0.5 w-12 sm:block md:w-20 bg-gradient-to-l from-transparent to-[#E0B04A]" />
        </div>

        {/* ================= DESKTOP VIEW (>= 1024px): Equal 4-Column Symmetrical Row ================= */}
        <div className="relative mt-9 hidden lg:grid lg:grid-cols-4 gap-5 xl:gap-7 items-center">
          {partners.map((p, i) => (
            <Link
              key={p.name}
              to={p.redirectTo}
              aria-label={`${p.name} - ${p.code}`}
              style={{ animationDelay: `${0.08 + i * 0.1}s, ${0.35 + i * 0.22}s` }}
              className="partner-card group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border-t-[4px] border-[#E0B04A] bg-white p-5 h-[132px] xl:h-[148px] w-full transition-[transform,box-shadow] duration-300 hover:-translate-y-2.5 hover:scale-[1.03]"
            >
              {p.src ? (
                <img
                  src={p.src}
                  alt={p.name}
                  className="max-h-[78%] max-w-[84%] object-contain"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-center">
                  <Award className="w-6 h-6 text-[#E0B04A] mb-1" />
                  <span className="text-xs font-bold text-[#211859] leading-tight">
                    {p.name}
                  </span>
                  <span className="mt-1 text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-[#f3effa] text-[#a62675]">
                    {p.code}
                  </span>
                </div>
              )}

              {/* Gold Shine Sweep */}
              <span className="pointer-events-none absolute left-[-75%] top-0 h-full w-2/5 -skew-x-[20deg] bg-[#E0B04A]/25 transition-[left] duration-700 group-hover:left-[135%]" />
            </Link>
          ))}
        </div>

        {/* ================= MOBILE & TABLET VIEW (< 1024px): Clean Slider ================= */}
        <div className="relative mt-7 block lg:hidden">
          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={24}
            loop
            grabCursor
            speed={700}
            autoplay={{ delay: 2400, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true }}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 24 },
              640: { slidesPerView: 2, spaceBetween: 20 },
            }}
            className="partners-mobile-swiper"
          >
            {partners.map((p) => (
              <SwiperSlide key={`mob-${p.name}`} className="px-2">
                <Link
                  to={p.redirectTo}
                  aria-label={`${p.name} - ${p.code}`}
                  className="partner-card group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border-t-[4px] border-[#E0B04A] bg-white p-5 h-[132px] sm:h-[140px] w-full"
                >
                  {p.src ? (
                    <img
                      src={p.src}
                      alt={p.name}
                      className="max-h-[82%] max-w-[85%] object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center">
                      <Award className="w-6 h-6 text-[#E0B04A] mb-1.5" />
                      <span className="text-xs font-bold text-[#211859] leading-tight">
                        {p.name}
                      </span>
                      <span className="mt-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#f3effa] text-[#a62675]">
                        {p.code}
                      </span>
                    </div>
                  )}

                  <span className="pointer-events-none absolute left-[-75%] top-0 h-full w-2/5 -skew-x-[20deg] bg-[#E0B04A]/25 transition-[left] duration-700 group-hover:left-[135%]" />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
}

export default Partnersection;