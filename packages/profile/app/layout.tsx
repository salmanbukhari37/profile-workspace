import type { Metadata } from 'next';
import { profile, seo, experience, skills, education, siteUrl } from './data';
import { servicePages } from './service-pages';
import { Crimson_Pro, Merriweather_Sans, Spline_Sans_Mono } from 'next/font/google';

import { ClarityScript } from '../components/ClarityScript';
import { GoogleAnalytics } from '../components/GoogleAnalytics';
import { GTMScript } from '../components/GTMScript';
import { LeadTracking } from '../components/LeadTracking';
import './globals.css';


// Design-system typefaces: Crimson Pro (display/headlines), Merriweather Sans (body/UI),
// Spline Sans Mono (dates, badges, technical metadata).
const crimson = Crimson_Pro({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-crimson',
  display: 'swap',
});

const merriweather = Merriweather_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-merriweather',
  display: 'swap',
});

const splineMono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-spline-mono',
  display: 'swap',
});

const personId = `${siteUrl}/#person`;

/** Structured data (https://schema.org): ties the name to the roles, skills and city people search for. */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: `${profile.name} — Software Engineer`,
      inLanguage: 'en',
      publisher: { '@id': personId },
    },
    {
      '@type': 'Person',
      '@id': personId,
      name: profile.name,
      givenName: 'Salman',
      familyName: 'Bukhari',
      jobTitle: seo.roles,
      description: profile.summary,
      image: `${siteUrl}${profile.photoLargeSrc}`,
      url: siteUrl,
      email: `mailto:${profile.email}`,
      telephone: profile.phone,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Islamabad',
        addressRegion: 'Islamabad Capital Territory',
        addressCountry: 'PK',
      },
      homeLocation: {
        '@type': 'Place',
        name: 'Islamabad, Pakistan',
      },
      worksFor: {
        '@type': 'Organization',
        name: experience[0].company,
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: education.school,
      },
      hasOccupation: seo.roles.map((role) => ({
        '@type': 'Occupation',
        name: role,
        occupationLocation: { '@type': 'City', name: 'Islamabad' },
        skills: [...skills.Frontend, ...skills['Backend & APIs']].join(', '),
      })),
      knowsAbout: Object.values(skills).flat(),
      sameAs: [profile.github, profile.linkedin],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#service`,
      name: `${profile.name} — Freelance Software Development`,
      description:
        'Freelance software development in Islamabad: React and Next.js frontends, Node.js and NestJS backends, REST APIs and developer portals.',
      url: siteUrl,
      image: `${siteUrl}${profile.photoLargeSrc}`,
      email: profile.email,
      telephone: profile.phone,
      founder: { '@id': personId },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Islamabad',
        addressRegion: 'Islamabad Capital Territory',
        addressCountry: 'PK',
      },
      areaServed: [
        { '@type': 'City', name: 'Islamabad' },
        { '@type': 'City', name: 'Rawalpindi' },
        { '@type': 'Country', name: 'Pakistan' },
      ],
      knowsAbout: Object.values(skills).flat(),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Software development services',
        itemListElement: servicePages.map((p) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: p.h1, url: `${siteUrl}/${p.slug}` },
        })),
      },
      sameAs: [profile.github, profile.linkedin],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  category: 'technology',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'profile',
    firstName: 'Salman',
    lastName: 'Bukhari',
    url: '/',
    locale: 'en_US',
    title: seo.title,
    description: seo.description,
    siteName: `${profile.name} — Software Engineer`,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `${profile.name} — software engineer and React / Node.js developer in Islamabad`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
    images: ['/og-image.png'],
  },
  other: {
    'geo.region': 'PK-IS',
    'geo.placename': 'Islamabad',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: 'zdTQFx5a3QPfFAFLzEMr7uc4UW3EwDHeDhOFWeEosVA',
  },
  icons: {
    icon: '/fav-icon-32x32.png',
    shortcut: '/fav-icon-32x32.png',
    apple: '/fav-icon-32x32.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;
  // The GTM container ID is public (it ships in every page), so it has a built-in default.
  // Production builds only, so `next dev` traffic never reaches analytics.
  const gtmId =
    process.env.NEXT_PUBLIC_GTM_ID || (process.env.NODE_ENV === 'production' ? 'GTM-M2SD6STN' : undefined);
  // Direct GA4 is the fallback for a setup without GTM; with GTM, GA4 lives inside the container.
  const gaId = gtmId ? undefined : process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en" className={`${crimson.variable} ${merriweather.variable} ${splineMono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <GTMScript gtmId={gtmId} />
        <ClarityScript clarityId={clarityId} />
        <GoogleAnalytics measurementId={gaId} />
        {gtmId || gaId ? <LeadTracking mode={gtmId ? 'gtm' : 'gtag'} /> : null}
        {children}
      </body>
    </html>
  );
}
