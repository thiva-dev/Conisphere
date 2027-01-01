import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_INFO, ROUTE_SEO, NEBOSH_FAQ_SCHEMA_DATA } from '../seo/seoConfig';

function upsertMeta(attrName, attrValue, content) {
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(schemaObject) {
  let script = document.getElementById('cognisphere-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'cognisphere-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaObject);
}

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const isAdmin =
      cleanPath.startsWith('/adminlogin') ||
      cleanPath.startsWith('/admin-dashboard') ||
      cleanPath.startsWith('/lms-login');

    const fallback = ROUTE_SEO['/'];
    const meta = ROUTE_SEO[cleanPath] || {
      ...fallback,
      title: `${SITE_INFO.shortName} – HSE Safety Training & Certification`,
    };

    const canonicalUrl = `${SITE_INFO.siteUrl}${cleanPath === '/' ? '/' : cleanPath}`;

    // 1. Document Title & Core Meta Tags
    document.title = isAdmin ? `Admin Portal | ${SITE_INFO.shortName}` : meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'keywords', meta.keywords);
    upsertMeta('name', 'robots', isAdmin ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    upsertCanonical(canonicalUrl);

    // 2. Open Graph (WhatsApp, LinkedIn, Facebook Rich Card Previews)
    upsertMeta('property', 'og:site_name', SITE_INFO.brandName);
    upsertMeta('property', 'og:type', meta.type === 'course' ? 'website' : 'website');
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', SITE_INFO.defaultOgImage);
    upsertMeta('property', 'og:locale', 'en_AE');

    // 3. Twitter / X Card
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', SITE_INFO.defaultOgImage);

    // 4. Rich JSON-LD Structured Data Graph (@graph)
    if (isAdmin) return;

    const orgSchema = {
      '@type': ['EducationalOrganization', 'LocalBusiness'],
      '@id': `${SITE_INFO.siteUrl}/#organization`,
      name: SITE_INFO.brandName,
      alternateName: SITE_INFO.shortName,
      url: SITE_INFO.siteUrl,
      logo: SITE_INFO.logoUrl,
      email: SITE_INFO.email,
      telephone: SITE_INFO.phoneUAE,
      address: [
        {
          '@type': 'PostalAddress',
          streetAddress: 'Ground Floor, Giovanni Boutique Suites, Dubai Sports City',
          addressLocality: 'Dubai',
          addressCountry: 'AE',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: 'Regus Shyamala Gardens, 136 Arcot Road, Saligramam',
          addressLocality: 'Chennai',
          addressRegion: 'TN',
          postalCode: '600092',
          addressCountry: 'IN',
        },
      ],
      areaServed: ['United Arab Emirates', 'Dubai', 'Abu Dhabi', 'Sharjah', 'GCC', 'India'],
      ...(SITE_INFO.socialLinks.length > 0 ? { sameAs: SITE_INFO.socialLinks } : {}),
    };

    const breadcrumbSchema = {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_INFO.siteUrl}/` },
        ...(cleanPath !== '/'
          ? [{ '@type': 'ListItem', position: 2, name: meta.title.split('|')[0].trim(), item: canonicalUrl }]
          : []),
      ],
    };

    const graph = [orgSchema, breadcrumbSchema];

    if (meta.schemaType === 'home') {
      graph.push({
        '@type': 'WebSite',
        '@id': `${SITE_INFO.siteUrl}/#website`,
        url: SITE_INFO.siteUrl,
        name: SITE_INFO.brandName,
        publisher: { '@id': `${SITE_INFO.siteUrl}/#organization` },
      });
      graph.push({
        '@type': 'EducationalOrganization',
        name: SITE_INFO.brandName,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '500',
          bestRating: '5',
        },
      });
    }

    if (meta.schemaType === 'nebosh-igc') {
      graph.push({
        '@type': 'Course',
        name: meta.city
          ? `NEBOSH IGC Certificate Course in ${meta.city}`
          : 'NEBOSH International General Certificate (IGC)',
        description: meta.description,
        provider: { '@id': `${SITE_INFO.siteUrl}/#organization` },
        courseMode: 'Online',
        educationalCredentialAwarded: 'NEBOSH International General Certificate (SCQF Level 6)',
      });
      graph.push({
        '@type': 'FAQPage',
        mainEntity: NEBOSH_FAQ_SCHEMA_DATA.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      });
    }

    if (meta.schemaType === 'iosh') {
      graph.push({
        '@type': 'Course',
        name: meta.city
          ? `IOSH Managing Safely Course in ${meta.city}`
          : 'IOSH Managing Safely Certification',
        description: meta.description,
        provider: { '@id': `${SITE_INFO.siteUrl}/#organization` },
        courseMode: 'Online',
        educationalCredentialAwarded: 'IOSH Managing Safely Certificate',
      });
    }

    upsertJsonLd({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [pathname]);

  return null;
}