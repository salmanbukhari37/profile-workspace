import Script from 'next/script';

type GoogleAnalyticsProps = {
  /** GA4 Measurement ID (G-XXXXXXXXXX). Nothing loads without it. */
  measurementId?: string;
};

/**
 * Direct GA4 (gtag.js). Only for setups without GTM — when GTM is present, add GA4 as a
 * "Google Tag" inside the container instead, or page views are counted twice.
 */
export function GoogleAnalytics({ measurementId }: GoogleAnalyticsProps) {
  if (!measurementId) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${measurementId}');`,
        }}
      />
    </>
  );
}
