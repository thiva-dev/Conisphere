import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Keyboard } from 'swiper/modules';
import { ChevronLeft, ChevronRight, ArrowRight, Image as ImageIcon } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/effect-fade';
import './Heroslider.css';

const slidesData = [
  {
    id: 1,
    image: '/Homepages/banner-1.webp',
    alt: ' NEBOSH IGC Christmas and New Year Offer Banner Image',
    buttonText: 'Book Your Seat',
    redirectTo: '#get-in-touch',
  },
  {
    id: 2,
    image: '/Homepages/banner-2.jpeg',
    alt: 'Global HSE Certification Courses - NEBOSH, IOSH, OSHA',
    buttonText: 'Learnmore Nebosh-IGC',
    redirectTo: '/nebosh-igc',
  },
  {
    id: 3,
    image: '/Homepages/banner-3.jpeg',
    alt: 'India & Dubai/GCC HSE Job Placement Support',
    buttonText: 'Book Your Seat',
    redirectTo: '#get-in-touch',
  },
];

function Heroslider() {
  const [swiperRef, setSwiperRef] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // 1. "Book Your Seat" -> Triggers RegisterSection's exact "Get in Touch" Popup!
  const handleOpenGetInTouchPopup = () => {
    const getInTouchBtn = Array.from(document.querySelectorAll('#register button')).find(
      (btn) => btn.textContent?.toLowerCase().includes('get in touch')
    );
    if (getInTouchBtn) {
      getInTouchBtn.click();
    } else {
      document.getElementById('register')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // 2. "Explore Courses" -> Scrolls smoothly to TrainingAndContacts "Our Popular Courses"!
  const handleScrollToPopularCourses = () => {
    const byId = document.getElementById('popular-courses');
    if (byId) {
      byId.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const heading = Array.from(document.querySelectorAll('h2')).find((el) =>
      el.textContent?.toLowerCase().includes('our popular courses')
    );
    const target = heading?.closest('section') || heading;
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderRedirectButton = (slide) => {
    const btnClasses =
      'hero-cta-btn inline-flex items-center gap-1.5 sm:gap-2.5 pl-2.5 pr-1 py-0.5 sm:pl-6 sm:pr-2.5 sm:py-2 lg:pl-7 lg:pr-3 lg:py-2.5 rounded-full text-[9.5px] sm:text-xs lg:text-sm font-extrabold tracking-wide cursor-pointer';

    const content = (
      <>
        <span>{slide.buttonText}</span>
        <span className="hero-cta-arrow w-4 h-4 sm:w-7 sm:h-7 lg:w-8 lg:h-8 rounded-full flex items-center justify-center">
          <ArrowRight className="w-2.5 h-2.5 sm:w-4 sm:h-4" />
        </span>
      </>
    );

    if (slide.redirectTo === '#get-in-touch') {
      return (
        <button type="button" onClick={handleOpenGetInTouchPopup} className={btnClasses}>
          {content}
        </button>
      );
    }

    if (slide.redirectTo === '#popular-courses') {
      return (
        <button type="button" onClick={handleScrollToPopularCourses} className={btnClasses}>
          {content}
        </button>
      );
    }

    if (slide.redirectTo.startsWith('http')) {
      return (
        <a href={slide.redirectTo} target="_blank" rel="noopener noreferrer" className={btnClasses}>
          {content}
        </a>
      );
    }

    return (
      <Link to={slide.redirectTo} className={btnClasses}>
        {content}
      </Link>
    );
  };

  return (
    <section className="hero-slider-wrapper w-full group">
      <Swiper
        modules={[Autoplay, EffectFade, Keyboard]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoHeight={true}
        loop={true}
        speed={800}
        autoplay={{
          delay: 4800,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        keyboard={{ enabled: true }}
        onSwiper={setSwiperRef}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="w-full h-auto"
      >
        {slidesData.map((slide) => (
          <SwiperSlide key={slide.id} className="relative w-full overflow-hidden">
            {slide.image ? (
              <img src={slide.image} alt={slide.alt} className="hero-slide-img" />
            ) : (
              <div className="w-full min-h-[300px] sm:min-h-[420px] flex flex-col items-center justify-center text-center px-6 bg-gradient-to-br from-[#1b144a] via-[#211859] to-[#3a1654]">
                <div className="border-2 border-dashed border-purple-300/35 rounded-2xl px-6 py-8 sm:px-14 sm:py-12 bg-white/5 backdrop-blur-sm max-w-xl w-full">
                  <ImageIcon className="w-8 h-8 sm:w-10 sm:h-10 text-purple-300/70 mx-auto mb-2.5" />
                  <p className="text-white font-semibold text-sm sm:text-lg">
                    Slide {slide.id} — Banner Image Slot
                  </p>
                  <p className="text-purple-200/75 text-xs sm:text-sm mt-1">{slide.alt}</p>
                </div>
              </div>
            )}

            {/* CENTERED ROLL-UP / ROLL-IN BUTTON OVERLAY */}
            <div className="hero-bottom-overlay absolute inset-x-0 bottom-0 h-14 sm:h-32 flex items-end justify-center pb-5 sm:pb-12 px-4 pointer-events-none">
              <div className="hero-cta-roll pointer-events-auto">
                {renderRedirectButton(slide)}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* CUSTOM LEFT / RIGHT GLASS ARROWS */}
      <button
        type="button"
        onClick={() => swiperRef?.slidePrev()}
        className="hero-arrow-btn absolute left-1.5 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-6 h-6 sm:w-11 sm:h-11 rounded-full flex items-center justify-center cursor-pointer"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
      </button>

      <button
        type="button"
        onClick={() => swiperRef?.slideNext()}
        className="hero-arrow-btn absolute right-1.5 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-6 h-6 sm:w-11 sm:h-11 rounded-full flex items-center justify-center cursor-pointer"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
      </button>

      <div className="absolute bottom-1 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2">
        {slidesData.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => swiperRef?.slideToLoop(index)}
            className={`hero-dot ${activeIndex === index ? 'is-active' : ''}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default Heroslider;