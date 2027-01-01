import React, { useEffect,Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link, Navigate, useParams} from 'react-router-dom';
import './App.css';
import { attachGlobalEmailValidation } from './api';
import ErrorBoundary from './Components/ErrorBoundary';
import { attachGlobalBreadcrumbTracker } from './Components/Breadcrumbs';
import TopBar from './Components/TopBar';
import Navbar from './Components/Navbar';
import Heroslider from './Components/Heroslider';
import Partnersection from './Components/Partnersection';
import Learnersection from './Components/Learnersection';
import Placements from './Components/Placements';
import TrainingAndContacts from './Components/TrainingAndContacts';
import ReviewsAndFeedback from './Components/ReviewsAndFeedback';
import RegisterSection from './Components/RegisterSection';
import Footer from './Components/Footer';
import FloatingWidgets from './Components/Floatingwidgets';
import CognisphereLoader from './Pages/CognisphereLoader';
const AdminLogin = lazy(() => import('./Pages/AdminLogin'));
const AdminDashboard = lazy(() => import('./Pages/AdminDashboard'));
const UpcomingBatches = lazy(() => import('./Pages/UpcomingBatches'));
const NeboshIgc = lazy(() => import('./Pages/NeboshIgc'));
const NeboshIgc2 = lazy(() => import('./Pages/NeboshIgc2'));
const Jobs = lazy(() => import('./Pages/Jobs'));
const ComingSoonScroll = lazy(() => import('./Pages/ComingSoonScroll'));
const Iosh = lazy(() => import('./IOSH-Countries/Iosh'));
import GlobalOfferPopup from './Components/GlobalOfferPopup';
import Dubai from './Nebosh-IGC-Countries/Dubai';
import Abudhabi from './Nebosh-IGC-Countries/Abudhabi';
import Sharjah from './Nebosh-IGC-Countries/Sharjah';
import Ajman from './Nebosh-IGC-Countries/Ajman';
import Fujairah from './Nebosh-IGC-Countries/Fujairah';
import Rak from './Nebosh-IGC-Countries/Rak';
import UmmAlQuwain from './Nebosh-IGC-Countries/UmmAlQuwain';
import IoshDubai from './IOSH-Countries/IoshDubai';
import IoshAbudhabi from './IOSH-Countries/IoshAbudhabi';
import IoshSharjah from './IOSH-Countries/IoshSharjah';
import IoshFujairah from './IOSH-Countries/IoshFujairah';
import IoshAjman from './IOSH-Countries/IoshAjman';
import IoshRak from './IOSH-Countries/IoshRak';
import IoshUmmAlQuwain from './IOSH-Countries/IoshUmmAlQuwain';
import SeoManager from './Components/SeoManager';




// 1. Home Page Sections (Route "/" la mattum varum)
function HomePage() {
  return (
    <>
      <Heroslider />
      <Partnersection />
      <Learnersection />
      <Placements />
      <TrainingAndContacts />
      <ReviewsAndFeedback />
      <RegisterSection />
    </>
  );
}
function LegacyCourseRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/${slug}`} replace />;
}

// 2. Layout Wrapper (Admin Dashboard-la Website Header/Footer hide panna)
function AppLayout() {
  const location = useLocation();
  
  const isAdminDashboard = location.pathname.startsWith('/admin-dashboard');
  const isAdminRoute =
    location.pathname.startsWith('/admin-dashboard') ||
    location.pathname.startsWith('/adminlogin') ||
    location.pathname.startsWith('/lms-login');
  const hideFloatingWidgets =
    isAdminDashboard ||
    location.pathname.startsWith('/adminlogin') ||
    location.pathname.startsWith('/lms-login');
useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);
  return (

    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <SeoManager />
      {/* Admin Dashboard illadha ella pages-layum TopBar & Navbar varum */}
      {!isAdminRoute && (
        <div className="sticky top-0 z-[45] w-full">
          <TopBar />
          <Navbar />
        </div>
      )}
      <main className="w-full flex-1">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full border-4 border-[#e5ddf5] border-t-[#a62675] animate-spin" />
              <p className="text-xs font-bold text-[#211859]">Loading...</p>
            </div>
          }
        >
          <Routes>
          {/* Main Home Page */}
          <Route path="/" element={<HomePage />} />

          {/* Admin Portal Routes */}
         <Route path="/adminlogin" element={<AdminLogin />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="*" element={<ComingSoonScroll />} />
          <Route path="/upcoming-batches" element={<UpcomingBatches />} />
          <Route path="/nebosh-igc-certificate" element={
            <>
            <NeboshIgc />
            <NeboshIgc2 />
            </>
            }
           />
          <Route path="/nebosh-course-dubai" element={<Dubai/>}/>
          <Route path="/nebosh-course-abu-dhabi" element={<Abudhabi/>}/>
          <Route path="/nebosh-course-sharjah" element={<Sharjah/>}/>
          <Route path="/nebosh-course-ajman" element={<Ajman/>}/>
          <Route path="/nebosh-course-fujairah" element={<Fujairah/>}/>
          <Route path="/nebosh-course-umm-al-quwain" element={<UmmAlQuwain/>}/>
          <Route path="/nebosh-course-rak" element={<Rak/>}/>

          <Route path="/iosh-managing-safely-course" element={<Iosh />} />
          <Route path="/iosh-course-dubai" element={<IoshDubai/>} />
          <Route path='/iosh-course-abu-dhabi' element={<IoshAbudhabi/>}/>
          <Route path='/iosh-course-sharjah' element={<IoshSharjah/>}/>
          <Route path='/iosh-course-fujairah' element={<IoshFujairah/>}/>
          <Route path='/iosh-course-ajman' element={<IoshAjman/>}/>
          <Route path='/iosh-course-rak' element={<IoshRak/>}/>
          <Route path='/iosh-course-umm-al-quwain' element={<IoshUmmAlQuwain/>}/>
          

          <Route path="/courses/:slug" element={<LegacyCourseRedirect />} />
        </Routes>
        </Suspense>
      </main>

      {/* Admin Dashboard illadha ella pages-layum Footer & FloatingWidgets varum */}
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <FloatingWidgets />}
      {!isAdminRoute && <GlobalOfferPopup />}
    
    </div>
  );
}

function App() {

  useEffect(() => attachGlobalBreadcrumbTracker(), []);

  //Global Button Cursor Glow Effect (Preserved 100%)
  
  useEffect(() => {
    const trackCursor = (e) => {
      const btn = e.target?.closest?.('.brand-glow-btn');
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      btn.style.setProperty('--x', `${e.clientX - rect.left}px`);
      btn.style.setProperty('--y', `${e.clientY - rect.top}px`);
    };
    document.addEventListener('mousemove', trackCursor);
    return () => document.removeEventListener('mousemove', trackCursor);
  }, []);
  useEffect(() => attachGlobalEmailValidation(), []);
  
  return (
    <ErrorBoundary>
      <Router>
        <AppLayout />
      </Router>
    </ErrorBoundary>
  );
}

export default App;