declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = (
  import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined
)?.trim();

let gaInitialized = false;

/**
 * Privacy-safe GA4 bootstrap: only activates when VITE_GA_MEASUREMENT_ID is configured
 * and respects browser Do Not Track signals. Never sends personal or farm-level data.
 */
export function initAnalytics(): void {
  if (gaInitialized || typeof window === 'undefined' || !GA_MEASUREMENT_ID) {
    return;
  }
  const dnt =
    navigator.doNotTrack === '1' ||
    (window as unknown as { doNotTrack?: string }).doNotTrack === '1';
  if (dnt) return;

  gaInitialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    send_page_view: false,
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
    GA_MEASUREMENT_ID
  )}`;
  document.head.appendChild(script);
}

export function trackPageView(path: string, title: string): void {
  if (typeof window === 'undefined' || !GA_MEASUREMENT_ID) return;
  initAnalytics();
  window.gtag?.('event', 'page_view', {
    page_path: path,
    page_title: title,
    page_location: window.location.href,
  });
}

export type AnalyticsEventName =
  | 'app_visit'
  | 'contact_submit'
  | 'demo_request'
  | 'feature_view'
  | 'article_read';

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined' || !GA_MEASUREMENT_ID) return;
  initAnalytics();
  window.gtag?.('event', eventName, params);
}
