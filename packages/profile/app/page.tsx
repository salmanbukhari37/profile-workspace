import { ProfileView } from '../components/ProfileView';
import { seo, siteUrl } from './data';

/** Homepage-only structured data; site-wide WebSite / Person nodes live in layout.tsx. */
const profilePageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${siteUrl}/#profilepage`,
  url: siteUrl,
  name: seo.title,
  description: seo.description,
  inLanguage: 'en',
  isPartOf: { '@id': `${siteUrl}/#website` },
  mainEntity: { '@id': `${siteUrl}/#person` },
  dateModified: new Date().toISOString(),
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }} />
      <ProfileView />
    </>
  );
}
