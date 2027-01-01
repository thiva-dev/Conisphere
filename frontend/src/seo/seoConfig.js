// =========================================================
// MASTER SEO & SCHEMA CONFIGURATION (cognispheresafety.ae)
// Morning IT Team confirm panna apram SITE_INFO update pannunga!
// =========================================================
export const SITE_INFO = {
  brandName: 'Cognisphere Management and Consultancy',
  shortName: 'Cognisphere UAE',
  siteUrl: 'https://cognispheresafety.ae',
  defaultOgImage: 'https://cognispheresafety.ae/Homepages/Logo-0.png', // Replace with 1200x630 /og-banner.jpg when ready!
  logoUrl: 'https://cognispheresafety.ae/Homepages/Logo-0.png',
  phoneUAE: '+971523764712',
  phoneDubaiOffice: '+971504607383',
  phoneIndia: '+917305733883',
  email: 'info@cognispheremc.com', // Update if domain email changes to @cognispheresafety.ae
  socialLinks: [
    // Add official URLs here when IT team confirms:
    // 'https://www.linkedin.com/company/cognispheremc',
    // 'https://www.instagram.com/cognispheremc',
    // 'https://www.facebook.com/cognispheremc',
    // 'https://www.youtube.com/@cognispheremc',
  ],
};

// Page-by-Page Dynamic SEO Metadata Map
export const ROUTE_SEO = {
  '/': {
    title: 'Cognisphere UAE – NEBOSH Gold Learning Partner | HSE Training & Consultancy',
    description:
      'Cognisphere Management and Consultancy is a NEBOSH Gold Learning Partner (1844) offering live online NEBOSH IGC, NEBOSH HSW, IOSH, OSHA, Highfield & BCSP safety certifications across Dubai, UAE, GCC & India.',
    keywords:
      'NEBOSH Gold Learning Partner UAE, NEBOSH IGC Dubai, IOSH Managing Safely UAE, OSHA 30 hour training UAE, HSE safety courses Dubai, Cognisphere safety training',
    type: 'website',
    schemaType: 'home',
  },
  '/nebosh-igc-certificate': {
    title: 'NEBOSH IGC Course Online in Dubai & UAE | Gold Partner 1844 – Cognisphere',
    description:
      'Pass and get your NEBOSH IGC Certificate with an 89% first-time pass rate. 100% live online classes, 2026–2027 exam dates, Unit GIC 1 & GIC 2 syllabus, OBE question papers & expert tutor mentoring.',
    keywords:
      'NEBOSH IGC Dubai, NEBOSH IGC UAE, NEBOSH IGC online course, NEBOSH IGC syllabus GIC1 GIC2, NEBOSH IGC exam dates 2026 2027, NEBOSH Gold Learning Partner 1844',
    type: 'course',
    schemaType: 'nebosh-igc',
  },
  '/iosh-managing-safely-course': {
    title: 'IOSH Managing Safely Course Online in UAE & Dubai | Centre 5331 – Cognisphere',
    description:
      'Get internationally recognised IOSH Managing Safely certification with Cognisphere (Approved Provider 5331). Live interactive online training for supervisors, managers & HSE professionals in Dubai & UAE.',
    keywords:
      'IOSH Managing Safely Dubai, IOSH course UAE, IOSH online certification Abu Dhabi, IOSH Approved Provider 5331, Cognisphere IOSH',
    type: 'course',
    schemaType: 'iosh',
  },
  '/upcoming-batches': {
    title: 'Upcoming NEBOSH & HSE Online Batches Schedule 2026–2027 | Cognisphere UAE',
    description:
      'Check live seat availability for upcoming NEBOSH IGC, NEBOSH HSW & HSE live online weekday and weekend batches. Reserve your seat online today with Cognisphere.',
    keywords:
      'NEBOSH IGC upcoming batches 2026, NEBOSH weekend batch Dubai, online safety training schedule UAE, Cognisphere batches',
    type: 'website',
    schemaType: 'batches',
  },
  '/jobs': {
    title: 'Safety Officer Jobs in Dubai & UAE 2026 | HSE Careers – Cognisphere',
    description:
      'Find and apply for latest Safety Officer, HSE Officer, QHSE & Junior Safety Officer jobs in Dubai, Abu Dhabi, Sharjah, Fujairah & GCC. Updated UAE HSE vacancies.',
    keywords:
      'Safety Officer jobs Dubai, HSE Officer jobs UAE, NEBOSH jobs Abu Dhabi, QHSE vacancy UAE 2026, Cognisphere HSE jobs',
    type: 'website',
    schemaType: 'jobs',
  },
};

// Auto-SEO Generator for All 14 UAE Emirate Pages (NEBOSH & IOSH)
const UAE_EMIRATES = [
  { slug: 'dubai', name: 'Dubai' },
  { slug: 'abu-dhabi', name: 'Abu Dhabi' },
  { slug: 'sharjah', name: 'Sharjah' },
  { slug: 'ajman', name: 'Ajman' },
  { slug: 'fujairah', name: 'Fujairah' },
  { slug: 'rak', name: 'Ras Al Khaimah' },
  { slug: 'umm-al-quwain', name: 'Umm Al Quwain' },
];

UAE_EMIRATES.forEach(({ slug, name }) => {
  ROUTE_SEO[`/nebosh-course-${slug}`] = {
    title: `NEBOSH Course in ${name}, UAE | Gold Learning Partner – Cognisphere`,
    description: `Enroll in accredited live online NEBOSH IGC & HSW safety training in ${name}, UAE with Cognisphere (NEBOSH Gold Partner 1844). Flexible weekday & weekend classes with 89% pass rate.`,
    keywords: `NEBOSH course in ${name}, NEBOSH IGC ${name}, HSE training ${name} UAE, safety officer course ${name}`,
    type: 'course',
    schemaType: 'nebosh-igc',
    city: name,
  };

  ROUTE_SEO[`/iosh-course-${slug}`] = {
    title: `IOSH Managing Safely Course in ${name}, UAE | Approved Centre – Cognisphere`,
    description: `Join live online IOSH Managing Safely training in ${name}, UAE with Cognisphere (Approved Provider 5331). Ideal for managers, supervisors & aspiring safety officers in ${name}.`,
    keywords: `IOSH course in ${name}, IOSH Managing Safely ${name}, workplace safety training ${name} UAE`,
    type: 'course',
    schemaType: 'iosh',
    city: name,
  };
});

export const NEBOSH_FAQ_SCHEMA_DATA = [
  {
    q: 'Is NEBOSH suitable for engineers and non-engineering graduates?',
    a: 'Yes. NEBOSH IGC is suitable for learners from different academic backgrounds. Engineering, science, arts, commerce, diploma, and other graduates can consider this qualification if they are interested in workplace health and safety.',
  },
  {
    q: 'Is NEBOSH IGC recognised in Dubai and the UAE?',
    a: 'Yes, NEBOSH IGC is widely recognised across Dubai, Abu Dhabi, and the entire UAE by employers in construction, oil & gas, manufacturing, logistics, and facilities management.',
  },
  {
    q: 'How much does the NEBOSH IGC course cost in Dubai?',
    a: 'Course fees vary based on ongoing scholarship offers and batch schedules. Contact Cognisphere admissions on WhatsApp for the exact fee structure.',
  },
  {
    q: 'How long does it take to complete the NEBOSH IGC course in Dubai?',
    a: 'The NEBOSH IGC course takes 1 month for Weekdays (Mon–Fri) or 10 days for Weekend batches, covering 11 units followed by the online Open Book Examination (OBE) and practical risk assessment.',
  },
  {
    q: 'Can I study NEBOSH IGC online while living in Dubai?',
    a: 'Yes! Cognisphere offers 100% live interactive online classes tailored for working professionals in Dubai, Abu Dhabi, UAE & worldwide—including recorded revision sessions, digital study materials, and mock exams.',
  },
  {
    q: 'Are offline classroom NEBOSH classes available in Dubai?',
    a: 'Cognisphere delivers 100% live interactive online NEBOSH IGC classes so learners across Dubai and the UAE can attend live tutor-led training from anywhere with full exam and placement guidance.',
  },
];