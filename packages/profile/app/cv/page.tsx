import type { Metadata } from 'next';
import Link from 'next/link';

import {
  clients,
  education,
  experience,
  featuredWork,
  profile,
  projects,
  siteUrl,
  skills,
} from '../data';
import { DownloadIcon, buttonPrimary, buttonSecondary } from '../../components/ui';

/**
 * Printable CV (A4), built from data.ts. The download button serves the separate, hand-exported
 * `public/salman-bukhari-cv.pdf`. Not indexed: it repeats the homepage content.
 */
export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: `${profile.name} — CV`,
  description: `CV of ${profile.name}, ${profile.title} in ${profile.location}.`,
  alternates: { canonical: '/cv' },
  robots: { index: false, follow: true },
};

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '');

function CvSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2 break-inside-avoid-page">
      <h2 className="border-b border-outline-variant pb-1 font-mono text-label-sm uppercase text-primary">{title}</h2>
      {children}
    </section>
  );
}

export default function CvPage() {
  return (
    <>
      {/* A4 page setup for print / PDF export. */}
      <style>{`@page { size: A4; margin: 14mm 14mm 12mm; } @media print { html, body { background: #fff !important; } }`}</style>

      <div className="flex justify-center gap-gutter-md bg-surface px-gutter-md pt-gutter-lg print:hidden">
        <a href={profile.cvPdf} download className={buttonPrimary}>
          <DownloadIcon />
          Download PDF
        </a>
        <Link href="/" className={buttonSecondary}>
          Back to portfolio
        </Link>
      </div>

      <main className="flex justify-center bg-surface px-gutter-md py-gutter-lg print:block print:p-0">
        <article className="flex w-full max-w-[210mm] flex-col gap-4 rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-10 text-[12.5px] leading-[1.5] text-on-surface shadow-sm print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
          <header className="flex flex-col gap-1 border-b-2 border-primary pb-3">
            <h1 className="font-display text-[32px] font-bold leading-none">{profile.name}</h1>
            <p className="font-label text-[14px] font-semibold text-primary">{profile.title}</p>
            <p className="flex flex-wrap gap-x-3 gap-y-0.5 font-body text-[11.5px] text-on-surface-variant">
              <span>{profile.location}</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.whatsapp}>{profile.phone}</a>
              <a href={siteUrl}>{bare(siteUrl)}</a>
              <a href={profile.github}>{bare(profile.github)}</a>
              <a href={profile.linkedin}>{bare(profile.linkedin)}</a>
            </p>
          </header>

          <CvSection title="Summary">
            <p className="text-on-surface-variant">{profile.summary}</p>
          </CvSection>

          <CvSection title="Experience">
            <div className="flex flex-col gap-3">
              {experience.map((job) => (
                <div key={`${job.company}-${job.period}`} className="break-inside-avoid">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-title text-[13.5px] font-bold">
                      {job.role} · <span className="text-primary">{job.company}</span>
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] text-on-surface-variant">{job.period}</span>
                  </div>
                  {job.location || job.type ? (
                    <p className="text-[11.5px] text-on-surface-variant">{[job.location, job.type].filter(Boolean).join(' · ')}</p>
                  ) : null}
                  <ul className="mt-1 list-disc pl-4 text-on-surface-variant marker:text-primary/60">
                    {job.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CvSection>

          <CvSection title="Selected Work & Projects">
            <ul className="list-disc pl-4 text-on-surface-variant marker:text-primary/60">
              <li>
                <span className="font-semibold text-on-surface">Enterprise developer portals</span> for {clients.join(', ')} —{' '}
                {featuredWork.map((w) => bare(w.link).split('/')[0]).join(', ')}
              </li>
              {projects
                .filter((p) => p.title !== 'Enterprise Developer Portals')
                .map((p) => (
                  <li key={p.title}>
                    <span className="font-semibold text-on-surface">{p.title}</span> — {p.description}
                  </li>
                ))}
            </ul>
          </CvSection>

          <CvSection title="Skills">
            <dl className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category} className="contents">
                  <dt className="font-semibold">{category}</dt>
                  <dd className="text-on-surface-variant">{items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </CvSection>

          <CvSection title="Education">
            <p>
              <span className="font-semibold">{education.degree}</span>
              <span className="text-on-surface-variant">
                {' '}
                — {education.school}, {education.location} ({education.period})
              </span>
            </p>
          </CvSection>
        </article>
      </main>
    </>
  );
}
