import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';

const labelMap = {
  jobs: 'Jobs',
  about: 'About Us',
  blogs: 'Blogs',
  contact: 'Contact Us',
  payment: 'Pay Course Fees',
  'upcoming-batches': 'Upcoming Batches',
  courses: 'Courses',
  locations: 'Locations',
  'corporate-trainings': 'Corporate Trainings',
  services: 'Services',
  policies: 'Policies',
  'nebosh-igc': 'NEBOSH IGC',
  'nebosh-hsw': 'NEBOSH HSW',
  'osha-30-general': 'OSHA 30hrs General Industry',
  'osha-10-general': 'OSHA 10hrs General Industry',
  'osha-30-construction': 'OSHA 30hrs Construction Industry',
  'osha-10-construction': 'OSHA 10hrs Construction Industry',
  'iosh-managing-safely': 'IOSH Managing Safely',
  'highfield-l3-iadt': 'Delivering Training – IADT',
  'abu-dhabi': 'Abu Dhabi',
};

function formatSegment(segment) {
  const decoded = decodeURIComponent(segment);
  if (labelMap[decoded]) return labelMap[decoded];
  return decoded
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export default function Breadcrumbs({ variant = 'light', className = '' }) {
  const { pathname } = useLocation();
  if (pathname === '/') return null;

  const segments = pathname.split('/').filter(Boolean);
  const isDark = variant === 'dark';

  const prevClass = isDark
    ? 'text-purple-200/65 hover:text-white'
    : 'text-[#211859]/50 hover:text-[#a62675]';

  const arrowClass = isDark
    ? 'text-purple-200/45'
    : 'text-[#211859]/35';

  const activeClass = isDark
    ? 'text-white font-bold'
    : 'text-[#211859] font-bold';

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-[13px] ${className}`}
    >
      {/* Home (Faded) */}
      <Link
        to="/"
        className={`inline-flex items-center gap-1.5 font-medium transition-colors ${prevClass}`}
      >
        <Home className="w-3.5 h-3.5 shrink-0" />
        <span>Home</span>
      </Link>

      {segments.map((seg, index) => {
        const isLast = index === segments.length - 1;
        const label = formatSegment(seg);

        return (
          <React.Fragment key={`${seg}-${index}`}>
            <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${arrowClass}`} aria-hidden="true" />
            {isLast ? (
              <span aria-current="page" className={activeClass}>
                {label}
              </span>
            ) : (
              <span className={`font-medium ${prevClass}`}>
                {label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}