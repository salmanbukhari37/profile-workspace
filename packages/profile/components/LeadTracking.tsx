'use client';

import { useEffect } from 'react';

type LeadTrackingProps = {
  /**
   * 'gtm'  → dataLayer.push({ event: 'contact_email', ... }) for GTM "Custom Event" triggers.
   * 'gtag' → gtag('event', ...) straight to GA4 (only when GA4 is installed without GTM).
   * Exactly one is used, so a GA4 tag inside GTM never double-counts a lead.
   */
  mode: 'gtm' | 'gtag';
};

type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag };

/** Maps a clicked link to the lead it represents, or null for ordinary links. */
function leadEventFor(anchor: HTMLAnchorElement): { name: string; params: Record<string, string> } | null {
  const href = anchor.getAttribute('href') ?? '';
  const linkText = anchor.textContent?.trim().slice(0, 100) ?? '';
  if (href.startsWith('mailto:')) return { name: 'contact_email', params: { link_text: linkText } };
  if (href.includes('wa.me/')) return { name: 'contact_whatsapp', params: { link_text: linkText } };
  if (href.endsWith('.pdf')) return { name: 'cv_download', params: { file_name: href.split('/').pop() ?? href } };
  return null;
}

/** Reports the conversions that matter on a freelance portfolio: email, WhatsApp, CV download. */
export function LeadTracking({ mode }: LeadTrackingProps) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest?.('a');
      const lead = anchor ? leadEventFor(anchor) : null;
      if (!lead) return;

      const w = window as AnalyticsWindow;
      const params = { ...lead.params, page_path: w.location.pathname };
      if (mode === 'gtm') {
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({ event: lead.name, ...params });
      } else {
        w.gtag?.('event', lead.name, params);
      }
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, [mode]);

  return null;
}
