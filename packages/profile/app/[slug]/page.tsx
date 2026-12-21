import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { profile, siteUrl } from '../data';
import { servicePages } from '../service-pages';
import {
  ArrowRightIcon,
  CheckList,
  MailIcon,
  SkillChip,
  WhatsAppIcon,
  buttonPrimary,
  buttonSecondary,
  cardElevated,
  cardInteractive,
  labelSm,
} from '../../components/ui';

export const dynamic = 'force-static';
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

function getPage(slug: string) {
  return servicePages.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage((await params).slug);
  if (!page) return {};
  const path = `/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    // Root layout sets canonical "/" — override, or Google treats this page as a duplicate of home.
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      title: page.metaTitle,
      description: page.metaDescription,
      // Nested openGraph replaces the layout's, so the share image must be repeated here.
      images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.metaTitle,
      description: page.metaDescription,
      images: ['/og-image.png'],
    },
  };
}

export default async function ServiceLandingPage({ params }: Props) {
  const page = getPage((await params).slug);
  if (!page) notFound();

  const url = `${siteUrl}/${page.slug}`;
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(`Project enquiry — ${page.h1}`)}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.metaTitle,
        description: page.metaDescription,
        inLanguage: 'en',
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#person` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: profile.name, item: siteUrl },
          { '@type': 'ListItem', position: 2, name: page.h1, item: url },
        ],
      },
      {
        '@type': 'Service',
        name: page.h1,
        description: page.metaDescription,
        serviceType: page.navLabel,
        provider: { '@id': `${siteUrl}/#person` },
        areaServed: [
          { '@type': 'City', name: 'Islamabad' },
          { '@type': 'City', name: 'Rawalpindi' },
          { '@type': 'Country', name: 'Pakistan' },
          'Worldwide (remote)',
        ],
        url,
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  const otherPages = servicePages.filter((p) => p.slug !== page.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="border-b border-outline-variant/60 bg-surface-container-lowest">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-gutter-md px-gutter-md py-3 sm:px-gutter-xl">
          <Link href="/" className="flex items-center gap-gutter-sm rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            <Image
              src={profile.photoSrc}
              alt={`${profile.name} — software engineer in Islamabad`}
              width={80}
              height={80}
              className="h-10 w-10 rounded border border-outline-variant/40 object-cover object-top"
            />
            <span className="flex flex-col">
              <span className="font-headline text-title-lg text-on-surface">{profile.name}</span>
              <span className="font-label text-label-md text-primary">{profile.title}</span>
            </span>
          </Link>
          <a href={mailto} className="hidden font-label text-label-lg text-primary underline-offset-4 hover:underline sm:inline">
            Hire me
          </a>
        </div>
      </header>

      <main className="bg-subtle-grid px-gutter-md py-gutter-xl sm:px-gutter-xl">
        <div className="mx-auto flex max-w-3xl animate-surface-enter flex-col gap-section">
          <section className="flex flex-col gap-gutter-md">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 font-mono text-label-sm text-on-surface-variant">
                <li>
                  <Link href="/" className="hover:text-primary hover:underline">
                    {profile.name}
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-on-surface">
                  {page.navLabel}
                </li>
              </ol>
            </nav>
            <span className="font-mono text-label-sm uppercase text-primary">{page.eyebrow}</span>
            <h1 className="text-balance font-display text-display-lg-mobile text-on-surface lg:text-display-lg">{page.h1}</h1>
            <p className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant">{page.intro}</p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <a href={mailto} className={buttonPrimary}>
                Email about your project
              </a>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
                <WhatsAppIcon />
                Message on WhatsApp
              </a>
            </div>
          </section>

          <div className={`${cardElevated} sm:p-gutter-xl`}>
            <CheckList items={page.highlights} />
          </div>

          {page.sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg text-on-surface">{section.heading}</h2>
              {section.paragraphs.map((para, i) => (
                <p key={i} className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant">
                  {para}
                </p>
              ))}
              {section.bullets ? (
                <ul className="flex list-disc flex-col gap-gutter-sm pl-5 font-body text-body-lg text-on-surface-variant marker:text-primary/60">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <section className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-on-surface">Technologies</h2>
            <div className="flex flex-wrap gap-gutter-sm">
              {page.stack.map((tech) => (
                <SkillChip key={tech}>{tech}</SkillChip>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-on-surface">Frequently Asked Questions</h2>
            <div className="flex flex-col gap-gutter-sm">
              {page.faqs.map((f) => (
                <details key={f.q} className="group rounded-md border border-outline-variant/60 bg-surface-container-lowest">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-gutter-md px-gutter-md py-3 font-title text-title-md text-on-surface [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ArrowRightIcon className="h-4 w-4 shrink-0 text-primary transition-transform duration-state-change ease-state-change group-open:rotate-90" />
                  </summary>
                  <p className="border-t border-outline-variant/50 px-gutter-md py-3 font-body text-body-md text-on-surface-variant">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className={`${cardElevated} flex flex-col items-center gap-gutter-md text-center sm:p-gutter-xl`}>
            <h2 className="font-headline text-headline-md text-on-surface">Let’s Build Your Project</h2>
            <p className="max-w-prose font-body text-body-md text-on-surface-variant">
              {profile.availability}. Based in {profile.location}, working with clients locally and remotely.
            </p>
            <div className="flex flex-wrap justify-center gap-gutter-md">
              <a href={mailto} className={buttonPrimary}>
                <MailIcon />
                {profile.email}
              </a>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
                <WhatsAppIcon />
                {profile.phone}
              </a>
            </div>
          </section>

          <nav aria-label="Related services" className="flex flex-col gap-gutter-sm">
            <span className={labelSm}>Also See</span>
            {otherPages.map((p) => (
              <Link key={p.slug} href={`/${p.slug}`} className={cardInteractive}>
                <span className="font-label text-label-lg text-primary">{p.h1}</span>
                <ArrowRightIcon className="h-[18px] w-[18px] shrink-0 text-primary transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5" />
              </Link>
            ))}
            <Link href="/" className={cardInteractive}>
              <span className="font-label text-label-lg text-primary">Full Profile &amp; Experience</span>
              <ArrowRightIcon className="h-[18px] w-[18px] shrink-0 text-primary transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5" />
            </Link>
          </nav>
        </div>
      </main>

      <footer className="border-t border-outline-variant/60 bg-surface-container-lowest px-gutter-md py-gutter-lg text-center font-body text-body-md text-on-surface-variant">
        © {new Date().getFullYear()} {profile.name} — Software Engineer &amp; Freelance Developer in Islamabad, Pakistan
      </footer>
    </>
  );
}
