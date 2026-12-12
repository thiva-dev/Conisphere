import React, { useState, useEffect } from 'react';
import { Play, Star, Quote, ChevronDown, ChevronUp, X, Video, ExternalLink } from 'lucide-react';
import { fetchGoogleReviews } from '../api';
import './ReviewsAndFeedback.css';

const DEFAULT_GOOGLE_URL = 'https://www.google.com/maps?cid=5539148122619699012';

// Part 1: Video Shorts Data
const videoReviews = [
  {
    id: 1,
    name: 'Mr. Pradeep',
    course: 'NEBOSH IGC',
    location: 'India',
    quote: 'Well structured, informative & highly useful for my career.',
    thumb: '/Pictures/youtube-thumb-1.jpg',
    youtubeId: 'https://youtu.be/4ajJI5G5RyI?si=7YX2FGGKAuy_bQBD',
  },
  {
    id: 2,
    name: 'Mr. Collinia',
    course: 'NEBOSH IGC',
    location: 'Uganda',
    quote: 'Practical tutor guidance that gave me real exam confidence.',
    thumb: '/Pictures/youtube-thumb-2.jpg',
    youtubeId: 'https://youtu.be/BhzvMvsEmwk?si=nfCY29yT5se5iTD4',
  },
  {
    id: 3,
    name: 'Global HSE Learner',
    course: 'NEBOSH IGC',
    location: 'GCC / Overseas',
    quote: 'A fantastic learning experience from enrolment to pass.',
    thumb: '/Pictures/youtube-thumb-3.jpg',
    youtubeId: 'https://youtu.be/xQ3uB7gZsJI?si=LS7Hsjlt5HbR5uwx',
  },
];

// Fallback Reviews (API load aagum munadi instant-aa theriya)
const fallbackReviews = [
  { id: 1, reviewer_name: 'Subburajr Marimuthu', rating: 5, relative_time: 'Google Review', profile_pic: '', review_link: DEFAULT_GOOGLE_URL, review_text: 'I am studying the IOSH Managing Safely course at Cognisphere. The trainers explain every concept clearly with real industry examples and supportive mentoring.' },
  { id: 2, reviewer_name: 'Pradeep Rajan.V', rating: 5, relative_time: 'Google Review', profile_pic: '', review_link: DEFAULT_GOOGLE_URL, review_text: 'Excellent training centre for all safety related courses. Very helpful faculty and structured guidance.' },
  { id: 3, reviewer_name: 'Karthick Karthick', rating: 5, relative_time: 'Google Review', profile_pic: '', review_link: DEFAULT_GOOGLE_URL, review_text: 'It was a good institution and good teaching. Practical sessions made complex safety topics easy.' },
];

const GoogleBadge = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" />
    <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.4 7.3 24 12 24z" />
    <path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3V6.6H1.2C.4 8.2 0 10.1 0 12s.4 3.8 1.2 5.4l4-3.1z" />
    <path fill="#EA4335" d="M12 4.7c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.2 2.6 1.2 6.6l4 3.1c1-2.9 3.7-5 6.8-5z" />
  </svg>
);

function ReviewerAvatar({ name, src }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (src && !imgFailed) {
    return (
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-11 h-11 rounded-full object-cover border border-[#e2daf3] shrink-0"
      />
    );
  }

  return (
    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#211859] to-[#a62675] text-white font-bold text-sm flex items-center justify-center shrink-0">
      {(name || 'C').charAt(0).toUpperCase()}
    </div>
  );
}

export default function ReviewsAndFeedback() {
  const [activeVideo, setActiveVideo] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  // Every click +3 reviews (3 -> 6 -> 9 -> 12 -> 15), then "Show Fewer Reviews" back to 3!
  const [visibleCount, setVisibleCount] = useState(3);

  const [reviews, setReviews] = useState(fallbackReviews);
  const [summary, setSummary] = useState({
    rating: 4.9,
    total_reviews: 500,
    google_url: DEFAULT_GOOGLE_URL,
  });

  useEffect(() => {
    fetchGoogleReviews()
      .then((res) => {
        if (res.data?.reviews?.length > 0) {
          setReviews(res.data.reviews.slice(0, 15));
        }
        if (res.data?.summary) {
          setSummary(res.data.summary);
        }
      })
      .catch(() => {});
  }, []);

  const hasMoreReviews = visibleCount < reviews.length;
  const visibleReviews = reviews.slice(0, visibleCount);

  const handleToggleReviews = () => {
    if (hasMoreReviews) {
      setVisibleCount((prev) => Math.min(prev + 3, reviews.length));
    } else {
      setVisibleCount(3);
    }
  };

  return (
    <>
      {/* ================= PART 1 (90% UNIFORM WIDTH): CANDIDATES VIDEO REVIEWS ================= */}
      <section className="w-full bg-white py-7 sm:py-10 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto">
          <div className="text-center mb-5 sm:mb-6">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#a62675]">
              Hear It from Our Learners
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-[#211859]">
              Hear Directly from Candidates Who Have Experienced Our Safety Training
            </h2>
          </div>

          <div className="no-scrollbar flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pt-4 pb-6 px-1">
            {videoReviews.map((vid) => (
              <div
                key={vid.id}
                onClick={() => setActiveVideo(vid)}
                className="video-review-card group w-[74%] sm:w-[46%] md:w-full shrink-0 snap-center rounded-2xl overflow-hidden cursor-pointer relative aspect-[9/14] flex flex-col justify-between p-4"
              >
                {vid.thumb && (
                  <img
                    src={vid.thumb}
                    alt={vid.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#120c30] via-[#120c30]/35 to-[#120c30]/65" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-semibold px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-amber-300 border border-white/20">
                    {vid.course}
                  </span>
                  <span className="text-[10.5px] font-medium px-2.5 py-1 rounded-full bg-black/30 text-white/90">
                    {vid.location}
                  </span>
                </div>

                <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                  <div className="video-play-btn w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-white">
                    <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-white ml-0.5" />
                  </div>
                  {!vid.thumb && (
                    <span className="mt-3 text-[11px] text-purple-200/75 inline-flex items-center gap-1">
                      <Video className="w-3.5 h-3.5" /> Video Slot
                    </span>
                  )}
                </div>

                <div className="relative z-10 text-white">
                  <h3 className="text-sm sm:text-base font-bold">{vid.name}</h3>
                  <p className="text-xs text-purple-100/85 mt-1 line-clamp-2">&ldquo;{vid.quote}&rdquo;</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PART 2 (90% UNIFORM WIDTH): LIVE GOOGLE REVIEWS (3-BY-3 INCREMENT) ================= */}
      <section className="w-full bg-white py-7 sm:py-10 border-t border-[#ece7f6]">
        <div className="w-[90%] max-w-[1400px] mx-auto">

          <div className="text-center mb-5 sm:mb-6">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#a62675]">
             GOOGLE-VERIFIED REVIEWS
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-[#211859]">
              What Our Learners Say About Us
            </h2>
          </div>

          {/* Clickable Google Rating Trust Summary Bar */}
          <div className="google-summary-bar rounded-2xl p-4 sm:px-6 sm:py-4 mb-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#e3dbf3] flex items-center justify-center shadow-sm">
                <GoogleBadge />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-[#211859]">{summary.rating}</span>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#E0B04A] text-[#E0B04A]" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-500">
                  Based on {summary.total_reviews}+ Verified Google Reviews
                </p>
              </div>
            </div>

            <a
              href={summary.google_url || DEFAULT_GOOGLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full bg-white hover:bg-[#f3effa] text-[#211859] border border-[#e2daf3] hover:border-[#a62675] transition-colors"
            >
              <GoogleBadge />
              <span>View All on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#a62675]" />
            </a>
          </div>

          {/* 3-Column Review Cards (Incremental +3 each click up to 15) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {visibleReviews.map((rev) => {
              const isExpanded = expandedId === rev.id;
              const text = rev.review_text || '';
              const isLong = text.length > 105;
              const targetUrl = rev.review_link || summary.google_url || DEFAULT_GOOGLE_URL;

              return (
                <a
                  key={rev.id}
                  href={targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="feedback-card rounded-2xl p-5 flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <ReviewerAvatar name={rev.reviewer_name} src={rev.profile_pic} />
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-[#211859] leading-tight truncate group-hover:text-[#a62675] transition-colors">
                            {rev.reviewer_name}
                          </h3>
                          <span className="text-[11px] font-medium text-slate-500">
                            {rev.relative_time || 'Google Review'}
                          </span>
                        </div>
                      </div>
                      <GoogleBadge />
                    </div>

                    <div className="flex items-center gap-1 mt-3.5">
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx < rev.rating ? 'fill-[#E0B04A] text-[#E0B04A]' : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>

                    <p className="mt-2.5 text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                      <Quote className="w-3.5 h-3.5 text-[#a62675]/40 inline mr-1 -mt-0.5" />
                      {isLong && !isExpanded ? `${text.slice(0, 105)}...` : text}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#f3effa] flex items-center justify-between">
                    {isLong ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setExpandedId(isExpanded ? null : rev.id);
                        }}
                        className="text-xs font-semibold text-[#a62675] hover:text-[#211859] cursor-pointer"
                      >
                        {isExpanded ? 'Show less' : 'Read more'}
                      </button>
                    ) : (
                      <span />
                    )}

                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#211859]/70 group-hover:text-[#a62675]">
                      <span>Read on Google</span>
                      <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Every 3 Reviews -> "View More Learner Reviews" | At End -> "Show Fewer Reviews" */}
          {reviews.length > 3 && (
            <div className="text-center mt-8 sm:mt-10">
              <button
                type="button"
                onClick={handleToggleReviews}
                className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-7 py-3 rounded-full text-xs sm:text-sm font-semibold gap-2 cursor-pointer"
              >
                <span>
                  {hasMoreReviews ? 'View More Learner Reviews' : 'Show Fewer Reviews'}
                </span>
                {hasMoreReviews ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
              </button>
            </div>
          )}

        </div>
      </section>

      {/* ================= VIDEO PLAYER POPUP MODAL ================= */}
      {activeVideo && (
        <div
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 bg-[#120c30]/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl border border-[#e2daf3]"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-[#f8f7fc] border-b border-[#ece7f6]">
              <div>
                <h4 className="text-sm font-bold text-[#211859]">{activeVideo.name}</h4>
                <p className="text-[11px] text-[#a62675] font-semibold">{activeVideo.course} • {activeVideo.location}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="p-1.5 rounded-lg bg-white border border-[#dfd6f2] text-[#211859] hover:bg-[#a62675] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="w-full h-[68vh] max-h-[540px] bg-black flex items-center justify-center">
              {activeVideo.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${String(activeVideo.youtubeId).trim().split('?')[0].split('/').pop()}?rel=0&playsinline=1`}
                  title={activeVideo.name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="text-center p-6 text-purple-200 text-xs">
                  <Play className="w-10 h-10 text-[#a62675] mx-auto mb-2" />
                  Add YouTube Shorts ID in <code className="text-amber-300">youtubeId</code>.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}