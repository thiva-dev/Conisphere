import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';

const STORAGE_KEY = 'cg_breadcrumb_trail_v1';

// Clean fallback labels when someone opens a URL directly from Google / Bookmarks
const ROUTE_META = {
  '/nebosh-igc': { label: 'NEBOSH IGC', parent: null },
  '/nebosh-igc-certificate': { label: 'NEBOSH IGC', parent: null },
  '/nebosh-hsw': { label: 'NEBOSH HSW', parent: null },
  '/iosh-managing-safely': { label: 'IOSH Managing Safely', parent: null },
  '/iosh': { label: 'IOSH Managing Safely', parent: null },
  '/upcoming-batches': { label: 'Upcoming Batches', parent: null },
  '/jobs': { label: 'Jobs', parent: null },
  '/nebosh-course-dubai': { label: 'NEBOSH Course in Dubai', parent: { label: 'NEBOSH IGC', to: '/nebosh-igc-certificate' } },
  '/nebosh-course-abu-dhabi': { label: 'NEBOSH Course in Abu Dhabi', parent: { label: 'NEBOSH IGC', to: '/nebosh-igc-certificate' } },
  '/nebosh-course-ajman': { label: 'NEBOSH Course in Ajman', parent: { label: 'NEBOSH IGC', to: '/nebosh-igc-certificate' } },
  '/nebosh-course-fujairah': { label: 'NEBOSH Course in Fujairah', parent: { label: 'NEBOSH IGC', to: '/nebosh-igc-certificate' } },
  '/nebosh-course-rak': { label: 'NEBOSH Course in Ras Al Khaimah', parent: { label: 'NEBOSH IGC', to: '/nebosh-igc-certificate' } },
  '/nebosh-course-ras-al-khaimah': { label: 'NEBOSH Course in Ras Al Khaimah', parent: { label: 'NEBOSH IGC', to: '/nebosh-igc-certificate' } },
  '/nebosh-course-sharjah': { label: 'NEBOSH Course in Sharjah', parent: { label: 'NEBOSH IGC', to: '/nebosh-igc-certificate' } },
  '/nebosh-course-umm-al-quwain': { label: 'NEBOSH Course in Umm Al Quwain', parent: { label: 'NEBOSH IGC', to: '/nebosh-igc-certificate' } },
};

function formatSlugFallback(pathname) {
  const clean = pathname.replace(/^\/+|\/+$/g, '').split('/').pop() || 'Page';
  return clean
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function getDefaultTrail(pathname) {
  const meta = ROUTE_META[pathname];
  if (meta) {
    return meta.parent
      ? [meta.parent, { label: meta.label, to: pathname }]
      : [{ label: meta.label, to: pathname }];
  }
  return [{ label: formatSlugFallback(pathname), to: pathname }];
}

function readStoredTrail() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeStoredTrail(trail) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(trail));
  } catch {
    // Ignore storage quota errors
  }
}

// Global Click Tracker (Connect once in App.jsx — Tracks exact clicked text across ALL pages!)
export function attachGlobalBreadcrumbTracker() {
  const handleLinkClick = (e) => {
    const link = e.target?.closest?.('a[href]');
    if (!link) return;

    const hrefAttr = link.getAttribute('href') || '';
    if (!hrefAttr || hrefAttr.startsWith('http') || hrefAttr.startsWith('tel:') || hrefAttr.startsWith('mailto:') || hrefAttr.startsWith('#')) {
      return;
    }

    let targetPath = hrefAttr;
    try {
      targetPath = new URL(hrefAttr, window.location.origin).pathname;
    } catch {
      return;
    }

    // Home link resets trail
    if (targetPath === '/') {
      writeStoredTrail([]);
      return;
    }

    // If user clicked directly inside Breadcrumbs itself -> slice back to that item
    if (link.closest('[data-bc-nav="true"]')) {
      const current = readStoredTrail();
      const idx = current.findIndex((item) => item.to === targetPath);
      if (idx !== -1) {
        writeStoredTrail(current.slice(0, idx + 1));
      }
      return;
    }

    // Determine exact clicked text (prefer explicit data-bc-label for multi-line cards)
    const explicitLabel = link.getAttribute('data-bc-label');
    const rawText = (link.textContent || '').replace(/\s+/g, ' ').trim();
    const label = explicitLabel || (rawText && rawText.length <= 55 ? rawText : (ROUTE_META[targetPath]?.label || formatSlugFallback(targetPath)));

    // Case A: Explicit parent passed (e.g., Navbar Courses -> NEBOSH IGC -> Dubai, Footer Quick Links, Locations)
    const explicitParent = link.getAttribute('data-bc-parent');
    const explicitParentTo = link.getAttribute('data-bc-parent-to') || null;
    if (explicitParent) {
      writeStoredTrail([
        { label: explicitParent, to: explicitParentTo },
        { label, to: targetPath },
      ]);
      return;
    }

    // Case B: Top-level Navbar/Footer link reset (starts fresh: Home > Page)
    if (link.getAttribute('data-bc-reset') === 'true') {
      writeStoredTrail([{ label, to: targetPath }]);
      return;
    }

    // Case C: In-Page Link (Preserves where user came from! e.g. Home > NEBOSH IGC > NEBOSH Course in Abu Dhabi)
    const currentPath = window.location.pathname;
    if (currentPath === '/') {
      writeStoredTrail([{ label, to: targetPath }]);
      return;
    }

    let prevTrail = readStoredTrail();
    if (!prevTrail.length || prevTrail[prevTrail.length - 1]?.to !== currentPath) {
      prevTrail = getDefaultTrail(currentPath);
    }

    // Avoid duplicate or city-to-city infinite chaining
    const existingIdx = prevTrail.findIndex((item) => item.to === targetPath);
    if (existingIdx !== -1) {
      writeStoredTrail(prevTrail.slice(0, existingIdx + 1));
      return;
    }

    const isSiblingCitySwap =
      currentPath.includes('-course-') && targetPath.includes('-course-');
    if (isSiblingCitySwap && prevTrail.length >= 2) {
      writeStoredTrail([...prevTrail.slice(0, -1), { label, to: targetPath }]);
      return;
    }

    writeStoredTrail([...prevTrail, { label, to: targetPath }]);
  };

  document.addEventListener('click', handleLinkClick, true);
  return () => document.removeEventListener('click', handleLinkClick, true);
}

export default function Breadcrumbs({ variant = 'light', className = '' }) {
  const { pathname } = useLocation();
  const [trail, setTrail] = useState([]);

  useEffect(() => {
    const stored = readStoredTrail();
    const last = stored[stored.length - 1];
    if (stored.length > 0 && last?.to === pathname) {
      setTrail(stored);
    } else {
      const fallback = getDefaultTrail(pathname);
      setTrail(fallback);
      writeStoredTrail(fallback);
    }
  }, [pathname]);

  const isDark = variant === 'dark';

  return (
    <nav
      aria-label="Breadcrumb"
      data-bc-nav="true"
      className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px] ${className}`}
    >
      <Link
        to="/"
        className={`inline-flex items-center gap-1.5 font-medium transition-colors ${
          isDark
            ? 'text-purple-200/80 hover:text-amber-300'
            : 'text-[#211859]/70 hover:text-[#a62675]'
        }`}
      >
        <Home className="w-3.5 h-3.5 shrink-0" />
        <span>Home</span>
      </Link>

      {trail.map((step, idx) => {
        const isLast = idx === trail.length - 1;
        return (
          <React.Fragment key={`${step.label}-${idx}`}>
            <ChevronRight
              className={`w-3.5 h-3.5 shrink-0 ${
                isDark ? 'text-purple-300/60' : 'text-slate-400'
              }`}
            />

            {isLast || !step.to ? (
              <span
                className={
                  isLast
                    ? isDark
                      ? 'font-bold text-white'
                      : 'font-bold text-[#211859]'
                    : isDark
                    ? 'font-medium text-purple-200/80'
                    : 'font-medium text-[#211859]/70'
                }
              >
                {step.label}
              </span>
            ) : (
              <Link
                to={step.to}
                className={`font-medium transition-colors ${
                  isDark
                    ? 'text-purple-200/80 hover:text-amber-300'
                    : 'text-[#211859]/75 hover:text-[#a62675]'
                }`}
              >
                {step.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}