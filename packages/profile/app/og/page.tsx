import type { Metadata } from 'next';
import Image from 'next/image';

import { clients, profile, siteUrl } from '../data';

/**
 * 1200×630 social-share card. Screenshotted into `public/og-image.png` by `pnpm cv:pdf`
 * (scripts/cv-pdf.mjs) so the preview uses the real site fonts. Not indexed.
 */
export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Share card',
  robots: { index: false, follow: false },
};

export default function OgCard() {
  return (
    <div className="h-[630px] w-[1200px] overflow-hidden bg-surface bg-subtle-grid">
      <div className="flex h-full items-center gap-14 px-20">
        <Image
          src={profile.photoLargeSrc}
          alt=""
          width={380}
          height={380}
          priority
          className="h-[380px] w-[380px] shrink-0 rounded-xl border border-outline-variant/60 object-cover object-top shadow-sm"
        />
        <div className="flex min-w-0 flex-col gap-5">
          <span className="flex w-fit items-center gap-2.5 rounded-full border border-outline-variant bg-surface-container-lowest px-4 py-1.5 font-mono text-[18px] text-on-surface-variant">
            <span className="h-3 w-3 rounded-full bg-status-success" />
            {profile.availabilityShort}
          </span>
          <h1 className="font-display text-[76px] font-bold leading-[0.95] tracking-[-1px] text-on-surface">{profile.name}</h1>
          <p className="font-label text-[30px] font-semibold leading-tight text-primary">
            Software Engineer · React & Node.js Developer
          </p>
          <p className="font-body text-[22px] text-on-surface-variant">
            Developer portals for {clients.join(', ')}
          </p>
          <p className="mt-3 font-mono text-[20px] text-on-surface-variant">
            {siteUrl.replace(/^https?:\/\//, '')} · {profile.location}
          </p>
        </div>
      </div>
    </div>
  );
}
