import { SITE_CONFIG } from './config';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  try {
    window.gtag('event', eventName, {
      site_property: 'company_profile',
      measurement_id: SITE_CONFIG.gaMeasurementId,
      ...params,
    });
  } catch {
    // never interrupt UX if analytics is blocked
  }
}
